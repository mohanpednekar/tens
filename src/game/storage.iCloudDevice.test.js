import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createInitialGameState } from './engine'
import { clearSaveSlot, importICloudSaveJson, loadGameState, loadICloudPriorSave, loadLastSaveTimestamp, serializeSaveForExport } from './storage'
import { readDeviceBackupPreference, writeDeviceBackupPreference } from './iCloudDeviceBackupState'
import { saveICloudSyncCheckpoint } from './iCloudSyncCheckpoint'
import { useICloudDeviceBackup } from 'services/useICloudDeviceBackup'

const bridge = vi.hoisted(() => ({
  deviceAccount: vi.fn(),
  deviceBackup: vi.fn(),
  deviceList: vi.fn(),
  deviceRename: vi.fn(),
}))
vi.mock('services/iCloudBackup', () => ({
  isICloudBackupPlatform: () => true,
  loadICloudBackup: async () => bridge,
  describeICloudBackupError: code => `error:${code}`,
}))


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

const setup = (overrides = {}) => {
  let local = '{"bits":1}'
  const game = {
    savesMeta: { activeSlotId: '0' },
    prepareCloudUpload: vi.fn(() => () => local),
    ...overrides,
  }
  const hook = renderHook(props => useICloudDeviceBackup(props), { initialProps: game })
  return { ...hook, game, setLocal: value => { local = value } }
}
const saved = version => ({ id: 'me', name: 'This device', version, savedAt: '2026-12-21T10:00:00.000Z' })

