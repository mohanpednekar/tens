import fc from 'fast-check'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createInitialGameState } from 'game/engine'
import { DAILY_BOT_ACTION_ORDER, generateDailyChallenge } from 'game/dailyChallenges'
import {
  getAttemptPoints,
  getAttemptsAllowed,
  getAttemptsLeft,
  finishHackathonRun,
  getEffectiveSeconds,
  getHackathonProblem,
  getHackathonReferenceSeconds,
  getHackathonRunPoints,
  getLevelAfterRank,
  getLevelSkillBand,
  getMovementBands,
  getMsUntilNextWeek,
  getPlayerRank,
  getPracticeLeft,
  getRivalPoints,
  getSkillTimeMultiplier,
  getStationaryShare,
  getTodayProblemId,
  getWeekId,
  getWeekPoints,
  getWeekStartMs,
  joinHackathon,
  normalizeHackathonState,
  playHackathonRun,
  recordHackathonAttempt,
  settleHackathon,
  startHackathonAttempt,
  startHackathonPractice,
  startHackathonRun,
  recordHackathonTimeSync,
  hasFreshTimeSync,
  tickHackathon,
} from 'game/hackathon'
import { HACKATHON_FEATURE, HACKATHON_GROUP_SIZE, HACKATHON_LEVELS, HACKATHON_RIVALS } from 'game/layers'

// Sat 2026-11-14 12:00 UTC is in ISO week 2026-W46 (Mon 2026-11-09).
const NOW = Date.parse('2026-11-14T12:00:00Z')
const WEEK_MS = 7 * 86400000

const purged = () => ({ ...createInitialGameState(), purge: { ...createInitialGameState().purge, count: 1 } })

beforeEach(() => {
  HACKATHON_FEATURE.enabled = true
  HACKATHON_RIVALS.enabled = true
})
afterEach(() => {
  HACKATHON_FEATURE.enabled = false
  HACKATHON_RIVALS.enabled = false
})

describe('movement bands', () => {
  it.each([
    [1, { up: 90, stay: 10, down: 0 }],
    [2, { up: 80, stay: 10, down: 10 }],
    [3, { up: 70, stay: 10, down: 20 }],
    [9, { up: 10, stay: 10, down: 80 }],
    [10, { up: 0, stay: 10, down: 90 }],
  ])('level %i', (level, bands) => {
    expect(getMovementBands(level)).toEqual(bands)
  })

  it.each([
    [1, 90, 2], [1, 91, 1], [1, 100, 1],
    [2, 80, 3], [2, 81, 2], [2, 90, 2], [2, 91, 1],
    [5, 50, 6], [5, 60, 5], [5, 61, 4],
    [10, 1, 10], [10, 10, 10], [10, 11, 9],
  ])('level %i, rank %i → level %i', (level, rank, next) => {
    expect(getLevelAfterRank(level, rank)).toBe(next)
  })
})

describe('movement bands (property-based)', () => {
  it('always split the group and move at most one level', () => {
    fc.assert(fc.property(fc.integer({ min: 1, max: HACKATHON_LEVELS }), fc.integer({ min: 1, max: HACKATHON_GROUP_SIZE }), (level, rank) => {
      const { up, stay, down } = getMovementBands(level)
      expect(up + stay + down).toBe(HACKATHON_GROUP_SIZE)
      expect(stay).toBe(HACKATHON_GROUP_SIZE / 10)
      const next = getLevelAfterRank(level, rank)
      expect(Math.abs(next - level)).toBeLessThanOrEqual(1)
      expect(next).toBeGreaterThanOrEqual(1)
      expect(next).toBeLessThanOrEqual(HACKATHON_LEVELS)
    }), { numRuns: 200 })
  })

  it('never ranks a better finish lower', () => {
    fc.assert(fc.property(fc.integer({ min: 1, max: HACKATHON_LEVELS }), fc.integer({ min: 1, max: HACKATHON_GROUP_SIZE - 1 }), (level, rank) => {
      expect(getLevelAfterRank(level, rank)).toBeGreaterThanOrEqual(getLevelAfterRank(level, rank + 1))
    }), { numRuns: 200 })
  })
})

