export const PAGE_LABELS = {
  foundry: 'Foundry',
  boosters: 'Power',
  compute: 'Compute',
  hyperscale: 'Hyperscale',
  game: 'Factory',
  perks: 'Upgrades',
  challenges: 'Challenges',
  arena: 'Arena',
  milestones: 'Milestones',
  achievements: 'Achievements',
  darkweb: 'Dark web',
  stats: 'Stats',
  info: 'Manual',
  settings: 'Settings',
  dev: 'Dev Mode',
}

const AFFINITY = {
  foundry: ['boosters', 'game'],
  boosters: ['foundry'],
  game: ['compute', 'boosters', 'foundry'],
  compute: ['perks'],
  perks: ['compute', 'game'],
  challenges: ['game'],
  arena: ['game'],
  milestones: ['achievements'],
  achievements: ['milestones'],
  darkweb: ['achievements'],
}

export const isPairable = page => Object.hasOwn(AFFINITY, page)

export const getCompanionPage = (primary, { available, gated, challengeActive, pins, honorClosedSide = true }) => {
  if (!isPairable(primary)) return null
  const allowed = page => page !== primary && available.has(page) &&
    isPairable(page) && (!gated || (primary === 'foundry' && page === 'boosters'))
  const pin = pins[primary]
  if (pin === null && honorClosedSide) return null
  if (allowed(pin)) return pin
  if (primary === 'game' && challengeActive && allowed('challenges')) return 'challenges'
  return AFFINITY[primary].find(allowed) ?? null
}

// iPadOS Safari may present itself as a Mac when using desktop-class browsing.
// This controls the visibility of pane tools only; split eligibility remains size-based.
export const isIPadDevice = (agent = globalThis.navigator) =>
  /\biPad\b/i.test(agent?.userAgent ?? '') ||
  ((agent?.maxTouchPoints ?? 0) > 1 && (/^Mac/i.test(agent?.platform ?? '') || /\bMacintosh\b/i.test(agent?.userAgent ?? '')))

// Convert one primary page at a time. Existing pin choices and other pages’ split layouts stay intact.
const IPAD_SINGLE_PAGE_DESTINATIONS = new Set(['game', 'foundry', 'settings', 'info', 'arena', 'compute', 'hyperscale', 'achievements', 'perks', 'dev'])
export const isIPadSinglePage = (page, iPad) => iPad && IPAD_SINGLE_PAGE_DESTINATIONS.has(page)

const KEY = 'tens_layout_preference'
export const LAYOUT_MODES = ['auto', 'single', 'split']
export const MIN_PANE_WIDTH = 360
export const DIVIDER_WIDTH = 8

export const clampDivider = (position, left, right) =>
  Math.min(right - MIN_PANE_WIDTH - DIVIDER_WIDTH / 2, Math.max(left + MIN_PANE_WIDTH + DIVIDER_WIDTH / 2, position))

export const loadLayoutPreference = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY))
    const pins = Object.fromEntries(Object.entries(saved?.pins ?? {}).filter(([primary, side]) =>
      isPairable(primary) && (side === null || (isPairable(side) && side !== primary)),
    ))
    return {
      mode: LAYOUT_MODES.includes(saved?.mode) ? saved.mode : 'auto',
      ratio: Number.isFinite(saved?.ratio) && saved.ratio >= 0 && saved.ratio <= 1 ? saved.ratio : 0.5,
      pins,
    }
  } catch {
    return { mode: 'auto', ratio: 0.5, pins: {} }
  }
}

export const saveLayoutPreference = preference => {
  try { window.localStorage.setItem(KEY, JSON.stringify(preference)) } catch { /* storage unavailable */ }
}
