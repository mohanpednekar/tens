import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import {
  getDailyAttention,
  getDailyAttentionCount,
  DAILY_AUTOMATIONS,
  DAILY_BOT_ACTION_ORDER,
  DAILY_FORMATS,
  DAILY_FORMAT_BY_ID,
  DAILY_GENERATOR_VERSION,
  DAILY_MODIFIER_POOL,
  DAILY_OBJECTIVE_KINDS,
  buildDailyCandidate,
  canRestartDailyRun,
  forfeitDailyRun,
  generateDailyChallenge,
  getDailyChallengeValidation,
  getMsUntilNextPeriod,
  getMsUntilNextUtcDay,
  getPeriodId,
  getDailyStreak,
  getDailyStreakDays,
  claimDailyReward,
  getPendingRewards,
  getRewardTier,
  setRewardChoice,
  getCheckpoints,
  repairDailyStreak,
  getRunProgress,
  getUtcDateId,
  isDailyAutomationOn,
  isDailyRunPaused,
  isDailyChallengesAvailable,
  playDailyRun,
  restartDailyRun,
  startDailyRun,
  setDailyAutoPause,
  syncDailyViewing,
  tickDailyRuns,
} from './dailyChallenges'
import { createInitialGameState, getComputeBoostLanes, getDailyStreakMultiplier } from './engine'
import { COMPUTE_MERGE_BOUNDARIES, DAILY_CHALLENGES_FEATURE, INTRO_COMPUTE_CORE_UNLOCK_CAPACITY } from './layers'

const T0 = Date.UTC(2026, 10, 12, 10, 0, 0)
const purged = () => ({ ...createInitialGameState(), purge: { ...createInitialGameState().purge, count: 1 } })
const saving = () => ({ ...purged(), daily: { ...purged().daily, rewardChoice: 'save' }, intro: { ...purged().intro } })
const withRun = (state, formatId, patch) => ({
  ...state,
  daily: { ...state.daily, runs: { ...state.daily.runs, [formatId]: { ...state.daily.runs[formatId], ...patch } } },
})
// Sets a run's objective metric.
const withValue = (state, formatId, value) => {
  const run = state.daily.runs[formatId]
  const { key } = run.def.objective
  return withRun(state, formatId, { metrics: { ...run.metrics, [key]: value } })
}
const isAmount = def => DAILY_OBJECTIVE_KINDS[def.objective.kind].amount
const getResetCount = game => Object.values(game.scaleUpTierCounts).reduce((sum, count) => sum + count, 0)
const isoDates = (from, days) => Array.from({ length: days }, (_, i) => new Date(Date.parse(`${from}T00:00:00Z`) + i * 86400000).toISOString().slice(0, 10))
const inBand = (format, seconds) => seconds > format.seconds / 2 && seconds <= format.botCeilingSeconds

beforeEach(() => { DAILY_CHALLENGES_FEATURE.enabled = true })
afterEach(() => { DAILY_CHALLENGES_FEATURE.enabled = false })

describe('generator', () => {
  test('is deterministic and varies by date/format', () => {
    expect(generateDailyChallenge('2026-11-12', '1h')).toEqual(generateDailyChallenge('2026-11-12', '1h'))
    expect(buildDailyCandidate('2026-11-12', '1h', 0)).toEqual(buildDailyCandidate('2026-11-12', '1h', 0))
    expect(generateDailyChallenge('2026-11-12', '1h')).not.toEqual(generateDailyChallenge('2026-11-12', '10m'))
    const targets = new Set(isoDates('2026-12-01', 10).map(date => generateDailyChallenge(date, '10h').objective.label))
    expect(targets.size).toBeGreaterThan(5)
    const balances = new Set(isoDates('2026-12-01', 10).map(date => generateDailyChallenge(date, '10h').startBytes))
    expect(balances.size).toBeGreaterThan(3)
  }, 120000)

  test('a definition carries modified conditions, a head start and a calculated target', () => {
    for (const format of DAILY_FORMATS) {
      const def = generateDailyChallenge('2026-11-12', format.id)
      expect(def.generatorVersion).toBe(DAILY_GENERATOR_VERSION)
      expect(DAILY_OBJECTIVE_KINDS[def.objective.kind]).toBeTruthy()
      expect(def.objective.target).toBeGreaterThan(0)
      expect(def.objective.label).toBeTruthy()
      if (!isAmount(def)) expect(Number.isInteger(def.objective.target)).toBe(true)
      expect(def.stepSeconds).toBe(format.stepSeconds)
      expect(def.conditions.length).toBe(Object.keys(def.levers).length)
      for (const [lever, value] of Object.entries(def.levers)) {
        expect(DAILY_MODIFIER_POOL.find(entry => entry.lever === lever).values).toContain(value)
      }
      expect([1, 2, 5]).toContain(Number(def.startBytes.toExponential(0)[0]))
      expect(def.startBytes).toBeGreaterThanOrEqual(10 ** format.startExponent[0])
      expect(def.startBytes).toBeLessThanOrEqual(5 * 10 ** format.startExponent[1])
      expect(def.headStart).toEqual({ scaleUps: expect.any(Number), overclock: expect.any(Number) })
      // The internal validation record never rides along in the definition a run stores.
      expect(def).not.toHaveProperty('botSeconds')
    }
  })

  test('UTC date ids ignore the local timezone', () => {
    expect(getUtcDateId(Date.UTC(2026, 11, 31, 23, 59, 59))).toBe('2026-12-31')
    expect(getUtcDateId(Date.UTC(2027, 0, 1))).toBe('2027-01-01')
    expect(getMsUntilNextUtcDay(Date.UTC(2026, 11, 31, 23, 0, 0))).toBe(3600000)
  })
})

