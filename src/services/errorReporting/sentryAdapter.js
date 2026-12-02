import { captureReactException, init as sentryInit } from '@sentry/react'

// Loaded only when the build has a Sentry DSN (`loadErrorReportingModule` in virtual:tens-features),
// so the web build without one never bundles Sentry. Errors only: no tracing, no session replay, no
// release-health session pings, and no personal data (sendDefaultPii off — no IP address or cookies).
const DROPPED_INTEGRATIONS = new Set(['BrowserSession'])

export const init = ({ dsn, release, environment }) => {
  sentryInit({
    dsn,
    release,
    environment,
    sendDefaultPii: false,
    integrations: defaults => defaults.filter(integration => !DROPPED_INTEGRATIONS.has(integration.name)),
  })
}

export const captureReactError = (error, errorInfo) => {
  captureReactException(error, errorInfo)
}
