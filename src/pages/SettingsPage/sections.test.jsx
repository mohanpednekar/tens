import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import CloudSaveSection from './CloudSaveSection'
import LegalSection from './LegalSection'
import ManualSaveSection, { SandboxRestoreSection } from './ManualSaveSection'
import PurchaseAction from './PurchaseAction'
import AboutSection from './AboutSection'
import ICloudDeviceBackupSection from './ICloudDeviceBackupSection'
import { AllThemesOffer, ThemeShopPanel } from './ThemeShop'
import { ProgressPortabilityNote, StylePicker } from '.'

const renderInTheme = ui => render(<ThemeProvider mode="dark">{ui}</ThemeProvider>)

const fakeBackend = (user = null) => {
  let listener = () => {}
  return {
    onUserChange: vi.fn(next => { listener = next; next(user); return () => {} }),
    emit: next => act(() => listener(next)),
    signIn: vi.fn(async () => {}),
    signUp: vi.fn(async () => {}),
    signOutUser: vi.fn(async () => {}),
    resetPassword: vi.fn(async () => {}),
    uploadSave: vi.fn(async () => {}),
    downloadSave: vi.fn(async () => ({ payload: '{"saved":true}', updatedAt: null })),
    deleteAccount: vi.fn(async () => ({ ok: true })),
  }
}

const fakeGame = () => {
  const manualBackupComplete = vi.fn()
  const applyCloudSave = vi.fn(() => ({ ok: true }))
  return {
    exportSaveJson: vi.fn(() => '{"local":true}'),
    applyCloudSave,
    prepareCloudRestore: vi.fn(() => applyCloudSave),
    manualBackupComplete,
    prepareManualBackup: vi.fn(() => ({ json: '{"local":true}', complete: manualBackupComplete })),
  }
}

afterEach(() => vi.restoreAllMocks())

describe('progress portability notice', () => {
  it('says progress stays on the device when no compatible cloud backup is available', () => {
    renderInTheme(<ProgressPortabilityNote />)
    expect(screen.getByText('Progress stays on this device.')).toBeInTheDocument()
  })

  it('explains that compatible cloud backup does not transfer automatically', () => {
    renderInTheme(<ProgressPortabilityNote cloudAvailable />)
    expect(screen.getByText('No automatic transfer between devices or platforms.')).toBeInTheDocument()
  })

  it('does not describe Apple sync as cross-platform', () => {
    renderInTheme(<ProgressPortabilityNote iCloudAvailable />)
    expect(screen.getByText('No automatic transfer between web and apps.')).toBeInTheDocument()
  })

  it('does not call progress local-only while checking Apple availability', () => {
    renderInTheme(<ProgressPortabilityNote iCloudPending />)
    expect(screen.queryByText(/stays on this device/i)).not.toBeInTheDocument()
  })
})

describe('LegalSection', () => {
  it('links the hosted Privacy Policy and Terms of Use', () => {
    renderInTheme(<LegalSection />)
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', 'https://tens.mohanpednekar.com/privacy')
    expect(screen.getByRole('link', { name: 'Terms of Use' })).toHaveAttribute('href', 'https://tens.mohanpednekar.com/terms')
  })

  it('shows the ad privacy entry point only when UMP requires it', async () => {
    const service = {
      adsAvailable: true,
      adPrivacyOptionsRequired: vi.fn().mockResolvedValueOnce(true).mockResolvedValueOnce(false),
      showAdPrivacyOptions: vi.fn(async () => ({ ok: true })),
    }
    renderInTheme(<LegalSection service={service} />)
    await userEvent.click(await screen.findByRole('button', { name: 'Ad privacy options' }))
    expect(service.showAdPrivacyOptions).toHaveBeenCalledOnce()
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Ad privacy options' })).not.toBeInTheDocument())
  })
})

