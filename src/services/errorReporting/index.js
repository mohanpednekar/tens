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

export const createErrorReporter = ({ load = loadErrorReportingModule, dsn = import.meta.env.VITE_SENTRY_DSN, environment } = {}) => {
  const enabled = Boolean(load && dsn)
  let adapter = null
  let pending = []

  const forward = (error, errorInfo) => {
    if (!enabled) return
    try {
      if (adapter) adapter.captureReactError(error, errorInfo)
      else if (pending && pending.length < MAX_PENDING) pending.push([error, errorInfo])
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
        queued.forEach(([error, errorInfo]) => forward(error, errorInfo))
        return true
      })
      .catch(() => {
        pending = null
        return false
      })
  }

  // `createRoot` options: report, then log as React would by default. Empty when reporting is off,
  // so the root's default handling is untouched.
  const handler = (error, errorInfo) => {
    forward(error, errorInfo)
    console.error(error)
  }
  const rootOptions = enabled ? { onUncaughtError: handler, onCaughtError: handler, onRecoverableError: handler } : {}

  return { enabled, init, rootOptions }
}

let defaultReporter = null

/** The app-wide reporter, built from this build's flags and env. */
export const getErrorReporter = () => {
  defaultReporter ??= createErrorReporter()
  return defaultReporter
}
