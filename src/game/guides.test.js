import fc from 'fast-check'
import { version } from '../../package.json'
import { MANUAL_SECTION_REVEALS } from './manualReveals.js'
import { INTRO_DISK_UNLOCK_CAPACITY, PURGE_THRESHOLD } from './layers.js'
import { beforeEach, describe, expect, test } from 'vitest'
import { createInitialGameState, isAchievementConditionMet, purgeGame, eraGame, scaleUpGame, overclockGame, resetByteFoundry } from './engine.js'
import {
  getGuidePresentation, GUIDE_BY_ID, GUIDE_DEFINITIONS, compareVersions, getNextGuide, getPendingGuides, isGuideSeen,
  markGuideSeen, mergeGuides, createInitialGuides, OPENING_GUIDE_ID, OPENING_PRELUDE_ID,
} from './guides.js'
import { readLegacyDeviceSeenGuides } from './guideDeviceStorage.js'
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
    expect(def.steps.length).toBeLessThanOrEqual(def.firstRunOnly ? 5 : 4)
    for (const field of [def.introducedIn, def.updatedIn, ...Object.keys(def.whatsNew ?? {})]) {
      expect(field).toMatch(/^(?:next|(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*))$/)
      if (field !== 'next') expect(compareVersions(field, version)).toBeLessThanOrEqual(0)
    }
    expect(compareVersions(def.introducedIn, def.updatedIn)).toBeLessThanOrEqual(0)
  }
})

test('preserves old story progress for previews without auto-playing it', () => {
  const state = mergeGuides(createInitialGameState(), { catalog: 2, openingScene: 1, openingVersion: 2 })
  saveGameState(state)
  const loaded = loadGameState()
  expect(loaded.guides.openingScene).toBe(1)
  expect(getNextGuide(loaded, 'foundry')).toBeNull()
  expect(getGuidePresentation(loaded, GUIDE_BY_ID[OPENING_GUIDE_ID]).steps.map(scene => scene.title))
    .toEqual(['An answer', 'The workbench'])
  expect(markGuideSeen(OPENING_GUIDE_ID)(loaded).guides.openingScene).toBeUndefined()
})

test('the single-screen prelude acknowledgment survives a save/load', () => {
  const state = markGuideSeen(OPENING_PRELUDE_ID)(createInitialGameState())
  saveGameState(state)
  expect(isGuideSeen(loadGameState(), OPENING_PRELUDE_ID)).toBe(true)
  expect(GUIDE_BY_ID[OPENING_PRELUDE_ID].steps).toHaveLength(1)
  expect(getNextGuide(state, 'foundry')).toBeNull()
})

test('major system changes are full-screen but minor guides remain sheets', () => {
  const full = GUIDE_DEFINITIONS.filter(def => def.presentation === 'full').map(def => def.id)
  expect(full).toEqual([OPENING_GUIDE_ID, OPENING_PRELUDE_ID, 'byteFoundry', 'factory', 'power', 'purge', 'reboot'])
  const returning = { ...afterCompile(), guides: { ...createInitialGuides(), seen: { byteFoundry: '0.47.0' } } }
  expect(getNextGuide(returning, 'foundry')).toBeNull()
})

describe('compareVersions', () => {
  test.each([
    ['1.2.3', '1.2.3', 0], ['1.2.3', '1.10.0', -1], ['2.0.0', '1.99.99', 1], ['1.2', '1.2.0', 0],
    ['next', '99.0.0', 1], ['0.1.0', 'next', -1], ['next', 'next', 0],
  ])('%s vs %s → %i', (a, b, expected) => expect(compareVersions(a, b)).toBe(expected))
})

