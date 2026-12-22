// Run history of the three soft resets, for the Stats page. Each kind is grouped by the next bigger reset:
// Restages by Scale Up, Scale Ups by Overclock, Overclocks by Purge. Stored at `era.resetTrends`, because `era` is
// carried through every reset but a full Reset. Pure; engine.js supplies the clock and the counts.
//
// `{ purge, overclocks, restages, since: { [kind]: seconds }, open: { [kind]: bool }, groups: { [kind]: [group] } }`
// group (newest first) = `{ number, within, count, runs: [[runNumber, seconds | null]], endedEarly? }`: `number` is the
// parent reset the runs led up to, `within` that parent's own parent. `open` = groups[kind][0] still takes new runs.
// `purge` = the number the cycle in progress started with (a Challenge won mid-cycle also counts as a Purge).
// `endedEarly` = its Purge was given up by Restart Purge or Reboot, so the next cycle reuses the number.
export const RESET_TREND_KINDS = ['restage', 'scaleUp', 'overclock']
export const RESET_TREND_GROUP_LIMIT = 10
export const RESET_TREND_RUN_LIMIT = 20

const isCount = value => Number.isSafeInteger(value) && value >= 0
const isSeconds = value => Number.isFinite(value) && value >= 0
const orNull = (value, valid) => (valid(value) ? value : null)
const round = seconds => Math.round(seconds * 100) / 100
const mapKinds = read => Object.fromEntries(RESET_TREND_KINDS.map(kind => [kind, read(kind)]))

const normalizeGroup = group => {
  const runs = (Array.isArray(group?.runs) ? group.runs : [])
    .filter(run => Array.isArray(run) && isCount(run[0]) && run[0] > 0)
    .slice(0, RESET_TREND_RUN_LIMIT)
    .map(([number, seconds]) => [number, orNull(seconds, isSeconds)])
  return {
    number: orNull(group?.number, isCount),
    within: orNull(group?.within, isCount),
    count: Math.max(runs.length, isCount(group?.count) ? group.count : 0),
    runs,
    ...(group?.endedEarly === true ? { endedEarly: true } : {}),
  }
}

// Saved history can be missing (older progress) or damaged; whatever is readable is kept.
export const normalizeResetTrends = saved => ({
  purge: orNull(saved?.purge, isCount),
  overclocks: orNull(saved?.overclocks, isCount),
  restages: orNull(saved?.restages, isCount),
  since: mapKinds(kind => orNull(saved?.since?.[kind], isSeconds)),
  // An unreadable newest group is dropped below, so the one behind it must not reopen.
  open: mapKinds(kind => saved?.open?.[kind] === true && normalizeGroup(saved?.groups?.[kind]?.[0]).runs.length > 0),
  groups: mapKinds(kind => (Array.isArray(saved?.groups?.[kind]) ? saved.groups[kind] : [])
    .slice(0, RESET_TREND_GROUP_LIMIT).map(normalizeGroup).filter(group => group.runs.length > 0)),
})

const addRun = (trends, kind, { clock, startedAt, run, number, within }) => {
  // The run in progress when this history first appeared has no known number, so it can't be compared.
  if (run === null) return trends
  const groups = trends.groups[kind]
  const seconds = isSeconds(startedAt) && clock >= startedAt ? round(clock - startedAt) : null
  const current = trends.open[kind] && groups.length > 0 ? groups[0] : { count: 0, runs: [] }
  const next = {
    number,
    within,
    count: current.count + 1,
    runs: current.runs.length < RESET_TREND_RUN_LIMIT ? [...current.runs, [run, seconds]] : current.runs,
  }
  const past = trends.open[kind] ? groups.slice(1) : groups
  return {
    ...trends,
    open: { ...trends.open, [kind]: true },
    groups: { ...trends.groups, [kind]: [next, ...past].slice(0, RESET_TREND_GROUP_LIMIT) },
  }
}

