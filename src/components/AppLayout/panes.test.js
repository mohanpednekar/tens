import { getCompanionPage, hasIPadDetailLayout, isIPadDevice, loadNavSide, saveNavSide } from 'components/AppLayout/panes'

const available = new Set(['game', 'foundry', 'boosters', 'compute', 'challenges', 'settings'])

beforeEach(() => localStorage.clear())

test('automatic companions respect the progression gate and never duplicate the active page', () => {
  expect(getCompanionPage('foundry', { available, gated: true })).toBe('boosters')
  expect(getCompanionPage('foundry', { available: new Set(['foundry', 'game']), gated: true })).toBeNull()
  expect(getCompanionPage('game', { available })).toBe('compute')
  expect(getCompanionPage('game', { available, challengeActive: true })).toBe('challenges')
  expect(getCompanionPage('settings', { available })).toBeNull()
})

test('detects both iPad user agents without treating Macs or Android tablets as iPads', () => {
  expect(isIPadDevice({ userAgent: 'iPad' })).toBe(true)
  expect(isIPadDevice({ platform: 'MacIntel', maxTouchPoints: 5 })).toBe(true)
  expect(isIPadDevice({ platform: 'MacIntel', maxTouchPoints: 0 })).toBe(false)
  expect(isIPadDevice({ platform: 'Linux', maxTouchPoints: 5 })).toBe(false)
  expect(hasIPadDetailLayout('foundry', true)).toBe(true)
  expect(hasIPadDetailLayout('foundry', false)).toBe(false)
})

test('iPad rail defaults left and persists only a valid side, regardless of old split pins', () => {
  localStorage.setItem('tens_layout_preference', JSON.stringify({ mode: 'split', ratio: 0.4, pins: { game: 'foundry' } }))
  expect(loadNavSide()).toBe('left')
  saveNavSide('right')
  expect(loadNavSide()).toBe('right')
  saveNavSide('split')
  expect(loadNavSide()).toBe('right')
  saveNavSide('left')
  expect(loadNavSide()).toBe('left')
})
