import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import { SAVE_SCHEMA_VERSION } from 'game/storage'
import { isICloudBackupPlatform, loadICloudBackup } from 'services/iCloudBackup'
import ICloudBackupSection from './ICloudBackupSection'

const remote = { accountToken: 'account-a', version: 'change-1', savedAt: '2026-12-11T00:00:00Z' }
const input = { slotId: '2', accountToken: remote.accountToken, version: remote.version }
const error = code => Object.assign(new Error(code), { code })
const setup = (api = {}, sync) => {
  const backend = {
    inspect: vi.fn().mockResolvedValue(remote),
    backup: vi.fn().mockResolvedValue({}),
    restore: vi.fn().mockResolvedValue({ payload: 'restored progress' }),
    ...api,
  }
  const exportSlot = vi.fn().mockReturnValue('current progress')
  const applySlot = vi.fn().mockReturnValue({ ok: true })
  const game = { prepareCloudUpload: vi.fn(() => exportSlot), prepareICloudRestore: vi.fn(() => applySlot) }
  const section = controller => <ThemeProvider mode="dark"><ICloudBackupSection backend={backend} game={game} slotId="2" sync={controller} /></ThemeProvider>
  const ui = render(section(sync))
  return { backend, applySlot, exportSlot, game, updateSync: controller => ui.rerender(section(controller)), ...ui }
}

const syncSwitch = () => screen.getByRole('switch', { name: 'iCloud Sync', exact: true })
const click = name => userEvent.click(screen.getByRole('button', { name, exact: true }))
const confirm = async (title, name) => {
  const dialog = await screen.findByRole('dialog', { name: title })
  await userEvent.click(within(dialog).getByRole('button', { name, exact: true }))
}

