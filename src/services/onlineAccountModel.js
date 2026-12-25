import { MINUTE_ATTEMPT_INTERVAL_MS, MINUTE_ATTEMPT_LIMIT } from 'services/minuteMatch/attempts'
import { OnlineSaveError, ONLINE_NATIVE_FREE_SLOT } from './onlineSaveProtocol'

const SLOT_IDS = ['0', '1', '2']
// Native store builds have no verified Supporter slot entitlement. The code
// unlock is web-only, and Dev receipts and Full Stack tips are not slot proof.
export { ONLINE_NATIVE_FREE_SLOT }
export const onlineNativeSlotRows = names => SLOT_IDS.map(id => ({
  id, name: names?.[id] ?? `Game ${Number(id) + 1}`,
  unlocked: id === ONLINE_NATIVE_FREE_SLOT,
}))
const MATCH = /^match-v[1-9]\d*-[0-9a-f]{32}$/
const REQUEST = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
const fail = code => { throw new OnlineSaveError(code) }
const int = n => Number.isSafeInteger(n) && n >= 0
const exactKeys = (value, keys) => value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key))
export const validOnlineSlotName = name => typeof name === 'string' &&
  name.trim() === name && name.length > 0 && new TextEncoder().encode(name).length <= 128 &&
  !/[\u0000-\u001f\u007f]/.test(name)
export const validOnlineMatchId = id => typeof id === 'string' && MATCH.test(id)
export const validOnlineRequestId = id => typeof id === 'string' && REQUEST.test(id)

// Shared account metadata is intentionally independent of numbered games.
// Slot labels grant no entitlement. An installation-local attempt bank is not
// a portable proof of spend/earn history, so never import it as shared credit.
export const initialOnlineAccount = (legacySlots = []) => {
  const names = Object.fromEntries(SLOT_IDS.map(id => {
    const name = legacySlots.find(s => s.id === id)?.name?.trim()
    return [id, validOnlineSlotName(name) ? name : `Game ${Number(id) + 1}`]
  }))
  return { format: 1, names, bank: { balance: 1, accruedAtMs: null, spent: [], practiceUseId: null } }
}

export const parseOnlineAccount = payload => {
  let value
  try { value = typeof payload === 'string' ? JSON.parse(payload) : payload } catch { fail('invalid_online_account') }
  const bank = value?.bank
  if (!exactKeys(value, ['format', 'names', 'bank']) || value.format !== 1 ||
      !exactKeys(value.names, SLOT_IDS) || !SLOT_IDS.every(id => validOnlineSlotName(value.names[id])) ||
      !exactKeys(bank, ['balance', 'accruedAtMs', 'spent', 'practiceUseId']) ||
      !int(bank.balance) || bank.balance > MINUTE_ATTEMPT_LIMIT ||
      !(bank.accruedAtMs === null || (int(bank.accruedAtMs) && bank.accruedAtMs > 0)) ||
      !Array.isArray(bank.spent) || bank.spent.length > 80000 ||
      bank.spent.some(entry => !exactKeys(entry, ['matchId', 'requestId']) ||
        !validOnlineMatchId(entry.matchId) || !validOnlineRequestId(entry.requestId)) ||
      new Set(bank.spent.map(e => e.matchId)).size !== bank.spent.length ||
      new Set(bank.spent.map(e => e.requestId)).size !== bank.spent.length ||
      !(bank.practiceUseId === null || validOnlineRequestId(bank.practiceUseId))) fail('invalid_online_account')
  return value
}

// Both timestamps are from acknowledged native CloudKit observations.
// Unsettled/non-transferred time may only be derived from those dates.
export const settleOnlineAccount = (payload, fromMs, observedMs) => {
  const state = parseOnlineAccount(payload)
  if (!int(fromMs) || fromMs === 0 || !int(observedMs) || observedMs < fromMs) fail('invalid_server_time')
  const bank = state.bank
  const accruedAt = bank.accruedAtMs ?? fromMs
  if (accruedAt > observedMs) fail('invalid_server_time')
  if (bank.balance === MINUTE_ATTEMPT_LIMIT) return { ...state, bank: { ...bank, accruedAtMs: accruedAt } }
  const gained = Math.floor((observedMs - accruedAt) / MINUTE_ATTEMPT_INTERVAL_MS)
  const balance = Math.min(MINUTE_ATTEMPT_LIMIT, bank.balance + gained)
  return { ...state, bank: { ...bank, balance,
    accruedAtMs: balance === MINUTE_ATTEMPT_LIMIT ? observedMs : accruedAt + gained * MINUTE_ATTEMPT_INTERVAL_MS } }
}

export const onlineAccountStatus = (state, observedMs) => ({
  names: state.names,
  minute: { balance: state.bank.balance,
    nextAt: state.bank.balance === MINUTE_ATTEMPT_LIMIT ? null : state.bank.accruedAtMs + MINUTE_ATTEMPT_INTERVAL_MS,
    observedAt: observedMs, practiceUsed: state.bank.practiceUseId !== null },
})

export const renameOnlineAccountSlot = (state, slotId, name) => {
  parseOnlineAccount(state)
  if (slotId !== ONLINE_NATIVE_FREE_SLOT) fail('online_slot_locked')
  if (!validOnlineSlotName(name)) fail('invalid_slot_name')
  return { ...state, names: { ...state.names, [slotId]: name } }
}

export const spendOnlineMinuteAttempt = (state, matchId, requestId, observedMs) => {
  parseOnlineAccount(state)
  if (!validOnlineMatchId(matchId) || !validOnlineRequestId(requestId) || !int(observedMs)) fail('invalid_minute_attempt')
  const bank = state.bank
  const previous = bank.spent.find(e => e.matchId === matchId)
  // An exact retry of the same admission may recover its receipt. A new
  // session replaying the same match identifier cannot obtain another try.
  if (previous) return { state, accepted: previous.requestId === requestId }
  if (!bank.balance || bank.spent.some(e => e.requestId === requestId) || bank.spent.length === 80000 ||
      bank.accruedAtMs === null || bank.accruedAtMs > observedMs) return { state, accepted: false }
  return { accepted: true, state: { ...state, bank: { ...bank, balance: bank.balance - 1,
    accruedAtMs: bank.balance === MINUTE_ATTEMPT_LIMIT ? Math.max(observedMs, bank.accruedAtMs) : bank.accruedAtMs,
    spent: [...bank.spent, { matchId, requestId }] } } }
}

export const spendOnlineFreePractice = (state, requestId) => {
  parseOnlineAccount(state)
  if (!validOnlineRequestId(requestId)) fail('invalid_minute_attempt')
  if (state.bank.practiceUseId !== null) return { state, accepted: state.bank.practiceUseId === requestId }
  return { state: { ...state, bank: { ...state.bank, practiceUseId: requestId } }, accepted: true }
}