describe('stationary distribution and skill bands', () => {
  it('is Binomial(9, ½) and sums to 1', () => {
    expect(getStationaryShare(1)).toBeCloseTo(1 / 512)
    expect(getStationaryShare(5)).toBeCloseTo(126 / 512)
    expect(getStationaryShare(10)).toBeCloseTo(1 / 512)
    const total = Array.from({ length: HACKATHON_LEVELS }, (_, i) => getStationaryShare(i + 1)).reduce((a, b) => a + b, 0)
    expect(total).toBeCloseTo(1, 12)
  })

  it('is the balance point of the movement rule (flow up from n equals flow down from n + 1)', () => {
    for (let n = 1; n < HACKATHON_LEVELS; n++) {
      const upFlow = getStationaryShare(n) * getMovementBands(n).up
      const downFlow = getStationaryShare(n + 1) * getMovementBands(n + 1).down
      expect(upFlow).toBeCloseTo(downFlow, 12)
    }
  })

  it('tiles [0, 1] with contiguous bands, stronger at higher levels', () => {
    expect(getLevelSkillBand(1)[0]).toBe(0)
    expect(getLevelSkillBand(HACKATHON_LEVELS)[1]).toBeCloseTo(1, 12)
    for (let n = 2; n <= HACKATHON_LEVELS; n++) expect(getLevelSkillBand(n)[0]).toBeCloseTo(getLevelSkillBand(n - 1)[1], 12)
  })

  it('maps skill to a time multiplier of HACKATHON_SKILL_SPAN_DECADES (0.4) across the range', () => {
    expect(getSkillTimeMultiplier(0.5)).toBe(1)
    expect(getSkillTimeMultiplier(0)).toBeCloseTo(10 ** 0.2)
    expect(getSkillTimeMultiplier(1)).toBeCloseTo(10 ** -0.2)
  })
})

describe('attempts and scoring', () => {
  it.each([[1, 10], [2, 9], [5, 6], [9, 2], [10, 1]])('level %i allows %i attempts per problem', (level, attempts) => {
    expect(getAttemptsAllowed(level)).toBe(attempts)
  })

  it('scores a win by its time and an unfinished run by its progress over the limit, 100 at the reference', () => {
    expect(getEffectiveSeconds({ won: true, seconds: 1800, limitSeconds: 3600, progress: 1 })).toBe(1800)
    expect(getEffectiveSeconds({ won: false, seconds: null, limitSeconds: 3600, progress: 0.5 })).toBe(7200)
    expect(getEffectiveSeconds({ won: false, seconds: null, limitSeconds: 3600, progress: 0 })).toBe(Infinity)
    expect(getAttemptPoints(300, 300)).toBe(100)
    expect(getAttemptPoints(150, 300)).toBe(200)
    expect(getAttemptPoints(Infinity, 300)).toBe(0)
    expect(getAttemptPoints(300, Infinity)).toBe(0)
    expect(getAttemptPoints(1e-320, 2400)).toBe(0)
  })
})

describe('rival field', () => {
  it('is deterministic per (week, level), sorted best first, with group size - 1 rivals', () => {
    const points = getRivalPoints('2026-W46', 5)
    expect(points).toHaveLength(HACKATHON_GROUP_SIZE - 1)
    expect(getRivalPoints('2026-W46', 5)).toEqual(points)
    expect([...points].sort((a, b) => b - a)).toEqual(points)
    expect(getRivalPoints('2026-W47', 5)).not.toEqual(points)
  })

  it('gets stronger level by level, with the median rival near 7 × 100 points around level 5–6', () => {
    const medians = Array.from({ length: HACKATHON_LEVELS }, (_, i) => getRivalPoints('2026-W46', i + 1)[49])
    for (let i = 1; i < medians.length; i++) expect(medians[i]).toBeGreaterThan(medians[i - 1])
    expect(medians[4]).toBeLessThan(700)
    expect(medians[5]).toBeGreaterThan(700)
  })

  it('ranks the player by points, winning ties', () => {
    const rivals = [300, 200, 200, 100]
    expect(getPlayerRank(400, rivals)).toBe(1)
    expect(getPlayerRank(200, rivals)).toBe(2)
    expect(getPlayerRank(0, rivals)).toBe(5)
  })
})

describe('weeks', () => {
  it('uses ISO weeks starting Monday 00:00 UTC', () => {
    expect(getWeekId(NOW)).toBe('2026-W46')
    expect(getWeekStartMs(NOW)).toBe(Date.parse('2026-11-09T00:00:00Z'))
    expect(getWeekId(Date.parse('2026-11-08T23:59:59Z'))).toBe('2026-W45')
    expect(getWeekId(Date.parse('2021-01-03T12:00:00Z'))).toBe('2020-W53')
    expect(getMsUntilNextWeek(NOW)).toBe(Date.parse('2026-11-16T00:00:00Z') - NOW)
  })
})

