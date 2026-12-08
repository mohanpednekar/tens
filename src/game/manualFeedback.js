import { TIER_DEFINITIONS } from './layers.js'

// A live, committed balance edge, not a save field or an action to replay.
export const TIER_BALANCE_FEEDBACK = Symbol('tier balance feedback')

export const clearTierBalanceFeedback = state => {
  if (!state[TIER_BALANCE_FEEDBACK]) return state
  const { [TIER_BALANCE_FEEDBACK]: unused, ...rest } = state
  return rest
}

const TIER_REFILL_QUIET_MS = 3000

export const withTierBalanceFeedback = (before, next, at, sharesTap = false, from = before, to = next, scope = 'factory') => {
  if (!from || !to || from.resources === to.resources) return next
  const refilled = TIER_DEFINITIONS.filter(({ id }) => (from.resources?.[id] ?? 0) === 0 && (to.resources?.[id] ?? 0) > 0)
  if (!refilled.length) return next

  const previous = before[TIER_BALANCE_FEEDBACK]?.scope === scope ? before[TIER_BALANCE_FEEDBACK] : undefined
  const lastRefill = { ...previous?.lastRefill }
  let audible = false
  for (const { id } of refilled) {
    if (at - (lastRefill[id] ?? -Infinity) >= TIER_REFILL_QUIET_MS) audible = true
    // Even a muted refill restarts that tier's quiet period.
    lastRefill[id] = at
  }
  return { ...next, [TIER_BALANCE_FEEDBACK]: {
    scope,
    lastRefill,
    // Keep the same cue identity for muted refills (including batched updates).
    cue: audible ? { at, sharesTap } : previous?.cue,
  } }
}

// UI-only metadata. An enumerable symbol survives ordinary state spreads, but
// never enters JSON saves, exports or cloud progress.
export const MANUAL_FEEDBACK = Symbol('manual game feedback')
export const clearManualFeedback = state => {
  if (!state[MANUAL_FEEDBACK]) return state
  const { [MANUAL_FEEDBACK]: unused, ...rest } = state
  return rest
}

const beatsFor = {
  compile: [{ at: 0, text: 'Data Stream online', pulse: 'light' }],
  scaleUp: [{ at: 0, text: 'Scale Up complete', pulse: 'medium' }],
  overclock: [{ at: 0, text: 'Overclock engaged', pulse: 'medium' }, { at: 100, text: 'Production resumed', pulse: 'light' }],
  purge: [{ at: 0, text: 'Factory cleared', pulse: 'medium' }, { at: 170, text: 'Purge Points awarded', pulse: 'light' }],
  reformat: [{ at: 0, text: 'Foundry reformatted', pulse: 'heavy' }],
  reboot: [{ at: 0, text: 'Restarting the system', pulse: 'heavy' }, { at: 200, text: 'New era online', pulse: 'light' }],
}
const firstSequence = {
  compile: { duration: 780, scope: 'compile', beats: [
    { at: 0, text: 'Data Stream starting', pulse: 'light' },
    { at: 285, text: 'Data Stream online' },
  ] },
  purge: { duration: 900, scope: 'factory', beats: [
    { at: 0, text: 'Factory cleared', pulse: 'medium' },
    { at: 410, text: 'Purge Points awarded', pulse: 'light' },
  ] },
  reboot: { duration: 1450, scope: 'reboot', beats: [
    { at: 0, text: 'Restarting the system', pulse: 'heavy' },
    { at: 750, text: 'New era online', pulse: 'light' },
  ] },
}

const lifetimePurges = state => Math.max(state.purge?.count ?? 0, state.achievements?.counters?.purges ?? 0)
const isFirst = (id, state) => {
  switch (id) {
    case 'compile': return !state.intro?.mainGameUnlocked && !state.achievements?.earned?.itCompiles
      && !(state.achievements?.counters?.reformats > 0)
    case 'purge': return lifetimePurges(state) === 0 && (state.era?.count ?? 0) === 0
    case 'reboot': return (state.era?.count ?? 0) === 0
    default: return false
  }
}

const automated = (id, state) => {
  switch (id) {
    case 'purge': return state.autoPurge != null && state.autoPurgeEnabled !== false
    case 'overclock': return Boolean(state.autoOverclock) && state.autoOverclockEnabled !== false
    case 'scaleUp': return Boolean(state.autoScaleUp) && state.autoScaleUpEnabled !== false
    default: return false
  }
}

export const withManualFeedback = (id, action, { at, visible, reducedMotion }) => state => {
  const next = action(state)
  if (next === state || !visible || !beatsFor[id] || automated(id, state)) return next
  // A Factory challenge can use the Purge button without granting a normal Purge.
  if (id === 'purge' && state.challenges?.active) return next
  const active = state[MANUAL_FEEDBACK]
  if (active && at < active.until && active.scope) return { ...next, [MANUAL_FEEDBACK]: active }
  const first = !reducedMotion && isFirst(id, state) ? firstSequence[id] : undefined
  const feedback = first ?? {
    duration: reducedMotion ? 500 : 450,
    beats: reducedMotion ? [{ ...beatsFor[id].at(-1), at: 0, pulse: beatsFor[id][0].pulse }] : beatsFor[id],
  }
  const expires = at + feedback.duration
  return { ...next, [MANUAL_FEEDBACK]: {
    id, at, until: expires, beats: feedback.beats, scope: feedback.scope, reducedMotion,
    delta: id === 'purge' ? Math.max(0, (next.purge?.points ?? 0) - (state.purge?.points ?? 0))
      : id === 'reboot' ? Math.max(0, (next.eons?.balance ?? 0) - (state.eons?.balance ?? 0)) : null,
  } }
}

export const getManualProductionPause = (state, at, foreground) => {
  const event = state[MANUAL_FEEDBACK]
  if (!foreground || !event || at >= event.until) return null
  return event.scope ?? null
}
