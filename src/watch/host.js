// Entry point of the bundle that the Apple Watch app runs in QuickJS.
// The Swift side calls these with plain values and reads JSON strings back.
import './installIntl.js'
import { advanceWatchMinute, getWatchMinuteFrame, startWatchMinute, tapWatchMinute, WATCH_MINUTE_API_VERSION } from './minuteWatch.js'

let session = null

const need = () => {
  if (!session) throw new Error('No Min It round has started.')
  return session
}

globalThis.TensMinute = {
  version: WATCH_MINUTE_API_VERSION,
  start(json) {
    session = startWatchMinute(JSON.parse(json))
    return JSON.stringify({ matchId: session.matchId ?? null })
  },
  frame(t) {
    session = advanceWatchMinute(need(), t)
    return JSON.stringify(getWatchMinuteFrame(session, t))
  },
  tap(id, t) {
    session = tapWatchMinute(need(), id, t)
    return JSON.stringify(getWatchMinuteFrame(session, t))
  },
}
