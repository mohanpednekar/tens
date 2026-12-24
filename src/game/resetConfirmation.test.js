import { RESET_CONFIRMATION_KEY, takeResetConfirmation } from './resetConfirmation'
import { TIER_DEFINITIONS } from './layers'

const memory = () => {
  const map = new Map()
  return { getItem: key => map.get(key), setItem: (key, value) => map.set(key, value) }
}

test('manual reset types have independent ten-display budgets', () => {
  const storage = memory()
  for (const key of ['purge', 'overclock', 'restage', 'reboot', 'reformat', 'restart', 'compactPool', 'scaleOut']) {
    expect(Array.from({ length: 12 }, () => takeResetConfirmation(key, false, storage)))
      .toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1, 0, null, null])
  }
})

test('Scale Up tracks every tier separately, with twenty confirmations for QB', () => {
  const storage = memory()
  for (const { id, symbol } of TIER_DEFINITIONS) {
    const limit = symbol === 'QB' ? 20 : 10
    const key = `scaleUp:${id}`
    expect(Array.from({ length: limit }, () => takeResetConfirmation(key, false, storage)))
      .toEqual(Array.from({ length: limit }, (_, n) => limit - n - 1))
    expect(takeResetConfirmation(key, false, storage)).toBeNull()
  }
})

test('automation never shows or consumes a reset confirmation', () => {
  const storage = memory()
  expect(takeResetConfirmation('purge', true, storage)).toBeNull()
  expect(takeResetConfirmation('scaleUp:tier10', true, storage)).toBeNull()
  expect(storage.getItem(RESET_CONFIRMATION_KEY)).toBeUndefined()
  expect(takeResetConfirmation('purge', false, storage)).toBe(9)
  expect(takeResetConfirmation('scaleUp:tier10', false, storage)).toBe(19)
})

test('the final warning does not expire when the player cancels', () => {
  const storage = memory()
  storage.setItem(RESET_CONFIRMATION_KEY, JSON.stringify({ purge: 9 }))
  expect(takeResetConfirmation('purge', false, storage, { deferLast: true })).toBe(0)
  expect(takeResetConfirmation('purge', false, storage, { deferLast: true })).toBe(0)
  expect(JSON.parse(storage.getItem(RESET_CONFIRMATION_KEY)).purge).toBe(9)
  expect(takeResetConfirmation('purge', false, storage)).toBe(0)
  expect(takeResetConfirmation('purge', false, storage, { deferLast: true })).toBeNull()
})
