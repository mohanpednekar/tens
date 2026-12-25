import { describe, expect, it, vi } from 'vitest'
import { createInitialGameState, getMaxOfflineSeconds, applyOfflineProgress, applyOfflineRewardBonus,
  applyLoginAutoBoost, latchComputeFlopsPageUnlocked } from './engine'
import { OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS } from './layers'
import { autobuyerBatchFor, catchUpTrials } from './gameSession'
import { parseImportedGame, serializeSaveForExport } from './storage'
import { simulateOnlineOfflineClaim } from './onlineOfflineClaim'

const base = createInitialGameState()
const state = { ...base, intro: { ...base.intro, mainGameUnlocked: true }, owned: { ...base.owned, tier01: 5 } }
const payload = serializeSaveForExport(state)
const start = new Date('2026-12-24T00:00:00Z').getTime()
const elapsedSeconds = OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS + 20
const end = start + elapsedSeconds * 1000

describe('online offline reward', () => {
  it('uses the canonical save and exact interval for both choices', () => {
    const before = parseImportedGame(payload).state
    const batch = autobuyerBatchFor(false)
    const cap = getMaxOfflineSeconds(before)
    const prepared = catchUpTrials(end)(before)
    const half = applyOfflineProgress(elapsedSeconds, batch)(prepared)
    const full = applyOfflineRewardBonus(elapsedSeconds, batch, cap)(half)
    const expected = value => serializeSaveForExport(applyLoginAutoBoost(latchComputeFlopsPageUnlocked(value)))
    const info = { fromMs: start, toMs: end, elapsedSeconds, buyUnitMode: false }
    expect(simulateOnlineOfflineClaim(payload, { ...info, percent: 50 })).toBe(expected(half))
    expect(simulateOnlineOfflineClaim(payload, { ...info, percent: 100 })).toBe(expected(full))
  })

  it('does not measure the absence using the device wall clock', () => {
    const before = vi.spyOn(Date, 'now').mockReturnValue(end)
    const info = { fromMs: start, toMs: end, elapsedSeconds, buyUnitMode: false, percent: 50 }
    try {
      const first = parseImportedGame(simulateOnlineOfflineClaim(payload, info)).state
      before.mockReturnValue(end + 10 * 86400000)
      const second = parseImportedGame(simulateOnlineOfflineClaim(payload, info)).state
      expect(second.resources.base).toEqual(first.resources.base)
    } finally { before.mockRestore() }
  })

  it('does not accept a fabricated interval or unverified percentage', () => {
    expect(() => simulateOnlineOfflineClaim(payload, { fromMs: start, toMs: end, elapsedSeconds: elapsedSeconds * 2, percent: 100 }))
      .toThrow('invalid_server_time')
    expect(() => simulateOnlineOfflineClaim(payload, { fromMs: start, toMs: end, elapsedSeconds, percent: 75 }))
      .toThrow('invalid_server_time')
  })
})
