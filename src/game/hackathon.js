// Hackathon (epic #1374): a weekly ladder, levels 0–10 from 0 (seeded rival bots behind HACKATHON_RIVALS, off). Pure functions only; time-dependent ones
// take `nowMs` and none reads the clock itself. Each week has one problem per UTC day, playable only on its day (no
// catch-up; unused attempts lapse); each allows HACKATHON_LEVELS + 1 − level attempts and its best attempt counts; the
// week's score is the sum of the best scores. From HACKATHON_PRACTICE_MIN_LEVEL, HACKATHON_PRACTICE_PER_WEEK Practice
// runs a week (lapsing at the weekly reset) never count toward anything.
// This module holds the ladder core (movement bands, attempts, the rival field, ranking, weekly settlement) and the
// playable problem runs (`tickHackathon`, `startHackathonRun`, `playHackathonRun`, `finishHackathonRun`).
import { DAILY_GENERATOR_VERSION, advanceTrackedRun, createTrackedRun, generateNamespacedChallenge, getRunProgress, getRunValue, isRunWon, isTrackedRunOver, playTrackedRun } from './dailyChallenges'
import { isDailyChallengesAvailable } from './engine'
import {
  HACKATHON_FEATURE,
  HACKATHON_RIVALS,
  HACKATHON_GROUP_SIZE,
  HACKATHON_LEVELS,
  HACKATHON_POINTS_AT_REFERENCE,
  HACKATHON_PRACTICE_MIN_LEVEL,
  HACKATHON_PRACTICE_PER_WEEK,
  HACKATHON_PROBLEM_FORMAT_ID,
  HACKATHON_PROBLEMS_PER_WEEK,
  HACKATHON_RESULT_HISTORY_WEEKS,
  HACKATHON_RIVAL_JITTER,
  HACKATHON_SKILL_SPAN_DECADES,
  HACKATHON_TIME_SYNC_MAX_AGE_MS,
} from './layers'

const WEEK_MS = 7 * 86400000
// Saved week instants outside this range (a corrupt save or a wildly wrong clock) are dropped on load.
const MIN_WEEK_MS = Date.UTC(2020, 0, 1)
const MAX_WEEK_MS = Date.UTC(2100, 0, 1)
// Catch-up beyond this many weeks is exact without iterating: the weeks before it would be pruned from `results`, and
// an empty week drops any level to 0, so the level is 0 by then whatever it was.
const MAX_CATCH_UP_WEEKS = HACKATHON_RESULT_HISTORY_WEEKS + HACKATHON_LEVELS
const WEEK_ID_PATTERN = /^\d{4}-W\d{2}$/
const DATE_ID_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export const isHackathonAvailable = state => HACKATHON_FEATURE.enabled && isDailyChallengesAvailable(state)

// Levels run 0 (where every player starts) to HACKATHON_LEVELS. Rival maths only exists for levels 1+ (`rivalLevel`).
export const clampLevel = level => Math.min(HACKATHON_LEVELS, Math.max(0, Math.floor(Number.isFinite(level) ? level : 0)))
const rivalLevel = level => Math.max(1, clampLevel(level))

// Weekly movement for a group of HACKATHON_GROUP_SIZE at level n: the top (100 - 10n) move up, the bottom 10(n - 1)
// move down and the middle 10 stay (scaled to the group size). Level 1 has no down band; level 10 has no up band.
export const getMovementBands = level => {
  const n = rivalLevel(level)
  const tenth = HACKATHON_GROUP_SIZE / 10
  const up = n < HACKATHON_LEVELS ? (10 - n) * tenth : 0
  const down = (n - 1) * tenth
  return { up, stay: HACKATHON_GROUP_SIZE - up - down, down }
}

// The level after a week finished at `rank` (1 = best, HACKATHON_GROUP_SIZE = last) in a level-`level` group.
export const getLevelAfterRank = (level, rank) => {
  const n = rivalLevel(level)
  const { up, stay } = getMovementBands(n)
  if (rank <= up) return clampLevel(n + 1)
  if (rank <= up + stay) return n
  return clampLevel(n - 1)
}

const binomial = (n, k) => {
  let value = 1
  for (let i = 1; i <= k; i++) value = value * (n - k + i) / i
  return value
}

