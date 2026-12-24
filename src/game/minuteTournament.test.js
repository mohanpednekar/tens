import { describe, expect, test } from 'vitest'
import {
  advanceMinute, getMinuteChoices, getMinuteScore, getMinutePeriod, getMinuteProblem, getMinuteMatchProblem,
  MINUTE_COUNTDOWN_MS, getMinuteTimeLeft, MINUTE_LENGTH_MS, MINUTE_PROFILES, MINUTE_TAPS, playMinute, startMinute,
} from './minuteTournament.js'
import { MONEY_ID } from './layers.js'

const now = Date.UTC(2026, 11, 15, 12)
const seed = profile => ({ ...getMinuteProblem(now), profile, objective: { kind: 'balance', label: 'Peak balance', measure: 'bytes' } })
const score = run => run.game.resources[MONEY_ID]

function playStrategy(problem, preference, stopAt) {
  let run = startMinute(problem, 0)
  for (let t = 0; t < stopAt; t += 500) {
    run = advanceMinute(run, t)
    const choices = getMinuteChoices(run).filter(x => x.enabled && x.affordable)
    const pick = preference.find(id => choices.some(x => x.id === id))
    if (pick) run = playMinute(run, pick, t)
  }
  return advanceMinute(run, MINUTE_LENGTH_MS)
}
describe('Minute to Win It', () => {
  test('uses a shared immutable UTC period and varied high-multiplier seeds', () => {
    const at = Date.UTC(2026, 11, 15, 7)
    expect(getMinutePeriod(at - 1)).toMatchObject({ day: '2026-12-14', endAt: at })
    expect(getMinuteProblem(at)).toEqual(getMinuteProblem(at + 20_000))
    expect(getMinuteProblem(at - 1).id).not.toBe(getMinuteProblem(at).id)
    const profiles = Array.from({ length: 31 }, (_, i) => getMinuteProblem(at + i * 86_400_000).profile)
    expect(new Set(profiles.map(p => p.name)).size).toBe(4)
    expect(new Set(profiles.map(p => p.startBytes)).size).toBeGreaterThan(10)
    const supported = new Set(['balance', 'tier', 'production'])
    expect(new Set(Array.from({ length: 75 }, (_, i) => getMinuteProblem(at + i * 86_400_000).objective.kind))).toEqual(supported)
    expect(new Set(Array.from({ length: 75 }, (_, i) => getMinuteMatchProblem(`goal-${i}`).objective.kind))).toEqual(supported)
    expect(profiles.every(p => p.production >= 32)).toBe(true)
  })

  test('every sampled solo and friends goal can advance without a tap', () => {
    const problems = Array.from({ length: 48 }, (_, i) => [
      getMinuteProblem(now + i * 86_400_000), getMinuteMatchProblem(`passive-${i}`),
    ]).flat()
    for (const problem of problems) {
      const start = startMinute(problem, 0)
      const after = advanceMinute(start, 15_000)
      expect(after.score, `${problem.id}: ${problem.objective.label}`).toBeGreaterThan(start.score)
      expect(after.remaining).toBe(MINUTE_TAPS)
    }
  }, 20_000)

  test('the ten-second preview freezes production and taps before a full minute', () => {
    const start = MINUTE_COUNTDOWN_MS
    const run = startMinute(seed(MINUTE_PROFILES[0]), start)
    expect(advanceMinute(run, start - 1)).toBe(run)
    expect(playMinute(run, 'accelerate', start - 1)).toBe(run)
    expect(getMinuteTimeLeft(run, start - 1)).toBe(MINUTE_LENGTH_MS)
    expect(getMinuteTimeLeft(run, start)).toBe(MINUTE_LENGTH_MS)
    expect(advanceMinute(run, start + MINUTE_LENGTH_MS - 1).finished).toBe(false)
    expect(advanceMinute(run, start + MINUTE_LENGTH_MS).finished).toBe(true)
  })

  test('charges only accepted actions and allows no eleventh tap, even in the same frame', () => {
    let run = startMinute(seed(MINUTE_PROFILES[0]), 0)
    expect(playMinute(run, 'autoBuy', 0)).toBe(run)
    expect(getMinuteChoices(run).find(choice => choice.id === 'tier03')?.affordable).toBe(false)
    expect(playMinute(run, 'tier03', 0)).toBe(run)
    // Ten actions across the 60 seconds, including the cheaper opening buys.
    const choices = ['tier01', 'tier02', 'tier03', 'accelerate']
    for (let t = 0; t < 59_000 && run.remaining; t += 250) {
      run = advanceMinute(run, t)
      const affordable = getMinuteChoices(run).filter(x => x.enabled && x.affordable && !x.costUnit).sort((a, b) => a.cost - b.cost)[0]
      if (affordable) run = playMinute(run, affordable.id, t)
    }
    expect(run.remaining).toBe(0)
    for (const id of choices) expect(playMinute(run, id, run.step * 250)).toBe(run)
    expect(advanceMinute(run, 60_000).finished).toBe(true)
    expect(MINUTE_TAPS).toBe(10)
  })

  test('keeps the balance before a purchase, including before a purchase in the last moment', () => {
    const run = startMinute(seed(MINUTE_PROFILES[0]), 0)
    const before = advanceMinute(run, 59_750)
    const buy = getMinuteChoices(before).filter(x => x.enabled && x.affordable && !x.costUnit).sort((a, b) => b.cost - a.cost)[0]
    const after = playMinute(run, buy.id, 59_750)
    expect(after.remaining).toBe(9)
    expect(score(after)).toBeLessThan(score(before))
    expect(after.peak).toBe(score(before))
    const ended = advanceMinute(after, 60_000)
    expect(getMinuteScore(ended)).toBeGreaterThanOrEqual(score(before))
  })

  test('wall clock never rewinds or grants time past exactly 60 seconds', () => {
    const run = startMinute(seed(MINUTE_PROFILES[1]), 1_000)
    const stepped = advanceMinute(run, 31_000)
    expect(advanceMinute(stepped, 2_000)).toBe(stepped)
    expect(playMinute(run, 'accelerate', 999)).toBe(run)
    const result = playMinute(stepped, 'accelerate', 61_000)
    expect(result).toEqual(advanceMinute(run, 120_000))
    expect(result.remaining).toBe(10)
    expect(advanceMinute(result, 900_000)).toBe(result)
  })

  test('does not copy Factory progress or buy anything automatically', () => {
    for (const profile of MINUTE_PROFILES) {
      const initial = startMinute(seed(profile), 0)
      const end = advanceMinute(initial, 60_000)
      expect(end.game.purchased).toEqual(initial.game.purchased)
      expect(end.game.globalTickspeedMultiplier).toBe(initial.game.globalTickspeedMultiplier)
      expect(end.remaining).toBe(10)
      expect(end.game.purge.count).toBe(0)
    }
  })

  test('seed profiles reward different strategies and finish with exactly sortable integer scores', () => {
    const preferences = [
      ['accelerate', 'tier01', 'tier02', 'tier03'], ['tier03', 'tier02', 'tier01', 'accelerate'],
      ['tier02', 'accelerate', 'tier01', 'tier03'], ['tier01', 'tier03', 'tier02', 'accelerate'],
    ]
    const winners = new Set()
    for (const profile of MINUTE_PROFILES) {
      const problem = seed(profile)
      const passive = advanceMinute(startMinute(problem, 0), 60_000)
      const scores = preferences.flatMap(strategy => [5_000, 20_000, 35_000, 60_000].map(stopAt => getMinuteScore(playStrategy(problem, strategy, stopAt))))
      expect(scores.every(n => Number.isFinite(n) && n > 0)).toBe(true)
      expect(Math.max(...scores)).toBeGreaterThan(passive.peak)
      expect(new Set(scores).size).toBeGreaterThan(1)
      winners.add(scores.indexOf(Math.max(...scores)))
    }
    expect(winners.size).toBeGreaterThan(1)
    expect(getMinuteScore({ finished: true, score: Infinity })).toBeNull()
  })
})

