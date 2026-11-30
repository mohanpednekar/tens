import fc from 'fast-check'
import { beforeEach, describe, expect, test } from 'vitest'
import { createInitialGameState, purgeGame, eraGame, scaleUpGame, overclockGame } from './engine.js'
import {
  GUIDE_DEFINITIONS, compareVersions, getNextGuide, getPendingGuides, isGuideSeen, markDeviceGuideSeen,
  markGuideSeen, readDeviceSeenGuides, resetGuides, setSkipAllGuides, mergeGuides,
} from './guides.js'
import { loadGameState, saveGameState } from './storage.js'

beforeEach(() => localStorage.clear())

describe('compareVersions', () => {
  test.each([
    ['1.2.3', '1.2.3', 0], ['1.2.3', '1.10.0', -1], ['2.0.0', '1.99.99', 1], ['1.2', '1.2.0', 0],
    ['next', '99.0.0', 1], ['0.1.0', 'next', -1], ['next', 'next', 0],
  ])('%s vs %s → %i', (a, b, expected) => expect(compareVersions(a, b)).toBe(expected))
})

describe('guide selectors and mutations', () => {
  test('fresh state has the seed guide pending, on its page only', () => {
    const state = createInitialGameState()
    expect(state.guides).toEqual({ seen: {}, skipAll: false })
    expect(getPendingGuides(state).map(g => g.id)).toEqual(['byteFoundry'])
    expect(getNextGuide(state, 'foundry')?.id).toBe('byteFoundry')
    expect(getNextGuide(state, 'perks')).toBeNull()
    expect(getNextGuide(state)?.id).toBe('byteFoundry')
  })

  test('markGuideSeen clears it and is a no-op (same ref) the second time or for unknown ids', () => {
    const state = createInitialGameState()
    const seen = markGuideSeen('byteFoundry')(state)
    expect(isGuideSeen(seen, 'byteFoundry')).toBe(true)
    expect(getPendingGuides(seen)).toEqual([])
    expect(markGuideSeen('byteFoundry')(seen)).toBe(seen)
    expect(markGuideSeen('nope')(state)).toBe(state)
  })

  test('a guide seen at an older updatedIn is pending again', () => {
    const state = { ...createInitialGameState(), guides: { seen: { byteFoundry: '0.1.0' }, skipAll: false } }
    expect(isGuideSeen(state, 'byteFoundry')).toBe(false)
    expect(getPendingGuides(state)).toHaveLength(1)
  })

  test('skipAll silences getNextGuide only; toggling to the same value is a no-op', () => {
    const state = setSkipAllGuides(true)(createInitialGameState())
    expect(getNextGuide(state, 'foundry')).toBeNull()
    expect(getPendingGuides(state)).toHaveLength(1)
    expect(setSkipAllGuides(true)(state)).toBe(state)
  })

  test('resetGuides forgets seen marks and skip-all; no-op when already clean', () => {
    const state = createInitialGameState()
    expect(resetGuides()(state)).toBe(state)
    const dirty = setSkipAllGuides(true)(markGuideSeen('byteFoundry')(state))
    expect(resetGuides()(dirty).guides).toEqual({ seen: {}, skipAll: false })
  })

  test('property: a guide seen at its current updatedIn is never pending', () => {
    fc.assert(fc.property(fc.constantFrom(...GUIDE_DEFINITIONS.map(g => g.id)), id => {
      const state = markGuideSeen(id)(createInitialGameState())
      return !getPendingGuides(state).some(g => g.id === id)
    }), { numRuns: 200 })
  })
})

describe('guide persistence across resets', () => {
  const init = createInitialGameState()
  const allTiers = n => Object.fromEntries(Object.keys(init.purchaseLevels).map(id => [id, n]))
  test.each([
    ['purge', { resources: { ...init.resources, base: 1e120 }, purge: { ...init.purge, points: 1e9 } }, purgeGame],
    ['reboot', { purge: { ...init.purge, points: 1e101 }, intro: { ...init.intro, mainGameUnlocked: true } }, eraGame],
    ['scale up', { purchaseLevels: allTiers(20) }, scaleUpGame],
    ['overclock', { purchaseLevels: allTiers(20) }, overclockGame],
  ])('guides survive %s', (_name, patch, reset) => {
    const state = setSkipAllGuides(true)(markGuideSeen('byteFoundry')({ ...init, ...patch }))
    const after = reset(state)
    expect(after).not.toBe(state)
    expect(after.guides).toEqual(state.guides)
  })
})

describe('device-scoped guides', () => {
  test('ignores non-device guides and unknown ids', () => {
    expect(markDeviceGuideSeen('byteFoundry')).toBe(false)
    expect(markDeviceGuideSeen('nope')).toBe(false)
    expect(readDeviceSeenGuides()).toEqual({})
  })

  test('survives corrupt storage', () => {
    localStorage.setItem('tens_guides_device_seen', '[1]')
    expect(readDeviceSeenGuides()).toEqual({})
    localStorage.setItem('tens_guides_device_seen', '{oops')
    expect(readDeviceSeenGuides()).toEqual({})
  })
})

describe('save state', () => {
  test('a save without guides is back-filled with every already-triggered guide seen', () => {
    const { guides: _g, ...legacy } = createInitialGameState()
    saveGameState(legacy)
    const loaded = loadGameState()
    expect(isGuideSeen(loaded, 'byteFoundry')).toBe(true)
    expect(getPendingGuides(loaded)).toEqual([])
  })

  test('a save with guides keeps them; malformed fields are normalised', () => {
    saveGameState({ ...createInitialGameState(), guides: { seen: {}, skipAll: true } })
    expect(loadGameState().guides).toEqual({ seen: {}, skipAll: true })
    expect(mergeGuides({}, { seen: [1], skipAll: 'x' }).guides).toEqual({ seen: {}, skipAll: true })
  })
})
