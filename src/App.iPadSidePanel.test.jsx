import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, vi } from 'vitest'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from 'game/guides'
import { createInitialGameState } from 'game/engine'
import App from './App'

// iPad single-screen rollout, Phase 3: on a wide landscape iPad, Settings is its own screen with the
// opened setting in a side panel, instead of a modal sheet over the split panes.
const setViewport = (width, height) => {
  Object.defineProperty(window, 'innerWidth', { value: width, configurable: true })
  Object.defineProperty(window, 'innerHeight', { value: height, configurable: true })
}

const originalRect = HTMLElement.prototype.getBoundingClientRect
let agent
beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('tens_whats_new_seen', '999.0.0')
  window.matchMedia = vi.fn().mockImplementation(query => ({
    matches: false, media: query, onchange: null, addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
  }))
  agent = vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile Safari/604.1')
  setViewport(1133, 744)
  HTMLElement.prototype.getBoundingClientRect = function getBoundingClientRect() {
    // The settings frame and the split panes area both measure as the page area, so the panes fit.
    return this.querySelector?.(':scope > [data-side-panel], :scope > [data-pane="primary"]') ? { width: 1077, height: 744, top: 0, left: 0, right: 1077, bottom: 744 } : originalRect.call(this)
  }
  const state = createInitialGameState()
  localStorage.setItem('tens_game_state', JSON.stringify({ ...state, intro: { ...state.intro, mainGameUnlocked: true } }))
  localStorage.setItem('tens_layout_preference', JSON.stringify({ mode: 'split', ratio: 0.5, pins: {} }))
})

afterEach(() => {
  cleanup()
  HTMLElement.prototype.getBoundingClientRect = originalRect
  agent.mockRestore()
  vi.restoreAllMocks()
})

test('iPad Settings opens as a screen with the chosen setting in the side panel', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /^open settings$/i }))

  expect(screen.queryByRole('dialog', { name: 'Settings' })).toBeNull()
  expect(await screen.findByRole('heading', { level: 1, name: /^settings$/i })).toBeInTheDocument()
  const panel = await screen.findByRole('complementary')
  const first = screen.getAllByRole('button', { name: / settings$/ })[0]
  expect(first).toHaveAttribute('aria-expanded', 'true')
  expect(panel).toHaveAccessibleName(first.getAttribute('aria-label').replace(/ settings$/, ''))

  await user.click(screen.getByRole('button', { name: 'About TENS settings' }))
  expect(screen.getByRole('complementary', { name: 'About TENS' })).toBeInTheDocument()
  expect(first).toHaveAttribute('aria-expanded', 'false')

  act(() => {
    setViewport(744, 1133)
    window.dispatchEvent(new Event('resize'))
  })
  await vi.waitFor(() => expect(screen.queryByRole('complementary')).toBeNull())
  expect(screen.getByRole('button', { name: 'About TENS settings' })).toHaveAttribute('aria-expanded', 'true')
  expect(within(screen.getByRole('main')).getByRole('button', { name: 'About TENS settings' })).toBeInTheDocument()
})

test('a desktop browser at the same size keeps the Settings sheet', async () => {
  agent.mockReturnValue('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15')
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /^open settings$/i }))
  expect(screen.queryByRole('complementary')).toBeNull()
})

// From a screen that pairs with another pane, Settings would open as a sheet over the panes. On the
// iPad it still opens as its own screen.
const openSettingsFromProgress = async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /^open progress$/i }))
  // Achievements fills an iPad screen; Milestones still pairs with it.
  await user.click(await screen.findByRole('tab', { name: 'open milestones' }))
  await vi.waitFor(() => expect(document.querySelector('[data-pane="side"]')).not.toBeNull())
  await user.click(screen.getByRole('button', { name: /^open settings$/i }))
}

test('iPad Settings opens as its own screen even beside a second pane', async () => {
  await openSettingsFromProgress()
  expect(await screen.findByRole('heading', { level: 1, name: /^settings$/i })).toBeInTheDocument()
  expect(screen.queryByRole('dialog', { name: 'Settings' })).toBeNull()
})

test('a desktop browser beside a second pane opens the Settings sheet', async () => {
  agent.mockReturnValue('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15')
  await openSettingsFromProgress()
  expect(await screen.findByRole('dialog', { name: 'Settings' })).toBeInTheDocument()
  expect(screen.queryByRole('complementary')).toBeNull()
})

test('iPad Arena puts the picked Sprint\'s details in the side panel', async () => {
  const state = createInitialGameState()
  localStorage.setItem('tens_game_state', JSON.stringify({
    ...state, intro: { ...state.intro, mainGameUnlocked: true }, purge: { ...state.purge, points: 1, count: 1 },
    guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
  }))
  const user = userEvent.setup()
  render(<App />)
  await user.click(await screen.findByRole('button', { name: /^open arena$/i }))
  expect(await screen.findByRole('complementary', { name: 'Daily Sprint' })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'open sprint 1h' }))
  expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
  expect(screen.queryByRole('dialog', { name: 'Weekly Sprint' })).toBeNull()
})

