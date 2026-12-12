import { describe, expect, it } from 'vitest'
import { createInitialGameState } from '../../../src/game/engine.js'
import { MONEY_ID, PURGE_THRESHOLD } from '../../../src/game/layers.js'
import { createRebootEstimate, REBOOT_STRATEGIES } from './reboot-estimator.mjs'

describe('Reboot estimator', () => {
  it('is immediately done from a save with enough unspent PP', () => {
    const state = createInitialGameState()
    state.purge.points = 1e100
    const estimate = createRebootEstimate({ state }).advance()
    expect(estimate).toMatchObject({ status: 'reached', etaGameSeconds: 0, target: 1e100, elapsedGameSeconds: 0 })
  })

  it('reports a bound from the current finite payout ceiling, not a guessed finish date', () => {
    const estimate = createRebootEstimate({ maxGameSeconds: 1 }).advance(2)
    expect(estimate.optimisticMinimumPurges).toBeCloseTo(3.2890617546674108e69)
    expect(estimate.etaGameSeconds).toBeNull()
  })

  it('counts a real Purge and never writes to the input save', () => {
    const state = createInitialGameState()
    state.intro.mainGameUnlocked = true
    state.resources[MONEY_ID] = PURGE_THRESHOLD
    const before = structuredClone(state)
    const estimate = createRebootEstimate({ state, strategy: 'quick', maxGameSeconds: 1 }).advance(8)
    expect(estimate).toMatchObject({
      status: 'game-limit', etaGameSeconds: null, elapsedGameSeconds: 1, firstPurgeAt: 1,
      lastPurge: { awardedPp: 1 },
      current: { pp: 1, purges: 1 },
    })
    expect(state).toEqual(before)
  })

  it('reports Overflow already unlocked and stops conservatively at a runtime cap', () => {
    const state = createInitialGameState()
    state.purge.unboundedUnlocked = true
    let clock = 0
    const model = createRebootEstimate({ state, maxWallSeconds: 1, now: () => clock })
    clock = 2000
    expect(model.advance()).toMatchObject({ status: 'runtime-limit', elapsedGameSeconds: 0, etaGameSeconds: null, overflowAt: 0 })
  })

  it('models naturally triggered achievements rather than applying them all up front', () => {
    const result = createRebootEstimate({ maxGameSeconds: 500 }).advance(501)
    expect(result.start.achievements).toBe(0)
    expect(result.current.achievements).toBeGreaterThan(0)
  })

  it.each(Object.keys(REBOOT_STRATEGIES))('reports an honest partial run for %s', strategy => {
    const estimate = createRebootEstimate({ strategy, maxGameSeconds: 1 }).advance(2)
    expect(estimate).toMatchObject({ strategy, status: 'game-limit', elapsedGameSeconds: 1, etaGameSeconds: null })
  })
})
