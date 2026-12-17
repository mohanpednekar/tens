import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createInitialGameState } from 'game/engine'
import { importICloudSaveJson, loadGameState, serializeSaveForExport } from 'game/storage'
import { saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import App from './App'

const fixture = vi.hoisted(() => ({ backup: null, oldStartup: vi.fn(), oldPresence: vi.fn() }))
vi.mock('services/iCloudBackup', async importOriginal => ({
  ...await importOriginal(),
  loadICloudBackup: async () => fixture.backup,
}))
vi.mock('services/startupICloudSync', () => ({
  STARTUP_ICLOUD_WAIT_MS: 2500, startupICloudCandidate: fixture.oldStartup,
}))
vi.mock('services/useICloudPresence', () => ({ useICloudPresence: fixture.oldPresence }))

beforeEach(() => { localStorage.clear(); sessionStorage.clear() })
afterEach(() => { vi.resetAllMocks() })

it('starts from the local save without checking, acquiring, or adopting a shared record', async () => {
  const initial = createInitialGameState()
  const state = { ...initial, intro: { ...initial.intro, bits: 1, byteCreated: true },
    purge: { ...initial.purge, count: 4, points: 17 } }
  expect(importICloudSaveJson(serializeSaveForExport(state), '0').ok).toBe(true)
  saveICloudSyncCheckpoint('0', { accountToken: 'account', version: 'v1', localHash: 'a'.repeat(64) })
  sessionStorage.setItem('tens_review_icloud_recovery', '0')
  fixture.backup = { deviceList: vi.fn(), deviceRead: vi.fn(),
    deviceBackup: vi.fn(() => new Promise(() => {})),
    inspect: vi.fn(), restore: vi.fn(), foreground: vi.fn(),
  }
  render(<App />)
  expect(screen.getByRole('heading', { name: /byte foundry/i, level: 1 })).toBeVisible()
  await act(async () => {})
  expect(fixture.oldStartup).not.toHaveBeenCalled()
  expect(fixture.oldPresence).not.toHaveBeenCalled()
  expect(fixture.backup.deviceRead).not.toHaveBeenCalled()
  expect(fixture.backup.deviceList).not.toHaveBeenCalled()
  expect(fixture.backup.foreground).not.toHaveBeenCalled()
  expect(fixture.backup.restore).not.toHaveBeenCalled()
  expect(fixture.backup.deviceBackup).toHaveBeenCalledOnce()
  const upload = fixture.backup.deviceBackup.mock.calls[0][0]
  expect(upload).toMatchObject({ slotId: '0', accountToken: 'account' })
  expect(upload).not.toHaveProperty('version')
  expect(JSON.parse(upload.payload).purge.points).toBe(17)
  expect(loadGameState().purge.points).toBe(17)
})

it('honors an explicit device opt-out despite an old pairing', async () => {
  const initial = createInitialGameState()
  importICloudSaveJson(serializeSaveForExport({ ...initial, intro: { ...initial.intro, bits: 1 }}), '0')
  saveICloudSyncCheckpoint('0', { accountToken: 'account', version: 'v1', localHash: 'a'.repeat(64) })
  localStorage.setItem('tens_icloud_device_backup_v2_0', JSON.stringify({ accountToken: 'account', enabled: false, version: 'own' }))
  fixture.backup = { deviceBackup: vi.fn() }
  render(<App />)
  await act(async () => {})
  expect(fixture.backup.deviceBackup).not.toHaveBeenCalled()
})
