import { TIER_DEFINITIONS } from './layers.js'

export const RESET_CONFIRMATION_KEY = 'tens_reset_confirmations_v1'

const resetLimits = Object.freeze(Object.fromEntries([
  ...['purge', 'overclock', 'restage', 'reboot', 'restart', 'reformat', 'compactPool', 'scaleOut'].map(id => [id, 10]),
  ...TIER_DEFINITIONS.map(({ id, symbol }) => [`scaleUp:${id}`, symbol === 'QB' ? 20 : 10]),
]))

// These are device presentation preferences, not gameplay or cloud save state.
const sessionSeen = new Map()

const readCounts = storage => {
  let counts = {}
  let store
  try {
    store = storage ?? globalThis.localStorage
    const saved = JSON.parse(store?.getItem(RESET_CONFIRMATION_KEY) ?? '{}')
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) counts = saved
  } catch { /* A fresh or unavailable store starts with the session count. */ }
  return { store, counts }
}

const shownCount = (counts, key, limit, override) => {
  const saved = Object.hasOwn(counts, key) ? counts[key] : 0
  const persisted = Number.isInteger(saved) && saved >= 0 ? Math.min(saved, limit) : 0
  return Math.max(persisted, override ? 0 : (sessionSeen.get(key) ?? 0))
}

export function resetConfirmationsRemaining(key) {
  const limit = Object.hasOwn(resetLimits, key) ? resetLimits[key] : 0
  return limit ? limit - shownCount(readCounts().counts, key, limit) : 0
}

export function takeResetConfirmation(key, automated, storage, { deferLast = false } = {}) {
  if (automated || !Object.hasOwn(resetLimits, key)) return null
  const limit = resetLimits[key]
  const { store, counts } = readCounts(storage)
  const shown = shownCount(counts, key, limit, storage)
  if (shown >= limit) return null
  // The final display counts only once the player acknowledges that it is the last.
  if (deferLast && shown === limit - 1) return 0
  try {
    if (!store) throw new Error('No local storage')
    store.setItem(RESET_CONFIRMATION_KEY, JSON.stringify({ ...counts, [key]: shown + 1 }))
    if (!storage) sessionSeen.delete(key)
  } catch {
    if (!storage) sessionSeen.set(key, shown + 1)
  }
  return limit - shown - 1
}
