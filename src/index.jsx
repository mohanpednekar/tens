import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import OnlineSaveGate from 'components/OnlineSaveGate'
import { ONLINE_SAVE_ROLLOUT_ENABLED } from 'services/onlineSaveRollout'
import { Capacitor } from '@capacitor/core'
import { DEV_MODE_ENABLED, GAME_SERVICES_ENABLED, ICLOUD_ENABLED } from 'services/config'
import reportWebVitals from './reportWebVitals'
import { initNativeShell } from 'services/nativeShell'
import { getErrorReporter } from 'services/errorReporting'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

const errorReporter = getErrorReporter()
errorReporter.init()

// Dormant until every mutation path, migration and real-device handoff are
// verified. This is a build rollout guard, never a player setting.
const canonical = ONLINE_SAVE_ROLLOUT_ENABLED && DEV_MODE_ENABLED && GAME_SERVICES_ENABLED &&
  ICLOUD_ENABLED && Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios'

createRoot(rootElement, errorReporter.rootOptions).render(
  <React.StrictMode>
    {canonical ? <OnlineSaveGate namespace="tens-native" renderGame={({ session, view, account }) =>
      <App onlineSession={session} onlineView={view} onlineAccount={account} />} /> : <App />}
  </React.StrictMode>,
)

reportWebVitals()
initNativeShell()