describe('ladder calibration', () => {
  // A player taking `ratio` × the reference bot's time on all seven problems, for 30 weeks from level 1: the last 10 levels.
  const settle = ratio => {
    let level = 1
    const levels = []
    for (let week = 1; week <= 30; week++) {
      const weekId = `2027-W${String(week).padStart(2, '0')}`
      level = getLevelAfterRank(level, getPlayerRank(7 * 100 / ratio, getRivalPoints(weekId, level)))
      levels.push(level)
    }
    return new Set(levels.slice(-10))
  }

  it.each([[1.6, [1, 2]], [1.2, [4, 5]], [1, [5, 6]], [0.8, [6, 7]], [0.7, [7, 8]]])('settles a player at %f× the bot\'s time at levels %j', (ratio, levels) => {
    expect(settle(ratio)).toEqual(new Set(levels))
  })
})

describe('ladder state', () => {
  const joined = () => joinHackathon(NOW)(purged())

  it('joins once the Hackathon is available, at level 0 in the current week', () => {
    expect(joinHackathon(NOW)(createInitialGameState()).hackathon.joinedAt).toBeNull()
    HACKATHON_FEATURE.enabled = false
    const off = purged()
    expect(joinHackathon(NOW)(off)).toBe(off)
    HACKATHON_FEATURE.enabled = true
    const state = joined()
    expect(state.hackathon).toMatchObject({ level: 0, joinedWeek: '2026-W46', joinedAt: getWeekStartMs(NOW), settledAt: getWeekStartMs(NOW) })
    expect(joinHackathon(NOW + WEEK_MS)(state)).toBe(state)
  })

  it('offers only today\'s problem (UTC date)', () => {
    expect(getTodayProblemId(NOW)).toBe('2026-11-14')
    expect(getTodayProblemId(Date.parse('2026-11-15T23:59:59Z'))).toBe('2026-11-15')
  })

  it('spends attempts up to the level allowance, only on today\'s problem (no catch-up)', () => {
    let state = joined()
    expect(startHackathonAttempt('2026-11-15', NOW)(state)).toBe(state) // tomorrow
    expect(startHackathonAttempt('2026-11-13', NOW)(state)).toBe(state) // yesterday: lapsed
    for (let i = 0; i < 11; i++) state = startHackathonAttempt('2026-11-14', NOW)(state)
    expect(getAttemptsLeft(state, '2026-11-14')).toBe(0)
    expect(startHackathonAttempt('2026-11-14', NOW)(state)).toBe(state)
    const atTen = { ...joined(), hackathon: { ...joined().hackathon, level: 10 } }
    const once = startHackathonAttempt('2026-11-14', NOW)(atTen)
    expect(getAttemptsLeft(once, '2026-11-14')).toBe(0)
    expect(startHackathonAttempt('2026-11-14', NOW)(once)).toBe(once)
  })

  it('keeps the best attempt per problem, only on its own day, and sums the week', () => {
    const DAY = 86400000
    const friday = NOW - DAY
    let state = startHackathonAttempt('2026-11-13', friday)(joined())
    expect(recordHackathonAttempt('2026-11-14', 500, NOW)(state)).toBe(state) // no attempt spent
    state = recordHackathonAttempt('2026-11-13', 90, friday)(state)
    expect(recordHackathonAttempt('2026-11-13', 200, NOW)(state)).toBe(state) // the next day: lapsed
    const started = startHackathonAttempt('2026-11-14', NOW)(state)
    const first = recordHackathonAttempt('2026-11-14', 120, NOW)(started)
    expect(recordHackathonAttempt('2026-11-14', 80, NOW)(first)).toBe(first)
    expect(recordHackathonAttempt('2026-11-14', Infinity, NOW)(first)).toBe(first)
    expect(recordHackathonAttempt('2026-11-14', NaN, NOW)(first)).toBe(first)
    HACKATHON_FEATURE.enabled = false
    expect(recordHackathonAttempt('2026-11-14', 500, NOW)(first)).toBe(first)
    HACKATHON_FEATURE.enabled = true
    const best = recordHackathonAttempt('2026-11-14', 150, NOW)(first)
    expect(best.hackathon.problems['2026-11-14']).toEqual({ attempts: 1, bestPoints: 150 })
    expect(getWeekPoints(best, '2026-W46')).toBe(240)
  })

  it('offers 5 Practice runs a week from level 8, which lapse at the weekly reset and record nothing', () => {
    const state = joined()
    expect(getPracticeLeft(state, NOW)).toBe(0)
    expect(startHackathonPractice(NOW)(state)).toBe(state)
    let atEight = { ...state, hackathon: { ...state.hackathon, level: 8 } }
    expect(getPracticeLeft(atEight, NOW)).toBe(5)
    for (let i = 0; i < 5; i++) atEight = startHackathonPractice(NOW)(atEight)
    expect(getPracticeLeft(atEight, NOW)).toBe(0)
    expect(startHackathonPractice(NOW)(atEight)).toBe(atEight)
    expect(atEight.hackathon.problems).toEqual({})
    expect(atEight.hackathon.practice).toEqual({ weekId: '2026-W46', used: 5 })
    expect(getPracticeLeft(atEight, NOW + WEEK_MS)).toBe(5)
  })

  const scoredAt = (level, points) => {
    const state = joined()
    return { ...state, hackathon: { ...state.hackathon, level, problems: points > 0 ? { '2026-11-14': { attempts: 1, bestPoints: points } } : {} } }
  }

  it.each([
    [0, 0, 0, 'stay', null], [0, 50, 1, 'up', null], [1, 0, 0, 'down', null], [4, 0, 0, 'down', null],
    [1, 50, 2, 'up', 1], [4, 50, 5, 'up', 1], [10, 1, 10, 'stay', 1],
  ])('with rivals off, level %i scoring %i moves to level %i (%s, rank %s)', (level, points, next, outcome, rank) => {
    HACKATHON_RIVALS.enabled = false
    const settled = settleHackathon(NOW + WEEK_MS)(scoredAt(level, points))
    expect(settled.hackathon.level).toBe(next)
    expect(settled.hackathon.results['2026-W46']).toEqual({ level, rank, outcome, points })
    expect(normalizeHackathonState(JSON.parse(JSON.stringify(settled.hackathon))).results['2026-W46'].rank).toBe(rank)
  })

  it('with rivals on, lifts every level-0 scorer to 1 unranked and never ranks a scorer below level 1', () => {
    const lifted = settleHackathon(NOW + WEEK_MS)(scoredAt(0, 1))
    expect(lifted.hackathon.results['2026-W46']).toEqual({ level: 0, rank: null, outcome: 'up', points: 1 })
    expect(lifted.hackathon.level).toBe(1)
    const weakAtTwo = settleHackathon(NOW + WEEK_MS)(scoredAt(2, 1))
    expect(weakAtTwo.hackathon.results['2026-W46']).toMatchObject({ level: 2, rank: HACKATHON_GROUP_SIZE, outcome: 'down' })
    expect(weakAtTwo.hackathon.level).toBe(1)
    expect(settleHackathon(NOW + WEEK_MS)(scoredAt(1, 1)).hackathon.level).toBe(1)
  })

  it('settles nothing inside the join week', () => {
    const state = joined()
    expect(settleHackathon(NOW + 3600000)(state)).toBe(state)
  })

  it('promotes a strong week, then drops an empty week to level 0', () => {
    let state = { ...joined(), hackathon: { ...joined().hackathon, level: 1 } }
    for (let day = 0; day < 7; day++) {
      const at = getWeekStartMs(NOW) + day * 86400000 + 3600000
      state = recordHackathonAttempt(getTodayProblemId(at), 1000, at)(startHackathonAttempt(getTodayProblemId(at), at)(state))
    }
    const week2 = settleHackathon(NOW + WEEK_MS)(state)
    expect(week2.hackathon.level).toBe(2)
    expect(week2.hackathon.results['2026-W46']).toEqual({ level: 1, rank: 1, outcome: 'up', points: 7000 })
    expect(week2.hackathon.problems).toEqual({})
    const week3 = settleHackathon(NOW + 2 * WEEK_MS)(week2)
    expect(week3.hackathon.results['2026-W47']).toEqual({ level: 2, rank: null, outcome: 'down', points: 0 })
    expect(week3.hackathon.level).toBe(0)
  })

  it('waits for settlement before spending attempts, so the allowance matches the level', () => {
    const state = joined()
    expect(startHackathonAttempt('2026-11-16', NOW + 2 * 86400000)(state)).toBe(state) // next week, W46 unsettled
    const settled = settleHackathon(NOW + 2 * 86400000)(state)
    expect(getAttemptsLeft(startHackathonAttempt('2026-11-16', NOW + 2 * 86400000)(settled), '2026-11-16')).toBe(10)
  })

  it('catches up a very long absence in bounded steps, landing on level 0', () => {
    const state = joined()
    const atNine = { ...state, hackathon: { ...state.hackathon, level: 9 } }
    const later = settleHackathon(NOW + 500 * WEEK_MS)(atNine)
    expect(later.hackathon.level).toBe(0)
    expect(Object.keys(later.hackathon.results)).toHaveLength(10)
    expect(later.hackathon.settledAt).toBe(getWeekStartMs(NOW + 500 * WEEK_MS))
  })

  it('keeps settledAt as a high-water mark when the clock rolls back', () => {
    const state = joined()
    const ahead = { ...state, hackathon: { ...state.hackathon, settledAt: getWeekStartMs(NOW) + 3 * WEEK_MS } }
    expect(settleHackathon(NOW)(ahead)).toBe(ahead)
  })

  it('never settles a recorded week twice across a clock rollback', () => {
    const won = { ...joined(), hackathon: { ...joined().hackathon, results: {} } }
    const scored = { ...won, hackathon: { ...won.hackathon, problems: { '2026-11-14': { attempts: 1, bestPoints: 6000 } } } }
    const week47 = settleHackathon(NOW + WEEK_MS)(scored)
    expect(week47.hackathon.level).toBe(1)
    const back = settleHackathon(NOW)(week47)
    expect(back).toBe(week47)
    expect(settleHackathon(NOW + WEEK_MS)(back)).toBe(week47)
    const rewound = { ...week47, hackathon: { ...week47.hackathon, settledAt: getWeekStartMs(NOW) } }
    const resettled = settleHackathon(NOW + WEEK_MS)(rewound)
    expect(resettled.hackathon.results['2026-W46']).toEqual(week47.hackathon.results['2026-W46'])
    expect(resettled.hackathon.level).toBe(1)
  })

  it('settles several missed weeks at once, dropping to level 0', () => {
    const state = joined()
    const atThree = { ...state, hackathon: { ...state.hackathon, level: 3 } }
    const later = settleHackathon(NOW + 5 * WEEK_MS)(atThree)
    expect(Object.keys(later.hackathon.results).sort()).toEqual(['2026-W46', '2026-W47', '2026-W48', '2026-W49', '2026-W50'])
    expect(Object.values(later.hackathon.results).map(result => result.outcome).sort()).toEqual(['down', 'stay', 'stay', 'stay', 'stay'])
    expect(later.hackathon.level).toBe(0)
    expect(later.hackathon.settledAt).toBe(getWeekStartMs(NOW + 5 * WEEK_MS))
    expect(settleHackathon(NOW + 5 * WEEK_MS)(later)).toBe(later)
  })
})

