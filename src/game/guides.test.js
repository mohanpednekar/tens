import fc from 'fast-check'
import { version } from '../../package.json'
import { MANUAL_SECTION_REVEALS } from './manualReveals.js'
import { INTRO_DISK_UNLOCK_CAPACITY } from './layers.js'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { createInitialGameState, isAchievementConditionMet, purgeGame, eraGame, scaleUpGame, overclockGame, resetByteFoundry } from './engine.js'
import {
  GUIDE_DEFINITIONS, compareVersions, getNextGuide, getPendingGuides, isGuideSeen,
  markGuideSeen, resetGuides, setSkipAllGuides, mergeGuides, createInitialGuides,
} from './guides.js'
import { markDeviceGuideSeen, readDeviceSeenGuides, resetDeviceGuides } from './guideDeviceStorage.js'
import { loadGameState, saveGameState } from './storage.js'

beforeEach(() => localStorage.clear())

const afterCompile = () => {
  const state = createInitialGameState()
  return { ...state, intro: { ...state.intro, byteCreated: true } }
}

test('the registry covers the Manual and uses valid release versions', () => {
  expect(new Set(GUIDE_DEFINITIONS.map(def => def.manualSection))).toEqual(new Set(Object.keys(MANUAL_SECTION_REVEALS)))
  expect(new Set(GUIDE_DEFINITIONS.map(def => def.id)).size).toBe(GUIDE_DEFINITIONS.length)
  for (const def of GUIDE_DEFINITIONS) {
    expect(def.steps.length).toBeGreaterThanOrEqual(1)
    expect(def.steps.length).toBeLessThanOrEqual(4)
    for (const field of [def.introducedIn, def.updatedIn, ...Object.keys(def.whatsNew ?? {})]) {
      expect(field).toMatch(/^(?:next|(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*))$/)
      if (field !== 'next') expect(compareVersions(field, version)).toBeLessThanOrEqual(0)
    }
    expect(compareVersions(def.introducedIn, def.updatedIn)).toBeLessThanOrEqual(0)
  }
})

describe('compareVersions', () => {
  test.each([
    ['1.2.3', '1.2.3', 0], ['1.2.3', '1.10.0', -1], ['2.0.0', '1.99.99', 1], ['1.2', '1.2.0', 0],
    ['next', '99.0.0', 1], ['0.1.0', 'next', -1], ['next', 'next', 0],
  ])('%s vs %s → %i', (a, b, expected) => expect(compareVersions(a, b)).toBe(expected))
})

describe('guide selectors and mutations', () => {
  test('the first guide waits for Compile and is pending on the Foundry only', () => {
    expect(getPendingGuides(createInitialGameState())).toEqual([])
    const state = afterCompile()
    expect(state.guides).toEqual(createInitialGuides())
    expect(getPendingGuides(state).map(g => g.id)).toEqual(['byteFoundry'])
    expect(getNextGuide(state, 'foundry')?.id).toBe('byteFoundry')
    expect(getNextGuide(state, 'perks')).toBeNull()
    expect(getNextGuide(state)?.id).toBe('byteFoundry')
  })

  test('markGuideSeen clears it and is a no-op (same ref) the second time or for unknown ids', () => {
    const state = afterCompile()
    const seen = markGuideSeen('byteFoundry')(state)
    expect(isGuideSeen(seen, 'byteFoundry')).toBe(true)
    expect(getPendingGuides(seen)).toEqual([])
    expect(markGuideSeen('byteFoundry')(seen)).toBe(seen)
    expect(markGuideSeen('nope')(state)).toBe(state)
  })

  test('a guide seen at an older updatedIn is pending again', () => {
    const state = { ...afterCompile(), guides: { ...createInitialGuides(), seen: { byteFoundry: '0.9.0' } } }
    expect(isGuideSeen(state, 'byteFoundry')).toBe(false)
    expect(getPendingGuides(state)).toHaveLength(1)
  })

  test('skipAll silences getNextGuide only; toggling to the same value is a no-op', () => {
    const state = setSkipAllGuides(true)(afterCompile())
    expect(getNextGuide(state, 'foundry')).toBeNull()
    expect(getPendingGuides(state)).toHaveLength(1)
    expect(setSkipAllGuides(true)(state)).toBe(state)
  })

  test('resetGuides forgets seen marks and skip-all; no-op when already clean', () => {
    const state = createInitialGameState()
    expect(resetGuides()(state)).toBe(state)
    const dirty = setSkipAllGuides(true)(markGuideSeen('byteFoundry')(state))
    expect(resetGuides()(dirty).guides).toEqual(createInitialGuides())
  })

  test('property: recording any reached guide at its current version removes it from the queue', () => {
    const initial = afterCompile()
    const state = { ...initial, intro: { ...initial.intro, mainGameUnlocked: true, capacity: INTRO_DISK_UNLOCK_CAPACITY } }
    const context = { capabilities: { cloudSave: true, store: true, rewardedAds: true } }
    fc.assert(fc.property(fc.constantFrom(...getPendingGuides(state, context)), def => {
      const updated = def.deviceScoped ? state : markGuideSeen(def.id)(state)
      localStorage.clear()
      const deviceSeen = def.deviceScoped ? markDeviceGuideSeen(def.id) : {}
      return isGuideSeen(updated, def.id, deviceSeen) &&
        !getPendingGuides(updated, { ...context, deviceSeen }).some(guide => guide.id === def.id)
    }), { numRuns: 200 })
  })
})