describe('PurchaseAction', () => {
  it('renders nothing with the default no-op monetization service', () => {
    const { container } = renderInTheme(<PurchaseAction kind="fund" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('offers a tip inside About without an unrelated purchase or restore', async () => {
    const service = {
      iapAvailable: true,
      purchase: vi.fn(async () => ({ ok: true })),
    }
    renderInTheme(<PurchaseAction kind="fund" service={service} />)
    await userEvent.click(screen.getByRole('button', { name: 'Fund' }))
    expect(service.purchase).toHaveBeenCalledWith('supportTip')
    expect(await screen.findByText(/Thank you for supporting Tens/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /restore purchases/i })).toBeNull()
  })

  it('shows the two named tips only when available and uses different products', async () => {
    const service = {
      iapAvailable: true,
      getSupportOffers: vi.fn(async () => []),
      subscribeEntitlements: vi.fn(() => () => {}),
      purchase: vi.fn(async () => ({ ok: true })),
    }
    renderInTheme(<AboutSection service={service} />)
    expect(screen.queryByRole('group', { name: 'Support TENS' })).not.toBeInTheDocument()
    await waitFor(() => expect(service.subscribeEntitlements).toHaveBeenCalled())
    const notify = service.subscribeEntitlements.mock.calls[0][0]
    service.getSupportOffers.mockResolvedValue([{ key: 'supportTip', price: '19,00 €' }, { key: 'sponsorTip', price: '99,00 €' }])
    await act(async () => { notify({ fullStack: true }) })
    const support = screen.getByRole('group', { name: 'Support TENS' })
    await userEvent.click(within(support).getByRole('button', { name: 'Fund 19,00 €' }))
    await userEvent.click(within(support).getByRole('button', { name: 'Sponsor 99,00 €' }))
    expect(service.purchase.mock.calls).toEqual([['supportTip'], ['sponsorTip']])
  })

  it('restores purchases without starting checkout and refreshes entitlements', async () => {
    const service = {
      iapAvailable: true,
      purchase: vi.fn(),
      restore: vi.fn(async () => ({ ok: true, entitlements: { sandbox: true } })),
    }
    const onRestored = vi.fn()
    renderInTheme(<PurchaseAction kind="restore" service={service} onRestored={onRestored} />)
    await userEvent.click(screen.getByRole('button', { name: 'Restore purchases' }))
    expect(service.restore).toHaveBeenCalledOnce()
    expect(service.purchase).not.toHaveBeenCalled()
    expect(await screen.findByText('Purchases restored.')).toBeInTheDocument()
    expect(onRestored).toHaveBeenCalledOnce()
  })
})

describe('Theme shop', () => {
  const shopService = (overrides = {}) => ({
    iapAvailable: true,
    purchase: vi.fn(async key => ({ ok: true, entitlements: key === 'themeBundle' ? { themeBundle: true, themes: [] } : { themeBundle: false, themes: ['arcade'] } })),
    restore: vi.fn(async () => ({ ok: true, entitlements: { themeBundle: false, themes: [] } })),
    ...overrides,
  })

  it('locks unowned paid styles in the picker and previews them instead of applying', async () => {
    const onChange = vi.fn()
    const onPreview = vi.fn()
    renderInTheme(
      <StylePicker value="tens" isLocked={id => id === 'arcade'} prices={{ 'theme:arcade': '$0.99' }} onChange={onChange} onPreview={onPreview} />,
    )
    const arcade = screen.getByRole('button', { name: 'preview Arcade style (locked)' })
    expect(arcade).toHaveTextContent('🔒 $0.99')
    await userEvent.click(arcade)
    expect(onPreview).toHaveBeenCalledWith('arcade')
    expect(onChange).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: 'use Classic style' }))
    expect(onChange).toHaveBeenCalledWith('classic')
  })

  it('marks the previewed style as selected while it is drawn', () => {
    renderInTheme(<StylePicker value="tens" previewing="arcade" isLocked={id => id === 'arcade'} />)
    expect(screen.getByRole('button', { name: 'preview Arcade style (locked)' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'use Tens style' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('buys the previewed style or All themes and applies the style', async () => {
    const service = shopService()
    const onBought = vi.fn()
    renderInTheme(<ThemeShopPanel style="arcade" prices={{ 'theme:arcade': '$0.99', themeBundle: '$9.99' }} onBought={onBought} service={service} />)
    expect(screen.getByText(/including future ones, and removes ads/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'buy Arcade style' }))
    expect(service.purchase).toHaveBeenCalledWith('theme:arcade')
    expect(onBought).toHaveBeenCalledWith('arcade')
    const bundle = screen.getByRole('button', { name: 'buy all themes' })
    expect(bundle).toHaveTextContent('All themes · $9.99')
    await userEvent.click(bundle)
    expect(service.purchase).toHaveBeenCalledWith('themeBundle')
    expect(onBought).toHaveBeenCalledTimes(2)
  })

  it('stays quiet on cancel, explains a failed or empty restore, and stops the preview', async () => {
    const onBought = vi.fn()
    const onStop = vi.fn()
    const service = shopService({ purchase: vi.fn(async () => ({ ok: false, cancelled: true })) })
    renderInTheme(<ThemeShopPanel style="forge" onBought={onBought} onStop={onStop} service={service} />)
    await userEvent.click(screen.getByRole('button', { name: 'buy Forge style' }))
    expect(screen.queryByText(/could not complete/)).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'restore purchases' }))
    expect(await screen.findByText('No purchase of this was found.')).toBeInTheDocument()
    service.purchase.mockResolvedValueOnce({ ok: false, reason: 'purchase_failed' })
    await userEvent.click(screen.getByRole('button', { name: 'buy all themes' }))
    expect(await screen.findByText(/could not complete/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'stop preview' }))
    expect(onStop).toHaveBeenCalled()
    expect(onBought).not.toHaveBeenCalled()
  })

  it('sells All themes on its own under the picker', async () => {
    const service = shopService()
    renderInTheme(<AllThemesOffer price="$9.99" service={service} />)
    await userEvent.click(screen.getByRole('button', { name: 'buy all themes' }))
    expect(service.purchase).toHaveBeenCalledWith('themeBundle')
    expect(await screen.findByText(/Every style is yours, and ads are gone/)).toBeInTheDocument()
  })
})