// The reference bot must win every definition after half the time limit and no later than the format's ceiling
// (9 min / 50 min / 8 h). `scripts/simulate-daily-challenges.mjs` runs the same check over longer ranges.
describe('calibration (reference bot)', () => {
  const dates = [...isoDates('2026-11-12', 12), '2026-12-31', '2027-01-01', '2027-02-28', '2028-02-29']

  test.each(DAILY_FORMATS.map(format => [format.id]))('%s: every definition is won inside the band', formatId => {
    const format = DAILY_FORMAT_BY_ID[formatId]
    const records = dates.map(date => ({ def: generateDailyChallenge(date, formatId), validation: getDailyChallengeValidation(date, formatId) }))
    for (const { validation } of records) expect(inBand(format, validation.botSeconds)).toBe(true)
    expect(records.filter(record => record.validation.attempt === 'fallback').length).toBeLessThanOrEqual(1)
    expect(new Set(records.map(record => record.def.conditions.join('+'))).size).toBeGreaterThan(4)
    expect(new Set(records.map(record => record.def.objective.kind)).size).toBeGreaterThan(1)
  }, 120000)

  test.each(DAILY_FORMATS.map(format => [format.id]))('%s: the fixed fallback definition is inside the band', formatId => {
    const fallback = buildDailyCandidate('2026-11-12', formatId, 'fallback')
    expect(fallback.def.conditions).toEqual([])
    expect(fallback.def.automations).toEqual([])
    expect(inBand(DAILY_FORMAT_BY_ID[formatId], fallback.validation.botSeconds)).toBe(true)
  })

  // Replays the bot through the public run actions: live play reproduces the simulated winning time exactly.
  test.each(DAILY_FORMATS.map(format => [format.id]))('%s: live play matches the simulation', formatId => {
    const format = DAILY_FORMAT_BY_ID[formatId]
    const start = Date.parse('2026-11-14T00:00:00Z') + 1000
    const date = getPeriodId(formatId, start)
    const { plan } = getDailyChallengeValidation(date, formatId)
    let state = startDailyRun(formatId, start)(purged())
    for (let step = 0; step <= format.seconds / format.stepSeconds && state.daily.runs[formatId]; step++) {
      const now = start + step * format.stepSeconds * 1000
      state = tickDailyRuns(now)(state)
      if (plan) {
        // Check-in format: the bot's whole interaction is its plan.
        for (const [name, arg] of plan.find(entry => entry.step === step)?.actions ?? []) state = playDailyRun(formatId, name, arg, now)(state)
        continue
      }
      for (let pass = 0; pass < 20 && state.daily.runs[formatId]; pass++) {
        const before = state.daily.runs[formatId].game
        for (const [name, arg] of DAILY_BOT_ACTION_ORDER) state = playDailyRun(formatId, name, arg, now)(state)
        if (state.daily.runs[formatId]?.game === before) break
      }
    }
    const result = state.daily.results[date][formatId]
    expect(result.won).toBe(true)
    expect(result.bestSeconds).toBe(getDailyChallengeValidation(date, formatId).botSeconds)
  }, 120000)

  // Starting a run and leaving it earns nothing: it reaches neither the target nor the attempt mark.
  test.each(DAILY_FORMATS.map(format => [format.id]))('%s: a run nobody touches is not even an attempt', formatId => {
    for (const date of dates.slice(0, 6)) {
      const start = Date.parse(`${date}T00:00:00Z`) + 1000
      const after = tickDailyRuns(start + DAILY_FORMAT_BY_ID[formatId].seconds * 1000)(startDailyRun(formatId, start)(purged()))
      expect(after.daily.results[getPeriodId(formatId, start)][formatId].lastOutcome).toBe('expired')
      expect(after.daily.results[getPeriodId(formatId, start)][formatId].won).toBe(false)
      expect(after.daily.rewarded).toEqual({})
    }
  })

  test('a challenge does not depend on the player\'s own progress', () => {
    const veteran = { ...purged(), purge: { ...purged().purge, count: 500, points: 1e9 }, era: { count: 3 }, prestigeSpeedBonusUnlocked: true, autoScaleUp: true, autoOverclock: true }
    for (const { id } of DAILY_FORMATS) {
      const a = startDailyRun(id, T0)(purged()).daily.runs[id]
      const b = startDailyRun(id, T0)(veteran).daily.runs[id]
      expect(b).toEqual(a)
      expect(tickDailyRuns(T0 + 240 * 1000)(startDailyRun(id, T0)(veteran)).daily.runs[id]).toEqual(tickDailyRuns(T0 + 240 * 1000)(startDailyRun(id, T0)(purged())).daily.runs[id])
    }
  })
})

describe('automations', () => {
  const keys = DAILY_AUTOMATIONS.map(automation => automation.key)
  test('each format carries its own set', () => {
    for (const date of isoDates('2026-11-12', 6)) {
      const mix = generateDailyChallenge(date, '10m').automations
      expect(mix).toContain('buy:tier01')
      expect(mix.length).toBeLessThan(keys.length)
      expect(generateDailyChallenge(date, '1h').automations).toEqual(keys.filter(key => key.startsWith('buy:') || key === 'speedUp'))
    }
    // The 10-hour run is monthly, so it is checked on month ids (a day id can draw the no-automation fallback).
    for (const month of ['2026-11', '2026-12', '2027-01', '2027-02', '2027-03', '2027-04']) expect(generateDailyChallenge(month, '10h').automations).toEqual(keys)
  })

  test('the 10-hour run starts with its reset automations paused; the switch releases and holds one', () => {
    const started = startDailyRun('10h', T0)(purged())
    const paused = DAILY_FORMAT_BY_ID['10h'].startPaused
    expect(keys.filter(key => !isDailyAutomationOn(started.daily.runs['10h'].game, key))).toEqual(keys.filter(key => paused.includes(key)))
    const released = playDailyRun('10h', 'automation', { key: 'overclock', enabled: true }, T0)(started)
    expect(isDailyAutomationOn(released.daily.runs['10h'].game, 'overclock')).toBe(true)
    expect(isDailyAutomationOn(playDailyRun('10h', 'automation', { key: 'overclock', enabled: false }, T0)(released).daily.runs['10h'].game, 'overclock')).toBe(false)
    const mix = startDailyRun('10m', T0)(purged()).daily.runs['10m']
    expect(mix.def.automations.every(key => isDailyAutomationOn(mix.game, key))).toBe(true)
    // An automation the run does not have cannot be switched.
    const hour = startDailyRun('1h', T0)(purged())
    expect(playDailyRun('1h', 'automation', { key: 'scaleUp', enabled: false }, T0)(hour)).toBe(hour)
    for (const arg of [{ key: 'nope', enabled: false }, { key: 'constructor', enabled: false }, undefined]) expect(playDailyRun('1h', 'automation', arg, T0)(hour)).toBe(hour)
  })

  test('automation plays the run: a released 10-hour run makes progress and never runs dry after an automatic reset', () => {
    let started = startDailyRun('10h', T0)(purged())
    for (const key of DAILY_FORMAT_BY_ID['10h'].startPaused) started = playDailyRun('10h', 'automation', { key, enabled: true }, T0)(started)
    const later = tickDailyRuns(T0 + 4 * 3600 * 1000)(started)
    const run = later.daily.runs['10h']
    if (run) {
      expect(run.metrics.balance).toBeGreaterThan(run.def.startBytes)
      expect(run.game.resources.base).toBeGreaterThan(0)
    } else expect(later.daily.results['2026-11-12']['10h']).toBeTruthy()
  })
})

