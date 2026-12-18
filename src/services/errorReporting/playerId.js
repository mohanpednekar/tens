/**
 * Anonymous, per-install player ID for error reports, so Sentry can count how many players an error
 * hits. It is 128 random bits kept in this browser's / WebView's `localStorage`: no account, device or
 * personal data goes into it, and clearing site data or reinstalling the app makes a new one. Only
 * created in builds that report errors (`createErrorReporter`), and never part of a game save.
 */
export const PLAYER_ID_STORAGE_KEY = 'tens_error_reporting_player_id'

const PLAYER_ID_PATTERN = /^[0-9a-f]{32}$/

const randomPlayerId = cryptoApi => {
  const bytes = new Uint8Array(16)
  cryptoApi.getRandomValues(bytes)
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
}

const readStorage = storage => {
  try {
    return storage?.getItem(PLAYER_ID_STORAGE_KEY) ?? null
  } catch {
    return null
  }
}

/**
 * The stored ID, or a new one (stored when storage allows; otherwise it lasts for this page load).
 * Null when the platform has no secure random source, in which case reports carry no user.
 */
export const getOrCreatePlayerId = ({ storage = globalThis.localStorage, cryptoApi = globalThis.crypto } = {}) => {
  const stored = readStorage(storage)
  if (typeof stored === 'string' && PLAYER_ID_PATTERN.test(stored)) return stored
  let id
  try {
    id = randomPlayerId(cryptoApi)
  } catch {
    return null
  }
  try {
    storage?.setItem(PLAYER_ID_STORAGE_KEY, id)
  } catch {
    // Private mode or full storage: keep the ID for this page load only.
  }
  return id
}