describe('normalizeHackathonState (corrupt times)', () => {
  it.each(['2199-01-01', '2019-12-31', '2026-13-45'])('drops seenDay %s outside the saved-time window', seenDay => {
    expect(normalizeHackathonState({ seenDay }).seenDay).toBeNull()
  })

  it.each([5, -1e300, 1e300, NaN, '2026'])('drops joinedAt %j and the settlement with it', value => {
    expect(normalizeHackathonState({ joinedAt: value, settledAt: value })).toMatchObject({ joinedAt: null, settledAt: null })
  })
})

describe('normalizeHackathonState', () => {
  it('fills a missing slice and repairs bad fields', () => {
    expect(normalizeHackathonState(undefined)).toEqual({ level: 0, joinedWeek: null, joinedAt: null, settledAt: null, problems: {}, practice: { weekId: null, used: 0 }, results: {}, run: null, lastRun: null, seenDay: null, clock: { offsetMs: 0, syncedAt: null } })
    const repaired = normalizeHackathonState({
      level: 42,
      joinedWeek: 'nope',
      joinedAt: Date.parse('2026-11-12T08:00:00Z'),
      settledAt: -1e300,
      problems: { '2026-11-09': { attempts: 99, bestPoints: 'x' }, bad: { attempts: 2 } },
      practice: { weekId: '2026-W46', used: 40 },
      results: { '2026-W45': { level: 3, rank: 500, outcome: 'sideways', points: -4 } },
      run: { problemId: '2026-11-12', def: {} },
      lastRun: { problemId: '2026-11-12', practice: 'yes', won: true, seconds: 'x', points: 12 },
      seenDay: 'later',
    })
    expect(repaired).toEqual({
      level: HACKATHON_LEVELS,
      joinedWeek: null,
      joinedAt: Date.parse('2026-11-09T00:00:00Z'),
      settledAt: Date.parse('2026-11-09T00:00:00Z'),
      problems: { '2026-11-09': { attempts: 11, bestPoints: 0 } },
      practice: { weekId: '2026-W46', used: 5 },
      results: { '2026-W45': { level: 3, rank: HACKATHON_GROUP_SIZE, outcome: 'stay', points: 0 } },
      run: null,
      lastRun: { problemId: '2026-11-12', practice: false, won: true, seconds: null, points: 12 },
      seenDay: null,
      clock: { offsetMs: 0, syncedAt: null },
    })
  })
  it('starts a save that never joined at level 0, even with the old level-1 default', () => {
    expect(normalizeHackathonState({ level: 1, joinedAt: null }).level).toBe(0)
    expect(normalizeHackathonState({ level: 4, joinedAt: Date.parse('2026-11-09T00:00:00Z') }).level).toBe(4)
  })
})