describe('review regressions', () => {
  test('a Reboot (Purge count back to 0) keeps Daily available', () => {
    const state = { ...createInitialGameState(), era: { ...createInitialGameState().era, count: 1 } }
    expect(isDailyChallengesAvailable(state)).toBe(true)
  })

  test('a purchase after the deadline cannot rescue a run: it settles first', () => {
    const started = startDailyRun('10m', T0)(purged())
    const after = playDailyRun('10m', 'buyTier', 'tier01', T0 + 601 * 1000)(started)
    expect(after.daily.runs['10m']).toBeFalsy()
    expect(after.daily.results['2026-11-12']['10m'].lastOutcome).toBe('expired')
  })

  test('a win is timed at the crossing step, not at when the player returns', () => {
    const started = startDailyRun('10m', T0)(purged())
    const there = withValue(started, '10m', started.daily.runs['10m'].def.objective.target)
    const after = tickDailyRuns(T0 + 600 * 1000)(there)
    expect(after.daily.results['2026-11-12']['10m'].won).toBe(true)
    expect(after.daily.results['2026-11-12']['10m'].bestSeconds).toBe(1)
  })

  test('a run from another generator version is dropped without a result', () => {
    const started = startDailyRun('1h', T0)(purged())
    const stale = withRun(started, '1h', { def: { dateId: '2026-11-12', formatId: '1h', generatorVersion: 1, limitSeconds: 3600, targetExponent: 4 } })
    const after = tickDailyRuns(T0 + 1000)(stale)
    expect(after.daily.runs['1h']).toBeNull()
    expect(after.daily.results['2026-11-12']).toBeUndefined()
  })
})

describe('stepping', () => {
  test('a run advances in whole steps and carries the remainder; a gap is clamped to the limit', () => {
    const started = startDailyRun('10h', T0)(purged())
    expect(tickDailyRuns(T0 + 119 * 1000)(started)).toBe(started)
    const once = tickDailyRuns(T0 + 1000 * 1000)(started)
    expect(once.daily.runs['10h'].simSeconds).toBe(960)
    expect(once.daily.runs['10h'].lastTickAt).toBe(T0 + 960 * 1000)
    expect(tickDailyRuns(T0 + 1079 * 1000)(once)).toBe(once)
    expect(tickDailyRuns(T0 + 1080 * 1000)(once).daily.runs['10h'].simSeconds).toBe(1080)
  })

  test('a device clock that went backwards restarts the wait from now, once', () => {
    const started = startDailyRun('10m', T0)(purged())
    const back = tickDailyRuns(T0 - 5000)(started)
    expect(back.daily.runs['10m'].lastTickAt).toBe(T0 - 5000)
    expect(back.daily.runs['10m'].simSeconds).toBe(0)
    expect(tickDailyRuns(T0 - 5000)(back)).toBe(back)
    expect(tickDailyRuns(T0 - 3000)(back).daily.runs['10m'].simSeconds).toBe(2)
  })

  test('the run game carries the challenge levers through purchases and soft resets', () => {
    const started = startDailyRun('1h', T0)(purged())
    const { levers } = started.daily.runs['1h'].def
    expect(started.daily.runs['1h'].game.runLevers).toEqual(levers)
    const bought = playDailyRun('1h', 'buyTier', 'tier01', T0)(started)
    expect(bought.daily.runs['1h'].game).not.toBe(started.daily.runs['1h'].game)
    expect(tickDailyRuns(T0 + 60 * 1000)(bought).daily.runs['1h'].game.runLevers).toEqual(levers)
  })
})

describe('objectives', () => {
  test('a level objective is met by the purchase itself and settles at once', () => {
    const started = startDailyRun('10m', T0)(purged())
    const run = started.daily.runs['10m']
    const leveled = withRun(started, '10m', { def: { ...run.def, objective: { key: 'levels:tier01', kind: 'levels', target: 1, label: 'Complete 1 level of Kilobytes' } } })
    let state = leveled
    for (let i = 0; i < 20 && state.daily.runs['10m']; i++) state = playDailyRun('10m', 'buyTier', 'tier01', T0)(state)
    expect(state.daily.results['2026-11-12']['10m']).toMatchObject({ won: true, bestSeconds: 0 })
  })

  test('the Overclock objective counts only an Overclock claimed in the run', () => {
    const started = startDailyRun('10m', T0)(purged())
    expect(started.daily.runs['10m'].metrics.overclock).toBe(0)
    // The starting balance is counted from the start, so it is never progress.
    expect(started.daily.runs['10m'].metrics.balance).toBe(started.daily.runs['10m'].def.startBytes)
    const run = started.daily.runs['10m']
    const ready = withRun(started, '10m', { game: { ...run.game, purchaseLevels: Object.fromEntries(Object.keys(run.game.purchaseLevels).map(id => [id, 30])) } })
    const after = playDailyRun('10m', 'overclock', undefined, T0)(ready)
    const metrics = after.daily.runs['10m']?.metrics ?? null
    if (metrics) expect(metrics.overclock).toBeGreaterThanOrEqual(5)
    else expect(after.daily.results['2026-11-12']['10m'].won).toBe(true)
  })
})

describe('peaks', () => {

  test('levels reached before Auto Scale Up resets the ladder inside a step still count', () => {
    let state = startDailyRun('10h', T0)(purged())
    // An objective this step cannot meet, so the run is still there to inspect afterwards.
    state = withRun(state, '10h', { def: { ...state.daily.runs['10h'].def, objective: { key: 'clock', kind: 'clock', target: 1e6, label: '' } } })
    const run = state.daily.runs['10h']
    // Every tier sits at 5 completed levels — past any Scale Up requirement — but the tracker has not seen it yet.
    // Release Auto Scale Up first, THEN inject the levels straight into the game: no action runs in between, so
    // nothing but the engine's own sampling inside the next tick can have seen them.
    state = playDailyRun('10h', 'automation', { key: 'scaleUp', enabled: true }, T0)(state)
    const released = state.daily.runs['10h'].game
    state = withRun(state, '10h', { game: { ...released, purchaseLevels: Object.fromEntries(Object.keys(released.purchaseLevels).map(id => [id, 6])) } })
    expect(state.daily.runs['10h'].metrics['levels:tier01']).toBe(0)
    const after = tickDailyRuns(T0 + DAILY_FORMAT_BY_ID['10h'].stepSeconds * 1000)(state)
    const result = after.daily.runs['10h']
    // Auto Scale Up fired inside the step and reset the ladder...
    expect(result.game.purchaseLevels.tier01).toBeLessThan(6)
    expect(getResetCount(result.game)).toBeGreaterThan(getResetCount(run.game))
    // ...yet the levels held just before it are on record.
    // (At least the injected 5: the run may legitimately climb higher again after the reset, depending on the seeded definition.)
    expect(result.metrics['levels:tier01']).toBeGreaterThanOrEqual(5)
  })
})

