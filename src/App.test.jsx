import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeAll, beforeEach, vi } from 'vitest'
import { version } from '../package.json'
import { GUIDE_DEFINITIONS } from 'game/guides'
import { ThemeProvider } from 'theme'
import { themes } from 'theme/tokens'
import { applyAutobuyerMilestones, createInitialGameState, getAutobuyerIntervalMaxLevel, getAutobuyerSpeedUpgradeMaxLevel, getAutomationIntervalMaxLevel, getTierTickspeedIntervalMaxLevel, formatBitsInNearestUnit, formatDiskSize, formatDiskSizeInPoolUnit, formatDiskSizeStable, formatOfflineDuration, expediteDiskFill, getIntroProductionRate, getPoolBufferBits, getPoolAvailableFillRate, getStoragePoolBandwidth, getTierCost } from 'game/engine'
import {
  ACHIEVEMENT_DEFINITIONS,
  BITS_PER_BYTE,
  COMPUTE_BOOST_MAX_STACKS,
  COMPUTE_BOOST_PRESETS,
  COMPUTE_CORES_PER_NODE,
  COMPUTE_ENTITY_CAP,
  COMPUTE_ENTITY_AUTO_MERGE_CAP,
  COMPUTE_FLOPS_REVEAL_PP,
  COMPUTE_MERGE_RATIO,
  DATA_LAKE_CAPACITY_BY_LEVEL,
  DATA_LAKE_CAPACITY_MAX_LEVEL,
  DATA_LAKE_OVERFLOW_MAX_PERCENT,
  DATA_LAKE_OVERFLOW_MIN_PERCENT,
  DAILY_CHALLENGES_FEATURE,
  DEFAULT_PURCHASE_BLOCK_SIZE,
  DISK_ARRAY_LADDER_CAP,
  DISK_CACHE_BLOCK_COUNT,
  DISK_BUILD_COST_MULTIPLIER,
  ERA_ELIGIBILITY_PP,
  FILL_MULTIPLIER_TAP_BONUS_PERCENT,
  FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT,
  INTRO_BITS_PER_KILOBYTE_CONVERSION,
  INTRO_BYTE_COMBINE_COST,
  INTRO_CAPACITY_CAP_BITS,
  INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
  INTRO_DISK_UNLOCK_CAPACITY,
  INTRO_STARTING_CAPACITY,
  INTRO_STARTING_TICK_SPEED_SECONDS,
  PURGE_THRESHOLD,
  TICK_RATE_MS,
  TIER_DEFINITIONS,
  DISK_LADDER_BASE_SIZE_BITS,
  DATA_STREAM_SPEED_EXPONENT_BASE as DATA_STREAM_SPEED_EXPONENT,
} from 'game/layers'
import { COST_ICON } from 'components/icons'
import { isDevModeActive, loadGameState } from 'game/storage'
import { SANDBOX_RETURN_WINDOW_MS } from 'game/sandboxStorage'
import { POOL_2_VISIBLE_CAPACITY, FRESH_CYCLE_BLOCK_BITS, derivePurchaseFieldsFromCounts, seedMainGameState, expandSettingsSections, openSettings, openPerksTab, openFactorySync } from './appTestHarness'
import App, { loadWithReload, RELOAD_FLAG, RELOAD_WINDOW_MS } from './App'
import { trackNativeConfirm } from 'components/ConfirmDialog'
import DiskArrayRow from 'components/DiskArrayRow'
import ByteFoundryPage, { formatBitsTransition, getBufferSecondsToFull } from 'pages/ByteFoundryPage'

// PerksPage is a React.lazy chunk: load it once up front so every test (alone or in order) sees it resolve at the same speed.
beforeAll(() => import('pages/PerksPage'))

beforeEach(() => {
  localStorage.clear()
  window.matchMedia = vi.fn().mockImplementation(query => ({
    matches: query.includes('light') ? false : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
})

afterEach(() => {
  cleanup() // unmount before restoring real timers (see CLAUDE.md Testing)
  vi.useRealTimers()
  vi.restoreAllMocks()
})

test('a single prelude precedes Ping and the first toast stays in front of play', async () => {
  vi.useFakeTimers()
  render(<App />)
  const prelude = screen.getByRole('dialog', { name: 'One bit left' })
  expect(screen.queryByRole('button', { name: 'ping to generate a bit' })).not.toBeInTheDocument()
  fireEvent.click(within(prelude).getByRole('button', { name: 'Start' }))
  const ping = screen.getByRole('button', { name: 'ping to generate a bit' })
  expect(screen.getAllByRole('button')).toEqual([ping])
  expect(ping).toHaveFocus()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  fireEvent.click(ping)
  expect(screen.getByText('0 → 1 bit')).toBeVisible()
  expect(screen.getByText('Now fill it.')).toBeVisible()
  expect(ping).toHaveAttribute('aria-disabled', 'true')
  fireEvent.click(ping)
  expect(loadGameState().intro.bits).toBe(1)
  expect(screen.getByText('Byte Generator unlocked.')).toBeVisible()
  act(() => { vi.advanceTimersByTime(1100) })
  expect(screen.getByRole('heading', { name: 'Collect 8 bits' })).toBeVisible()
  expect(screen.getByText('Byte Generator unlocked.')).toBeVisible()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('an existing Compile save keeps the offline notice but skips the old finale', () => {
  localStorage.setItem('tens_game_state', JSON.stringify({
    intro: { byteCreated: true },
    guides: { catalog: 2, seen: { lastBit: '0.51.0' } },
  }))
  localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))
  render(<App />)
  expect(screen.getByRole('dialog', { name: 'offline progress notice' })).toBeVisible()
  expect(screen.queryByRole('dialog', { name: 'Company at last' })).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /dismiss offline progress notice/i }))
  expect(screen.getByRole('heading', { name: 'Grow the Data Stream to 10 B' })).toBeVisible()
  expect(screen.queryByRole('dialog', { name: 'Company at last' })).not.toBeInTheDocument()
})

test('an unfinished legacy story returns to its existing bit balance', () => {
  localStorage.setItem('tens_game_state', JSON.stringify({
    intro: { bits: 1 },
    guides: { catalog: 2, seen: {}, openingScene: 1, openingVersion: 2 },
  }))
  render(<App />)
  expect(screen.getByRole('heading', { name: 'Collect 8 bits' })).toBeVisible()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(loadGameState().intro.bits).toBe(1)
})

test('a new player at 03:00 gets no Night owl toast during the prelude', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 11, 10, 3))
  vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
  render(<App />)
  expect(screen.getByRole('dialog', { name: 'One bit left' })).toBeVisible()
  expect(loadGameState().achievements.earned.nightOwl).toBeUndefined()
})

test('a returning player who already took the shift can Ping without replaying the opening beat', async () => {
  localStorage.setItem('tens_game_state', JSON.stringify({
    intro: { bits: 0 },
    guides: { catalog: 2, seen: { lastBit: '0.51.0' } },
  }))
  render(<App />)
  expect(screen.getByRole('heading', { level: 1, name: 'Byte Foundry' })).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'ping to generate a bit' }))
  expect(screen.queryByText('0 → 1 bit')).not.toBeInTheDocument()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(loadGameState().intro.bits).toBe(1)
})

test('the 16th Purge grants the Dividend and level 2 can be bought for 100 PP', async () => {
  const user = userEvent.setup()
  const fresh = createInitialGameState()
  seedMainGameState({
    resources: { base: PURGE_THRESHOLD },
    purge: { ...fresh.purge, points: 99, count: 15, unboundedUnlocked: true },
    guides: { ...fresh.guides, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(def => [def.id, version])) },
  })
  render(<App />)
  await user.click(screen.getByRole('button', { name: /^open upgrades$/i }))
  const prestige = await screen.findByRole('tab', { name: /open prestige/i }, { timeout: 10000 })
  await user.click(prestige)
  expect(screen.queryByLabelText('purge dividend upgrade')).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: /^open byte factory$/i }))
  await user.click(screen.getByRole('button', { name: 'purge points display', exact: true }))
  await user.click(within(screen.getByRole('dialog', { name: 'Purge?' })).getByRole('button', { name: 'Purge', exact: true }))
  await user.click(screen.getByRole('button', { name: /^open upgrades$/i }))
  const prestigeTab = await screen.findByRole('tab', { name: /open prestige/i })
  if (prestigeTab.getAttribute('aria-selected') !== 'true') await user.click(prestigeTab)
  const level2 = await screen.findByRole('button', { name: 'Buy Purge Dividend 20% for 100 Purge Points' })
  expect(level2).toBeEnabled()
  await user.click(level2)
  const level3 = await screen.findByRole('button', { name: 'Buy Purge Dividend 30% for 1e4 Purge Points' })
  expect(level3).toBeDisabled()
})

test('reselecting Firmware cycles visible tabs and reentering opens the default tab', async () => {
  const user = userEvent.setup()
  seedMainGameState({ purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 } })
  render(<App />)

  const firmware = screen.getByRole('button', { name: /^open upgrades$/i })
  const selected = () => screen.getByRole('tab', { selected: true })
  await user.click(firmware)
  // Firmware is a React.lazy chunk: wait for its tabs.
  expect(await screen.findByRole('tab', { selected: true }, { timeout: 10000 })).toHaveAccessibleName(/open automation/i)
  await user.click(firmware)
  expect(selected()).toHaveAccessibleName(/open upgrade controls/i)
  await user.click(firmware)
  expect(selected()).toHaveAccessibleName(/open prestige/i)
  await user.click(firmware)
  expect(selected()).toHaveAccessibleName(/open automation/i)

  await user.click(screen.getByRole('tab', { name: /open prestige/i }))
  await user.click(screen.getByRole('button', { name: /open byte factory/i }))
  await user.click(firmware)
  expect(selected()).toHaveAccessibleName(/open automation/i)
})

test('Purge 5 announces the first Factory Challenge without starting it', async () => {
  const user = userEvent.setup()
  const initial = createInitialGameState()
  seedMainGameState({
    resources: { base: PURGE_THRESHOLD },
    purge: { ...initial.purge, count: 4 },
    achievements: { ...initial.achievements, earned: Object.fromEntries(ACHIEVEMENT_DEFINITIONS.map(def => [def.id, 1])) },
    guides: { ...initial.guides, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(def => [def.id, version])) },
  })
  render(<App />)
  expect(screen.queryByRole('button', { name: 'View Challenges' })).toBeNull()
  await user.click(within(screen.getByRole('dialog', { name: 'Purge ready' })).getByRole('button', { name: 'Purge', exact: true }))
  const view = await screen.findByRole('button', { name: 'View Challenges' }, { timeout: 8000 })
  expect(view).toBeVisible()
  expect(screen.getByText('Half Duplex', { exact: true })).toBeVisible()
  expect(screen.queryByLabelText('active challenge banner')).toBeNull()
  await user.click(view)
  expect(await screen.findByRole('heading', { name: 'Factory Challenges' }, { timeout: 10000 })).toBeVisible()
  expect(screen.queryByRole('dialog', { name: /start F1/i })).toBeNull()
})

test('starting and exiting a Factory Challenge resumes the visible pre-challenge Factory balance', async () => {
  const user = userEvent.setup()
  const initial = createInitialGameState()
  seedMainGameState({
    resources: { base: 123_456 },
    purge: { ...initial.purge, count: 5 },
    guides: { ...initial.guides, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(def => [def.id, version])) },
  })
  render(<App />)
  const factory = () => screen.getByRole('button', { name: /^open byte factory$/i })
  const challenges = () => screen.getByRole('button', { name: /^open challenges$/i })
  expect(screen.getByLabelText('balance in bits: 1.234e5 b')).toBeVisible()
  expect(screen.queryByRole('button', { name: 'View Challenges' })).toBeNull()
  await user.click(challenges())
  const start = await screen.findByRole('button', { name: /^Start challenge F1\b/i }, { timeout: 10000 })
  await user.click(start)
  const startDialog = screen.getByRole('dialog', { name: /^Start F1\b/i })
  expect(startDialog).toHaveTextContent('Your current Purge pauses')
  await user.click(within(startDialog).getByRole('button', { name: 'Start challenge' }))
  await user.click(factory())
  expect(screen.getByRole('button', { name: 'F1 Half Duplex details' })).toBeVisible()
  expect(screen.queryByText('Your main Purge is paused.')).not.toBeInTheDocument()
  expect(screen.queryByLabelText('balance in bits: 1.234e5 b')).toBeNull()
  await user.click(challenges())
  await user.click(screen.getByRole('button', { name: /Exit challenge F1 Half Duplex/i }))
  const exitDialog = screen.getByRole('dialog', { name: 'Exit F1?' })
  expect(exitDialog).toHaveTextContent('Your previous Purge resumes where you left off.')
  await user.click(within(exitDialog).getByRole('button', { name: 'Exit challenge' }))
  await user.click(factory())
  expect(screen.getByLabelText('balance in bits: 1.234e5 b')).toBeVisible()
})

test.each([true, false])('Challenges holds Factory challenges and Arena appears with Sprints (%s)', async dailyEnabled => {
  const enabledBeforeTest = DAILY_CHALLENGES_FEATURE.enabled
  DAILY_CHALLENGES_FEATURE.enabled = dailyEnabled
  try {
    seedMainGameState({ purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 } })
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /^open challenges$/i }))
    // Both pages are React.lazy chunks: wait for each heading before reading it.
    expect(await screen.findByRole('heading', { name: 'Factory Challenges' }, { timeout: 10000 })).toBeInTheDocument()
    expect(screen.queryByLabelText('sprint 10m')).not.toBeInTheDocument()
    const arena = screen.queryByRole('button', { name: /^open arena$/i })
    if (!dailyEnabled) {
      expect(arena).not.toBeInTheDocument()
      return
    }
    fireEvent.click(arena)
    expect(await screen.findByRole('heading', { name: 'Sprints', level: 1 }, { timeout: 10000 })).toBeInTheDocument()
    expect(screen.getByLabelText('sprint 10m')).toBeInTheDocument()
  } finally {
    DAILY_CHALLENGES_FEATURE.enabled = enabledBeforeTest
  }
})

test('choosing a five-second achievement notification unlocks the secret and keeps the device preference', async () => {
  const user = userEvent.setup()
  seedMainGameState()
  const { unmount } = render(<App />)
  await openSettings(user)
  const duration = () => screen.getByRole('slider', { name: 'Achievement notification duration' })
  const notifications = () => within(screen.getByRole('status', { name: 'achievement notifications' }))
  const secret = 'This message will self-destruct in 5 seconds'
  expect(duration()).toHaveValue('10')
  expect(duration()).toHaveAttribute('min', '3')
  expect(duration()).toHaveAttribute('max', '15')
  fireEvent.input(duration(), { target: { value: '5' } })
  expect(duration()).toHaveAttribute('aria-valuetext', '5 seconds')
  expect(notifications().queryByText(secret)).not.toBeInTheDocument()
  fireEvent.input(duration(), { target: { value: '3' } })
  fireEvent.change(duration())
  expect(duration()).toHaveValue('3')
  expect(notifications().queryByText(secret)).not.toBeInTheDocument()
  fireEvent.input(duration(), { target: { value: '5' } })
  fireEvent.change(duration())
  expect(await notifications().findByText(secret)).toBeInTheDocument()
  unmount()
  render(<App />)
  await openSettings(user)
  expect(duration()).toHaveValue('5')
  expect(notifications().queryByText(secret)).not.toBeInTheDocument()
}, 15000)

test('discards open Sandbox confirmations when a long absence returns to the regular game', async () => {
  const user = userEvent.setup()
  const visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
  seedMainGameState({ purge: { points: ERA_ELIGIBILITY_PP } })
  render(<App />)
  await openSettings(user)
  await user.click(await screen.findByRole('button', { name: 'Create Sandbox' }))
  expect(await screen.findByRole('button', { name: 'Exit Sandbox' })).toBeInTheDocument()

  await openSettings(user)
  await user.click(screen.getByRole('button', { name: 'Restart current Purge' }))
  const restart = screen.getByRole('dialog', { name: 'Restart current Purge?' })
  expect(restart).toHaveTextContent('You will see this confirmation only 9 more times.')
  await user.click(within(restart).getByRole('button', { name: 'Cancel' }))
  await user.click(screen.getByRole('button', { name: 'open hyperscale' }))
  await user.click(await screen.findByRole('button', { name: 'Reboot — open confirmation' }))
  expect(screen.getByRole('dialog', { name: 'Reboot?' })).toBeInTheDocument()

  const now = vi.spyOn(Date, 'now').mockReturnValue(Date.now())
  act(() => {
    visibility.mockReturnValue('hidden')
    document.dispatchEvent(new Event('visibilitychange'))
  })
  now.mockReturnValue(Date.now() + SANDBOX_RETURN_WINDOW_MS + 1)
  await act(async () => {
    visibility.mockReturnValue('visible')
    document.dispatchEvent(new Event('visibilitychange'))
  })

  expect(screen.queryByRole('dialog', { name: 'Reboot?' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Exit Sandbox' })).not.toBeInTheDocument()
  expect(loadGameState().era.count).toBe(0)
}, 15000)

test('Sandbox settings keep Tens Labs under Game Tools without exposing main-game saves', async () => {
  const user = userEvent.setup()
  localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 1 } }))
  render(<App />)
  await openSettings(user)
  expect(screen.getByRole('heading', { name: 'Game Tools', level: 2 })).toBeInTheDocument()
  await user.click(await screen.findByRole('button', { name: 'Create Sandbox' }))
  await screen.findByRole('button', { name: 'Exit Sandbox' })
  await openSettings(user)
  expect(screen.getByRole('heading', { name: 'Game Tools', level: 2 })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /Tens Labs/ })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /Game slots/ })).not.toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Display', level: 2 })).toBeInTheDocument()
})

const openPerksTabSync = async tab => {
  fireEvent.click(screen.getByRole('button', { name: /^open upgrades$/i }))
  // Timer-free wait (some callers fake timers): resolve the lazy chunk, then flush its render.
  await act(async () => { await import('pages/PerksPage') })
  fireEvent.click(screen.getByRole('tab', { name: tab }))
}

test('renders the game title and the Kilobytes tier', () => {
  seedMainGameState()
  render(<App />)

  const heading = screen.getByRole('heading', { level: 1, name: /^byte factory$/i })
  expect(heading).toBeInTheDocument()
  expect(heading.closest('header')).not.toBeNull()
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toBeInTheDocument()
  // Money=1 (MONEY_STARTING_AMOUNT) — Kilobytes' per-unit cost is 1,000, so nothing is affordable yet.
  expect(screen.getByRole('button', { name: /buy for 1,000 b\b/i })).toBeDisabled()
})

test('Factory keeps its h1 (hidden visually) once a boost timer bar takes the top of the screen', () => {
  seedMainGameState({
    intro: { mainGameUnlocked: true, computeBoosts: { burst: { queue: [1], remainingSeconds: 30 } } },
  })
  render(<App />)

  const heading = screen.getByRole('heading', { level: 1, name: /^byte factory$/i })
  expect(heading.tagName).toBe('H1')
  expect(heading.closest('header')).toBeNull()
  expect(screen.getByLabelText(/^active turbo compute boost$/i)).toBeInTheDocument()
})

test('Factory keeps its h1 (hidden visually) once a challenge banner takes the top of the screen', () => {
  seedMainGameState({ challenges: { active: 'F1' } })
  render(<App />)

  expect(screen.getByLabelText(/^active challenge banner$/i)).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 1, name: /^byte factory$/i }).closest('header')).toBeNull()
})

test('shows the app version only on the Manual page', async () => {
  const user = userEvent.setup()
  seedMainGameState()
  render(<App />)

  expect(screen.queryByText(`v${version}`)).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: /open manual/i }))
  expect(await screen.findByText(`v${version}`)).toBeInTheDocument()

  await openSettings(user)
  expect(screen.queryByText(`v${version}`)).not.toBeInTheDocument()
})

test('shows a blocking notice and starts fresh when an incompatible save is detected on load', async () => {
  const user = userEvent.setup()
  localStorage.setItem('tens_game_state', JSON.stringify({ resources: { Ones: 100 } }))

  render(<App />)

  expect(screen.getByRole('dialog', { name: /progress not compatible/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /progress not compatible/i })).toBeInTheDocument()
  const persisted = JSON.parse(localStorage.getItem('tens_game_state'))
  expect(persisted.resources.Ones).toBeUndefined()
  expect(persisted.saveSchemaVersion).toBe(3)

  await user.click(screen.getByRole('button', { name: /start fresh/i }))

  expect(screen.queryByRole('dialog', { name: /progress not compatible/i })).not.toBeInTheDocument()
  expect(screen.getByRole('dialog', { name: 'One bit left' })).toBeVisible()
  expect(screen.queryByRole('button', { name: /ping to generate a bit/i })).not.toBeInTheDocument()
})

// Regression: AppNav exposes Foundry/Manual (and later Storage/Compute) as accessibly-labeled
// buttons once the main game is unlocked — this only asserts the accessible surface
// (role + aria-label), since jsdom doesn't render CSS for a visual check.
test('AppNav exposes accessibly-labeled Foundry and the direct utility destinations', () => {
  seedMainGameState()
  render(<App />)

  expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument()

  const foundryButton = screen.getByRole('button', { name: /open byte foundry/i })
  expect(foundryButton).toHaveTextContent(/foundry/i)
  expect(foundryButton).toHaveAttribute('title', 'Byte Foundry — Data Stream and Storage')

  const tiersButton = screen.getByRole('button', { name: /open byte factory/i })
  expect(tiersButton).toHaveTextContent(/factory/i)

  // Progression order: Foundry before Factory in the bar.
  const nav = screen.getByRole('navigation', { name: /main navigation/i })
  const navButtons = within(nav).getAllByRole('button')
  const foundryIndex = navButtons.findIndex(b => /open byte foundry/i.test(b.getAttribute('aria-label') || ''))
  const tiersIndex = navButtons.findIndex(b => /open byte factory/i.test(b.getAttribute('aria-label') || ''))
  expect(foundryIndex).toBeGreaterThanOrEqual(0)
  expect(tiersIndex).toBeGreaterThan(foundryIndex)

  // Storage is folded into Foundry → Disks — not a top-level AppNav item.
  expect(screen.queryByRole('button', { name: /open storage/i })).not.toBeInTheDocument()

  for (const destination of ['progress', 'stats', 'manual', 'settings']) {
    expect(within(nav).getByRole('button', { name: `open ${destination}` })).toBeInTheDocument()
  }
  expect(within(nav).queryByRole('button', { name: /open more menu/i })).not.toBeInTheDocument()
})

test('Progress opens on Achievements and reselecting it cycles to Milestones while keeping Progress selected', async () => {
  const user = userEvent.setup()
  localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 1 } }))
  render(<App />)

  const progress = screen.getByRole('button', { name: 'open progress' })
  await user.click(progress)
  const tabs = screen.getByRole('tablist', { name: 'progress views' })
  const milestones = within(tabs).getByRole('tab', { name: 'open milestones' })
  const achievements = within(tabs).getByRole('tab', { name: 'open achievements' })
  // Achievements is the default subtab and listed first.
  expect(within(tabs).getAllByRole('tab')[0]).toBe(achievements)
  expect(achievements).toHaveAttribute('aria-selected', 'true')
  expect(progress).toHaveAttribute('aria-current', 'page')

  await user.click(progress)
  expect(milestones).toHaveAttribute('aria-selected', 'true')
  expect(progress).toHaveAttribute('aria-current', 'page')
  await user.click(progress)
  expect(achievements).toHaveAttribute('aria-selected', 'true')

  await user.click(milestones)
  expect(milestones).toHaveAttribute('aria-selected', 'true')
  await user.keyboard('{ArrowRight}')
  expect(achievements).toHaveAttribute('aria-selected', 'true')
  expect(achievements).toHaveFocus()
})