describe('guide selectors and mutations', () => {
  test('the retired Compile dialog is available only as a preview', () => {
    expect(getPendingGuides(createInitialGameState())).toEqual([])
    expect(getPendingGuides(afterCompile())).toEqual([])
    expect(getGuidePresentation(afterCompile(), GUIDE_BY_ID.byteFoundry).steps[0].title).toBe('Byte Foundry')
  })

  test('Jump Start is introduced once, after purchase, outside isolated runs', () => {
    const initial = createInitialGameState()
    const hasGuide = state => getPendingGuides(state).some(guide => guide.id === 'autobuyerJumpStart')
    const eligible = { ...initial, purge: { ...initial.purge, count: 1, points: 20 } }
    const owned = { ...eligible, autobuyerJumpStartUnlocked: true }
    expect(hasGuide(initial)).toBe(false)
    expect(hasGuide(eligible)).toBe(false)
    expect(hasGuide({ ...owned, runLevers: {} })).toBe(false)
    expect(hasGuide(owned)).toBe(true)
    expect(hasGuide(markGuideSeen('autobuyerJumpStart')(owned))).toBe(false)
  })

  test('Purge Dividend guides eligible players once, without re-opening after their next Purge', () => {
    const initial = createInitialGameState()
    const before = { ...initial, resources: { ...initial.resources, base: PURGE_THRESHOLD },
      purge: { ...initial.purge, count: 15, points: 1e4 } }
    const hasDividendGuide = save => getPendingGuides(save).some(guide => guide.id === 'purgeDividend')
    expect(hasDividendGuide(initial)).toBe(false)
    expect(hasDividendGuide(before)).toBe(false)
    expect(hasDividendGuide({ ...before, purge: { ...before.purge, count: 1,
      dividend: { ...before.purge.dividend, level: 1 } } })).toBe(true)
    const state = purgeGame(before)
    expect(state.purge.dividend.level).toBe(1)
    expect(hasDividendGuide(state)).toBe(true)
    const seen = markGuideSeen('purgeDividend')(state)
    expect(hasDividendGuide(purgeGame({ ...seen, resources: before.resources }))).toBe(false)
  })

  test('markGuideSeen clears it and is a no-op (same ref) the second time or for unknown ids', () => {
    const state = afterCompile()
    const seen = markGuideSeen('byteFoundry')(state)
    expect(isGuideSeen(seen, 'byteFoundry')).toBe(true)
    expect(getPendingGuides(seen)).toEqual([])
    expect(markGuideSeen('byteFoundry')(seen)).toBe(seen)
    expect(markGuideSeen('nope')(state)).toBe(state)
  })

  test('an acknowledgment stays seen even after the guide copy changes', () => {
    const state = { ...afterCompile(), guides: { ...createInitialGuides(), seen: { byteFoundry: '0.9.0' } } }
    expect(isGuideSeen(state, 'byteFoundry')).toBe(true)
    expect(getNextGuide(state, 'foundry')).toBeNull()
  })

  test('legacy skip-all no longer suppresses a pending guide', () => {
    const state = mergeGuides(afterCompile(), { catalog: 1, seen: {}, skipAll: true })
    expect(state.guides).toEqual(createInitialGuides())
    const unlocked = { ...state, intro: { ...state.intro, mainGameUnlocked: true, capacity: INTRO_DISK_UNLOCK_CAPACITY } }
    expect(getNextGuide(unlocked, 'game')?.id).toBe('factory')
  })

  test('property: recording any reached guide at its current version removes it from the queue', () => {
    const initial = afterCompile()
    const state = { ...initial, intro: { ...initial.intro, mainGameUnlocked: true, capacity: INTRO_DISK_UNLOCK_CAPACITY } }
    const context = { capabilities: { cloudSave: true, store: true, rewardedAds: true } }
    fc.assert(fc.property(fc.constantFrom(...getPendingGuides(state, context)), def => {
      const updated = markGuideSeen(def.id)(state)
      return isGuideSeen(updated, def.id) &&
        !getPendingGuides(updated, context).some(guide => guide.id === def.id)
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
    const state = markGuideSeen('byteFoundry')({ ...init, ...patch })
    const after = reset(state)
    expect(after).not.toBe(state)
    expect(after.guides).toMatchObject(state.guides)
  })
})

describe('guides for platform features use save-local acknowledgments', () => {
  const context = { capabilities: { cloudSave: true } }

  test('a guide acknowledged on one save is still pending on a new save', () => {
    const first = markGuideSeen('cloudSave')(createInitialGameState())
    const second = createInitialGameState()
    expect(getNextGuide(first, 'settings', context)).toBeNull()
    expect(getNextGuide(second, 'settings', context)?.id).toBe('cloudSave')
  })

  test('legacy device marks migrate into existing saves only, keeping any save-local marks', () => {
    localStorage.setItem('tens_guides_device_seen', JSON.stringify({ cloudSave: '0.29.0', store: '0.46.0' }))
    const state = createInitialGameState()
    const older = mergeGuides(state, { catalog: 1, seen: { store: '0.50.0' } }, readLegacyDeviceSeenGuides())
    expect(older.guides.seen).toEqual({ cloudSave: '0.29.0', store: '0.50.0' })
    expect(getNextGuide(older, 'settings', context)).toBeNull()
    const fresh = mergeGuides(state, createInitialGuides(), readLegacyDeviceSeenGuides())
    expect(getNextGuide(fresh, 'settings', context)?.id).toBe('cloudSave')
  })

  test('save/load retains platform acknowledgments', () => {
    saveGameState(markGuideSeen('cloudSave')(createInitialGameState()))
    expect(getNextGuide(loadGameState(), 'settings', context)).toBeNull()
  })

  test('ignores corrupt legacy device storage', () => {
    localStorage.setItem('tens_guides_device_seen', '[1]')
    expect(readLegacyDeviceSeenGuides()).toEqual({})
    localStorage.setItem('tens_guides_device_seen', '{oops')
    expect(readLegacyDeviceSeenGuides()).toEqual({})
  })
})

test('Factory challenges can first appear before the first Purge', () => {
  const state = createInitialGameState()
  state.intro = { ...state.intro, mainGameUnlocked: true, autoMergeCoresIntoNode: true }
  const guide = GUIDE_DEFINITIONS.find(guide => guide.id === 'factoryChallenges')
  expect(state.purge.count).toBe(0)
  expect(isAchievementConditionMet(state, MANUAL_SECTION_REVEALS[guide.manualSection])).toBe(true)
  expect(getNextGuide(state, 'challenges')?.id).toBe(guide.id)
})

test('Accelerate guide and Manual entry wait for 1,000 Bytes', () => {
  const state = createInitialGameState()
  state.purchaseLevels.tier01 = 2
  state.resources.base = 7999
  expect(getPendingGuides(state).some(guide => guide.id === 'accelerate')).toBe(false)
  expect(isAchievementConditionMet(state, MANUAL_SECTION_REVEALS['accelerate section'])).toBe(false)
  state.resources.base = 8000
  expect(getPendingGuides(state).some(guide => guide.id === 'accelerate')).toBe(true)
  expect(isAchievementConditionMet(state, MANUAL_SECTION_REVEALS['accelerate section'])).toBe(true)
})

describe('save state', () => {
  test.each([
    ['0.47.1', '0.47.1', undefined],
    ['0.9.0', '0.47.1', '0.47.0'],
    ['0.9.0', 'next', '0.47.0'],
  ])('legacy backfill respects the introduction of %s even after an update to %s', (introducedIn, updatedIn, seenMark) => {
    const foundry = GUIDE_DEFINITIONS.find(guide => guide.id === 'byteFoundry')
    const original = { introducedIn: foundry.introducedIn, updatedIn: foundry.updatedIn }
    Object.assign(foundry, { introducedIn, updatedIn })
    try {
      const state = mergeGuides(afterCompile(), { seen: {} })
      expect(state.guides.seen.byteFoundry).toBe(seenMark)
      expect(getNextGuide(state, 'foundry')).toBeNull()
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
    expect(loadGameState().guides).toEqual(createInitialGuides())
    expect(mergeGuides({}, { seen: [1], skipAll: 'x' }).guides).toEqual(createInitialGuides())
  })
})
