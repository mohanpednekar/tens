import { describe, expect, it } from 'vitest'
import {
  buyFactoryTuning, createInitialGameState, getChallengeClockSpeedStep,
  getOverclockMultiplier, getOverclockTunedBase, getScaleUpStepMultiplier, getTierScaleUpMultiplier,
  purgeGame,
} from './engine.js'
import { getFactoryTuningCost, normalizeFactoryTuning } from './factoryTuning.js'
import { MONEY_ID, PURGE_THRESHOLD } from './layers.js'
import { restoreStoredState, serializeSaveForExport } from './storage.js'

const ready = (points = 0) => {
  const base = createInitialGameState()
  return { ...base, purge: { ...base.purge, count: 1, points } }
}

describe('Factory tuning', () => {
  it('does not change the stock multipliers or let a new player purchase it', () => {
    const fresh = createInitialGameState()
    expect(getScaleUpStepMultiplier(fresh)).toBe(2)
    expect(getOverclockMultiplier(3)).toBeCloseTo(1.1 ** 3)
    const beforePurge = { ...fresh, purge: { ...fresh.purge, points: 100 } }
    expect(buyFactoryTuning('scaleUp')(beforePurge)).toBe(beforePurge)
  })

  it('spends PP, adds 0.5 to each Scale Up step and survives Purge and reload', () => {
    const short = ready(9)
    expect(buyFactoryTuning('scaleUp')(short)).toBe(short)
    let state = buyFactoryTuning('scaleUp')(ready(140))
    expect(state.purge.points).toBe(130)
    expect(getScaleUpStepMultiplier(state)).toBe(2.5)
    expect(getTierScaleUpMultiplier({ ...state, scaleUpTierCounts: { tier01: 2 } }, 'tier01')).toBe(6.25)
    state = buyFactoryTuning('scaleUp')(state)
    expect(getScaleUpStepMultiplier(state)).toBe(3)
    const purged = purgeGame({ ...state, resources: { ...state.resources, [MONEY_ID]: PURGE_THRESHOLD } })
    expect(purged.purge.count).toBe(2)
    expect(purged.factoryTuning.scaleUp).toBe(2)
    expect(restoreStoredState(serializeSaveForExport(purged)).factoryTuning.scaleUp).toBe(2)
  })

  it('has exactly six Scale Up purchases and caps at ×5', () => {
    let s = ready(2e10)
    for (let level = 0; level < 6; level++) {
      const before = s.purge.points
      expect(getFactoryTuningCost(s, 'scaleUp')).toBe(10 * 10 ** level)
      s = buyFactoryTuning('scaleUp')(s)
      expect(s.purge.points).toBe(before - 10 * 10 ** level)
      expect(getScaleUpStepMultiplier(s)).toBe(2.5 + 0.5 * level)
    }
    expect(buyFactoryTuning('scaleUp')(s)).toBe(s)
  })

  it('advances Overclock from ×1.10 to exactly ×1.20 and never charges at cap', () => {
    let s = ready(1e11)
    for (let level = 0; level < 10; level++) {
      const cost = 30 * 10 ** level
      const before = s.purge.points
      expect(getFactoryTuningCost(s, 'overclock')).toBe(cost)
      s = buyFactoryTuning('overclock')(s)
      expect(s.purge.points).toBe(before - cost)
      expect(getOverclockTunedBase(s.factoryTuning.overclock)).toBe((111 + level) / 100)
    }
    expect(getFactoryTuningCost(s, 'overclock')).toBeNull()
    expect(buyFactoryTuning('overclock')(s)).toBe(s)
    expect(getChallengeClockSpeedStep({ ...s, overclockLastClaimCompletedLevels: 3 })).toBeCloseTo(0.01 * 1.2 ** 3)
  })

  it('does not let normal purchases leak into isolated play and sanitizes old saves', () => {
    const s = { ...ready(1000), factoryTuning: { scaleUp: 2, overclock: 3 }, overclockLastClaimCompletedLevels: 3 }
    const isolated = { ...s, runPeaks: {} }
    expect(getScaleUpStepMultiplier(isolated)).toBe(2)
    expect(getChallengeClockSpeedStep(isolated)).toBeCloseTo(0.01 * 1.1 ** 3)
    expect(buyFactoryTuning('scaleUp')(isolated)).toBe(isolated)
    expect(normalizeFactoryTuning({})).toEqual({ scaleUp: 0, overclock: 0 })
    expect(normalizeFactoryTuning({ factoryTuning: { scaleUp: -1, overclock: 999 } })).toEqual({ scaleUp: 0, overclock: 10 })
  })
})