describe('run actions', () => {
  test('a claimed Scale Up re-grants the starting balance', () => {
    const started = startDailyRun('10m', T0)(purged())
    const run = started.daily.runs['10m']
    const ready = withRun(started, '10m', { game: { ...run.game, purchaseLevels: Object.fromEntries(Object.keys(run.game.purchaseLevels).map(id => [id, 20])) } })
    const after = playDailyRun('10m', 'scaleUp', undefined, T0)(ready)
    expect(after.daily.runs['10m'].game).not.toBe(ready.daily.runs['10m'].game)
    expect(after.daily.runs['10m'].game.resources.base).toBe(run.def.startBytes * 8)
    expect(after.daily.runs['10m'].game.runLevers).toEqual(run.def.levers)
  })

  test('an unknown action, or one that is not available, is a no-op', () => {
    const started = startDailyRun('10m', T0)(purged())
    expect(playDailyRun('10m', 'purge', undefined, T0)(started)).toBe(started)
    expect(playDailyRun('10m', 'constructor', undefined, T0)(started)).toBe(started)
    expect(playDailyRun('10m', 'scaleUp', undefined, T0)(started)).toBe(started)
    expect(playDailyRun('10m', 'tierTickspeed', 'tier01', T0)(started)).toBe(started)
  })
})

describe('progress', () => {
  test('is the share of the way to the target in powers of ten for an amount objective', () => {
    const def = { objective: { key: 'balance', kind: 'balance', target: 1000 } }
    expect(getRunProgress({ def, metrics: { balance: 50 } })).toBeCloseTo(Math.log10(50) / 3, 5)
    expect(getRunProgress({ def, metrics: { balance: 0 } })).toBe(0)
    expect(getRunProgress({ def, metrics: { balance: 1000 } })).toBe(1)
  })

  test('is the share of the levels for a level objective', () => {
    const def = { objective: { key: 'levels:tier02', kind: 'levels', target: 8 } }
    expect(getRunProgress({ def, metrics: { 'levels:tier02': 2 } })).toBe(0.25)
    expect(getRunProgress({ def, metrics: { 'levels:tier02': 9 } })).toBe(1)
  })
})

describe('availability and lifecycle', () => {
  test('needs a first Purge and the rollout switch', () => {
    expect(isDailyChallengesAvailable(purged())).toBe(true)
    expect(isDailyChallengesAvailable(createInitialGameState())).toBe(false)
    DAILY_CHALLENGES_FEATURE.enabled = false
    expect(isDailyChallengesAvailable(purged())).toBe(false)
    const state = createInitialGameState()
    expect(startDailyRun('10m', T0)(state)).toBe(state)
  })

  test('start is idempotent per format, runs are isolated from the main game', () => {
    const state = purged()
    const started = startDailyRun('10m', T0)(state)
    expect(started.daily.runs['10m'].def.dateId).toBe('2026-11-12')
    expect(startDailyRun('10m', T0)(started)).toBe(started)
    const { daily: _runs, ...mainWithoutDaily } = started
    const { daily: _initial, ...before } = state
    expect(mainWithoutDaily).toEqual(before)
  })

  test('forfeit earns nothing; restart only while the originating period is current', () => {
    const started = startDailyRun('1h', T0)(purged())
    expect(forfeitDailyRun('1h')(started).daily.runs['1h']).toBeFalsy()
    expect(forfeitDailyRun('1h')(started).daily.results).toEqual({})
    const tomorrow = Date.UTC(2026, 10, 16, 0, 0, 1) // next ISO week (T0 is Thu 2026-11-12)
    expect(canRestartDailyRun(started, '1h', T0)).toBe(true)
    expect(canRestartDailyRun(started, '1h', tomorrow)).toBe(false)
    expect(restartDailyRun('1h', tomorrow)(started)).toBe(started)
    expect(restartDailyRun('1h', T0 + 1000)(started).daily.runs['1h'].startedAt).toBe(T0 + 1000)
  })

  test('a run past its limit without a win expires and pays nothing', () => {
    const started = startDailyRun('10m', T0)(purged())
    const { def } = started.daily.runs['10m']
    const near = withValue(started, '10m', isAmount(def) ? def.objective.target * 0.99 : def.objective.target - 1)
    const after = tickDailyRuns(T0 + 601 * 1000)(near)
    expect(after.daily.results['2026-11-12']['10m'].lastOutcome).toBe('expired')
    expect(after.daily.rewarded).toEqual({})
    expect(after.daily.streak).toBe(0)
  })

  test('each win pays once per period under unlimited retries: booster tiers and permanent Monthly speed', () => {
    let state = saving()
    for (let attempt = 0; attempt < 3; attempt++) {
      for (const { id, stepSeconds } of DAILY_FORMATS) {
        state = startDailyRun(id, T0)(state)
        state = withValue(state, id, state.daily.runs[id].def.objective.target)
        state = tickDailyRuns(T0 + stepSeconds * 1000)(state)
      }
    }
    expect(Object.keys(state.daily.rewarded).sort()).toEqual(['2026-11-12|10m', '2026-11|10h', '2026-W46|1h'])
    // Nothing is automated yet: the Daily pays a Cell (tier 1), the Weekly one tier higher, the Monthly adds permanent speed.
    expect(state.intro.computeCores).toBe(1)
    expect(state.intro.computeNodes).toBe(1)
    expect(state.daily.checkpoints).toBe(0)
    expect(state.daily.monthlySpeedWins).toBe(1)
    expect(state.daily.rewarded['2026-11|10h']).toBe('monthlySpeed')
    expect(state.daily.streak).toBe(1)
    expect(state.daily.results['2026-11-12']['10m'].attempts).toBe(3)
  })
})

