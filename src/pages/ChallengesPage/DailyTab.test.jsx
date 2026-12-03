import { fireEvent, render, screen } from '@testing-library/react'
import { ThemeProvider } from 'theme'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { generateDailyChallenge, getUtcDateId, startDailyRun } from 'game/dailyChallenges'
import { createInitialGameState } from 'game/engine'
import { DAILY_CHALLENGES_FEATURE } from 'game/layers'
import { describeDailyChallenge, describeManual, formatReset, getChallengeTraits } from './DailyTab'
import ChallengesPage from './index'

const base = () => ({
  ...createInitialGameState(),
  purge: { ...createInitialGameState().purge, points: 1, count: 1 },
})
const wrap = ui => render(<ThemeProvider mode="dark">{ui}</ThemeProvider>)
const makeGame = state => ({ state, actions: new Proxy({}, { get: (target, key) => target[key] ?? (target[key] = vi.fn()) }) })

// Pin the clock: the run definitions are generated per UTC date, and a date whose 10h definition falls back to the
// fixed (automation-free) definition would otherwise break these tests on that day.
beforeEach(() => {
  DAILY_CHALLENGES_FEATURE.enabled = true
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-11-14T12:00:00Z'))
})
afterEach(() => {
  DAILY_CHALLENGES_FEATURE.enabled = false
  vi.useRealTimers()
})

const powered = () => ({ ...base(), intro: { ...base().intro, capacity: 1e30 } })

describe('Trial booster rewards', () => {
  const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }

  it('offers Save and Spend for an unpaid booster reward and routes the choice', () => {
    const game = makeGame({ ...powered(), daily: { ...powered().daily, results: { '2026-11-14': { '10m': won } } } })
    wrap(<ChallengesPage game={game} />)
    expect(screen.getByLabelText('trial rewards to claim').textContent).toContain('+1 Cell')
    fireEvent.click(screen.getByRole('button', { name: 'save reward 2026-11-14|10m' }))
    expect(game.actions.dailyClaimReward).toHaveBeenCalledWith('2026-11-14|10m', 'save')
    fireEvent.click(screen.getByRole('button', { name: 'spend reward 2026-11-14|10m' }))
    expect(game.actions.dailyClaimReward).toHaveBeenCalledWith('2026-11-14|10m', 'spend')
  })

  it('shows nothing to claim once paid', () => {
    wrap(<ChallengesPage game={makeGame({ ...powered(), daily: { ...powered().daily, results: { '2026-11-14': { '10m': won } }, rewarded: { '2026-11-14|10m': true } } })} />)
    expect(screen.queryByLabelText('trial rewards to claim')).toBeNull()
  })
})

