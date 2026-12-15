import { expect, test } from 'vitest'
import { getMinuteAttempts, MINUTE_ATTEMPT_INTERVAL_MS as HOUR, spendMinuteAttempt } from './attempts'

const now = 1_800_000_000_000
const match = n => `match-v1-${n.toString(16).padStart(32, '0')}`
const newBank = () => {
  let value = null
  return { getItem: () => value, setItem: (_, next) => { value = next } }
}

test('one initial entry, one per complete elapsed hour, and no consume on viewing', () => {
  const bank = newBank()
  expect(getMinuteAttempts(bank, now)).toEqual({ balance: 1, nextAt: now + HOUR })
  expect(getMinuteAttempts(bank, now + HOUR - 1)?.balance).toBe(1)
  expect(getMinuteAttempts(bank, now + HOUR)?.balance).toBe(2)
  expect(spendMinuteAttempt(bank, match(1), now + HOUR + 1)).toBe(true)
  expect(getMinuteAttempts(bank, now + HOUR + 1)?.balance).toBe(1)
  expect(getMinuteAttempts(bank, now + 2 * HOUR)?.balance).toBe(2)
})

test('cap discards elapsed excess including the fractional hour spent while full', () => {
  const bank = newBank()
  getMinuteAttempts(bank, now)
  const late = now + 25 * HOUR + 1
  expect(getMinuteAttempts(bank, late)).toEqual({ balance: 10, nextAt: null })
  expect(spendMinuteAttempt(bank, match(1), late)).toBe(true)
  expect(getMinuteAttempts(bank, late + HOUR - 1)?.balance).toBe(9)
  expect(getMinuteAttempts(bank, late + HOUR)?.balance).toBe(10)
})

test('a match spends once independently of its scores, and an empty bank refuses new matches', () => {
  const bank = newBank()
  expect(spendMinuteAttempt(bank, match(1), now)).toBe(true)
  expect(spendMinuteAttempt(bank, match(1), now)).toBe(true)
  expect(spendMinuteAttempt(bank, match(2), now)).toBe(false)
  expect(getMinuteAttempts(bank, now - HOUR)?.balance).toBe(0)
  expect(spendMinuteAttempt(bank, match(2), now + HOUR)).toBe(true)
  expect(getMinuteAttempts(bank, now + HOUR)?.balance).toBe(0)
})

test('missing write permissions and corrupted storage fail closed', () => {
  const broken = { getItem: () => '{invalid' }
  expect(getMinuteAttempts(broken, now)).toBeNull()
  expect(spendMinuteAttempt(broken, match(1), now)).toBe(false)
  const unwritable = { getItem: () => null, setItem: () => { throw new Error('storage') } }
  expect(getMinuteAttempts(unwritable, now)).toBeNull()
  expect(spendMinuteAttempt(unwritable, match(1), now)).toBe(false)
})
