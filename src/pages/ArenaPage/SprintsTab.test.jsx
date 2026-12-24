import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { ThemeProvider } from 'theme'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { generateDailyChallenge, setDailyAutoPause, startDailyRun } from 'game/dailyChallenges'
import { createInitialGameState } from 'game/engine'
import { readOpenedSprints } from 'game/sprintOpenedStorage'
import { DAILY_CHALLENGES_FEATURE } from 'game/layers'
import { describeManual, formatReset, getChallengeTraits } from './SprintsTab'
import ArenaPage from './index'

const base = () => ({
  ...createInitialGameState(),
  purge: { ...createInitialGameState().purge, points: 1, count: 1 },
})
const wrap = ui => render(<ThemeProvider mode="dark">{ui}</ThemeProvider>)
const makeGame = state => ({ state, actions: new Proxy({}, { get: (target, key) => target[key] ?? (target[key] = vi.fn()) }) })

// Pin the clock: the run definitions are generated per UTC date, and a date whose 10h definition falls back to the
// fixed (automation-free) definition would otherwise break these tests on that day.
it('shows the durable mobile platform links in the web Arena lobby and hides the note during solo play', () => {
  const state = startDailyRun('10m', new Date('2026-11-14T12:00:00Z').getTime())(base())
  wrap(<ArenaPage game={makeGame(state)} />)
  const note = screen.getByRole('complementary', { name: 'Planned multiplayer' })
  expect(note).toHaveTextContent(/free and single-player.*web progress stays in this browser.*no multiplayer in the current beta.*Android planned/)
  expect(within(note).getAllByRole('link')).toHaveLength(2)
  expect(within(note).getByRole('link', { name: 'iOS beta' })).toHaveAttribute('href', 'https://tens.mohanpednekar.com/ios/')
  expect(within(note).getByRole('link', { name: 'Android planned' })).toHaveAttribute('href', 'https://tens.mohanpednekar.com/android/')
  fireEvent.click(screen.getByRole('button', { name: 'continue sprint 10m' }))
  expect(screen.queryByRole('complementary', { name: 'Planned multiplayer' })).not.toBeInTheDocument()
})

beforeEach(() => {
  localStorage.clear()
  DAILY_CHALLENGES_FEATURE.enabled = true
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-11-14T12:00:00Z'))
})
afterEach(() => {
  DAILY_CHALLENGES_FEATURE.enabled = false
  vi.useRealTimers()
})

it('shows and starts the confirmed online UTC period rather than the device clock', () => {
  const game = { ...makeGame(base()), onlineTimeMs: Date.UTC(2026, 10, 15, 12) }
  // beforeEach pins the device to Nov 14, while the server reports Nov 15.
  wrap(<ArenaPage game={game} />)
  fireEvent.click(screen.getByRole('button', { name: 'open sprint 10m' }))
  fireEvent.click(screen.getByRole('button', { name: 'start sprint 10m' }))
  expect(game.actions.dailyStart).toHaveBeenCalledWith('10m', { period: '2026-11-15', automations: {} })
})

const powered = () => ({ ...base(), intro: { ...base().intro, capacity: 1e30 } })

describe('Sprint booster rewards', () => {
  const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }

  it('shows queued rewards with no manual payout controls', () => {
    const game = makeGame({ ...powered(), daily: { ...powered().daily, results: { '2026-11-14': { '10m': won } } } })
    wrap(<ArenaPage game={game} />)
    const pending = screen.getByLabelText('pending Sprint rewards')
    expect(pending).toHaveTextContent('Rewards pending')
    expect(within(pending).queryByRole('button')).not.toBeInTheDocument()
  })

  it('shows nothing to claim once paid', () => {
    wrap(<ArenaPage game={makeGame({ ...powered(), daily: { ...powered().daily, results: { '2026-11-14': { '10m': won } }, rewarded: { '2026-11-14|10m': true } } })} />)
    expect(screen.queryByLabelText('pending Sprint rewards')).toBeNull()
  })
})

