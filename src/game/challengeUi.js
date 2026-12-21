import { BITS_PER_BYTE, CHALLENGE_DEFINITIONS, LIVE_CHALLENGE_IDS, CLOCK_DRIFT_INTERVAL_SECONDS, DUTY_CYCLE_WINDOW_SECONDS, HARD_REFRESH_INTERVAL_SECONDS, MONEY_ID, PURGE_THRESHOLD, TIER_DEFINITIONS } from './layers.js'
import { formatCurrency, getActiveChallenge, getBitRotCorruption, getChallengeUnlockPurges, getOverclockLevel, isChallengeCompleted, isChallengeUnlocked, isTierUnlocked } from './engine.js'

// Player-facing helpers for challenge mode (epic #1037); pure, shared by Firmware and the Factory banner.
export const getAvailableFactoryChallengeIds = state => state?.intro?.mainGameUnlocked
  ? CHALLENGE_DEFINITIONS.filter(def => LIVE_CHALLENGE_IDS.has(def.id) && isChallengeUnlocked(state, def.id)).map(def => def.id)
  : []

export const formatChallengeTime = totalSeconds => {
  const seconds = Math.max(0, Math.floor(Number.isFinite(totalSeconds) ? totalSeconds : 0))
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  if (days > 0) return `${days}d ${hours}h`
  if (hours > 0) return `${hours}h ${minutes}m`
  if (minutes > 0) return `${minutes}m ${seconds % 60}s`
  return `${seconds}s`
}

export const formatChallengeGoal = goalBits =>
  goalBits === PURGE_THRESHOLD ? '1 Googol Bytes' : `10^${Math.round(Math.log10(goalBits / BITS_PER_BYTE))} Bytes`

export const getChallengeUnlockCondition = def => `Unlocks at Purge ${getChallengeUnlockPurges(def)}`

export const getChallengeTitle = def => `${def.id} · ${def.codename}`

export const getChallengeBeneficiary = def => {
  if (def.automation?.kind === 'tierAutobuyer') return `${def.target} autobuyer`
  if (def.automation?.kind === 'tierTickspeed') return `${def.target.replace(/^⚙ /, '')} tickspeed`
  return def.target
}

// F1 is the guided first clear, not a different run or a new progression requirement.
export const showF1Help = (state, challengeId) => challengeId === 'F1' && !isChallengeCompleted(state, 'F1')

export const getF1HelpTip = state => {
  const challenge = getActiveChallenge(state)
  if (!showF1Help(state, challenge?.id)) return null
  if ((state.resources[MONEY_ID] ?? 0) >= challenge.goal) return { cue: 'Purge', detail: 'Purge to finish Half Duplex.' }
  const [kilobytes, megabytes] = TIER_DEFINITIONS
  if (getOverclockLevel(state) > 0 || (state.scaleUpCount ?? 0) > 1 || (state.owned?.[megabytes.id] ?? 0) > 0) return null
  if (isTierUnlocked(state)(megabytes)) return { cue: 'Buy Megabytes', detail: 'Move past the half-speed Kilobytes by buying Megabytes.' }
  if ((state.scaleUpCount ?? 0) > 0) return { cue: 'Rebuild Kilobytes', detail: 'Build Kilobyte levels to reveal Megabytes again.' }
  if ((state.owned?.[kilobytes.id] ?? 0) > 0) return { cue: 'Scale Up', detail: 'Build up Kilobytes, then Scale Up to open Megabytes.' }
  return { cue: 'Get Kilobytes', detail: 'Let the Foundry supply your first Kilobytes.' }
}

const secondsToNext = (elapsed, interval) => interval - (elapsed % interval)

// Rule-specific banner readouts (F2 halt, F5 refresh, F9 corruption, F15 drift, F19 phase): text lines only.
export const getChallengeReadouts = state => {
  const challenge = getActiveChallenge(state)
  if (!challenge) return []
  const elapsed = state.challenges.activeSeconds ?? 0
  const run = state.challenges.run ?? {}
  switch (challenge.effect) {
    case 'writeLock':
      return [(run.haltSeconds ?? 0) > 0 ? `Production halted: ${formatChallengeTime(Math.ceil(run.haltSeconds))} left` : 'Production running']
    case 'hardRefresh':
      return [`Next refresh in ${formatChallengeTime(Math.ceil(secondsToNext(elapsed, HARD_REFRESH_INTERVAL_SECONDS)))} · ${run.refreshes ?? 0} survived`]
    case 'clockDrift':
      return [`Next tickspeed loss in ${formatChallengeTime(secondsToNext(elapsed, CLOCK_DRIFT_INTERVAL_SECONDS))}`]
    case 'dutyCycle': {
      const on = Math.floor(elapsed / DUTY_CYCLE_WINDOW_SECONDS) % 2 === 0
      return [`Tickspeed bonus ${on ? 'ON' : 'OFF'} for ${formatChallengeTime(Math.ceil(secondsToNext(elapsed, DUTY_CYCLE_WINDOW_SECONDS)))}`]
    }
    case 'bitRot':
      return [`Corruption ${formatCurrency(getBitRotCorruption(state))} vs ${formatCurrency(state.resources[MONEY_ID] ?? 0)} · ${state.challenges.bitRotLosses ?? 0} cycles lost`]
    default:
      return []
  }
}