test('Dark web is a third Progress subtab once a secret is earned, and reselecting Progress cycles through it', async () => {
  const user = userEvent.setup()
  localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 1 } }))
  const { unmount } = render(<App />)
  await user.click(screen.getByRole('button', { name: 'open progress' }))
  expect(within(screen.getByRole('tablist', { name: 'progress views' })).queryByRole('tab', { name: 'open darkweb' })).toBeNull()
  unmount()

  seedMainGameState({ achievements: { earned: { rtfm: true }, counters: { pings: 0, manualLinks: 1 } } })
  render(<App />)
  const progress = screen.getByRole('button', { name: 'open progress' })
  await user.click(progress)
  const tabs = screen.getByRole('tablist', { name: 'progress views' })
  expect(within(tabs).getAllByRole('tab').map(tab => tab.textContent)).toEqual(['⭐Achievements', '🚩Milestones', '🧅Dark web'])
  expect(screen.queryByLabelText('Dark web achievement group')).toBeNull()
  await user.click(progress)
  await user.click(progress)
  expect(within(tabs).getByRole('tab', { name: 'open darkweb' })).toHaveAttribute('aria-selected', 'true')
  expect(await screen.findByLabelText('Dark web achievement group')).toBeInTheDocument()
  expect(screen.getByLabelText(/^secrets 1 of \d+$/)).toBeInTheDocument()
  await user.click(progress)
  expect(within(tabs).getByRole('tab', { name: 'open achievements' })).toHaveAttribute('aria-selected', 'true')
})

test('The Dark Web onion address awards 404 locally without opening a link', async () => {
  const user = userEvent.setup()
  seedMainGameState({ achievements: { earned: { titleDeed: true }, counters: {} } })
  render(<App />)
  await user.click(screen.getByRole('button', { name: /open progress/i }))
  const tabs = await screen.findByRole('tablist', { name: 'progress views' })
  await user.click(within(tabs).getByRole('tab', { name: 'open darkweb' }))
  const address = await screen.findByRole('button', { name: /\.onion$/ })
  const originalUrl = window.location.href
  expect(address).not.toHaveAttribute('href')
  await user.click(address)
  expect(await secretToast('404 Not Found')).toBeInTheDocument()
  expect(screen.getByText('404 · Address not found.')).toBeInTheDocument()
  expect(screen.queryByText('The Code Is a Lie')).not.toBeInTheDocument()
  expect(address).toHaveFocus()
  expect(window.location.href).toBe(originalUrl)
}, 15000)


test('The bottom bar reaches Progress and Settings from any screen without progress gates', async () => {
  const user = userEvent.setup()
  localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 1 } }))
  render(<App />) // returning to the Foundry gate — no mainGameUnlocked yet

  expect(screen.getByRole('heading', { level: 1, name: /byte foundry/i })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /open byte factory/i })).not.toBeInTheDocument()

  expect(screen.queryByRole('button', { name: /reset game/i })).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: /open progress/i }))
  await user.click(await screen.findByRole('tab', { name: 'open milestones' }))
  // Progress owns the visible title; the subtab's own heading stays for screen readers only (no repeat).
  expect(await screen.findByRole('heading', { level: 1, name: /^progress$/i })).toBeInTheDocument()
  expect(await screen.findByRole('heading', { level: 2, name: /^milestones$/i })).toBeInTheDocument()
  expect(screen.getByLabelText('More milestones to discover')).toBeVisible()
  expect(screen.getByRole('list', { name: /milestones category/i }).textContent).toBe('')

  await user.click(screen.getByRole('button', { name: /open settings/i }))
  // Settings is a React.lazy chunk: its first import in a test file can exceed the 1 s default
  // under CI load (the cause of intermittent 'Unable to find role="heading"' failures).
  await screen.findByRole('heading', { level: 1, name: /^settings$/i }, { timeout: 10000 })
  expandSettingsSections()
  expect(screen.getByRole('heading', { level: 1, name: /^settings$/i })).toBeInTheDocument()
  expect(screen.getByLabelText(/danger zone/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /reset game/i })).toBeInTheDocument()
  expect(screen.getByLabelText(/supporter pack section/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/game slots section/i)).toBeInTheDocument()
  // Progressive reveal: rows for layers a fresh save hasn't reached stay hidden.
  expect(screen.queryByLabelText(/system log section/i)).not.toBeInTheDocument()
  expect(screen.queryByLabelText(/task manager section/i)).not.toBeInTheDocument()
  expect(screen.queryByLabelText(/^reboot section$/i)).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /dummy supporter checkout/i })).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: /redeem supporter unlock code/i })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: /open manual/i }))
  expect(await screen.findByRole('heading', { level: 1, name: /^manual$/i }, { timeout: 10000 })).toBeInTheDocument()
}, 15000)

const secretToast = name => within(screen.getByRole('status', { name: 'achievement notifications' })).findByText(name, {}, { timeout: 5000 })

test('Dark mode enjoyer: 10 theme switches in one session toast the secret', async () => {
  const user = userEvent.setup()
  seedMainGameState()
  render(<App />)
  await openSettings(user)
  for (let i = 0; i < 10; i++) await user.click(screen.getByRole('button', { name: i % 2 ? /use dark theme/i : /use light theme/i }))
  expect(await secretToast('Dark mode enjoyer')).toBeInTheDocument()
}, 15000)

test('Settings → Style switches to a game style, persists it, and Tens is the default', async () => {
  const user = userEvent.setup()
  seedMainGameState()
  const { unmount } = render(<App />)
  await openSettings(user)
  expect(screen.getByRole('button', { name: /^use tens style$/i })).toHaveAttribute('aria-pressed', 'true')
  // Styles are grouped into titled sections.
  expect(within(screen.getByRole('group', { name: /^bright & playful$/i })).getByRole('button', { name: /use lagoon style/i })).toBeInTheDocument()
  expect(within(screen.getByRole('group', { name: /^tens$/i })).getByRole('button', { name: /use tens pop style/i })).toBeInTheDocument()
  expect(within(screen.getByRole('group', { name: /^tens$/i })).getByRole('button', { name: /use high contrast style/i })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: /use arcade style/i }))
  expect(screen.getByRole('button', { name: /use arcade style/i })).toHaveAttribute('aria-pressed', 'true')
  expect(localStorage.getItem('tens_theme_style')).toBe('arcade')
  unmount()
  render(<App />)
  await openSettings(user)
  expect(screen.getByRole('button', { name: /^style settings$/i })).toHaveTextContent('Arcade')
}, 20000)

test('Web crawler: visiting every menu page in one session toasts the secret', async () => {
  const user = userEvent.setup()
  seedMainGameState()
  render(<App />)
  for (const name of [/^open byte foundry$/i, /^open progress$/i, /^open stats$/i, /^open manual$/i, /^open settings$/i]) {
    expect(screen.queryByText('Web crawler')).toBeNull()
    await user.click(screen.getByRole('button', { name }))
  }
  expect(await secretToast('Web crawler')).toBeInTheDocument()
}, 15000)

test('402 Payment Required: 10 taps on an unaffordable Buy in one session toast the secret', async () => {
  seedMainGameState({ resources: { base: 0 } })
  render(<App />)
  const buy = within(screen.getByLabelText(`${TIER_DEFINITIONS[0].name} layer`)).getByRole('button', { name: /^Buy for/ })
  expect(buy).toBeDisabled()
  for (let i = 0; i < 10; i++) fireEvent.pointerDown(buy)
  expect(await secretToast('402 Payment Required')).toBeInTheDocument()
})

test('Are you sure? [y/N]: answering No to a confirmation toasts the secret', async () => {
  const user = userEvent.setup()
  const nativeConfirm = vi.fn(() => false)
  const original = window.confirm
  window.confirm = nativeConfirm
  try {
    trackNativeConfirm()
    seedMainGameState()
    render(<App />)
    await openSettings(user)
    await user.click(screen.getByRole('button', { name: /^reset game$/i }))
    expect(nativeConfirm).toHaveBeenCalled()
    expect(await secretToast('Are you sure? [y/N]')).toBeInTheDocument()
  } finally {
    window.confirm = original
  }
})

test('Ctrl+Alt+Del and the Terms skim toast their secrets from Settings', async () => {
  const user = userEvent.setup()
  let visibility = 'visible'
  vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility)
  seedMainGameState()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /open settings/i }))
  await screen.findByRole('heading', { level: 1, name: /^settings$/i }, { timeout: 10000 })
  await user.click(screen.getByRole('button', { name: 'Task Manager settings' }))
  expect(await secretToast('Ctrl+Alt+Del')).toBeInTheDocument()
  for (const toggle of screen.queryAllByRole('button', { name: / settings$/i, expanded: false })) fireEvent.click(toggle)
  fireEvent.click(screen.getByRole('link', { name: 'Terms of Use' }))
  visibility = 'hidden'
  act(() => { document.dispatchEvent(new Event('visibilitychange')) })
  visibility = 'visible'
  act(() => { document.dispatchEvent(new Event('visibilitychange')) })
  expect(await secretToast('I have read and agree to the Terms')).toBeInTheDocument()
}, 15000)

test('Cheat Codes stays hidden under Manual troubleshooting and unlocks the secret in place', async () => {
  const user = userEvent.setup()
  seedMainGameState()
  render(<App />)
  await openSettings(user)
  const findCheatCodes = () => screen.queryByRole('button', { name: 'cheat codes', exact: true })
  expect(findCheatCodes()).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'open manual' }))
  const overview = await screen.findByRole('button', { name: 'Overview topic' }, { timeout: 10000 })
  expect(findCheatCodes()).not.toBeInTheDocument()
  await user.click(overview)
  const troubleshoot = screen.getByRole('button', { name: 'Troubleshooting subtopic' })
  expect(troubleshoot).toHaveAttribute('aria-expanded', 'false')
  expect(findCheatCodes()).not.toBeInTheDocument()
  await user.click(troubleshoot)
  expect(screen.getByText('Factory still locked?')).toBeInTheDocument()
  expect(screen.getByText('Progress looks different?')).toBeInTheDocument()
  expect(screen.queryByText('No cheat codes found.')).not.toBeInTheDocument()

  const cheatCodes = screen.getByRole('button', { name: 'cheat codes', exact: true })
  expect(cheatCodes.closest('li')).toHaveTextContent(/Before you look for cheat codes to skip the wait, check the Data Stream/)
  expect(screen.queryByText('404 Not Found')).not.toBeInTheDocument()
  const originalUrl = window.location.href
  await user.click(cheatCodes)

  expect(await secretToast('The Code Is a Lie')).toBeInTheDocument()
  expect(screen.queryByText('404 Not Found')).not.toBeInTheDocument()
  expect(screen.getByText('No cheat codes found.')).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 1, name: /^manual$/i })).toBeInTheDocument()
  expect(troubleshoot).toHaveAttribute('aria-expanded', 'true')
  expect(cheatCodes).toHaveFocus()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(window.location.href).toBe(originalUrl)
}, 15000)

test('Flashbang: switching to the light theme at night toasts the secret', async () => {
  const user = userEvent.setup()
  Date.prototype.getHours.mockReturnValue(23)
  seedMainGameState({ achievements: { earned: {}, counters: { nightOwl: 1 } } })
  render(<App />)
  await openSettings(user)
  await user.click(screen.getByRole('button', { name: /use dark theme/i }))
  expect(screen.queryByText('Flashbang')).toBeNull()
  await user.click(screen.getByRole('button', { name: /use light theme/i }))
  expect(await secretToast('Flashbang')).toBeInTheDocument()
}, 15000)

test('Night owl: playing between 2 and 4 AM toasts the secret', async () => {
  const hours = vi.spyOn(Date.prototype, 'getHours').mockReturnValue(3)
  try {
    seedMainGameState()
    render(<App />)
    expect(await secretToast('Night owl')).toBeInTheDocument()
  } finally {
    hours.mockRestore()
  }
})

test('an achievement ⓘ opens its Manual entry once; a later Manual visit starts collapsed', async () => {
  const user = userEvent.setup()
  seedMainGameState({ intro: { mainGameUnlocked: true, capacity: 8 * 1024 * 1024 }, achievements: { earned: {}, counters: { pings: 0, maxRapidClicks: 6 } } })
  render(<App />)
  await user.click(screen.getByRole('button', { name: /open progress/i }))
  await screen.findByRole('heading', { level: 2, name: /^achievements$/i }, { timeout: 10000 })
  await user.click(screen.getByRole('button', { name: /^Early Factory( · .+)? · \d+\/\d+.* group$/ }))
  await user.click(screen.getByLabelText('Click fast, buy max in the Manual'))
  expect(await screen.findByRole('heading', { level: 1, name: /^manual$/i })).toBeInTheDocument()
  expect(document.getElementById('manual-buyMaxRush')).toHaveTextContent(/Click fast, buy max/)
  await user.click(screen.getByRole('button', { name: /^open settings$/i }))
  await user.click(screen.getByRole('button', { name: /open manual/i }))
  await screen.findByRole('heading', { level: 1, name: /^manual$/i })
  expect(document.getElementById('manual-buyMaxRush')).toBeNull()
})

// Attention distinguishes an actionable stalled Data Stream from a routine Factory purchase.
test('AppNav Foundry attention dot prioritizes a stalled Data Stream with a manual upgrade', () => {
  // At 128 bits there is no auto transfer, and Upgrade Capacity is a feasible manual action.
  seedMainGameState({
    intro: {
      mainGameUnlocked: true,
      bits: 128,
      capacity: 128,
      byteCreated: true,
    },
  })
  render(<App />)

  const foundryButton = screen.getByRole('button', { name: /open byte foundry/i })
  expect(within(foundryButton).getByLabelText(/important action available/i)).toBeInTheDocument()
})

test('AppNav Factory attention dot lights when a full purchase level is affordable', () => {
  // Kilobytes costs 1,000/unit; a fresh block is 8 units → 8,000 Bits buys a full level.
  seedMainGameState({ resources: { base: DEFAULT_PURCHASE_BLOCK_SIZE * 1000 }, autoGlobalTickspeed: true })
  render(<App />)

  const tiersButton = screen.getByRole('button', { name: /open byte factory/i })
  expect(within(tiersButton).getByLabelText(/^action available$/i)).toHaveAttribute('data-attention-weight', '1')
  // Firmware (Automation / Prestige) only appears after prestige.
  expect(screen.queryByRole('button', { name: /^open upgrades$/i })).not.toBeInTheDocument()
})

test('the Byte Factory screen has no second-level tabs; Firmware is its own AppNav page with three labelled tabs', async () => {
  seedMainGameState({ purge: { xp: 0, points: 10, count: 1, highestMilestone: 1 } })
  render(<App />)

  expect(screen.queryByRole('tablist', { name: /factory view/i })).not.toBeInTheDocument()
  await userEvent.setup().click(screen.getByRole('button', { name: /^open upgrades$/i }))
  expect(screen.getByRole('heading', { level: 1, name: /firmware/i })).toBeInTheDocument()
  const tablist = screen.getByRole('tablist', { name: /firmware view/i })
  // Icon + label, like Challenges' tabs.
  expect(within(tablist).getAllByRole('tab').map(tab => tab.textContent)).toEqual(['🤖Automation', '⏫Upgrades', '✦Prestige'])
  expect(within(tablist).getByRole('tab', { name: /open automation/i })).toHaveAttribute('aria-selected', 'true')
})
test('Hyperscale is hidden before its reveal and lets you buy a hyperscaler after Reboot', async () => {
  seedMainGameState({ purge: { xp: 0, points: ERA_ELIGIBILITY_PP * 0.99, count: 1, highestMilestone: 1, unboundedUnlocked: true } })
  const { unmount } = render(<App />)
  const user = userEvent.setup()
  await user.click(screen.getByRole('button', { name: /^open upgrades$/i }))
  expect(screen.queryByRole('button', { name: /open hyperscale/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /⏻ reboot/i })).not.toBeInTheDocument()
  unmount()
  localStorage.clear()

  seedMainGameState({
    purge: { xp: 0, points: 10, count: 1, highestMilestone: 1 },
    era: { count: 1 },
    eons: { balance: 11 },
  })
  render(<App />)
  expect(screen.queryByRole('button', { name: '⏻ Reboot', exact: true })).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'open hyperscale' }))
  await user.click(await screen.findByRole('button', { name: /buy hyperscaler for 1 kernels/i }))
  expect(screen.queryByRole('button', { name: /^reboot/i })).not.toBeInTheDocument()
  expect(screen.getByLabelText('Hyperscaler value')).toHaveTextContent('1 owned')
  expect(screen.getByRole('button', { name: /buy hyperscaler for 10 kernels/i })).toBeEnabled()
  expect(screen.getByRole('button', { name: /unlock auto hyperscaler/i })).toBeDisabled()
})

test('Firmware → Automation shows Auto Purge conditions once Auto Purge is owned and steps them', async () => {
  seedMainGameState({ purge: { xp: 0, points: 10, count: 1, highestMilestone: 1 }, autoPurge: 0 })
  render(<App />)
  const user = userEvent.setup()
  await user.click(screen.getByRole('button', { name: /^open upgrades$/i }))
  expect(screen.getByLabelText('Minimum time value')).toHaveTextContent('Off')
  await user.click(screen.getByRole('button', { name: /increase minimum time/i }))
  expect(screen.getByLabelText('Minimum time value')).toHaveTextContent('10 s')
  await user.click(screen.getByRole('button', { name: /increase purge at pp/i }))
  expect(screen.getByLabelText('Purge at PP value')).toHaveTextContent('10^1 PP')
  await user.click(screen.getByRole('button', { name: /increase best pp multiple/i }))
  expect(screen.getByLabelText('Best PP multiple value')).toHaveTextContent('×1.5')
})

test('after a Reboot (prestige count 0, era 1) Firmware stays reachable with every owned automation\'s toggle', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    autobuyers: { tier01: 1 },
    autoScaleUp: true,
    buyMaxUnlocked: true,
    era: { count: 1 },
    purge: { xp: 0, points: 0, count: 0, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  expect(screen.getByRole('button', { name: /^Kilobytes's autobuyer$/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /^Auto Scale Up automation$/i })).toBeInTheDocument()
  await user.click(screen.getByRole('tab', { name: /open prestige/i }))
  expect(screen.getByRole('button', { name: /buy max mode/i })).toBeInTheDocument()
})

test('a Reboot-unlocked Compute (Flops) autobuyer gets its own pause toggle on Firmware → Automation', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    era: { count: 1 },
    computeFlops: { pageUnlocked: true, owned: {}, cumulativeBoost: {} },
    computeFlopsAutobuyers: { flop01: 1, flop02: null, flop03: null, flop04: null, flop05: null, flop06: null, flop07: null, flop08: null, flop09: null, flop10: null },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  expect(screen.queryByRole('button', { name: /^Chips \(MFlops\) autobuyer$/i })).not.toBeInTheDocument()
  const toggle = screen.getByRole('button', { name: /^Cores \(KFlops\) autobuyer$/i })
  expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await user.click(toggle)
  expect(screen.getByLabelText("Cores (KFlops) autobuyer paused")).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('tens_game_state')).computeFlopsAutobuyersEnabled.flop01).toBe(false)
})

test('a fully-automated tier keeps its pause toggles on Firmware → Automation', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    autobuyers: { tier01: 1 },
    tierTickspeedAutobuyer: { tier01: true },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  expect(screen.getByRole('button', { name: /^Kilobytes's autobuyer$/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /^Kilobytes's tickspeed autobuyer$/i })).toBeInTheDocument()
})

test('the Manual nav item opens the Info page and Factory returns, preserving game state', async () => {
  const user = userEvent.setup()

  // Kilobytes now costs 1,000/unit (baseCost) — seed enough Money for exactly 1 unit.
  seedMainGameState({ resources: { base: 1000 } })
  render(<App />)

  await user.click(screen.getByRole('button', { name: /buy for 1,000 b\b/i }))
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 1\b/i)

  await user.click(screen.getByRole('button', { name: /open manual/i }))
  expect(screen.getByRole('heading', { level: 1, name: /^manual$/i })).toBeInTheDocument()
  // Progressive reveal: topics this save has reached are listed collapsed; later ones stay hidden
  // (full coverage in pages/InfoPage/index.test.jsx).
  expect(screen.getByRole('button', { name: /^byte foundry topic$/i })).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByRole('button', { name: /^storage topic$/i })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^reboot topic$/i })).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: /^byte foundry topic$/i }))
  expect(screen.getByLabelText(/byte foundry section/i)).toHaveTextContent(/forced priority/i)
  expect(screen.queryByLabelText(/^kilobytes layer$/i)).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: /open byte factory/i }))
  expect(screen.getByRole('heading', { level: 1, name: /^byte factory$/i })).toBeInTheDocument()
  // Navigating away and back doesn't touch game state — the previous purchase is still there.
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 1\b/i)
})

test('buying Kilobytes deducts cost and increases owned count', async () => {
  const user = userEvent.setup()

  // Money=1,000, per-unit cost 1,000 — manual Buy grabs as many as affordable, which is just 1 unit.
  seedMainGameState({ resources: { base: 1000 } })
  render(<App />)

  await user.click(screen.getByRole('button', { name: /buy for 1,000 b\b/i }))

  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 1\b/i)
  // Money=0 left; still at level 1 (1 of 8 purchased), unaffordable — button disabled.
  expect(screen.getByRole('button', { name: /buy for 1,000 b \(0 completed levels, 1 of 8 purchased toward the next\)/i })).toBeDisabled()
})

test('Reset appears only in Settings → Danger zone, not on the Byte Factory screen', async () => {
  const user = userEvent.setup()
  seedMainGameState()
  render(<App />)

  expect(screen.queryByRole('button', { name: /reset game/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /reformat byte foundry/i })).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: /open settings/i }))
  // Settings is a React.lazy chunk: its first import in a test file can exceed the 1 s default
  // under CI load (the cause of intermittent 'Unable to find role="heading"' failures).
  await screen.findByRole('heading', { level: 1, name: /^settings$/i }, { timeout: 10000 })
  expandSettingsSections()

  expect(screen.getByLabelText(/danger zone/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /reset game/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /reformat byte foundry/i })).toBeInTheDocument()
})

test('reset game restores starting state once the confirm dialog is accepted', async () => {
  const user = userEvent.setup()
  vi.spyOn(window, 'confirm').mockReturnValue(true)

  seedMainGameState({ resources: { base: 1000 } })
  render(<App />)

  // Buy Kilobytes to dirty the state — money=1,000, per-unit cost 1,000, so a single click buys 1 unit.
  await user.click(screen.getByRole('button', { name: /buy for 1,000 b\b/i }))
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 1\b/i)

  await openSettings(user)
  await user.click(screen.getByRole('button', { name: /reset game/i }))

  expect(window.confirm).toHaveBeenCalled()
  // A full Reset produces createInitialGameState()'s fresh intro.mainGameUnlocked: false, and the
  // app's bidirectional page sync (see App.jsx) follows it back to the Byte Foundry, same as a
  // real Prestige — a Reset is at least as much "a new run" as a Prestige is.
  expect(screen.getByRole('dialog', { name: 'One bit left' })).toBeVisible()
  expect(screen.queryByRole('button', { name: /ping to generate a bit/i })).not.toBeInTheDocument()
  const saved = JSON.parse(localStorage.getItem('tens_game_state'))
  expect(saved.owned.tier01).toBe(0)
  expect(saved.resources.base).toBe(1)
})

test('reset clears localStorage once the confirm dialog is accepted', async () => {
  const user = userEvent.setup()
  vi.spyOn(window, 'confirm').mockReturnValue(true)

  seedMainGameState({ resources: { base: 1000 } })
  render(<App />)

  await user.click(screen.getByRole('button', { name: /buy for 1,000 b\b/i }))

  await openSettings(user)
  // After reset the save-effect fires with fresh state, so money should be back to 1
  await user.click(screen.getByRole('button', { name: /reset game/i }))

  const saved = JSON.parse(localStorage.getItem('tens_game_state'))
  expect(saved).not.toBeNull()
  expect(saved.resources.base).toBe(1)
  expect(saved.owned.tier01).toBe(0)
})

