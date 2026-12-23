import { describe, expect, it } from 'vitest'
import { consumeXpForLastTierTickspeed, createInitialGameState, enterChallenge, eraGame, exitChallenge, getOverclockRequirement, getPurgeGoalBits, getScaleUpRequirement, getScaleUpTargetTier, overclockGame, purgeGame, restartPurge, scaleUpGame } from './engine'
import { ERA_ELIGIBILITY_PP, MONEY_ID, TIER_DEFINITIONS } from './layers'
import { compareGroups, normalizeResetTrends, recordReset, RESET_TREND_GROUP_LIMIT, RESET_TREND_RUN_LIMIT } from './resetTrends'
import { formatRunSeconds, getResetTrends } from './stats'
import { loadGameState, saveGameState } from './storage'

const LAST_TIER = TIER_DEFINITIONS.at(-1).id
const start = () => {
  const fresh = createInitialGameState()
  return { ...fresh, intro: { ...fresh.intro, mainGameUnlocked: true } }
}
const wait = (state, seconds) => ({ ...state, purge: { ...state.purge, cycleSeconds: state.purge.cycleSeconds + seconds } })
const withLevels = (state, tierId, completed) => ({ ...state, purchaseLevels: { ...state.purchaseLevels, [tierId]: completed + 1 } })
const scaleUp = (state, seconds) => scaleUpGame(withLevels(wait(state, seconds), getScaleUpTargetTier(state).id, getScaleUpRequirement(state)))
const overclock = (state, seconds) => overclockGame(withLevels(wait(state, seconds), LAST_TIER, getOverclockRequirement(state)))
const purge = (state, seconds) => {
  const waited = wait(state, seconds)
  return purgeGame({ ...waited, resources: { ...waited.resources, [MONEY_ID]: getPurgeGoalBits(waited) } })
}
const restage = (state, seconds, xp) => {
  const waited = wait(state, seconds)
  return consumeXpForLastTierTickspeed(xp)({
    ...waited, owned: { ...waited.owned, [LAST_TIER]: 1 }, purge: { ...waited.purge, xp },
  })
}
// Purge once done and the last tier bought: every name on the card is known to the player.
const revealAll = state => ({ ...state, purge: { ...state.purge, count: Math.max(1, state.purge.count) }, purchased: { ...state.purchased, [LAST_TIER]: 1 } })
const groups = (state, kind) => state.era.resetTrends.groups[kind]