describe('Arena Sprints', () => {
  it('lists three compact cards and only starts a run from its details', () => {
    const game = makeGame(base())
    wrap(<ArenaPage game={game} />)
    for (const id of ['10m', '1h', '10h']) expect(screen.getByLabelText(`sprint ${id}`)).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'start sprint 1h' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 1h' }))
    expect(game.actions.dailyStart).not.toHaveBeenCalled()
    fireEvent.click(within(screen.getByRole('dialog', { name: 'Weekly Sprint' })).getByRole('button', { name: 'start sprint 1h' }))
    expect(game.actions.dailyStart).toHaveBeenCalledWith('1h')
  })

  it('keeps full conditions in the same details sheet before and inside a run', () => {
    const started = startDailyRun('10m', Date.now())(base())
    const def = started.daily.runs['10m'].def
    expect(def.conditions.length).toBeGreaterThan(0)
    const { rerender } = wrap(<ArenaPage game={makeGame(base())} />)
    expect(screen.queryByLabelText('sprint 10m conditions')).toBeNull()
    const open = screen.getByRole('button', { name: 'open sprint 10m' })
    open.focus()
    fireEvent.click(open)
    const before = screen.getByRole('dialog', { name: 'Daily Sprint' })
    expect(within(before).getByText(def.objective.label)).toBeTruthy()
    expect(within(before).getByLabelText('sprint 10m conditions')).toHaveTextContent(def.conditions[0])
    fireEvent(before, new Event('cancel', { cancelable: true }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(open).toHaveFocus()

    rerender(<ThemeProvider mode="dark"><ArenaPage game={makeGame(started)} /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'sprint 10m details' }))
    expect(screen.getByLabelText('sprint 10m conditions')).toHaveTextContent(def.conditions[0])
    fireEvent.click(screen.getByRole('button', { name: 'Close Sprint details' }))
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 10m' }))
    const inRun = screen.getByLabelText('sprint run 10m')
    expect(within(inRun).queryByText(def.conditions[0])).toBeNull()
    fireEvent.click(within(inRun).getByRole('button', { name: 'Sprint progress and controls' }))
    fireEvent.click(within(inRun).getByRole('button', { name: 'sprint 10m details' }))
    expect(screen.getByLabelText('sprint 10m conditions')).toHaveTextContent(def.conditions[0])
    expect(screen.queryByRole('button', { name: 'start sprint 10m' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Close Sprint details' }))
    expect(screen.getByLabelText('sprint run 10m')).toBeTruthy()
  })

  it('does not pass the details dialog cancellation to an enclosing overlay', () => {
    const onCancel = vi.fn()
    wrap(<dialog open onCancel={onCancel}><ArenaPage game={makeGame(base())} /></dialog>)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 10m' }))
    const sheet = screen.getByRole('dialog', { name: 'Daily Sprint' })
    fireEvent(sheet, new Event('cancel', { cancelable: true, bubbles: true }))
    expect(screen.queryByRole('dialog', { name: 'Daily Sprint' })).toBeNull()
    expect(onCancel).not.toHaveBeenCalled()
  })

  it('turns a definition into rule and head-start chips', () => {
    expect(getChallengeTraits({ conditions: ['Costs ×5'], startBytes: 5000, headStart: { scaleUps: 1, overclock: 5 } })).toEqual([
      { text: 'Costs ×5', tone: 'rule' },
      { text: 'Start 5,000 B', tone: 'start' },
      { text: '1 Scale Up', tone: 'start' },
      { text: 'Overclock 5', tone: 'start' },
    ])
    expect(getChallengeTraits({ conditions: [], startBytes: 0, headStart: { scaleUps: 3, overclock: 0 } })).toEqual([{ text: '3 Scale Ups', tone: 'start' }])
  })

  it('flashes an unopened Sprint\'s Open button until its details are opened this period', () => {
    const animation = () => getComputedStyle(screen.getByRole('button', { name: 'open sprint 10m' })).animationName
    const { unmount } = wrap(<ArenaPage game={makeGame(base())} />)
    expect(animation()).not.toBe('none')
    expect(animation()).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 10m' }))
    expect(animation()).toBe('none')
    expect(getComputedStyle(screen.getByRole('button', { name: 'open sprint 1h' })).animationName).not.toBe('none')
    unmount()
    const again = wrap(<ArenaPage game={makeGame(base())} />)
    expect(animation()).toBe('none')
    again.unmount()
    vi.setSystemTime(new Date('2026-11-15T12:00:00Z'))
    wrap(<ArenaPage game={makeGame(base())} />)
    expect(animation()).not.toBe('none')
  })

  it('offers a reattempt on every settled Sprint tile', () => {
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    const lost = { won: false, lastOutcome: 'lost' }
    const game = makeGame({ ...base(), daily: { runs: {}, results: { '2026-11-14': { '10m': won }, '2026-W46': { '1h': lost } } } })
    wrap(<ArenaPage game={game} />)
    expect(screen.queryByRole('button', { name: 'reattempt sprint 10h' })).toBeNull()
    expect(screen.getByRole('button', { name: 'reattempt sprint 1h' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'reattempt sprint 10m' }))
    expect(game.actions.dailyStart).toHaveBeenCalledWith('10m')
  })

  it('asks before replaying the Monthly Sprint from its tile', () => {
    const won = { won: true, lastOutcome: 'won', bestSeconds: 20000 }
    const game = makeGame({ ...base(), daily: { runs: {}, results: { '2026-11': { '10h': won } } } })
    wrap(<ArenaPage game={game} />)
    fireEvent.click(screen.getByRole('button', { name: 'reattempt sprint 10h' }))
    expect(game.actions.dailyStart).not.toHaveBeenCalled()
    const dialog = screen.getByRole('dialog', { name: 'Replay Monthly Sprint?' })
    expect(dialog).toHaveTextContent('Starts a new run lasting 10 hours.')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    expect(screen.queryByRole('dialog', { name: 'Replay Monthly Sprint?' })).toBeNull()
    expect(game.actions.dailyStart).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'reattempt sprint 10h' }))
    fireEvent.click(within(screen.getByRole('dialog', { name: 'Replay Monthly Sprint?' })).getByRole('button', { name: 'Replay' }))
    expect(game.actions.dailyStart).toHaveBeenCalledWith('10h')
  })

  it('shows each reset and available reward up front without repeating the unplayed status', () => {
    wrap(<ArenaPage game={makeGame(base())} />)
    expect(screen.getByLabelText('sprint 10h reward').textContent).toBe('🎁 +10% Factory speed')
    expect(screen.getByLabelText('sprint 10m reset')).toHaveTextContent('Resets in 12h 0m')
    expect(screen.getByLabelText('sprint 1h reset')).toHaveTextContent('Resets in 1d 12h')
    expect(screen.getByLabelText('sprint 10h reset')).toHaveTextContent('Resets in 16d 12h')
    expect(screen.getByLabelText('sprint 10m')).not.toHaveTextContent(/not played/i)
  })

  it('shows a result on the tile and keeps the reward and Replay in Details', () => {
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    const game = makeGame({ ...base(), daily: { runs: {}, results: { '2026-11-14': { '10m': won }, '2026-11': { '10h': won } }, rewarded: { '2026-11-14|10m': true, '2026-11|10h': 'monthlySpeed' } } })
    wrap(<ArenaPage game={game} />)
    expect(screen.getByLabelText('sprint 10m')).toHaveTextContent('✓ Won · best 5m 0s')
    expect(screen.getByLabelText('sprint 10m reset')).toHaveTextContent(/^Resets in/)
    expect(screen.queryByLabelText('sprint 10h reward')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'sprint 10h details' }))
    const sheet = within(screen.getByRole('dialog', { name: 'Monthly Sprint' }))
    expect(sheet.getByText('✓ 🎁 +10% Factory speed')).toBeTruthy()
    fireEvent.click(sheet.getByRole('button', { name: 'replay sprint 10h' }))
    expect(game.actions.dailyStart).toHaveBeenCalledWith('10h')
  })

  it('lists what stays manual, and lets players pause or resume the automation the run has', () => {
    expect(describeManual({ automations: generateDailyChallenge('2026-11-12', '1h').automations })).toBe('Manual: tickspeed, Scale Up, Restage, Overclock')
    const game = makeGame(startDailyRun('10h', Date.now())(base()))
    wrap(<ArenaPage game={game} />)
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 10h' }))
    fireEvent.click(screen.getByRole('button', { name: 'Sprint progress and controls' }))
    expect(screen.getByRole('group', { name: 'Auto-buy switches' })).toBeTruthy()
    // The reset automations start paused in the 10-hour run: releasing them is the player's call.
    fireEvent.click(screen.getByRole('button', { name: 'Auto Overclock: paused' }))
    expect(game.actions.dailyPlay).toHaveBeenCalledWith('10h', 'automation', { key: 'overclock', enabled: true })
    fireEvent.click(screen.getByRole('button', { name: 'Auto Accelerate: on' }))
    expect(game.actions.dailyPlay).toHaveBeenCalledWith('10h', 'automation', { key: 'speedUp', enabled: false })
  })

  it('shows all automation controls, disabling only those unassigned to the run', () => {
    const game = makeGame(startDailyRun('1h', Date.now())(base()))
    wrap(<ArenaPage game={game} />)
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 1h' }))
    fireEvent.click(screen.getByRole('button', { name: 'Sprint progress and controls' }))
    const panel = within(screen.getByRole('dialog', { name: 'Weekly Sprint controls' }))
    expect(within(panel.getByRole('group', { name: 'Auto-buy switches' })).getAllByRole('button')).toHaveLength(10)
    expect(within(panel.getByRole('group', { name: 'Auto-tickspeed switches' })).getAllByRole('button')).toHaveLength(10)
    expect(within(panel.getByRole('group', { name: 'Auto switches' })).getAllByRole('button')).toHaveLength(4)
    expect(panel.getByRole('button', { name: /^Auto-buy QB:/ })).toBeEnabled()
    for (const name of ['Auto-tickspeed KB', 'Auto-tickspeed QB', 'Auto Restage']) {
      const unavailable = panel.getByRole('button', { name: `${name}: unavailable in this Sprint` })
      expect(unavailable).toBeDisabled()
      expect(unavailable).not.toHaveAttribute('aria-pressed')
      fireEvent.click(unavailable)
    }
    expect(game.actions.dailyPlay).not.toHaveBeenCalled()
  })

  it('shows live progress and Resume, with Restart and confirm-guarded Forfeit only in Details', () => {
    const started = startDailyRun('10m', Date.now())(base())
    // Fund the run's game (below the Purge threshold) so the first Buy button is enabled whatever the day's seeded head start is.
    const run = started.daily.runs['10m']
    const state = { ...started, daily: { ...started.daily, runs: { ...started.daily.runs, '10m': { ...run, game: { ...run.game, resources: { ...run.game.resources, base: 1e80 } } } } } }
    const game = makeGame(state)
    wrap(<ArenaPage game={game} />)
    expect(screen.queryByRole('button', { name: 'forfeit sprint 1h' })).toBeNull()
    expect(screen.getByRole('progressbar', { name: 'sprint 10m progress' })).toHaveAttribute('aria-valuenow')
    expect(screen.getByLabelText('sprint 10m').textContent).toMatch(/\d+% · .*left/)
    expect(screen.getByLabelText('sprint 10m reset')).toHaveTextContent(/^Resets in/)
    expect(screen.queryByRole('button', { name: 'restart sprint 10m' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'sprint 10m details' }))
    expect(screen.getByRole('button', { name: 'restart sprint 10m' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'forfeit sprint 10m' }))
    expect(game.actions.dailyForfeit).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Forfeit' }))
    expect(game.actions.dailyForfeit).toHaveBeenCalledWith('10m')
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 10m' }))
    expect(screen.getByLabelText('sprint run 10m')).toBeTruthy()
    // The run is played on the Factory page itself, with its actions routed to the run and its pinned bar on the run's target.
    expect(screen.getByLabelText('goal progress').textContent).toContain(state.daily.runs['10m'].def.objective.label)
    expect(screen.queryByLabelText('purge progress')).toBeNull()
    fireEvent.click(screen.getAllByRole('button', { name: /^Buy.* for .*completed levels/ })[0])
    expect(game.actions.dailyPlay).toHaveBeenCalledWith('10m', 'buyTier', 'tier01')
  })

  it('uses Resume only for a paused run and exposes the Auto-pause toggle', () => {
    const started = startDailyRun('10m', Date.now())(base())
    const paused = setDailyAutoPause('10m', true, null, Date.now())(started)
    const game = makeGame(paused)
    wrap(<ArenaPage game={game} />)
    expect(screen.getByLabelText('sprint 10m')).toHaveTextContent('Paused')
    expect(screen.queryByRole('button', { name: 'continue sprint 10m' })).toBeNull()
    expect(screen.getByRole('button', { name: 'resume sprint 10m' })).toBeTruthy()
    // Auto-pause is per Sprint: its Switch lives in that Sprint's details, not on the list.
    expect(screen.queryByRole('button', { name: /^Auto-pause/ })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'sprint 10m details' }))
    const toggle = screen.getByRole('button', { name: 'Auto-pause sprint 10m' })
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(toggle)
    expect(game.actions.setTrialAutoPause).toHaveBeenCalledWith('10m', false)
    fireEvent.click(screen.getByRole('button', { name: 'Close Sprint details' }))
    fireEvent.click(screen.getByRole('button', { name: 'resume sprint 10m' }))
    expect(game.actions.setTrialViewing).toHaveBeenCalledWith('10m', true)
  })

  it('rejects a Restart confirmation after the period rolls over, while retaining Forfeit', () => {
    vi.setSystemTime(new Date('2026-11-14T23:59:58Z'))
    const game = makeGame(startDailyRun('10m', Date.now())(base()))
    wrap(<ArenaPage game={game} />)
    fireEvent.click(screen.getByRole('button', { name: 'sprint 10m details' }))
    fireEvent.click(screen.getByRole('button', { name: 'restart sprint 10m' }))
    vi.setSystemTime(new Date('2026-11-15T00:00:01Z'))
    fireEvent.click(screen.getByRole('button', { name: 'Restart' }))
    expect(game.actions.dailyRestart).not.toHaveBeenCalled()
    expect(within(screen.getByRole('dialog', { name: 'Daily Sprint' })).getByRole('status')).toHaveTextContent('finish the Sprint or forfeit it')
    expect(screen.queryByRole('button', { name: 'restart sprint 10m' })).toBeNull()
    expect(screen.getByRole('button', { name: 'forfeit sprint 10m' })).toBeTruthy()
  })

  it('keeps a sheet open with the recorded outcome when its live Sprint ends', () => {
    const started = startDailyRun('10m', Date.now())(base())
    const { rerender } = wrap(<ArenaPage game={makeGame(started)} />)
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 10m' }))
    fireEvent.click(screen.getByRole('button', { name: 'Sprint progress and controls' }))
    fireEvent.click(screen.getByRole('button', { name: 'sprint 10m details' }))
    const finished = { ...started, daily: { ...started.daily, runs: {}, results: { '2026-11-14': { '10m': { lastOutcome: 'expired' } } } } }
    rerender(<ThemeProvider mode="dark"><ArenaPage game={makeGame(finished)} /></ThemeProvider>)
    const sheet = within(screen.getByRole('dialog', { name: 'Daily Sprint' }))
    expect(sheet.getByText('Expired')).toBeTruthy()
    expect(sheet.queryByRole('button', { name: 'forfeit sprint 10m' })).toBeNull()
    expect(sheet.getByRole('button', { name: 'replay sprint 10m' })).toBeTruthy()
  })
})