test('cancelling the reset confirm dialog leaves the game state untouched', async () => {
  const user = userEvent.setup()
  vi.spyOn(window, 'confirm').mockReturnValue(false)

  seedMainGameState({ resources: { base: 1000 } })
  render(<App />)

  // Buy Kilobytes to dirty the state — money=1,000, per-unit cost 1,000, so a single click buys 1 unit.
  await user.click(screen.getByRole('button', { name: /buy for 1,000 b\b/i }))
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 1\b/i)

  await openSettings(user)
  await user.click(screen.getByRole('button', { name: /reset game/i }))

  expect(window.confirm).toHaveBeenCalled()
  // Still on Settings — cancel must not navigate away or wipe progress.
  expect(screen.getByRole('heading', { level: 1, name: /^settings$/i })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: /open byte factory/i }))
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 1\b/i)
  const saved = JSON.parse(localStorage.getItem('tens_game_state'))
  expect(saved.owned.tier01).toBe(1)
})

test('Reformat Byte Foundry rebuilds upgrades while keeping Power accessible', async () => {
  const user = userEvent.setup()
  vi.spyOn(window, 'confirm').mockReturnValue(true)

  seedMainGameState({
    resources: { base: 25_000 },
    owned: { tier01: 5 },
    // count ≥ 1 unlocks the Kilobytes autobuyer on load — pause it so live ticks cannot
    // spend Bits into extra owned while this test clicks through Settings.
    purge: { xp: 0, points: 7, count: 2, highestMilestone: 1 },
    autobuyersEnabled: { tier01: false },
    intro: {
      mainGameUnlocked: true,
      bits: 0,
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
      byteCreated: true,
      disks: { 8000: 2 },
      disksBuiltTotal: { 8000: 4 },
      computeCores: 6,
      computeCoresEverEarned: 12,
      computeMergePageUnlocked: true,
    },
  })
  render(<App />)

  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 5\b/i)

  await openSettings(user)
  const resetFoundry = screen.getByRole('button', { name: /reformat byte foundry/i })
  expect(resetFoundry.title).toMatch(/data stream/i)
  expect(resetFoundry.title).not.toMatch(/including Capacity/)
  await user.click(resetFoundry)

  const reformat = screen.getByRole('dialog', { name: 'Reformat Byte Foundry?' })
  expect(within(within(reformat).getByRole('list', { name: 'Keep' })).getByText('Data Stream and disk rebuild milestones')).toBeVisible()
  expect(reformat).toHaveTextContent('You will see this confirmation only 9 more times.')
  await user.click(within(reformat).getByRole('button', { name: 'Reformat' }))

  expect(screen.getByRole('heading', { level: 1, name: /^settings$/i })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: /open byte factory/i }))
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toBeInTheDocument()

  const saved = JSON.parse(localStorage.getItem('tens_game_state'))
  expect(saved.owned.tier01).toBeGreaterThanOrEqual(5)
  expect(saved.purge.points).toBe(7)
  expect(saved.purge.count).toBe(2)
  expect(saved.intro.mainGameUnlocked).toBe(true)
  // Upgrades restart from scratch…
  expect(saved.intro.byteCreated).toBe(false)
  expect(saved.intro.capacity).toBe(INTRO_STARTING_CAPACITY)
  expect(saved.intro.disks).toEqual({})
  expect(saved.intro.disksBuiltTotal).toEqual({})
  expect(saved.intro.computeCores).toBe(6)
  // …but caps remember prior highs for convenience auto-clicks.
  expect(saved.intro.foundryResetCaps.byteCreated).toBe(true)
  expect(saved.intro.foundryResetCaps.capacity).toBe(INTRO_COMPUTE_CORE_UNLOCK_CAPACITY)
  expect(saved.intro.foundryResetCaps.disksBuiltTotal['8000']).toBe(4)
  expect(screen.getByRole('button', { name: /open power/i })).toBeInTheDocument()
}, 15000)

test('cancelling Reformat Byte Foundry leaves Foundry progress untouched', async () => {
  const user = userEvent.setup()
  vi.spyOn(window, 'confirm').mockReturnValue(false)

  seedMainGameState({
    intro: {
      mainGameUnlocked: true,
      byteCreated: true,
      capacity: INTRO_DISK_UNLOCK_CAPACITY,
      disks: { 8000: 1 },
      computeCores: 3,
    },
    // tier01 well past the 8000-bit disk's own required level (1) — stranded, so it's never
    // pull-eligible and stays untouched by ordinary automatic gameplay regardless of real ticks
    // firing during this test's async userEvent interactions, isolating the assertion to Reset
    // Byte Foundry's own cancellation rather than an unrelated automatic pull.
    purchaseLevels: { tier01: 5 },
  })
  render(<App />)

  await openSettings(user)
  await user.click(screen.getByRole('button', { name: /reformat byte foundry/i }))

  const reformat = screen.getByRole('dialog', { name: 'Reformat Byte Foundry?' })
  expect(reformat).toHaveTextContent('Gain')
  await user.click(within(reformat).getByRole('button', { name: 'Cancel' }))
  const saved = JSON.parse(localStorage.getItem('tens_game_state'))
  expect(saved.intro.byteCreated).toBe(true)
  // Save/load preserves the doubling-ladder Capacity; it does not snap to the pool ceiling.
  expect(saved.intro.capacity).toBe(INTRO_DISK_UNLOCK_CAPACITY)
  expect(saved.intro.disks).toEqual({ 8000: 1 })
  expect(saved.intro.computeCores).toBe(3)
})

test('Restart current Purge resets the Factory after confirmation, and cancelling keeps it', async () => {
  const user = userEvent.setup()
  seedMainGameState({ resources: { base: 5_000_000 }, owned: { tier01: 16 }, purge: { count: 3, points: 7 } })
  render(<App />)

  await openSettings(user)
  await user.click(screen.getByRole('button', { name: /restart current purge/i }))
  const restart = screen.getByRole('dialog', { name: 'Restart current Purge?' })
  expect(restart).toHaveTextContent('You will see this confirmation only 9 more times.')
  expect(JSON.parse(localStorage.getItem('tens_game_state')).resources.base).toBeGreaterThan(1_000_000)

  await user.click(within(restart).getByRole('button', { name: 'Cancel' }))
  await user.click(screen.getByRole('button', { name: /restart current purge/i }))
  const reopened = screen.getByRole('dialog', { name: 'Restart current Purge?' })
  expect(reopened).toHaveTextContent('You will see this confirmation only 8 more times.')
  await user.click(within(reopened).getByRole('button', { name: 'Restart Purge' }))
  const saved = JSON.parse(localStorage.getItem('tens_game_state'))
  expect(saved.resources.base).toBeLessThan(1_000_000)
  expect(saved.purge.count).toBe(3)
  expect(saved.purge.points).toBe(7)
})

test('a recorded Megabytes tier reappears and is purchasable once Kilobytes reaches level 2', () => {
  seedMainGameState({
    resources: { base: 8_000_000 },
    owned: { tier01: 16 },
    everUnlockedTierIds: { tier01: true, tier02: true },
  })
  render(<App />)

  const megabytesLayer = screen.getByLabelText(/^megabytes layer$/i)
  expect(megabytesLayer).toBeInTheDocument()
  // Megabytes' baseCost is 1E6 — level 1, blockSize 8: per-unit cost 1,000,000, full block
  // 8,000,000 bits — at/above the 1,000,000 exponential-notation threshold, so it renders as "1e6";
  // the full block (8,000,000, an exact whole-Byte multiple of 8) renders converted to Bytes as
  // "1e6 B" rather than "8e6 b" (see formatCurrency in engine.js/docs/DESIGN_HISTORY.md).
  // Scoped to the Megabytes row: Kilobytes' own level-3 buy button happens to render the same
  // "1e6 B" text (its per-unit cost coincidentally matches Megabytes' level-1 cost at this balance).
  expect(within(megabytesLayer).getByRole('button', { name: /buy ×8 for 1e6 B\b/i })).toBeEnabled()
})

test('buying a higher tier does not deduct the tier below\'s owned count', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 8_000_000 },
    owned: { tier01: 16 },
    everUnlockedTierIds: { tier01: true, tier02: true },
  })
  render(<App />)

  const megabytesLayer = screen.getByLabelText(/^megabytes layer$/i)
  await user.click(within(megabytesLayer).getByRole('button', { name: /buy ×8 for 1e6 B\b/i }))

  expect(megabytesLayer).toHaveTextContent(/owned: 8/i)
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 16/i)
})

test('money balance is shown once at the top in full currency format, centered, with no per-second yield', () => {
  seedMainGameState()
  render(<App />)

  expect(screen.getByLabelText(/^money display:/i)).toHaveTextContent('1 b')
  expect(screen.getByLabelText(/^money display:/i)).not.toHaveTextContent('/sec')
  expect(screen.queryAllByLabelText(/^money display:/i)).toHaveLength(1)
  // Below the Bytes-headline threshold the Bits subline would duplicate the hero, so it stays hidden.
  expect(screen.queryByLabelText(/balance in bits/i)).not.toBeInTheDocument()
})

test('once the hero switches to Bytes, a small Bits line shows the exact bit balance', () => {
  seedMainGameState({ resources: { base: 8000 } })
  render(<App />)

  expect(screen.getByLabelText(/^money display:/i)).toHaveTextContent('1,000 B')
  const bitsLine = screen.getByLabelText(/balance in bits/i)
  expect(bitsLine).toHaveTextContent('8,000 b')
  // Not a live region — Bits change every tick and role=status would spam assistive tech.
  expect(bitsLine).not.toHaveAttribute('role', 'status')
})

// Production moved off the collapsed row into its details disclosure (the tier symbol toggles it).
const expandTierDetails = async (user, tierName) => {
  const layer = screen.getByLabelText(new RegExp(`^${tierName} layer$`, 'i'))
  await user.click(within(layer).getByRole('button', { name: new RegExp(tierName, 'i') }))
  return layer
}

test('a byte-producing tier shows its per-tick production amount with the currency format, not a per-second rate', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier01: 5 },
  })
  render(<App />)

  // The collapsed row shows only the owned count; production is in the details.
  expect(screen.getByLabelText(/^kilobytes layer$/i)).not.toHaveTextContent('+5 B')
  const layer = await expandTierDetails(user, 'kilobytes')
  expect(layer).toHaveTextContent('+5 Bytes')
  expect(layer).not.toHaveTextContent('/sec')
})

test('the Factory has one How it works panel and one row of column headings', () => {
  seedMainGameState()
  render(<App />)
  expect(screen.getAllByRole('button', { name: /how it works/i })).toHaveLength(1)
  expect(screen.getAllByText('Speed up')).toHaveLength(1)
})

test('the Buy button shows the tier\'s completed-level count beside the cart icon', () => {
  seedMainGameState({
    resources: { base: 1e12 },
    owned: { tier01: 10 },
    purchaseLevels: { tier01: 4 }, // 3 completed levels
  })
  render(<App />)

  const buy = within(screen.getByLabelText(/^kilobytes layer$/i)).getByRole('button', { name: /^buy/i })
  // The icon slot (aria-hidden; the accessible name carries the full sentence) holds 🛒 + level.
  expect(buy.querySelector('[aria-hidden="true"]')).toHaveTextContent(/^🛒 3$/)
})

test('a tickspeed multiplier level speeds up delivery frequency, not the amount per delivery or autobuyer purchase frequency', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier01: 5 },
    purchased: { tier01: 5 },
    tickspeedLevels: { tier01: 3 },
  })
  render(<App />)

  // The displayed production figure is the raw per-delivery amount (owned) — level 3's ×1.21
  // speed bonus (10% per level) shortens how often a delivery lands, it never inflates the
  // amount, so this still reads +5 B.
  expect(await expandTierDetails(user, 'kilobytes')).toHaveTextContent('+5 Bytes')
  // The cumulative speed bonus no longer shows as a badge on the row itself (see "the
  // automation icon and percentage badge are removed from the tier row" below) — it's still
  // available in the tickspeed button's own title tooltip and the row's Details disclosure.
  expect(screen.getByTitle(/tickspeed multiplier level 3 \(\+21% faster ticks\)/i)).toBeInTheDocument()
})

test('the tier tickspeed multiplier button is buyable even when that tier\'s autobuyer has never been unlocked', async () => {
  const user = userEvent.setup()

  // The last tier (Quettabytes) has the cheapest tickspeed base cost (10^1), so level 1 → 2
  // requires 10 of its own resource (it may spend the last unit) and spends the full 10.
  seedMainGameState({
    resources: { base: 10, tier10: 10 },
    owned: { tier09: 10, tier10: 10 },
    // autobuyers.tier10 is left at its default (null, locked) — the tickspeed multiplier is
    // enabled by default regardless.
  })
  render(<App />)

  const upgradeButton = screen.getByRole('button', { name: /tickspeed multiplier \(\+10% faster ticks\) for 10 QB/i })
  expect(upgradeButton).toBeEnabled()

  await user.click(upgradeButton)

  expect(screen.getByTitle(/tickspeed multiplier level 2 \(\+10% faster ticks\)/i)).toBeInTheDocument()
})

test('reaching 8 lifetime purchases of a tier multiplies its displayed production by the level multiplier (×1.35 with five Level power achievements)', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    achievements: { earned: Object.fromEntries([1, 2, 3, 4, 5].map(n => [`levelPower${n}`, true])), counters: { pings: 0 } },
    resources: { base: 10 },
    owned: { tier01: 10 },
    purchased: { tier01: 8 },
    purchaseLevels: { tier01: 2 }, // level 1 completed
  })
  render(<App />)

  // Crossing the 8-purchase milestone completes level 1: owned(10) × 1 B/tick × 1.35 = 13.5 B/tick
  // × 1.05 for the five earned achievements' stars (+1% each) = 14.2 B/tick (the displayed amount floors to match tickGame's own floored credit).
  expect(await expandTierDetails(user, 'kilobytes')).toHaveTextContent('+14 Bytes')
})

test('a tier shows its full per-tick production amount, not a reduced rate', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier01: 10, tier02: 4 },
  })
  render(<App />)

  // The displayed amount is the raw per-tick credit (owned(4) × 1, no bonus/milestone) delivered
  // each time the tier's own tickspeed period completes — not divided by tickspeed, since it's
  // not shown as an averaged "/sec" rate. Megabytes PRODUCES Kilobytes (producesResourceId:
  // 'tier01'), so the amount reads in Kilobytes' own symbol (KB), not Megabytes' own (MB).
  expect(await expandTierDetails(user, 'megabytes')).toHaveTextContent('+4 KB')
})

test('a tier name reveals the output cadence without repeating an unchanged base speed', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    owned: { tier01: 10, tier02: 4 }, // unlocks Megabytes (base tickspeed 2s)
  })
  render(<App />)

  const megabytesLayer = screen.getByLabelText(/^megabytes layer$/i)
  expect(within(megabytesLayer).queryByText(/^details$/i)).not.toBeInTheDocument()

  // The tier's own name (wrapping TierNameTrigger, exposed as a named button) is the
  // disclosure's trigger now, not a separate label — its content isn't in the DOM at all until
  // expanded.
  const trigger = within(megabytesLayer).getByRole('button', { name: /megabytes/i })
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
  expect(within(megabytesLayer).queryByText(/base tickspeed/i)).not.toBeInTheDocument()

  await user.click(trigger)

  expect(trigger).toHaveAttribute('aria-expanded', 'true')
  expect(megabytesLayer).toHaveTextContent(/every 2s/i)
  expect(megabytesLayer).not.toHaveTextContent(/base 2s/i)
})

test('a tier row\'s "Effective tickspeed" breakdown reflects Overclock\'s boost to the global multiplier, not a hidden separate factor', async () => {
  // Regression test for a real bug: an earlier version applied Overclock as its own third
  // multiplier inside getEffectiveTierTickSpeedSeconds, but this breakdown line's "global ×N"
  // parenthetical only ever showed two factors — silently disagreeing with the actual computed
  // effective tickspeed once the Overclock level > 0. Overclock's effect is folded directly into
  // the global tickspeed multiplier itself, so both figures below must agree by construction.
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    owned: { tier01: 10, tier02: 4 }, // unlocks Kilobytes (base tickspeed 1s)
    globalTickspeedMultiplier: 9, // 9 regular levels, no milestone yet (first is level 10)
    overclockLastClaimCompletedLevels: 1, // boosts the regular step from 1% to 1.1% per level
  })

  render(<App />)

  const kilobytesLayer = screen.getByLabelText(/^kilobytes layer$/i)
  await user.click(within(kilobytesLayer).getByRole('button', { name: /kilobytes/i }))

  // 1.011^9 ≈ 1.1035 — the global figure must reflect the BOOSTED step (1.1%), not the
  // pre-Overclock baseline (1.01^9 ≈ 1.0937) — the effective period below (base 1s / 1.1035)
  // only matches the boosted value.
  expect(kilobytesLayer).toHaveTextContent(/every 0\.91s/i)
  expect(kilobytesLayer).toHaveTextContent(/base 1s · global speed ×1\.1/i)
})

test('tier details show that tier\'s own boost total (only covering lanes), and no boost line without a boost', async () => {
  const user = userEvent.setup()
  const lanes = { burst: { queue: [1], remainingSeconds: 100 }, sustain: { queue: [2, 1], remainingSeconds: 100 } }
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier01: 10, tier02: 4 },
    intro: { mainGameUnlocked: true, computeBoosts: lanes },
  })
  render(<App />)

  const open = async name => {
    const layer = screen.getByLabelText(name)
    await user.click(within(layer).getByRole('button', { name: /(kilo|mega)bytes/i }))
    return layer
  }
  const kb = await open(/^kilobytes layer$/i)
  expect(kb).toHaveTextContent(`Boosted ×${COMPUTE_BOOST_PRESETS.burst.multiplier + COMPUTE_BOOST_PRESETS.sustain.multiplier}`)
  expect(kb).toHaveTextContent('1 queued')
  const mb = await open(/^megabytes layer$/i)
  expect(mb).toHaveTextContent(`Boosted ×${COMPUTE_BOOST_PRESETS.sustain.multiplier} production`)
  expect(mb).not.toHaveTextContent('Turbo')
})

test('tier details carry no boost line while no boost runs', async () => {
  const user = userEvent.setup()
  seedMainGameState({ resources: { base: 10 }, owned: { tier01: 10 } })
  render(<App />)
  const layer = screen.getByLabelText(/^kilobytes layer$/i)
  await user.click(within(layer).getByRole('button', { name: /kilobytes/i }))
  expect(layer).not.toHaveTextContent(/Boosted ×/)
})

test('clicking elsewhere on a tier row\'s tile (not the name) does not toggle its details', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    owned: { tier01: 10, tier02: 4 },
  })
  render(<App />)

  const megabytesLayer = screen.getByLabelText(/^megabytes layer$/i)
  const trigger = within(megabytesLayer).getByRole('button', { name: /megabytes/i })
  expect(trigger).toHaveAttribute('aria-expanded', 'false')

  // Only the name toggles — clicking the row's own container does nothing.
  await user.click(megabytesLayer)
  expect(trigger).toHaveAttribute('aria-expanded', 'false')

  await user.click(trigger)
  expect(trigger).toHaveAttribute('aria-expanded', 'true')
})

test('clicking a tier row\'s Buy/tickspeed buttons does not also toggle its details disclosure', async () => {
  const user = userEvent.setup()

  // Enough Money to make the Buy button genuinely clickable (Megabytes costs 1,000,000/unit) —
  // an actually-disabled button would swallow the click entirely, making this assertion trivial.
  seedMainGameState({
    resources: { base: 2_000_000 },
    owned: { tier01: 10, tier02: 4 },
  })
  render(<App />)

  const megabytesLayer = screen.getByLabelText(/^megabytes layer$/i)
  const trigger = within(megabytesLayer).getByRole('button', { name: /megabytes/i })
  const buyButton = within(megabytesLayer).getByRole('button', { name: /^buy/i })

  await user.click(buyButton)

  expect(trigger).toHaveAttribute('aria-expanded', 'false')
})

test('the Buy button shows a cost-block progress bar reflecting purchases so far', () => {
  seedMainGameState({
    resources: { base: 10_000 },
    purchased: { tier01: 4 },
  })
  render(<App />)

  const progressBar = screen.getByRole('progressbar', { name: /kilobytes cost-block progress/i })
  expect(progressBar).toHaveAttribute('aria-valuenow', '4')
  expect(progressBar).toHaveAttribute('aria-valuemax', '8')
  // The tier's level (lifetime purchase count) lives on the Buy button itself, not a separate cell.
  // 4 of 8 already done — 4 remain in the block; per-unit cost is 1,000, so 4 units cost $4,000 total.
  const buyButton = screen.getByRole('button', { name: /buy ×4 for 4,000 b \(0 completed levels, 4 of 8 purchased toward the next\)/i })
  expect(buyButton).toBeInTheDocument()
  expect(buyButton).toHaveTextContent('4,000 b')
  expect(buyButton).not.toHaveTextContent('+4/8')
  expect(buyButton).not.toHaveTextContent('+4')
  expect(screen.queryByText(/^level: /i)).not.toBeInTheDocument()
  // Regression check for the Button component's `variant` prop: it's consumed internally to
  // resolve a theme color and must never leak onto the rendered DOM node as a raw attribute.
  expect(buyButton).not.toHaveAttribute('variant')
})

test('manual Buy clicks buy as many units as are currently affordable, not just 1', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 100_000 },
  })
  render(<App />)

  // Per-unit cost 1,000: $100,000 affords far more than the 8-unit block, so the full block
  // (capped there, not by funds) is what's bought — $8,000 total.
  const buyButton = screen.getByRole('button', { name: /buy ×8 for 8,000 b\b/i })
  expect(buyButton).toBeEnabled()

  await user.click(buyButton)

  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 8\b/i)
  // MoneyHero (the "money display") switches to whole Bytes once the balance reaches 8000 Bits
  // (see engine.js's formatMoneyBalance) — 92,000 Bits = 11,500 Bytes.
  expect(screen.getByLabelText(/^money display:/i)).toHaveTextContent('1.15e4 B')
  expect(screen.getByLabelText(/balance in bits/i)).toHaveTextContent('9.2e4 b')
})

test('manual Buy partially fills when funds only cover part of the cost block', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 3000 }, // affords 3 at $1,000/unit, not the full block of 8
  })
  render(<App />)

  const buyButton = screen.getByRole('button', { name: /buy ×3 for 3,000 b\b/i })
  expect(buyButton).toBeEnabled()

  await user.click(buyButton)

  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 3\b/i)
  expect(screen.getByLabelText(/^money display:/i)).toHaveTextContent('0 b')
})

test('each tier name is rendered as a heading for screen-reader navigation', () => {
  seedMainGameState()
  render(<App />)

  expect(screen.getByRole('heading', { level: 3, name: /^kilobytes$/i })).toBeInTheDocument()
})

test('applies offline progress at 100% speed and shows no notice for an absence under the full-speed threshold', () => {
  seedMainGameState({
    resources: { base: 0 },
    achievements: { earned: { megahertzMyth: true } },
    owned: { tier01: 5, tier02: 1 },
    purchaseLevels: { tier01: 2 }, // level 1 purchased → Accelerate unlocked
  })
  // 100 real seconds ago, well under the 10-minute full-speed threshold → 100 simulated seconds at
  // 100% speed → Kilobytes delivers every 1s, so 100 deliveries land in that window → 500 Bytes,
  // with no notice shown.
  localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 100_000))

  render(<App />)

  expect(screen.getByRole('button', { name: /enable accelerate for 10 b/i })).toBeEnabled()
  expect(screen.queryByLabelText(/^offline progress notice$/i)).not.toBeInTheDocument()
})

