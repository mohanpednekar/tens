import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import { SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { createInitialGameState } from 'game/engine'
import { isICloudBackupPlatform, loadICloudBackup } from 'services/iCloudBackup'
import ICloudBackupSection from './ICloudBackupSection'

const payload = activePlaySeconds => serializeSaveForExport({ ...createInitialGameState(), activePlaySeconds })
const address = { slotId: '2', accountToken: 'account-a' }
const setup = (api = {}, controller = {}) => {
  const backend = {
    inspect: vi.fn().mockResolvedValue({ accountToken: address.accountToken }),
    backup: vi.fn().mockResolvedValue({ version: 'change-2' }),
    restore: vi.fn().mockResolvedValue({ payload: payload(100) }),
    protectConflict: vi.fn().mockResolvedValue({ protected: true }),
    foreground: vi.fn().mockResolvedValue({ otherActive: false }),
    ...api,
  }
  const local = vi.fn(() => payload(20))
  const apply = vi.fn(() => ({ ok: true }))
  const game = { prepareCloudUpload: () => local, prepareICloudRestore: () => apply, exportSaveJson: () => payload(100) }
  const sync = { linked: false, stop: vi.fn(() => true), reserveManual: () => vi.fn(),
    completeManual: vi.fn().mockResolvedValue('linked'), ...controller }
  render(<ThemeProvider mode="dark"><ICloudBackupSection backend={backend} game={game} slotId="2" sync={sync} /></ThemeProvider>)
  return { backend, apply, local, sync }
}
const switchControl = () => screen.getByRole('switch', { name: 'iCloud Sync' })

describe('Apple iCloud Sync switch', () => {
  it.each([[false, 'web'], [false, 'ios'], [true, 'android'], [true, 'ios']])(
    'native=%s platform=%s is eligible only on native iOS', (native, platform) => {
      expect(isICloudBackupPlatform({ native, platform })).toBe(native && platform === 'ios')
    })
  it('does not load the iCloud backend on the web', async () => {
    expect(await loadICloudBackup()).toBeNull()
  })
  it('uses one switch and makes the first private backup only when enabled', async () => {
    const { backend, sync } = setup()
    expect(backend.inspect).not.toHaveBeenCalled()
    expect(screen.queryByText('Back up to iCloud')).not.toBeInTheDocument()
    expect(screen.queryByText('Restore from iCloud')).not.toBeInTheDocument()
    await userEvent.click(switchControl())
    await waitFor(() => expect(sync.completeManual).toHaveBeenCalledWith({
      ...address, version: 'change-2', pair: true, payload: payload(20),
    }))
    expect(backend.backup).toHaveBeenCalledWith({ ...address, schemaVersion: SAVE_SCHEMA_VERSION, payload: payload(20) })
  })
  it('protects both copies before applying the more active iCloud copy', async () => {
    const { backend, apply, sync } = setup({
      inspect: vi.fn().mockResolvedValue({ accountToken: address.accountToken, version: 'change-1' }),
      restore: vi.fn().mockResolvedValue({ payload: payload(100).replace('"base":0', '"base":3') }),
    })
    await userEvent.click(switchControl())
    await waitFor(() => expect(sync.completeManual).toHaveBeenCalled())
    expect(apply).toHaveBeenCalled()
    expect(backend.protectConflict.mock.invocationCallOrder[0]).toBeLessThan(apply.mock.invocationCallOrder[0])
    expect(backend.backup).not.toHaveBeenCalled()
  })
  it('does not pair or overwrite when another device is active', async () => {
    const { backend, sync } = setup({ foreground: vi.fn().mockResolvedValue({ otherActive: true }) })
    await userEvent.click(switchControl())
    expect(await screen.findByText(/close TENS on your other device/i)).toBeVisible()
    expect(backend.backup).not.toHaveBeenCalled()
    expect(sync.completeManual).not.toHaveBeenCalled()
  })
  it('does not overwrite a save that needs a newer build', async () => {
    const { backend, sync } = setup({ inspect: vi.fn().mockResolvedValue({
      accountToken: address.accountToken, version: 'change-1', schemaVersion: SAVE_SCHEMA_VERSION + 1,
    }) })
    await userEvent.click(switchControl())
    expect(await screen.findByText(/needs a newer version/i)).toBeVisible()
    expect(backend.backup).not.toHaveBeenCalled()
    expect(sync.completeManual).not.toHaveBeenCalled()
  })
  it('turns off only this device and shows optional recovery while linked', async () => {
    const { sync, backend } = setup({}, { linked: true })
    expect(screen.getByRole('button', { name: 'Recovery copies' })).toBeVisible()
    await userEvent.click(switchControl())
    expect(sync.stop).toHaveBeenCalledOnce()
    expect(backend.inspect).not.toHaveBeenCalled()
  })
})
