import { captureReactException, init as sentryInit, setTag as sentrySetTag } from '@sentry/react'

// Loaded only when the build has a Sentry DSN (`loadErrorReportingModule` in virtual:tens-features),
// so a build without one never bundles the Sentry SDK. Errors only: no tracing, no session replay and
// no release-health session pings. `dataCollection` keeps personal data out: the SDK (v11) otherwise
// asks Sentry to infer and store the client IP (`userInfo`) and sends cookies and URL query strings.
// The only user field is `playerId`, the anonymous random per-install ID from index.js `getOrCreatePlayerId`, which lets
// Sentry count how many players an error hits.
const DROPPED_INTEGRATIONS = new Set(['BrowserSession'])

export const buildSentryOptions = ({ dsn, release, environment, playerId }) => ({
  dsn,
  release,
  environment,
  dataCollection: { userInfo: false, cookies: false, urlQueryParams: false },
  integrations: defaults => defaults.filter(integration => !DROPPED_INTEGRATIONS.has(integration.name)),
  ...(playerId ? { initialScope: { user: { id: playerId } } } : {}),
})

export const init = options => {
  sentryInit(buildSentryOptions(options))
}

/** `handled: false` marks a crash that unmounted the React root, so Sentry files it as unhandled. */
export const captureReactError = (error, errorInfo, { handled }) => {
  captureReactException(error, errorInfo, { mechanism: { handled, type: 'auto.function.react.error_handler' } })
}

/** Labels every later event, e.g. `dev_save: on` while a Dev Mode build is playing its dev save. */
export const setTag = (key, value) => {
  sentrySetTag(key, value)
}