describe('Trial Auto-pause', () => {
  test('defaults off, so a run continues outside the Trial', () => {
    const started = startDailyRun('10m', T0)(purged())
    const away = syncDailyViewing(null, T0 + 15000, { fromLastTick: true })(started)
    expect(away.daily.autoPause).toEqual({})
    expect(away.daily.runs['10m'].simSeconds).toBe(15)
    expect(isDailyRunPaused(away.daily.runs['10m'], '10m', T0 + 15000)).toBe(false)
  })

  test('pauses every other format while viewing one, preserving the partial step when returning', () => {
    let state = startDailyRun('1h', T0)(startDailyRun('10m', T0)(purged()))
    state = setDailyAutoPause('10m', true, '10m', T0 + 1500)(setDailyAutoPause('1h', true, '10m', T0 + 1500)(state))
    expect(isDailyRunPaused(state.daily.runs['1h'], '1h', T0 + 1500)).toBe(true)
    expect(isDailyRunPaused(state.daily.runs['10m'], '10m', T0 + 1500)).toBe(false)
    state = syncDailyViewing(null, T0 + 2500)(state)
    const hidden = tickDailyRuns(T0 + 60000)(state)
    expect(hidden.daily.runs['10m'].simSeconds).toBe(2)
    expect(hidden.daily.runs['1h'].simSeconds).toBe(0)
    expect(playDailyRun('10m', 'buyTier', 'tier01', T0 + 60000)(hidden)).toBe(hidden)
    const returned = syncDailyViewing('10m', T0 + 60000)(hidden)
    expect(isDailyRunPaused(returned.daily.runs['10m'], '10m', T0 + 60000)).toBe(false)
    expect(tickDailyRuns(T0 + 60499)(returned).daily.runs['10m'].simSeconds).toBe(2)
    expect(tickDailyRuns(T0 + 60500)(returned).daily.runs['10m'].simSeconds).toBe(3)
  })

  test('is chosen per Trial: only Trials with it on pause when left', () => {
    const started = startDailyRun('1h', T0)(startDailyRun('10m', T0)(purged()))
    const state = setDailyAutoPause('1h', true, null, T0 + 5000)(started)
    expect(state.daily.autoPause).toEqual({ '1h': true })
    expect(isDailyRunPaused(state.daily.runs['1h'], '1h', T0 + 5000)).toBe(true)
    expect(isDailyRunPaused(state.daily.runs['10m'], '10m', T0 + 5000)).toBe(false)
    const later = syncDailyViewing(null, T0 + 65000)(state)
    expect(later.daily.runs['10m'].simSeconds).toBe(65)
    expect(later.daily.runs['1h'].simSeconds).toBe(5)
    expect(setDailyAutoPause('nope', true, null, T0)(state)).toBe(state)
  })

  test('restarting a paused Trial from the list leaves the fresh run paused', () => {
    const started = startDailyRun('10m', T0)(purged())
    const paused = setDailyAutoPause('10m', true, null, T0 + 5000)(started)
    const restarted = restartDailyRun('10m', T0 + 90000)(paused)
    const run = restarted.daily.runs['10m']
    expect(run).toMatchObject({ simSeconds: 0, startedAt: T0 + 90000, pausedAt: T0 + 90000 })
    expect(isDailyRunPaused(run, '10m', T0 + 100000)).toBe(true)
  })

  test('turning the toggle off resumes from now, not from the time it was paused', () => {
    const started = startDailyRun('10m', T0)(purged())
    const paused = setDailyAutoPause('10m', true, null, T0 + 5000)(started)
    const unpaused = setDailyAutoPause('10m', false, null, T0 + 90000)(paused)
    expect(unpaused.daily.runs['10m'].simSeconds).toBe(5)
    expect(tickDailyRuns(T0 + 92000)(unpaused).daily.runs['10m'].simSeconds).toBe(7)
  })

  test.each(DAILY_FORMATS)('$cadence unpauses exactly at reset and cannot pause or restart again', ({ id, stepSeconds }) => {
    const reset = T0 + getMsUntilNextPeriod(id, T0)
    const step = stepSeconds * 1000
    const start = reset - 2 * step
    const leaving = start + step + step / 4
    const started = startDailyRun(id, start)(purged())
    const paused = setDailyAutoPause(id, true, null, leaving)(started)
    expect(tickDailyRuns(reset - 1)(paused).daily.runs[id].simSeconds).toBe(stepSeconds)
    const atReset = tickDailyRuns(reset)(paused)
    expect(atReset.daily.runs[id]).toMatchObject({ simSeconds: stepSeconds, pausedAt: null, pauseLocked: true })
    expect(tickDailyRuns(reset + 3 * step / 4 - 1)(atReset).daily.runs[id].simSeconds).toBe(stepSeconds)
    const next = syncDailyViewing(null, reset + 3 * step / 4, { fromLastTick: true })(atReset)
    expect(next.daily.runs[id].simSeconds).toBe(2 * stepSeconds)
    expect(canRestartDailyRun(next, id, reset + step)).toBe(false)
    expect(isDailyRunPaused(syncDailyViewing(null, reset - 1000)(next).daily.runs[id], id, reset - 1000)).toBe(false)
    const newRun = startDailyRun(id, reset + step)(forfeitDailyRun(id)(next))
    expect(newRun.daily.runs[id].def.dateId).toBe(getPeriodId(id, reset + step))
  })

  test('a cold load of an opted-in run counts away time only after the old period reset', () => {
    const midnight = T0 + getMsUntilNextPeriod('10m', T0)
    const start = midnight - 120000
    const started = startDailyRun('10m', start)(setDailyAutoPause('10m', true, '10m', start)(purged()))
    const lastSave = tickDailyRuns(start + 2000)(started)
    const loaded = syncDailyViewing(null, midnight + 10000, { fromLastTick: true })(lastSave)
    expect(loaded.daily.runs['10m']).toMatchObject({ simSeconds: 12, pausedAt: null, pauseLocked: true })
    const expired = tickDailyRuns(midnight + 600000)(loaded)
    expect(expired.daily.runs['10m']).toBeNull()
    expect(expired.daily.results[getPeriodId('10m', start)]['10m'].lastOutcome).toBe('expired')
  })
})

