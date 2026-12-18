import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { AUTOBUYER_UNIT_BATCH, createInitialGameState } from './engine.js'
import { noteSleepBegan, saveGameState, takeSleepBegan } from './storage'
import { ACHIEVEMENTS_FEATURE } from './layers'
import {
  autobuyerBatchFor,
  BACKGROUND_TICK_GAP_THRESHOLD_SECONDS,
  BUY_QUANTITY,
  computeInitialGame,
  computeOfflineCatchUp,
  computeSandboxCatchUp,
} from './gameSession'

const NOW = 1_800_000_000_000

beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers()
  vi.setSystemTime(NOW)
})

afterEach(() => {
  vi.useRealTimers()
  localStorage.clear()
})

describe('constants and autobuyerBatchFor', () => {
  test('BUY_QUANTITY is a finite sentinel and the gap threshold is 2s', () => {
    expect(Number.isFinite(BUY_QUANTITY)).toBe(true)
    expect(BACKGROUND_TICK_GAP_THRESHOLD_SECONDS).toBe(2)
  })

  test('unit mode uses the unit batch, max mode buys as many as fit', () => {
    expect(autobuyerBatchFor(true)).toBe(AUTOBUYER_UNIT_BATCH)
    expect(autobuyerBatchFor(false)).toBe(BUY_QUANTITY)
  })
})

describe('computeOfflineCatchUp', () => {
  test('returns null for a non-positive gap', () => {
    expect(computeOfflineCatchUp(0, createInitialGameState())).toBeNull()
    expect(computeOfflineCatchUp(-5, createInitialGameState())).toBeNull()
  })

  test('applies progress but omits the notice at or below the 10 minute threshold', () => {
    const result = computeOfflineCatchUp(60, createInitialGameState())
    expect(result.state).toBeTruthy()
    expect(result.offlineProgress).toBeNull()
  })

  test('returns a summary above the threshold', () => {
    const result = computeOfflineCatchUp(3600, createInitialGameState())
    expect(result.offlineProgress.elapsedRealSeconds).toBe(3600)
    expect(result.offlineProgress.effectiveSeconds).toBeGreaterThan(0)
    expect(result.offlineProgress.capSeconds).toBeGreaterThan(0)
  })
})

describe('computeSandboxCatchUp', () => {
  const record = timestamp => ({ state: createInitialGameState(), timestamp, buyUnitMode: false, buyMaxMode: true })

  test('a non-finite timestamp counts as zero elapsed time', () => {
    const result = computeSandboxCatchUp(record(undefined))
    expect(result.offlineProgress).toBeUndefined()
    expect(result.buyMaxMode).toBe(true)
    expect(result.buyUnitMode).toBe(false)
  })

  test('a finite old timestamp is caught up with a summary', () => {
    const result = computeSandboxCatchUp(record(NOW - 3600 * 1000))
    expect(result.offlineProgress.elapsedRealSeconds).toBe(3600)
  })
})

describe('computeInitialGame', () => {
  test('no save yields a fresh state with no offline progress', () => {
    const result = computeInitialGame()
    expect(result.offlineProgress).toBeNull()
    expect(result.baselineEarned).toEqual({})
    expect(result.state.guides.openingScene).toBeUndefined()
  })

  test('a compatible save folds in offline progress and keeps the pre-catch-up baseline', () => {
    saveGameState({ ...createInitialGameState(), achievements: { earned: { test_ach: 1 } } })
    localStorage.setItem('tens_last_save_timestamp', String(NOW - 3600 * 1000))
    const result = computeInitialGame()
    expect(result.offlineProgress.elapsedRealSeconds).toBe(3600)
    expect(result.incompatibleSaveReason).toBeNull()
    expect(result.baselineEarned).toEqual({ test_ach: 1 })
    expect(result.state.guides.openingScene).toBeUndefined()
  })

  test('background autosaves do not shorten one absence or inflate the production catch-up', () => {
    const enabled = ACHIEVEMENTS_FEATURE.enabled
    ACHIEVEMENTS_FEATURE.enabled = true
    try {
      const initial = createInitialGameState()
      noteSleepBegan(NOW - 16 * 3600 * 1000)
      noteSleepBegan(NOW - 60 * 1000)
      saveGameState(initial)
      const result = computeInitialGame()
      expect(result.offlineProgress).toBeNull()
      expect(result.state.achievements.earned).toMatchObject({ nap: true, siesta: true, sweetDreams: true })
      expect(result.state.achievements.earned.hibernate).toBeUndefined()
      expect(result.state.achievements.counters.longestSleepHours).toBe(16)
      expect(takeSleepBegan()).toBeNull()
    } finally {
      ACHIEVEMENTS_FEATURE.enabled = enabled
    }
  })

  test('opening the game is a login: Auto Boost starts a 10-hour Eco boost when none is running', () => {
    const base = createInitialGameState()
    saveGameState({ ...base, intro: { ...base.intro, autoMergeCoresIntoNode: true, computeCores: 3 } })
    const result = computeInitialGame()
    expect(result.state.intro.computeBoosts.sustain.queue).toEqual([1])
    expect(result.state.intro.computeBoosts.sustain.remainingSeconds).toBe(10 * 3600)
    expect(result.state.intro.computeCores).toBe(2)
  })

  test('an incompatible save is discarded and the reason is surfaced', () => {
    localStorage.setItem('tens_game_state', JSON.stringify({ resources: { Ones: 1 } }))
    const result = computeInitialGame()
    expect(result.incompatibleSaveReason).toBe('legacy_money_id')
    expect(result.offlineProgress).toBeNull()
    expect(result.baselineEarned).toEqual({})
  })
})
