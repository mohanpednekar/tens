// Guide screens (epic #1228, slice 1): registry, selectors and save state. Pure — no React, no UI.
// A guide is "pending" once its trigger (the achievement condition grammar) is met and the player has not
// seen it at its current `updatedIn` version. UI lives in #1230, content in #1233.
import { isAchievementConditionMet } from './engine.js'

// `introducedIn`/`updatedIn`: semver, or 'next' (unreleased; newer than any release, swapped for the real
// version by the release bump — #1235). `priority`: higher shows first. `deviceScoped` guides are tracked in
// a separate localStorage key (per device, not per save slot).
export const GUIDE_DEFINITIONS = [
  {
    id: 'byteFoundry',
    introducedIn: 'next',
    updatedIn: 'next',
    trigger: { kind: 'always' },
    page: 'foundry',
    manualSection: 'Byte Foundry',
    priority: 100,
    steps: [
      { title: 'Welcome to the Byte Foundry', body: 'Tap to earn Bits, then combine them into your first Byte.', icon: '🏭' },
    ],
  },
]

export const GUIDE_BY_ID = Object.fromEntries(GUIDE_DEFINITIONS.map(def => [def.id, def]))

export const DEVICE_GUIDES_STORAGE_KEY = 'tens_guides_device_seen'

export const createInitialGuides = () => ({ seen: {}, skipAll: false })

// Compares semver strings ('1.2.3'); 'next' is newer than any release. Returns -1 | 0 | 1.
export const compareVersions = (a, b) => {
  if (a === b) return 0
  if (a === 'next') return 1
  if (b === 'next') return -1
  const pa = String(a ?? '').split('.').map(n => Number.parseInt(n, 10) || 0)
  const pb = String(b ?? '').split('.').map(n => Number.parseInt(n, 10) || 0)
  for (let i = 0; i < Math.max(pa.length, pb.length, 3); i += 1) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (diff !== 0) return diff < 0 ? -1 : 1
  }
  return 0
}

export const readDeviceSeenGuides = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(DEVICE_GUIDES_STORAGE_KEY) ?? '{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

// Records a device-scoped guide as seen at its current `updatedIn`. Side effect (localStorage); returns success.
export const markDeviceGuideSeen = id => {
  const def = GUIDE_BY_ID[id]
  if (!def?.deviceScoped) return false
  try {
    localStorage.setItem(DEVICE_GUIDES_STORAGE_KEY, JSON.stringify({ ...readDeviceSeenGuides(), [id]: def.updatedIn }))
    return true
  } catch {
    return false
  }
}

const getSeenVersion = (state, def) => (def.deviceScoped ? readDeviceSeenGuides() : state.guides?.seen)?.[def.id]

export const isGuideSeen = (state, id) => {
  const def = GUIDE_BY_ID[id]
  if (!def) return false
  const seen = getSeenVersion(state, def)
  // Note: marks stored as 'next' (incl. the back-fill) compare as newer than any release; #1235's release bump must
  // rewrite stored 'next' marks (or the guide's real version) deliberately — see DESIGN decision in #1235.
  return seen != null && compareVersions(seen, def.updatedIn) >= 0
}

// Guides whose trigger is met and that are unseen (or seen only at an older `updatedIn`), highest priority first.
// Ignores `skipAll` — that only silences presentation (getNextGuide).
export const getPendingGuides = state =>
  GUIDE_DEFINITIONS
    .filter(def => isAchievementConditionMet(state, def.trigger) && !isGuideSeen(state, def.id))
    .sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0))

// The guide to present on `page` (any page when omitted), or null — also null while skip-all is on.
export const getNextGuide = (state, page) => {
  if (state.guides?.skipAll) return null
  return getPendingGuides(state).find(def => page == null || def.page === page) ?? null
}

// Marks a save-scoped guide seen at its `updatedIn`. Same state reference on a no-op (unknown/device-scoped/already seen).
export const markGuideSeen = id => state => {
  const def = GUIDE_BY_ID[id]
  if (!def || def.deviceScoped) return state
  const guides = state.guides ?? createInitialGuides()
  if (guides.seen[id] === def.updatedIn) return state
  return { ...state, guides: { ...guides, seen: { ...guides.seen, [id]: def.updatedIn } } }
}

export const setSkipAllGuides = skipAll => state => {
  const guides = state.guides ?? createInitialGuides()
  if (guides.skipAll === Boolean(skipAll)) return state
  return { ...state, guides: { ...guides, skipAll: Boolean(skipAll) } }
}

// Replay: forgets every save-scoped seen mark and turns skip-all off.
export const resetGuides = () => state => {
  const guides = state.guides ?? createInitialGuides()
  if (!guides.skipAll && Object.keys(guides.seen).length === 0) return state
  return { ...state, guides: createInitialGuides() }
}

// Back-fill for saves that predate `guides`: every save-scoped guide whose trigger is already met counts as seen.
export const backfillGuides = state => {
  const seen = {}
  GUIDE_DEFINITIONS.forEach(def => {
    if (!def.deviceScoped && isAchievementConditionMet(state, def.trigger)) seen[def.id] = def.updatedIn
  })
  return { ...state, guides: { seen, skipAll: false } }
}

// Normalises a loaded `guides` field; a missing one triggers the back-fill.
export const mergeGuides = (state, savedGuides) => {
  if (!savedGuides || typeof savedGuides !== 'object') return backfillGuides(state)
  const seen = savedGuides.seen && typeof savedGuides.seen === 'object' && !Array.isArray(savedGuides.seen) ? { ...savedGuides.seen } : {}
  return { ...state, guides: { seen, skipAll: Boolean(savedGuides.skipAll) } }
}