describe('Sprints attention cues', () => {
  it('shows the streak and Checkpoints in the header', () => {
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    // System time is Sat 2026-11-14: daily '2026-11-14', weekly ISO '2026-W46', monthly '2026-11'.
    const state = { ...base(), daily: { runs: {}, results: { '2026-11-14': { '10m': won }, '2026-W46': { '1h': won }, '2026-11': { '10h': won } }, checkpoints: 1 } }
    wrap(<ArenaPage game={makeGame(state)} />)
    expect(screen.getByLabelText('sprint streak').textContent).toBe('🔥 1 (+1% speed)')
    expect(screen.getByLabelText('sprint checkpoint bonus').textContent).toBe('📍 1 (+2% speed)')
    expect(screen.queryByLabelText('sprint checkpoints')).toBeNull()
  })

  it('opens the Arena on Sprints and lists Daily, Weekly and Monthly rows', () => {
    wrap(<ArenaPage game={makeGame(base())} />)
    expect(screen.getByRole('heading', { name: 'Sprints' })).toBeTruthy()
    expect(screen.queryByRole('tab')).toBeNull()
    for (const label of ['Daily', 'Weekly', 'Monthly']) expect(screen.getByText(label)).toBeTruthy()
  })
})

describe('formatReset', () => {
  it('switches to days and hours past a day', () => {
    expect(formatReset(3600 * 5 + 120)).toBe('5h 2m')
    expect(formatReset(3600 * 24)).toBe('1d 0h')
    expect(formatReset(3600 * 736 + 300)).toBe('30d 16h')
  })
})