test('applies offline progress at 50% speed and shows a notice for an absence past the full-speed threshold', () => {
  seedMainGameState({
    resources: { base: 0 },
    achievements: { earned: { megahertzMyth: true } },
    owned: { tier01: 5, tier02: 1 },
    purchaseLevels: { tier01: 2 },
  })
  // 1000 real seconds ago, past the 10-minute full-speed threshold → 500 simulated seconds at 50%
  // speed → Kilobytes delivers every 1s, so 500 deliveries land in that window → 2,500 Bytes
  localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))

  render(<App />)

  expect(screen.getByRole('button', { name: /enable accelerate for 10 b/i })).toBeEnabled()
  expect(screen.getByLabelText(/^offline progress notice$/i)).toBeInTheDocument()
})

test('dismissing the offline progress notice hides it', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 0 },
    owned: { tier01: 5 },
  })
  localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))

  render(<App />)
  expect(screen.getByLabelText(/^offline progress notice$/i)).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: /dismiss offline progress notice/i }))

  expect(screen.queryByLabelText(/^offline progress notice$/i)).not.toBeInTheDocument()
})

test('the offline progress notice shows a countdown on its Dismiss button and fades/auto-dismisses after 10 seconds', () => {
  vi.useFakeTimers()
  seedMainGameState({
    resources: { base: 0 },
    owned: { tier01: 5 },
  })
  localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))

  const { unmount } = render(<App />)

  const progressBar = screen.getByRole('progressbar', { name: /time until this notice auto-dismisses/i })
  expect(progressBar).toHaveAttribute('aria-valuenow', '100')

  act(() => { vi.advanceTimersByTime(5_000) })
  const midway = Number(progressBar.getAttribute('aria-valuenow'))
  expect(midway).toBeLessThan(100)
  expect(midway).toBeGreaterThan(0)
  // Still present mid-countdown.
  expect(screen.getByLabelText(/^offline progress notice$/i)).toBeInTheDocument()

  // Reaching the 10s deadline starts the fade; the notice is only actually removed once the
  // separate fade transition (400ms) also completes.
  act(() => { vi.advanceTimersByTime(5_000) })
  expect(screen.getByLabelText(/^offline progress notice$/i)).toBeInTheDocument()
  act(() => { vi.advanceTimersByTime(400) })
  expect(screen.queryByLabelText(/^offline progress notice$/i)).not.toBeInTheDocument()

  unmount()
  vi.useRealTimers()
})

test('clicking Dismiss removes the offline progress notice immediately, without waiting for the fade', () => {
  vi.useFakeTimers()
  seedMainGameState({
    resources: { base: 0 },
    owned: { tier01: 5 },
  })
  localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))

  const { unmount } = render(<App />)

  act(() => { vi.advanceTimersByTime(2_000) })
  fireEvent.click(screen.getByRole('button', { name: /dismiss offline progress notice/i }))

  expect(screen.queryByLabelText(/^offline progress notice$/i)).not.toBeInTheDocument()

  unmount()
  vi.useRealTimers()
})

test('shows no offline progress notice when there is no recorded last-save timestamp', () => {
  seedMainGameState({
    resources: { base: 10 },
  })
  render(<App />)

  expect(screen.queryByLabelText(/^offline progress notice$/i)).not.toBeInTheDocument()
})

test('catches up a real-world gap detected mid-session by the live tick loop, without a page reload', () => {
  // Regression test: a tab/app merely backgrounded or suspended (never actually torn down) never
  // remounts <App/>, so computeInitialGame's one-shot mount check alone would silently skip this
  // gap entirely — the live tick loop must detect and catch it up on its own (see
  // BACKGROUND_TICK_GAP_THRESHOLD_SECONDS in useIncrementalGame.js).
  vi.useFakeTimers()
  seedMainGameState({
    resources: { base: 0 },
    achievements: { earned: { megahertzMyth: true } },
    owned: { tier01: 5, tier02: 1 },
    purchaseLevels: { tier01: 2 },
  })
  // No gap at mount — whatever notice appears below must come from the live tick loop, not
  // computeInitialGame's own check.
  localStorage.setItem('tens_last_save_timestamp', String(Date.now()))

  const { unmount } = render(<App />)
  expect(screen.queryByLabelText(/^offline progress notice$/i)).not.toBeInTheDocument()

  // Jumps the clock forward 1000 real seconds (past the 10-minute full-speed threshold) without
  // advancing any pending timer (unlike vi.advanceTimersByTime, which would fire every
  // intermediate 100ms tick along the way, exactly as an actively foregrounded tab would) —
  // simulating the OS suspending the tab/app's timers while real time keeps passing in the
  // background.
  vi.setSystemTime(Date.now() + 1_000_000)
  // The tick interval's own next firing sees a ~1000s gap since its previous one and treats it as
  // offline progress instead of an ordinary tick.
  act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })

  // 1000s real -> 500s simulated at 50% speed; Kilobytes' 1s tickspeed fits 500 deliveries into
  // that window -> 5 generators x 500 deliveries = 2,500 Bytes.
  expect(screen.getByRole('button', { name: /enable accelerate for 10 b/i })).toBeEnabled()
  expect(screen.getByLabelText(/^offline progress notice$/i)).toBeInTheDocument()

  unmount()
  vi.useRealTimers()
})

test('catches up a real-world gap as soon as the page becomes visible again, even before the tick interval next fires', () => {
  vi.useFakeTimers()
  seedMainGameState({
    resources: { base: 0 },
    achievements: { earned: { megahertzMyth: true } },
    owned: { tier01: 5, tier02: 1 },
    purchaseLevels: { tier01: 2 },
  })
  localStorage.setItem('tens_last_save_timestamp', String(Date.now()))

  const { unmount } = render(<App />)
  expect(screen.queryByLabelText(/^offline progress notice$/i)).not.toBeInTheDocument()

  vi.setSystemTime(Date.now() + 1_000_000)
  Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true })
  act(() => { document.dispatchEvent(new Event('visibilitychange')) })

  expect(screen.getByRole('button', { name: /enable accelerate for 10 b/i })).toBeEnabled()
  expect(screen.getByLabelText(/^offline progress notice$/i)).toBeInTheDocument()

  unmount()
  vi.useRealTimers()
})

test('the first time money reaches a googol, the dedicated reward dialog offers Purge', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: PURGE_THRESHOLD },
  })
  render(<App />)

  const overlay = screen.getByRole('dialog', { name: /purge required/i })
  expect(within(overlay).getByRole('heading', { name: /disk full/i })).toBeInTheDocument()
  expect(within(overlay).getByLabelText(/^purge reward$/i)).toHaveTextContent(/^\+1 Purge Point$/)
  const purgeButton = screen.getByRole('button', { name: /purge now/i })
  expect(purgeButton).toBeEnabled()

  await user.click(purgeButton)

  expect(screen.queryByRole('dialog', { name: /purge required/i })).not.toBeInTheDocument()
  // mainGameUnlocked is now PERMANENT (see latchMainGameUnlocked in engine.js) — a real Prestige
  // keeps the Byte Foundry's Data Stream balance and never re-gates it, so the app stays on
  // Factory rather than navigating back to the Byte Foundry — see the dedicated Byte-Foundry/
  // Prestige interaction tests further down for the full assertions.
  expect(screen.getByRole('heading', { level: 1, name: /^byte factory$/i })).toBeInTheDocument()
})

test('from the 2nd prestige onward, a frozen Factory opens its single-action Purge summary', () => {
  seedMainGameState({
    resources: { base: PURGE_THRESHOLD },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 100 },
  })
  render(<App />)

  expect(screen.queryByRole('dialog', { name: /purge required/i })).not.toBeInTheDocument()
  const summary = screen.getByRole('dialog', { name: 'Purge ready' })
  expect(within(summary).queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument()
  expect(within(summary).getByRole('button', { name: 'Purge', exact: true })).toBeEnabled()
  expect(screen.getByLabelText(/^purge available banner$/i)).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 1, name: /^byte factory$/i }).closest('header')).toBeNull()
})

test('the sticky PP display doubles as an optional Prestige button in Overflow', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: PURGE_THRESHOLD },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 100, unboundedUnlocked: true },
  })
  render(<App />)

  await user.click(screen.getByRole('button', { name: /^purge points display$/i }))
  await user.click(within(screen.getByRole('dialog', { name: 'Purge?' })).getByRole('button', { name: 'Purge', exact: true }))

  expect(screen.queryByLabelText(/^purge available banner$/i)).not.toBeInTheDocument()
})

test('the sticky PP display is not a clickable button before Prestige is available', () => {
  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 5, count: 1, highestMilestone: 1 },
  })
  render(<App />)

  expect(screen.getByLabelText(/^purge points display$/i)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^purge points display$/i })).not.toBeInTheDocument()
})

test('production and every other control freeze once money reaches a googol', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: PURGE_THRESHOLD },
    owned: { tier01: 5 },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 100 },
  })
  render(<App />)

  expect(screen.getByRole('button', { name: /^buy/i })).toBeDisabled()
  await openSettings(user)
  expect(screen.getByRole('button', { name: /reset game/i })).toBeDisabled()
})

test('a new Factory hides Scale Up before two completed KB levels', () => {
  seedMainGameState({
    resources: { base: 10 },
    purchaseLevels: { tier01: 2 }, // one completed level
    purchaseLevelProgress: { tier01: 7 }, // close to two, but not yet complete
  })
  render(<App />)

  expect(screen.queryByLabelText(/^scale up panel$/i)).not.toBeInTheDocument()
  expect(screen.getByRole('region', { name: 'Current mission' })).not.toHaveTextContent('Scale Up')
  expect(screen.queryByLabelText(/^overclock panel$/i)).not.toBeInTheDocument()
})

test('the Scale Up button is disabled below the first tier\'s required completed-level count (3)', () => {
  seedMainGameState({
    resources: { base: 10 },
    purchaseLevels: { tier01: 3 }, // 2 completed levels — one short of the 3 required
  })
  render(<App />)

  expect(screen.getByLabelText(/^scale up panel$/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /scale up \(requires 3 completed kilobytes levels/i })).toBeDisabled()
})

test('the Scale Up button is enabled once the first tier completes 3 levels', () => {
  seedMainGameState({
    resources: { base: 10 },
    purchaseLevels: { tier01: 4 }, // 3 completed levels — meets the first Scale Up's requirement
  })
  render(<App />)

  expect(screen.getByRole('button', { name: /scale up \(requires 3 completed kilobytes levels/i })).toBeEnabled()
})

test('the second Scale Up targets the next tier and still requires 3 completed levels', () => {
  seedMainGameState({
    resources: { base: 10 },
    purchaseLevels: { tier01: 4, tier02: 3 }, // Megabytes at 2 completed — still short of 3
    scaleUpTargetTierIndex: 1,
    scaleUpCount: 1,
  })
  render(<App />)

  const button = screen.getByRole('button', { name: /scale up \(requires 3 completed megabytes levels/i })
  expect(button).toBeDisabled()
  expect(screen.queryByRole('button', { name: /scale up \(requires .*kilobytes/i })).not.toBeInTheDocument()
})

test('after the tenth Scale Up claims the final tier, the next requirement advances to 6 completed levels', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3, tier10: 7 }, // 6 completed — meets the second claim's requirement
    scaleUpTargetTierIndex: 10,
    scaleUpCount: 10,
  })
  render(<App />)

  const button = screen.getByRole('button', { name: /scale up \(requires 6 completed quettabytes levels/i })
  expect(button).toBeEnabled()
})

test('a Scale Up that will reveal TB says so explicitly — "🔓 TB" beside the card name', () => {
  // Target = Gigabytes (index 2) → its successor is Terabytes (TB).
  seedMainGameState({
    resources: { base: 10 },
    purchaseLevels: { tier03: 4 },
    scaleUpTargetTierIndex: 2,
    everUnlockedTierIds: { tier03: true },
  })
  render(<App />)

  expect(screen.getByRole('button', { name: /scale up \(requires 3 completed gigabytes levels\) — doubles production for tiers unlocked so far and unlocks tb/i })).toBeInTheDocument()
  expect(screen.getByLabelText(/^scale up panel$/i)).toHaveTextContent('🏭 ×2 · 🔓 TB')
})

test('the Scale Up card shows its ×2 effect beside the name, and its button only the tier and completed-level progress', () => {
  seedMainGameState({
    resources: { base: 10 },
    purchaseLevels: { tier01: 2 }, // 1 completed of the 3 the third Scale Up requires
    scaleUpCount: 2,
  })
  render(<App />)

  // The action always doubles currently unlocked tiers, regardless of prior activation count;
  // the requirement is named in COMPLETED levels of the current target tier — still the flat 3
  // every one of the first ten claims uses (see getScaleUpRequirement).
  expect(screen.getByRole('button', {
    name: /scale up \(requires 3 completed kilobytes levels\) — doubles production for tiers unlocked so far/i,
  })).toBeInTheDocument()
  expect(screen.getByLabelText(/^scale up panel$/i)).toHaveTextContent('Scale Up🏭 ×2')
  expect(screen.getByRole('button', { name: /^scale up \(requires/i })).toHaveTextContent('⏩ KB 1/3')
})

test('the Scale Up card\'s details line is collapsed until the heading is clicked', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: 10 },
    purchaseLevels: { tier01: 3 },
  })
  render(<App />)

  const line = screen.getByText(/resets tiers and doubles production of every tier unlocked so far/i)
  expect(line).not.toBeVisible()

  await user.click(screen.getByRole('heading', { level: 2, name: 'Scale Up' }))
  expect(line).toBeVisible()
})

test('the scale up and overclock panels render below the tier list, not above it', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3 },
  })
  render(<App />)

  const regions = screen.getAllByRole('region').map(region => region.getAttribute('aria-label'))
  expect(regions.indexOf('scale up panel')).toBeGreaterThan(regions.indexOf('Kilobytes layer'))
  expect(regions.indexOf('overclock panel')).toBeGreaterThan(regions.indexOf('Kilobytes layer'))
})

test('once the last tier has been a Scale Up target, a separate Restage panel appears beside Accelerate above the tier list, and the last tier keeps its own tickspeed button', () => {
  seedMainGameState({
    resources: { base: 12345, tier10: 25 },
    owned: { tier09: 10, tier10: 25 },
    purchased: { tier10: 25 },
    purchaseLevels: { tier01: 2, tier09: 3, tier10: 2 },
    scaleUpTierCounts: { tier10: 1 },
    scaleUpTargetTierIndex: 9,
    purge: { xp: 37, points: 0, count: 0, highestMilestone: 0 },
  })
  render(<App />)

  const regions = screen.getAllByRole('region').map(region => region.getAttribute('aria-label'))
  expect(regions).toContain('global accelerate panel')
  expect(regions.indexOf('global accelerate panel')).toBeLessThan(regions.indexOf('Kilobytes layer'))
  // Restage pairs with Accelerate above the tier list (#1137); Scale Up pairs with Overclock below it.
  expect(regions.indexOf('restage panel')).toBeGreaterThan(regions.indexOf('global accelerate panel'))
  expect(regions.indexOf('restage panel')).toBeLessThan(regions.indexOf('Kilobytes layer'))
  expect(regions.indexOf('scale up panel')).toBeGreaterThan(regions.indexOf('Kilobytes layer'))

  const xpPanel = screen.getByLabelText(/^restage panel$/i)
  expect(xpPanel).toHaveTextContent('QB +1%/XP')
  const xpButton = within(xpPanel).getByRole('button', { name: /consume 37 xp for .* quettabytes tickspeed/i })
  expect(xpButton).toHaveTextContent('🧬')
  expect(xpButton).toBeEnabled()

  const quettabytesLayer = screen.getByLabelText(/^quettabytes layer$/i)
  expect(within(quettabytesLayer).queryByRole('button', { name: /consume .* xp/i })).toBeNull()
  expect(within(quettabytesLayer).getByRole('button', { name: /tickspeed multiplier \(\+10% faster ticks\) for 10 QB/i })).toBeEnabled()
})

test('the Restage panel is hidden before the last tier has been a Scale Up target', () => {
  seedMainGameState({
    resources: { base: 12345 },
    owned: { tier09: 10, tier10: 25 },
    purge: { xp: 37, points: 0, count: 0, highestMilestone: 0 },
  })
  render(<App />)
  expect(screen.queryByLabelText(/^restage panel$/i)).toBeNull()
})

test('the visible Restage button enables when the player buys their first QB', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: getTierCost(TIER_DEFINITIONS.at(-1), 1) },
    everUnlockedTierIds: { tier10: true },
    purchaseLevels: { tier09: 3 },
    scaleUpTierCounts: { tier10: 1 },
    scaleUpTargetTierIndex: 9,
    purge: { xp: 37, points: 0, count: 0, highestMilestone: 0 },
  })
  render(<App />)

  const xpPanel = screen.getByLabelText(/^restage panel$/i)
  const restage = within(xpPanel).getByRole('button', { name: /consume 37 xp for .* quettabytes tickspeed/i })
  expect(restage).toBeDisabled()
  expect(restage).not.toHaveAttribute('title')

  const lastTier = screen.getByLabelText(/^quettabytes layer$/i)
  await user.click(within(lastTier).getByRole('button', { name: /^buy for /i }))
  expect(restage).toBeEnabled()
})

test('the Restage button stays clickable after buying QB and spending to 0, with a warning before Restaging', async () => {
  const user = userEvent.setup()
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  seedMainGameState({
    resources: { base: 12345 },
    owned: { tier09: 10, tier10: 0 },
    purchased: { tier10: 10 },
    purchaseLevels: { tier09: 3, tier10: 2 },
    scaleUpTierCounts: { tier10: 1 },
    purge: { xp: 37, points: 0, count: 0, highestMilestone: 0 },
  })
  render(<App />)

  const xpPanel = screen.getByLabelText(/^restage panel$/i)
  const restage = within(xpPanel).getByRole('button', { name: /consume 37 xp for .* quettabytes tickspeed/i })
  expect(restage).toBeEnabled()
  await user.click(restage)
  const restageDialog = screen.getByRole('dialog', { name: 'Restage?' })
  expect(restageDialog).toHaveTextContent(/no quettabytes units, so nothing will be left producing/i)
  const quotedXp = Number(within(restageDialog).getByText(/^\d+ XP$/).textContent.match(/^\d+/)[0])
  await user.click(within(restageDialog).getByRole('button', { name: 'Restage' }))
  expect(within(xpPanel).getByRole('button', { name: /consume .* xp/i })).toBeDisabled()
  expect(JSON.parse(localStorage.getItem('tens_game_state')).lastTierXpConsumed).toBe(quotedXp)
})

test.each(TIER_DEFINITIONS.map((tier, index) => [
  tier, index, TIER_DEFINITIONS[index + 1]?.name ?? 'Overclock', TIER_DEFINITIONS[index + 1]?.symbol ?? '⚡',
]))('the first ten Scale Up stages show the next unlock beside the action (%#)', (tier, index, name, symbol) => {
  seedMainGameState({
    resources: { base: 12345 },
    scaleUpTargetTierIndex: index,
    scaleUpCount: index,
    purchaseLevels: { [tier.id]: 4 },
  })
  render(<App />)
  const card = screen.getByRole('region', { name: 'scale up panel' })
  expect(within(card).getByRole('img', { name: `Next unlock: ${name}` })).toHaveTextContent(`🔓 ${symbol}`)
  expect(within(card).getByRole('button', { name: /scale up \(requires/i })).toBeVisible()
})

test('repeat QB Scale Ups do not show a new unlock', () => {
  seedMainGameState({
    resources: { base: 12345 },
    scaleUpTargetTierIndex: 10,
    scaleUpCount: 10,
    purchaseLevels: { tier10: 7 },
  })
  render(<App />)
  const card = screen.getByRole('region', { name: 'scale up panel' })
  expect(within(card).queryByRole('img', { name: /next unlock/i })).not.toBeInTheDocument()
})

test('clicking Scale Up once eligible resets resources but advances the target to the next tier', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 12345 },
    purchaseLevels: { tier01: 4 }, // 3 completed levels — meets the first requirement
  })
  render(<App />)

  const scaleUpButton = screen.getByRole('button', { name: /scale up \(requires 3 completed kilobytes levels/i })
  expect(scaleUpButton).toBeEnabled()

  await user.click(scaleUpButton)
  await user.click(within(screen.getByRole('dialog', { name: 'Scale Up · KB?' })).getByRole('button', { name: 'Scale Up', exact: true }))

  expect(screen.getByLabelText(/^money display:/i)).toHaveTextContent('1 b')
  // Scale Up resets owned/purchaseLevels for every tier and advances the target to the next tier
  // (Megabytes), whose first-claim requirement remains 3 completed levels.
  expect(screen.getByLabelText(/^scale up panel$/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /scale up \(requires 3 completed megabytes levels/i })).toBeDisabled()
})

test('Scale Up resets the global tickspeed multiplier level back to not-yet-bought', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 12345 },
    owned: { tier02: 1, tier09: 10, tier10: 25 },
    // Accelerate is unlocked by tier01's own completed level 1 (purchaseLevels 2) — which a Scale
    // Up also resets, so the card drops back to its not-yet-revealed state entirely.
    purchaseLevels: { tier01: 4, tier09: 3, tier10: 6 },
    globalTickspeedMultiplier: 2,
  })
  render(<App />)

  // The cumulative bonus only shows in the expanded description, not the button itself — the
  // description stays in the DOM (and toHaveTextContent-visible) even while collapsed.
  expect(screen.getByLabelText(/^global accelerate panel$/i)).toHaveTextContent(/faster ticks on every tier/i)

  await user.click(screen.getByRole('button', { name: /scale up \(requires 3 completed kilobytes levels/i }))
  await user.click(within(screen.getByRole('dialog', { name: 'Scale Up · KB?' })).getByRole('button', { name: 'Scale Up', exact: true }))

  // tier01 resets to 0 completed levels and the multiplier level resets to null — the card
  // itself stays on screen (progressive-disclosure latch: once revealed it never disappears
  // again) but drops back to its not-yet-active "Enable" state, same as a save that never
  // bought it.
  expect(screen.getByLabelText(/^global accelerate panel$/i)).not.toHaveTextContent(/faster ticks on every tier/i)
  expect(screen.getByRole('button', { name: /enable accelerate for 1,000 b/i })).toBeDisabled()
})

test('the Scale Up button is disabled once production freezes at a googol', () => {
  seedMainGameState({
    resources: { base: PURGE_THRESHOLD },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3, tier10: 2 },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 100 },
  })
  render(<App />)

  expect(screen.getByRole('button', { name: /scale up \(requires 3 completed kilobytes levels/i })).toBeDisabled()
})

test('no Auto Scale Up control appears during the first run, even with the last tier unlocked', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
  })
  render(<App />)

  expect(screen.queryByRole('button', { name: /enable auto scale up/i })).not.toBeInTheDocument()
  expect(screen.queryByText(/auto scale up active/i)).not.toBeInTheDocument()
})

test('the Overclock panel stays hidden before the last tier unlocks', () => {
  seedMainGameState({
    resources: { base: 10 },
  })
  render(<App />)

  expect(screen.queryByLabelText(/^overclock panel$/i)).not.toBeInTheDocument()
})

test('the Overclock panel appears once the last tier unlocks, with the button disabled below the required completed-level count', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    // Last claim was taken at 3 completed levels -> this one's requirement is 7 (3 + 4).
    purchaseLevels: { tier09: 3, tier10: 3 }, // 2 completed — short
    overclockLastClaimCompletedLevels: 3,
  })
  render(<App />)

  expect(screen.getByLabelText(/^overclock panel$/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /overclock \(requires 7 completed quettabytes levels/i })).toBeDisabled()
  expect(screen.getByRole('progressbar', { name: /overclock progress/i })).toHaveAttribute('aria-valuenow', '29')
})

test('the Overclock button is enabled once the last tier reaches the required completed-level count', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3, tier10: 8 }, // 7 completed — meets lastClaim(3) + 4
    overclockLastClaimCompletedLevels: 3,
  })
  render(<App />)

  expect(screen.getByRole('button', { name: /overclock \(requires 7 completed quettabytes levels/i })).toBeEnabled()
})

