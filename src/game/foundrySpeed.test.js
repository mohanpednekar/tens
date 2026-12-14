import { INTRO_DISK_UNLOCK_CAPACITY, PURGE_THRESHOLD } from './layers.js'
import { loadGameState, saveGameState } from './storage.js'
import {
  combineIntroByte, createInitialGameState, getRunningUpgradeDraw, getFillCurveDelta, getFillCurveSeconds, getFoundrySpeed,
  getFoundrySpeedCooldownSeconds, getFoundrySpeedRemainingSeconds, getPoolAvailableFillRate,
  getPoolBaseMultiplierPercent, getPoolBufferCapacity, getPoolCapacityUnlockThresholdBits, getPoolFoundrySpeed, purgeGame, resetByteFoundry,
  queueIntroCapacityUpgrade, saveFoundrySpeed, savePoolFoundrySpeed, tapIntroBit, tickGame, tickPoolBufferFill,
} from './engine.js'

const SECOND = 1000
const atPool = (pool, intro = {}) => {
  const state = createInitialGameState()
  const capacity = getPoolCapacityUnlockThresholdBits(pool)
  return { ...state, intro: { ...state.intro, byteCreated: true, capacity, speedCapacity: capacity, ...intro } }
}

const withEarned = (state, ...ids) => ({
  ...state,
  achievements: { ...state.achievements, earned: Object.fromEntries(ids.map(id => [id, true])) },
})

