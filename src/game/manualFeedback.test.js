import { describe, expect, test } from 'vitest'
import {
  combineIntroByte, createInitialGameState, eraGame, purgeGame, tickGame,
} from './engine'
import { ERA_ELIGIBILITY_PP, INTRO_BYTE_COMBINE_COST, PURGE_THRESHOLD } from './layers'
import { clearManualFeedback, clearTierBalanceFeedback, getManualProductionPause, MANUAL_FEEDBACK, TIER_BALANCE_FEEDBACK, withManualFeedback, withTierBalanceFeedback } from './manualFeedback'

const apply = (id, action, state, context = {}) => withManualFeedback(id, action, { at: 1000, visible: true, ...context })(state)
const purgeReady = (overrides = {}) => {
  const state = createInitialGameState()
  return { ...state, intro: { ...state.intro, mainGameUnlocked: true, byteCreated: true, capacity: 8192 }, resources: { base: PURGE_THRESHOLD }, ...overrides }
}

describe('significant manual feedback', () => {
  test('failed, hidden, and engine-only actions are silent', () => {
    const empty = createInitialGameState()
    expect(apply('compile', combineIntroByte, empty)).toBe(empty)
    expect(apply('purge', purgeGame, purgeReady(), { visible: false })[MANUAL_FEEDBACK]).toBeUndefined()
    expect(purgeGame(purgeReady())[MANUAL_FEEDBACK]).toBeUndefined()
  })

  test('the manual Purge that enables automation still plays, then automation owns feedback', () => {
    const state = purgeReady()
    const lastManual = apply('purge', purgeGame, { ...state, purge: { ...state.purge, count: 127 } })
    expect(lastManual.autoPurge).not.toBeNull()
    expect(lastManual[MANUAL_FEEDBACK].id).toBe('purge')
    expect(lastManual[MANUAL_FEEDBACK].scope).toBeUndefined()
    const next = purgeReady({ autoPurge: 1, purge: { ...state.purge, count: 128 } })
    expect(apply('purge', purgeGame, next)[MANUAL_FEEDBACK]).toBeUndefined()
    expect(apply('purge', purgeGame, { ...next, autoPurgeEnabled: false })[MANUAL_FEEDBACK].id).toBe('purge')
  })

  test.each([['scaleUp', 'autoScaleUp', 'autoScaleUpEnabled'], ['overclock', 'autoOverclock', 'autoOverclockEnabled']])(
    '%s gates feedback on its own automation switch',
    (id, availability, enabled) => {
      const state = { ...createInitialGameState(), [availability]: true }
      const change = before => ({ ...before, test: 1 })
      expect(apply(id, change, state)[MANUAL_FEEDBACK]).toBeUndefined()
      expect(apply(id, change, { ...state, [enabled]: false })[MANUAL_FEEDBACK].id).toBe(id)
    },
  )

  test('first Compile commits immediately, and only its new passive source pauses', () => {
    const state = createInitialGameState()
    const ready = { ...state, intro: { ...state.intro, bits: INTRO_BYTE_COMBINE_COST } }
    const compiled = apply('compile', combineIntroByte, ready)
    expect(compiled.intro.byteCreated).toBe(true)
    expect(getManualProductionPause(compiled, 1020, true)).toBe('compile')
    expect(getManualProductionPause(compiled, 1780, true)).toBeNull()
    expect(getManualProductionPause(compiled, 1020, false)).toBeNull()
    expect(tickGame(1, 1, { productionPause: 'compile' })(compiled).intro.bits).toBe(compiled.intro.bits)
    expect(tickGame(1)(compiled).intro.bits).toBeGreaterThan(compiled.intro.bits)
    expect(tickGame(1, 1, { productionPause: 'compile', isActivePlay: false })(compiled).intro.bits).toBeGreaterThan(compiled.intro.bits)
    expect(clearManualFeedback(compiled).intro).toBe(compiled.intro)
    expect(JSON.parse(JSON.stringify(compiled))[MANUAL_FEEDBACK]).toBeUndefined()
  })

  test('first Purge freezes Factory production and progression clocks while Foundry keeps producing', () => {
    const result = apply('purge', purgeGame, purgeReady())
    expect(getManualProductionPause(result, 1010, true)).toBe('factory')
    const prior = { ...result, intro: { ...createInitialGameState().intro, byteCreated: true, mainGameUnlocked: true, bits: 0 }, owned: { ...result.owned, tier01: 100 } }
    const next = tickGame(1, 1, { productionPause: 'factory' })(prior)
    expect(next.intro.bits).toBeGreaterThan(0)
    expect(next.resources).toEqual(prior.resources)
    expect(next.purge.cycleSeconds).toBe(prior.purge.cycleSeconds)
    expect(tickGame(1)(prior).resources.base).toBeGreaterThan(prior.resources.base)
  })

  test('first Reboot can pause presentation; Reduce Motion commits without a pause', () => {
    const state = createInitialGameState()
    const ready = { ...state, purge: { ...state.purge, points: ERA_ELIGIBILITY_PP } }
    const result = apply('reboot', eraGame, ready)
    expect(result.era.count).toBe(1)
    expect(result[MANUAL_FEEDBACK].beats.map(b => b.at)).toEqual([0, 750])
    expect(getManualProductionPause(result, 2000, true)).toBe('reboot')
    const reduced = apply('reboot', eraGame, ready, { reducedMotion: true })
    expect(reduced.era.count).toBe(1)
    expect(reduced[MANUAL_FEEDBACK].beats).toHaveLength(1)
    expect(getManualProductionPause(reduced, 1020, true)).toBeNull()
  })
})


