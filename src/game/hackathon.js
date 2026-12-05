// Hackathon (epic #1374): a weekly 10-level ladder against seeded rival bots. Pure functions only; time-dependent ones
// take `nowMs` and none reads the clock itself. Each week has one problem per UTC day, playable only on its day (no
// catch-up; unused attempts lapse); each allows HACKATHON_LEVELS + 1 − level attempts and its best attempt counts; the
// week's score is the sum of the best scores. From HACKATHON_PRACTICE_MIN_LEVEL, HACKATHON_PRACTICE_PER_WEEK Practice
// runs a week (lapsing at the weekly reset) never count toward anything.
// This module holds the ladder core: movement bands, attempts, the rival field, ranking and weekly settlement.
// The playable problem runs build on it.
import { isDailyChallengesAvailable } from './engine'
import {
  HACKATHON_FEATURE,
  HACKATHON_GROUP_SIZE,
  HACKATHON_LEVELS,
  HACKATHON_POINTS_AT_REFERENCE,
  HACKATHON_PRACTICE_MIN_LEVEL,
  HACKATHON_PRACTICE_PER_WEEK,
  HACKATHON_PROBLEMS_PER_WEEK,
  HACKATHON_RESULT_HISTORY_WEEKS,
  HACKATHON_RIVAL_JITTER,
  HACKATHON_SKILL_SPAN_DECADES,
} from './layers'

const WEEK_MS = 7 * 86400000
// Saved week instants outside this range (a corrupt save or a wildly wrong clock) are dropped on load.
const MIN_WEEK_MS = Date.UTC(2020, 0, 1)
const MAX_WEEK_MS = Date.UTC(2100, 0, 1)
// Catch-up beyond this many weeks is exact without iterating: the weeks before it would be pruned from `results`, and
// at least HACKATHON_LEVELS empty weeks follow any played one, so the level is 1 by then.
const MAX_CATCH_UP_WEEKS = HACKATHON_RESULT_HISTORY_WEEKS + HACKATHON_LEVELS
const WEEK_ID_PATTERN = /^\d{4}-W\d{2}$/
const DATE_ID_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export const isHackathonAvailable = state => HACKATHON_FEATURE.enabled && isDailyChallengesAvailable(state)

export const clampLevel = level => Math.min(HACKATHON_LEVELS, Math.max(1, Math.floor(Number.isFinite(level) ? level : 1)))

// Weekly movement for a group of HACKATHON_GROUP_SIZE at level n: the top (100 - 10n) move up, the bottom 10(n - 1)
// move down and the middle 10 stay (scaled to the group size). Level 1 has no down band; level 10 has no up band.
export const getMovementBands = level => {
  const n = clampLevel(level)
  const tenth = HACKATHON_GROUP_SIZE / 10
  const up = n < HACKATHON_LEVELS ? (10 - n) * tenth : 0
  const down = (n - 1) * tenth
  return { up, stay: HACKATHON_GROUP_SIZE - up - down, down }
}

// The level after a week finished at `rank` (1 = best, HACKATHON_GROUP_SIZE = last) in a level-`level` group.
export const getLevelAfterRank = (level, rank) => {
  const n = clampLevel(level)
  const { up, stay } = getMovementBands(n)
  if (rank <= up) return clampLevel(n + 1)
  if (rank <= up + stay) return n
  return clampLevel(n - 1)
}

export const getOutcome = (level, rank) => {
  const next = getLevelAfterRank(level, rank)
  return next > level ? 'up' : next < level ? 'down' : 'stay'
}

const binomial = (n, k) => {
  let value = 1
  for (let i = 1; i <= k; i++) value = value * (n - k + i) / i
  return value
}

// Long-run share of players at each level if ranks were random: Binomial(levels - 1, ½), i.e. C(9, n - 1) / 512.
export const getStationaryShare = level => binomial(HACKATHON_LEVELS - 1, clampLevel(level) - 1) / 2 ** (HACKATHON_LEVELS - 1)

// The skill-quantile band [low, high) a level's rivals are drawn from (0 = weakest, 1 = strongest): the cumulative
// stationary share below the level, then up to and including it.
export const getLevelSkillBand = level => {
  const n = clampLevel(level)
  let low = 0
  for (let i = 1; i < n; i++) low += getStationaryShare(i)
  return [low, low + getStationaryShare(n)]
}

// Time multiplier against the round's reference-bot time for a skill quantile: 10^(span × (½ − q)). With a span of
// one decade, the median player matches the reference bot and the extremes take ~3.2× and ~0.32× its time.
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

// Attempts allowed per problem at a level: 10 at level 1, one fewer per level, 1 at level 10.
export const getAttemptsAllowed = level => HACKATHON_LEVELS + 1 - clampLevel(level)