describe('CloudSaveSection', () => {
  it('renders nothing when cloud save is not configured', () => {
    const { container } = renderInTheme(<CloudSaveSection game={fakeGame()} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('signs in with email and password', async () => {
    const backend = fakeBackend()
    renderInTheme(<CloudSaveSection enabled game={fakeGame()} loadBackend={async () => backend} />)
    await userEvent.type(await screen.findByLabelText('cloud backup email'), 'p@example.com')
    await userEvent.type(screen.getByLabelText('cloud backup password'), 'hunter22')
    await userEvent.click(screen.getByRole('button', { name: 'sign in to cloud backup' }))
    expect(backend.signIn).toHaveBeenCalledWith('p@example.com', 'hunter22')
  })

  it('uploads and downloads the active save', async () => {
    const backend = fakeBackend({ uid: 'u1', email: 'p@example.com' })
    const game = fakeGame()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderInTheme(<CloudSaveSection enabled game={game} loadBackend={async () => backend} />)
    await userEvent.click(await screen.findByRole('button', { name: 'back up progress to the cloud' }))
    expect(backend.uploadSave).toHaveBeenCalledWith(expect.objectContaining({ payload: '{"local":true}', platform: 'web' }))
    await userEvent.click(screen.getByRole('button', { name: 'restore from cloud backup' }))
    await waitFor(() => expect(game.applyCloudSave).toHaveBeenCalledWith('{"saved":true}'))
  })

  it('deletes the account and its data after password confirmation', async () => {
    const backend = fakeBackend({ uid: 'u1', email: 'p@example.com' })
    renderInTheme(<CloudSaveSection enabled game={fakeGame()} loadBackend={async () => backend} />)
    await userEvent.click(await screen.findByRole('button', { name: 'delete account and data' }))
    await userEvent.type(screen.getByLabelText('confirm password to delete account'), 'hunter22')
    await userEvent.click(screen.getByRole('button', { name: 'Delete forever' }))
    expect(backend.deleteAccount).toHaveBeenCalledWith('hunter22')
    expect(await screen.findByText(/account and cloud backup were deleted/)).toBeInTheDocument()
  })

  it('explains a failed delete without claiming success', async () => {
    const backend = fakeBackend({ uid: 'u1', email: 'p@example.com' })
    backend.deleteAccount.mockResolvedValue({ ok: false, step: 'reauthenticate', code: 'auth/invalid-credential' })
    renderInTheme(<CloudSaveSection enabled game={fakeGame()} loadBackend={async () => backend} />)
    await userEvent.click(await screen.findByRole('button', { name: 'delete account and data' }))
    await userEvent.click(screen.getByRole('button', { name: 'Delete forever' }))
    expect(await screen.findByText(/Password is incorrect — nothing was deleted/)).toBeInTheDocument()
  })
})

describe('CloudSaveSection delete re-entry', () => {
  it('disables the confirm button while the delete is in flight', async () => {
    const backend = fakeBackend({ uid: 'u1', email: 'p@example.com' })
    let finish
    backend.deleteAccount.mockImplementation(() => new Promise(resolve => { finish = resolve }))
    renderInTheme(<CloudSaveSection enabled game={fakeGame()} loadBackend={async () => backend} />)
    await userEvent.click(await screen.findByRole('button', { name: 'delete account and data' }))
    await userEvent.click(screen.getByRole('button', { name: 'Delete forever' }))
    expect(screen.getByRole('button', { name: 'Delete forever' })).toBeDisabled()
    await act(async () => finish({ ok: true }))
    expect(backend.deleteAccount).toHaveBeenCalledTimes(1)
  })
})

describe('ManualSaveSection', () => {
  it('credits a successful clipboard copy but not a rejected copy or missing snapshot', async () => {
    const user = userEvent.setup()
    const write = vi.spyOn(navigator.clipboard, 'writeText')
      .mockRejectedValueOnce(new Error('clipboard blocked'))
      .mockResolvedValue(undefined)
    const game = fakeGame()
    renderInTheme(<ManualSaveSection game={game} />)
    const copy = screen.getByRole('button', { name: 'Copy backup' })

    await user.click(copy)
    expect(await screen.findByText(/copy it manually/)).toBeInTheDocument()
    expect(game.manualBackupComplete).not.toHaveBeenCalled()
    expect(screen.getByRole('textbox', { name: 'backup contents' })).toHaveValue('{"local":true}')

    await user.click(copy)
    expect(await screen.findByText(/copied to clipboard/)).toBeInTheDocument()
    expect(game.manualBackupComplete).toHaveBeenCalledTimes(1)
    expect(write).toHaveBeenLastCalledWith('{"local":true}')

    game.prepareManualBackup.mockReturnValueOnce(null)
    await user.click(copy)
    expect(write).toHaveBeenCalledTimes(2)
    expect(game.manualBackupComplete).toHaveBeenCalledTimes(1)
  })

  it('offers an export but no file or paste controls in the main game', () => {
    renderInTheme(<ManualSaveSection game={fakeGame()} />)
    expect(screen.getByRole('button', { name: 'Copy backup' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Download file' })).toBeInTheDocument()
    expect(screen.queryByRole('textbox', { name: 'backup contents' })).not.toBeInTheDocument()
    expect(screen.queryByLabelText('backup file')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Restore backup' })).not.toBeInTheDocument()
  })

  it('keeps Sandbox restore locked without Lab Access', () => {
    const restore = vi.fn()
    renderInTheme(<SandboxRestoreSection restoreBackup={restore} unlocked={false} />)
    expect(screen.getByText(/Lab Access is included with Supporter/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Restore backup' })).not.toBeInTheDocument()
    expect(restore).not.toHaveBeenCalled()
  })

  it.each(['paste', 'file'])('restores only into Sandbox after confirmation: %s', async source => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true)
    const restore = vi.fn(async () => ({ ok: true }))
    renderInTheme(<SandboxRestoreSection restoreBackup={restore} unlocked />)
    if (source === 'file') {
      fireEvent.change(screen.getByLabelText('backup file'), { target: { files: [{ text: async () => '{"a":1}' }] } })
      await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue('{"a":1}'))
    } else {
      await userEvent.click(screen.getByRole('textbox'))
      await userEvent.paste('{"a":1}')
    }
    await userEvent.click(screen.getByRole('button', { name: 'Restore backup' }))
    expect(confirm).toHaveBeenCalledWith(expect.stringContaining('Your main game will not change'))
    expect(restore).toHaveBeenCalledWith('{"a":1}')
    expect(await screen.findByText('Backup restored in Sandbox.')).toBeInTheDocument()
  })

  it('keeps the entered backup when validation fails', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderInTheme(<SandboxRestoreSection restoreBackup={async () => ({ ok: false, reason: 'invalid_json' })} unlocked />)
    await userEvent.click(screen.getByRole('textbox'))
    await userEvent.paste('nope')
    await userEvent.click(screen.getByRole('button', { name: 'Restore backup' }))
    expect(await screen.findByText('That is not a valid backup.')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toHaveValue('nope')
  })
})

const setupICloudDevice = (sync = {}) => {
  const backend = { deviceList: vi.fn().mockResolvedValue({ accountToken: 'A', localId: 'me', entries: [] }) }
  const game = { savesMeta: { slots: [] }, prepareICloudRestore: () => vi.fn() }
  const controller = { linked: true, busy: false, status: 'idle', deviceName: '', savedAt: null,
    renameDevice: vi.fn(), afterCopy: vi.fn(), backUpThisProgress: vi.fn().mockResolvedValue(true), ...sync }
  render(<ThemeProvider mode="dark"><ICloudDeviceBackupSection backend={backend} game={game} slotId="0" sync={controller} /></ThemeProvider>)
  return { backend, controller }
}

describe('always-on iCloud Backup settings', () => {
  it('has no on/off switch and says the device backs up automatically', () => {
    setupICloudDevice()
    expect(screen.queryByRole('switch')).toBeNull()
    expect(screen.getByText(/Backs up this device automatically/)).toBeTruthy()
    expect(screen.getByRole('button', { name: /^Snapshots Restore a save from another device/ })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /Back up this progress instead/ })).toBeNull()
  })

  it('shows the last backup time once one exists', () => {
    setupICloudDevice({ status: 'uploaded', savedAt: '2026-12-21T10:00:00.000Z' })
    expect(screen.getByText(/This device is backed up/)).toBeTruthy()
    expect(screen.getByText(/^Last backup:/)).toBeTruthy()
  })

  it('replaces this device’s own backup only after a confirmation', async () => {
    const user = userEvent.setup()
    const { controller } = setupICloudDevice({ status: 'backup_changed' })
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
