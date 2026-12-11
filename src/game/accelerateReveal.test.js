import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import {
  buyGlobalTickspeedMultiplier, createInitialGameState, exitChallenge, getGlobalTickspeedMultiplierCost,
  isGlobalTickspeedMultiplierUnlocked, restartPurge, tickGame,
} from 'game/engine'
import { mergeGuides } from 'game/guides'
import { ACHIEVEMENTS_FEATURE, BITS_PER_BYTE, MONEY_ID } from 'game/layers'

let prior
beforeEach(() => { prior = ACHIEVEMENTS_FEATURE.enabled; ACHIEVEMENTS_FEATURE.enabled = true })
afterEach(() => { ACHIEVEMENTS_FEATURE.enabled = prior })

const factory = (bytes, extra = {}) => {
  const state = createInitialGameState()
  return {
    ...state,
    intro: { ...state.intro, mainGameUnlocked: true, byteCreated: true },
    resources: { ...state.resources, [MONEY_ID]: bytes * BITS_PER_BYTE },
    ...extra,
  }
}

describe('Accelerate reveal and price', () => {
  test('records the reveal when production crosses 1,000 B, then preserves it across restart and reload', () => {
    const below = factory(999.875, { owned: { tier01: 1 } })
    expect(isGlobalTickspeedMultiplierUnlocked(below)).toBe(false)
    const reached = tickGame(1)(below)
    expect(reached.resources[MONEY_ID]).toBeGreaterThanOrEqual(8000)
    expect(reached.guides.accelerateRevealed).toBe(true)
    const restarted = restartPurge(reached)
    expect(restarted.resources[MONEY_ID]).toBeLessThan(8000)
    expect(isGlobalTickspeedMultiplierUnlocked(restarted)).toBe(true)
    expect(isGlobalTickspeedMultiplierUnlocked(mergeGuides(createInitialGameState(), restarted.guides))).toBe(true)
  })

  test('buying level 10 earns the discount right away; the next cycle starts at 10 B', () => {
    const before = factory(1e12, { globalTickspeedMultiplier: 9 })
    expect(getGlobalTickspeedMultiplierCost(before)).toBe(1e12)
    const after = buyGlobalTickspeedMultiplier(before)
    expect(after.globalTickspeedMultiplier).toBe(10)
    expect(after.resources[MONEY_ID]).toBe(0)
    expect(after.achievements.earned.megahertzMyth).toBe(true)
    expect(getGlobalTickspeedMultiplierCost(after)).toBe(1e11)
    const nextCycle = restartPurge(after)
    expect(getGlobalTickspeedMultiplierCost(nextCycle)).toBe(10)
    const funded = { ...nextCycle, resources: { ...nextCycle.resources, [MONEY_ID]: 80 } }
    expect(buyGlobalTickspeedMultiplier(funded).resources[MONEY_ID]).toBe(0)
  })

  test('an achievement earned in a regular Factory challenge still belongs to the same save', () => {
    const state = factory(1e10, { purchaseLevels: { tier01: 2 }, globalTickspeedMultiplier: 9 })
    const challenge = { ...state, challenges: { ...state.challenges, active: 'F1' } }
    const upgraded = buyGlobalTickspeedMultiplier(challenge)
    expect(upgraded.globalTickspeedMultiplier).toBe(10)
    const finished = exitChallenge(tickGame(0.1)(upgraded))
    expect(finished.achievements.earned.megahertzMyth).toBe(true)
    expect(getGlobalTickspeedMultiplierCost(finished)).toBe(10)
  })

  test.each(['Sprint', 'Factory challenge'])('keeps the %s starting balance rule and price', mode => {
    const state = factory(10, { purchaseLevels: { tier01: 2 } })
    const isolated = mode === 'Sprint' ? { ...state, runLevers: {} }
      : { ...state, challenges: { ...state.challenges, active: 'F1' } }
    expect(isGlobalTickspeedMultiplierUnlocked(isolated)).toBe(true)
    expect(getGlobalTickspeedMultiplierCost(isolated)).toBe(10)
    expect(buyGlobalTickspeedMultiplier(isolated).globalTickspeedMultiplier).toBe(1)
  })
})