// Comparable time for one attempt: the winning time, or for an unfinished run the time it was on pace for
// (run seconds / progress fraction). No progress at all is Infinity.
export const getEffectiveSeconds = ({ won, seconds, runSeconds, progress }) => {
  if (won && Number.isFinite(seconds) && seconds > 0) return seconds
  return progress > 0 && Number.isFinite(runSeconds) ? runSeconds / Math.min(progress, 1) : Infinity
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
  const n = clampLevel(level)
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
// practice: { weekId, used }, results: { [weekId]: { level, rank, outcome, points } } }. `joinedAt`/`settledAt` are week-start instants (ms); every
// week from the join week up to (not including) the current one is settled exactly once. `level` only changes at
// settlement, so it is the level held all week.

export const createInitialHackathonState = () => ({ level: 1, joinedWeek: null, joinedAt: null, settledAt: null, problems: {}, practice: { weekId: null, used: 0 }, results: {} })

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
    level: clampLevel(saved.level),
    joinedWeek: typeof saved.joinedWeek === 'string' && WEEK_ID_PATTERN.test(saved.joinedWeek) ? saved.joinedWeek : null,
    joinedAt: weekStartOrNull(saved.joinedAt),
    settledAt: weekStartOrNull(saved.joinedAt) === null ? null : weekStartOrNull(saved.settledAt) ?? weekStartOrNull(saved.joinedAt),
    problems: pick(saved.problems, DATE_ID_PATTERN, entry => ({
      attempts: Math.min(HACKATHON_LEVELS, Math.floor(nonNegative(entry.attempts))),
      bestPoints: nonNegative(entry.bestPoints),
    })),
    practice: isPlainObject(saved.practice) && typeof saved.practice.weekId === 'string' && WEEK_ID_PATTERN.test(saved.practice.weekId)
      ? { weekId: saved.practice.weekId, used: Math.min(HACKATHON_PRACTICE_PER_WEEK, Math.floor(nonNegative(saved.practice.used))) }
      : initial.practice,
    results: pick(saved.results, WEEK_ID_PATTERN, entry => ({
      level: clampLevel(entry.level),
      rank: Math.min(HACKATHON_GROUP_SIZE, Math.max(1, Math.floor(entry.rank) || HACKATHON_GROUP_SIZE)),
      outcome: ['up', 'stay', 'down'].includes(entry.outcome) ? entry.outcome : 'stay',
      points: nonNegative(entry.points),
    })),
  }
}

const getHackathon = state => state.hackathon ?? createInitialHackathonState()
const getDateId = nowMs => new Date(nowMs).toISOString().slice(0, 10)
const getDateWeekId = dateId => getWeekId(Date.parse(`${dateId}T00:00:00Z`))

// Joins the ladder in the current week (level 1) the first time the Hackathon is available. Same reference otherwise.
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
export const startHackathonAttempt = (problemId, nowMs) => state => {
  const hackathon = getHackathon(state)
  if (!isHackathonAvailable(state) || hackathon.joinedAt === null || hackathon.settledAt !== getWeekStartMs(nowMs)) return state
  if (problemId !== getTodayProblemId(nowMs)) return state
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
  if (getPracticeLeft(state, nowMs) <= 0) return state
  const weekId = getWeekId(nowMs)
  const used = hackathon.practice?.weekId === weekId ? hackathon.practice.used : 0
  return { ...state, hackathon: { ...hackathon, practice: { weekId, used: used + 1 } } }
}

// The current week's total: the sum of each problem's best score.
export const getWeekPoints = (state, weekId) => Object.entries(getHackathon(state).problems)
  .filter(([problemId]) => getDateWeekId(problemId) === weekId)
  .reduce((total, [, problem]) => total + problem.bestPoints, 0)

const pruneWeeks = map => Object.fromEntries(Object.entries(map).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, HACKATHON_RESULT_HISTORY_WEEKS))

// Settles every finished week since the last settlement, in order: rank the week's points (0 when nothing was played)
// against that week's rivals, record the result and move the level; that week's problems are dropped. Same reference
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
    level = 1
  }
  const results = { ...hackathon.results }
  for (; weekStart < currentStart; weekStart += WEEK_MS) {
    const weekId = getWeekId(weekStart)
    if (results[weekId]) continue
    const points = getWeekPoints(state, weekId)
    const rank = getPlayerRank(points, getRivalPoints(weekId, level))
    results[weekId] = { level, rank, outcome: getOutcome(level, rank), points }
    level = getLevelAfterRank(level, rank)
  }
  const problems = Object.fromEntries(Object.entries(hackathon.problems).filter(([problemId]) => Date.parse(`${problemId}T00:00:00Z`) >= currentStart))
  return { ...state, hackathon: { ...hackathon, level, settledAt: currentStart, problems, results: pruneWeeks(results) } }
}