test('the first Overclock claim of a cycle is never free — a completely untouched last tier (0 completed levels) is not enough', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3 },
  })
  render(<App />)

  expect(screen.getByRole('button', { name: /overclock \(requires 5 completed quettabytes levels/i })).toBeDisabled()
})

test('the next Overclock requires four more completed levels than the count the previous claim was taken at', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    // Claimed at 7 completed before -> next requirement is 11: at 9 completed it's still off.
    purchaseLevels: { tier09: 3, tier10: 10 },
    overclockLastClaimCompletedLevels: 7,
  })
  render(<App />)

  const button = screen.getByRole('button', { name: /overclock \(requires 11 completed quettabytes levels/i })
  expect(button).toBeDisabled()
})

test('the Overclock button shows the per-level Overclock effect and completed-level progress on itself', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    // Previous claim at 4 completed -> requirement 8; the last tier is already at exactly 8.
    purchaseLevels: { tier09: 3, tier10: 9 },
    overclockLastClaimCompletedLevels: 4,
  })
  render(<App />)

  // The button shows the fixed per-level effect (×1.1) and completed/required last-tier levels — no
  // computed total rate.
  expect(screen.getByRole('button', {
    name: /overclock \(requires 8 completed quettabytes levels\) — resets scale up's bonus; each completed quettabytes level \(8 now\) multiplies the per-level speed bonus by ×1\.1/i,
  })).toBeInTheDocument()
  expect(screen.getByLabelText(/^overclock panel$/i)).toHaveTextContent('🌐 +10%/lvl')
  expect(screen.getByRole('button', { name: /^overclock \(requires/i })).toHaveTextContent('⚡ QB 8/8')
})

test('Accelerate shows the actual live per-level effect beside the name (Overclock-scaled), and the plain 1% before any Overclock', () => {
  seedMainGameState({
    resources: { base: 999 },
    globalTickspeedMultiplier: 1,
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3, tier10: 8 },
    overclockLastClaimCompletedLevels: 4,
  })
  render(<App />)

  const panel = screen.getByLabelText(/^global accelerate panel$/i)
  // Overclock level 4 → 1% × 1.1^4 ≈ 1.46% per level.
  expect(panel).toHaveTextContent('🏭 +1.46%/lvl')
  expect(panel).not.toHaveTextContent('+1%/lvl')
})

test('the Overclock card\'s disclosure states the current per-level Tickspeed rate once claimed', () => {
  // The disclosure's live-state line stays in the DOM (queryable via toHaveTextContent) even
  // while collapsed by default — same convention every other live-state disclosure on this page
  // follows — so no expand click is needed here.
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3, tier10: 12 },
    overclockLastClaimCompletedLevels: 10,
  })

  render(<App />)

  const panel = screen.getByLabelText(/^overclock panel$/i)
  expect(panel).toHaveTextContent(/the per-level speed bonus is now 2\.59% \(was 1%\)\./i)
})

test('the Overclock card\'s "(was …)" baseline ignores a legacy overclockCount', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3, tier10: 12 },
    overclockCount: 10,
  })
  render(<App />)
  expect(screen.getByLabelText(/^overclock panel$/i)).toHaveTextContent(/\(was 1%\)/i)
})

test('the Overclock card\'s disclosure explains it is unclaimed (no current-rate line) before the first claim', () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3, tier10: 1 },
  })

  render(<App />)

  const panel = screen.getByLabelText(/^overclock panel$/i)
  expect(panel).not.toHaveTextContent(/rate is now/i)
  expect(panel).toHaveTextContent(/not claimed yet — reach 5 completed quettabytes levels/i)
})

test('clicking Overclock once eligible records the last tier\'s whole completed-level count, wipes the Scale Up bonus, and keeps the panel visible (disabled) rather than hiding it again', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 12345 },
    owned: { tier09: 10, tier10: 25 },
    purchaseLevels: { tier10: 8 }, // 7 completed — the player kept climbing past the 5 minimum
    scaleUpCount: 5,
  })
  render(<App />)

  // Each Scale Up action advertises the ×2 applied to eligible tiers.
  expect(screen.getByLabelText(/^scale up panel$/i)).toHaveTextContent('🏭 ×2')

  const overclockButton = screen.getByRole('button', { name: /overclock \(requires 5 completed quettabytes levels\b/i })
  expect(overclockButton).toBeEnabled()

  await user.click(overclockButton)
  await user.click(within(screen.getByRole('dialog', { name: 'Overclock?' })).getByRole('button', { name: 'Overclock', exact: true }))

  expect(screen.getByLabelText(/^money display:/i)).toHaveTextContent('1 b')
  // Overclock resets owned counts too, so the last tier is no longer unlocked — but since both
  // panels were already revealed once, they stay visible (in a disabled state) rather than
  // disappearing again. The claim recorded all 7 completed levels (not just the 5 minimum), so the
  // next cycle requires 10 (the actual claim count + 3) — and Scale Up's own stacking bonus is
  // wiped back to ×2 (scaleUpCount reset to 0, so the *next* activation would only reach ×2
  // again).
  expect(screen.getByLabelText(/^overclock panel$/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /overclock \(requires 10 completed quettabytes levels/i })).toBeDisabled()
  expect(screen.getByLabelText(/^overclock panel$/i)).toHaveTextContent(/speed bonus is now 1\.95% \(was 1%\)\./i)
  expect(screen.getByLabelText(/^scale up panel$/i)).toHaveTextContent('🏭 ×2')
})

test('the Overclock button is disabled once production freezes at a googol', () => {
  seedMainGameState({
    resources: { base: PURGE_THRESHOLD },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    purchaseLevels: { tier09: 3, tier10: 10 },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 100 },
  })
  render(<App />)

  expect(screen.getByRole('button', { name: /overclock \(requires 5 completed quettabytes levels/i })).toBeDisabled()
})

test('Firmware separates owning, upgrading and standalone Prestige perks', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  expect(screen.getByLabelText(/^global automation category$/i)).toHaveTextContent(/global automation/i)
  expect(screen.getByLabelText(/^tier autobuyers category$/i)).toHaveTextContent(/tier autobuyers/i)
  // Each tier's two autobuyers share one card, in the Factory row's positions: ⚙ tickspeed left, 🤖 buy right.
  expect(screen.queryByLabelText(/^tier tickspeed autobuyers category$/i)).not.toBeInTheDocument()
  const kbCard = screen.getByLabelText(/^kilobytes automation$/i)
  const halves = within(kbCard).getAllByLabelText(/^kilobytes (tickspeed )?autobuyer$/i).map(el => el.getAttribute('aria-label'))
  expect(halves).toEqual(['Kilobytes autobuyer'])
  await user.click(screen.getByRole('tab', { name: 'open upgrade controls' }))
  expect(screen.getByLabelText(/^kilobytes's tickspeed autobuyer unlocks at purge 11$/i)).toBeInTheDocument()
  expect(screen.queryByLabelText(/^purge points category$/i)).not.toBeInTheDocument()

  await user.click(screen.getByRole('tab', { name: /open prestige/i }))
  expect(screen.getByLabelText(/^purge points category$/i)).toHaveTextContent(/compression/i)
  expect(screen.getByLabelText(/^purchasing category$/i)).toBeInTheDocument()
  expect(screen.queryByLabelText(/^global automation category$/i)).not.toBeInTheDocument()
  expect(screen.queryByLabelText(/^production speed bonus upgrade$/i)).not.toBeInTheDocument()
  expect(screen.getByRole('tab', { name: /open prestige/i })).toHaveAttribute(
    'title',
    'Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max',
  )
})

test.each([
  { name: 'Auto Accelerate', milestone: 8 },
  { name: 'Auto Restage', milestone: 32 },
  { name: 'Auto Scale Up', milestone: 16 },
  { name: 'Auto Overclock', milestone: 64 },
  { name: 'Auto Purge', milestone: 128 },
])('$name unlocks at Purge $milestone with no PP cost: locked badge before, active row after', async ({ name, milestone }) => {
  const user = userEvent.setup()
  const rowName = new RegExp(`^${name} unlocks at purge ${milestone}$`, 'i')

  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 1000, count: milestone - 1, highestMilestone: 1 },
  })
  const { unmount } = render(<App />)
  await openPerksTab(user, /open upgrade controls/i)
  expect(screen.getByLabelText(rowName)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: new RegExp(`enable ${name}`, 'i') })).not.toBeInTheDocument()
  unmount()
  cleanup()
  localStorage.clear()

  const flag = { 'Auto Accelerate': 'autoGlobalTickspeed', 'Auto Restage': 'autoXpTickspeed', 'Auto Scale Up': 'autoScaleUp', 'Auto Overclock': 'autoOverclock', 'Auto Purge': 'autoPurge' }[name]
  seedMainGameState({
    resources: { base: 10 },
    [flag]: true,
    ...(name === 'Auto Purge' ? { autoPurge: 1 } : {}),
    purge: { xp: 0, points: 1000, count: milestone, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)
  expect(screen.getByLabelText(`${name} active`)).toBeInTheDocument()
  expect(screen.queryByLabelText(rowName)).not.toBeInTheDocument()
  expect(screen.getByLabelText(/^purge points display$/i)).toHaveTextContent('1,000 PP')
})

test('Power pre-selects the highest automated tier on arrival', () => {
  seedMainGameState({
    intro: { mainGameUnlocked: true, byteCreated: true, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeMergePageUnlocked: true, autoMergeCoresIntoNode: true, autoMergeNodesIntoCluster: true },
  })
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open power/i }))
  expect(within(screen.getByLabelText(/^batteries tier$/i)).getByLabelText(/^compute boost$/i)).toBeInTheDocument()
  expect(within(screen.getByLabelText(/^cells tier$/i)).queryByLabelText(/^compute boost$/i)).not.toBeInTheDocument()
})

test('Auto Boost needs no purchase: its preset preference appears on Firmware (not Power) once any charge is automated', async () => {
  seedMainGameState({
    intro: { mainGameUnlocked: true, byteCreated: true, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY },
  })
  const { unmount } = render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open power/i }))
  expect(screen.queryByRole('group', { name: /default boost preference/i })).not.toBeInTheDocument()
  unmount()
  cleanup()
  localStorage.clear()

  seedMainGameState({
    intro: { mainGameUnlocked: true, byteCreated: true, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeMergePageUnlocked: true, autoMergeCoresIntoNode: true },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  // The Auto Boost switch and preset live on Firmware, never on Power.
  await openPerksTabSync(/open automation/i)
  expect(screen.getByRole('group', { name: /default boost preference/i })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /open power/i }))
  expect(screen.queryByRole('group', { name: /default boost preference/i })).not.toBeInTheDocument()
})

test('Auto-charge is bought per tier on Power, but its single pause switch lives on Firmware → Automation', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    intro: { mainGameUnlocked: true, byteCreated: true, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeMergePageUnlocked: true, autoMergeCoresIntoNode: true },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)

  await openPerksTab(user, /open automation/i)
  const toggle = screen.getByRole('button', { name: /^auto-charge$/i })
  expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await user.click(toggle)
  expect(screen.getByRole('button', { name: /^auto-charge$/i })).toHaveAttribute('aria-pressed', 'false')
  expect(JSON.parse(localStorage.getItem('tens_game_state')).computeAutoChargeEnabled).toBe(false)
})

test('Auto Boost has its on/off Switch on Firmware → Automation (not on Power)', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    intro: { mainGameUnlocked: true, byteCreated: true, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeMergePageUnlocked: true, autoMergeCoresIntoNode: true },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)

  fireEvent.click(screen.getByRole('button', { name: /open power/i }))
  expect(screen.queryByRole('button', { name: /^auto boost$/i })).not.toBeInTheDocument()

  await openPerksTab(user, /open automation/i)
  const toggle = screen.getByRole('button', { name: /^auto boost$/i })
  expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await user.click(toggle)
  expect(screen.getByRole('button', { name: /^auto boost$/i })).toHaveAttribute('aria-pressed', 'false')
  expect(JSON.parse(localStorage.getItem('tens_game_state')).intro.computeAutoBoostEnabled).toBe(false)
})

test('buying Auto-charge before the first Prestige reveals Firmware, where the switches and preset live (Power has none)', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    intro: { mainGameUnlocked: true, byteCreated: true, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeMergePageUnlocked: true },
  })
  const { unmount } = render(<App />)
  expect(screen.queryByRole('button', { name: /^open upgrades$/i })).not.toBeInTheDocument()
  unmount()
  cleanup()
  localStorage.clear()

  seedMainGameState({
    intro: { mainGameUnlocked: true, byteCreated: true, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeMergePageUnlocked: true, autoMergeCoresIntoNode: true },
  })
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open power/i }))
  expect(screen.queryByRole('button', { name: /^auto-charge$/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('group', { name: /default boost preference/i })).not.toBeInTheDocument()

  await openPerksTab(user, /open automation/i)
  expect(screen.getByRole('button', { name: /^auto-charge$/i })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: /set default boost to eco/i })).toHaveAttribute('aria-pressed', 'true')
  await user.click(screen.getByRole('button', { name: /set default boost to balanced/i }))
  expect(JSON.parse(localStorage.getItem('tens_game_state')).intro.computeDefaultBoostType).toBe('standard')
})

test('the Firmware Auto-charge switch is absent until a Power boundary has Auto-charge unlocked', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    intro: { mainGameUnlocked: true, byteCreated: true, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeMergePageUnlocked: true },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)

  await openPerksTab(user, /open automation/i)
  expect(screen.queryByRole('button', { name: /^auto-charge$/i })).not.toBeInTheDocument()
  expect(screen.getByRole('group', { name: 'default boost preference' })).toBeInTheDocument()
})

test('Upgrade Capacity and the selected Auto Boost preset render with the prestige (warn) variant', async () => {
  const warn = themes.dark.color.warn
  seedIntroState({ bits: 5, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true })
  const { unmount } = render(<App />)
  expect(screen.getByRole('button', { name: /upgrade data stream capacity/i })).toHaveStyle({ color: warn })
  unmount()
  cleanup()
  localStorage.clear()
  seedIntroState({ capacity: 512, speedCapacity: 256, bits: 0, byteCreated: true })
  render(<App />)
  expect(screen.getByRole('button', { name: /upgrade data stream bitrate/i })).toHaveStyle({ color: warn })
  cleanup()
  localStorage.clear()

  seedMainGameState({
    intro: { mainGameUnlocked: true, byteCreated: true, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeMergePageUnlocked: true, autoMergeCoresIntoNode: true },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTabSync(/open automation/i)
  const selected = within(screen.getByRole('group', { name: /default boost preference/i }))
    .getAllByRole('button').find(b => b.getAttribute('aria-pressed') === 'true')
  expect(selected).toHaveStyle({ color: warn })
  // Three full App renders: ~3s locally, past the 5s default on a loaded CI runner (like the other multi-render tests here).
}, 15000)

test('the Factory mission appears before Accelerate and the tier list', () => {
  seedMainGameState({ resources: { base: 8_000 } })
  render(<App />)

  const regions = screen.getAllByRole('region').map(region => region.getAttribute('aria-label'))
  expect(regions).toContain('Current mission')
  expect(regions).toContain('global accelerate panel')
  expect(regions).toContain('Kilobytes layer')
  expect(regions.indexOf('Current mission')).toBeLessThan(regions.indexOf('global accelerate panel'))
  expect(regions.indexOf('global accelerate panel')).toBeLessThan(regions.indexOf('Kilobytes layer'))
})

test('a static "unlocked" badge shows on Firmware → Automation once Auto Scale Up has been bought', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    autoScaleUp: true,
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  expect(screen.getByLabelText('Auto Scale Up active')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /enable auto scale up/i })).not.toBeInTheDocument()
})

test('Auto Scale Up remains active at the final tier', async () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier09: 10 },
    everUnlockedTierIds: { tier01: true, tier10: true },
    autoScaleUp: true,
    scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1,
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)

  expect(screen.getByLabelText(/^scale up panel$/i)).not.toHaveTextContent(/auto|paused/i)

  await openPerksTab(userEvent.setup(), /open automation/i)
  expect(screen.getByLabelText('Auto Scale Up active')).toBeInTheDocument()
  expect(screen.queryByLabelText('Auto Scale Up suspended at final tier')).not.toBeInTheDocument()
})

test('pausing Auto Scale Up via its toggle stops it from firing automatically, even once eligible; resuming fires it again', async () => {
  vi.useFakeTimers()

  seedMainGameState({
    resources: { base: 12345 },
    purchaseLevels: { tier01: 4 }, // 3 completed levels — meets the first Scale Up's requirement
    autoScaleUp: true,
    autoScaleUpEnabled: false,
    automationAttemptBudgets: { scaleUp: 1 }, // interval timer already elapsed
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  const { unmount } = render(<App />)

  act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })
  // Still eligible (purchaseLevels.tier01 untouched) since Auto Scale Up starts paused.
  expect(screen.getByRole('button', { name: /scale up \(requires 3 completed kilobytes levels/i })).toBeEnabled()

  // The pause toggle lives on Firmware → Automation; the tick timer itself keeps running
  // regardless of which view is currently rendered.
  await openPerksTabSync(/open automation/i)
  fireEvent.click(screen.getByRole('button', { name: /^Auto Scale Up automation$/i }))
  openFactorySync()
  act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })

  // Scale Up fired automatically once resumed — resources reset and the target tier advances to
  // Megabytes, whose requirement is the same flat 3 completed levels every one of the first ten
  // claims uses (see getScaleUpRequirement).
  expect(screen.getByLabelText(/^money display:/i)).toHaveTextContent('1 b')
  expect(screen.getByRole('button', { name: /scale up \(requires 3 completed megabytes levels/i })).toBeDisabled()

  unmount()
  vi.useRealTimers()
})

test('no Global Accelerate panel appears before the second tier has ever been owned', () => {
  seedMainGameState({
    resources: { base: 10 },
  })
  render(<App />)

  expect(screen.queryByLabelText(/^global accelerate panel$/i)).not.toBeInTheDocument()
})

test('an Enable Accelerate button appears at 1,000 Bytes and spends them to activate level 1', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 8_000 },
  })
  render(<App />)

  const globalTickspeedButton = screen.getByRole('button', { name: /enable accelerate for 1,000 b/i })
  expect(globalTickspeedButton).toBeEnabled()

  await user.click(globalTickspeedButton)

  const upgradeButton = screen.getByRole('button', { name: /upgrade accelerate for 1e4 b/i })
  expect(upgradeButton).toBeInTheDocument()
  // The cumulative level/bonus shows only in the expanded description, never on the button
  // itself or the heading — both stay compact regardless of level.
  expect(upgradeButton).not.toHaveTextContent(/\+1%/i)
  expect(screen.getByRole('heading', { level: 2, name: 'Accelerate' })).not.toHaveTextContent(/\+1%/i)
  const panel = screen.getByLabelText(/^global accelerate panel$/i)
  // No level numbers anywhere — only the effect.
  expect(panel).not.toHaveTextContent(/lv\./i)
  // Level 1 is a regular (non-milestone) level, compounding the usual 1%.
  expect(panel).toHaveTextContent(/\+1%/i)
  // Accelerate spends Bits (1,000 B = 8,000 b) from the one shared balance.
  expect(screen.getByLabelText(/^money display:/i)).toHaveTextContent('0 b')
})

test('the Accelerate panel\'s bonus line is collapsed until the heading is clicked, and clicking the revealed line does not collapse it', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 999 },
    globalTickspeedMultiplier: 1,
  })
  render(<App />)

  const heading = screen.getByRole('heading', { level: 2, name: 'Accelerate' })
  const statusLine = screen.getByText(/faster ticks on every tier\./i)
  expect(statusLine).not.toBeVisible()

  await user.click(heading)
  expect(statusLine).toBeVisible()

  // Only the heading toggles — clicking the revealed line itself does nothing.
  await user.click(statusLine)
  expect(statusLine).toBeVisible()

  await user.click(heading)
  expect(statusLine).not.toBeVisible()
})

test('the Enable Accelerate button stays disabled without enough Bits', () => {
  seedMainGameState({
    resources: { base: 7_999 },
    guides: { catalog: 2, seen: { factory: '0.41.0', accelerate: '0.43.0', scaleUp: '0.41.0' }, accelerateRevealed: true },
  })
  render(<App />)

  expect(screen.getByRole('button', { name: /enable accelerate for 1,000 b/i })).toBeDisabled()
})

test('the Accelerate Upgrade button costs another power of ten each level, and shows the compounding bonus with decimal precision below 100%', () => {
  seedMainGameState({
    resources: { base: 999 },
    globalTickspeedMultiplier: 2,
  })
  render(<App />)

  const upgradeButton = screen.getByRole('button', { name: /upgrade accelerate for 1e5 b/i })
  expect(upgradeButton).toBeDisabled()
  // The cumulative level/bonus shows only in the expanded description, not on the button itself.
  expect(upgradeButton).not.toHaveTextContent(/2\.01%/i)
  const panel = screen.getByLabelText(/^global accelerate panel$/i)
  // Level 2 is still below the first 10-level milestone — two regular 1% levels compounded
  // (1.01^2 ≈ ×1.0201) land on a fractional percentage, shown to 2 decimal places.
  expect(panel).toHaveTextContent(/\+2\.01%/i)
})

test('Accelerate level 10 stays on the same uniform compounded step as every other level — no separate milestone bonus', () => {
  seedMainGameState({
    resources: { base: 1e15 },
    globalTickspeedMultiplier: 10,
  })
  render(<App />)

  expect(screen.getByLabelText(/^global accelerate panel$/i)).toHaveTextContent(/\+10\.46%/i)
})

test('the global tickspeed bonus keeps fractional percent precision between milestones', () => {
  seedMainGameState({
    resources: { base: 1e15 },
    globalTickspeedMultiplier: 39,
  })
  render(<App />)

  expect(screen.getByLabelText(/^global accelerate panel$/i)).toHaveTextContent(/\+47\.41%/i)
})

test('the global tickspeed bonus switches to an "Nx" multiplier once uniform compounding crosses +100%', () => {
  seedMainGameState({
    resources: { base: 1e15 },
    globalTickspeedMultiplier: 70,
  })
  render(<App />)

  const panel = screen.getByLabelText(/^global accelerate panel$/i)
  expect(panel).toHaveTextContent(/2\.01x/i)
})

const ALL_TIER_IDS = ['tier01', 'tier02', 'tier03', 'tier04', 'tier05', 'tier06', 'tier07', 'tier08', 'tier09', 'tier10']
// Every tier smart AND tickspeed-automated (both require every tier's autobuyer already
// unlocked) is what unlocks the Auto-Prestige option in the UI at all — see MainPage's
// allTiersFullyAutomated gate.
const allTiersSmartSeed = () => ({
  owned: Object.fromEntries(ALL_TIER_IDS.slice(0, 9).map(id => [id, 10])),
  autobuyers: Object.fromEntries(ALL_TIER_IDS.map(id => [id, 1])),
  tierTickspeedAutobuyer: Object.fromEntries(ALL_TIER_IDS.map(id => [id, true])),
})

