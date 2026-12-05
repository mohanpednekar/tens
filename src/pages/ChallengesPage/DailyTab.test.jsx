import { fireEvent, render, screen, within } from '@testing-library/react'
import { ThemeProvider } from 'theme'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { generateDailyChallenge, setDailyAutoPause, startDailyRun } from 'game/dailyChallenges'
import { createInitialGameState } from 'game/engine'
import { DAILY_CHALLENGES_FEATURE } from 'game/layers'
import { describeManual, formatReset, getChallengeTraits } from './DailyTab'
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
  localStorage.clear()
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
    expect(screen.getByLabelText('trial rewards to claim').textContent).toContain('🎁 1 Cell')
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

  it('lists three compact cards and only starts a run from its details', () => {
    const game = makeGame(base())
    wrap(<ChallengesPage game={game} />)
    fireEvent.click(screen.getByRole('tab', { name: 'open trials' }))
    for (const id of ['10m', '1h', '10h']) expect(screen.getByLabelText(`trial ${id}`)).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'start trial 1h' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'open trial 1h' }))
    expect(game.actions.dailyStart).not.toHaveBeenCalled()
    fireEvent.click(within(screen.getByRole('dialog', { name: 'Weekly Trial' })).getByRole('button', { name: 'start trial 1h' }))
    expect(game.actions.dailyStart).toHaveBeenCalledWith('1h')
  })

  it('keeps full conditions in the same details sheet before and inside a run', () => {
    const started = startDailyRun('10m', Date.now())(base())
    const def = started.daily.runs['10m'].def
    expect(def.conditions.length).toBeGreaterThan(0)
    const { rerender } = wrap(<ChallengesPage game={makeGame(base())} />)
    expect(screen.queryByLabelText('trial 10m conditions')).toBeNull()
    const open = screen.getByRole('button', { name: 'open trial 10m' })
    open.focus()
    fireEvent.click(open)
    const before = screen.getByRole('dialog', { name: 'Daily Trial' })
    expect(within(before).getByText(def.objective.label)).toBeTruthy()
    expect(within(before).getByLabelText('trial 10m conditions')).toHaveTextContent(def.conditions[0])
    fireEvent(before, new Event('cancel', { cancelable: true }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(open).toHaveFocus()

    rerender(<ThemeProvider mode="dark"><ChallengesPage game={makeGame(started)} /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'trial 10m details' }))
    expect(screen.getByLabelText('trial 10m conditions')).toHaveTextContent(def.conditions[0])
    fireEvent.click(screen.getByRole('button', { name: 'Close Trial details' }))
    fireEvent.click(screen.getByRole('button', { name: 'continue trial 10m' }))
    const inRun = screen.getByLabelText('trial run 10m')
    expect(within(inRun).queryByText(def.conditions[0])).toBeNull()
    fireEvent.click(within(inRun).getByRole('button', { name: 'trial 10m details' }))
    expect(screen.getByLabelText('trial 10m conditions')).toHaveTextContent(def.conditions[0])
    expect(screen.queryByRole('button', { name: 'start trial 10m' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Close Trial details' }))
    expect(screen.getByLabelText('trial run 10m')).toBeTruthy()
  })

  it('does not pass the details dialog cancellation to an enclosing overlay', () => {
    const onCancel = vi.fn()
    wrap(<dialog open onCancel={onCancel}><ChallengesPage game={makeGame(base())} /></dialog>)
    fireEvent.click(screen.getByRole('button', { name: 'open trial 10m' }))
    const sheet = screen.getByRole('dialog', { name: 'Daily Trial' })
    fireEvent(sheet, new Event('cancel', { cancelable: true, bubbles: true }))
    expect(screen.queryByRole('dialog', { name: 'Daily Trial' })).toBeNull()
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

  it('flashes an unopened Trial\'s Open button until its details are opened this period', () => {
    const animation = () => getComputedStyle(screen.getByRole('button', { name: 'open trial 10m' })).animationName
    const { unmount } = wrap(<ChallengesPage game={makeGame(base())} />)
    expect(animation()).not.toBe('none')
    expect(animation()).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'open trial 10m' }))
    expect(animation()).toBe('none')
    expect(getComputedStyle(screen.getByRole('button', { name: 'open trial 1h' })).animationName).not.toBe('none')
    unmount()
    const again = wrap(<ChallengesPage game={makeGame(base())} />)
    expect(animation()).toBe('none')
    again.unmount()
    vi.setSystemTime(new Date('2026-11-15T12:00:00Z'))
    wrap(<ChallengesPage game={makeGame(base())} />)
    expect(animation()).not.toBe('none')
  })

  it('shows each reset and available reward up front without repeating the unplayed status', () => {
    wrap(<ChallengesPage game={makeGame(base())} />)
    expect(screen.getByLabelText('trial 10h reward').textContent).toBe('🎁 1 Checkpoint')
    expect(screen.getByLabelText('trial 10m reset')).toHaveTextContent('Resets in 12h 0m')
    expect(screen.getByLabelText('trial 1h reset')).toHaveTextContent('Resets in 1d 12h')
    expect(screen.getByLabelText('trial 10h reset')).toHaveTextContent('Resets in 16d 12h')
    expect(screen.getByLabelText('trial 10m')).not.toHaveTextContent(/not played/i)
  })

  it('offers a reattempt on every settled Trial tile', () => {
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    const lost = { won: false, lastOutcome: 'lost' }
    const game = makeGame({ ...base(), daily: { runs: {}, results: { '2026-11-14': { '10m': won }, '2026-W46': { '1h': lost } } } })
    wrap(<ChallengesPage game={game} />)
    expect(screen.queryByRole('button', { name: 'reattempt trial 10h' })).toBeNull()
    expect(screen.getByRole('button', { name: 'reattempt trial 1h' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'reattempt trial 10m' }))
    expect(game.actions.dailyStart).toHaveBeenCalledWith('10m')
  })

  it('shows a result on the tile and keeps the reward and Replay in Details', () => {
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    const game = makeGame({ ...base(), daily: { runs: {}, results: { '2026-11-14': { '10m': won }, '2026-11': { '10h': won } }, rewarded: { '2026-11-14|10m': true, '2026-11|10h': true } } })
    wrap(<ChallengesPage game={game} />)
    expect(screen.getByLabelText('trial 10m')).toHaveTextContent('✓ Won · best 5m 0s')
    expect(screen.getByLabelText('trial 10m reset')).toHaveTextContent(/^Resets in/)
    expect(screen.queryByLabelText('trial 10h reward')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'trial 10h details' }))
    const sheet = within(screen.getByRole('dialog', { name: 'Monthly Trial' }))
    expect(sheet.getByText('✓ 🎁 1 Checkpoint')).toBeTruthy()
    fireEvent.click(sheet.getByRole('button', { name: 'replay trial 10h' }))
    expect(game.actions.dailyStart).toHaveBeenCalledWith('10h')
  })

  it('lists what stays manual, and offers a switch per automation the run has', () => {
    expect(describeManual({ automations: generateDailyChallenge('2026-11-12', '1h').automations })).toBe('Manual: tickspeed, Scale Up, Restage, Overclock')
    const game = makeGame(startDailyRun('10h', Date.now())(base()))
    wrap(<ChallengesPage game={game} />)
    fireEvent.click(screen.getByRole('tab', { name: 'open trials' }))
    fireEvent.click(screen.getByRole('button', { name: 'continue trial 10h' }))
    expect(screen.getByRole('group', { name: 'Auto-buy switches' })).toBeTruthy()
    // The reset automations start paused in the 10-hour run: releasing them is the player's call.
    fireEvent.click(screen.getByRole('button', { name: 'Auto Overclock: paused' }))
    expect(game.actions.dailyPlay).toHaveBeenCalledWith('10h', 'automation', { key: 'overclock', enabled: true })
    fireEvent.click(screen.getByRole('button', { name: 'Auto Accelerate: on' }))
    expect(game.actions.dailyPlay).toHaveBeenCalledWith('10h', 'automation', { key: 'speedUp', enabled: false })
  })

  it('shows live progress and Resume, with Restart and confirm-guarded Forfeit only in Details', () => {
    const started = startDailyRun('10m', Date.now())(base())
    // Fund the run's game (below the Purge threshold) so the first Buy button is enabled whatever the day's seeded head start is.
    const run = started.daily.runs['10m']
    const state = { ...started, daily: { ...started.daily, runs: { ...started.daily.runs, '10m': { ...run, game: { ...run.game, resources: { ...run.game.resources, base: 1e80 } } } } } }
    const game = makeGame(state)
    wrap(<ChallengesPage game={game} />)
    fireEvent.click(screen.getByRole('tab', { name: 'open trials' }))
    expect(screen.queryByRole('button', { name: 'forfeit trial 1h' })).toBeNull()
    expect(screen.getByRole('progressbar', { name: 'trial 10m progress' })).toHaveAttribute('aria-valuenow')
    expect(screen.getByLabelText('trial 10m').textContent).toMatch(/\d+% · .*left/)
    expect(screen.getByLabelText('trial 10m reset')).toHaveTextContent(/^Resets in/)
    expect(screen.queryByRole('button', { name: 'restart trial 10m' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'trial 10m details' }))
    expect(screen.getByRole('button', { name: 'restart trial 10m' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'forfeit trial 10m' }))
    expect(game.actions.dailyForfeit).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Forfeit' }))
    expect(game.actions.dailyForfeit).toHaveBeenCalledWith('10m')
    fireEvent.click(screen.getByRole('button', { name: 'continue trial 10m' }))
    expect(screen.getByLabelText('trial run 10m')).toBeTruthy()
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
    wrap(<ChallengesPage game={game} />)
    expect(screen.getByLabelText('trial 10m')).toHaveTextContent('Paused')
    expect(screen.queryByRole('button', { name: 'continue trial 10m' })).toBeNull()
    expect(screen.getByRole('button', { name: 'resume trial 10m' })).toBeTruthy()
    // Auto-pause is per Trial: its Switch lives in that Trial's details, not on the list.
    expect(screen.queryByRole('button', { name: /^Auto-pause/ })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'trial 10m details' }))
    const toggle = screen.getByRole('button', { name: 'Auto-pause trial 10m' })
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(toggle)
    expect(game.actions.setTrialAutoPause).toHaveBeenCalledWith('10m', false)
    fireEvent.click(screen.getByRole('button', { name: 'Close Trial details' }))
    fireEvent.click(screen.getByRole('button', { name: 'resume trial 10m' }))
    expect(game.actions.setTrialViewing).toHaveBeenCalledWith('10m', true)
  })

  it('rejects a Restart confirmation after the period rolls over, while retaining Forfeit', () => {
    vi.setSystemTime(new Date('2026-11-14T23:59:58Z'))
    const game = makeGame(startDailyRun('10m', Date.now())(base()))
    wrap(<ChallengesPage game={game} />)
    fireEvent.click(screen.getByRole('button', { name: 'trial 10m details' }))
    fireEvent.click(screen.getByRole('button', { name: 'restart trial 10m' }))
    vi.setSystemTime(new Date('2026-11-15T00:00:01Z'))
    fireEvent.click(screen.getByRole('button', { name: 'Restart' }))
    expect(game.actions.dailyRestart).not.toHaveBeenCalled()
    expect(within(screen.getByRole('dialog', { name: 'Daily Trial' })).getByRole('status')).toHaveTextContent('finish the Trial or forfeit it')
    expect(screen.queryByRole('button', { name: 'restart trial 10m' })).toBeNull()
    expect(screen.getByRole('button', { name: 'forfeit trial 10m' })).toBeTruthy()
  })

  it('keeps a sheet open with the recorded outcome when its live Trial ends', () => {
    const started = startDailyRun('10m', Date.now())(base())
    const { rerender } = wrap(<ChallengesPage game={makeGame(started)} />)
    fireEvent.click(screen.getByRole('button', { name: 'continue trial 10m' }))
    fireEvent.click(screen.getByRole('button', { name: 'trial 10m details' }))
    const finished = { ...started, daily: { ...started.daily, runs: {}, results: { '2026-11-14': { '10m': { lastOutcome: 'expired' } } } } }
    rerender(<ThemeProvider mode="dark"><ChallengesPage game={makeGame(finished)} /></ThemeProvider>)
    const sheet = within(screen.getByRole('dialog', { name: 'Daily Trial' }))
    expect(sheet.getByText('Expired')).toBeTruthy()
    expect(sheet.queryByRole('button', { name: 'forfeit trial 10m' })).toBeNull()
    expect(sheet.getByRole('button', { name: 'replay trial 10m' })).toBeTruthy()
  })
})

