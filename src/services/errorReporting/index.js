import { IS_NATIVE_BUILD, loadErrorReportingModule } from 'virtual:tens-features'
import { version } from '../../../package.json'

/**
 * Crash and error reporting (Sentry), compiled in only when the build has `VITE_SENTRY_DSN`. With no
 * DSN, `loadErrorReportingModule` is null: nothing is loaded, initialised or sent, and the React root
 * keeps its default error handling.
 */
export const ERROR_REPORTING_RELEASE = `tens@${version}`

export const getErrorReportingEnvironment = ({
  native = IS_NATIVE_BUILD,
  devBuild = false,
  dev = import.meta.env.DEV,
} = {}) => {
  if (devBuild) return 'dev-build'
  if (dev) return 'development'
  return native ? 'native' : 'production'
}

// localStorage key of the anonymous error-reporting player ID (getOrCreatePlayerId).
export const PLAYER_ID_STORAGE_KEY = 'tens_error_reporting_player_id'

const PLAYER_ID_PATTERN = /^[0-9a-f]{32}$/

const randomPlayerId = cryptoApi => {
  const bytes = new Uint8Array(16)
  cryptoApi.getRandomValues(bytes)
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
}

// Reading `localStorage` itself can throw (SecurityError) when the browser blocks storage.
const defaultStorage = () => {
  try {
    return globalThis.localStorage
  } catch {
    return null
  }
}

const readStorage = storage => {
  try {
    return storage?.getItem(PLAYER_ID_STORAGE_KEY) ?? null
  } catch {
    return null
  }
}
/**
 * Anonymous, per-install player ID for error reports, so Sentry can count how many players an error
 * hits. It is 128 random bits kept in this browser's / WebView's `localStorage`: no account, device or
 * personal data goes into it, and clearing site data or reinstalling the app (without restoring a device
 * backup) makes a new one. Only created in builds that report errors (`createErrorReporter`), and never
 * part of a game save. Returns the stored ID or a new one (stored when storage allows; otherwise it
 * lasts for this page load), or null when the platform has no secure random source, in which case
 * reports carry no user.
 */
export const getOrCreatePlayerId = ({ storage = defaultStorage(), cryptoApi = globalThis.crypto } = {}) => {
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

// React errors raised before the Sentry chunk has loaded wait here (bounded) and are sent once it has.
const MAX_PENDING = 10

export const createErrorReporter = ({
  load = loadErrorReportingModule,
  dsn: rawDsn = import.meta.env.VITE_SENTRY_DSN,
  environment,
  getPlayerId = getOrCreatePlayerId,
} = {}) => {
  // Trimmed as the build flag's check does (viteConfigFactory.js sentryIngestOrigin).
  const dsn = typeof rawDsn === 'string' ? rawDsn.trim() : ''
  const enabled = Boolean(load && dsn)
  let adapter = null
  let pending = []
  // Tags set before the Sentry chunk loads are applied once it has; later ones go straight through.
  const tags = new Map()

  const forward = (error, errorInfo, handled) => {
    if (!enabled) return
    try {
      if (adapter) adapter.captureReactError(error, errorInfo, { handled })
      else if (pending && pending.length < MAX_PENDING) pending.push([error, errorInfo, handled])
    } catch {
      // Reporting must never break the game.
    }
  }

  const init = () => {
    if (!enabled) return Promise.resolve(false)
    return load()
      .then(module => {
        // Anonymous per-install ID (getOrCreatePlayerId above), so Sentry counts the players an error hits.
        let playerId = null
        try {
          playerId = getPlayerId()
        } catch {
          // Reporting must never break the game; reports then carry no user.
        }
        module.init({
          dsn,
          release: ERROR_REPORTING_RELEASE,
          environment: environment ?? getErrorReportingEnvironment(),
          ...(playerId ? { playerId } : {}),
        })
        adapter = module
        tags.forEach((value, key) => adapter.setTag?.(key, value))
        const queued = pending
        pending = null
        queued.forEach(([error, errorInfo, handled]) => forward(error, errorInfo, handled))
        return true
      })
      .catch(() => {
        pending = null
        return false
      })
  }

  // `createRoot` options: report, then console.error the error. Empty when reporting is off, so the
  // root's default handling is untouched. Unlike React's defaults these don't call `reportError`
  // (no window `error` event), which is what stops Sentry's global handler reporting them twice; dev
  // builds with a DSN also lose React's component-name console hints.
  const handlerFor = handled => (error, errorInfo) => {
    forward(error, errorInfo, handled)
    console.error(error)
  }
  const rootOptions = enabled
    ? { onUncaughtError: handlerFor(false), onCaughtError: handlerFor(true), onRecoverableError: handlerFor(true) }
    : {}

  const setTag = (key, value) => {
    if (!enabled) return
    tags.set(key, value)
    try {
      adapter?.setTag?.(key, value)
    } catch {
      // Reporting must never break the game.
    }
  }

  return { enabled, init, rootOptions, setTag }
}

let defaultReporter = null

/** The app-wide reporter, built from this build's flags and env. */
export const getErrorReporter = () => {
  defaultReporter ??= createErrorReporter()
  return defaultReporter
}