// Every automation's pause/resume toggle follows the same shape (bought → badge + pause button →
// pause flips the badge/aria-pressed → resume flips them back) — table-driven since only the seed
// state and aria-label/name strings differ per automation.
test.each([
  {
    name: 'Auto Accelerate',
    seed: { owned: { tier09: 10 }, autoGlobalTickspeed: true },
    pauseName: /^Auto Accelerate automation$/i,
    resumeName: /^Auto Accelerate automation$/i,
  },
  {
    name: 'Auto Scale Up',
    seed: { owned: { tier09: 10 }, autoScaleUp: true },
    pauseName: /^Auto Scale Up automation$/i,
    resumeName: /^Auto Scale Up automation$/i,
  },
  {
    name: 'Auto Restage',
    seed: { owned: { tier09: 10 }, autoXpTickspeed: true },
    pauseName: /^Auto Restage automation$/i,
    resumeName: /^Auto Restage automation$/i,
  },
  {
    name: 'Auto Purge',
    seed: { ...allTiersSmartSeed(), autoPurge: 1 },
    pauseName: /^Auto Purge automation$/i,
    resumeName: /^Auto Purge automation$/i,
  },
  {
    name: "Kilobytes's tickspeed autobuyer",
    seed: { autobuyers: { tier01: 1 }, tierTickspeedAutobuyer: { tier01: true } },
    pauseName: /^Kilobytes's tickspeed autobuyer$/i,
    resumeName: /^Kilobytes's tickspeed autobuyer$/i,
  },
])('a pause toggle appears beside the $name badge once bought on Firmware → Automation, and pausing/resuming updates it', async ({ seed, pauseName, resumeName, name }) => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
    ...seed,
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  const pauseButton = screen.getByRole('button', { name: pauseName })
  expect(pauseButton).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByLabelText(`${name} active`)).toBeInTheDocument()

  await user.click(pauseButton)

  expect(screen.getByLabelText(`${name} paused`)).toBeInTheDocument()
  const resumeButton = screen.getByRole('button', { name: resumeName })
  expect(resumeButton).toHaveAttribute('aria-pressed', 'false')

  await user.click(resumeButton)

  expect(screen.queryByLabelText(`${name} paused`)).not.toBeInTheDocument()
  expect(screen.getByLabelText(`${name} active`)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: pauseName })).toHaveAttribute('aria-pressed', 'true')
})

test('Global Automation lists the next step with its Purge milestone and hides later locked ones (no count)', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 1000, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open upgrade controls/i)

  expect(screen.getByLabelText('Auto Accelerate unlocks at Purge 8')).toBeInTheDocument()
  for (const name of ['Auto Scale Up', 'Auto Restage', 'Auto Overclock', 'Auto Purge']) {
    expect(screen.queryByLabelText(new RegExp(`^${name} unlocks at Purge`))).not.toBeInTheDocument()
  }
  expect(screen.queryByText(/🔒 \d+ more/)).not.toBeInTheDocument()
  // Tier autobuyers: owned tiers plus the next one to unlock are listed.
  expect(within(screen.getByLabelText('tier autobuyers category')).getByLabelText(`${TIER_DEFINITIONS[0].name} automation`)).toBeInTheDocument()
  expect(within(screen.getByLabelText('tier autobuyers category')).queryByLabelText(`${TIER_DEFINITIONS.at(-1).name} automation`)).not.toBeInTheDocument()
})

test('Firmware lists global automations in one order: Auto Accelerate → Scale Up → Restage → Overclock → Purge', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 1000, count: 1, highestMilestone: 1 },
    autoGlobalTickspeed: true,
    autoScaleUp: true,
    autoOverclock: true,
    autoPurge: 1,
    autoXpTickspeed: true,
  })
  render(<App />)
  const order = ['auto accelerate', 'auto scale up', 'auto restage', 'auto overclock', 'auto purge']
  await openPerksTab(user, /open automation/i)
  const rows = within(screen.getByLabelText('global automation category')).getAllByLabelText(/ row$/)
  expect(rows.map(row => row.getAttribute('aria-label'))).toEqual(order.map(name => `${name} row`))
  // Visible labels drop the redundant "Auto" (the category heading says it); accessible names keep it.
  expect(rows.map(row => row.textContent)).toEqual(['Accelerate', 'Scale Up', 'Restage', 'Overclock', 'Purge'].map(n => expect.stringContaining(n)))
  rows.forEach(row => expect(row).not.toHaveTextContent(/auto/i))
  expect(screen.getByRole('button', { name: /^Auto Accelerate automation$/i })).toBeInTheDocument()
})

test('Auto Purge offers no speed upgrade or interval until it is bought', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 1000, count: 1, highestMilestone: 1 },
    autoGlobalTickspeed: true,
    autoScaleUp: true,
    autoXpTickspeed: true,
    autoOverclock: true,
  })
  render(<App />)
  await openPerksTab(user, /open upgrade controls/i)

  expect(screen.queryByRole('button', { name: /upgrade auto purge speed/i })).not.toBeInTheDocument()
  expect(screen.getByLabelText(/^auto purge row$/i)).not.toHaveTextContent(/1024s/)
})

test('Auto-Prestige is active from Purge 128 and its row carries the interval and the speed upgrade', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    ...allTiersSmartSeed(),
    challenges: { completed: { F25: true } },
    autoOverclock: true,
    autoPurge: 1,
    purge: { xp: 0, points: 64, count: 128, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open upgrade controls/i)

  expect(screen.getByLabelText(/^auto purge row$/i)).toHaveTextContent('1024s')
  expect(screen.getByRole('button', { name: /upgrade auto purge speed to level 1 for 64 purge points/i })).toBeInTheDocument()
})

test('no pause toggle appears for Auto-Prestige before it has ever been activated', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    ...allTiersSmartSeed(),
    purge: { xp: 0, points: 1000, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  expect(screen.queryByRole('button', { name: /^auto purge automation$/i })).not.toBeInTheDocument()
})

test('the Auto-Prestige speed upgrade starts at 64 PP, and stays disabled without enough points', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    ...allTiersSmartSeed(),
    challenges: { completed: { F25: true } },
    autoPurge: 1,
    purge: { xp: 0, points: 63, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open upgrade controls/i)

  expect(screen.getByLabelText(/^auto purge row$/i)).toHaveTextContent('1024s')
  expect(screen.getByRole('button', { name: /upgrade auto purge speed to level 1 for 64 purge points/i })).toBeDisabled()
})

test('purge points and the production speed bonus are shown once the first Purge is done', () => {
  seedMainGameState({
    resources: { base: 10 },
    prestigeSpeedBonusUnlocked: true,
    purge: { xp: 0, points: 50, count: 100, highestMilestone: 1 },
  })
  render(<App />)

  expect(screen.getByLabelText(/^purge points display$/i)).toHaveTextContent('50 PP')
  expect(screen.getByLabelText(/^purge points display$/i)).toHaveTextContent('11x production speed')
})

test('Firmware introduces Purge Points, then the first 1 PP can buy the permanent Speed bonus', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: 10 },
    saveSchemaVersion: 3,
    achievements: { earned: { kibiNotKilo: true, justGoogolIt: true, startAllOver: true, scriptKiddie: true } },
    guides: { catalog: 1, seen: { factory: '0.41.0', scaleUp: '0.41.0', sleep: '0.37.0', tierAutobuyers: '0.45.0' } },
    purge: { xp: 0, points: 1, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await user.click(screen.getByRole('button', { name: /open upgrades/i }))
  const guide = await screen.findByRole('dialog', { name: /firmware & purge points/i })
  expect(guide).toHaveTextContent('Speed bonus costs 1 PP')
  await user.click(within(guide).getByRole('button', { name: /got it/i }))
  await user.click(screen.getByRole('tab', { name: /open prestige/i }))

  expect(screen.getByLabelText(/^speed bonus value$/i)).toHaveTextContent('Production ×1 → ×1.1')
  await user.click(screen.getByRole('button', { name: /unlock speed bonus for 1 purge points/i }))

  expect(screen.getByLabelText(/^purge points display$/i)).toHaveTextContent('0 PP')
  expect(screen.getByLabelText(/^speed bonus value$/i)).toHaveTextContent(/^Production ×1\.1$/)
}, 15000)

test('Firmware → Prestige upgrade names expand their description; values show now → after', async () => {
  const user = userEvent.setup()
  seedMainGameState({ resources: { base: 10 }, purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 }, buyMaxUnlocked: false })
  render(<App />)
  await openPerksTab(user, /open prestige/i)

  expect(screen.getByLabelText(/^sleep mode value$/i)).toHaveTextContent('Time away: up to 4h → 8h')
  expect(screen.getByLabelText(/^cache warm value$/i)).toHaveTextContent('Start runs with KB level 1 done')
  expect(screen.getByLabelText(/^buy max value$/i)).toHaveTextContent('Locked: earn the Click fast, buy max achievement')
  expect(screen.queryByLabelText(/^sleep mode description$/i)).not.toBeInTheDocument()
  const toggle = screen.getByRole('button', { name: /^sleep mode details$/i })
  await user.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByLabelText(/^sleep mode description$/i)).toHaveTextContent(/\+4h away.*24h.*50% speed after 10 min/)
  await user.click(toggle)
  expect(screen.queryByLabelText(/^sleep mode description$/i)).not.toBeInTheDocument()
})

test.each([
  ['Autobuyer Jump Start', /unlock autobuyer jump start for 20 purge points/i, 20, /autobuyer jump start unlocked/i],
  ['Cache Warm', /unlock cache warm for 20 purge points/i, 20, /cache warm unlocked/i],
])('%s is bought with PP on Firmware → Prestige', async (_name, button, cost, ownedLabel) => {
  const user = userEvent.setup()
  seedMainGameState({ resources: { base: 10 }, purge: { xp: 0, points: cost, count: 1, highestMilestone: 1 }, buyMaxUnlocked: false })
  render(<App />)
  await openPerksTab(user, /open prestige/i)
  await user.click(screen.getByRole('button', { name: button }))
  expect(screen.getByLabelText(/^purge points display$/i)).toHaveTextContent('0 PP')
  expect(screen.queryByRole('button', { name: button })).not.toBeInTheDocument()
  expect(screen.getAllByLabelText(ownedLabel).length).toBeGreaterThan(0)
})

// Fast clicks on a controlled clock (50 ms apart) so these tests never depend on how fast the machine renders.
let fakeNow = 1_000_000
const clickAt = element => {
  fakeNow += 50
  const spy = vi.spyOn(Date, 'now').mockReturnValue(fakeNow)
  try {
    fireEvent.click(element)
  } finally {
    spy.mockRestore()
  }
}

test('clicking the same button 10 times in a second (any screen) unlocks Buy max; a different button in between does not', () => {
  seedMainGameState({ resources: { base: 10 }, purge: { xp: 0, points: 0, count: 0, highestMilestone: 0 } })
  render(<App />)
  const factory = screen.getByRole('button', { name: /^open byte factory$/i })
  const foundry = screen.getByRole('button', { name: /^open byte foundry$/i })
  for (let i = 0; i < 5; i += 1) clickAt(factory)
  clickAt(foundry)
  for (let i = 0; i < 5; i += 1) clickAt(factory)
  expect(screen.queryByRole('button', { name: /^open upgrades$/i })).not.toBeInTheDocument()
  for (let i = 0; i < 10; i += 1) clickAt(factory)
  expect(screen.getByRole('button', { name: /^open upgrades$/i })).toBeInTheDocument()
})

test('clicking one real Factory Buy button 10 times in a second unlocks Buy max (its label changes between clicks)', () => {
  seedMainGameState({ resources: { base: 1e12 }, purge: { xp: 0, points: 0, count: 0, highestMilestone: 0 } })
  render(<App />)
  for (let i = 0; i < 10; i += 1) clickAt(screen.getAllByRole('button', { name: /^Buy.*completed level/i })[0])
  expect(screen.getByRole('button', { name: /^open upgrades$/i })).toBeInTheDocument()
})

test('a held key (auto-repeating clicks) does not count as fast clicking', () => {
  seedMainGameState({ resources: { base: 10 }, purge: { xp: 0, points: 0, count: 0, highestMilestone: 0 } })
  render(<App />)
  const factory = screen.getByRole('button', { name: /^open byte factory$/i })
  for (let i = 0; i < 12; i += 1) {
    fireEvent.keyDown(factory, { key: 'Enter', repeat: true })
    clickAt(factory)
  }
  expect(screen.queryByRole('button', { name: /^open upgrades$/i })).not.toBeInTheDocument()
})

test('Firmware appears with an unlocked Buy max before any Purge, showing only what is unlocked', async () => {
  const user = userEvent.setup()
  seedMainGameState({ resources: { base: 10 }, purge: { xp: 0, points: 0, count: 0, highestMilestone: 0 }, achievements: { earned: { buyMaxRush: true }, counters: { pings: 0 } } })
  render(<App />)
  await user.click(screen.getByRole('button', { name: /^open upgrades$/i }))
  expect(screen.queryByRole('tab', { name: /open automation/i })).not.toBeInTheDocument()
  expect(screen.getByRole('tab', { name: /open prestige/i })).toHaveAttribute('aria-selected', 'true')
  expect(screen.getByLabelText('buy max toggle')).toBeInTheDocument()
  expect(screen.queryByLabelText('purge points category')).not.toBeInTheDocument()
  expect(screen.queryByLabelText(/^purge points display$/i)).not.toBeInTheDocument()
  // Challenges and Arena keep their own reveal (first Purge).
  expect(screen.queryByRole('button', { name: /^open challenges$/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^open arena$/i })).not.toBeInTheDocument()
})

test('Firmware stays hidden before any Purge without Buy max', () => {
  seedMainGameState({ resources: { base: 10 }, purge: { xp: 0, points: 0, count: 0, highestMilestone: 0 } })
  render(<App />)
  expect(screen.queryByRole('button', { name: /^open upgrades$/i })).not.toBeInTheDocument()
})

test('Sleep mode levels are bought with PP until the 24h maximum', async () => {
  const user = userEvent.setup()
  seedMainGameState({ resources: { base: 10 }, purge: { xp: 0, points: 40000, count: 1, highestMilestone: 1 }, sleepModeCapLevel: 4 })
  render(<App />)
  await openPerksTab(user, /open prestige/i)
  expect(screen.getByLabelText(/^sleep mode value$/i)).toHaveTextContent('Time away: up to 20h → 24h')
  await user.click(screen.getByRole('button', { name: /buy sleep mode level 5 for 4e4 purge points/i }))
  expect(screen.getByLabelText(/^sleep mode value$/i)).toHaveTextContent(/^Time away: up to 24h$/)
  expect(screen.getByLabelText(/^sleep mode unlocked$/i)).toBeInTheDocument()
})

test('the playtime bonus is unlocked for 100 PP on Firmware → Prestige', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 150, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open prestige/i)

  await user.click(screen.getByRole('button', { name: /unlock playtime bonus for 100 purge points/i }))

  expect(screen.getByLabelText('Playtime bonus unlocked')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /unlock playtime bonus/i })).not.toBeInTheDocument()
})

test('locked global automations report Purge progress toward their milestone', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 10, count: 10, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open upgrade controls/i)

  const progress = screen.getByRole('progressbar', { name: /auto scale up unlock milestone progress/i })
  expect(progress).toHaveAttribute('aria-valuenow', '10')
  expect(progress).toHaveAttribute('aria-valuemax', '16')
})

test('a locked badge appears on Firmware → Upgrades for a tier whose autobuyer milestone has not been reached yet', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    // tier01's autobuyer unlocks at Purge 1; tier02's milestone (Purge 2) isn't met yet at count 1.
    owned: { tier01: 16 }, // fully purchases two levels, unlocking Megabytes
    everUnlockedTierIds: { tier01: true, tier02: true },
    purge: { xp: 0, points: 100, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open upgrade controls/i)

  expect(screen.getByLabelText(/^megabytes's autobuyer unlocks at purge 2$/i)).toBeInTheDocument()
})

test('a tier\'s autobuyer auto-unlocks (no PP spent) once its prestige milestone is reached', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    owned: { tier01: 16 },
    everUnlockedTierIds: { tier01: true, tier02: true },
    purge: { xp: 0, points: 2000, count: 2, highestMilestone: 1 }, // meets megabytes' milestone (2)
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  expect(screen.queryByLabelText(/^megabytes's autobuyer unlocks at purge/i)).not.toBeInTheDocument()
  expect(screen.getByLabelText("Megabytes's autobuyer active")).toBeInTheDocument()
  // Confirms no PP was spent to reach this state — the milestone unlock is free.
  expect(screen.getByLabelText(/^purge points display$/i)).toHaveTextContent(/2,?000 PP/)
})

test('no PP tabs or PP-based controls appear before the player has ever purged, even with an active autobuyer and unspent PP — Milestones stays available in Progress', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: 10 },
    autobuyers: { tier01: 1 },
    purge: { xp: 0, points: 5, count: 0, highestMilestone: 1 },
  })
  render(<App />)

  expect(screen.queryByLabelText(/^purge points display$/i)).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^open upgrades$/i })).not.toBeInTheDocument()
  // Chapters (Milestones) stays reachable pre-prestige via AppNav → Progress.
  await user.click(screen.getByRole('button', { name: /open progress/i }))
  await user.click(await screen.findByRole('tab', { name: 'open milestones' }))
  expect(await screen.findByLabelText(/^milestones page$/i)).toBeInTheDocument()
})

test('a tier\'s tickspeed autobuyer shows a locked badge until its own (later) prestige milestone is reached, independent of the unit-buying autobuyer', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    autobuyers: { tier01: 1 }, // the unit-buying autobuyer is already unlocked
    purge: { xp: 0, points: 1000, count: 10, highestMilestone: 1 }, // one short of Kilobytes's tickspeed milestone (11)
  })
  render(<App />)
  await openPerksTab(user, /open upgrade controls/i)

  expect(screen.getByLabelText(/^kilobytes's tickspeed autobuyer unlocks at purge 11$/i)).toBeInTheDocument()
})