describe('Foundry speed progression', () => {
  it('requires eight one-bit pings to compile a byte', () => {
    let state = createInitialGameState()
    for (let count = 1; count <= 8; count += 1) {
      state = tapIntroBit(state)
      expect(state.intro.bits).toBe(count)
      if (count < 8) expect(combineIntroByte(state)).toBe(state)
    }
    expect(combineIntroByte(state).intro.byteCreated).toBe(true)
  })

  it('fills the same buffer with or without an armed upgrade, without changing its funded progress', () => {
    const initial = createInitialGameState()
    const compiled = combineIntroByte({ ...initial, intro: { ...initial.intro, bits: 8 } })
    const idlePing = tapIntroBit(compiled)
    expect(idlePing.intro.bits).toBe(1)
    const running = queueIntroCapacityUpgrade(idlePing)
    const runningPing = tapIntroBit(running)
    expect(runningPing.intro.bits).toBe(2)
    expect(getRunningUpgradeDraw(runningPing.intro)).toMatchObject({ cost: 10, progress: 0 })
    expect(getRunningUpgradeDraw(tickGame(1)(runningPing).intro).progress).toBeCloseTo(1)
  })

  it('strips the old recharge field on load without resetting progress', () => {
    const initial = createInitialGameState()
    const paid = { ...initial, intro: { ...initial.intro, bits: 4, byteCreated: true,
      capacityUpgradeQueued: true, capacityUpgradeProgress: 3, introPingRechargeRemaining: 15 } }
    saveGameState(withEarned(paid, 'itCompiles'))
    try {
      const loaded = loadGameState()
      expect(loaded.intro).not.toHaveProperty('introPingRechargeRemaining')
      expect(loaded.intro).toMatchObject({ bits: 4, capacityUpgradeQueued: true, capacityUpgradeProgress: 3 })
      expect(loaded.achievements.earned.itCompiles).toBe(true)
      expect(tapIntroBit(loaded).intro.bits).toBe(5)
    } finally {
      localStorage.clear()
    }
  })

  it('starts at 1×, follows the maximum, and preserves a lower choice across unlocks and Reformat', () => {
    expect(getFoundrySpeed(createInitialGameState().intro)).toBe(1)
    expect(getFoundrySpeed(atPool(1).intro)).toBe(1)
    expect(getFoundrySpeed(atPool(2).intro)).toBe(2)
    expect(getFoundrySpeed(atPool(3).intro)).toBe(3)
    const selected = saveFoundrySpeed(2, 100)(atPool(3))
    expect(getFoundrySpeed(atPool(4, { foundrySpeedSelection: selected.intro.foundrySpeedSelection }).intro)).toBe(2)
    const reformatted = resetByteFoundry(selected)
    expect(getFoundrySpeed(reformatted.intro)).toBe(1)
    expect(reformatted.intro.foundrySpeedSelection).toBe(2)
    expect(reformatted.intro.foundrySpeedSavedAtMs).toBe(100)
  })

  it('persists changed selections only, and shortens the existing cooldown as achievements are earned', () => {
    const initial = atPool(3)
    expect(saveFoundrySpeed(3, 0)(initial)).toBe(initial)
    expect(saveFoundrySpeed(1.5, 0)(initial)).toBe(initial)
    const saved = saveFoundrySpeed(1, 0)(initial)
    expect(getFoundrySpeedCooldownSeconds(saved)).toBe(36_000)
    expect(saveFoundrySpeed(2, 3600 * SECOND)(saved)).toBe(saved)
    const sprint = withEarned(saved, 'foundrySprint')
    expect(getFoundrySpeedCooldownSeconds(sprint)).toBe(3600)
    expect(getFoundrySpeedRemainingSeconds(sprint, 3599 * SECOND)).toBe(1)
    const maximum = saveFoundrySpeed(3, 3600 * SECOND)(sprint)
    expect(maximum.intro.foundrySpeedSelection).toBeNull()
    expect(getFoundrySpeed({ ...maximum.intro, capacity: getPoolCapacityUnlockThresholdBits(4) })).toBe(4)
    expect(maximum.intro.foundrySpeedSavedAtMs).toBe(3600 * SECOND)
  })

  it('keeps the applied speed and practice selection through a Purge', () => {
    const initial = withEarned(atPool(2), 'foundrySprint')
    const selected = saveFoundrySpeed(1, 123)(initial)
    const purged = purgeGame({ ...selected, resources: { ...selected.resources, base: PURGE_THRESHOLD } })
    expect(purged.purge.count).toBe(1)
    expect(getFoundrySpeed(purged.intro)).toBe(1)
    expect(purged.intro.foundrySpeedSavedAtMs).toBe(123)
    expect(purged.intro.foundrySpeedPracticeScope).toBe(0)
  })

  it('drops obsolete timers without losing the chosen speed, cooldown, or earned star', () => {
    const oldIntro = { byteCreated: true, capacity: getPoolCapacityUnlockThresholdBits(2) }
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: oldIntro }))
    try {
      expect(getFoundrySpeed(loadGameState().intro)).toBe(2)
      const initial = withEarned(atPool(2), 'foundrySprint')
      saveGameState({
        ...initial,
        intro: {
          ...initial.intro,
          foundrySpeedSelection: 1.5,
          foundrySpeedSavedAtMs: 0,
          foundrySpeedTrial: { kind: 'sprint' },
          foundrySpeedBenchmark: { seconds: 30 },
          foundrySpeedFills: { 1: { seconds: 12 } },
          foundrySpeedFillTimes: { 1: { seconds: 30 } },
        },
      })
      const loaded = loadGameState()
      expect(getFoundrySpeed(loaded.intro)).toBe(1.5)
      expect(getFoundrySpeed(saveFoundrySpeed(1, 3_600_000)(loaded).intro)).toBe(1)
      expect(getFoundrySpeedRemainingSeconds(loaded, 30_000)).toBe(3570)
      expect(loaded.achievements.earned.foundrySprint).toBe(true)
      expect(loaded.intro.foundrySpeedPracticeScope).toBeNull()
      expect(loaded.intro).not.toHaveProperty('foundrySpeedFillTimes')
      expect(loaded.intro).not.toHaveProperty('foundrySpeedFills')
      expect(loaded.intro.foundrySpeedTrial).toBeUndefined()
      expect(loaded.intro.foundrySpeedBenchmark).toBeUndefined()
    } finally {
      localStorage.clear()
    }
  })

  it('allows an unlocked pool to set its own whole-number speed and resume following the Data Stream', () => {
    const initial = atPool(3)
    expect(getPoolFoundrySpeed(initial.intro, 1)).toBe(3)
    expect(savePoolFoundrySpeed(0, 1, 0)(initial)).toBe(initial)
    expect(savePoolFoundrySpeed(4, 1, 0)(initial)).toBe(initial)
    expect(savePoolFoundrySpeed(1, 1.5, 0)(initial)).toBe(initial)
    expect(savePoolFoundrySpeed(1, 4, 0)(initial)).toBe(initial)
    expect(savePoolFoundrySpeed(1, 1, 0)(atPool(1)).intro.poolFoundrySpeedSelections).toEqual({})

    const selected = savePoolFoundrySpeed(1, 1, 0)(initial)
    expect(getFoundrySpeed(selected.intro)).toBe(3)
    expect(getPoolFoundrySpeed(selected.intro, 1)).toBe(1)
    expect(getPoolFoundrySpeed(selected.intro, 2)).toBe(3)
    expect(getPoolBaseMultiplierPercent(selected, 1)).toBe(100)
    expect(getPoolBaseMultiplierPercent(selected, 2)).toBe(300)
    expect(saveFoundrySpeed(2, SECOND)(selected)).toBe(selected)
    expect(savePoolFoundrySpeed(2, 1, SECOND)(selected)).toBe(selected)

    const refilled = fillPool(selected, 1, 0.3)
    expect(refilled.intro.poolBuffers[1] / getPoolBufferCapacity(refilled, 1)).toBeCloseTo(0.3, 2)
    expect(refilled.intro.foundrySpeedPracticeScope).toBe(1)
    const restored = savePoolFoundrySpeed(1, null, 36_000 * SECOND)(refilled)
    expect(getPoolFoundrySpeed(restored.intro, 1)).toBe(3)
  })

  it('preserves a pool override through save, Purge and Foundry Reformat', () => {
    const selected = savePoolFoundrySpeed(1, 2, 0)(atPool(3))
    saveGameState(selected)
    try {
      const restored = loadGameState()
      expect(getPoolFoundrySpeed(restored.intro, 1)).toBe(2)
      const purged = purgeGame({ ...restored, resources: { ...restored.resources, base: PURGE_THRESHOLD } })
      expect(getPoolFoundrySpeed(purged.intro, 1)).toBe(2)
      const reformatted = resetByteFoundry(purged)
      expect(getPoolFoundrySpeed(reformatted.intro, 1)).toBe(1)
      const rebuilt = { ...reformatted.intro, capacity: getPoolCapacityUnlockThresholdBits(3) }
      expect(getPoolFoundrySpeed(rebuilt, 1)).toBe(2)
    } finally {
      localStorage.clear()
    }
  })

  it('uses linear delivery at 1× and reports a higher setting as quicker early but slower in total', () => {
    const fillTime = (end, speed) => getFillCurveSeconds(0, end, 100, 10, speed)
    expect(fillTime(100, 1)).toBe(10)
    expect(getFillCurveDelta(20, 100, 10, 3, 1)).toBe(30)
    expect(fillTime(25, 2)).toBeLessThan(fillTime(25, 1))
    expect(fillTime(100, 2)).toBeGreaterThan(fillTime(100, 1))
  })
})

