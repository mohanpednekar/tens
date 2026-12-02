import 'game/storagePrefix' // must run first: namespaces localStorage in the dev build
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import reportWebVitals from './reportWebVitals'
import { initNativeShell } from 'services/nativeShell'
import { getErrorReporter } from 'services/errorReporting'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

const errorReporter = getErrorReporter()
errorReporter.init()

createRoot(rootElement, errorReporter.rootOptions).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

reportWebVitals()
initNativeShell()