it('shows setup conditions and all switches before Start without changing an active run', () => {
  const game = makeGame(base())
  wrap(<ArenaPage game={game} />)
  expect(screen.getByLabelText('sprint 10m')).toHaveTextContent('Not started')
  fireEvent.click(screen.getByRole('button', { name: 'open sprint 1h' }))
  const sheet = within(screen.getByRole('dialog', { name: 'Weekly Sprint' }))
  expect(sheet.getByLabelText('sprint 1h conditions')).toBeVisible()
  const buyers = sheet.getByRole('group', { name: 'Auto-buy switches' })
  expect(within(buyers).getAllByRole('button')).toHaveLength(10)
  const unavailable = sheet.getByRole('button', { name: 'Auto-tickspeed MB: unavailable in this Sprint' })
  expect(unavailable).toBeDisabled()
  expect(unavailable).toHaveAttribute('aria-description', 'Manual · Locked')
  fireEvent.click(sheet.getByRole('button', { name: 'Auto-buy KB: on' }))
  expect(sheet.getByRole('button', { name: 'Auto-buy KB: paused' })).toHaveAttribute('aria-pressed', 'false')
  expect(game.actions.dailyStart).not.toHaveBeenCalled()
  expect(game.actions.dailyPlay).not.toHaveBeenCalled()
  fireEvent.click(sheet.getByRole('button', { name: 'start sprint 1h' }))
  expect(game.actions.dailyStart).toHaveBeenCalledWith('1h', { period: '2026-W46', automations: { 'buy:tier01': false } })
})

