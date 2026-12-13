import {
  getActiveChallenge, getDataLakeTier, getEffectiveLastTier, getLifetimePurges, getOverclockLevel,
  getPurgeGoalBits, getVisibleStoragePoolCount, isAchievementConditionMet, isScaleUpRevealed,
  isStoragePoolFlushAvailable, isStorageUnlocked, isTierUnlocked,
} from './engine.js'
import { DATA_LAKE_TIER_LABELS, MONEY_ID } from './layers.js'

const views = [
  { id: 'scaleUp', label: 'Scale Up', icon: '⏩', reached: isScaleUpRevealed },
  { id: 'overclock', label: 'Overclock', icon: '🌐', reached: state =>
    getOverclockLevel(state) !== null || isTierUnlocked(state)(getEffectiveLastTier(state)) },
  { id: 'purge', label: 'Purge', icon: '✦', reached: state =>
    getLifetimePurges(state) > 0 || (state.resources?.[MONEY_ID] ?? 0) >= getPurgeGoalBits(state) },
  { id: 'reboot', label: 'Reboot', icon: '⏻', reached: state =>
    isAchievementConditionMet(state, { kind: 'rebootReached' }) },
  { id: 'reformat', label: 'Reformat', icon: '↺', reached: isStorageUnlocked },
  { id: 'flush', label: 'Flush Pool', icon: '🗜', reached: state => getPrestigeFlushPools(state).length > 0 },
]

/** Keep each pool in view while it rebuilds or once it has been flushed. */
export function getPrestigeFlushPools(state) {
  return DATA_LAKE_TIER_LABELS.slice(0, getVisibleStoragePoolCount(state)).flatMap((label, i) => {
    const tier = i + 1
    const lake = getDataLakeTier(state, tier)
    const ready = isStoragePoolFlushAvailable(state, tier)
    const count = lake?.resetCount ?? 0
    return ready || count > 0 || lake?.rebuilding ? [{ tier, label, ready, count, rebuilding: Boolean(lake?.rebuilding) }] : []
  })
}

export const getPrestigeViews = state => views.filter(view => {
  if (!state.intro?.mainGameUnlocked || state.runLevers || state.runPeaks) return false
  // The challenge owns its own completion and reveals; don't run a normal prestige from there.
  if (getActiveChallenge(state) && ['scaleUp', 'overclock', 'purge', 'reboot'].includes(view.id)) return false
  return view.reached(state)
})
