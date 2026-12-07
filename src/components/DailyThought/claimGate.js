import { DAILY_THOUGHT_KEY } from './thoughts'

// Web Locks span visible windows and tabs of the same origin. A synchronous localStorage
// check/write alone is not an atomic reservation across browser renderer processes.
export const withDailyThoughtLock = ({ claim, skip, signal, native = false, getLocks = () => navigator.locks }) => {
  const unavailable = () => {
    if (signal.aborted) return
    // The native Capacitor app hosts one game WebView, and iOS multiple scenes are disabled.
    // If the native bridge origin is denied Web Locks, no independent tab shares its storage.
    // Browsers without usable locks fail closed instead of displaying twice in parallel tabs.
    if (native) claim()
    else skip()
  }
  if (signal.aborted) return
  try {
    const locks = getLocks()
    if (typeof locks?.request === 'function') {
      return locks.request(DAILY_THOUGHT_KEY, { signal }, () => {
        if (!signal.aborted) claim()
      }).catch(unavailable)
    }
  } catch { /* A security policy can deny the API even when the object exists. */ }
  unavailable()
}