test('same mid-Purge problem has purchase progress, prior resets and never imports home automations', () => {
  const setup = seed(MINUTE_PROFILES[3])
  const a = startMinute(setup, 0)
  const b = startMinute(setup, 5_000)
  expect(a.game).toEqual(b.game)
  expect(a.game.scaleUpCount).toBe(4)
  expect(a.game.overclockLastClaimCompletedLevels).toBe(5)
  expect(a.game.purchased.tier01).toBeGreaterThan(0)
  expect(a.game.purchaseLevelProgress.tier01).toBeGreaterThan(0)
  expect(getMinuteChoices(a)).toHaveLength(10)
  expect(getMinuteChoices(a).every(choice => choice.enabled)).toBe(true)
  expect(Object.values(a.game.autobuyers).every(x => x === null)).toBe(true)
})

test('production scores grow without using a tap', () => {
  const base = seed(MINUTE_PROFILES[0])
  const production = startMinute({ ...base, objective: { kind: 'production', label: 'Most produced', measure: 'bytes' } }, 0)
  expect(production.score).toBe(0)
  const after = advanceMinute(production, 5_000)
  expect(after.score).toBeGreaterThan(0)
  expect(after.remaining).toBe(MINUTE_TAPS)
  expect(after.score).toBe(score(after) - score(production))
})
