import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import ICloudDeviceBackupSection from './ICloudDeviceBackupSection'

const setup = (sync = {}) => {
  const backend = { deviceList: vi.fn().mockResolvedValue({ accountToken: 'A', localId: 'me', entries: [] }) }
  const game = { savesMeta: { slots: [] }, prepareICloudRestore: () => vi.fn() }
  const controller = { linked: true, busy: false, status: 'idle', deviceName: '', savedAt: null,
    renameDevice: vi.fn(), afterCopy: vi.fn(), backUpThisProgress: vi.fn().mockResolvedValue(true), ...sync }
  render(<ThemeProvider mode="dark"><ICloudDeviceBackupSection backend={backend} game={game} slotId="0" sync={controller} /></ThemeProvider>)
  return { backend, controller }
}

describe('always-on iCloud Backup settings', () => {
  it('has no on/off switch and says the device backs up automatically', () => {
    setup()
    expect(screen.queryByRole('switch')).toBeNull()
    expect(screen.getByText(/Backs up this device automatically/)).toBeTruthy()
    expect(screen.getByRole('button', { name: /^Snapshots Restore a save from another device/ })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /Back up this progress instead/ })).toBeNull()
  })

  it('shows the last backup time once one exists', () => {
    setup({ status: 'uploaded', savedAt: '2026-12-21T10:00:00.000Z' })
    expect(screen.getByText(/This device is backed up/)).toBeTruthy()
    expect(screen.getByText(/^Last backup:/)).toBeTruthy()
  })

  it('replaces this device’s own backup only after a confirmation', async () => {
    const user = userEvent.setup()
    const { controller } = setup({ status: 'backup_changed' })
    await user.click(screen.getByRole('button', { name: /Back up this progress instead/ }))
    const dialog = screen.getByRole('dialog', { name: 'Back up this progress instead?' })
    expect(controller.backUpThisProgress).not.toHaveBeenCalled()
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    expect(controller.backUpThisProgress).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: /Back up this progress instead/ }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Replace this device’s backup' }))
    expect(controller.backUpThisProgress).toHaveBeenCalledTimes(1)
  })
})
