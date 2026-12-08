import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import CloudSaveSection from './CloudSaveSection'
import LegalSection from './LegalSection'
import ManualSaveSection from './ManualSaveSection'
import PurchaseAction from './PurchaseAction'
import AboutSection from './AboutSection'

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
  return {
    exportSaveJson: vi.fn(() => '{"local":true}'),
    applyCloudSave: vi.fn(() => ({ ok: true })),
    manualBackupComplete,
    prepareManualBackup: vi.fn(() => ({ json: '{"local":true}', complete: manualBackupComplete })),
  }
}

afterEach(() => vi.restoreAllMocks())

describe('LegalSection', () => {
  it('links the hosted Privacy Policy and Terms of Use', () => {
    renderInTheme(<LegalSection />)
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', 'https://tens.mohanpednekar.com/privacy')
    expect(screen.getByRole('link', { name: 'Terms of Use' })).toHaveAttribute('href', 'https://tens.mohanpednekar.com/terms')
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

  it('imports pasted JSON into the active slot after confirmation', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const game = fakeGame()
    renderInTheme(<ManualSaveSection game={game} />)
    await userEvent.click(screen.getByRole('textbox', { name: 'backup contents' }))
    await userEvent.paste('{"a":1}')
    await userEvent.click(screen.getByRole('button', { name: /import/i }))
    expect(game.applyCloudSave).toHaveBeenCalledWith('{"a":1}')
    expect(screen.getByText('Progress restored.')).toBeInTheDocument()
    expect(game.manualBackupComplete).not.toHaveBeenCalled()
  })

  it('shows an error for an invalid save', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const game = { ...fakeGame(), applyCloudSave: vi.fn(() => ({ ok: false, reason: 'invalid_json' })) }
    renderInTheme(<ManualSaveSection game={game} />)
    await userEvent.click(screen.getByRole('textbox', { name: 'backup contents' }))
    await userEvent.paste('nope')
    await userEvent.click(screen.getByRole('button', { name: /import/i }))
    expect(screen.getByText('That is not a valid backup.')).toBeInTheDocument()
  })
})