describe('rewards and streak', () => {
  const DAY = 86400000
  const won = { won: true, lastOutcome: 'won', bestSeconds: 300, attempts: 1 }
  const withResults = (state, results, extra = {}) => ({ ...state, daily: { ...state.daily, results, ...extra } })

  test('booster rewards follow the highest automated Power tier; the Weekly pays one higher', () => {
    const automated = { ...saving(), intro: { ...saving().intro, [COMPUTE_MERGE_BOUNDARIES[2].autoFlagField]: true } }
    expect(getRewardTier(automated, '10m')).toBe(3)
    expect(getRewardTier(automated, '1h')).toBe(4)
    expect(getRewardTier(purged(), '10m')).toBe(1)
    const paid = tickDailyRuns(T0)(withResults(automated, { '2026-11-12': { '10m': won }, '2026-W46': { '1h': won } }))
    expect(paid.intro.computeClusters).toBe(1)
    expect(paid.intro.computeNetworks).toBe(1)
  })

  test('a full tier spends the reward as a boost on the spot', () => {
    const state = withResults(purged(), { '2026-11-12': { '10m': won } })
    const full = { ...state, intro: { ...state.intro, computeCores: 10 } }
    const spent = tickDailyRuns(T0)(full)
    expect(spent.daily.rewarded['2026-11-12|10m']).toBe(true)
    expect(spent.intro.computeCores).toBe(10)
    expect(getComputeBoostLanes(spent.intro).length).toBeGreaterThan(0)
  })

  test('with room, the default asks: the reward waits until claimed as save or spend', () => {
    const state = withResults(purged(), { '2026-11-12': { '10m': won } })
    const asking = tickDailyRuns(T0)(state)
    expect(asking.daily.rewarded).toEqual({})
    expect(asking.intro.computeCores ?? 0).toBe(0)
    expect(getPendingRewards(asking)).toEqual([{ key: '2026-11-12|10m', periodId: '2026-11-12', formatId: '10m', tier: 1, full: false }])
    const saved = claimDailyReward('2026-11-12|10m', 'save', T0)(asking)
    expect(saved.intro.computeCores).toBe(1)
    expect(getPendingRewards(saved)).toEqual([])
    const spent = claimDailyReward('2026-11-12|10m', 'spend', T0)(asking)
    expect(spent.intro.computeCores ?? 0).toBe(0)
    expect(getComputeBoostLanes(spent.intro).length).toBeGreaterThan(0)
    expect(claimDailyReward('2026-11-12|10m', 'save', T0)(saved)).toBe(saved)
  })

  test('a reward keeps the tier of the day it was won while it waits', () => {
    const state = withResults(purged(), { '2026-11-12': { '10m': won } })
    const asking = tickDailyRuns(T0)(state)
    expect(asking.daily.rewardTiers['2026-11-12|10m']).toBe(1)
    const stored = { ...asking, daily: { ...asking.daily, rewardTiers: { '2026-11-12|10m': 2 } } }
    expect(getPendingRewards(stored)[0].tier).toBe(2)
    expect(tickDailyRuns(T0)(asking)).toBe(asking)
  })

  test('the Firmware choice settles rewards without asking', () => {
    const state = withResults(purged(), { '2026-11-12': { '10m': won } })
    expect(setRewardChoice('bogus')(state)).toBe(state)
    expect(setRewardChoice('ask')(state)).toBe(state)
    const save = tickDailyRuns(T0)(setRewardChoice('save')(state))
    expect(save.intro.computeCores).toBe(1)
    const spend = tickDailyRuns(T0)(setRewardChoice('spend')(state))
    expect(spend.intro.computeCores ?? 0).toBe(0)
    expect(spend.daily.rewarded['2026-11-12|10m']).toBe(true)
  })

  test('the streak grows per Daily won, loses 10 per missed day (floor 0) and the bonus scales with it', () => {
    const results = {}
    for (let day = 0; day < 12; day++) results[new Date(Date.UTC(2026, 10, 1 + day)).toISOString().slice(0, 10)] = { '10m': won }
    const state = withResults(purged(), results)
    expect(getDailyStreak(state, Date.UTC(2026, 10, 12, 12)).streak).toBe(12)
    // Missing 13th and 14th: today (the 14th) is not missed yet, so one miss only.
    expect(getDailyStreak(state, Date.UTC(2026, 10, 14, 12))).toMatchObject({ streak: 2, repair: { dates: ['2026-11-13'], cost: 1 } })
    expect(getDailyStreak(state, Date.UTC(2026, 10, 30, 12))).toMatchObject({ streak: 0, repair: null, forfeited: true })
    const ticked = tickDailyRuns(Date.UTC(2026, 10, 12, 12))(state)
    expect(getDailyStreakMultiplier(ticked)).toBeCloseTo(1.14, 6)
    expect(tickDailyRuns(Date.UTC(2026, 10, 12, 12))(ticked)).toBe(ticked)
  })

  test('a Checkpoint repairs a missed day and is spent', () => {
    const state = withResults(purged(), { '2026-11-01': { '10m': won }, '2026-11-02': { '10m': won }, '2026-11': { '10h': won } }, { rewarded: { '2026-11|10h': true } })
    const now = Date.UTC(2026, 10, 4, 12) // the 3rd is missed, the 4th is today
    const ticked = tickDailyRuns(now)(state)
    expect(getCheckpoints(ticked)).toBe(1)
    expect(getDailyStreak(ticked, now).repair).toEqual({ dates: ['2026-11-03'], cost: 1 })
    const repaired = repairDailyStreak(now)(ticked)
    expect(getCheckpoints(repaired)).toBe(0)
    expect(repaired.daily.repairs['2026-11-03']).toBe(1)
    expect(getDailyStreak(repaired, now)).toMatchObject({ streak: 2, repair: null })
    expect(repairDailyStreak(now)(repaired)).toBe(repaired)
  })

  const dayRange = (from, count, skip = []) => Object.fromEntries(
    Array.from({ length: count }, (_, n) => new Date(Date.UTC(2026, 9, from + n)).toISOString().slice(0, 10)).filter(id => !skip.includes(id)).map(id => [id, { '10m': won }]),
  )

  test('only a full clean row pays a Checkpoint, once per non-overlapping block of ten wins', () => {
    const now = Date.UTC(2026, 9, 12, 12)
    const partial = tickDailyRuns(now)(withResults(purged(), { ...dayRange(1, 9), '2026-10': { '10h': won } }))
    expect(getCheckpoints(partial)).toBe(0)
    expect(partial.daily.monthlySpeedWins).toBe(1)
    const clean = tickDailyRuns(now)(withResults(purged(), dayRange(1, 10)))
    expect(getDailyStreak(clean, now)).toMatchObject({ run: 0, milestones: 1 })
    expect(getCheckpoints(clean)).toBe(1)
    expect(clean.daily.checkpointReceipts).toEqual({ '2026-10-10': 1 })
    const next = tickDailyRuns(now)(withResults(clean, dayRange(1, 11)))
    expect(getCheckpoints(next)).toBe(1)
    const twice = tickDailyRuns(Date.UTC(2026, 9, 20))(withResults(next, dayRange(1, 20)))
    expect(getCheckpoints(twice)).toBe(2)
    expect(twice.daily.checkpointReceipts).toEqual({ '2026-10-10': 1, '2026-10-20': 1 })
  })

  test('marks the tenth flame immediately and preserves the mark after spending the Checkpoint', () => {
    const tenth = Date.UTC(2026, 9, 10, 12)
    const state = tickDailyRuns(tenth)(withResults(purged(), dayRange(1, 10)))
    const row = getDailyStreakDays(state, tenth)
    expect(row.map(day => day.status)).toEqual(Array(10).fill('won'))
    expect(row.at(-1)).toEqual({ date: '2026-10-10', status: 'won', checkpoints: 1 })
    expect(tickDailyRuns(tenth)(state)).toBe(state)
    const repaired = repairDailyStreak(tenth + 2 * DAY)(state)
    expect(getCheckpoints(repaired)).toBe(0)
    expect(repaired.daily.checkpointReceipts).toEqual({ '2026-10-10': 1 })
  })

  test('a repaired date still restarts the checkpoint count; a gap closed by a win can no longer be repaired', () => {
    const results = { ...dayRange(1, 12, ['2026-10-05']), '2026-10': { '10h': won } } // a gap on the 5th, then 7 wins in a row
    const now = Date.UTC(2026, 9, 13, 12)
    const unrepaired = tickDailyRuns(now)(withResults(purged(), results))
    expect(getDailyStreak(unrepaired, now)).toMatchObject({ run: 7, milestones: 0, repair: null })
    expect(repairDailyStreak(now)(unrepaired)).toBe(unrepaired)
    const repaired = tickDailyRuns(now)(withResults(purged(), results, { repairs: { '2026-10-05': 1 } }))
    expect(getDailyStreak(repaired, now)).toMatchObject({ run: 7, milestones: 0, streak: 11 })
  })

  test('repair is all missed days at once, at 1 + 2 + … + n Checkpoints: a 4-day gap costs 10, or nothing', () => {
    const results = { '2026-11-01': { '10m': won } } // 2nd–5th missed, today is the 6th
    const now = Date.UTC(2026, 10, 6, 12)
    const short = tickDailyRuns(now)(withResults(purged(), results, { streakPaid: 9 }))
    expect(getDailyStreak(short, now).repair).toEqual({ dates: ['2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05'], cost: 10 })
    expect(repairDailyStreak(now)(short)).toBe(short)
    const ready = tickDailyRuns(now)(withResults(purged(), results, { streakPaid: 10 }))
    const repaired = repairDailyStreak(now)(ready)
    expect(getCheckpoints(repaired)).toBe(0)
    expect(Object.values(repaired.daily.repairs).reduce((a, b) => a + b, 0)).toBe(10)
    expect(getDailyStreak(repaired, now)).toMatchObject({ streak: 1, repair: null })
  })

  test('calendar shows the last ten UTC dates, distinguishes repairable and repaired days, and does not count today', () => {
    const state = withResults(purged(), { '2026-11-11': { '10m': won }, '2026-11-14': { '1h': won } },
      { repairs: { '2026-11-12': 1 }, runs: { '10m': { def: { dateId: '2026-11-14' } } } })
    const days = getDailyStreakDays(state, Date.UTC(2026, 10, 15, 23, 59))
    expect(days).toHaveLength(10)
    expect(days[0]).toEqual({ date: '2026-11-05', status: 'empty', checkpoints: 0 })
    expect(days.slice(-4)).toEqual([
      { date: '2026-11-11', status: 'won', checkpoints: 0 },
      { date: '2026-11-12', status: 'repaired', checkpoints: 0 },
      { date: '2026-11-13', status: 'repairable', checkpoints: 0 },
      { date: '2026-11-14', status: 'pending', checkpoints: 0 },
    ])
  })

  test('repair uses the ten closed UTC dates and the calendar advances immediately on a new win', () => {
    const state = withResults(purged(), { '2026-11-01': { '10m': won } },
      { runs: { '10m': { def: { dateId: '2026-11-07' } } } })
    const now = Date.UTC(2026, 10, 12)
    expect(getDailyStreak(state, now).repair.dates[0]).toBe('2026-11-02') // exactly ten days ago
    expect(getDailyStreakDays(state, now)[0]).toEqual({ date: '2026-11-02', status: 'repairable', checkpoints: 0 })
    expect(getDailyStreak(state, now + DAY).repair).toBeNull()
    expect(getDailyStreakDays(state, now + DAY)[0]).toEqual({ date: '2026-11-03', status: 'missed', checkpoints: 0 })
    const nextWin = withResults(state, { ...state.daily.results, '2026-11-12': { '10m': won } })
    expect(getDailyStreakDays(nextWin, now).at(-1)).toEqual({ date: '2026-11-12', status: 'won', checkpoints: 0 })
  })

  test('10 missed days in a row forfeit the streak for good; the next win starts a new one', () => {
    const results = { '2026-11-01': { '10m': won }, '2026-11-02': { '10m': won } }
    expect(getDailyStreak(withResults(purged(), results), Date.UTC(2026, 10, 12, 12))).toMatchObject({ forfeited: false, repair: { cost: 45 } }) // 9 missed
    const lost = tickDailyRuns(Date.UTC(2026, 10, 13, 12))(withResults(purged(), results, { streakPaid: 99 }))
    expect(getDailyStreak(lost, Date.UTC(2026, 10, 13, 12))).toMatchObject({ streak: 0, forfeited: true, repair: null })
    expect(repairDailyStreak(Date.UTC(2026, 10, 13, 12))(lost)).toBe(lost)
    expect(getDailyStreakDays(lost, Date.UTC(2026, 10, 13, 12)).map(day => day.status)).toEqual(Array(10).fill('missed'))
    const fresh = { ...results, '2026-11-13': { '10m': won } }
    expect(getDailyStreak(withResults(purged(), fresh), Date.UTC(2026, 10, 13, 12))).toMatchObject({ streak: 1, forfeited: false, repair: null })
  })

  test('a date with a run in progress is pending, not missed', () => {
    const base = withResults(purged(), { '2026-11-10': { '10m': won } })
    const started = startDailyRun('10m', Date.UTC(2026, 10, 11, 23, 59, 0))(base)
    expect(getDailyStreak(started, Date.UTC(2026, 10, 12, 0, 1)).repair).toBeNull()
  })
})