// Prepare real staging supply and use the same delivery step that runs in normal tickGame.
const fillPool = (state, pool, target, speed = getPoolFoundrySpeed(state.intro, pool)) => {
  const capacity = getPoolBufferCapacity(state, pool)
  const rate = getPoolAvailableFillRate(state, pool)
  const elapsed = getFillCurveSeconds(state.intro.poolBuffers[pool] ?? 0, capacity * target, capacity, rate, speed)
  return tickPoolBufferFill(elapsed + 0.01)({ ...state, intro: { ...state.intro, bits: state.intro.capacity } })
}

describe('Foundry speed achievements in live staging', () => {
  it('rewards a real full fill after applying 1×, not the click or a partial fill', () => {
    const initial = atPool(2)
    const selected = saveFoundrySpeed(1, 0)(initial)
    expect(selected.achievements.earned.foundrySprint).toBeUndefined()
    const partial = fillPool(selected, 1, 0.9)
    expect(partial.achievements.earned.foundrySprint).toBeUndefined()
    const full = fillPool(partial, 1, 1)
    expect(full.achievements.earned.foundrySprint).toBe(true)
    expect(getFoundrySpeedCooldownSeconds(full)).toBe(3600)
  })

  it('rewards trying a faster speed after the first star and watching staging reach one quarter', () => {
    const initial = withEarned(atPool(2), 'foundrySprint')
    expect(fillPool(initial, 1, 0.25).achievements.earned.foundrySlowWins).toBeUndefined()
    const steady = saveFoundrySpeed(1, 0)(initial)
    const faster = saveFoundrySpeed(2, 3600 * SECOND)(steady)
    expect(faster.achievements.earned.foundrySlowWins).toBeUndefined()
    const partial = fillPool(faster, 1, 0.2)
    expect(partial.achievements.earned.foundrySlowWins).toBeUndefined()
    const useful = fillPool(partial, 1, 0.25)
    expect(useful.achievements.earned.foundrySlowWins).toBe(true)
    expect(getFoundrySpeedCooldownSeconds(useful)).toBe(600)
  })

  it.each([[1, 1], [2, 0.25]])('rewards the revealed benefit of choosing %s× for a TB pool independently', (speed, mark) => {
    const initial = withEarned(atPool(4), 'foundrySprint', 'foundrySlowWins')
    const selected = savePoolFoundrySpeed(4, speed, 0)(initial)
    expect(selected.achievements.earned.foundryHandoff).toBeUndefined()
    expect(fillPool(savePoolFoundrySpeed(3, speed, 0)(initial), 4, mark).achievements.earned.foundryHandoff).toBeUndefined()
    // Earlier pools may take part of the first delivery; the next ordinary fill tops up the rest.
    const firstDelivery = fillPool(selected, 4, mark)
    const useful = firstDelivery.achievements.earned.foundryHandoff ? firstDelivery : fillPool(firstDelivery, 4, mark)
    expect(useful.achievements.earned.foundryHandoff).toBe(true)
    expect(getFoundrySpeedCooldownSeconds(useful)).toBe(60)
  })
})