test('iPad Compute shows the picked tier\'s details in the side panel', async () => {
  const state = createInitialGameState()
  localStorage.setItem('tens_game_state', JSON.stringify({
    ...state,
    intro: { ...state.intro, mainGameUnlocked: true },
    computeFlops: { pageUnlocked: true, owned: { flop01: 2 }, cumulativeBoost: {} },
    purge: { ...state.purge, points: 5000, count: 1 },
  }))
  const user = userEvent.setup()
  render(<App />)
  await user.click(await screen.findByRole('button', { name: /^open compute$/i }))
  expect(document.querySelector('[data-pane="side"]')).toBeNull()
  const panel = await screen.findByRole('complementary', { name: 'Cores · KFlops' })
  expect(within(panel).getByText('Owned').nextElementSibling).toHaveTextContent('2')

  const second = screen.getAllByRole('button', { name: / details$/ })[1]
  await user.click(second)
  expect(second).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('complementary')).not.toHaveAccessibleName('Cores · KFlops')

  act(() => {
    setViewport(744, 1133)
    window.dispatchEvent(new Event('resize'))
  })
  await vi.waitFor(() => expect(screen.queryByRole('complementary')).toBeNull())
  expect(second).toHaveAttribute('aria-expanded', 'true')
})

test('iPad Achievements shows the picked achievement in the side panel', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /^open progress$/i }))
  await screen.findByRole('complementary')
  expect(document.querySelector('[data-pane="side"]')).toBeNull()

  const rows = screen.getAllByRole('button', { name: / details$/ })
  const pick = rows[rows.length - 1]
  await user.click(pick)
  expect(pick).toHaveAttribute('aria-expanded', 'true')
  const panel = screen.getByRole('complementary')
  expect(within(panel).getByLabelText(/ requirement$/)).toBeInTheDocument()

  act(() => {
    setViewport(744, 1133)
    window.dispatchEvent(new Event('resize'))
  })
  await vi.waitFor(() => expect(screen.queryByRole('complementary')).toBeNull())
  expect(pick).toHaveAttribute('aria-expanded', 'true')
})

test('iPad Firmware upgrades show the picked upgrade\'s details in the side panel', async () => {
  const state = createInitialGameState()
  localStorage.setItem('tens_game_state', JSON.stringify({
    ...state, intro: { ...state.intro, mainGameUnlocked: true }, purge: { ...state.purge, points: 1, count: 1 },
    guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
  }))
  const user = userEvent.setup()
  render(<App />)
  await user.click(await screen.findByRole('button', { name: /^open upgrades$/i }))
  expect(document.querySelector('[data-pane="side"]')).toBeNull()
  // Automation keeps the full width for its cells.
  expect(screen.queryByRole('complementary')).toBeNull()

  await user.click(await screen.findByRole('button', { name: /next screen: prestige/i }))
  const panel = await screen.findByRole('complementary', { name: 'Speed bonus' })
  expect(within(panel).getByLabelText('Speed bonus description')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Sleep mode details' }))
  expect(screen.getByRole('complementary', { name: 'Sleep mode' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Speed bonus details' })).toHaveAttribute('aria-expanded', 'false')

  act(() => {
    setViewport(744, 1133)
    window.dispatchEvent(new Event('resize'))
  })
  await vi.waitFor(() => expect(screen.queryByRole('complementary')).toBeNull())
  expect(screen.getByRole('button', { name: 'Sleep mode details' })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByLabelText('Sleep mode description')).toBeInTheDocument()
})

test('iPad Dev Mode keeps the Variables editor in the side panel while the dev game plays', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /open dev mode/i }))
  expect(await screen.findByRole('heading', { level: 1, name: /^dev mode$/i })).toBeInTheDocument()
  // The main game shows no editor, so the page keeps its single column.
  expect(screen.queryByRole('complementary')).toBeNull()

  await user.click(screen.getByRole('button', { name: 'dev mode' }))
  const panel = await screen.findByRole('complementary', { name: 'Variables' })
  expect(within(panel).getByRole('searchbox', { name: 'search variables' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Close Variables' })).toBeNull()
  expect(within(screen.getByRole('main')).getByLabelText('dev controls section')).toBeInTheDocument()

  await user.type(within(panel).getByRole('searchbox', { name: 'search variables' }), 'capacity')
  act(() => {
    setViewport(744, 1133)
    window.dispatchEvent(new Event('resize'))
  })
  await vi.waitFor(() => expect(screen.queryByRole('complementary')).toBeNull())
  expect(within(screen.getByLabelText('variables section')).getByRole('searchbox', { name: 'search variables' })).toHaveValue('capacity')
  await user.click(screen.getByRole('button', { name: 'dev mode' }))
})