describe('Challenges Trials tab', () => {
  it('is hidden before the first Purge and when the switch is off', () => {
    wrap(<ChallengesPage game={makeGame({ ...base(), purge: { ...base().purge, count: 0 } })} />)
    expect(screen.queryByRole('tab', { name: 'open trials' })).toBeNull()
    DAILY_CHALLENGES_FEATURE.enabled = false
    wrap(<ChallengesPage game={makeGame(base())} />)
    expect(screen.queryByRole('tab', { name: 'open trials' })).toBeNull()
  })

  it('lists three cards and starts a run through the action', () => {
    const game = makeGame(base())
    wrap(<ChallengesPage game={game} />)
    fireEvent.click(screen.getByRole('tab', { name: 'open trials' }))
    for (const id of ['10m', '1h', '10h']) expect(screen.getByLabelText(`trial ${id}`)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'start trial 1h' }))
    expect(game.actions.dailyStart).toHaveBeenCalledWith('1h')
  })

  it('shows each challenge\'s modified conditions, on the card and inside the run', () => {
    const def = generateDailyChallenge(getUtcDateId(Date.now()), '10m')
    expect(def.conditions.length).toBeGreaterThan(0)
    wrap(<ChallengesPage game={makeGame(startDailyRun('1h', Date.now())(base()))} />)
    fireEvent.click(screen.getByRole('tab', { name: 'open trials' }))
    expect(screen.getByLabelText('trial 10m conditions').textContent).toContain(def.conditions[0])
    fireEvent.click(screen.getByRole('button', { name: 'open trial 1h' }))
    expect(screen.getByLabelText('trial run conditions')).toBeTruthy()
  })

  it('describes the head start in words', () => {
    expect(describeDailyChallenge({ conditions: ['Costs ×5'], startBytes: 5000, headStart: { scaleUps: 1, overclock: 5 } })).toBe('Costs ×5 · starts with 5,000 B · 1 Scale Up · Overclock 5')
    expect(describeDailyChallenge({ conditions: [], startBytes: 20000, headStart: { scaleUps: 0, overclock: 0 } })).toBe('starts with 2e4 B')
    expect(describeDailyChallenge({ conditions: [], automations: generateDailyChallenge('2026-11-12', '10h').automations })).toBe('')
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

  it('shows each reward, an unplayed status, and a won mark', () => {
    wrap(<ChallengesPage game={makeGame(base())} />)
    expect(screen.getByLabelText('trial 10h reward').textContent).toBe('+1 Streak saver')
    expect(screen.getByLabelText('trial 10m').textContent).toContain('Not played yet')
  })

  it('marks a won trial', () => {
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    wrap(<ChallengesPage game={makeGame({ ...base(), daily: { runs: {}, results: { '2026-11-14': { '10m': won }, '2026-11': { '10h': won } }, rewarded: { '2026-11-14|10m': true, '2026-11|10h': true } } })} />)
    expect(screen.getByLabelText('trial 10m').textContent).toMatch(/✓ Won · best 5m 0s/)
    expect(screen.getByLabelText('trial 10h reward').textContent).toMatch(/^✓ /)
  })

  it('lists what stays manual, and offers a switch per automation the run has', () => {
    expect(describeManual({ automations: generateDailyChallenge('2026-11-12', '1h').automations })).toBe('Manual: tickspeed, Scale Up, Restage, Overclock')
    const game = makeGame(startDailyRun('10h', Date.now())(base()))
    wrap(<ChallengesPage game={game} />)
    fireEvent.click(screen.getByRole('tab', { name: 'open trials' }))
    fireEvent.click(screen.getByRole('button', { name: 'open trial 10h' }))
    expect(screen.getByRole('group', { name: 'Auto-buy switches' })).toBeTruthy()
    // The reset automations start paused in the 10-hour run: releasing them is the player's call.
    fireEvent.click(screen.getByRole('button', { name: 'Auto Overclock: paused' }))
    expect(game.actions.dailyPlay).toHaveBeenCalledWith('10h', 'automation', { key: 'overclock', enabled: true })
    fireEvent.click(screen.getByRole('button', { name: 'Auto Accelerate: on' }))
    expect(game.actions.dailyPlay).toHaveBeenCalledWith('10h', 'automation', { key: 'speedUp', enabled: false })
  })

  it('shows a running row with Resume, Restart / Forfeit, and confirm-guards Forfeit', () => {
    const started = startDailyRun('10m', Date.now())(base())
    // Fund the run's game (below the Purge threshold) so the first Buy button is enabled whatever the day's seeded head start is.
    const run = started.daily.runs['10m']
    const state = { ...started, daily: { ...started.daily, runs: { ...started.daily.runs, '10m': { ...run, game: { ...run.game, resources: { ...run.game.resources, base: 1e80 } } } } } }
    const game = makeGame(state)
    wrap(<ChallengesPage game={game} />)
    fireEvent.click(screen.getByRole('tab', { name: 'open trials' }))
    expect(screen.queryByRole('button', { name: 'forfeit trial 1h' })).toBeNull()
    expect(screen.getByRole('progressbar', { name: 'trial 10m progress' })).toHaveAttribute('aria-valuenow')
    expect(screen.getByLabelText('trial 10m').textContent).toMatch(/left · \d+%/)
    expect(screen.getByRole('button', { name: 'restart trial 10m' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'forfeit trial 10m' }))
    expect(game.actions.dailyForfeit).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Forfeit' }))
    expect(game.actions.dailyForfeit).toHaveBeenCalledWith('10m')
    fireEvent.click(screen.getByRole('button', { name: 'open trial 10m' }))
    expect(screen.getByLabelText('trial run 10m')).toBeTruthy()
    // The run is played on the Factory page itself, with its actions routed to the run and its pinned bar on the run's target.
    expect(screen.getByLabelText('goal progress').textContent).toContain(state.daily.runs['10m'].def.objective.label)
    expect(screen.queryByLabelText('purge progress')).toBeNull()
    fireEvent.click(screen.getAllByRole('button', { name: /^Buy.* for .*completed levels/ })[0])
    expect(game.actions.dailyPlay).toHaveBeenCalledWith('10m', 'buyTier', 'tier01')
  })
})

describe('Trials attention cues', () => {
  it('shows a NEW tab badge when untouched, then the streak', () => {
    const { unmount } = wrap(<ChallengesPage game={makeGame(base())} />)
    expect(screen.getByRole('tab', { name: 'open trials' })).toHaveAccessibleDescription('New daily trial available')
    unmount()
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    // System time is Sat 2026-11-14: daily '2026-11-14', weekly ISO '2026-W46', monthly '2026-11'.
    const state = { ...base(), daily: { runs: {}, results: { '2026-11-14': { '10m': won }, '2026-W46': { '1h': won }, '2026-11': { '10h': won } }, savers: 1 } }
    wrap(<ChallengesPage game={makeGame(state)} />)
    expect(screen.getByRole('tab', { name: 'open trials' })).toHaveAccessibleDescription('Trial streak 1')
    expect(screen.getByLabelText('trial streak').textContent).toContain('🔥 1')
    expect(screen.getByLabelText('trial streak savers').textContent).toContain('1 Streak saver')
  })

  it('opens on Trials first and lists Daily, Weekly and Monthly rows', () => {
    wrap(<ChallengesPage game={makeGame(base())} />)
    expect(screen.getAllByRole('tab').map(tab => tab.getAttribute('aria-label'))).toEqual(['open trials', 'open factory challenges'])
    expect(screen.getByRole('tab', { name: 'open trials' })).toHaveAttribute('aria-selected', 'true')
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
