import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import CloudSaveSection from './CloudSaveSection'
import LegalSection from './LegalSection'
import ManualSaveSection from './ManualSaveSection'
import StoreSection from './StoreSection'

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

const fakeGame = () => ({
  exportSaveJson: vi.fn(() => '{"local":true}'),
  applyCloudSave: vi.fn(() => ({ ok: true })),
})

afterEach(() => vi.restoreAllMocks())

describe('LegalSection', () => {
  it('links the hosted Privacy Policy and Terms of Use', () => {
    renderInTheme(<LegalSection />)
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', 'https://tens.mohanpednekar.com/privacy')
    expect(screen.getByRole('link', { name: 'Terms of Use' })).toHaveAttribute('href', 'https://tens.mohanpednekar.com/terms')
  })
})

describe('StoreSection', () => {
  it('renders nothing with the default (no-op) monetization service', () => {
    const { container } = renderInTheme(<StoreSection />)
    expect(container).toBeEmptyDOMElement()
  })

  const fakeService = ({ adsAvailable, removeAds = false }) => ({
    adsAvailable, iapAvailable: true,
    getEntitlements: vi.fn(async () => ({ removeAds })),
    purchase: vi.fn(async () => ({ ok: true, entitlements: { removeAds: true } })),
    restore: vi.fn(async () => ({ ok: true, entitlements: { removeAds: true } })),
  })

  it('offers one-time Support TENS without listing Remove ads or a tip in an ads-off build', async () => {
    const service = fakeService({ adsAvailable: false })
    renderInTheme(<StoreSection service={service} />)
    const support = await screen.findByRole('button', { name: 'Support TENS' })
    expect(screen.queryByRole('button', { name: 'Remove ads' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Leave a tip' })).not.toBeInTheDocument()
    await userEvent.click(support)
    expect(service.purchase).toHaveBeenCalledWith('supportTens')
    expect(await screen.findByText('Thank you for supporting TENS!')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Support TENS' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Leave a tip' }))
    expect(service.purchase).toHaveBeenCalledWith('supportTip')
  })

  it('offers standalone Remove ads only for an ads-enabled non-owner and re-evaluates after restore', async () => {
    const service = fakeService({ adsAvailable: true })
    renderInTheme(<StoreSection service={service} />)
    expect(await screen.findByRole('button', { name: 'Remove ads' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Leave a tip' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /^restore purchases$/i }))
    expect(service.restore).toHaveBeenCalledOnce()
    expect(screen.getByText(/Ads removed/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Remove ads' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Leave a tip' })).toBeInTheDocument()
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
    await userEvent.type(await screen.findByLabelText('cloud save email'), 'p@example.com')
    await userEvent.type(screen.getByLabelText('cloud save password'), 'hunter22')
    await userEvent.click(screen.getByRole('button', { name: 'sign in to cloud save' }))
    expect(backend.signIn).toHaveBeenCalledWith('p@example.com', 'hunter22')
  })

  it('uploads and downloads the active save', async () => {
    const backend = fakeBackend({ uid: 'u1', email: 'p@example.com' })
    const game = fakeGame()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderInTheme(<CloudSaveSection enabled game={game} loadBackend={async () => backend} />)
    await userEvent.click(await screen.findByRole('button', { name: 'upload save to cloud' }))
    expect(backend.uploadSave).toHaveBeenCalledWith(expect.objectContaining({ payload: '{"local":true}', platform: 'web' }))
    await userEvent.click(screen.getByRole('button', { name: 'download cloud save' }))
    await waitFor(() => expect(game.applyCloudSave).toHaveBeenCalledWith('{"saved":true}'))
  })

  it('deletes the account and its data after password confirmation', async () => {
    const backend = fakeBackend({ uid: 'u1', email: 'p@example.com' })
    renderInTheme(<CloudSaveSection enabled game={fakeGame()} loadBackend={async () => backend} />)
    await userEvent.click(await screen.findByRole('button', { name: 'delete account and data' }))
    await userEvent.type(screen.getByLabelText('confirm password to delete account'), 'hunter22')
    await userEvent.click(screen.getByRole('button', { name: 'Delete forever' }))
    expect(backend.deleteAccount).toHaveBeenCalledWith('hunter22')
    expect(await screen.findByText(/account and cloud save were deleted/)).toBeInTheDocument()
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
  it('imports pasted JSON into the active slot after confirmation', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const game = fakeGame()
    renderInTheme(<ManualSaveSection game={game} />)
    await userEvent.click(screen.getByRole('textbox', { name: 'save JSON' }))
    await userEvent.paste('{"a":1}')
    await userEvent.click(screen.getByRole('button', { name: /import/i }))
    expect(game.applyCloudSave).toHaveBeenCalledWith('{"a":1}')
    expect(screen.getByText('Save imported.')).toBeInTheDocument()
  })

  it('shows an error for an invalid save', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const game = { ...fakeGame(), applyCloudSave: vi.fn(() => ({ ok: false, reason: 'invalid_json' })) }
    renderInTheme(<ManualSaveSection game={game} />)
    await userEvent.click(screen.getByRole('textbox', { name: 'save JSON' }))
    await userEvent.paste('nope')
    await userEvent.click(screen.getByRole('button', { name: /import/i }))
    expect(screen.getByText('That is not valid save JSON.')).toBeInTheDocument()
  })
})