describe('always-on iCloud device backup', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    bridge.deviceAccount.mockResolvedValue({ accountToken: 'A' })
    bridge.deviceBackup.mockResolvedValue(saved('r1'))
  })

  it('backs up a slot that was never opted in, without any switch', async () => {
    const { result } = setup()
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    expect(bridge.deviceBackup).toHaveBeenCalledWith(expect.objectContaining({ slotId: '0', accountToken: 'A', payload: '{"bits":1}' }))
    expect(bridge.deviceBackup.mock.calls[0][0]).not.toHaveProperty('version')
    expect(readDeviceBackupPreference('0')).toMatchObject({ enabled: true, accountToken: 'A', version: 'r1' })
    expect(result.current.linked).toBe(true)
    expect(result.current).not.toHaveProperty('setEnabled')
  })

  it('turns a slot that was switched off back on and keeps its revision for the same account', async () => {
    writeDeviceBackupPreference('0', { enabled: false, accountToken: 'A', version: 'r0', savedAt: null })
    const { result } = setup()
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    expect(bridge.deviceBackup).toHaveBeenCalledWith(expect.objectContaining({ accountToken: 'A', version: 'r0' }))
  })

  it('carries a legacy shared opt-in forward as a new own-device record without its shared revision', async () => {
    saveICloudSyncCheckpoint('0', { accountToken: 'A', version: 'shared-v9', localHash: 'a'.repeat(64) })
    const { result } = setup()
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    expect(bridge.deviceAccount).not.toHaveBeenCalled()
    expect(bridge.deviceBackup.mock.calls[0][0]).not.toHaveProperty('version')
  })

  it('starts a new record for a different Apple Account instead of reusing the old revision', async () => {
    writeDeviceBackupPreference('0', { enabled: false, accountToken: 'OLD', version: 'r7', savedAt: null })
    const { result } = setup()
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    expect(bridge.deviceBackup.mock.calls[0][0]).toMatchObject({ accountToken: 'A' })
    expect(bridge.deviceBackup.mock.calls[0][0]).not.toHaveProperty('version')
  })

  it('follows an Apple Account change automatically and retries', async () => {
    writeDeviceBackupPreference('0', { enabled: true, accountToken: 'OLD', version: 'r7', savedAt: null })
    bridge.deviceBackup.mockRejectedValueOnce({ code: 'account_changed' })
    const { result } = setup()
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    expect(bridge.deviceBackup).toHaveBeenCalledTimes(2)
    expect(bridge.deviceBackup.mock.calls[1][0]).toMatchObject({ accountToken: 'A' })
    expect(bridge.deviceBackup.mock.calls[1][0]).not.toHaveProperty('version')
  })

  it('waits for iCloud sign-in without writing anything', async () => {
    bridge.deviceAccount.mockRejectedValue({ code: 'no_account' })
    const { result } = setup()
    await waitFor(() => expect(result.current.status).toBe('no_account'))
    expect(bridge.deviceBackup).not.toHaveBeenCalled()
    expect(readDeviceBackupPreference('0')).toBeNull()
  })

  it('never writes over an own backup it has not seen until the player confirms', async () => {
    bridge.deviceBackup.mockRejectedValueOnce({ code: 'backup_changed' })
    const { result, setLocal } = setup()
    await waitFor(() => expect(result.current.status).toBe('backup_changed'))
    setLocal('{"bits":2}')
    act(() => document.dispatchEvent(new Event('visibilitychange')))
    await act(async () => {})
    expect(bridge.deviceBackup).toHaveBeenCalledTimes(1)

    bridge.deviceList.mockResolvedValue({ accountToken: 'A', localId: 'me', entries: [
      { ...saved('theirs'), schemaVersion: 1 }, { id: 'ipad', name: 'iPad', version: 'x', savedAt: '2026-12-21T09:00:00.000Z' },
    ] })
    bridge.deviceBackup.mockResolvedValue(saved('r2'))
    await act(async () => { expect(await result.current.backUpThisProgress()).toBe(true) })
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    expect(bridge.deviceBackup).toHaveBeenLastCalledWith(expect.objectContaining({ version: 'theirs', payload: '{"bits":2}' }))
  })

  it('does not back up Sandbox or Dev Mode progress', async () => {
    const { result } = setup({ sandboxActive: true })
    await waitFor(() => expect(result.current.backend).toBe(bridge))
    await act(async () => {})
    expect(bridge.deviceAccount).not.toHaveBeenCalled()
    expect(bridge.deviceBackup).not.toHaveBeenCalled()
  })

  it('backs up progress copied from another device as this device’s own', async () => {
    const { result, setLocal } = setup()
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    setLocal('{"bits":23}')
    bridge.deviceBackup.mockResolvedValue(saved('r2'))
    act(() => result.current.afterCopy(null))
    await waitFor(() => expect(bridge.deviceBackup).toHaveBeenLastCalledWith(expect.objectContaining({ version: 'r1', payload: '{"bits":23}' })))
  })

  it('recovers from a temporary local storage failure without a CAS conflict', async () => {
    const realSet = Storage.prototype.setItem
    let failWrites = false
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (key, value) {
      if (failWrites && key === 'tens_icloud_device_backup_v2_0') throw new Error('Quota')
      return realSet.call(this, key, value)
    })
    const { result, setLocal } = setup()
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    failWrites = true
    setLocal('{"bits":2}')
    bridge.deviceBackup.mockResolvedValue(saved('r2'))
    act(() => window.dispatchEvent(new Event('online')))
    await waitFor(() => expect(result.current.status).toBe('storage_error'))
    failWrites = false
    setLocal('{"bits":3}')
    bridge.deviceBackup.mockResolvedValue(saved('r3'))
    act(() => window.dispatchEvent(new Event('online')))
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    expect(bridge.deviceBackup).toHaveBeenLastCalledWith(expect.objectContaining({ version: 'r2', payload: '{"bits":3}' }))
    expect(readDeviceBackupPreference('0')).toMatchObject({ version: 'r3' })
  })

  it('shows a paused slot again after switching away and back', async () => {
    bridge.deviceBackup.mockRejectedValueOnce({ code: 'backup_changed' })
    const { result, rerender, game } = setup()
    await waitFor(() => expect(result.current.status).toBe('backup_changed'))
    rerender({ ...game, sandboxActive: true })
    rerender({ ...game })
    await waitFor(() => expect(result.current.status).toBe('backup_changed'))
    expect(bridge.deviceBackup).toHaveBeenCalledTimes(1)
  })

  it('keeps a pause with the Apple Account that hit it and backs up a newly signed-in account', async () => {
    bridge.deviceBackup.mockRejectedValueOnce({ code: 'incompatible_backup' })
    const { result } = setup()
    await waitFor(() => expect(result.current.status).toBe('incompatible_backup'))
    act(() => window.dispatchEvent(new Event('online')))
    await waitFor(() => expect(bridge.deviceAccount).toHaveBeenCalledTimes(2))
    expect(bridge.deviceBackup).toHaveBeenCalledTimes(1)
    bridge.deviceAccount.mockResolvedValue({ accountToken: 'B' })
    act(() => window.dispatchEvent(new Event('online')))
    await waitFor(() => expect(result.current.status).toBe('uploaded'))
    expect(bridge.deviceBackup).toHaveBeenLastCalledWith(expect.objectContaining({ accountToken: 'B' }))
    expect(bridge.deviceBackup.mock.lastCall[0]).not.toHaveProperty('version')
  })
})
