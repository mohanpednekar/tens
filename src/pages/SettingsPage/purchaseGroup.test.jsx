import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { createInitialGameState } from 'game/engine'
import { ThemeProvider } from 'theme'
import { createNoopMonetizationService } from 'services/monetization/noop'
import SettingsPage from '.'

const { storefront } = vi.hoisted(() => ({ storefront: { iapAvailable: false, restore: vi.fn(), purchase: vi.fn() } }))
vi.mock('services/monetization', () => ({
  getMonetizationService: () => ({ ...createNoopMonetizationService(), ...storefront }),
}))

const renderSettings = () => render(
  <ThemeProvider mode="dark">
    <SettingsPage game={{ state: createInitialGameState(), actions: {} }} />
  </ThemeProvider>,
)

beforeEach(() => {
  storefront.iapAvailable = false
  vi.clearAllMocks()
})

it('omits the Purchases section when the storefront is disabled', () => {
  renderSettings()
  expect(screen.queryByRole('region', { name: 'Purchases' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Restore purchases' })).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Back up progress settings' })).toBeInTheDocument()
  expect(storefront.restore).not.toHaveBeenCalled()
})

it('puts the restore action and its busy/result states in a dedicated Purchases section, separate from backups', async () => {
  storefront.iapAvailable = true
  let completeRestore
  storefront.restore.mockImplementationOnce(() => new Promise(resolve => { completeRestore = resolve }))
  renderSettings()

  const purchases = screen.getByRole('region', { name: 'Purchases' })
  const restore = within(purchases).getByRole('button', { name: 'Restore purchases' })
  expect(screen.getAllByRole('button', { name: 'Restore purchases' })).toHaveLength(1)
  expect(purchases).not.toContainElement(screen.getByRole('button', { name: 'Back up progress settings' }))
  expect(storefront.restore).not.toHaveBeenCalled()

  fireEvent.click(restore)
  expect(restore).toBeDisabled()
  expect(restore).toHaveTextContent('Restoring…')
  expect(storefront.restore).toHaveBeenCalledOnce()
  expect(storefront.purchase).not.toHaveBeenCalled()

  await act(async () => completeRestore({ ok: true, entitlements: { sandbox: true } }))
  expect(within(purchases).getByRole('status')).toHaveTextContent('Purchases restored.')
  expect(restore).toBeEnabled()
})