describe('problem runs', () => {
  // A run start right after a successful time sync (offset 0).
  const startSynced = (nowMs, options) => state => startHackathonRun(nowMs, options)(recordHackathonTimeSync(0, nowMs)(state))

  const joinedAt = (nowMs, level = 1) => {
    const state = joinHackathon(nowMs)(purged())
    return { ...state, hackathon: { ...state.hackathon, level } }
  }
  // Plays the reference bot's sweep every second until the run ends (or `untilMs`).
  const playBot = (state, startMs, untilMs = Infinity) => {
    let next = state
    for (let step = 0; next.hackathon.run && startMs + step * 1000 <= untilMs; step++) {
      const now = startMs + step * 1000
      next = tickHackathon(now)(next)
      for (let pass = 0; pass < 20 && next.hackathon.run; pass++) {
        const before = next.hackathon.run.game
        for (const [name, arg] of DAILY_BOT_ACTION_ORDER) next = playHackathonRun(name, arg, now)(next)
        if (next.hackathon.run?.game === before) break
      }
    }
    return next
  }

  it('generates one deterministic problem per date, apart from the Daily Sprint, calibrated by the reference bot', () => {
    const problem = getHackathonProblem('2026-11-14')
    expect(getHackathonProblem('2026-11-14').def).toBe(problem.def)
    expect(problem.def.dateId).toBe('2026-11-14')
    expect(problem.def.seed).not.toBe(generateDailyChallenge('2026-11-14', '10m').seed)
    expect(problem.referenceSeconds).toBeGreaterThanOrEqual(problem.def.limitSeconds / 2)
    expect(problem.referenceSeconds).toBeLessThanOrEqual(problem.def.limitSeconds)
  })

  it('shows the reference bot\'s time to every joined player, the same at every level', () => {
    const seconds = getHackathonReferenceSeconds(joinedAt(NOW), '2026-11-14')
    expect(seconds).toBe(getHackathonProblem('2026-11-14').referenceSeconds)
    expect(getHackathonReferenceSeconds(joinedAt(NOW, 10), '2026-11-14')).toBe(seconds)
    expect(getHackathonReferenceSeconds(purged(), '2026-11-14')).toBeNull()
    expect(getHackathonReferenceSeconds(joinedAt(NOW), 'nope')).toBeNull()
  })

  it('spends an attempt on today\'s problem and runs one at a time', () => {
    const started = startSynced(NOW)(joinedAt(NOW))
    expect(started.hackathon.run).toMatchObject({ problemId: '2026-11-14', practice: false, simSeconds: 0 })
    expect(started.hackathon.problems['2026-11-14'].attempts).toBe(1)
    expect(startSynced(NOW + 1000)(started).hackathon.problems['2026-11-14'].attempts).toBe(1)
    HACKATHON_FEATURE.enabled = false
    const off = joinedAt(NOW)
    expect(startSynced(NOW)(off).hackathon.run).toBeNull()
  })

  it('matches the reference with the reference bot\'s play (100 points) and records the best', () => {
    const start = NOW + 1000
    const done = playBot(startSynced(start)(joinedAt(start)), start)
    expect(done.hackathon.run).toBeNull()
    expect(done.hackathon.lastRun).toMatchObject({ problemId: '2026-11-14', practice: false, won: true, seconds: getHackathonProblem('2026-11-14').referenceSeconds })
    expect(done.hackathon.lastRun.points).toBeCloseTo(100, 9)
    expect(done.hackathon.problems['2026-11-14'].bestPoints).toBeCloseTo(100, 9)
  }, 120000)

  it('scores an untouched run below a win and an instant finish at 0', () => {
    const started = startSynced(NOW)(joinedAt(NOW))
    const finished = finishHackathonRun(NOW)(started)
    expect(finished.hackathon.run).toBeNull()
    expect(finished.hackathon.lastRun).toMatchObject({ won: false, points: 0 })
    const expired = tickHackathon(NOW + 601000)(startSynced(NOW + 1000)(finished))
    expect(expired.hackathon.run).toBeNull()
    expect(expired.hackathon.lastRun.won).toBe(false)
    const { referenceSeconds, def } = getHackathonProblem('2026-11-14')
    expect(expired.hackathon.lastRun.points).toBeLessThan(100 * referenceSeconds / def.limitSeconds)
    expect(expired.hackathon.problems['2026-11-14']).toEqual({ attempts: 2, bestPoints: expired.hackathon.lastRun.points })
  })

  it('never scores an unfinished run above playing it on', () => {
    const started = startSynced(NOW)(joinedAt(NOW))
    const early = playBot(started, NOW, NOW + 60000)
    const later = playBot(early, NOW + 61000, NOW + 120000)
    expect(getHackathonRunPoints(later.hackathon.run)).toBeGreaterThanOrEqual(getHackathonRunPoints(early.hackathon.run))
  }, 120000)

  it('plays the exact same problem in Practice and records nothing', () => {
    const atEight = joinedAt(NOW, 8)
    const practice = startSynced(NOW, { practice: true })(atEight)
    expect(practice.hackathon.run).toMatchObject({ problemId: '2026-11-14', practice: true })
    expect(practice.hackathon.run.def).toBe(startSynced(NOW)(atEight).hackathon.run.def)
    expect(practice.hackathon.problems).toEqual({})
    const done = playBot(practice, NOW)
    expect(done.hackathon.lastRun).toMatchObject({ practice: true, won: true })
    expect(done.hackathon.problems).toEqual({})
    expect(startSynced(NOW, { practice: true })(joinedAt(NOW, 7)).hackathon.run).toBeNull()
  }, 120000)

  it('ends a run at the end of its UTC day and records it on its own problem', () => {
    const late = Date.parse('2026-11-14T23:58:00Z')
    const played = playBot(startSynced(late)(joinedAt(late)), late, late + 60000)
    expect(played.hackathon.run).not.toBeNull()
    const next = tickHackathon(Date.parse('2026-11-15T00:30:00Z'))(played)
    expect(next.hackathon.run).toBeNull()
    expect(next.hackathon.lastRun.problemId).toBe('2026-11-14')
    expect(next.hackathon.lastRun.points).toBeGreaterThan(0)
    expect(next.hackathon.problems['2026-11-14'].bestPoints).toBe(next.hackathon.lastRun.points)
    expect(next.hackathon.problems['2026-11-15']).toBeUndefined()
  }, 120000)

  it('records a Sunday-night run before its week settles', () => {
    const late = Date.parse('2026-11-15T23:59:00Z')
    const played = playBot(startSynced(late)(joinedAt(late)), late, late + 30000)
    const monday = tickHackathon(Date.parse('2026-11-16T01:00:00Z'))(played)
    expect(monday.hackathon.results['2026-W46'].points).toBe(monday.hackathon.lastRun.points)
    expect(monday.hackathon.lastRun.points).toBeGreaterThan(0)
  }, 120000)

  it('records an attempt on its own problem even when the clock is set back before its day', () => {
    const start = Date.parse('2026-11-17T00:05:00Z')
    // Stop shortly before the reference bot's own win, so the run is still active but has made progress whatever the
    // day's objective is (a balance objective can dip below its start value early on while the bot spends).
    const stopAt = start + (getHackathonProblem('2026-11-17').referenceSeconds - 10) * 1000
    const played = playBot(startSynced(start)(joinedAt(start)), start, stopAt)
    expect(played.hackathon.run).not.toBeNull()
    const finished = finishHackathonRun(Date.parse('2026-11-16T23:00:00Z'))(played)
    expect(finished.hackathon.lastRun.points).toBeGreaterThan(0)
    expect(finished.hackathon.problems['2026-11-17'].bestPoints).toBe(finished.hackathon.lastRun.points)
  }, 120000)

  it('never reopens an earlier day when the clock is set back', () => {
    const wednesday = tickHackathon(Date.parse('2026-11-18T09:00:00Z'))(joinedAt(Date.parse('2026-11-16T09:00:00Z')))
    const monday = Date.parse('2026-11-16T12:00:00Z')
    expect(startSynced(monday)(wednesday).hackathon.run).toBeNull()
    expect(startSynced(monday)(wednesday).hackathon.problems['2026-11-16']).toBeUndefined()
    const atEight = { ...wednesday, hackathon: { ...wednesday.hackathon, level: 8 } }
    expect(startSynced(monday, { practice: true })(atEight).hackathon.run).toBeNull()
    expect(startSynced(Date.parse('2026-11-18T12:00:00Z'))(wednesday).hackathon.run.problemId).toBe('2026-11-18')
  })

  it('drops a run from another generator version, keeping the attempt spent', () => {
    const started = startSynced(NOW)(joinedAt(NOW))
    const stale = { ...started, hackathon: { ...started.hackathon, run: { ...started.hackathon.run, def: { ...started.hackathon.run.def, generatorVersion: -1 } } } }
    const next = tickHackathon(NOW + 5000)(stale)
    expect(next.hackathon.run).toBeNull()
    expect(next.hackathon.problems['2026-11-14'].attempts).toBe(1)
  })

  it('keeps an active run across a save round trip', () => {
    const started = startSynced(NOW)(joinedAt(NOW))
    const loaded = normalizeHackathonState(JSON.parse(JSON.stringify(started.hackathon)))
    expect(loaded.run).toEqual(started.hackathon.run)
    expect(tickHackathon(NOW + 5000)({ ...started, hackathon: loaded }).hackathon.run.simSeconds).toBe(5)
  })

  it('is idle (same reference) with nothing to do', () => {
    const joined = tickHackathon(NOW)(joinedAt(NOW))
    expect(joined.hackathon.seenDay).toBe('2026-11-14')
    expect(tickHackathon(NOW + 1000)(joined)).toBe(joined)
    HACKATHON_FEATURE.enabled = false
    const fresh = purged()
    expect(tickHackathon(NOW)(fresh)).toBe(fresh)
  })
})

