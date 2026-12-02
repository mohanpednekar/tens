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
  devBuild = import.meta.env.VITE_TENS_DEV_BUILD === '1',
  dev = import.meta.env.DEV,
} = {}) => {
  if (devBuild) return 'dev-build'
  if (dev) return 'development'
  return native ? 'native' : 'production'
}

// React errors raised before the Sentry chunk has loaded wait here (bounded) and are sent once it has.
const MAX_PENDING = 10

export const createErrorReporter = ({ load = loadErrorReportingModule, dsn: rawDsn = import.meta.env.VITE_SENTRY_DSN, environment } = {}) => {
  // Trimmed as the build flag's check does (viteConfigFactory.js sentryIngestOrigin).
  const dsn = typeof rawDsn === 'string' ? rawDsn.trim() : ''
  const enabled = Boolean(load && dsn)
  let adapter = null
  let pending = []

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
        module.init({ dsn, release: ERROR_REPORTING_RELEASE, environment: environment ?? getErrorReportingEnvironment() })
        adapter = module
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

  return { enabled, init, rootOptions }
}

let defaultReporter = null

/** The app-wide reporter, built from this build's flags and env. */
export const getErrorReporter = () => {
  defaultReporter ??= createErrorReporter()
  return defaultReporter
}