test('a tier\'s tickspeed autobuyer auto-unlocks (no PP spent) once its own prestige milestone is reached', async () => {
  seedMainGameState({
    resources: { base: 10 },
    autobuyers: { tier01: 1 },
    purge: { xp: 0, points: 10, count: 11, highestMilestone: 1 }, // meets Kilobytes's tickspeed milestone (11)
  })
  render(<App />)
  await openPerksTab(userEvent.setup(), /open automation/i)

  expect(screen.queryByLabelText(/^kilobytes's tickspeed autobuyer unlocks at purge/i)).not.toBeInTheDocument()
  expect(screen.getByLabelText("Kilobytes's tickspeed autobuyer active")).toBeInTheDocument()
  expect(screen.getByLabelText(/^purge points display$/i)).toHaveTextContent('10 PP')
})

test('a tier\'s automation rows stay listed once unlocked', async () => {
  seedMainGameState({
    resources: { base: 10 },
    autobuyers: { tier01: 1 },
    tierTickspeedAutobuyer: { tier01: true },
    purge: { xp: 0, points: 0, count: 11, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(userEvent.setup(), /open automation/i)

  expect(within(screen.getByLabelText(/^kilobytes autobuyer$/i)).getByLabelText("Kilobytes's autobuyer active")).toBeInTheDocument()
  expect(within(screen.getByLabelText(/^kilobytes tickspeed autobuyer$/i)).getByLabelText("Kilobytes's tickspeed autobuyer active")).toBeInTheDocument()
})
test('a tier\'s automation row shows its unlocked autobuyer (no Smart) before that tier itself is reachable', async () => {
  seedMainGameState({
    resources: { base: 10 },
    // tier02 isn't unlocked yet: tier01 is owned below the 8-unit unlock threshold.
    owned: { tier01: 3 },
    // A high enough prestige count to have already met tier02's milestones — its row still shows
    // them, but Smart needs the tier itself reachable this run.
    purge: { xp: 0, points: 100, count: 30, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(userEvent.setup(), /open automation/i)

  // At 30 Purges every automation is owned, so the player's actual controls are compact tiles.
  const grid = screen.getByRole('group', { name: 'tier autobuyer tiles' })
  const tile = within(grid).getByLabelText('Megabytes automation')
  expect(within(tile).getByRole('button', { name: "Megabytes's autobuyer" })).toHaveAttribute('aria-pressed', 'true')
  expect(within(tile).getByLabelText("Megabytes's autobuyer active")).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Automation upgrades' })).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('tab', { name: 'open upgrade controls' }))
  const row = screen.getByLabelText(/^megabytes autobuyer$/i)
  expect(row).toBeVisible()
  expect(within(row).queryByRole('button', { name: /make megabytes's autobuyer smart/i })).not.toBeInTheDocument()
})

test('a tier autobuyer\'s speed upgrade continues past the 10 ms floor, showing N/buy and the doubling button', async () => {
  const user = userEvent.setup()
  const maxLevel = getAutobuyerIntervalMaxLevel('tier01')
  seedMainGameState({
    resources: { base: 10 },
    autobuyers: { tier01: 1 },
    autobuyerIntervalLevels: { tier01: maxLevel },
    purge: { xp: 0, points: 1e30, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open upgrade controls/i)

  const row = screen.getByLabelText(/^kilobytes autobuyer$/i)
  expect(row).toHaveTextContent('10ms')
  const button = within(row).getByRole('button', { name: new RegExp(`upgrade kilobytes's autobuyer to level ${maxLevel + 1} for .* purge points — doubles levels bought per attempt to up to 2`, 'i') })
  // Narrow cell: the button shows only the cost; the doubling lives in its accessible name.
  expect(button).toHaveTextContent(/ PP$/)
  expect(button).not.toHaveTextContent(/\/buy/)
  await user.click(button)

  const after = screen.getByLabelText(/^kilobytes autobuyer$/i)
  // Show the actual interval beside its upgraded bulk.
  expect(after).toHaveTextContent('×2')
  expect(after).toHaveTextContent('10ms')
  expect(within(after).getByRole('button', { name: new RegExp(`upgrade kilobytes's autobuyer to level ${maxLevel + 2} for .* up to 4`, 'i') })).toHaveTextContent(/ PP$/)
})

// Capped automations show the current interval and Switch without an upgrade button.
test.each([
  {
    name: 'a global automation (Auto Accelerate)',
    seed: () => ({ autoGlobalTickspeed: true, automationIntervalLevels: { speedUp: getAutomationIntervalMaxLevel('speedUp') } }),
    cell: /^auto accelerate row$/i,
    toggle: /^Auto Accelerate automation$/i,
  },
  {
    name: 'a tier autobuyer',
    seed: () => ({ autobuyers: { tier01: 1 }, autobuyerIntervalLevels: { tier01: getAutobuyerSpeedUpgradeMaxLevel('tier01') } }),
    cell: /^kilobytes autobuyer$/i,
    toggle: /^Kilobytes's autobuyer$/i,
  },
  {
    name: 'a tier tickspeed autobuyer',
    seed: () => ({ tierTickspeedAutobuyer: { tier01: true }, tierTickspeedIntervalLevels: { tier01: getTierTickspeedIntervalMaxLevel() } }),
    cell: /^kilobytes tickspeed autobuyer$/i,
    toggle: /^Kilobytes's tickspeed autobuyer$/i,
  },
])('$name at its cap shows only its label and Switch', async ({ seed, cell, toggle }) => {
  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 1e30, count: 1, highestMilestone: 1 },
    ...seed(),
  })
  render(<App />)
  await openPerksTab(userEvent.setup(), /open automation/i)

  const capped = screen.getByLabelText(cell)
  expect(within(capped).getByRole('button', { name: toggle })).toBeInTheDocument()
  expect(within(capped).getAllByRole('button')).toHaveLength(1)
  expect(capped).toHaveTextContent(/\d+m?s\b/)
  expect(capped).toHaveAttribute('title', expect.stringMatching(/every .* \(max\)$/))
})

test('the Firmware Prestige tab NavDot lights up when a leveled Double PP purchase is affordable', async () => {
  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 100, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await userEvent.setup().click(screen.getByRole('button', { name: /^open upgrades$/i }))

  expect(screen.getByLabelText(/^prestige perk available$/i)).toBeInTheDocument()
})

test('the Firmware tab NavDots stay dark when only a locked (milestone-gated) tier autobuyer/tier tickspeed autobuyer is pending, since neither costs PP', async () => {
  seedMainGameState({
    resources: { base: 10 },
    // tier01's autobuyer is already unlocked (milestone 1, met by count 1) but there's no PP to
    // spend on anything — not Smart, not any of the global automations — so nothing here is
    // "affordable" despite later tiers' autobuyer/tickspeed-autobuyer rows still showing locked.
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)

  const perksButton = screen.getByRole('button', { name: /^open upgrades$/i })
  expect(within(perksButton).queryByLabelText(/action available$/i)).not.toBeInTheDocument()
  await userEvent.setup().click(perksButton)
  expect(screen.queryByLabelText(/perk available$/i)).not.toBeInTheDocument()
})

test('the Firmware tab NavDots go dark once a tier is fully done and nothing else is affordable', async () => {
  seedMainGameState({
    resources: { base: 10 },
    autobuyers: { tier01: 1 },
    smartAutobuyer: { tier01: true },
    tierTickspeedAutobuyer: { tier01: true },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)

  const perksButton = screen.getByRole('button', { name: /^open upgrades$/i })
  expect(within(perksButton).queryByLabelText(/action available$/i)).not.toBeInTheDocument()
  await userEvent.setup().click(perksButton)
  expect(screen.queryByLabelText(/perk available$/i)).not.toBeInTheDocument()
})

test('Milestones is reachable via Progress both before and after the first prestige (unlike Firmware)', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 0, count: 0, highestMilestone: 1 },
  })
  render(<App />)

  expect(screen.queryByRole('tab', { name: /open automation/i })).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: /open progress/i }))
  await user.click(await screen.findByRole('tab', { name: 'open milestones' }))
  expect(screen.getByLabelText(/^milestones page$/i)).toBeInTheDocument()
})

test('Firmware separates every tier\'s autobuyer/tier-tickspeed-autobuyer unlock milestone once, reflecting what\'s already unlocked', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    purge: { xp: 0, points: 0, count: 3, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  // Purge count 3 meets Kilobytes/Megabytes/Gigabytes' autobuyer-unlock milestones (1/2/3) but not
  // Terabytes' (4) — each already-met tier shows as unlocked, the next one as still locked.
  expect(screen.getByLabelText(/^kilobytes's autobuyer active$/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/^megabytes's autobuyer active$/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/^gigabytes's autobuyer active$/i)).toBeInTheDocument()
  await user.click(screen.getByRole('tab', { name: 'open upgrade controls' }))
  expect(screen.getByLabelText(/^terabytes's autobuyer unlocks at purge 4$/i)).toBeInTheDocument()

  // None of the tier tickspeed autobuyer milestones (11+) are reached yet.
  expect(screen.getByLabelText(/^kilobytes's tickspeed autobuyer unlocks at purge 11$/i)).toBeInTheDocument()
  const tickspeedProgress = screen.getByRole('progressbar', { name: /^kilobytes tickspeed autobuyer milestone progress$/i })
  expect(tickspeedProgress).toHaveAttribute('aria-valuenow', '3')
  expect(tickspeedProgress).toHaveAttribute('aria-valuemax', '11')

  // Milestones no longer repeats these — it keeps only Chapters / Reboot.
  await user.click(screen.getByRole('button', { name: /open progress/i }))
  await user.click(await screen.findByRole('tab', { name: 'open milestones' }))
  expect(screen.queryByLabelText(/autobuyer unlock milestones category$/i)).not.toBeInTheDocument()
  expect(screen.queryByLabelText(/^tier tickspeed autobuyer milestones category$/i)).not.toBeInTheDocument()
})

test('an autobuyer active/paused badge appears on Firmware → Automation once its autobuyer is unlocked, toggled by its own pause button', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    autobuyers: { tier01: 1 },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  expect(screen.getByLabelText("Kilobytes's autobuyer active")).toBeInTheDocument()
  const pauseButton = screen.getByRole('button', { name: /^Kilobytes's autobuyer$/i })
  expect(pauseButton).toHaveAttribute('aria-pressed', 'true')

  await user.click(pauseButton)
  expect(screen.getByLabelText("Kilobytes's autobuyer paused")).toBeInTheDocument()
  const resumeButton = screen.getByRole('button', { name: /^Kilobytes's autobuyer$/i })
  expect(resumeButton).toHaveAttribute('aria-pressed', 'false')

  await user.click(resumeButton)
  expect(screen.getByLabelText("Kilobytes's autobuyer active")).toBeInTheDocument()
})

test('no autobuyer pause button appears on Firmware → Automation before its autobuyer is unlocked', async () => {
  const user = userEvent.setup()

  // Megabytes' autobuyer unlocks at Purge 2 (getAutobuyerUnlockMilestone) — Purge 1 is enough to
  // have unlocked Kilobytes (milestone 1) but not Megabytes.
  seedMainGameState({
    resources: { base: 10 },
    owned: { tier02: 1 },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  expect(screen.queryByLabelText("Megabytes's autobuyer unlocks at Purge 2")).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^Megabytes's autobuyer$/i })).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: /^Kilobytes's autobuyer$/i })).toBeInTheDocument()
})

test('pausing a tier\'s autobuyer via its Firmware toggle stops it from buying automatically; resuming resumes it', async () => {
  vi.useFakeTimers()

  seedMainGameState({
    resources: { base: 10000 },
    autobuyers: { tier01: 1 },
    autobuyersEnabled: { tier01: false },
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  const { unmount } = render(<App />)
  await openPerksTabSync(/open automation/i)

  // The autobuyer attempt budget accumulates at a flat rate of 1 per real second, so a single
  // 100ms tick isn't enough to trigger a purchase attempt either way — advance a full second
  // (10 ticks) so a paused autobuyer's lack of purchases is a meaningful assertion, not just "not
  // enough time has passed yet".
  act(() => { vi.advanceTimersByTime(1000) })
  openFactorySync()
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 0\b/i)

  await openPerksTabSync(/open automation/i)
  fireEvent.click(screen.getByRole('button', { name: /^Kilobytes's autobuyer$/i }))
  act(() => { vi.advanceTimersByTime(1000) })

  openFactorySync()
  expect(screen.getByLabelText(/^kilobytes layer$/i)).not.toHaveTextContent(/owned: 0\b/i)

  unmount()
  vi.useRealTimers()
})

test('pausing a tier\'s tickspeed autobuyer via its Firmware toggle stops it from upgrading automatically; resuming resumes it', async () => {
  vi.useFakeTimers()

  // tier09 (Ronnabytes, tierIndex 8) has a much cheaper tickspeed multiplier base cost (100) than
  // an earlier tier, keeping the seeded resource amount small; owned > 0 already satisfies
  // isTierUnlocked for this tier directly, with no dependency on any other tier's state.
  seedMainGameState({
    resources: { base: 10, tier09: 101 },
    owned: { tier09: 101 },
    tierTickspeedAutobuyer: { tier09: true },
    tierTickspeedAutobuyerEnabled: { tier09: false },
    tierTickspeedAttemptBudgets: { tier09: 1 }, // interval timer already elapsed
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  const { unmount } = render(<App />)
  await openPerksTabSync(/open automation/i)

  act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })
  expect(screen.getByRole('button', { name: /^Ronnabytes's tickspeed autobuyer$/i })).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: /^Ronnabytes's tickspeed autobuyer$/i }))
  act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })

  expect(screen.getByRole('button', { name: /^Ronnabytes's tickspeed autobuyer$/i })).toBeInTheDocument()
  openFactorySync()
  expect(screen.getByTitle(/tickspeed multiplier level 2 \(\+10% faster ticks\)/i)).toBeInTheDocument()

  unmount()
  vi.useRealTimers()
})

test('once every tier autobuyer is unlocked and tickspeed-automated, Automation compacts and Upgrades retains all tier details', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    ...allTiersSmartSeed(),
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open automation/i)

  const grid = screen.getByRole('group', { name: 'tier autobuyer tiles' })
  expect(within(grid).getAllByRole('button')).toHaveLength(TIER_DEFINITIONS.length * 2)
  for (const tier of TIER_DEFINITIONS) {
    expect(within(grid).getByRole('button', { name: `${tier.name}'s autobuyer` })).toBeVisible()
    expect(within(grid).getByRole('button', { name: `${tier.name}'s tickspeed autobuyer` })).toBeVisible()
  }
  expect(screen.queryByRole('button', { name: 'Automation upgrades' })).not.toBeInTheDocument()
  await user.click(screen.getByRole('tab', { name: 'open upgrade controls' }))
  for (const tier of TIER_DEFINITIONS) {
    expect(screen.getByLabelText(`${tier.name} autobuyer`)).toBeVisible()
    expect(screen.getByLabelText(`${tier.name} tickspeed autobuyer`)).toBeVisible()
  }
})
test('a tier whose autobuyer is unlocked but not yet tickspeed-automated still offers its tickspeed-autobuyer milestone', async () => {
  seedMainGameState({
    resources: { base: 10 },
    owned: Object.fromEntries(ALL_TIER_IDS.slice(0, 9).map(id => [id, 10])),
    autobuyers: Object.fromEntries(ALL_TIER_IDS.map(id => [id, 1])),
      // tierTickspeedAutobuyer deliberately left unbought for every tier.
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(userEvent.setup(), /open upgrade controls/i)

  expect(screen.getByLabelText(/^kilobytes's tickspeed autobuyer unlocks at purge 11$/i)).toBeInTheDocument()
})

test('clicking the money balance expands a breakdown of every global production multiplier currently in effect, and collapses again on a second click', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    owned: { tier02: 1, tier10: 10 },
    scaleUpCount: 2,
    globalTickspeedMultiplier: 1,
    prestigeSpeedBonusUnlocked: true,
    purge: { xp: 0, points: 50, count: 100, highestMilestone: 1 },
  })
  render(<App />)

  const moneyDisplay = screen.getByRole('button', { name: /^money display:/i })
  expect(moneyDisplay).toHaveAttribute('aria-expanded', 'false')
  expect(screen.queryByLabelText(/^global production multipliers$/i)).not.toBeInTheDocument()

  await user.click(moneyDisplay)

  expect(moneyDisplay).toHaveAttribute('aria-expanded', 'true')
  const breakdown = screen.getByLabelText(/^global production multipliers$/i)
  expect(breakdown).toHaveTextContent(/prestige speed bonus: 11x production speed from 100 purges/i)
  expect(breakdown).toHaveTextContent(/scale up: 2 activations; multiplier varies by tier/i)
  expect(breakdown).toHaveTextContent(/accelerate: \+[\d.]+% faster ticks on every tier(?! \(lv)/i)

  await user.click(moneyDisplay)

  expect(moneyDisplay).toHaveAttribute('aria-expanded', 'false')
  expect(screen.queryByLabelText(/^global production multipliers$/i)).not.toBeInTheDocument()
})

test('the money balance breakdown reports a not-yet-activated status for each global multiplier before it becomes active', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    owned: { tier02: 1, tier10: 10 },
    purchaseLevels: { tier01: 2 }, // Accelerate revealed (tier01 level 1 purchased) but not yet active
    purge: { xp: 0, points: 0, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await user.click(screen.getByRole('button', { name: /^money display:/i }))

  const breakdown = screen.getByLabelText(/^global production multipliers$/i)
  expect(breakdown).toHaveTextContent(/prestige speed bonus: not yet unlocked \(1 PP on firmware → prestige\)/i)
  expect(breakdown).toHaveTextContent(/scale up: not yet activated \(reach 3 completed levels on kilobytes\)/i)
  expect(breakdown).toHaveTextContent(/accelerate: not yet active/i)
})

test('the money balance breakdown omits the Prestige speed bonus line before the first prestige, but still shows Scale Up/Global Tickspeed status once those are revealed', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    owned: { tier02: 1, tier10: 10 },
    purchaseLevels: { tier01: 3 },
    guides: { catalog: 2, seen: { factory: '0.41.0', accelerate: '0.43.0', scaleUp: '0.41.0' }, accelerateRevealed: true },
  })
  render(<App />)
  await user.click(screen.getByRole('button', { name: /^money display:/i }))

  const breakdown = screen.getByLabelText(/^global production multipliers$/i)
  expect(breakdown).not.toHaveTextContent(/prestige speed bonus/i)
  expect(breakdown).toHaveTextContent(/scale up: not yet activated/i)
  expect(breakdown).toHaveTextContent(/accelerate: not yet active/i)
})

test('the money balance breakdown\'s Overclock line reports the boosted per-level Accelerate rate once active, not a standalone bonus percentage', async () => {
  const user = userEvent.setup()

  seedMainGameState({
    resources: { base: 10 },
    owned: { tier02: 1, tier10: 10 },
    overclockLastClaimCompletedLevels: 2,
  })

  render(<App />)
  await user.click(screen.getByRole('button', { name: /^money display:/i }))

  const breakdown = screen.getByLabelText(/^global production multipliers$/i)
  expect(breakdown).toHaveTextContent(
    /overclock: the per-level speed bonus is now 1\.21% \(was 1%\)/i
  )
})

// --- ByteFoundryPage (the pre-game intro) ---
// A completely empty localStorage (cleared in beforeEach) loads createInitialGameState()'s own
// fresh defaults directly (no migration involved at all — computeInitialGame only calls
// mergeState when loadGameState() finds something saved) — intro.mainGameUnlocked is false
// there, so <App /> lands on ByteFoundryPage. Seeding tens_game_state with an explicit (still-
// gated) `intro` object below reproduces later Byte Foundry states without tapping/combining/
// investing by hand.
const seedIntroState = (introOverrides = {}, otherOverrides = {}) => {
  const intro = {
    bits: 0,
    capacity: INTRO_STARTING_CAPACITY,
    byteCreated: false,
    mainGameUnlocked: false,
    ...introOverrides,
  }
  if (
    intro.computeMergePageUnlocked === undefined &&
    ((intro.computeNodes ?? 0) > 0 ||
      (intro.computeCores ?? 0) >= COMPUTE_CORES_PER_NODE ||
      intro.computeClusters ||
      intro.computeNetworks ||
      intro.computeGrids)
  ) {
    intro.computeMergePageUnlocked = true
  }
  localStorage.setItem('tens_game_state', JSON.stringify({
    intro,
    ...otherOverrides,
  }))
}

test('tapping increments the bit balance and stops once capacity is reached', async () => {
  const user = userEvent.setup()

  localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 1 } }))
  render(<App />)

  expect(screen.getByRole('heading', { level: 1, name: /byte foundry/i })).toBeInTheDocument()
  const tapButton = screen.getByRole('button', { name: /ping to generate a bit/i })
  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  expect(balanceBar).toHaveAttribute('aria-valuenow', '1')
  expect(balanceBar).toHaveAttribute('aria-valuemax', String(INTRO_STARTING_CAPACITY))

  for (let i = 1; i < INTRO_STARTING_CAPACITY; i++) {
    await user.click(tapButton)
  }

  expect(balanceBar).toHaveAttribute('aria-valuenow', String(INTRO_STARTING_CAPACITY))
  expect(tapButton).toBeDisabled()

  // A disabled button swallows the click entirely — the balance stays capped, not overshooting.
  await user.click(tapButton)
  expect(balanceBar).toHaveAttribute('aria-valuenow', String(INTRO_STARTING_CAPACITY))
})

test('after Factory unlock, Data Stream stays automatic and its readout is not a Ping target', () => {
  vi.useFakeTimers()
  seedMainGameState({ intro: { mainGameUnlocked: true, bits: 0, capacity: 1000, byteCreated: true } })
  const { unmount } = render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open byte foundry/i }))
  expect(screen.queryByRole('button', { name: /ping to generate a bit/i })).not.toBeInTheDocument()
  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  expect(balanceBar).toHaveAttribute('aria-valuenow', '0')
  act(() => { vi.advanceTimersByTime(1000) })
  expect(Number(balanceBar.getAttribute('aria-valuenow'))).toBeGreaterThan(0)
  unmount()
  vi.useRealTimers()
})

test('a compiled Foundry at the opening gate has no Ping target', () => {
  seedIntroState({ bits: 0, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true, mainGameUnlocked: false })
  render(<App />)
  expect(screen.queryByRole('button', { name: /ping to generate a bit/i })).not.toBeInTheDocument()
  expect(screen.getByLabelText(/^data stream balance$/i)).toBeInTheDocument()
})

test('combining 8 bits into a Byte resets the balance and starts passive production on the Capacity ladder', async () => {
  const user = userEvent.setup()

  seedIntroState({ bits: INTRO_BYTE_COMBINE_COST })
  render(<App />)

  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  expect(balanceBar).toHaveAttribute('aria-valuenow', String(INTRO_BYTE_COMBINE_COST))
  const combineButton = screen.getByRole('button', { name: /compile 8 bits into a Byte/i })

  await user.click(combineButton)

  // Compile takes both bootstrap controls away.
  expect(screen.queryByRole('button', { name: /compile 8 bits into a Byte/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /ping to generate a bit/i })).not.toBeInTheDocument()
  // Consumes the full cost (8); production now delivers CONTINUOUSLY (1 B/s at the starting
  // capacity), so a real-time test can only assert the balance restarted near 0 rather than
  // exactly 0.
  expect(Number(balanceBar.getAttribute('aria-valuenow'))).toBeLessThan(INTRO_BYTE_COMBINE_COST)
  expect(balanceBar).toHaveAttribute('aria-valuemax', String(INTRO_BYTE_COMBINE_COST))
  expect(screen.getByText(/1 b\/s$/i)).toBeInTheDocument()
})

test("the Upgrade Data Stream button stays clickable (to arm) while the Buffer isn't full", () => {
  // The single consolidated upgrade costs the CURRENT capacity — below a full Buffer a click arms it
  // (pausing Data Stream outflow) rather than upgrading immediately.
  seedIntroState({ bits: 5, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true })
  render(<App />)

  const upgradeButton = screen.getByRole('button', { name: /upgrade data stream capacity/i })
  expect(upgradeButton).toBeEnabled()
  expect(upgradeButton).toHaveTextContent('Upgrade Capacity')
  expect(upgradeButton).toHaveTextContent('97.65 KiB') // its cost = current capacity
})

test('the first Capacity upgrade is funded passively at its full timed cost', () => {
  vi.useFakeTimers()
  seedIntroState({ bits: 0, byteCreated: true })
  const { unmount } = render(<App />)

  expect(screen.queryByRole('button', { name: /ping to generate a bit/i })).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /upgrade data stream capacity/i }))

  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  act(() => { vi.advanceTimersByTime(9_900) })
  expect(balanceBar).toHaveAttribute('aria-valuemax', '8')
  // Whole bits only below 1 KiB, so allow the last fraction one more second.
  act(() => { vi.advanceTimersByTime(1_100) })
  expect(balanceBar).toHaveAttribute('aria-valuemax', '80')

  unmount()
  vi.useRealTimers()
})

test('Upgrade Data Stream remains visible after Combine and is uncapped by any pool ceiling', () => {
  seedIntroState({ bits: INTRO_CAPACITY_CAP_BITS, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true })
  render(<App />)

  expect(screen.getByRole('button', { name: /upgrade data stream capacity/i })).toBeInTheDocument()
  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  expect(balanceBar).toHaveAttribute('aria-valuemax', String(INTRO_CAPACITY_CAP_BITS))
})

test('the manual transfer-block row is absent on both sides of the Factory gate', () => {
  // Covers every state the removed manual row used to render in (fresh/pre-Combine, past the
  // conversion-unlock threshold, past Storage's own reveal threshold, and post-unlock) — none of
  // them should ever show a "convert" button or the transfer-blocks group any more.
  seedIntroState({ bits: 0, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true })
  const { unmount } = render(<App />)
  expect(screen.queryByRole('group', { name: /byte foundry kilobyte transfer blocks/i })).not.toBeInTheDocument()
  expect(screen.queryByText(/transfer to main game/i)).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^convert /i })).not.toBeInTheDocument()
  unmount()

  seedMainGameState({
    intro: { mainGameUnlocked: true, bits: 0, capacity: INTRO_DISK_UNLOCK_CAPACITY, byteCreated: true },
  })
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open byte foundry/i }))
  expect(screen.queryByRole('group', { name: /byte foundry kilobyte transfer blocks/i })).not.toBeInTheDocument()
})

test('auto-converts a full block after Factory has previously unlocked', () => {
  vi.useFakeTimers()

  // A big jump — passive production or a large offline-progress catch-up — that skips straight
  // past every individual block boundary in one go, rather than the player clicking through them.
  seedIntroState({
    bits: FRESH_CYCLE_BLOCK_BITS - 1,
    capacity: INTRO_CAPACITY_CAP_BITS,
    byteCreated: true,
    mainGameUnlocked: true,
  }, { guides: { catalog: 2, seen: { factory: '0.56.0' } } })
  const { unmount } = render(<App />)

  act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })

  // Existing Factory saves still get all 8 Kilobytes at once as the stream fills,
  // completing tier01's first level without a manual click.
  expect(screen.getByRole('heading', { level: 1, name: /^byte factory$/i })).toBeInTheDocument()
  expect(screen.getByLabelText(/^kilobytes layer$/i)).toHaveTextContent(/owned: 8\b/i)

  // Navigating back to the Byte Foundry: Storage is revealed (this fixture has Buffer at pool end)
  // and the main game is unlocked — Disk redemption is the path from here on.
  fireEvent.click(screen.getByRole('button', { name: /open byte foundry/i }))
  expect(screen.getByRole('button', { name: /build disk/i })).toBeInTheDocument()

  unmount()
  vi.useRealTimers()
})

test('shows the offline-progress notice on the Byte Foundry screen too, not just MainPage', () => {
  // Regression test: applyOfflineProgress already replays tickIntroProduction/tickIntroAutoInvest
  // during offline catch-up (tickGame runs them unconditionally, every tick, regardless of
  // mainGameUnlocked) — the gap was that the notice itself only ever rendered inside MainPage, so a
  // player who lands on (or is still gated to) ByteFoundryPage after being away saw no
  // acknowledgment of it. Capacity stays below INTRO_DISK_UNLOCK_CAPACITY (8,192 bits) so
  // mainGameUnlocked (now latched purely off that threshold — see latchMainGameUnlocked in
  // engine.js) stays false even after the offline catch-up below, and <App /> gates onto
  // ByteFoundryPage — the notice should show there too.
  seedIntroState({ bits: 0, capacity: 4000, byteCreated: true })
  localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))

  render(<App />)

  expect(screen.getByRole('heading', { level: 1, name: /byte foundry/i })).toBeInTheDocument()
  expect(screen.getByLabelText(/^offline progress notice$/i)).toBeInTheDocument()
})

test('the "Data Stream" label is shown on the balance card', () => {
  localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 1 } }))
  render(<App />)
  expect(screen.getByText('Data Stream')).toBeInTheDocument()
})

test('the Data Stream header shows the basis-derived rate — (basis in Bytes)^DATA_STREAM_SPEED_EXPONENT', () => {
  // Scoped to the Data Stream region — pool 1's own Bandwidth can coincidentally render the same
  // "N B/s" text at these rates. Capacity is in BITS: 800,000 bits = 100,000 B -> 100,000^0.5 =
  // 316 B/s. At KB the multiplier remains 1×.
  seedIntroState({ bits: 0, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true })
  const { unmount } = render(<App />)
  expect(within(screen.getByRole('region', { name: 'Data Stream' })).getByText(/316 B\/s$/i)).toBeInTheDocument()
  unmount()

  // Starting capacity (8 bits = 1 B) -> 1^0.5 = 1 B/s.
  seedIntroState({ bits: 0, byteCreated: true })
  render(<App />)
  expect(within(screen.getByRole('region', { name: 'Data Stream' })).getByText(/1 B\/s$/i)).toBeInTheDocument()
})

test('Upgrade Data Stream shows its cost on its own line below the label, with no stray comma', () => {
  // Regression coverage for a past ButtonContent bug: mixing literal text with an embedded
  // {expression} in one children array used to render a stray comma at each JSX child boundary
  // (Array.prototype.toString()'s bare-comma join). The button's label and cost render as two
  // separate lines (see MilestoneButtonContent); the comma check stays as a general safety net.
  seedIntroState({ bits: INTRO_STARTING_CAPACITY, byteCreated: true })
  render(<App />)

  const upgradeButton = screen.getByRole('button', { name: /upgrade data stream capacity/i })
  expect(upgradeButton).toHaveTextContent('Upgrade Capacity')
  expect(upgradeButton).toHaveTextContent('10 B')
  expect(upgradeButton.textContent).not.toContain(',')
})

