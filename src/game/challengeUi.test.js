import fc from 'fast-check'
import { createInitialGameState } from './engine.js'
import { CHALLENGE_BY_ID, CHALLENGE_DEFINITIONS, CLOCK_DRIFT_INTERVAL_SECONDS, DUTY_CYCLE_WINDOW_SECONDS, HARD_REFRESH_INTERVAL_SECONDS, PURGE_THRESHOLD } from './layers'
import {
  formatChallengeGoal,
  formatChallengeTime,
  getChallengeReadouts,
  getChallengeTitle,
  getChallengeBeneficiary,
  getChallengeUnlockCondition,
} from './challengeUi.js'

const defFor = effect => CHALLENGE_DEFINITIONS.find(def => def.effect === effect)

const activeState = (def, { activeSeconds = 0, run = {}, ...challengeExtras } = {}) => {
  const initial = createInitialGameState()
  return { ...initial, challenges: { ...initial.challenges, active: def.id, activeSeconds, run, ...challengeExtras } }
}

describe('formatChallengeTime', () => {
  test.each([
    [0, '0s'],
    [59, '59s'],
    [60, '1m 0s'],
    [61, '1m 1s'],
    [3599, '59m 59s'],
    [3600, '1h 0m'],
    [3661, '1h 1m'],
    [86399, '23h 59m'],
    [86400, '1d 0h'],
    [90000, '1d 1h'],
    [59.9, '59s'],
    [-5, '0s'],
    [NaN, '0s'],
    [Infinity, '0s'],
    [undefined, '0s'],
  ])('%s → %s', (input, expected) => {
    expect(formatChallengeTime(input)).toBe(expected)
  })
})

describe('formatChallengeTime (property-based)', () => {
  test('always returns a non-empty string and never throws, for any number', () => {
    fc.assert(
      fc.property(fc.oneof(fc.double({ noNaN: false }), fc.integer({ min: -1e9, max: 1e9 })), value => {
        const out = formatChallengeTime(value)
        return typeof out === 'string' && out.length > 0
      }),
      { numRuns: 200 },
    )
  })

  test('whole-second inputs end in a recognised unit', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 1e8 }), seconds => /^\d+(s|m \d+s|h \d+m|d \d+h)$/.test(formatChallengeTime(seconds))),
      { numRuns: 200 },
    )
  })
})

describe('formatChallengeGoal', () => {
  test('the Googol goal reads as 1 Googol Bytes', () => {
    expect(formatChallengeGoal(PURGE_THRESHOLD)).toBe('1 Googol Bytes')
  })

  test('a raised goal reads as a power of ten in Bytes', () => {
    const raised = CHALLENGE_DEFINITIONS.find(def => def.goal !== PURGE_THRESHOLD)
    expect(raised).toBeDefined()
    expect(formatChallengeGoal(raised.goal)).toMatch(/^10\^\d+ Bytes$/)
  })

  test('a goal of 8e120 bits (10^120 Bytes) maps by dividing out the 8 bits per Byte', () => {
    expect(formatChallengeGoal(8e120)).toBe('10^120 Bytes')
  })
})

describe('title and unlock condition', () => {
  test('distinguishes the three kinds of beneficiary', () => {
    expect(getChallengeBeneficiary(CHALLENGE_BY_ID.F2)).toBe('Megabytes autobuyer')
    expect(getChallengeBeneficiary(CHALLENGE_BY_ID.F12)).toBe('Megabytes tickspeed')
    expect(getChallengeBeneficiary(CHALLENGE_BY_ID.F21)).toBe('Accelerate')
  })

  test('getChallengeTitle uses the codename, not the beneficiary', () => {
    const def = CHALLENGE_DEFINITIONS[0]
    expect(getChallengeTitle(def)).toBe(`${def.id} · ${def.codename}`)
  })

  test('getChallengeUnlockCondition names a positive Purge count', () => {
    CHALLENGE_DEFINITIONS.forEach(def => {
      expect(getChallengeUnlockCondition(def)).toMatch(/^Unlocks at Purge [1-9]\d*$/)
    })
  })
})

describe('getChallengeReadouts', () => {
  test('is empty with no active challenge', () => {
    expect(getChallengeReadouts(createInitialGameState())).toEqual([])
  })

  test('is empty for an active challenge with no rule-specific readout', () => {
    expect(getChallengeReadouts(activeState(defFor('clockSpeedDisabled')))).toEqual([])
  })

  test('writeLock: running vs halted', () => {
    const def = defFor('writeLock')
    expect(getChallengeReadouts(activeState(def))).toEqual(['Production running'])
    expect(getChallengeReadouts(activeState(def, { run: { haltSeconds: 90.2 } }))).toEqual(['Production halted: 1m 31s left'])
  })

  test('hardRefresh: countdown to the next refresh and survived count', () => {
    const def = defFor('hardRefresh')
    const readout = (activeSeconds, refreshes = 0) =>
      getChallengeReadouts(activeState(def, { activeSeconds, run: { refreshes } }))[0]
    expect(HARD_REFRESH_INTERVAL_SECONDS).toBe(10)
    expect(def.rule).toContain('10s')
    expect(readout(0)).toBe('Next refresh in 10s · 0 survived')
    expect(readout(4)).toBe('Next refresh in 6s · 0 survived')
    expect(readout(9.5)).toBe('Next refresh in 1s · 0 survived')
    expect(readout(10, 1)).toBe('Next refresh in 10s · 1 survived')
  })

  test('clockDrift: countdown to the next tickspeed loss', () => {
    const [line] = getChallengeReadouts(activeState(defFor('clockDrift')))
    expect(line).toBe(`Next tickspeed loss in ${formatChallengeTime(CLOCK_DRIFT_INTERVAL_SECONDS)}`)
  })

  test('dutyCycle: bonus is ON in the first window and OFF in the second', () => {
    const def = defFor('dutyCycle')
    expect(getChallengeReadouts(activeState(def, { activeSeconds: 0 }))[0]).toBe(
      `Tickspeed bonus ON for ${formatChallengeTime(DUTY_CYCLE_WINDOW_SECONDS)}`,
    )
    expect(getChallengeReadouts(activeState(def, { activeSeconds: DUTY_CYCLE_WINDOW_SECONDS }))[0]).toMatch(/^Tickspeed bonus OFF for /)
    expect(getChallengeReadouts(activeState(def, { activeSeconds: DUTY_CYCLE_WINDOW_SECONDS * 2 }))[0]).toMatch(/^Tickspeed bonus ON for /)
  })

  test('bitRot: shows corruption vs balance and cycles lost', () => {
    const [line] = getChallengeReadouts(activeState(defFor('bitRot'), { bitRotLosses: 2 }))
    expect(line).toMatch(/^Corruption .+ vs .+ · 2 cycles lost$/)
  })
})
