import { DAILY_FORMAT_BY_ID, canRestartDailyRun, forfeitDailyRun, getMsUntilNextPeriod, getPeriodId, playDailyRun,
  repairDailyStreak, restartDailyRun, setDailyAutoPause, startDailyRun, syncDailyViewing, tickDailyRuns } from './dailyChallenges'
import { ONLINE_MAX_LIVE_WINDOW_MS } from 'services/onlineSaveProtocol'

// Sprints already use UTC date/week/month IDs. Bind every authoritative action
// to the last verified CloudKit observation, not the device's clock. Near a
// reset, avoid starting or restarting from a stale pre-boundary observation;
// the next heartbeat makes the new period visible.
export const canStartOnlineSprint = (formatId, now, expectedPeriod) =>
  Object.hasOwn(DAILY_FORMAT_BY_ID, formatId) && Number.isSafeInteger(now) && now > 0 && typeof expectedPeriod === 'string' &&
  getPeriodId(formatId, now) === expectedPeriod &&
  getMsUntilNextPeriod(formatId, now) > ONLINE_MAX_LIVE_WINDOW_MS

export const reduceOnlineSprint = ({ type, formatId, expectedPeriod, automations, enabled,
  viewed, actionName, arg }, now) => state => {
  if (!Number.isSafeInteger(now) || now <= 0) return state
  switch (type) {
    case 'start':
      if (!canStartOnlineSprint(formatId, now, expectedPeriod)) return state
      return syncDailyViewing(viewed, now)(startDailyRun(formatId, now, {
        period: expectedPeriod, automations,
      })(tickDailyRuns(now)(state)))
    case 'restart': {
      if (!canStartOnlineSprint(formatId, now, expectedPeriod)) return state
      const settled = tickDailyRuns(now)(state)
      return canRestartDailyRun(settled, formatId, now) ? restartDailyRun(formatId, now)(settled) : settled
    }
    case 'forfeit':
      return forfeitDailyRun(formatId)(tickDailyRuns(now)(state))
    case 'view':
      return syncDailyViewing(viewed, now)(state)
    case 'autoPause':
      return setDailyAutoPause(formatId, enabled, viewed, now)(state)
    case 'play':
      return playDailyRun(formatId, actionName, arg, now)(state)
    case 'repair':
      return repairDailyStreak(now)(state)
    default:
      return state
  }
}