test('Upgrade Data Stream shows its cost in the nearest fitting binary unit', () => {
  // A 512-bit (64 B) capacity doubles that as its cost — below the 1024-Byte KiB threshold, so
  // it still renders in raw Bytes under Data Stream's binary-unit scale.
  seedIntroState({ capacity: 512, mainGameUnlocked: true, bits: 0, byteCreated: true })
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open byte foundry/i }))

  const upgradeButton = screen.getByRole('button', { name: /upgrade data stream capacity/i })
  expect(upgradeButton).toHaveTextContent('Upgrade Capacity')
  expect(upgradeButton).toHaveTextContent('64 B')
})

test('Upgrade Data Stream previews the Capacity and Speed after upgrading', () => {
  // 16,384 bits (2 KiB) doubles to 4 KiB.
  seedIntroState({ capacity: 16384, mainGameUnlocked: true, bits: 0, byteCreated: true })
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open byte foundry/i }))

  const upgradeButton = screen.getByRole('button', { name: /upgrade data stream capacity/i })
  expect(upgradeButton).toHaveTextContent(`${COST_ICON} 2 KiB · holds ×2`)
  expect(upgradeButton).toHaveAccessibleDescription('Costs 2 KiB; capacity 4 KiB after upgrading')
  // Speed trails Capacity (basis 1 KiB): upgrading it doubles the basis, ×1.41 on its own button.
  cleanup()
  seedIntroState({ capacity: 16384, mainGameUnlocked: true, speedCapacity: 8192, bits: 0, byteCreated: true })
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open byte foundry/i }))
  const speedButton = screen.getByRole('button', { name: /upgrade data stream bitrate/i })
  expect(speedButton).toHaveTextContent(`${COST_ICON} 1 KiB · ×1.41 faster`)
  expect(speedButton).toHaveAccessibleDescription('Costs 1 KiB; bitrate 45.25 B/s after upgrading')
})

test('Reclamation V merges Upgrade Capacity and Upgrade Bitrate into one Upgrade button', () => {
  seedIntroState({
    capacity: 16384, mainGameUnlocked: true, bits: 0, byteCreated: true,
    poolExponentBonuses: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i + 1, 1])),
  })
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open byte foundry/i }))

  expect(screen.queryByRole('button', { name: /upgrade data stream bitrate/i })).not.toBeInTheDocument()
  const upgradeButton = screen.getByRole('button', { name: /upgrade data stream capacity/i })
  expect(upgradeButton).toHaveTextContent('Upgrade')
  expect(upgradeButton).not.toHaveTextContent('Upgrade Capacity')
  expect(upgradeButton).toHaveTextContent(`${COST_ICON} 2 KiB · holds ×2 · 📶 ×1.41`)
  expect(upgradeButton).toHaveAccessibleDescription('Costs 2 KiB; capacity 4 KiB and bitrate 64 B/s after upgrading')
})

test('Upgrade Data Stream at maximum Capacity is disabled and reads "Max capacity" without a preview', () => {
  seedIntroState({ capacity: 1.298074214633707e33, bits: 0, byteCreated: true })
  render(<App />)

  const upgradeButton = screen.getByRole('button', { name: /upgrade data stream capacity/i })
  expect(upgradeButton).toBeDisabled()
  expect(upgradeButton).toHaveTextContent('Max capacity')
  expect(upgradeButton).not.toHaveTextContent('→')
  expect(upgradeButton).not.toHaveTextContent(COST_ICON)
})

test('a rebuild below 1 KiB still pays current Capacity to raise it ten-fold', () => {
  // After the first disk no stored bits pour in: the bar drains at Bitrate.
  vi.useFakeTimers()
  seedIntroState({ bits: 8, byteCreated: true, mainGameUnlocked: true })
  const { unmount } = render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open byte foundry/i }))

  fireEvent.click(screen.getByRole('button', { name: /upgrade data stream capacity/i }))
  act(() => { vi.advanceTimersByTime(2_500) })
  expect(screen.getByRole('progressbar', { name: /data stream bit balance/i })).toHaveAttribute('aria-valuemax', '80')
  expect(screen.getByRole('button', { name: /upgrade data stream capacity/i })).toHaveTextContent('10 B')
  expect(screen.queryByRole('button', { name: /ping to generate a bit/i })).not.toBeInTheDocument()

  unmount()
  vi.useRealTimers()
})

test("Upgrade Data Stream shows fill progress toward a full Buffer, matching the main game's button convention", () => {
  seedIntroState({ bits: 4, byteCreated: true })
  render(<App />)

  // 4 of 8 bits banked — the button's own fill reflects the same bits/capacity progress the tile
  // shows (the cost is the whole capacity, payable only when the Buffer is full; a click before
  // then arms it).
  const upgradeButton = screen.getByRole('button', { name: /upgrade data stream capacity/i })
  expect(upgradeButton).toBeEnabled()
})

test('starting Upgrade Data Stream turns the same button into an inert progress bar; there is no cancel', () => {
  vi.useFakeTimers()
  seedIntroState({ capacity: 1000, bits: 400, byteCreated: true, mainGameUnlocked: true })
  const { unmount } = render(<App />)
  fireEvent.click(screen.getByRole('button', { name: /open byte foundry/i }))

  const upgradeButton = screen.getByRole('button', { name: /upgrade data stream capacity/i })
  expect(upgradeButton).toBeEnabled()
  fireEvent.click(upgradeButton)

  // Both buttons are replaced by an inert status bar; no Cancel control and no tile status line.
  expect(screen.queryByRole('button', { name: /upgrade data stream (capacity|speed)/i })).not.toBeInTheDocument()
  const running = screen.getByRole('region', { name: /^upgrade capacity$/i })
  expect(running).toHaveTextContent(/Upgrading/)
  expect(screen.queryByRole('button', { name: /cancel/i })).not.toBeInTheDocument()
  expect(screen.getByRole('progressbar', { name: /data stream upgrade progress/i })).toHaveAttribute('aria-valuenow', '0')
  expect(JSON.parse(localStorage.getItem('tens_game_state')).intro.capacityUpgradeQueued).toBe(true)

  unmount()
  vi.useRealTimers()
})

test('the Combine button shows fill progress toward INTRO_BYTE_COMBINE_COST', () => {
  // The Combine button only ever renders once bits >= INTRO_BYTE_COMBINE_COST (its own condition
  // for appearing at all) — since capacity starts exactly equal to that cost, it's only ever
  // observable at a full 8/8, not partway; this still confirms the progressbar reports the right
  // raw values rather than e.g. a stale/mismatched max.
  seedIntroState({ bits: INTRO_BYTE_COMBINE_COST })
  render(<App />)

  const combineProgress = screen.getByRole('progressbar', { name: /byte foundry compile progress/i })
  expect(combineProgress).toHaveAttribute('aria-valuenow', String(INTRO_BYTE_COMBINE_COST))
  expect(combineProgress).toHaveAttribute('aria-valuemax', String(INTRO_BYTE_COMBINE_COST))
})

test('reaching the old conversion threshold does not bypass the first disk', () => {
  vi.useFakeTimers()
  seedIntroState({
    bits: FRESH_CYCLE_BLOCK_BITS - 8,
    capacity: FRESH_CYCLE_BLOCK_BITS,
    byteCreated: true,
  }, { guides: { catalog: 2, seen: { storage: '0.45.0' } } })
  const { unmount } = render(<App />)
  act(() => { vi.advanceTimersByTime(TICK_RATE_MS * 10) })
  expect(screen.getByRole('heading', { level: 1, name: /byte foundry/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /^install first disk$/i })).toBeVisible()
  expect(screen.queryByRole('heading', { level: 1, name: /^byte factory$/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('dialog', { name: /foundry feeds the factory/i })).not.toBeInTheDocument()
  unmount()
  vi.useRealTimers()
})

test('Data Stream still renders raw bits (not a fractional Byte) before the Byte generator exists', () => {
  // Before byteCreated, Buffer is always exactly INTRO_STARTING_CAPACITY (8 bits/1 Byte) — with
  // nothing yet to meaningfully denominate in, the balance (bigger, centered) and Capacity (bottom
  // right half) should each read whole bits ("5 bits", "8 bits"), not a fractional Byte ("0.625
  // B", "1 B").
  seedIntroState({ bits: 5, capacity: INTRO_STARTING_CAPACITY, byteCreated: false })
  render(<App />)

  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  const section = balanceBar.closest('section')
  expect(section.querySelector('p')).toHaveTextContent('5 bits')
  expect(section).toHaveTextContent('8 bits')
  expect(section).not.toHaveTextContent(/\d+(?:\.\d+)? B\b/)
})

test('Data Stream renders bits/Buffer scaled into the same appropriate binary unit at real pool capacity', () => {
  // Pool 1's real Capacity end bound (INTRO_CAPACITY_CAP_BITS) is now a clean SI 100 KB
  // (800,000 bits), not a clean binary KiB power — see POOL_CAPACITY_SI_STEP in layers.js. The
  // Data Stream card's own balance/Buffer display stays binary regardless, so this real value
  // renders as a plain (non-round) KiB figure rather than a whole MiB — this test pins that
  // actual rendering rather than a synthetic round number, so a future change to either the SI
  // Capacity bound or the binary display logic can't silently drift the two apart.
  seedIntroState({ bits: INTRO_CAPACITY_CAP_BITS / 2, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true })
  render(<App />)

  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  const section = balanceBar.closest('section')
  expect(section.querySelector('p')).toHaveTextContent('48.82 KiB')
  expect(section).toHaveTextContent('97.65 KiB')
})

test('Data Stream balance floors the binary-unit conversion instead of rounding, so it never reads complete early', () => {
  // A 1-bit deficit (as the original binary-1-MiB-capacity version of this test used) is now
  // below this display's own decimal resolution at the real pool-1 Capacity's new KiB-range
  // magnitude (97.656 KiB, not a round MiB — see the comment on the previous test): both the
  // full capacity and a balance just 1 bit short floor to the identical "97.656 KiB" text at 3
  // decimal places, since the capacity itself is no longer an exact multiple of the KiB divisor
  // the way the old round-MiB cap was. A meaningfully larger (but still small) deficit still
  // demonstrably floors below the full reading, which is what this test actually verifies.
  const bits = INTRO_CAPACITY_CAP_BITS - 8_000
  seedIntroState({ bits, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true })
  render(<App />)

  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  const section = balanceBar.closest('section')
  expect(section).toHaveTextContent('97.65 KiB') // the Capacity footer figure, in full
  expect(balanceBar.closest('[aria-label="data stream bit balance"]') || balanceBar).toHaveAttribute('aria-valuenow', String(bits))
  // Flooring: the balance itself must not also read "97.656 KiB" (which would mean it rounded up
  // to match the full capacity reading).
  expect(section.querySelector('p')).toHaveTextContent('96.67 KiB')
})

test('Data Stream balance self-sizes into its own finer unit rather than falling back to raw bits when it would floor below 1 in the capacity-shared unit', () => {
  // A balance that's a small fraction of a much larger capacity (e.g. right after a Capacity ×2
  // purchase) would floor to "0.234 MiB" — a bare fraction the "never 0.xyz" rule forbids. Instead
  // of dropping all the way to a raw bit count ("246,016 bits" alongside a "1 MiB" capacity), the
  // balance now self-sizes into its own finer named unit (KiB), keeping both figures real named
  // magnitudes.
  const capacity = 1024 * 1024 * BITS_PER_BYTE // 1 MiB
  const bits = 246_016 // 30.031 KiB
  seedIntroState({ bits, capacity, byteCreated: true })
  render(<App />)

  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  const section = balanceBar.closest('section')
  expect(section.querySelector('p')).toHaveTextContent('30.03 KiB')
  expect(section).toHaveTextContent('1 MiB')
})

test('Data Stream balance still falls back to raw bits when genuinely below 1 Byte — no named unit exists that small', () => {
  const capacity = 1024 * 1024 * BITS_PER_BYTE // 1 MiB
  seedIntroState({ bits: 4, capacity, byteCreated: true })
  render(<App />)

  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  const section = balanceBar.closest('section')
  expect(section.querySelector('p')).toHaveTextContent('4 bits')
  expect(section).toHaveTextContent('1 MiB')
})

test('Data Stream balance shows a stable, non-trimmed decimal digit count — a round-fraction reading still shows all 3 places', () => {
  // 46,976,205 bits floors to exactly 5.6 MiB — formatMemoryAmount (used elsewhere on this same
  // page, e.g. Capacity) would trim this to "5.6 MiB" via Intl.NumberFormat's default fraction-digit
  // handling; the balance specifically renders via formatMemoryAmountStable so a fast-changing
  // reading doesn't visibly change width tick to tick purely because a digit lands on zero.
  const capacity = 100 * 1024 * 1024 * BITS_PER_BYTE // 100 MiB
  seedIntroState({ bits: 46_976_205, capacity, byteCreated: true })
  render(<App />)

  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  expect(balanceBar.closest('section').querySelector('p')).toHaveTextContent('5.600 MiB')
})

test('a pool\'s own Memory buffer balance also shows a stable, non-trimmed decimal digit count', () => {
  // 44,800 bits is exactly 5.6 KB — formatDiskSize (used elsewhere on this same tile, e.g.
  // Bandwidth/Capacity) would trim this to "5.6 KB"; the balance specifically renders via
  // formatDiskSizeStable instead.
  seedIntroState({
    bits: 0, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true,
    poolBuffers: { 1: 44_800 },
  })
  render(<App />)

  const pool1 = screen.getByRole('region', { name: 'pool 1' })
  expect(pool1.querySelector('p')).toHaveTextContent('5.600 KB')
})

test('Data Stream balance drops its padded trailing zeros once it has been unchanged for 5 seconds', () => {
  vi.useFakeTimers()
  // Below INTRO_CONVERSION_UNLOCK_CAPACITY (8000 bits) so tickIntroAutoInvest can never afford even
  // one tier01 unit from intro.bits — the balance genuinely sits still at capacity instead of being
  // drained back down the instant it tops up, which a bigger, conversion-eligible capacity would be.
  // 4000 bits is exactly 500 B (below MEMORY_BINARY_UNIT_STEP's own 1 KiB rung), a round balance so
  // the stable/trimmed forms visibly differ ("500.00 B" vs "500 B").
  const capacity = 4000
  seedIntroState({ bits: capacity, capacity, byteCreated: true })
  const { unmount } = render(<App />)

  const balanceBar = screen.getByRole('progressbar', { name: /data stream bit balance/i })
  const balanceText = () => balanceBar.closest('section').querySelector('p')
  // Immediately full, but not YET trimmed — the delay hasn't elapsed.
  expect(balanceText()).toHaveTextContent('500.0 B')

  act(() => { vi.advanceTimersByTime(4900) })
  expect(balanceText()).toHaveTextContent('500.0 B')
  act(() => { vi.advanceTimersByTime(200) })
  expect(balanceText()).toHaveTextContent('500 B')
  fireEvent.pointerDown(document.body)
  expect(balanceText()).toHaveTextContent('500.0 B')

  unmount()
  vi.useRealTimers()
})

test('a pool\'s own Memory buffer balance also drops its padded trailing zeros once it has been unchanged for 5 seconds', () => {
  // Advance the display timeout independently of the game tick so the partial balance stays steady.
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  seedIntroState({
    capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true,
    poolBuffers: { 1: 8_000 },
  })
  const { unmount } = render(<App />)

  const pool1 = screen.getByRole('region', { name: 'pool 1' })
  const balanceText = () => pool1.querySelector('p')
  expect(balanceText()).toHaveTextContent('1.000 KB')

  act(() => { vi.advanceTimersByTime(5100) })
  expect(balanceText()).toHaveTextContent('1 KB')

  unmount()
  vi.useRealTimers()
})

test('Speed and Bandwidth render at the top-right, with disk status removed entirely', () => {
  seedIntroState({
    bits: 0,
    capacity: 1024 * 1024 * BITS_PER_BYTE, // big enough for pool 2's own card to render once unlocked below
    byteCreated: true,
    // 8,000/80,000/800,000 bits (1/10/100 KB) are pool 1's own three sizes; 8,000,000 bits (1 MB) is
    // pool 2's smallest — a distinct pool included specifically so this test can tell a correctly
    // pool-scoped count apart from one that wrongly summed every size on the page.
    disks: { 8_000: 3, 80_000: 2, 8_000_000: 4 },
    // Unlocks pool 2's own card (isStoragePoolUnlocked requires all of pool 1's three sizes fully
    // built) — unrelated to the `disks` (currently-full) counts above, which drive the figure itself.
    disksBuiltTotal: { 8_000: DISK_ARRAY_LADDER_CAP, 80_000: DISK_ARRAY_LADDER_CAP, 800_000: DISK_ARRAY_LADDER_CAP },
  })
  render(<App />)

  const dataStreamSection = screen.getByRole('progressbar', { name: /data stream bit balance/i }).closest('section')
  expect(within(dataStreamSection).getByText(/^📶 .*\/s$/)).toBeInTheDocument()

  const pool1 = screen.getByRole('region', { name: 'pool 1' })
  expect(within(pool1).getByTitle(/^Available fill bandwidth at/)).toBeInTheDocument()

  const pool2 = screen.getByRole('region', { name: 'pool 2' })
  expect(within(pool2).getByTitle(/^Available fill bandwidth at/)).toBeInTheDocument()
  expect(screen.queryByLabelText(/full disks/i)).not.toBeInTheDocument()
  expect(screen.queryByText(/💾/)).not.toBeInTheDocument()
})

test('Pool balance and Capacity share one precisely centered line', () => {
  seedIntroState({ bits: 0, capacity: INTRO_DISK_UNLOCK_CAPACITY, byteCreated: true })
  render(<App />)

  const pool1 = screen.getByRole('region', { name: 'pool 1' })
  const savedState = JSON.parse(localStorage.getItem('tens_game_state'))
  const balance = pool1.querySelector('p')
  // Balance and capacity now always share the same fixed pool unit, so formatCombinedBalance
  // always dedupes the balance's own unit suffix, leaving just the bare number.
  expect(balance).toHaveTextContent(/^0(\.0+)? \w+$/)
  expect(balance).toHaveStyle({ textAlign: 'center' })
})

test('Data Stream and pool speeds show the fill-multiplied value, with no multiplier bar', () => {
  seedIntroState({ bits: 0, capacity: INTRO_DISK_UNLOCK_CAPACITY, byteCreated: true })
  render(<App />)

  expect(screen.queryByRole('progressbar', { name: /fill-based/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('progressbar', { name: /data lake overflow rate/i })).not.toBeInTheDocument()
  const savedState = JSON.parse(localStorage.getItem('tens_game_state'))
  const pool1 = screen.getByRole('region', { name: 'pool 1' })
  const expected = formatDiskSize(getPoolAvailableFillRate(savedState, 1))
  const speed = within(pool1).getByTitle(/^Available fill bandwidth at/)
  expect(speed).toHaveAttribute('title', `Available fill bandwidth at 100% fill multiplier`)
  expect(speed.textContent.replace(/^📶 /, '').replace(/\/s$/, '').split(' ')[1]).toBe(expected.split(' ')[1])
  expect(Math.abs(Number(speed.textContent.match(/[\d.]+/)[0]) - parseFloat(expected))).toBeLessThanOrEqual(1)
})

test('a pool\'s speed shows the fill speed actually available, not its higher theoretical Bandwidth', () => {
  seedIntroState({
    bits: 0, capacity: 32_000_000, speedCapacity: 1024, byteCreated: true,
    dataLakes: { 1: { bandwidthSteps: 4 } },
  })
  render(<App />)

  const savedState = JSON.parse(localStorage.getItem('tens_game_state'))
  const available = getPoolAvailableFillRate(savedState, 1)
  expect(available).toBeLessThan(getStoragePoolBandwidth(savedState, 1))
  const speed = within(screen.getByRole('region', { name: 'pool 1' })).getByTitle(/^Available fill bandwidth at/)
  const expected = formatDiskSize(available * 2)
  expect(speed.textContent.replace(/^📶 /, '').replace(/\/s$/, '').split(' ')[1]).toBe(expected.split(' ')[1])
  expect(Math.abs(Number(speed.textContent.match(/[\d.]+/)[0]) - parseFloat(expected))).toBeLessThanOrEqual(1)
})

describe('loadWithReload', () => {
  const reload = vi.fn()
  beforeEach(() => {
    sessionStorage.clear()
    reload.mockReset()
  })

  test('returns the module and clears the guard on success', async () => {
    sessionStorage.setItem(RELOAD_FLAG, '1')
    await expect(loadWithReload(() => Promise.resolve({ default: 1 }), reload)).resolves.toEqual({ default: 1 })
    expect(sessionStorage.getItem(RELOAD_FLAG)).toBeNull()
  })

  test('first failure reloads once and stays pending; second rethrows', async () => {
    const fail = () => Promise.reject(new Error('404'))
    const pending = loadWithReload(fail, reload)
    const settled = vi.fn()
    pending.then(settled, settled)
    await Promise.resolve(); await Promise.resolve(); await Promise.resolve()
    expect(reload).toHaveBeenCalledTimes(1)
    expect(settled).not.toHaveBeenCalled()
    await expect(loadWithReload(fail, reload)).rejects.toThrow('404')
    expect(reload).toHaveBeenCalledTimes(1)
  })

  test('a guard left over from an earlier deploy does not block the next reload', async () => {
    const fail = () => Promise.reject(new Error('404'))
    sessionStorage.setItem(RELOAD_FLAG, '1')
    loadWithReload(fail, reload, () => 10_000_000)
    await Promise.resolve(); await Promise.resolve(); await Promise.resolve()
    expect(reload).toHaveBeenCalledTimes(1)
    expect(sessionStorage.getItem(RELOAD_FLAG)).toBe('10000000')
  })

  test('a failure soon after the reload rethrows, one after the window reloads again', async () => {
    const fail = () => Promise.reject(new Error('404'))
    sessionStorage.setItem(RELOAD_FLAG, '5000000')
    await expect(loadWithReload(fail, reload, () => 5_000_000 + RELOAD_WINDOW_MS - 1)).rejects.toThrow('404')
    expect(reload).not.toHaveBeenCalled()
    loadWithReload(fail, reload, () => 5_000_000 + RELOAD_WINDOW_MS)
    await Promise.resolve(); await Promise.resolve(); await Promise.resolve()
    expect(reload).toHaveBeenCalledTimes(1)
  })

  test('a guard time in the future (clock moved back) does not block the reload', async () => {
    const fail = () => Promise.reject(new Error('404'))
    sessionStorage.setItem(RELOAD_FLAG, '90000000')
    loadWithReload(fail, reload, () => 90_000_000 - 86_400_000)
    await Promise.resolve(); await Promise.resolve(); await Promise.resolve()
    expect(reload).toHaveBeenCalledTimes(1)
    expect(sessionStorage.getItem(RELOAD_FLAG)).toBe(String(90_000_000 - 86_400_000))
  })
})

test('Factory Tuning purchases spend PP and show the new multipliers in Prestige Firmware', async () => {
  const user = userEvent.setup()
  seedMainGameState({
    resources: { base: 10 },
    ...allTiersSmartSeed(),
    purge: { xp: 0, points: 60, count: 1, highestMilestone: 1 },
  })
  render(<App />)
  await openPerksTab(user, /open prestige/i)
  const scale = screen.getByLabelText('Scale Up Tuning upgrade')
  const clock = screen.getByLabelText('Overclock Tuning upgrade')
  expect(scale).toHaveTextContent('×2 → ×2.5')
  await user.click(within(scale).getByRole('button', { name: 'Buy Scale Up Tuning level 1 for 10 Purge Points' }))
  expect(scale).toHaveTextContent('×2.5 → ×3')
  await user.click(within(clock).getByRole('button', { name: 'Buy Overclock Tuning level 1 for 50 Purge Points' }))
  expect(clock).toHaveTextContent('+11% → +12%')
  expect(within(clock).getByRole('button', { name: 'Buy Overclock Tuning level 2 for 500 Purge Points' })).toBeDisabled()
})