describe('Apple-only iCloud backups', () => {
  it.each([[false, 'web'], [false, 'ios'], [true, 'android'], [true, 'ios']])(
    'native=%s platform=%s is eligible only on native iOS', (native, platform) => {
      expect(isICloudBackupPlatform({ native, platform })).toBe(native && platform === 'ios')
    },
  )

  it('does not load a backend in the web/test bundle', async () => {
    expect(await loadICloudBackup()).toBeNull()
  })

  it('does not inspect or write until asked, and replaces only the reviewed backup from this slot', async () => {
    const { backend, exportSlot } = setup()
    expect(backend.inspect).not.toHaveBeenCalled()
    await click('Back up to iCloud')
    expect(backend.inspect).toHaveBeenCalledWith({ slotId: '2' })
    expect(backend.backup).not.toHaveBeenCalled()
    expect(exportSlot).not.toHaveBeenCalled()
    await confirm('Replace this iCloud backup?', 'Replace backup')
    expect(await screen.findByRole('status')).toHaveTextContent('Progress backed up to iCloud.')
    expect(backend.backup).toHaveBeenCalledWith({ ...input, payload: 'current progress', schemaVersion: SAVE_SCHEMA_VERSION })
  })

  it('creates a first backup only on confirmation and passes no existing change tag', async () => {
    const { backend } = setup({ inspect: vi.fn().mockResolvedValue({ accountToken: 'account-a' }) })
    await click('Back up to iCloud')
    await confirm('Back up this slot to iCloud?', 'Back up')
    expect(await screen.findByRole('status')).toHaveTextContent('Progress backed up')
    expect(backend.backup).toHaveBeenCalledWith({ slotId: '2', accountToken: 'account-a', payload: 'current progress', schemaVersion: SAVE_SCHEMA_VERSION })
  })

  it('protects a newer backup from an older build, even on an explicit backup attempt', async () => {
    const { backend } = setup({ inspect: vi.fn().mockResolvedValue({ ...remote, schemaVersion: SAVE_SCHEMA_VERSION + 1 }) })
    await click('Back up to iCloud')
    expect(await screen.findByRole('status')).toHaveTextContent(/needs a newer version/i)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(backend.backup).not.toHaveBeenCalled()
  })

  it('does not upload a different local progress after an old confirmation', async () => {
    const { backend, exportSlot } = setup()
    await click('Back up to iCloud')
    exportSlot.mockReturnValue(null)
    await confirm('Replace this iCloud backup?', 'Replace backup')
    expect(await screen.findByRole('status')).toHaveTextContent(/active progress changed/i)
    expect(backend.backup).not.toHaveBeenCalled()
  })

  it.each([
    ['account_changed', /iCloud account changed/],
    ['backup_changed', /iCloud backup changed/],
  ])('requires new review when native restore reports %s', async (code, message) => {
    const { backend, applySlot } = setup({ restore: vi.fn().mockRejectedValue(error(code)) })
    await click('Restore from iCloud')
    await confirm('Replace progress in this slot?', 'Replace progress')
    expect(await screen.findByRole('status')).toHaveTextContent(message)
    expect(backend.restore).toHaveBeenCalledWith(input)
    expect(applySlot).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('does not apply an unconfirmed, missing or canceled restore', async () => {
    const { backend, applySlot } = setup()
    await click('Restore from iCloud')
    const cancel = within(await screen.findByRole('dialog')).getByRole('button', { name: 'Cancel' })
    expect(cancel).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Restore from iCloud', exact: true })).toHaveFocus()
    expect(backend.restore).not.toHaveBeenCalled()
    expect(applySlot).not.toHaveBeenCalled()
    backend.inspect.mockResolvedValue({ accountToken: 'account-a' })
    await click('Restore from iCloud')
    expect(await screen.findByRole('status')).toHaveTextContent(/No iCloud backup for this slot/i)
  })

  it('applies a confirmed restore through the existing slot-bound importer, and reports a rejected import', async () => {
    const { backend, applySlot } = setup()
    applySlot.mockReturnValue({ ok: false, reason: 'save_changed' })
    await click('Restore from iCloud')
    expect(applySlot).not.toHaveBeenCalled()
    await confirm('Replace progress in this slot?', 'Replace progress')
    expect(backend.restore).toHaveBeenCalledWith(input)
    expect(applySlot).toHaveBeenCalledWith('restored progress')
    expect(await screen.findByRole('status')).toHaveTextContent(/nothing was replaced/i)
  })

  it('reports local storage failure, not a successful restore', async () => {
    const { applySlot } = setup()
    applySlot.mockReturnValue({ ok: false, reason: 'storage_error' })
    await click('Restore from iCloud')
    await confirm('Replace progress in this slot?', 'Replace progress')
    expect(await screen.findByRole('status')).toHaveTextContent(/Could not save the backup on this device/)
    expect(screen.queryByText('iCloud backup restored to this slot.')).not.toBeInTheDocument()
  })

  it('only enables sync after explicit setup and a successfully confirmed manual copy', async () => {
    const sync = {
      linked: false,
      reserveManual: vi.fn(() => () => {}),
      pauseForManual: vi.fn(() => true),
      completeManual: vi.fn(async () => 'linked'),
      stop: vi.fn(() => true),
    }
    const { backend, updateSync } = setup({ backup: vi.fn(async () => ({ version: 'change-2' })) }, sync)
    expect(syncSwitch()).not.toBeChecked()
    await userEvent.click(syncSwitch())
    expect(syncSwitch()).not.toBeChecked()
    expect(syncSwitch()).toHaveAttribute('aria-disabled', 'true')
    expect(backend.inspect).not.toHaveBeenCalled()
    expect(sync.completeManual).not.toHaveBeenCalled()
    await click('Back up to iCloud')
    expect(await screen.findByText(/also turn on automatic sync/i)).toBeInTheDocument()
    await confirm('Replace this iCloud backup?', 'Replace backup')
    expect(await screen.findByRole('status')).toHaveTextContent('Progress backed up to iCloud.')
    // Local setup UI is not the authority; only the actual linked controller puts it on.
    expect(syncSwitch()).not.toBeChecked()
    updateSync({ ...sync, linked: true, status: 'idle' })
    expect(syncSwitch()).toBeChecked()
    expect(screen.getAllByText(/Automatic sync is on/i)).toHaveLength(1)
    expect(screen.queryByRole('button', { name: 'Cancel setup' })).not.toBeInTheDocument()
    expect(sync.completeManual).toHaveBeenCalledWith({
      slotId: '2', accountToken: 'account-a', version: 'change-2', payload: 'current progress', pair: true,
    })
    await userEvent.click(syncSwitch())
    expect(sync.stop).toHaveBeenCalledOnce()
    updateSync({ ...sync, linked: false })
    expect(syncSwitch()).not.toBeChecked()
    expect(screen.queryByText(/Automatic sync is on/i)).not.toBeInTheDocument()
  })

  it('opens transient setup with the keyboard and cancels without linking or changing manual backup', async () => {
    const sync = {
      linked: false,
      reserveManual: vi.fn(() => () => {}),
      pauseForManual: vi.fn(() => true),
      completeManual: vi.fn(async () => 'ignored'),
      stop: vi.fn(),
    }
    const { backend } = setup({}, sync)
    const user = userEvent.setup()
    await user.tab()
    expect(syncSwitch()).toHaveFocus()
    await user.keyboard(' ')
    expect(syncSwitch()).not.toBeChecked()
    expect(syncSwitch()).toHaveAccessibleDescription(/Choose a backup or restore/)
    expect(backend.inspect).not.toHaveBeenCalled()
    expect(sync.completeManual).not.toHaveBeenCalled()
    await click('Cancel setup')
    expect(syncSwitch()).toHaveFocus()
    expect(syncSwitch()).not.toBeChecked()
    expect(screen.queryByText(/Choose a backup or restore/)).not.toBeInTheDocument()
    await click('Back up to iCloud')
    expect(screen.queryByText(/also turn on automatic sync/i)).not.toBeInTheDocument()
    await confirm('Replace this iCloud backup?', 'Replace backup')
    expect(sync.completeManual).toHaveBeenCalledWith(expect.objectContaining({ pair: false }))
    expect(syncSwitch()).not.toBeChecked()
  })

  it('stays on while sync is paused or stop fails, and delegates turning off during a background check', async () => {
    const sync = { linked: true, status: 'conflict', stop: vi.fn(() => false) }
    const { backend, updateSync } = setup({}, sync)
    expect(syncSwitch()).toBeChecked()
    expect(syncSwitch()).toHaveAccessibleDescription(/Sync is paused/)
    await userEvent.click(syncSwitch())
    expect(sync.stop).toHaveBeenCalledOnce()
    updateSync({ ...sync, status: 'storage_error' })
    expect(syncSwitch()).toBeChecked()
    expect(syncSwitch()).toHaveAccessibleDescription(/Check storage/)
    sync.stop.mockReturnValue(true)
    updateSync({ ...sync, busy: true })
    expect(syncSwitch()).toHaveAccessibleDescription('Checking iCloud…')
    await userEvent.click(syncSwitch())
    expect(sync.stop).toHaveBeenCalledTimes(2)
    updateSync({ ...sync, linked: false, busy: false })
    expect(syncSwitch()).not.toBeChecked()
    expect(backend.inspect).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Restore from iCloud' })).toBeEnabled()
  })

  it('does not apply a downloaded backup after leaving the slot panel', async () => {
    let delivered
    const { backend, applySlot, unmount } = setup({
      restore: vi.fn(() => new Promise(resolve => { delivered = resolve })),
    })
    await click('Restore from iCloud')
    await confirm('Replace progress in this slot?', 'Replace progress')
    expect(backend.restore).toHaveBeenCalledWith(input)
    unmount()
    await act(async () => { delivered({ payload: 'restored progress' }) })
    expect(applySlot).not.toHaveBeenCalled()
  })
})
