import { PURGE_DIVIDEND_COST_BASE, PURGE_DIVIDEND_MAX_LEVEL } from './layers.js'

const positive = value => Number.isFinite(value) && value > 0 ? value : 0

const boundedLevel = level => Math.min(PURGE_DIVIDEND_MAX_LEVEL, Math.floor(positive(level)))

export const createPurgeDividend = (level = 0) => ({ level: boundedLevel(level), shortest: 0, bestAward: 0, bestSeconds: 0, progress: 0 })

export const sanitizePurgeDividend = value => {
  if (!value || typeof value !== 'object') return createPurgeDividend()
  const shortest = positive(value.shortest)
  const bestAward = positive(value.bestAward)
  const bestSeconds = positive(value.bestSeconds)
  return {
    level: boundedLevel(value.level),
    shortest: shortest && bestAward && bestSeconds ? Math.max(0.001, Math.min(shortest, bestSeconds)) : 0,
    bestAward: shortest && bestSeconds ? bestAward : 0,
    bestSeconds: shortest && bestAward ? Math.max(0.001, bestSeconds) : 0,
    progress: boundedLevel(value.level) > 0 && Number.isFinite(value.progress) && value.progress >= 0 && value.progress < 1 ? Number(value.progress) : 0,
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
  return level >= PURGE_DIVIDEND_MAX_LEVEL ? null : PURGE_DIVIDEND_COST_BASE ** (level + 1)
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
  const dividend = state.purge?.dividend
  if (!dividend?.level || !positive(elapsedSeconds)) return state
  const { amount, interval } = getPurgeDividendTerms(dividend)
  if (!positive(amount) || !positive(interval)) return state
  // Carry a proportion rather than a time balance: an improved shortest run changes the rate,
  // but never turns time already spent on a longer interval into instant back pay.
  const total = dividend.progress + elapsedSeconds / interval
  const payments = Math.floor(total + 1e-10)
  const progress = Math.max(0, total - payments)
  if (!Number.isFinite(payments) || !Number.isFinite(payments * amount)) return state
  return {
    ...state,
    purge: {
      ...state.purge,
      points: Math.min(Number.MAX_VALUE, state.purge.points + payments * amount),
      dividend: { ...dividend, progress },
    },
  }
}
