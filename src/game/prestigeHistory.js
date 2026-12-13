// Stats history is independent of the pinnable System log. Its insertion order remains
// correct even when multiple offline resets share the same wall-clock timestamp.
export const PRESTIGE_HISTORY_LIMIT = 10

export const validRunSeconds = seconds => Number.isFinite(seconds) && seconds >= 0

export const getRecentPrestiges = state => {
  if (Array.isArray(state.era?.recentPrestiges)) return state.era.recentPrestiges.slice(0, PRESTIGE_HISTORY_LIMIT)
  // Older saves kept Purge events, but not their durations. A timestamp difference
  // would count time away and can cross a restart or challenge, so don't estimate.
  const legacy = state.prestigeMuseum?.history
  return Array.isArray(legacy) ? legacy.slice(0, PRESTIGE_HISTORY_LIMIT).map(entry => ({
    kind: 'purge',
    number: entry?.purgeNumber,
    seconds: null,
  })) : []
}

export const recordPrestige = (state, kind, number, seconds) => [
  { kind, number, seconds: validRunSeconds(seconds) ? seconds : null },
  ...getRecentPrestiges(state).slice(0, PRESTIGE_HISTORY_LIMIT - 1),
]
