import fc from 'fast-check'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createInitialGameState } from 'game/engine'
import {
  getEffectiveSeconds,
  getLevelAfterRank,
  getLevelSkillBand,
  getMovementBands,
  getMsUntilNextWeek,
  getPlayerRank,
  getRivalTimes,
  getSkillTimeMultiplier,
  getStationaryShare,
  getWeekId,
  getWeekStartMs,
  joinHackathon,
  normalizeHackathonState,
  recordHackathonScore,
  settleHackathon,
} from 'game/hackathon'
import { HACKATHON_FEATURE, HACKATHON_GROUP_SIZE, HACKATHON_LEVELS } from 'game/layers'

// Sat 2026-11-14 12:00 UTC is in ISO week 2026-W46 (Mon 2026-11-09).
const NOW = Date.parse('2026-11-14T12:00:00Z')
const WEEK_MS = 7 * 86400000
const REF = () => 2400

const purged = () => ({ ...createInitialGameState(), purge: { ...createInitialGameState().purge, count: 1 } })

beforeEach(() => { HACKATHON_FEATURE.enabled = true })
afterEach(() => { HACKATHON_FEATURE.enabled = false })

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

  it('maps skill to a time multiplier of one decade across the range', () => {
    expect(getSkillTimeMultiplier(0.5)).toBe(1)
    expect(getSkillTimeMultiplier(0)).toBeCloseTo(10 ** 0.5)
    expect(getSkillTimeMultiplier(1)).toBeCloseTo(10 ** -0.5)
  })
})

describe('rival field', () => {
  it('is deterministic per (week, level), sorted best first, with group size - 1 rivals', () => {
    const times = getRivalTimes('2026-W46', 5, 2400)
    expect(times).toHaveLength(HACKATHON_GROUP_SIZE - 1)
    expect(getRivalTimes('2026-W46', 5, 2400)).toEqual(times)
    expect([...times].sort((a, b) => a - b)).toEqual(times)
    expect(getRivalTimes('2026-W47', 5, 2400)).not.toEqual(times)
  })

  it('gets faster level by level', () => {
    const medians = Array.from({ length: HACKATHON_LEVELS }, (_, i) => getRivalTimes('2026-W46', i + 1, 2400)[49])
    for (let i = 1; i < medians.length; i++) expect(medians[i]).toBeLessThan(medians[i - 1])
  })

  it('ranks the player, who wins ties, and puts a missing score last', () => {
    const rivals = [10, 20, 20, 30]
    expect(getPlayerRank(5, rivals)).toBe(1)
    expect(getPlayerRank(20, rivals)).toBe(2)
    expect(getPlayerRank(31, rivals)).toBe(5)
    expect(getPlayerRank(Infinity, rivals)).toBe(5)
  })

  it('scores a win by its time and an unfinished run by its pace', () => {
    expect(getEffectiveSeconds({ won: true, seconds: 1800, runSeconds: 3600, progress: 1 })).toBe(1800)
    expect(getEffectiveSeconds({ won: false, seconds: null, runSeconds: 3600, progress: 0.5 })).toBe(7200)
    expect(getEffectiveSeconds({ won: false, seconds: null, runSeconds: 3600, progress: 0 })).toBe(Infinity)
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

describe('ladder state', () => {
  it('joins once the Hackathon is available, at level 1 in the current week', () => {
    expect(joinHackathon(NOW)(createInitialGameState()).hackathon.joinedAt).toBeNull()
    HACKATHON_FEATURE.enabled = false
    const off = purged()
    expect(joinHackathon(NOW)(off)).toBe(off)
    HACKATHON_FEATURE.enabled = true
    const joined = joinHackathon(NOW)(purged())
    expect(joined.hackathon).toMatchObject({ level: 1, joinedWeek: '2026-W46', joinedAt: getWeekStartMs(NOW), settledAt: getWeekStartMs(NOW) })
    expect(joinHackathon(NOW + WEEK_MS)(joined)).toBe(joined)
  })

  it('keeps only the best score of the week', () => {
    const joined = joinHackathon(NOW)(purged())
    const first = recordHackathonScore(2000, NOW)(joined)
    expect(first.hackathon.scores['2026-W46']).toEqual({ level: 1, effectiveSeconds: 2000 })
    expect(recordHackathonScore(2500, NOW)(first)).toBe(first)
    expect(recordHackathonScore(1500, NOW)(first).hackathon.scores['2026-W46'].effectiveSeconds).toBe(1500)
  })

  it('settles nothing inside the join week', () => {
    const joined = joinHackathon(NOW)(purged())
    expect(settleHackathon(NOW + 3600000, REF)(joined)).toBe(joined)
  })

  it('promotes a strong week, then treats a missed week as last place', () => {
    const scored = recordHackathonScore(1, NOW)(joinHackathon(NOW)(purged()))
    const week2 = settleHackathon(NOW + WEEK_MS, REF)(scored)
    expect(week2.hackathon.level).toBe(2)
    expect(week2.hackathon.results['2026-W46']).toEqual({ level: 1, rank: 1, outcome: 'up', effectiveSeconds: 1 })
    expect(week2.hackathon.scores['2026-W46']).toBeUndefined()
    const week3 = settleHackathon(NOW + 2 * WEEK_MS, REF)(week2)
    expect(week3.hackathon.results['2026-W47']).toMatchObject({ level: 2, rank: HACKATHON_GROUP_SIZE, outcome: 'down' })
    expect(week3.hackathon.level).toBe(1)
  })

  it('settles several missed weeks at once, never below level 1', () => {
    const atThree = { ...joinHackathon(NOW)(purged()) }
    atThree.hackathon = { ...atThree.hackathon, level: 3 }
    const later = settleHackathon(NOW + 5 * WEEK_MS, REF)(atThree)
    expect(Object.keys(later.hackathon.results).sort()).toEqual(['2026-W46', '2026-W47', '2026-W48', '2026-W49', '2026-W50'])
    expect(Object.values(later.hackathon.results).map(result => result.outcome).sort()).toEqual(['down', 'down', 'stay', 'stay', 'stay'])
    expect(later.hackathon.level).toBe(1)
    expect(later.hackathon.settledAt).toBe(getWeekStartMs(NOW + 5 * WEEK_MS))
    expect(settleHackathon(NOW + 5 * WEEK_MS, REF)(later)).toBe(later)
  })
})

describe('normalizeHackathonState', () => {
  it('fills a missing slice and repairs bad fields', () => {
    expect(normalizeHackathonState(undefined)).toEqual({ level: 1, joinedWeek: null, joinedAt: null, settledAt: null, scores: {}, results: {} })
    const repaired = normalizeHackathonState({
      level: 42,
      joinedWeek: 'nope',
      joinedAt: 5,
      scores: { '2026-W46': { level: 0, effectiveSeconds: 'x' }, bad: { level: 2 } },
      results: { '2026-W45': { level: 3, rank: 500, outcome: 'sideways', effectiveSeconds: 10 } },
    })
    expect(repaired).toEqual({
      level: HACKATHON_LEVELS,
      joinedWeek: null,
      joinedAt: 5,
      settledAt: null,
      scores: { '2026-W46': { level: 1, effectiveSeconds: null } },
      results: { '2026-W45': { level: 3, rank: HACKATHON_GROUP_SIZE, outcome: 'stay', effectiveSeconds: 10 } },
    })
  })
})
