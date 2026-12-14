import { describe, expect, it } from 'vitest'
import {
  buyScaleUpHeadStart, createInitialGameState, enterChallenge, eraGame, exitChallenge,
  getScaleUpHeadStartCost, getScaleUpRequirement, getScaleUpTargetTier,
  overclockGame, purgeGame, restartPurge, scaleUpGame,
} from './engine.js'
import { CHALLENGE_DEFINITIONS, ERA_ELIGIBILITY_PP, MONEY_ID, PURGE_THRESHOLD, TIER_DEFINITIONS } from './layers.js'
import { restoreStoredState, serializeSaveForExport } from './storage.js'

const ready = (points = 100) => {
  const state = createInitialGameState()
  return { ...state, intro: { ...state.intro, mainGameUnlocked: true }, purge: { ...state.purge, count: 1, points } }
}
const money = (state, bits) => ({ ...state, resources: { ...state.resources, [MONEY_ID]: bits } })
const level = (state, id, raw) => ({ ...state, purchaseLevels: { ...state.purchaseLevels, [id]: raw } })

describe('Scale Up Head Start', () => {
  it('buys each level in order, multiplies the price by ten, and caps at ten', () => {
    expect(buyScaleUpHeadStart(ready(29)).scaleUpHeadStartLevel).toBe(0)
    let state = ready(33_333_333_330)
    for (let n = 0; n < 10; n++) {
      expect(getScaleUpHeadStartCost(state)).toBe(30 * 10 ** n)
      const prev = state
      state = buyScaleUpHeadStart(state)
      expect(state.scaleUpHeadStartLevel).toBe(n + 1)
      expect(state.purge.points).toBe(prev.purge.points - 30 * 10 ** n)
      expect(state.scaleUpCount).toBe(0)
      expect(state.owned).toBe(prev.owned)
    }
    expect(state.purge.points).toBe(0)
    expect(getScaleUpHeadStartCost(state)).toBeNull()
    expect(buyScaleUpHeadStart(state)).toBe(state)
  })

  it.each([1, 2, 3, 9, 10])('matches %i real Scale Up claims after Purge', count => {
    const baseline = ready()
    let actualClaims = baseline
    for (let i = 0; i < count; i++) {
      actualClaims = scaleUpGame(level(actualClaims, getScaleUpTargetTier(actualClaims).id, getScaleUpRequirement(actualClaims) + 1))
    }
    const after = purgeGame(money({ ...baseline, scaleUpHeadStartLevel: count }, PURGE_THRESHOLD))
    expect(after.purge.count).toBe(2)
    expect(after.purge.points).toBe(101)
    expect(after.scaleUpCount).toBe(count)
    expect(after.scaleUpTargetTierIndex).toBe(actualClaims.scaleUpTargetTierIndex)
    expect(after.scaleUpTierCounts).toEqual(actualClaims.scaleUpTierCounts)
    expect(after.everUnlockedTierIds).toEqual(actualClaims.everUnlockedTierIds)
    expect(after.purchaseLevels).toEqual(baseline.purchaseLevels)
    expect(getScaleUpRequirement(after)).toBe(count === 10 ? 6 : 3)
  })

  it('preserves ownership through Scale Up and reapplies after Overclock, Restart and Reboot', () => {
    const base = { ...ready(ERA_ELIGIBILITY_PP), scaleUpHeadStartLevel: 2 }
    const restarted = restartPurge(base)
    const afterScale = scaleUpGame(level(restarted, getScaleUpTargetTier(restarted).id, 4))
    expect(afterScale.scaleUpCount).toBe(3)
    const overclocked = overclockGame(level(afterScale, TIER_DEFINITIONS.at(-1).id, 6))
    expect(overclocked.overclockLastClaimCompletedLevels).toBe(5)
    const rebooted = eraGame(base)
    expect(rebooted.era.count).toBe(1)
    for (const state of [restarted, overclocked, rebooted]) {
      expect(state.scaleUpHeadStartLevel).toBe(2)
      expect(state.scaleUpCount).toBe(2)
    }
  })

  it('starts challenges from baseline and restores the live Scale Ups, not a new head start, on return', () => {
    const id = CHALLENGE_DEFINITIONS[0].id
    const base = ready()
    const state = { ...base, scaleUpHeadStartLevel: 2, scaleUpCount: 3, scaleUpTargetTierIndex: 3,
      challenges: { ...base.challenges, completed: { [id]: true } } }
    const run = enterChallenge(id)(state)
    expect(run.challenges.active).toBe(id)
    expect(run.scaleUpCount).toBe(0)
    expect(restartPurge(run).scaleUpCount).toBe(0)
    expect(buyScaleUpHeadStart(run)).toBe(run)
    expect(exitChallenge(run).scaleUpCount).toBe(3)
    expect(exitChallenge(run).scaleUpTargetTierIndex).toBe(3)
    expect(purgeGame(money(run, PURGE_THRESHOLD)).scaleUpCount).toBe(3)
  })

  it('defaults older saves and clamps saved levels without reapplying on reload', () => {
    expect(restoreStoredState(serializeSaveForExport({ intro: {} })).scaleUpHeadStartLevel).toBe(0)
    const loaded = restoreStoredState(serializeSaveForExport({ ...ready(), scaleUpHeadStartLevel: 15 }))
    expect(loaded.scaleUpHeadStartLevel).toBe(10)
    expect(loaded.scaleUpCount).toBe(0)
  })
})
