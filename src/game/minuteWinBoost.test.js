import { expect, test } from 'vitest'
import { applyOfflineProgress, createInitialGameState, tickGame } from './engine.js'
import { MONEY_ID } from './layers.js'
import {
  applyMinuteWin, canAddMinuteWinHour, getMinuteBoostRemainingMs, getMinuteWinWindow,
  MINUTE_WIN_HOUR_MS, minuteWinHoursShown, normalizeMinuteWinBoost,
} from './minuteWinBoost.js'

const now = 1_800_000_000_000
const hour = MINUTE_WIN_HOUR_MS
const receipt = n => `match-v1-${String(n).padStart(32, '0')}`
const make = ms => ({ minuteWinBoost: { startsAt: now - 20_000, expiresAt: now + ms, receipts: [] } })

test('the whole hour fits at exactly 9h and is entirely lost at 9h + 1ms', () => {
  expect(applyMinuteWin(make(9 * hour), receipt(1), now).minuteWinBoost.expiresAt).toBe(now + 10 * hour)
  expect(applyMinuteWin(make(9 * hour + 1), receipt(1), now).minuteWinBoost.expiresAt).toBe(now + 9 * hour + 1)
  const lost = applyMinuteWin(make(9 * hour + 1), receipt(2), now)
  expect(applyMinuteWin(lost, receipt(2), now + 1)).toBe(lost) // cannot retry after decay
  expect(applyMinuteWin(lost, receipt(3), now + 1).minuteWinBoost.expiresAt).toBe(now + 10 * hour + 1)
})

test('stored time is exact while displayed hours round up', () => {
  const s = make(1)
  expect(getMinuteBoostRemainingMs(s.minuteWinBoost, now)).toBe(1)
  expect(minuteWinHoursShown(s.minuteWinBoost, now)).toBe(1)
  expect(minuteWinHoursShown(s.minuteWinBoost, now + 1)).toBe(0)
  expect(canAddMinuteWinHour(make(9 * hour + 1).minuteWinBoost, now)).toBe(false)
  expect(normalizeMinuteWinBoost({ startsAt: now, expiresAt: now + 1, receipts: [receipt(1), receipt(1), 'bad'] })).toEqual({
    startsAt: now, expiresAt: now + 1, receipts: [receipt(1)],
  })
})

test('ordinary Factory deliveries double only inside the wall-clock window', () => {
  const s = { ...createInitialGameState(), ...make(1_000) }
  s.owned.tier01 = 2
  const normal = tickGame(1)(s).resources[MONEY_ID] - s.resources[MONEY_ID]
  expect(normal).toBeGreaterThan(0)
  const active = tickGame(1, 1, { wallNowMs: now + 900 })(s)
  expect(active.resources[MONEY_ID] - s.resources[MONEY_ID]).toBe(normal * 2)
  expect(tickGame(1, 1, { wallNowMs: now + 2_001 })(s).resources[MONEY_ID] - s.resources[MONEY_ID]).toBe(normal)
  const window = getMinuteWinWindow(s.minuteWinBoost, 2, now + 2_000)
  expect(window).toEqual({ from: 0, to: 1, exclusiveEnd: true })
  expect(tickGame(2, 1, { wallNowMs: now + 2_000 })(s).resources[MONEY_ID] - s.resources[MONEY_ID]).toBe(normal * 2)
  const startsOnDelivery = { ...s, minuteWinBoost: { ...s.minuteWinBoost, startsAt: now + 1_000, expiresAt: now + 3_000 } }
  expect(tickGame(2, 1, { wallNowMs: now + 2_000 })(startsOnDelivery).resources[MONEY_ID] - s.resources[MONEY_ID]).toBe(normal * 4)
})

test('offline catch-up credits only pre-expiry work and never extends expiry', () => {
  const s = { ...createInitialGameState(), ...make(1_001) }
  s.owned.tier01 = 2
  const normal = tickGame(1)(s).resources[MONEY_ID] - s.resources[MONEY_ID]
  const caughtUp = applyOfflineProgress(5, 1, now + 5_000)(s)
  expect(caughtUp.resources[MONEY_ID] - s.resources[MONEY_ID]).toBe(normal * 6)
  expect(caughtUp.minuteWinBoost).toEqual(s.minuteWinBoost)
})