describe('reset trends', () => {
  it('groups Scale Ups by Overclock and Overclocks by Purge, timed on the Factory cycle clock', () => {
    let state = start()
    for (const seconds of [10, 20, 40]) state = scaleUp(state, seconds)
    state = overclock(state, 30)
    for (const seconds of [5, 10]) state = scaleUp(state, seconds)
    expect(groups(state, 'scaleUp')).toEqual([
      { number: 2, within: 1, count: 2, runs: [[1, 5], [2, 10]] },
      { number: 1, within: 1, count: 3, runs: [[1, 10], [2, 20], [3, 40]] },
    ])
    expect(groups(state, 'overclock')).toEqual([{ number: 1, within: null, count: 1, runs: [[1, 100]] }])

    state = purge(state, 50)
    state = overclock(state, 25)
    expect(groups(state, 'overclock').map(({ number, runs }) => [number, runs])).toEqual([[2, [[1, 25]]], [1, [[1, 100]]]])
    const view = getResetTrends(revealAll(state))
    expect(view.map(trend => trend.kind)).toEqual(['scaleUp', 'overclock'])
    expect(view[1].latest.improvement).toEqual({ text: '×4', trend: 'faster' })
    expect(view[1].groups.map(group => group.label)).toEqual(['Purge #2', 'Purge #1'])
  })

  it('groups Restages by Scale Up', () => {
    let state = start()
    for (let n = 0; n < TIER_DEFINITIONS.length; n++) state = scaleUp(state, 1)
    state = restage(state, 8, 10)
    state = restage(state, 4, 10)
    state = scaleUp(state, 3)
    state = restage(state, 2, 10)
    expect(groups(state, 'restage')).toEqual([
      { number: 12, within: 1, count: 1, runs: [[1, 2]] },
      { number: 11, within: 1, count: 2, runs: [[1, 8], [2, 4]] },
    ])
    expect(groups(state, 'scaleUp')[0].runs.at(-1)).toEqual([11, 15])
  })

  it('leaves the history alone when a reset is refused', () => {
    const state = start()
    expect(scaleUpGame(state)).toBe(state)
    expect(overclockGame(state)).toBe(state)
    expect(state.era.resetTrends).toBeUndefined()
    expect(getResetTrends(state)).toEqual([])
  })

  it('does not record Challenge resets, and resumes the paused run where it stopped', () => {
    const fresh = start()
    let state = scaleUp({
      ...fresh, autobuyers: { ...fresh.autobuyers, [TIER_DEFINITIONS[0].id]: 1 }, purge: { ...fresh.purge, count: 15 },
    }, 10)
    state = wait(state, 7)
    const history = state.era.resetTrends
    const inside = enterChallenge('F1')(state)
    expect(inside.challenges.active).toBe('F1')
    const scaled = scaleUp(inside, 99)
    expect(scaled).not.toBe(inside)
    expect(restartPurge(scaled).era.resetTrends).toBe(history)
    const back = exitChallenge(scaled)
    expect(back.era.resetTrends).toBe(history)
    expect(groups(scaleUp(back, 3), 'scaleUp')[0].runs).toEqual([[1, 10], [2, 10]])
  })

  it('starts a new group after Restart Purge and Reboot', () => {
    let state = scaleUp(start(), 10)
    state = scaleUp(restartPurge(wait(state, 5)), 4)
    expect(groups(state, 'scaleUp').map(group => group.runs)).toEqual([[[1, 4]], [[1, 10]]])
    expect(groups(state, 'scaleUp').map(group => Boolean(group.endedEarly))).toEqual([false, true])
    state = eraGame({ ...state, purge: { ...state.purge, points: ERA_ELIGIBILITY_PP } })
    state = scaleUp(state, 2)
    expect(groups(state, 'scaleUp').map(group => group.runs)).toEqual([[[1, 2]], [[1, 4]], [[1, 10]]])
  })

  it('never invents a time or a number for progress from before the history existed', () => {
    const old = { ...start(), scaleUpCount: 4, scaleUpTargetTierIndex: 4, overclockLastClaimCompletedLevels: 5, lastTierXpConsumed: 0 }
    let state = scaleUp(wait(old, 500), 10)
    state = scaleUp(state, 6)
    expect(groups(state, 'scaleUp')).toEqual([{ number: null, within: 1, count: 2, runs: [[5, null], [6, 6]] }])
    state = overclock(state, 10)
    expect(groups(state, 'overclock')).toEqual([])
    expect(getResetTrends(revealAll(state))[0].groups[0].label).toBe('Overclock')
  })

  it('caps groups and runs but keeps counting', () => {
    let trends
    for (let group = 0; group < RESET_TREND_GROUP_LIMIT + 3; group++) {
      for (let run = 0; run < RESET_TREND_RUN_LIMIT + 5; run++) trends = recordReset(trends, 'scaleUp', { clock: run, scaleUps: run })
      trends = recordReset(trends, 'cycle')
    }
    expect(trends.groups.scaleUp).toHaveLength(RESET_TREND_GROUP_LIMIT)
    expect(trends.groups.scaleUp[0].runs).toHaveLength(RESET_TREND_RUN_LIMIT)
    expect(trends.groups.scaleUp[0].count).toBe(RESET_TREND_RUN_LIMIT + 5)
  })

  it('compares only run numbers both groups timed', () => {
    const result = compareGroups({ runs: [[1, 5], [2, 10], [4, null]] }, { runs: [[1, 10], [2, 50], [3, 900], [4, 7]] })
    expect(result.runs.map(run => run.number)).toEqual([1, 2])
    expect(result.ratio).toBe(4)
    expect(compareGroups({ runs: [[1, 0]] }, { runs: [[1, 5]] }).ratio).toBeNull()
    expect(compareGroups({ runs: [[1, 5]] }, undefined).ratio).toBeNull()
  })

  it('survives a save and load, and repairs damaged history', () => {
    const state = overclock(scaleUp(start(), 12.345), 3)
    saveGameState(state)
    expect(loadGameState().era.resetTrends).toEqual(state.era.resetTrends)

    saveGameState({ ...state, era: { ...state.era, resetTrends: { groups: { scaleUp: [null, { runs: [[1, 'x'], 'bad', [0, 1]] }], overclock: 5 } } } })
    const repaired = loadGameState()
    expect(repaired.era.resetTrends).toEqual({
      ...normalizeResetTrends(null),
      groups: { restage: [], scaleUp: [{ number: null, within: null, count: 1, runs: [[1, null]] }], overclock: [] },
    })
    expect(getResetTrends(revealAll(repaired))[0].latest).toMatchObject({ average: '—', improvement: { text: '—' } })
    expect(() => scaleUp(repaired, 1)).not.toThrow()

    saveGameState(start())
    expect(loadGameState().era.resetTrends).toBeUndefined()
  })

  it.each([false, 0, '', 'x', []])('starts over from unreadable history (%j)', damaged => {
    const state = start()
    saveGameState({ ...state, era: { ...state.era, resetTrends: damaged } })
    const loaded = loadGameState()
    expect(loaded.era.resetTrends).toEqual(normalizeResetTrends(null))
    expect(groups(scaleUp(loaded, 5), 'scaleUp')[0].runs).toEqual([[1, 5]])
  })

  it('does not reopen an older group when the newest one is unreadable', () => {
    const old = { number: 1, within: 1, count: 1, runs: [[1, 9]] }
    const { open, groups: kept } = normalizeResetTrends({ open: { scaleUp: true }, groups: { scaleUp: [{ runs: 'bad' }, old] } })
    expect(open.scaleUp).toBe(false)
    expect(kept.scaleUp).toEqual([old])
  })

  it('names nothing the player has not reached', () => {
    const first = scaleUp(start(), 10)
    expect(getResetTrends(first)).toEqual([])
    const nearLast = { ...first, purchased: { ...first.purchased, [LAST_TIER]: 1 } }
    expect(getResetTrends(nearLast).map(trend => trend.kind)).toEqual(['scaleUp'])
    expect(getResetTrends(nearLast)[0].groups[0]).toMatchObject({ label: 'Overclock #1', within: null })
    const overclocked = overclock(first, 10)
    expect(getResetTrends(overclocked).map(trend => trend.kind)).not.toContain('overclock')
  })

  it('keeps one Purge number for a cycle interrupted by a Challenge win', () => {
    const fresh = start()
    let state = overclock({
      ...fresh, autobuyers: { ...fresh.autobuyers, [TIER_DEFINITIONS[0].id]: 1 }, purge: { ...fresh.purge, count: 15 },
    }, 10)
    state = enterChallenge('F1')(state)
    state = purge(state, 30)
    expect(state.challenges.active).toBeNull()
    expect(state.purge.count).toBe(16)
    state = overclock(state, 4)
    expect(groups(state, 'overclock')).toEqual([{ number: 16, within: null, count: 2, runs: [[1, 10], [2, 4]] }])
  })

  it('tells an abandoned Purge from the one that reuses its number', () => {
    const state = overclock(restartPurge(overclock(start(), 50)), 25)
    expect(getResetTrends(revealAll(state)).at(-1).groups.map(({ label, within }) => [label, within]))
      .toEqual([['Purge #1', null], ['Purge #1', 'ended early']])
  })

  it('lists unmatched runs too', () => {
    let state = start()
    for (const seconds of [10, 20]) state = scaleUp(state, seconds)
    state = scaleUp(overclock(state, 5), 5)
    const { latest } = getResetTrends(revealAll(state)).find(trend => trend.kind === 'scaleUp')
    expect(latest.matched).toBe(1)
    expect(latest.runs.map(({ number, time, earlier, improvement }) => [number, time, earlier, improvement.text]))
      .toEqual([[1, '5s', '10s', '×2'], [2, '—', '20s', '—']])
  })

  it('formats short runs with a decimal', () => {
    expect([null, 0, 0.01, 3.44, 59.96, 75.4].map(formatRunSeconds)).toEqual(['—', '0s', '<0.1s', '3.4s', '1m 0s', '1m 15s'])
  })
})