describe('guide persistence across resets', () => {
  const init = createInitialGameState()
  const allTiers = n => Object.fromEntries(Object.keys(init.purchaseLevels).map(id => [id, n]))
  test.each([
    ['purge', { resources: { ...init.resources, base: 1e120 }, purge: { ...init.purge, points: 1e9 } }, purgeGame],
    ['reboot', { purge: { ...init.purge, points: 1e101 }, intro: { ...init.intro, mainGameUnlocked: true } }, eraGame],
    ['reformat', { intro: { ...init.intro, byteCreated: true, mainGameUnlocked: true, capacity: INTRO_DISK_UNLOCK_CAPACITY } }, resetByteFoundry],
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
    expect(markDeviceGuideSeen('byteFoundry')).toEqual({})
    expect(markDeviceGuideSeen('nope')).toEqual({})
    expect(readDeviceSeenGuides()).toEqual({})
  })

  test('device marks survive switching saves and can be reset', () => {
    const context = { capabilities: { cloudSave: true } }
    const first = createInitialGameState()
    const second = createInitialGameState()
    expect(getNextGuide(first, 'settings', context)?.id).toBe('cloudSave')
    markDeviceGuideSeen('cloudSave')
    expect(getNextGuide(second, 'settings', { ...context, deviceSeen: readDeviceSeenGuides() })).toBeNull()
    expect(second.guides.seen).toEqual({})
    resetDeviceGuides()
    expect(getNextGuide(second, 'settings', { ...context, deviceSeen: readDeviceSeenGuides() })?.id).toBe('cloudSave')
  })

  test('an older client replay cannot overwrite a newer device mark', () => {
    localStorage.setItem('tens_guides_device_seen', JSON.stringify({ cloudSave: '99.0.0' }))
    expect(markDeviceGuideSeen('cloudSave')).toEqual({ cloudSave: '99.0.0' })
    expect(readDeviceSeenGuides()).toEqual({ cloudSave: '99.0.0' })
  })

  test('failed device writes retain every mark for this session', () => {
    const stale = { cloudSave: '0.1.0', store: '0.1.0' }
    localStorage.setItem('tens_guides_device_seen', JSON.stringify(stale))
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage full', 'QuotaExceededError')
    })
    try {
      const first = markDeviceGuideSeen('cloudSave')
      const second = markDeviceGuideSeen('store', first)
      expect(second).toEqual({ cloudSave: '0.29.0', store: '0.46.0' })
      expect(readDeviceSeenGuides()).toEqual(stale)
    } finally {
      setItem.mockRestore()
    }
  })

  test('survives corrupt storage', () => {
    localStorage.setItem('tens_guides_device_seen', '[1]')
    expect(readDeviceSeenGuides()).toEqual({})
    localStorage.setItem('tens_guides_device_seen', '{oops')
    expect(readDeviceSeenGuides()).toEqual({})
  })
})

test('Factory challenges can be replayed from the Manual before the first Purge', () => {
  const state = createInitialGameState()
  state.intro = { ...state.intro, mainGameUnlocked: true, autoMergeCoresIntoNode: true }
  const guide = GUIDE_DEFINITIONS.find(guide => guide.id === 'factoryChallenges')
  expect(state.purge.count).toBe(0)
  expect(isAchievementConditionMet(state, MANUAL_SECTION_REVEALS[guide.manualSection])).toBe(true)
  expect(getNextGuide(state, 'challenges')?.id).toBe(guide.id)
})

test('Accelerate guide waits for the first completed Kilobyte level', () => {
  const state = createInitialGameState()
  state.purchased.tier01 = 1
  expect(getPendingGuides(state).some(guide => guide.id === 'accelerate')).toBe(false)
  state.purchaseLevels.tier01 = 2
  expect(getPendingGuides(state).some(guide => guide.id === 'accelerate')).toBe(true)
})

describe('save state', () => {
  test.each([
    ['0.47.1', '0.47.1', undefined],
    ['0.9.0', '0.47.1', '0.47.0'],
    ['0.9.0', 'next', '0.47.0'],
  ])('legacy backfill leaves guides introduced in %s and updated in %s pending', (introducedIn, updatedIn, seenMark) => {
    const foundry = GUIDE_DEFINITIONS.find(guide => guide.id === 'byteFoundry')
    const original = { introducedIn: foundry.introducedIn, updatedIn: foundry.updatedIn }
    Object.assign(foundry, { introducedIn, updatedIn })
    try {
      const state = mergeGuides(afterCompile(), { seen: {} })
      expect(state.guides.seen.byteFoundry).toBe(seenMark)
      expect(getNextGuide(state, 'foundry')?.id).toBe(foundry.id)
    } finally {
      Object.assign(foundry, original)
    }
  })

  test.each([undefined, { seen: {}, skipAll: false }, { seen: { byteFoundry: 'next' } }])(
    'back-fills reached mechanics in a pre-catalog save (%j)', guides => {
      saveGameState({ ...afterCompile(), guides })
      const loaded = loadGameState()
      expect(isGuideSeen(loaded, 'byteFoundry')).toBe(true)
      expect(getPendingGuides(loaded)).toEqual([])
    },
  )

  test('a save with guides keeps them; malformed fields are normalised', () => {
    saveGameState({ ...createInitialGameState(), guides: { seen: {}, skipAll: true } })
    expect(loadGameState().guides).toEqual({ ...createInitialGuides(), skipAll: true })
    expect(mergeGuides({}, { seen: [1], skipAll: 'x' }).guides).toEqual({ ...createInitialGuides(), skipAll: true })
  })
})
