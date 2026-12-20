import { PURGE_DIVIDEND_COST_BASE, PURGE_DIVIDEND_MAX_LEVEL } from './layers.js'

const positive = value => Number.isFinite(value) && value > 0 ? value : 0

const boundedLevel = level => Math.min(PURGE_DIVIDEND_MAX_LEVEL, Math.floor(positive(level)))

export const createPurgeDividend = (level = 0) => ({
  level: boundedLevel(level), shortest: 0, bestAward: 0, bestSeconds: 0,
  cycleSeconds: 0, progress: 0, pending: 0,
})

export const sanitizePurgeDividend = value => {
  if (!value || typeof value !== 'object') return { ...createPurgeDividend(), cycleSeconds: null }
  const shortest = positive(value.shortest)
  const bestAward = positive(value.bestAward)
  const bestSeconds = positive(value.bestSeconds)
  return {
    level: boundedLevel(value.level),
    // Older saves can enter this version at the end of a partly timed Purge. Do not
    // let that partial measurement establish a best time or payout rate.
    cycleSeconds: Number.isFinite(value.cycleSeconds) && value.cycleSeconds >= 0 ? value.cycleSeconds : null,
    shortest: shortest && bestAward && bestSeconds ? Math.max(0.001, Math.min(shortest, bestSeconds)) : 0,
    bestAward: shortest && bestSeconds ? bestAward : 0,
    bestSeconds: shortest && bestAward ? Math.max(0.001, bestSeconds) : 0,
    progress: boundedLevel(value.level) > 0 && Number.isFinite(value.progress) && value.progress >= 0 && value.progress < 1 ? value.progress : 0,
    pending: boundedLevel(value.level) ? positive(value.pending) : 0,
  }
}

export const recordPurgeDividendRun = (value, award, seconds) => {
  const previous = sanitizePurgeDividend(value)
  if (!positive(award) || !positive(seconds)) return previous
  const duration = Math.max(0.001, seconds)
  const rate = award / duration
  const bestRate = previous.bestSeconds ? previous.bestAward / previous.bestSeconds : 0
  const best = rate > bestRate || (rate === bestRate && award > previous.bestAward)
  return {
    ...previous,
    shortest: previous.shortest ? Math.min(previous.shortest, duration) : duration,
    bestAward: best ? award : previous.bestAward,
    bestSeconds: best ? duration : previous.bestSeconds,
  }
}

export const getPurgeDividendNextCost = dividend => {
  const level = boundedLevel(dividend?.level)
  return level === 0 || level >= PURGE_DIVIDEND_MAX_LEVEL ? null : PURGE_DIVIDEND_COST_BASE ** level
}

// Correct arithmetic noise immediately below an integer, while still
// discarding real fractions (including a genuine sub-one payout).
export const floorPurgeDividendPayout = value => {
  const nearest = Math.round(value)
  // Scale with the value's float step so large payouts get the same protection.
  const tolerance = 4 * Number.EPSILON * Math.abs(value)
  return nearest - value > 0 && nearest - value <= tolerance ? nearest : Math.floor(value)
}

export const getPurgeDividendTerms = (dividend, level = dividend?.level) => {
  const interval = dividend?.shortest ?? 0
  const recordedSeconds = dividend?.bestSeconds ?? 0
  const share = boundedLevel(level) / PURGE_DIVIDEND_MAX_LEVEL
  return {
    // (best award / its duration) × shortest duration × share. Form the duration ratio first
    // so multiplying by the credit period cannot overflow a very large saved award.
    amount: recordedSeconds > 0 ? (dividend.bestAward ?? 0) * (interval / recordedSeconds) * share : 0,
    interval,
  }
}

export const tickPurgeDividend = (state, elapsedSeconds) => {
  if (!positive(elapsedSeconds)) return state
  const dividend = state.purge?.dividend ?? sanitizePurgeDividend(null)
  // Count the entire ordinary run, including frozen time spent deciding when to
  // Purge. Auto-Purge evaluates this after the same tick, with no double count.
  const cycleSeconds = dividend.cycleSeconds == null ? null : dividend.cycleSeconds + elapsedSeconds
  const { amount, interval } = getPurgeDividendTerms(dividend)
  if (!dividend.level || !positive(amount) || !positive(interval)) {
    return cycleSeconds === dividend.cycleSeconds ? state
      : { ...state, purge: { ...state.purge, dividend: { ...dividend, cycleSeconds } } }
  }
  const advance = elapsedSeconds / interval
  const phase = dividend.progress + advance
  const payments = Math.floor(phase + 1e-10)
  const progress = Math.max(0, phase - payments)
  // Keep only the unfinished interval's accrual. Each completed interval is
  // a separate payout, including when offline catch-up settles several at once.
  const pendingBefore = dividend.pending ?? 0
  // At a stable rate the interval earns exactly amount; avoid summing tiny
  // floating-point tick contributions at the whole-point boundary.
  const expectedPending = amount * dividend.progress
  const unchangedRate = Math.abs(pendingBefore - expectedPending) <= Number.EPSILON * 16 * Math.max(expectedPending, pendingBefore)
  // After a mid-interval rate change, carry the earlier rate's share as a fixed
  // offset against the new rate's schedule instead of summing every tick's
  // accrual, so live ticks and one batched step credit the same whole PP.
  const offset = pendingBefore - expectedPending
  const pending = payments > 0 || unchangedRate ? amount * progress : offset + amount * phase
  const first = unchangedRate ? amount : offset + amount
  const credit = payments > 0 ? floorPurgeDividendPayout(first) + (payments - 1) * floorPurgeDividendPayout(amount) : 0
  if (!Number.isFinite(credit) || !Number.isFinite(pending)) return state
  const points = Math.min(Number.MAX_VALUE, floorPurgeDividendPayout(state.purge.points ?? 0) + credit)
  return {
    ...state,
    purge: {
      ...state.purge,
      points,
      dividend: { ...dividend, cycleSeconds, progress, pending },
    },
  }
}
