// Entry point of the bundle that the Apple Watch app runs in QuickJS.
// The Swift side calls these with plain values and reads JSON strings back.
import './installIntl.js'
import { ONLINE_SAVE_ROLLOUT_ENABLED } from '../services/onlineSaveRollout.js'
import { advanceWatchMinute, getWatchMinuteFrame, startWatchMinute, tapWatchMinute, WATCH_MINUTE_API_VERSION } from './minuteWatch.js'

const REQUEST = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
export const createWatchMinuteHost = (canonical = ONLINE_SAVE_ROLLOUT_ENABLED) => {
  let session = null
  let admitted = false
  const authorizedTime = t => canonical && !admitted ? Math.min(t, 9999) : t
  const need = () => {
    if (!session) throw new Error('No Min It round has started.')
    return session
  }
  return {
    version: WATCH_MINUTE_API_VERSION,
    // Canonical Watch may prepare locally, but no playable frame or tap is
    // exposed until the native paired phone confirms the exact shared debit.
    localProgressAllowed: !canonical,
    canonicalProgressSupported: canonical,
    start(json) {
      admitted = false
      session = startWatchMinute(JSON.parse(json))
      return JSON.stringify({ matchId: session.matchId ?? null })
    },
    authorizeOnlineStart(json) {
      const receipt = JSON.parse(json)
      const round = need()
      if (!canonical || admitted || !REQUEST.test(receipt.requestID) ||
          receipt.matchID !== (round.matchId ?? null)) throw new Error('Invalid online round admission')
      admitted = true
    },
    frame(t) {
      t = authorizedTime(t)
      session = advanceWatchMinute(need(), t)
      return JSON.stringify(getWatchMinuteFrame(session, t))
    },
    tap(id, t) {
      if (canonical && !admitted) throw new Error('Online round is not admitted')
      session = tapWatchMinute(need(), id, t)
      return JSON.stringify(getWatchMinuteFrame(session, t))
    },
  }
}

globalThis.TensMinute = createWatchMinuteHost()