const RESET_LEVEL = { restage: 0, scaleUp: 1, overclock: 2, cycle: 3, abandon: 3 }
// Which field of a group holds its Purge number.
const PURGE_FIELD = { scaleUp: 'within', overclock: 'number' }

// One reset happened. `reset` = a kind, 'cycle' (Purge) or 'abandon' (Restart Purge, Reboot). `context`, read from the state just
// before it: `clock` (Factory cycle seconds), `purge` (number of the Purge in progress), `scaleUps` (Scale Ups held),
// `overclocked` / `restaged` (whether one happened since its own bigger reset).
export const recordReset = (saved, reset, { clock = 0, purge: nextPurge = null, scaleUps = 0, overclocked = false, restaged = false } = {}) => {
  let trends = saved ?? normalizeResetTrends(null)
  const purge = trends.purge ?? nextPurge
  const endsCycle = RESET_LEVEL[reset] === RESET_LEVEL.cycle
  const overclocks = overclocked ? trends.overclocks : 0
  const restages = restaged ? trends.restages : 0
  const untouched = !overclocked && scaleUps === 0
  if (reset === 'restage') {
    trends = addRun(trends, 'restage', {
      clock, startedAt: trends.since.restage, run: restages === null ? null : restages + 1,
      number: scaleUps + 1, within: overclocks === null ? null : overclocks + 1,
    })
  } else if (reset === 'scaleUp') {
    trends = addRun(trends, 'scaleUp', {
      clock, startedAt: trends.since.scaleUp ?? (untouched ? 0 : null), run: scaleUps + 1,
      number: overclocks === null ? null : overclocks + 1, within: purge,
    })
  } else if (reset === 'overclock') {
    trends = addRun(trends, 'overclock', {
      clock, startedAt: trends.since.overclock ?? (overclocked ? null : 0), run: overclocks === null ? null : overclocks + 1,
      number: purge, within: null,
    })
  }
  const level = RESET_LEVEL[reset]
  const mark = endsCycle ? 0 : clock
  const groups = reset !== 'abandon' || purge === null ? trends.groups : mapKinds(kind => trends.groups[kind].map(group =>
    (PURGE_FIELD[kind] && group[PURGE_FIELD[kind]] === purge ? { ...group, endedEarly: true } : group)))
  return {
    ...trends,
    groups,
    purge: endsCycle ? null : purge,
    overclocks: endsCycle ? 0 : reset === 'overclock' && overclocks !== null ? overclocks + 1 : overclocks,
    restages: reset === 'restage' ? (restages === null ? null : restages + 1) : 0,
    since: mapKinds(kind => (RESET_LEVEL[kind] <= level ? mark : trends.since[kind])),
    open: mapKinds(kind => (RESET_LEVEL[kind] < level ? false : trends.open[kind])),
  }
}

const timed = group => (group?.runs ?? []).filter(([, seconds]) => seconds !== null)
const mean = values => (values.length > 0 ? values.reduce((sum, value) => sum + value, 0) / values.length : null)
const speedup = (before, after) => (before > 0 && after > 0 ? before / after : null)

export const getGroupAverage = group => mean(timed(group).map(([, seconds]) => seconds))

// Like for like: only run numbers both groups timed count, so a half-finished group isn't flattered by missing its
// slower late runs. `ratio` = earlier time ÷ later time over those runs (2 = twice as fast); null when nothing matches.
export const compareGroups = (later, earlier) => {
  const earlierByNumber = new Map(timed(earlier))
  const runs = timed(later).filter(([number]) => earlierByNumber.has(number)).map(([number, seconds]) => ({
    number, seconds, earlierSeconds: earlierByNumber.get(number), ratio: speedup(earlierByNumber.get(number), seconds),
  }))
  const average = mean(runs.map(run => run.seconds))
  const earlierAverage = mean(runs.map(run => run.earlierSeconds))
  return { runs, average, earlierAverage, ratio: speedup(earlierAverage, average) }
}
