export const PAGE_LABELS = {
  foundry: 'Foundry',
  boosters: 'Power',
  compute: 'Compute',
  hyperscale: 'Hyperscale',
  game: 'Factory',
  perks: 'Upgrades',
  challenges: 'Challenges',
  arena: 'Sprints',
  minute: 'Min It',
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

// Automatic foldable companion only. The Foundry gate cannot expose Factory early.
export const getCompanionPage = (primary, { available, gated, challengeActive }) => {
  const allowed = page => available.has(page) && (!gated || page === 'boosters')
  if (primary === 'game' && challengeActive && allowed('challenges')) return 'challenges'
  return AFFINITY[primary]?.find(allowed) ?? null
}

export const FOLDABLE_WIDE_MIN = 784
export const FOLDABLE_MEDIA = '(horizontal-viewport-segments: 2)'

// iPadOS Safari can use a desktop-class Mac user agent.
export const isIPadDevice = (agent = globalThis.navigator) =>
  /\biPad\b/i.test(agent?.userAgent ?? '') ||
  ((agent?.maxTouchPoints ?? 0) > 1 && (/^Mac/i.test(agent?.platform ?? '') || /\bMacintosh\b/i.test(agent?.userAgent ?? '')))

const IPAD_DETAIL_PAGES = new Set(['game', 'foundry', 'settings', 'info', 'arena', 'compute', 'hyperscale', 'achievements', 'perks', 'dev'])
export const hasIPadDetailLayout = (page, iPad) => iPad && IPAD_DETAIL_PAGES.has(page)

const NAV_SIDE_KEY = 'tens_nav_side'
export const NAV_SIDES = ['left', 'right']
export const loadNavSide = () => {
  try { return window.localStorage.getItem(NAV_SIDE_KEY) === 'right' ? 'right' : 'left' }
  catch { return 'left' }
}
export const saveNavSide = side => {
  if (!NAV_SIDES.includes(side)) return
  try { window.localStorage.setItem(NAV_SIDE_KEY, side) } catch { /* storage unavailable */ }
}
export const getRailInset = (labels, mirrored) =>
  `calc(${labels ? '5rem' : '56px'} + ${mirrored
    ? 'max(env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))'
    : 'env(safe-area-inset-left, 0px)'})`