describe('legacy weekly/monthly runs', () => {
  test('a 1h run begun with a plain date id settles under its start week, not the date', () => {
    const T = Date.UTC(2026, 10, 12, 8)
    const started = startDailyRun("1h", T)(saving())
    const legacy = { ...started, daily: { ...started.daily, runs: { '1h': { ...started.daily.runs['1h'], def: { ...started.daily.runs['1h'].def, dateId: '2026-11-12' } } } } }
    const won = withValue(legacy, '1h', legacy.daily.runs['1h'].def.objective.target)
    const after = tickDailyRuns(T + 5000)(won)
    expect(after.daily.results['2026-W46']['1h'].won).toBe(true)
    expect(after.daily.results['2026-11-12']).toBeUndefined()
    expect(after.daily.rewarded['2026-W46|1h']).toBe(true)
  })
})

describe('trial periods', () => {
  test('period ids per cadence (UTC, ISO weeks starting Monday)', () => {
    expect(getPeriodId('10m', Date.UTC(2026, 10, 12, 5))).toBe('2026-11-12')
    expect(getPeriodId('1h', Date.UTC(2026, 10, 12, 5))).toBe('2026-W46')
    expect(getPeriodId('1h', Date.UTC(2026, 10, 15, 23, 59))).toBe('2026-W46') // Sunday
    expect(getPeriodId('1h', Date.UTC(2026, 10, 16))).toBe('2026-W47') // Monday
    expect(getPeriodId('1h', Date.UTC(2027, 0, 1))).toBe('2026-W53') // ISO year boundary
    expect(getPeriodId('10h', Date.UTC(2026, 10, 30, 23))).toBe('2026-11')
    expect(getPeriodId('10h', Date.UTC(2026, 11, 1))).toBe('2026-12')
  })

  test('time until the next period', () => {
    expect(getMsUntilNextPeriod('10m', Date.UTC(2026, 10, 12, 23))).toBe(3600000)
    expect(getMsUntilNextPeriod('1h', Date.UTC(2026, 10, 15, 23))).toBe(3600000) // Sunday → Monday
    expect(getMsUntilNextPeriod('1h', Date.UTC(2026, 10, 16))).toBe(7 * 86400000)
    expect(getMsUntilNextPeriod('10h', Date.UTC(2026, 10, 30, 23))).toBe(3600000)
  })

  test('weekly and monthly definitions are shared across the whole period', () => {
    expect(generateDailyChallenge('2026-W46', '1h')).toEqual(generateDailyChallenge('2026-W46', '1h'))
    expect(generateDailyChallenge('2026-W46', '1h')).not.toEqual(generateDailyChallenge('2026-W47', '1h'))
  })
})

