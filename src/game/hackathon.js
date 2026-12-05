// Hackathon (epic #1374): a weekly 10-level ladder against seeded rival bots. Pure functions only; time-dependent ones
// take `nowMs` and none reads the clock itself. This module holds the ladder core: movement bands, the rival field,
// ranking and weekly settlement. Rounds (the playable run each week) build on it.
import { isDailyChallengesAvailable } from './engine'
import {
  HACKATHON_FEATURE,
  HACKATHON_GROUP_SIZE,
  HACKATHON_LEVELS,
  HACKATHON_RESULT_HISTORY_WEEKS,
  HACKATHON_RIVAL_JITTER,
  HACKATHON_SKILL_SPAN_DECADES,
} from './layers'

const WEEK_MS = 7 * 86400000
const WEEK_ID_PATTERN = /^\d{4}-W\d{2}$/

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

// The HACKATHON_GROUP_SIZE - 1 rivals of a (week, level) group: each an effective time in seconds (lower is better),
// sorted best first. Quantiles are stratified evenly across the level's skill band, then each time gets a seeded
// ±HACKATHON_RIVAL_JITTER log-jitter so the board looks like a field rather than a staircase. Deterministic.
export const getRivalTimes = (weekId, level, referenceSeconds) => {
  const n = clampLevel(level)
  const [low, high] = getLevelSkillBand(n)
  const rng = createRng(hashString(`hackathon|${weekId}|L${n}`))
  const count = HACKATHON_GROUP_SIZE - 1
  const times = []
  for (let i = 0; i < count; i++) {
    const quantile = low + ((i + 0.5) / count) * (high - low)
    const jitter = 10 ** (HACKATHON_RIVAL_JITTER * (2 * rng() - 1))
    times.push(referenceSeconds * getSkillTimeMultiplier(quantile) * jitter)
  }
  return times.sort((a, b) => a - b)
}

// Comparable score for a round: the winning time, or for an unfinished run the time it was on pace for
// (run seconds / progress fraction). No progress at all scores Infinity (last).
export const getEffectiveSeconds = ({ won, seconds, runSeconds, progress }) => {
  if (won && Number.isFinite(seconds) && seconds > 0) return seconds
  return progress > 0 && Number.isFinite(runSeconds) ? runSeconds / Math.min(progress, 1) : Infinity
}

// 1-based rank among the rivals; the player wins ties. A missing score ranks last.
export const getPlayerRank = (effectiveSeconds, rivalTimes) => {
  if (!Number.isFinite(effectiveSeconds)) return rivalTimes.length + 1
  return 1 + rivalTimes.filter(time => time < effectiveSeconds).length
}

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
// `hackathon` = { level, joinedWeek, joinedAt, settledAt, scores: { [weekId]: { level, effectiveSeconds } },
// results: { [weekId]: { level, rank, outcome, effectiveSeconds } } }. `joinedAt`/`settledAt` are week-start
// instants (ms); every week from the join week up to (not including) the current one is settled exactly once.

export const createInitialHackathonState = () => ({ level: 1, joinedWeek: null, joinedAt: null, settledAt: null, scores: {}, results: {} })

const finiteOrNull = value => (Number.isFinite(value) ? value : null)
const isPlainObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)

export const normalizeHackathonState = saved => {
  const initial = createInitialHackathonState()
  if (!isPlainObject(saved)) return initial
  const pickWeeks = (map, pick) => Object.fromEntries(Object.entries(isPlainObject(map) ? map : {})
    .filter(([weekId, entry]) => WEEK_ID_PATTERN.test(weekId) && isPlainObject(entry))
    .map(([weekId, entry]) => [weekId, pick(entry)]))
  return {
    level: clampLevel(saved.level),
    joinedWeek: typeof saved.joinedWeek === 'string' && WEEK_ID_PATTERN.test(saved.joinedWeek) ? saved.joinedWeek : null,
    joinedAt: finiteOrNull(saved.joinedAt),
    settledAt: finiteOrNull(saved.settledAt),
    scores: pickWeeks(saved.scores, entry => ({ level: clampLevel(entry.level), effectiveSeconds: Number.isFinite(entry.effectiveSeconds) ? entry.effectiveSeconds : null })),
    results: pickWeeks(saved.results, entry => ({
      level: clampLevel(entry.level),
      rank: Math.min(HACKATHON_GROUP_SIZE, Math.max(1, Math.floor(entry.rank) || HACKATHON_GROUP_SIZE)),
      outcome: ['up', 'stay', 'down'].includes(entry.outcome) ? entry.outcome : 'stay',
      effectiveSeconds: Number.isFinite(entry.effectiveSeconds) ? entry.effectiveSeconds : null,
    })),
  }
}

const getHackathon = state => state.hackathon ?? createInitialHackathonState()

// Joins the ladder in the current week (level 1) the first time the Hackathon is available. Same reference otherwise.
export const joinHackathon = nowMs => state => {
  const hackathon = getHackathon(state)
  if (!isHackathonAvailable(state) || hackathon.joinedAt !== null) return state
  const weekStart = getWeekStartMs(nowMs)
  return { ...state, hackathon: { ...hackathon, joinedWeek: getWeekId(nowMs), joinedAt: weekStart, settledAt: weekStart } }
}

// Records a round score for the current week; only a better (lower) effective time replaces the stored one.
// The level is the one held this week. Same reference when unavailable, not joined, or not an improvement.
export const recordHackathonScore = (effectiveSeconds, nowMs) => state => {
  const hackathon = getHackathon(state)
  if (!isHackathonAvailable(state) || hackathon.joinedAt === null || !(effectiveSeconds > 0)) return state
  const weekId = getWeekId(nowMs)
  const previous = hackathon.scores[weekId]?.effectiveSeconds
  if (Number.isFinite(previous) && previous <= effectiveSeconds) return state
  return { ...state, hackathon: { ...hackathon, scores: { ...hackathon.scores, [weekId]: { level: hackathon.level, effectiveSeconds } } } }
}

const pruneWeeks = map => Object.fromEntries(Object.entries(map).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, HACKATHON_RESULT_HISTORY_WEEKS))

// Settles every finished week since the last settlement, in order: rank the stored score (or none: last place) against
// that week's rivals, record the result and move the level. `getReferenceSeconds(weekId)` supplies each week's
// reference-bot time. Same reference when nothing is due.
export const settleHackathon = (nowMs, getReferenceSeconds) => state => {
  const hackathon = getHackathon(state)
  if (hackathon.joinedAt === null) return state
  const currentStart = getWeekStartMs(nowMs)
  let weekStart = hackathon.settledAt ?? hackathon.joinedAt
  if (weekStart >= currentStart) return state
  let { level } = hackathon
  const results = { ...hackathon.results }
  const scores = { ...hackathon.scores }
  for (; weekStart < currentStart; weekStart += WEEK_MS) {
    const weekId = getWeekId(weekStart)
    const effectiveSeconds = scores[weekId]?.effectiveSeconds ?? null
    const rank = effectiveSeconds === null
      ? HACKATHON_GROUP_SIZE
      : getPlayerRank(effectiveSeconds, getRivalTimes(weekId, level, getReferenceSeconds(weekId)))
    const outcome = getOutcome(level, rank)
    results[weekId] = { level, rank, outcome, effectiveSeconds }
    delete scores[weekId]
    level = getLevelAfterRank(level, rank)
  }
  return { ...state, hackathon: { ...hackathon, level, settledAt: currentStart, scores, results: pruneWeeks(results) } }
}
