import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createInitialGameState } from './engine'
import { clearSaveSlot, importICloudSaveJson, loadGameState, loadICloudPriorSave, loadLastSaveTimestamp, serializeSaveForExport } from './storage'
import { readDeviceBackupPreference, writeDeviceBackupPreference } from './iCloudDeviceBackupState'

const payload = points => {
  const s = createInitialGameState()
  return serializeSaveForExport({ ...s, purge: { ...s.purge, points } })
}
beforeEach(() => localStorage.clear())
afterEach(() => vi.restoreAllMocks())

it('replaces only the active numbered slot and keeps its previous progress before switching', () => {
  importICloudSaveJson(payload(7), '0')
  expect(importICloudSaveJson(payload(42), '1', null, payload(7))).toMatchObject({ ok: false, reason: 'save_changed' })
  const now = Date.now()
  expect(importICloudSaveJson(payload(42), '0', null, payload(7)).ok).toBe(true)
  expect(loadGameState()?.purge.points).toBe(42)
  expect(JSON.parse(loadICloudPriorSave('0').payload).purge.points).toBe(7)
  expect(loadLastSaveTimestamp()).toBeGreaterThanOrEqual(now)
})

it('does not replace or lose progress when storage rejects the new slot', () => {
  importICloudSaveJson(payload(7), '0')
  const oldSet = Storage.prototype.setItem
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (key, value) {
    if (key === 'tens_game_state') throw new Error('Quota')
    return oldSet.call(this, key, value)
  })
  expect(importICloudSaveJson(payload(42), '0', null, payload(7))).toMatchObject({ ok: false, reason: 'storage_error' })
  expect(loadGameState()?.purge.points).toBe(7)
  expect(loadICloudPriorSave('0')).toBeNull()
})

it('keeps the always-on device backup and its revision through a deliberate local erase', () => {
  importICloudSaveJson(payload(7), '0')
  writeDeviceBackupPreference('0', { enabled: true, accountToken: 'a', version: 'known' })
  expect(clearSaveSlot('0').ok).toBe(true)
  expect(readDeviceBackupPreference('0')).toMatchObject({ enabled: true, accountToken: 'a', version: 'known' })
})

it('retires the legacy shared checkpoint on a local erase so it is never reused', () => {
  localStorage.setItem('tens_icloud_sync_v1_0', JSON.stringify({ accountToken: 'legacy', version: 'v1', localHash: 'a'.repeat(64) }))
  expect(readDeviceBackupPreference('0')).toMatchObject({ enabled: true, accountToken: 'legacy', version: null })
  expect(clearSaveSlot('0').ok).toBe(true)
  expect(localStorage.getItem('tens_icloud_sync_v1_0')).toBeNull()
  expect(readDeviceBackupPreference('0')).toBeNull()
})