describe('getDailyAttention', () => {
  const NOW = Date.UTC(2026, 0, 5, 12) // Monday: daily 2026-01-05, weekly 2026-W02, monthly 2026-01
  const base = { purge: { count: 1 }, daily: { runs: {}, results: {} } }
  const won = { won: true }
  const withResults = results => ({ ...base, daily: { runs: {}, results } })
  test('normal while an untouched Sprint is available, false when all have an outcome or Sprints are unavailable', () => {
    expect(getDailyAttention(base, NOW)).toBe('normal')
    expect(getDailyAttention(withResults({ '2026-01-05': { '10m': won } }), NOW)).toBe('normal')
    expect(getDailyAttention(withResults({ '2026-01-05': { '10m': won }, '2026-W02': { '1h': won }, '2026-01': { '10h': won } }), NOW)).toBe(false)
    expect(getDailyAttention({ purge: { count: 0 }, daily: base.daily }, NOW)).toBe(false)
  })
  test('a weekly or monthly win from an earlier period does not count', () => {
    expect(getDailyAttention(withResults({ '2026-01-05': { '10m': won }, '2025-W52': { '1h': won }, '2025-12': { '10h': won } }), NOW)).toBe('normal')
  })
  test('a running format is not idle', () => {
    const run = { def: { dateId: '2026-01-05' } }
    expect(getDailyAttention({ ...base, daily: { runs: { '10m': run, '1h': run, '10h': run }, results: {} } }, NOW)).toBe(false)
    expect(getDailyAttention({ ...base, daily: { runs: { '10h': run }, results: { '2026-01-05': { '10m': won }, '2026-W02': { '1h': won } } } }, NOW)).toBe(false)
    expect(getDailyAttention({ ...base, daily: { runs: { '10h': run }, results: { '2026-01-05': { '10m': won } } } }, NOW)).toBe('normal')
  })
})

test('Arena counts only an unhandled Save/Spend decision, not opted-in autopay or optional replays', () => {
  const NOW = Date.UTC(2026, 0, 5, 12)
  const state = purged()
  const ready = {
    ...state,
    intro: { ...state.intro, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY },
    daily: {
      ...state.daily,
      results: {
        '2026-01-05': { '10m': { won: true } },
        '2026-W02': { '1h': { won: false, lastOutcome: 'failed' } },
        '2026-01': { '10h': { won: false, lastOutcome: 'forfeited' } },
      },
    },
  }
  expect(getDailyAttentionCount(ready, NOW)).toBe(1)
  expect(getDailyAttentionCount(setRewardChoice('save')(ready), NOW)).toBe(0)
  expect(getDailyAttentionCount(setRewardChoice('spend')(ready), NOW)).toBe(0)
  expect(getDailyAttentionCount({ ...ready, intro: { ...ready.intro, computeCores: 10 } }, NOW)).toBe(0)
  const claimed = claimDailyReward('2026-01-05|10m', 'save', NOW)(ready)
  expect(getDailyAttentionCount(claimed, NOW)).toBe(0)
})

it('starts with only granted automation overrides and rejects an expired setup', () => {
  const state = purged()
  const format = '1h'
  const period = getPeriodId(format, T0)
  const def = generateDailyChallenge(period, format)
  expect(def.automations).toContain('buy:tier01')
  expect(def.automations).not.toContain('overclock')
  const started = startDailyRun(format, T0, { period, automations: {
    'buy:tier01': false, overclock: true, speedUp: 'false',
  } })(state)
  const run = started.daily.runs[format]
  expect(run.simSeconds).toBe(0)
  expect(run.startedAt).toBe(T0)
  expect(isDailyAutomationOn(run.game, 'buy:tier01')).toBe(false)
  expect(run.game.autoOverclock).not.toBe(true)
  expect(isDailyAutomationOn(run.game, 'speedUp')).toBe(true)
  expect(run.def).toEqual(def)
  expect(startDailyRun(format, T0, { period: '2000-W01', automations: {} })(state)).toBe(state)
})

it('edits granted automation without advancing a paused Sprint', () => {
  const started = startDailyRun('1h', T0)(purged())
  const paused = setDailyAutoPause('1h', true, null, T0)(started)
  const before = paused.daily.runs['1h']
  expect(isDailyRunPaused(before, '1h', T0 + 60000)).toBe(true)
  const after = playDailyRun('1h', 'automation', { key: 'buy:tier01', enabled: false }, T0 + 60000)(paused)
  const run = after.daily.runs['1h']
  expect(run.pausedAt).toBe(before.pausedAt)
  expect(run.lastTickAt).toBe(before.lastTickAt)
  expect(run.simSeconds).toBe(before.simSeconds)
  expect(run.metrics).toBe(before.metrics)
  expect(isDailyAutomationOn(run.game, 'buy:tier01')).toBe(false)
  expect(playDailyRun('1h', 'automation', { key: 'overclock', enabled: true }, T0 + 60000)(after).daily.runs['1h']).toBe(run)
})