// Long-run share of players at each level if ranks were random: Binomial(levels - 1, ½), i.e. C(9, n - 1) / 512.
export const getStationaryShare = level => binomial(HACKATHON_LEVELS - 1, rivalLevel(level) - 1) / 2 ** (HACKATHON_LEVELS - 1)

// The skill-quantile band [low, high) a level's rivals are drawn from (0 = weakest, 1 = strongest): the cumulative
// stationary share below the level, then up to and including it.
export const getLevelSkillBand = level => {
  const n = rivalLevel(level)
  let low = 0
  for (let i = 1; i < n; i++) low += getStationaryShare(i)
  return [low, low + getStationaryShare(n)]
}

// Time multiplier against the round's reference-bot time for a skill quantile: 10^(span × (½ − q)). With a span of
// 0.4 decades, the median player matches the reference bot and the extremes take ~1.58× and ~0.63× its time.
export const getSkillTimeMultiplier = quantile => 10 ** (HACKATHON_SKILL_SPAN_DECADES * (0.5 - quantile))

const hashString = text => {
  let hash = 2166136261
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

const createRng = seed => {
  let value = seed || 1
  return () => {
    value = (value + 0x6d2b79f5) >>> 0
    let t = value
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Attempts allowed per problem at a level: 11 at level 0, one fewer per level, 1 at level 10.
export const getAttemptsAllowed = level => HACKATHON_LEVELS + 1 - clampLevel(level)

// Comparable time for one attempt: the winning time, or for an unfinished run the time limit divided by the share of
// the way to the target it got (from its own start). Never extrapolated from the time played, so ending early never
// beats playing on, and every unfinished run scores below a win. No progress at all is Infinity.
export const getEffectiveSeconds = ({ won, seconds, limitSeconds, progress }) => {
  if (won && Number.isFinite(seconds) && seconds > 0) return seconds
  return progress > 0 && Number.isFinite(limitSeconds) && limitSeconds > 0 ? limitSeconds / Math.min(progress, 1) : Infinity
}

// One attempt's score: HACKATHON_POINTS_AT_REFERENCE × reference-bot time / effective time (100 = matched the bot).
// Anything not finite and positive (a missing reference, an overflowing ratio) scores 0.
export const getAttemptPoints = (effectiveSeconds, referenceSeconds) => {
  if (!(Number.isFinite(effectiveSeconds) && effectiveSeconds > 0 && Number.isFinite(referenceSeconds) && referenceSeconds > 0)) return 0
  const points = HACKATHON_POINTS_AT_REFERENCE * referenceSeconds / effectiveSeconds
  return Number.isFinite(points) ? points : 0
}

// The HACKATHON_GROUP_SIZE - 1 rivals of a (week, level) group: each a week total of points (higher is better),
// sorted best first. Skill quantiles are stratified evenly across the level's band; each rival solves every problem
// of the week at its skill's time multiplier, with a seeded ±HACKATHON_RIVAL_JITTER log-jitter per problem, so the
// board looks like a field rather than a staircase. Deterministic.
export const getRivalPoints = (weekId, level) => {
  const n = rivalLevel(level)
  const [low, high] = getLevelSkillBand(n)
  const rng = createRng(hashString(`hackathon|${weekId}|L${n}`))
  const count = HACKATHON_GROUP_SIZE - 1
  const totals = []
  for (let i = 0; i < count; i++) {
    const multiplier = getSkillTimeMultiplier(low + ((i + 0.5) / count) * (high - low))
    let total = 0
    for (let day = 0; day < HACKATHON_PROBLEMS_PER_WEEK; day++) {
      total += HACKATHON_POINTS_AT_REFERENCE / (multiplier * 10 ** (HACKATHON_RIVAL_JITTER * (2 * rng() - 1)))
    }
    totals.push(total)
  }
  return totals.sort((a, b) => b - a)
}

// 1-based rank among the rivals by week points; the player wins ties.
export const getPlayerRank = (points, rivalPoints) => 1 + rivalPoints.filter(total => total > points).length

// --- Weeks (ISO, Monday 00:00 UTC — the Weekly Sprint's boundary) ---------------------------------------------------

export const getWeekStartMs = nowMs => {
  const date = new Date(nowMs)
  const day = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  return day - ((date.getUTCDay() + 6) % 7) * 86400000
}

export const getWeekId = nowMs => {
  const monday = new Date(getWeekStartMs(nowMs))
  const thursday = new Date(monday.getTime() + 3 * 86400000)
  const year = thursday.getUTCFullYear()
  const week = Math.ceil(((thursday - Date.UTC(year, 0, 1)) / 86400000 + 1) / 7)
  return `${year}-W${String(week).padStart(2, '0')}`
}

export const getMsUntilNextWeek = nowMs => getWeekStartMs(nowMs) + WEEK_MS - nowMs

// --- State --------------------------------------------------------------------------------------------------------
// `hackathon` = { level, joinedWeek, joinedAt, settledAt, problems: { [dateId]: { attempts, bestPoints } },
// practice: { weekId, used }, results: { [weekId]: { level, rank, outcome, points } }, run, lastRun }. `run` = the
// active problem run or null: a tracked run (`createTrackedRun`) + `{ problemId, practice, startValue,
// referenceSeconds }`; `lastRun` = `{ problemId, practice, won, seconds, points }` of the last one finished, or null;
// `seenDay` = the latest UTC date id seen (a problem before it never reopens); `clock` = `{ offsetMs, syncedAt }`, the
// last time sync with the game's host (`services/timeSync`): `offsetMs` turns the device clock into host time
// (the hook ticks on its own session offset), and `syncedAt` (host time) is consumed by the next run start. `joinedAt`/`settledAt` are week-start instants (ms); every
// week from the join week up to (not including) the current one is settled exactly once. `level` only changes at
// settlement, so it is the level held all week.

export const createInitialHackathonState = () => ({ level: 0, joinedWeek: null, joinedAt: null, settledAt: null, problems: {}, practice: { weekId: null, used: 0 }, results: {}, run: null, lastRun: null, seenDay: null, clock: { offsetMs: 0, syncedAt: null } })

const weekStartOrNull = value => (Number.isFinite(value) && value >= MIN_WEEK_MS && value < MAX_WEEK_MS ? getWeekStartMs(value) : null)
const isPlainObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const nonNegative = value => (Number.isFinite(value) && value > 0 ? value : 0)

export const normalizeHackathonState = saved => {
  const initial = createInitialHackathonState()
  if (!isPlainObject(saved)) return initial
  const pick = (map, pattern, read) => Object.fromEntries(Object.entries(isPlainObject(map) ? map : {})
    .filter(([id, entry]) => pattern.test(id) && isPlainObject(entry))
    .map(([id, entry]) => [id, read(entry)]))
  return {
    // Saves written before level 0 (PR #1385) hold an unjoined `level: 1` default: a player who never joined starts at 0.
    level: weekStartOrNull(saved.joinedAt) === null ? 0 : clampLevel(saved.level),
    joinedWeek: typeof saved.joinedWeek === 'string' && WEEK_ID_PATTERN.test(saved.joinedWeek) ? saved.joinedWeek : null,
    joinedAt: weekStartOrNull(saved.joinedAt),
    settledAt: weekStartOrNull(saved.joinedAt) === null ? null : weekStartOrNull(saved.settledAt) ?? weekStartOrNull(saved.joinedAt),
    problems: pick(saved.problems, DATE_ID_PATTERN, entry => ({
      attempts: Math.min(HACKATHON_LEVELS + 1, Math.floor(nonNegative(entry.attempts))),
      bestPoints: nonNegative(entry.bestPoints),
    })),
    practice: isPlainObject(saved.practice) && typeof saved.practice.weekId === 'string' && WEEK_ID_PATTERN.test(saved.practice.weekId)
      ? { weekId: saved.practice.weekId, used: Math.min(HACKATHON_PRACTICE_PER_WEEK, Math.floor(nonNegative(saved.practice.used))) }
      : initial.practice,
    results: pick(saved.results, WEEK_ID_PATTERN, entry => ({
      level: clampLevel(entry.level),
      rank: entry.rank === null ? null : Math.min(HACKATHON_GROUP_SIZE, Math.max(1, Math.floor(entry.rank) || HACKATHON_GROUP_SIZE)),
      outcome: ['up', 'stay', 'down'].includes(entry.outcome) ? entry.outcome : 'stay',
      points: nonNegative(entry.points),
    })),
    run: normalizeRun(saved.run),
    lastRun: normalizeLastRun(saved.lastRun),
    clock: {
      // A saved offset over a year is nonsense; the next sync replaces it anyway.
      offsetMs: isFiniteNumber(saved.clock?.offsetMs) && Math.abs(saved.clock.offsetMs) < 366 * 86400000 ? saved.clock.offsetMs : 0,
      syncedAt: null, // a sync is never carried across a load: each start needs a fresh one
    },
    seenDay: typeof saved.seenDay === 'string' && DATE_ID_PATTERN.test(saved.seenDay) && weekStartOrNull(Date.parse(`${saved.seenDay}T00:00:00Z`)) !== null ? saved.seenDay : null,
  }
}

const isFiniteNumber = value => Number.isFinite(value)
// A saved run is kept only when it is structurally playable; anything else is dropped (a spent attempt stays spent).
const normalizeRun = run => (isPlainObject(run) && typeof run.problemId === 'string' && DATE_ID_PATTERN.test(run.problemId)
  && isPlainObject(run.def) && isPlainObject(run.def.objective) && isPlainObject(run.game) && isPlainObject(run.metrics)
  && [run.startedAt, run.lastTickAt, run.simSeconds, run.referenceSeconds, run.def.objective.target].every(isFiniteNumber)
  && run.def.stepSeconds > 0 && run.def.limitSeconds > 0
  ? { ...run, practice: run.practice === true, startValue: nonNegative(run.startValue) }
  : null)
const normalizeLastRun = lastRun => (isPlainObject(lastRun) && typeof lastRun.problemId === 'string' && DATE_ID_PATTERN.test(lastRun.problemId)
  ? { problemId: lastRun.problemId, practice: lastRun.practice === true, won: lastRun.won === true, seconds: isFiniteNumber(lastRun.seconds) ? lastRun.seconds : null, points: nonNegative(lastRun.points) }
  : null)

const getHackathon = state => state.hackathon ?? createInitialHackathonState()
const getDateId = nowMs => new Date(nowMs).toISOString().slice(0, 10)
const getDateWeekId = dateId => getWeekId(Date.parse(`${dateId}T00:00:00Z`))

// Joins the ladder in the current week (level 0) the first time the Hackathon is available. Same reference otherwise.
export const joinHackathon = nowMs => state => {
  const hackathon = getHackathon(state)
  if (!isHackathonAvailable(state) || hackathon.joinedAt !== null) return state
  const weekStart = getWeekStartMs(nowMs)
  return { ...state, hackathon: { ...hackathon, joinedWeek: getWeekId(nowMs), joinedAt: weekStart, settledAt: weekStart } }
}

// Today's problem: one per UTC day, playable only on that day (no catch-up), so a day's unused attempts lapse at midnight.
export const getTodayProblemId = nowMs => getDateId(nowMs)

export const getAttemptsLeft = (state, problemId) =>
  Math.max(0, getAttemptsAllowed(getHackathon(state).level) - (getHackathon(state).problems[problemId]?.attempts ?? 0))

// Spends one attempt on today's problem. Same reference when unavailable, not joined, a past week is still unsettled
// (the level, and so the allowance, would be stale), the problem is not today's, or no attempts are left.
// `seenDay` is the latest UTC day the ladder has seen (a high-water mark, like `settledAt` for weeks): a clock set back
// can't reopen an earlier day's problem.
const isBeforeSeenDay = (hackathon, problemId) => hackathon.seenDay !== null && hackathon.seenDay !== undefined && problemId < hackathon.seenDay

const markSeenDay = nowMs => state => {
  const hackathon = getHackathon(state)
  const today = getTodayProblemId(nowMs)
  if (hackathon.joinedAt === null || (hackathon.seenDay && hackathon.seenDay >= today)) return state
  return { ...state, hackathon: { ...hackathon, seenDay: today } }
}

export const startHackathonAttempt = (problemId, nowMs) => state => {
  const hackathon = getHackathon(state)
  if (!isHackathonAvailable(state) || hackathon.joinedAt === null || hackathon.settledAt !== getWeekStartMs(nowMs)) return state
  if (problemId !== getTodayProblemId(nowMs) || isBeforeSeenDay(hackathon, problemId)) return state
  if (getAttemptsLeft(state, problemId) <= 0) return state
  const problem = hackathon.problems[problemId] ?? { attempts: 0, bestPoints: 0 }
  return { ...state, hackathon: { ...hackathon, problems: { ...hackathon.problems, [problemId]: { ...problem, attempts: problem.attempts + 1 } } } }
}

// Records an attempt's points on today's problem, which must have a spent attempt; only a better, finite score replaces
// the best. An attempt that finishes after its UTC day ends is not recorded (no catch-up).
export const recordHackathonAttempt = (problemId, points, nowMs) => state => {
  const hackathon = getHackathon(state)
  const problem = hackathon.problems[problemId]
  if (!isHackathonAvailable(state) || !problem || problem.attempts <= 0 || problemId !== getTodayProblemId(nowMs)) return state
  if (!Number.isFinite(points) || !(points > problem.bestPoints)) return state
  return { ...state, hackathon: { ...hackathon, problems: { ...hackathon.problems, [problemId]: { ...problem, bestPoints: points } } } }
}

// Practice runs left this week: HACKATHON_PRACTICE_PER_WEEK from level HACKATHON_PRACTICE_MIN_LEVEL, 0 below it.
// The count belongs to the week (`practice.weekId`), so unused runs lapse at the weekly reset.
export const getPracticeLeft = (state, nowMs) => {
  const hackathon = getHackathon(state)
  if (hackathon.level < HACKATHON_PRACTICE_MIN_LEVEL) return 0
  const used = hackathon.practice?.weekId === getWeekId(nowMs) ? hackathon.practice.used : 0
  return Math.max(0, HACKATHON_PRACTICE_PER_WEEK - used)
}

// Spends one Practice run (on today's problem; it records nothing and never affects the ladder). Same reference when
// unavailable, not joined, a past week is unsettled, or none are left.
export const startHackathonPractice = nowMs => state => {
  const hackathon = getHackathon(state)
  if (!isHackathonAvailable(state) || hackathon.joinedAt === null || hackathon.settledAt !== getWeekStartMs(nowMs)) return state
  if (getPracticeLeft(state, nowMs) <= 0 || isBeforeSeenDay(hackathon, getTodayProblemId(nowMs))) return state
  const weekId = getWeekId(nowMs)
  const used = hackathon.practice?.weekId === weekId ? hackathon.practice.used : 0
  return { ...state, hackathon: { ...hackathon, practice: { weekId, used: used + 1 } } }
}

// The current week's total: the sum of each problem's best score.
export const getWeekPoints = (state, weekId) => Object.entries(getHackathon(state).problems)
  .filter(([problemId]) => getDateWeekId(problemId) === weekId)
  .reduce((total, [, problem]) => total + problem.bestPoints, 0)

const pruneWeeks = map => Object.fromEntries(Object.entries(map).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, HACKATHON_RESULT_HISTORY_WEEKS))

// One settled week (maintainer, 2026-12-05): a week with no score drops any level to 0; a scoring week lifts level 0 to
// 1 (every scorer qualifies, unranked) and moves levels 1+ by rank in the group, never below 1. With HACKATHON_RIVALS
// off the group's rivals score nothing, so any score ranks 1st and moves up a level (level 10 stays).
const ABSENT_RIVALS = Array(HACKATHON_GROUP_SIZE - 1).fill(0)
export const getWeekMove = (level, points, weekId) => {
  const from = clampLevel(level)
  if (!(points > 0)) return { rank: null, next: 0 }
  if (from === 0) return { rank: null, next: 1 }
  const rank = getPlayerRank(points, HACKATHON_RIVALS.enabled ? getRivalPoints(weekId, from) : ABSENT_RIVALS)
  return { rank, next: Math.max(1, getLevelAfterRank(from, rank)) }
}

// Settles every finished week since the last settlement, in order: record the week's points, rank and outcome and move
// the level (getWeekMove); that week's problems are dropped. Same reference
// when nothing is due.
export const settleHackathon = nowMs => state => {
  const hackathon = getHackathon(state)
  if (hackathon.joinedAt === null) return state
  const currentStart = getWeekStartMs(nowMs)
  let weekStart = hackathon.settledAt ?? hackathon.joinedAt
  // `settledAt` is a high-water mark: after a clock rollback nothing settles (and attempts stay refused) until the
  // clock is past it again, so a recorded week is never settled twice.
  if (weekStart >= currentStart) return state
  let { level } = hackathon
  if (weekStart < currentStart - MAX_CATCH_UP_WEEKS * WEEK_MS) {
    weekStart = currentStart - MAX_CATCH_UP_WEEKS * WEEK_MS
    level = 0
  }
  const results = { ...hackathon.results }
  for (; weekStart < currentStart; weekStart += WEEK_MS) {
    const weekId = getWeekId(weekStart)
    if (results[weekId]) continue
    const points = getWeekPoints(state, weekId)
    const { rank, next } = getWeekMove(level, points, weekId)
    results[weekId] = { level, rank, outcome: next > level ? 'up' : next < level ? 'down' : 'stay', points }
    level = next
  }
  const problems = Object.fromEntries(Object.entries(hackathon.problems).filter(([problemId]) => Date.parse(`${problemId}T00:00:00Z`) >= currentStart))
  return { ...state, hackathon: { ...hackathon, level, settledAt: currentStart, problems, results: pruneWeeks(results) } }
}

// --- Problem runs ------------------------------------------------------------------------------------------------
// A problem is a Sprint-format challenge (HACKATHON_PROBLEM_FORMAT_ID) generated per UTC date in the 'hackathon' seed
// namespace: the same problem at every level (difficulty comes from the rivals). Practice plays the exact same problem.
// One run at a time. A run ends when it wins, at its time limit, when the player finishes it, or at the end of its UTC
// day (a problem is only playable on its day); its score is then recorded, timestamped inside that day.

const DAY_MS = 86400000
const getDayEndMs = problemId => Date.parse(`${problemId}T00:00:00Z`) + DAY_MS

// `{ def, startGame, referenceSeconds }` for a date's problem. Deterministic and memoised by the generator.
export const getHackathonProblem = problemId => {
  const { def, startGame, validation } = generateNamespacedChallenge(problemId, HACKATHON_PROBLEM_FORMAT_ID, 'hackathon')
  return { def, startGame, referenceSeconds: validation.botSeconds }
}

// The reference bot's winning time on a problem (seconds), shown to every player on the ladder (the same at every
// level). Null when the Hackathon is unavailable or not joined.
export const getHackathonReferenceSeconds = (state, problemId) => {
  if (!isHackathonAvailable(state) || getHackathon(state).joinedAt === null || !DATE_ID_PATTERN.test(problemId)) return null
  return getHackathonProblem(problemId).referenceSeconds
}

// Share of the way from the run's own start to its target (its head start is not progress).
export const getHackathonRunProgress = run => getRunProgress(run, run.startValue)

export const getHackathonRunPoints = run => getAttemptPoints(getEffectiveSeconds({
  won: isRunWon(run),
  seconds: run.simSeconds,
  limitSeconds: run.def.limitSeconds,
  progress: getHackathonRunProgress(run),
}), run.referenceSeconds)

const setHackathon = (state, patch) => ({ ...state, hackathon: { ...getHackathon(state), ...patch } })

// Ends the active run: an attempt's points are recorded on its problem (timestamped no later than the end of its
// day); a Practice run records nothing. `lastRun` keeps the outcome for display.
const endRun = (state, endMs) => {
  const { run } = getHackathon(state)
  if (!run) return state
  const won = isRunWon(run)
  const points = getHackathonRunPoints(run)
  // Clamped into the run's own day on both sides, so a clock set back (or forward) can't lose the record.
  const dayEnd = getDayEndMs(run.problemId)
  const recordAt = Math.max(dayEnd - DAY_MS, Math.min(endMs, dayEnd - 1))
  const recorded = run.practice ? state : recordHackathonAttempt(run.problemId, points, recordAt)(state)
  return setHackathon(recorded, { run: null, lastRun: { problemId: run.problemId, practice: run.practice, won, seconds: won ? run.simSeconds : null, points } })
}

// Advances the active run to `nowMs` (or the end of its day), and ends it once it is over. A run from another
// generator version can't be played: it is dropped (the attempt stays spent).
const advanceRun = nowMs => state => {
  const { run } = getHackathon(state)
  if (!run) return state
  if (run.def.generatorVersion !== DAILY_GENERATOR_VERSION) return setHackathon(state, { run: null })
  const dayEnd = getDayEndMs(run.problemId)
  const advanced = advanceTrackedRun(run, Math.min(nowMs, dayEnd))
  const next = advanced === run ? state : setHackathon(state, { run: advanced })
  return isTrackedRunOver(advanced) || nowMs >= dayEnd ? endRun(next, nowMs) : next
}

// Whether the Hackathon's clock has anything to do: available, or joined earlier (a lapsed player still settles).
export const needsHackathonClock = state => isHackathonAvailable(state) || getHackathon(state).joinedAt !== null

// The Hackathon's clock: joins once available, marks the day seen, advances (and ends) the active run, then settles finished weeks — in
// that order, so a run that crosses the weekly reset is recorded before its week settles. Same reference when idle.
export const tickHackathon = nowMs => state => {
  if (!needsHackathonClock(state)) return state
  return settleHackathon(nowMs)(advanceRun(nowMs)(markSeenDay(nowMs)(joinHackathon(nowMs)(state))))
}

// --- Time sync ----------------------------------------------------------------------------------------------------

// Records a successful sync: the offset to the host's clock and the host time it was taken at.
export const recordHackathonTimeSync = (offsetMs, syncedAtMs) => state => {
  if (!Number.isFinite(offsetMs) || !Number.isFinite(syncedAtMs)) return state
  return setHackathon(state, { clock: { offsetMs, syncedAt: syncedAtMs } })
}

// A run may start only within HACKATHON_TIME_SYNC_MAX_AGE_MS after a sync that no start has used yet.
export const hasFreshTimeSync = (state, nowMs) => {
  const syncedAt = getHackathon(state).clock?.syncedAt
  return Number.isFinite(syncedAt) && nowMs >= syncedAt && nowMs - syncedAt <= HACKATHON_TIME_SYNC_MAX_AGE_MS
}

// Starts a run on today's problem: an attempt (`practice` false) or a Practice run, consuming the fresh time sync it
// requires. `nowMs` is host time. Same reference when there is no fresh sync; any other refusal (a run already
// active, the attempt/Practice run refused) still uses up the sync, so one sync never serves two starts.
export const startHackathonRun = (nowMs, { practice = false } = {}) => state => {
  if (!hasFreshTimeSync(state, nowMs)) return state
  const ticked = tickHackathon(nowMs)(state)
  const consumeSync = s => setHackathon(s, { clock: { ...getHackathon(s).clock, syncedAt: null } })
  if (getHackathon(ticked).run) return consumeSync(ticked)
  const problemId = getTodayProblemId(nowMs)
  const spent = practice ? startHackathonPractice(nowMs)(ticked) : startHackathonAttempt(problemId, nowMs)(ticked)
  if (spent === ticked) return consumeSync(ticked)
  const { def, startGame, referenceSeconds } = getHackathonProblem(problemId)
  const tracked = createTrackedRun(def, startGame, nowMs)
  const { clock } = getHackathon(spent)
  return setHackathon(spent, {
    run: { ...tracked, problemId, practice, startValue: getRunValue(tracked), referenceSeconds },
    clock: { ...clock, syncedAt: null },
  })
}

// One Factory action in the active run (the Sprint run actions), ending the run if it meets the objective.
export const playHackathonRun = (actionName, arg, nowMs) => state => {
  const ticked = tickHackathon(nowMs)(state)
  const { run } = getHackathon(ticked)
  if (!run) return ticked
  const played = playTrackedRun(run, actionName, arg)
  if (played === run) return ticked
  const next = setHackathon(ticked, { run: played })
  return isTrackedRunOver(played) ? endRun(next, nowMs) : next
}

// Ends the active run now and scores it as it stands.
export const finishHackathonRun = nowMs => state => endRun(tickHackathon(nowMs)(state), nowMs)