describe('Trials attention cues', () => {
  it('shows a NEW tab badge only while untouched; the streak and Checkpoint bonuses stay on the Trials page', () => {
    const { unmount } = wrap(<ChallengesPage game={makeGame(base())} />)
    expect(screen.getByRole('tab', { name: 'open trials' })).toHaveAccessibleDescription('New daily trial available')
    unmount()
    const won = { won: true, lastOutcome: 'won', bestSeconds: 300 }
    // System time is Sat 2026-11-14: daily '2026-11-14', weekly ISO '2026-W46', monthly '2026-11'.
    const state = { ...base(), daily: { runs: {}, results: { '2026-11-14': { '10m': won }, '2026-W46': { '1h': won }, '2026-11': { '10h': won } }, checkpoints: 1 } }
    wrap(<ChallengesPage game={makeGame(state)} />)
    const tab = screen.getByRole('tab', { name: 'open trials' })
    expect(tab).not.toHaveAttribute('aria-describedby')
    expect(tab.textContent).toBe('🏆Trials')
    expect(screen.getByLabelText('trial streak').textContent).toBe('🔥 Streak 1 (+1% speed) · Next Checkpoint 1/10')
    expect(screen.getByLabelText('trial checkpoint bonus').textContent).toBe('📍 1 Checkpoint (+2% speed)')
    expect(screen.queryByLabelText('trial checkpoints')).toBeNull()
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
