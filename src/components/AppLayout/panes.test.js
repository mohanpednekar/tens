import { clampDivider, getCompanionPage, isIPadDevice, isIPadSinglePage, loadLayoutPreference, saveLayoutPreference } from 'components/AppLayout/panes'

const getPair = (primary, available, options = {}) => getCompanionPage(primary, {
  available: new Set(available), gated: false, challengeActive: false, pins: {}, ...options,
})

describe('Split companions', () => {
  test.each([
    ['foundry', ['foundry'], null],
    ['foundry', ['foundry', 'game'], 'game'],
    ['foundry', ['foundry', 'game', 'boosters'], 'boosters'],
    ['game', ['foundry', 'game'], 'foundry'],
    ['game', ['game', 'boosters'], 'boosters'],
    ['game', ['game', 'boosters', 'compute', 'challenges'], 'compute'],
    ['boosters', ['foundry', 'boosters'], 'foundry'],
    ['perks', ['game', 'perks'], 'game'],
    ['perks', ['game', 'compute', 'perks'], 'compute'],
    ['compute', ['compute', 'perks'], 'perks'],
    ['challenges', ['challenges', 'game'], 'game'],
    ['milestones', ['milestones'], null],
    ['milestones', ['milestones', 'achievements'], 'achievements'],
    ['achievements', ['milestones', 'achievements'], 'milestones'],
    ['info', ['info', 'foundry'], null],
    ['settings', ['settings', 'game'], null],
    ['dev', ['dev', 'game'], null],
  ])('%s with %j → %s', (primary, available, companion) => {
    expect(getPair(primary, available)).toBe(companion)
  })

  test('an active Factory challenge takes priority unless the player pins a page or closes the side', () => {
    const available = ['game', 'compute', 'boosters', 'challenges']
    const active = { challengeActive: true }
    expect(getPair('game', available, active)).toBe('challenges')
    expect(getPair('game', available, { ...active, pins: { game: 'boosters' } })).toBe('boosters')
    expect(getPair('game', available, { ...active, pins: { game: null } })).toBeNull()
  })

  test('a device without pane controls ignores a saved Close but respects a valid manual pairing', () => {
    const available = ['game', 'compute', 'boosters']
    expect(getPair('game', available, { honorClosedSide: false, pins: { game: null } })).toBe('compute')
    expect(getPair('game', available, { honorClosedSide: false, pins: { game: 'boosters' } })).toBe('boosters')
    expect(getPair('game', available, { pins: { game: null } })).toBeNull()
  })

  test('invalid pins fall back to the nearest revealed page, and the gate never pairs with Factory', () => {
    const options = { gated: true, pins: { foundry: 'game' } }
    expect(getPair('foundry', ['game', 'foundry', 'boosters'], options)).toBe('boosters')
    expect(getPair('foundry', ['game', 'foundry'], options)).toBeNull()
    expect(getPair('milestones', ['milestones', 'achievements'], options)).toBeNull()
  })

  test('the divider never reduces a pane below 360 px', () => {
    expect(clampDivider(100, 80, 1024)).toBe(444)
    expect(clampDivider(1000, 80, 1024)).toBe(660)
    expect(clampDivider(392, 56, 784)).toBe(420)
  })

  test('layout choices survive reload and invalid persisted fields fall back safely', () => {
    const original = loadLayoutPreference()
    try {
      saveLayoutPreference({ mode: 'split', ratio: 0.6, pins: { game: 'foundry', foundry: null } })
      expect(loadLayoutPreference()).toEqual({ mode: 'split', ratio: 0.6, pins: { game: 'foundry', foundry: null } })
      saveLayoutPreference({ mode: 'other', ratio: 2, pins: { game: 'game', foundry: 'settings' } })
      expect(loadLayoutPreference()).toEqual({ mode: 'auto', ratio: 0.5, pins: {} })
    } finally {
      saveLayoutPreference(original)
    }
  })
})

describe('iPad pane controls detection', () => {
  test.each([
    ['native-style iPad', { userAgent: 'Mozilla/5.0 (iPad; CPU OS 27_0 like Mac OS X)' }, true],
    ['desktop-mode iPad', { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 5 }, true],
    ['desktop Mac', { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 0 }, false],
    ['iPhone', { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 27_0 like Mac OS X)', platform: 'iPhone', maxTouchPoints: 5 }, false],
    ['touch Windows', { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', platform: 'Win32', maxTouchPoints: 10 }, false],
  ])('%s is treated appropriately', (_name, agent, expected) => {
    expect(isIPadDevice(agent)).toBe(expected)
  })
})

describe('iPad single screens', () => {
  test.each([
    ['game', true], ['foundry', true], ['settings', true], ['info', true], ['arena', true], ['compute', true], ['achievements', true], ['perks', true], ['dev', true], ['boosters', false],
  ])('%s on iPad is single: %s', (page, expected) => {
    expect(isIPadSinglePage(page, true)).toBe(expected)
  })

  test('nothing is single off iPad', () => {
    expect(isIPadSinglePage('settings', false)).toBe(false)
  })
})
