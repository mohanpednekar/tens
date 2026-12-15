// Installation-local, outside numbered saves. One free starting attempt, one
// per elapsed hour up to ten. At full balance no fractional time is banked.
export const MINUTE_ATTEMPT_LIMIT = 10
export const MINUTE_ATTEMPT_INTERVAL_MS = 3_600_000
const KEY = 'tens:minute:attempt-bank:v1'
const ENTRY = /^match-v[1-9]\d*-[0-9a-f]{32}$/
const HOLD = 64

const parse = (raw, now) => {
  if (raw === null) return { balance: 1, accruedAt: now, spent: [] }
  const value = JSON.parse(raw)
  if (!Number.isInteger(value?.balance) || value.balance < 0 || value.balance > MINUTE_ATTEMPT_LIMIT ||
      !Number.isSafeInteger(value?.accruedAt) || value.accruedAt < 0 || !Array.isArray(value?.spent) ||
      value.spent.length > HOLD || value.spent.some(x => typeof x !== 'string' || !ENTRY.test(x))) throw new Error('Invalid attempt bank')
  return value
}

const settle = (record, now) => {
  if (now < record.accruedAt) return record // moving the clock back can never mint time
  if (record.balance === MINUTE_ATTEMPT_LIMIT) return record
  const gained = Math.floor((now - record.accruedAt) / MINUTE_ATTEMPT_INTERVAL_MS)
  if (gained <= 0) return record
  const balance = Math.min(MINUTE_ATTEMPT_LIMIT, record.balance + gained)
  return { ...record, balance, accruedAt: balance === MINUTE_ATTEMPT_LIMIT ? now : record.accruedAt + gained * MINUTE_ATTEMPT_INTERVAL_MS }
}

const read = (storage, now) => {
  if (!Number.isSafeInteger(now) || now < 0) throw new Error('Invalid time')
  const raw = storage.getItem(KEY)
  const record = settle(parse(raw, now), now)
  return { record, raw }
}
const write = (storage, raw, record) => {
  const serialized = JSON.stringify(record)
  if (raw !== serialized) storage.setItem(KEY, serialized)
}

export const getMinuteAttempts = (storage, now) => {
  try {
    const { record, raw } = read(storage, now)
    write(storage, raw, record)
    return {
      balance: record.balance,
      nextAt: record.balance >= MINUTE_ATTEMPT_LIMIT ? null : record.accruedAt + MINUTE_ATTEMPT_INTERVAL_MS,
    }
  } catch {
    return null
  }
}

export const spendMinuteAttempt = (storage, matchId, now) => {
  if (typeof matchId !== 'string' || !ENTRY.test(matchId)) return false
  try {
    const { record, raw } = read(storage, now)
    if (record.spent.includes(matchId)) return true // duplicate start packet
    if (!record.balance) return false
    write(storage, raw, {
      ...record,
      balance: record.balance - 1,
      accruedAt: record.balance === MINUTE_ATTEMPT_LIMIT ? Math.max(now, record.accruedAt) : record.accruedAt,
      spent: [...record.spent, matchId].slice(-HOLD),
    })
    return true
  } catch {
    return false
  }
}