it('shows ten chronological streak symbols and moves repair beside the gap until the cutoff', () => {
  const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
  const state = { ...base(), daily: { ...base().daily, checkpoints: 45,
    results: { '2026-11-04': { '10m': won } } } }
  const game = makeGame(state)
  const { unmount } = wrap(<ArenaPage game={game} />)
  const recent = within(screen.getByRole('list', { name: 'Last 10 Daily Sprints' }))
  expect(recent.getAllByRole('listitem')).toHaveLength(10)
  expect(recent.getByLabelText('2026-11-05: Missed, repair available')).toBeVisible()
  expect(recent.getByLabelText('2026-11-04: Won')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'repair 9 missed days for 45' }))
  expect(game.actions.dailyRepair).toHaveBeenCalledOnce()
  unmount()
  vi.setSystemTime(new Date('2026-11-15T00:00:00Z'))
  wrap(<ArenaPage game={game} />)
  expect(screen.queryByRole('button', { name: /repair.*missed days/ })).toBeNull()
  expect(screen.getByLabelText('2026-11-05: Missed, cannot be repaired')).toBeVisible()
})

describe('Sprint details on a wide landscape iPad', () => {
  const originalRect = HTMLElement.prototype.getBoundingClientRect
  const setViewport = (width, height) => {
    Object.defineProperty(window, 'innerWidth', { value: width, configurable: true })
    Object.defineProperty(window, 'innerHeight', { value: height, configurable: true })
  }
  beforeEach(() => {
    setViewport(1133, 744)
    HTMLElement.prototype.getBoundingClientRect = function getBoundingClientRect() {
      return this.querySelector?.(':scope > [data-side-panel]') ? { width: 1077, height: 744, top: 0, left: 0, right: 1077, bottom: 744 } : originalRect.call(this)
    }
  })
  afterEach(() => {
    HTMLElement.prototype.getBoundingClientRect = originalRect
    setViewport(1024, 768)
  })

  it('shows the picked Sprint in the side panel instead of a sheet', () => {
    const game = makeGame(base())
    wrap(<ArenaPage game={game} tabletSinglePage />)
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('complementary', { name: 'Daily Sprint' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Close Sprint details' })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'open sprint 1h' }))
    const panel = screen.getByRole('complementary', { name: 'Weekly Sprint' })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('button', { name: 'open sprint 1h' })).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(within(panel).getByRole('button', { name: 'start sprint 1h' }))
    expect(game.actions.dailyStart).toHaveBeenCalledWith('1h')
  })

  it('opens on the running Sprint, and a run takes the whole screen', () => {
    const state = startDailyRun('1h', Date.now())(base())
    wrap(<ArenaPage game={makeGame(state)} tabletSinglePage />)
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 1h' }))
    expect(screen.queryByRole('complementary')).toBeNull()
    expect(document.querySelector('[data-side-panel]')).toHaveAttribute('data-side-panel', 'off')
  })

  it('coming back from a run shows that Sprint, not the first running one', () => {
    const state = startDailyRun('1h', Date.now())(startDailyRun('10m', Date.now())(base()))
    wrap(<ArenaPage game={makeGame(state)} tabletSinglePage />)
    expect(screen.getByRole('complementary', { name: 'Daily Sprint' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 1h' }))
    fireEvent.click(screen.getByRole('button', { name: 'back to sprints' }))
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
  })

  it('pressing Open again on the shown Sprint keeps the panel open', () => {
    wrap(<ArenaPage game={makeGame(base())} tabletSinglePage />)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 1h' }))
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 1h' }))
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
  })

  it('the panel stays on the Sprint after Forfeit, with focus on its heading', () => {
    const state = startDailyRun('1h', Date.now())(base())
    const game = makeGame(state)
    wrap(<ArenaPage game={game} tabletSinglePage />)
    const panel = screen.getByRole('complementary', { name: 'Weekly Sprint' })
    fireEvent.click(within(panel).getByRole('button', { name: 'forfeit sprint 1h' }))
    fireEvent.click(within(panel).getByRole('button', { name: /^Forfeit$/ }))
    expect(game.actions.dailyForfeit).toHaveBeenCalledWith('1h')
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
    // Focus stays in the panel, on the Sprint's own title, rather than falling to the page.
    expect(panel.contains(document.activeElement)).toBe(true)
    expect(document.activeElement).toHaveAttribute('tabindex', '-1')
    expect(document.activeElement).not.toHaveTextContent(/^Weekly Sprint$/)
  })

  it('Escape while a Restart waits for confirmation cancels only that', () => {
    const state = startDailyRun('1h', Date.now())(base())
    const game = makeGame(state)
    wrap(<ArenaPage game={game} tabletSinglePage />)
    const panel = screen.getByRole('complementary', { name: 'Weekly Sprint' })
    fireEvent.click(within(panel).getByRole('button', { name: 'restart sprint 1h' }))
    fireEvent.keyDown(document.activeElement, { key: 'Escape' })
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
    expect(within(panel).getByRole('button', { name: 'restart sprint 1h' })).toBeInTheDocument()
    expect(game.actions.dailyRestart).not.toHaveBeenCalled()
    fireEvent.keyDown(document.activeElement, { key: 'Escape' })
    expect(screen.queryByRole('complementary', { name: 'Weekly Sprint' })).toBeNull()
  })

  it('a Start after the period ended refreshes the panel instead of opening a sheet', () => {
    const game = makeGame(base())
    wrap(<ArenaPage game={game} tabletSinglePage />)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 10m' }))
    vi.setSystemTime(new Date('2026-11-15T12:00:00Z'))
    fireEvent.click(within(screen.getByRole('complementary', { name: 'Daily Sprint' })).getByRole('button', { name: 'start sprint 10m' }))
    expect(game.actions.dailyStart).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('keeps the details sheet in portrait', () => {
    setViewport(744, 1133)
    wrap(<ArenaPage game={makeGame(base())} tabletSinglePage />)
    expect(screen.queryByRole('complementary', { name: /Sprint$/ })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 1h' }))
    expect(screen.getByRole('dialog', { name: 'Weekly Sprint' })).toBeInTheDocument()
  })

  it('swaps a sheet opened in portrait for the panel after turning to landscape', async () => {
    setViewport(744, 1133)
    wrap(<ArenaPage game={makeGame(base())} tabletSinglePage />)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 1h' }))
    expect(screen.getByRole('dialog', { name: 'Weekly Sprint' })).toBeInTheDocument()
    act(() => {
      setViewport(1133, 744)
      window.dispatchEvent(new Event('resize'))
    })
    await act(() => new Promise(resolve => setTimeout(resolve, 30)))
    expect(screen.queryByRole('dialog', { name: 'Weekly Sprint' })).toBeNull()
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
  })

  const turn = async (width, height) => {
    act(() => {
      setViewport(width, height)
      window.dispatchEvent(new Event('resize'))
    })
    await act(() => new Promise(resolve => setTimeout(resolve, 30)))
  }

  it('a sheet opened after turning from landscape to portrait still hands its Sprint to the panel', async () => {
    wrap(<ArenaPage game={makeGame(base())} tabletSinglePage />)
    expect(screen.getByRole('complementary', { name: 'Daily Sprint' })).toBeInTheDocument()
    await turn(744, 1133)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 1h' }))
    await turn(1133, 744)
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()

    await turn(744, 1133)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 10m' }))
    await turn(1133, 744)
    expect(screen.getByRole('complementary', { name: 'Daily Sprint' })).toBeInTheDocument()
  })

  it('a portrait sheet closed before turning still picks the panel\'s Sprint', async () => {
    wrap(<ArenaPage game={makeGame(base())} tabletSinglePage />)
    await turn(744, 1133)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 1h' }))
    fireEvent.click(screen.getByRole('button', { name: 'Close Sprint details' }))
    await turn(1133, 744)
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
  })

  it('a Sprint played after a closed portrait sheet is the one the panel shows', async () => {
    const state = startDailyRun('1h', Date.now())(base())
    wrap(<ArenaPage game={makeGame(state)} tabletSinglePage />)
    await turn(744, 1133)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 10m' }))
    fireEvent.click(screen.getByRole('button', { name: 'Close Sprint details' }))
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 1h' }))
    await turn(1133, 744)
    fireEvent.click(screen.getByRole('button', { name: 'back to sprints' }))
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
  })

  it('replaying a Sprint whose run just ended, after a closed portrait sheet, keeps that Sprint', async () => {
    const running = startDailyRun('1h', Date.now())(base())
    const game = makeGame(running)
    const { rerender } = wrap(<ArenaPage game={game} tabletSinglePage />)
    await turn(744, 1133)
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 1h' }))
    // The run ends while it plays; the list comes back.
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    const period = running.daily.runs['1h'].def.dateId
    const ended = { ...running, daily: { ...running.daily, runs: { ...running.daily.runs, '1h': null }, results: { [period]: { '1h': won } } } }
    rerender(<ThemeProvider mode="dark"><ArenaPage game={{ ...game, state: ended }} tabletSinglePage /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 10m' }))
    fireEvent.click(screen.getByRole('button', { name: 'Close Sprint details' }))
    fireEvent.click(screen.getByRole('button', { name: 'reattempt sprint 1h' }))
    rerender(<ThemeProvider mode="dark"><ArenaPage game={{ ...game, state: startDailyRun('1h', Date.now())(ended) }} tabletSinglePage /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'back to sprints' }))
    await turn(1133, 744)
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
  })

  it('starting a Sprint from the panel after its run ended brings that Sprint back', async () => {
    const running = startDailyRun('1h', Date.now())(base())
    const game = makeGame(running)
    const { rerender } = wrap(<ArenaPage game={game} tabletSinglePage />)
    await turn(744, 1133)
    fireEvent.click(screen.getByRole('button', { name: 'continue sprint 1h' }))
    // The run ends while it plays; the list comes back.
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    const period = running.daily.runs['1h'].def.dateId
    const ended = { ...running, daily: { ...running.daily, runs: { ...running.daily.runs, '1h': null }, results: { [period]: { '1h': won } } } }
    rerender(<ThemeProvider mode="dark"><ArenaPage game={{ ...game, state: ended }} tabletSinglePage /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'open sprint 10m' }))
    fireEvent.click(screen.getByRole('button', { name: 'Close Sprint details' }))
    await turn(1133, 744)
    fireEvent.click(screen.getByRole('button', { name: 'sprint 1h details' }))
    fireEvent.click(within(screen.getByRole('complementary', { name: 'Weekly Sprint' })).getByRole('button', { name: /^replay sprint 1h$/ }))
    rerender(<ThemeProvider mode="dark"><ArenaPage game={{ ...game, state: startDailyRun('1h', Date.now())(ended) }} tabletSinglePage /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'back to sprints' }))
    expect(screen.getByRole('complementary', { name: 'Weekly Sprint' })).toBeInTheDocument()
  })

  it('after forfeiting an earlier period\'s run, focus stays in the panel', async () => {
    const Harness = () => {
      const [state, setState] = useState(() => startDailyRun('10m', new Date('2026-11-13T12:00:00Z').getTime())(base()))
      const game = makeGame(state)
      game.actions.dailyForfeit = id => setState(previous => ({ ...previous, daily: { ...previous.daily, runs: { ...previous.daily.runs, [id]: undefined } } }))
      return <ArenaPage game={game} tabletSinglePage />
    }
    wrap(<Harness />)
    const panel = screen.getByRole('complementary', { name: 'Daily Sprint' })
    fireEvent.click(within(panel).getByRole('button', { name: 'forfeit sprint 10m' }))
    fireEvent.click(within(panel).getByRole('button', { name: /^Forfeit$/ }))
    await act(() => new Promise(resolve => setTimeout(resolve, 10)))
    expect(within(panel).queryByRole('button', { name: 'forfeit sprint 10m' })).toBeNull()
    expect(panel.contains(document.activeElement)).toBe(true)
  })

  it('counts the Sprint the panel picked by itself as opened', () => {
    localStorage.clear()
    wrap(<ArenaPage game={makeGame(base())} tabletSinglePage />)
    expect(screen.getByRole('complementary', { name: 'Daily Sprint' })).toBeInTheDocument()
    expect(Object.keys(readOpenedSprints())).toContain('10m')
  })
})