describe('tier balance feedback', () => {
  const balance = (tier01, tier10 = 0, base = 0) => ({ resources: { tier01, tier10, base } })

  test('only zero-to-positive Factory balances count, and simultaneous tiers share one marker', () => {
    const first = withTierBalanceFeedback(balance(0), balance(5, 1), 10)
    expect(first[TIER_BALANCE_FEEDBACK].cue).toEqual({ at: 10, sharesTap: false })
    expect(withTierBalanceFeedback(first, balance(6, 1), 20)[TIER_BALANCE_FEEDBACK]).toBeUndefined()
    expect(withTierBalanceFeedback(first, balance(0), 20)[TIER_BALANCE_FEEDBACK]).toBeUndefined()
    expect(withTierBalanceFeedback(balance(0), balance(0, 0, 42), 20)[TIER_BALANCE_FEEDBACK]).toBeUndefined()
    expect(withTierBalanceFeedback(balance(0), balance(2), 30, true)[TIER_BALANCE_FEEDBACK].cue)
      .toEqual({ at: 30, sharesTap: true })
    expect(clearTierBalanceFeedback(first)[TIER_BALANCE_FEEDBACK]).toBeUndefined()
    expect(JSON.parse(JSON.stringify(first))).toEqual(balance(5, 1))
  })

  test('rapid repeats stay quiet until three seconds have passed since the last refill', () => {
    const initial = withTierBalanceFeedback(balance(0), balance(1), 10)
    const refill = (state, at, tier10 = 0) => withTierBalanceFeedback(
      { ...state, resources: balance(0, 0).resources },
      { ...state, resources: balance(1, tier10).resources },
      at,
    )
    const rapid = refill(initial, 1010)
    const stillRapid = refill(rapid, 4009)
    expect(rapid[TIER_BALANCE_FEEDBACK].cue).toBe(initial[TIER_BALANCE_FEEDBACK].cue)
    expect(stillRapid[TIER_BALANCE_FEEDBACK].cue).toBe(initial[TIER_BALANCE_FEEDBACK].cue)
    expect(refill(stillRapid, 7009)[TIER_BALANCE_FEEDBACK].cue.at).toBe(7009)
    // A different tier's first refill still counts while tier 01 is in a burst.
    expect(refill(stillRapid, 4010, 1)[TIER_BALANCE_FEEDBACK].cue.at).toBe(4010)
  })

  test('a visible Sprint starts a separate quiet period from the main Factory', () => {
    const factory = withTierBalanceFeedback(balance(0), balance(1), 10)
    const sprint = withTierBalanceFeedback(factory, factory, 20, false, balance(0), balance(1), 'sprint:daily:20')
    expect(sprint[TIER_BALANCE_FEEDBACK].cue.at).toBe(20)
  })

})
