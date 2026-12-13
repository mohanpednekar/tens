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

const renderSettings = (props = {}) => render(
  <ThemeProvider mode="dark">
    <SettingsPage game={{ state: createInitialGameState(), actions: {} }} {...props} />
  </ThemeProvider>,
)

beforeEach(() => {
  storefront.iapAvailable = false
  vi.clearAllMocks()
})

it('shows web Supporter redemption but omits Restore Purchases when no storefront is available', () => {
  renderSettings()
  const purchases = screen.getByRole('region', { name: 'Purchases' })
  expect(within(purchases).getByRole('button', { name: 'Supporter settings' })).toBeInTheDocument()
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

it('puts save, display, feedback, tools, purchase, and about decisions in order, followed by reset', () => {
  renderSettings({ achievementNotificationSeconds: 10, onAchievementNotificationSecondsChange: vi.fn() })
  expect(screen.getAllByRole('heading', { level: 2 }).map(heading => heading.textContent)).toEqual([
    'Saved Progress', 'Display', 'Feedback', 'Game Tools', 'Purchases', 'About',
  ])
  const groupOf = label => screen.getByRole('heading', { name: label, exact: true }).parentElement
  expect(within(groupOf('Saved Progress')).getByRole('button', { name: 'Game slots settings' })).toBeInTheDocument()
  expect(within(groupOf('Saved Progress')).getByRole('button', { name: 'Back up progress settings' })).toBeInTheDocument()
  expect(within(groupOf('Display')).getByRole('group', { name: 'theme preference' })).toBeInTheDocument()
  expect(within(groupOf('Feedback')).getByRole('button', { name: 'Achievement notifications settings' })).toHaveAccessibleDescription('10 s')
  expect(within(groupOf('Game Tools')).getByRole('button', { name: 'Tens Labs settings' })).toBeInTheDocument()
  expect(within(groupOf('About')).getByRole('button', { name: 'Legal settings' })).toBeInTheDocument()
  const disclosure = screen.getByRole('button', { name: /^Reset & erase/ })
  expect(disclosure).toHaveAttribute('aria-expanded', 'false')
  expect(screen.queryByRole('button', { name: 'Erase all game progress' })).not.toBeInTheDocument()
})

it('omits empty feedback and purchase groups in unsupported Sandbox settings', () => {
  renderSettings({ game: { state: createInitialGameState(), actions: {}, sandboxActive: true } })
  for (const label of ['Saved Progress', 'Feedback', 'Purchases']) {
    expect(screen.queryByRole('heading', { name: label, exact: true })).not.toBeInTheDocument()
  }
  expect(screen.getByRole('button', { name: /^Reset Sandbox/ })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Erase all game progress' })).not.toBeInTheDocument()
})
