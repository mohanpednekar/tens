export const MINUTE_WIN_HOUR_MS = 3_600_000
export const MINUTE_WIN_CAP_MS = 10 * MINUTE_WIN_HOUR_MS
const RECEIPT_LIMIT = 256
const MATCH_RECEIPT = /^match-v[1-9]\d*-[0-9a-f]{32}$/

export const getMinuteBoostRemainingMs = (boost, now) => boost && Number.isFinite(now)
  ? Math.max(0, Math.min(MINUTE_WIN_CAP_MS, boost.expiresAt - now)) || 0 : 0
export const minuteWinHoursShown = (boost, now) => Math.ceil(getMinuteBoostRemainingMs(boost, now) / MINUTE_WIN_HOUR_MS)
export const canAddMinuteWinHour = (boost, now) => getMinuteBoostRemainingMs(boost, now) <= MINUTE_WIN_CAP_MS - MINUTE_WIN_HOUR_MS

export const normalizeMinuteWinBoost = saved => {
  if (!saved) return null
  const startsAt = Number.isSafeInteger(saved.startsAt) && saved.startsAt >= 0 ? saved.startsAt : 0
  const expiresAt = Number.isSafeInteger(saved.expiresAt) && saved.expiresAt >= startsAt ? saved.expiresAt : startsAt
  const receipts = Array.isArray(saved.receipts) ? [...new Set(saved.receipts.filter(id => typeof id === 'string' && MATCH_RECEIPT.test(id)))].slice(-RECEIPT_LIMIT) : []
  return { startsAt, expiresAt, receipts }
}

// Whole-hour rule: 9h qualifies, 9h + 1ms forfeits the whole hour. Record
// even a lost win so that receiving/replaying its final packet cannot grant it later.
export const applyMinuteWin = (state, matchId, now) => {
  if (typeof matchId !== 'string' || !MATCH_RECEIPT.test(matchId) || !Number.isSafeInteger(now) || now < 0) return state
  const previous = state.minuteWinBoost
  if (previous?.receipts?.includes(matchId)) return state
  const remaining = getMinuteBoostRemainingMs(previous, now)
  const awarded = canAddMinuteWinHour(previous, now)
  return {
    ...state,
    minuteWinBoost: {
      startsAt: remaining > 0 ? previous.startsAt : now,
      expiresAt: awarded ? now + remaining + MINUTE_WIN_HOUR_MS : previous?.expiresAt ?? now,
      receipts: [...(previous?.receipts ?? []), matchId].slice(-RECEIPT_LIMIT),
    },
  }
}

// Converts overlapping wall time (including during sleep) into offsets
// inside the Factory interval being simulated. Rounds only the display.
export const getMinuteWinWindow = (boost, gameSeconds, wallEnd, wallSeconds = gameSeconds) => {
  if (!boost || !Number.isFinite(wallEnd) || !(wallSeconds > 0) || !(gameSeconds > 0)) return null
  const start = wallEnd - wallSeconds * 1000
  const validExpiry = Math.min(boost.expiresAt, start + MINUTE_WIN_CAP_MS)
  const from = Math.max(start, boost.startsAt)
  const to = Math.min(wallEnd, validExpiry)
  if (!(to > from)) return null
  const ratio = gameSeconds / (wallSeconds * 1000)
  return { from: (from - start) * ratio, to: (to - start) * ratio, exclusiveEnd: validExpiry <= wallEnd }
}
