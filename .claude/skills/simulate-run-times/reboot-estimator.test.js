import { describe, expect, it, vi } from 'vitest'
import * as engine from '../../../src/game/engine.js'
import { MONEY_ID, PURGE_THRESHOLD } from '../../../src/game/layers.js'
import { createRebootEstimate, REBOOT_STRATEGIES } from './reboot-estimator.mjs'

const { createInitialGameState } = engine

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

  it('adds each simulated second to cumulative active play used by Playtime Bonus', () => {
    const state = createInitialGameState()
    state.playtimeBonusUnlocked = true
    state.activePlaySeconds = 3599
    const result = createRebootEstimate({ state, maxGameSeconds: 2 }).advance(3)
    expect(result.start.activePlaySeconds).toBe(3599)
    expect(result.current.activePlaySeconds).toBe(3601)
    expect(engine.getPlaytimeProductionMultiplier({ ...state, activePlaySeconds: result.current.activePlaySeconds }))
      .toBeGreaterThan(engine.getPlaytimeProductionMultiplier(state))
    expect(state.activePlaySeconds).toBe(3599)
  })

  it('stops on the first tick reaching Reboot even without a pending Purge', () => {
    // A future passive payout can cross the gate even if the Factory hasn't reached Googol.
    // Inject into the real tick in the test only; no production injection or state override.
    const tick = engine.tickGame
    const passivePayout = vi.spyOn(engine, 'tickGame').mockImplementation((...args) => state => {
      const next = tick(...args)(state)
      return { ...next, purge: { ...next.purge, points: 1e100 } }
    })
    try {
      const result = createRebootEstimate({ maxGameSeconds: 3 }).advance(4)
      expect(result).toMatchObject({ status: 'reached', etaGameSeconds: 1, current: { pendingPp: 0, purges: 0 } })
      expect(passivePayout).toHaveBeenCalledTimes(1)
      expect(passivePayout).toHaveBeenCalledWith(1, expect.any(Number), { isActivePlay: true, observeFoundryBuffers: true })
    } finally {
      passivePayout.mockRestore()
    }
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