describe('time sync', () => {
  const joined = () => joinHackathon(NOW)(purged())

  it('refuses a start without a fresh, unused sync', () => {
    const state = joined()
    expect(startHackathonRun(NOW)(state)).toBe(state)
    const synced = recordHackathonTimeSync(0, NOW)(state)
    expect(hasFreshTimeSync(synced, NOW + 60000)).toBe(true)
    expect(startHackathonRun(NOW + 60001)(synced)).toBe(synced)
    expect(startHackathonRun(NOW - 1)(synced)).toBe(synced)
    const started = startHackathonRun(NOW + 1000)(synced)
    expect(started.hackathon.run).not.toBeNull()
    expect(started.hackathon.clock.syncedAt).toBeNull()
    const ended = finishHackathonRun(NOW + 2000)(started)
    expect(startHackathonRun(NOW + 3000)(ended).hackathon.run).toBeNull()
    expect(startHackathonRun(NOW + 3000)(recordHackathonTimeSync(0, NOW + 2500)(ended)).hackathon.run).not.toBeNull()
  })

  it('uses up the sync on a refused start', () => {
    const started = startHackathonRun(NOW + 1000)(recordHackathonTimeSync(0, NOW)(joined()))
    const again = startHackathonRun(NOW + 2000)(recordHackathonTimeSync(0, NOW + 1500)(started))
    expect(again.hackathon.run.startedAt).toBe(started.hackathon.run.startedAt)
    expect(again.hackathon.problems).toEqual(started.hackathon.problems)
    expect(again.hackathon.clock.syncedAt).toBeNull()
    const noPractice = startHackathonRun(NOW, { practice: true })(recordHackathonTimeSync(0, NOW)(joined()))
    expect(noPractice.hackathon.run).toBeNull()
    expect(noPractice.hackathon.clock.syncedAt).toBeNull()
  })

  it('requires a sync for Practice too', () => {
    const atEight = { ...joined(), hackathon: { ...joined().hackathon, level: 8 } }
    expect(startHackathonRun(NOW, { practice: true })(atEight)).toBe(atEight)
    expect(startHackathonRun(NOW, { practice: true })(recordHackathonTimeSync(0, NOW)(atEight)).hackathon.run.practice).toBe(true)
  })

  it('records the host offset of a sync', () => {
    const state = recordHackathonTimeSync(-3600000, NOW)(joined())
    expect(state.hackathon.clock.offsetMs).toBe(-3600000)
    expect(recordHackathonTimeSync(NaN, NOW)(state)).toBe(state)
  })

  it('keeps a sane offset across a load but never the sync itself', () => {
    const synced = recordHackathonTimeSync(1500, NOW)(joined())
    expect(normalizeHackathonState(JSON.parse(JSON.stringify(synced.hackathon))).clock).toEqual({ offsetMs: 1500, syncedAt: null })
    expect(normalizeHackathonState({ clock: { offsetMs: 1e15, syncedAt: NOW } }).clock).toEqual({ offsetMs: 0, syncedAt: null })
  })
})
