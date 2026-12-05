import { isAchievementConditionMet } from './engine.js'
import {
  ACHIEVEMENTS_FEATURE, COMPUTE_FLOPS_REVEAL_PP, COMPUTE_MERGE_RATIO,
  INTRO_BYTE_COMBINE_COST, OFFLINE_PROGRESS_SPEED_MULTIPLIER,
  PRESTIGE_SPEED_BONUS_UNLOCK_COST, SCALE_UP_MULTIPLIER_BASE,
} from './layers.js'
import { MANUAL_SECTION_REVEALS } from './manualReveals.js'

// The guide catalog launches after 0.47.0. Legacy saves may first load much later.
const LEGACY_GUIDE_VERSION = '0.47.0'
const always = { kind: 'always' }
const byteCreated = { kind: 'byteCreated' }
const firstPurge = { kind: 'lifetimePurges', min: 1 }
const powerReached = MANUAL_SECTION_REVEALS['power section']
const step = (title, body, icon) => ({ title, body, icon })

// Version fields refer to the mechanic's history, independent of when its guide was written.
// Use 'next' for unreleased changes. Higher priority guides are shown first on the same page.
export const GUIDE_DEFINITIONS = [
  {
    id: 'byteFoundry', introducedIn: '0.9.0', updatedIn: '0.47.0',
    page: 'foundry', manualSection: 'byte foundry section', priority: 100,
    trigger: byteCreated,
    steps: [
      step('Byte Foundry', `Compile turns your first ${INTRO_BYTE_COMBINE_COST} Bits into a generator. It fills the Data Stream on its own.`, '🔥'),
      step('Upgrade the Data Stream', 'Upgrade Capacity to store more or Bitrate to fill faster. Use a charged Ping to speed up a running upgrade.', '⚡'),
    ],
  },
  {
    id: 'storage', introducedIn: '0.11.0', updatedIn: '0.45.0',
    page: 'foundry', manualSection: 'storage section', priority: 90,
    steps: [
      step('Storage & Disks', 'Provision Disk adds a disk that fills from its pool’s Staging. Full disks can fund matching Factory levels automatically.', '💾'),
      step('Move data sooner', 'Ping a pool to boost its transfers. Tap an empty disk to prioritize filling it with available data.', '⚡'),
    ],
  },
  {
    id: 'poolSpeed', introducedIn: '0.49.0', updatedIn: '0.49.0',
    page: 'foundry', manualSection: 'storage section', priority: 65,
    trigger: { kind: 'foundrySpeedUnlocked', min: 2 },
    steps: [
      step('Pool speed', 'Open a pool to set its own speed or let it follow the Data Stream. Higher speeds fill the first part faster and the last part slower.', '⚡'),
    ],
  },
  {
    id: 'factory', introducedIn: '0.1.0', updatedIn: '0.41.0',
    page: 'game', manualSection: 'overview section', priority: 100,
    trigger: { kind: 'factoryUnlocked' },
    steps: [step('Factory tiers', 'Buy Kilobytes to turn Bits into more production. Each higher tier produces the tier below it.', '🏭')],
  },
  {
    id: 'accelerate', introducedIn: '0.6.0', updatedIn: '0.43.0',
    page: 'game', manualSection: 'accelerate section', priority: 85,
    trigger: { kind: 'anyOf', conditions: [{ kind: 'accelerateUnlocked' }, firstPurge] },
    steps: [step('Accelerate', 'Spend Bits on Accelerate to increase production across all Factory tiers.', '⚡')],
  },
  {
    id: 'scaleUp', introducedIn: '0.5.1', updatedIn: '0.41.0',
    page: 'game', manualSection: 'scale up section', priority: 80,
    steps: [step('Scale Up', `Complete the levels shown on the card to Scale Up. It restarts Factory production, multiplies it by ${SCALE_UP_MULTIPLIER_BASE}, and opens the next tier when one remains.`, '📈')],
  },
  {
    id: 'overclock', introducedIn: '0.10.0', updatedIn: '0.41.0',
    page: 'game', manualSection: 'overclock section', priority: 75,
    steps: [step('Overclock', 'Complete levels of the final tier to Overclock. It restarts the Factory and strengthens future Accelerate purchases.', '🌐')],
  },
  {
    id: 'power', introducedIn: '0.10.0', updatedIn: '0.38.0',
    page: 'boosters', manualSection: 'power section', priority: 100,
    steps: [
      step('Power', 'Data Lakes turn stored data into Cells and other Power units. Spend those units on Boosts or charge them into the next tier.', '⚡'),
      step('Charge up', `Charge ups use ${COMPUTE_MERGE_RATIO} units of the same tier. Build its Charger to unlock Auto-charge, then manage it in Firmware → Automation.`, '🔋'),
    ],
  },
  {
    id: 'boosts', introducedIn: '0.11.0', updatedIn: '0.39.0',
    page: 'boosters', manualSection: 'power section', priority: 80,
    trigger: { kind: 'anyOf', conditions: [
      { kind: 'computeEntityBuilt', fromIndex: 0 }, { kind: 'achievementEarned', id: 'powerUser' },
    ] },
    steps: [step('Boosts', 'Choose Turbo for a short, strong Boost, Eco for a longer one, or Balanced in between. Higher Power tiers can boost more of the Factory and Foundry.', '🌟')],
  },
  {
    id: 'dataLakes', introducedIn: '0.15.1', updatedIn: '0.36.0',
    page: 'foundry', manualSection: 'storage section', priority: 70,
    steps: [step('Data Lakes', 'After building the pool’s first disk, use the lake’s price button to turn stored data into Power units. Smaller lake disks consolidate into larger ones.', '💧')],
  },
  {
    id: 'googol', introducedIn: '0.2.0', updatedIn: '0.42.0',
    page: 'milestones', manualSection: 'milestones section', priority: 90,
    steps: [step('Go Googol', 'Reaching Googol opens the path to a Purge and permanent upgrades. Check Milestones for the next major goal.', '🏁')],
  },
  {
    id: 'prestigeLadder', introducedIn: '0.2.0', updatedIn: '0.42.0',
    page: 'milestones', manualSection: 'prestige ladder section', priority: 80,
    steps: [step('Prestige ladder', 'Scale Up, Overclock, and Purge restart different parts of a run. Each trades progress for a lasting boost or new unlock.', '📈')],
  },
  {
    id: 'purge', introducedIn: '0.2.0', updatedIn: '0.42.0',
    page: 'game', manualSection: 'prestige section', priority: 95,
    steps: [step('Purge', 'A Purge restarts the Factory in exchange for Purge Points. Your Foundry keeps producing across Purges.', '💿')],
  },
  {
    id: 'firmware', introducedIn: '0.2.0', updatedIn: '0.43.0',
    page: 'perks', manualSection: 'prestige section', priority: 100,
    trigger: firstPurge,
    steps: [step('Firmware & Purge Points', `Spend Purge Points on lasting upgrades in Firmware → Prestige. The Speed bonus costs ${PRESTIGE_SPEED_BONUS_UNLOCK_COST} PP and grows with your Purge count.`, '🔧')],
  },
  {
    id: 'tierAutobuyers', introducedIn: '0.3.0', updatedIn: '0.45.0',
    page: 'perks', manualSection: 'tier autobuyers section', priority: 85,
    steps: [step('Tier Autobuyers', 'Purge milestones unlock tier autobuyers. Pause or resume them in Firmware → Automation and clear Factory challenges to unlock speed upgrades.', '🤖')],
  },
  {
    id: 'buyMax', introducedIn: '0.25.0', updatedIn: '0.43.0',
    page: 'perks', manualSection: 'overview section', priority: 80,
    trigger: { kind: 'buyMaxUnlocked' },
    steps: [step('Buy max', 'Turn on Buy max in Firmware → Prestige → Purchasing to buy all affordable levels at once. In Bits mode, Buy still buys one unit.', '🛒')],
  },
  {
    id: 'factoryChallenges', introducedIn: '0.35.0', updatedIn: 'next', whatsNew: { next: 'Factory challenges now live in the Arena.' },
    page: 'challenges', manualSection: 'factory challenges section', priority: 85,
    steps: [step('Factory challenges', 'Start a Factory challenge to restart your Factory under a special rule. Beat the goal to unlock speed upgrades for its automation.', '🏁')],
  },
  {
    id: 'trials', introducedIn: '0.35.0', updatedIn: 'next', whatsNew: { '0.49.0': 'Trial wins now pay rewards and build a streak that speeds up your Factory.', next: 'Trials are now Sprints, in the new Arena. Auto-pause is now set per Sprint, in its details.' },
    page: 'challenges', manualSection: 'milestones section', priority: 90,
    trigger: { kind: 'dailyChallengesUnlocked' },
    steps: [step('Sprints', 'The Daily, Weekly, and Monthly Sprints run alongside your main save. Win them for rewards, and keep a Daily streak for a speed bonus.', '🏆')],
  },
  {
    id: 'compute', introducedIn: '0.14.0', updatedIn: '0.41.0',
    page: 'compute', manualSection: 'compute flops section', priority: 90,
    steps: [step('Compute (Flops)', `Compute opens at ${COMPUTE_FLOPS_REVEAL_PP} PP. Spend PP on Compute tiers to generate Flops and boost Factory production.`, '🖥️')],
  },
  {
    id: 'sleep', introducedIn: '0.9.1', updatedIn: '0.37.0',
    page: 'perks', manualSection: 'sleep mode section', priority: 65,
    trigger: firstPurge,
    steps: [step('Sleep mode', `While you’re away, the game catches up at ${OFFLINE_PROGRESS_SPEED_MULTIPLIER * 100}% speed for longer absences. Upgrade the Sleep mode cap in Firmware to catch up for longer.`, '💤')],
  },
  {
    id: 'achievements', introducedIn: '0.36.0', updatedIn: '0.49.0', whatsNew: { '0.49.0': 'Each achievement shows ◎ what it takes until you earn it, then 🎁 what it gave. Tap ⓘ for the fine print in the Manual. Ping achievements now reward you: longer-lasting, stronger Pings and an extra charge. A few joke achievements moved to the secret Dark web.' },
    page: 'achievements', manualSection: 'achievements section', priority: 90,
    availability: 'achievements',
    steps: [step('Achievements', 'Earn stars for reaching goals and pick up bonuses from some achievements. New groups appear as you progress.', '⭐')],
  },
  {
    id: 'reboot', introducedIn: '0.14.0', updatedIn: '0.43.0',
    page: 'settings', manualSection: 'reboot section', priority: 90,
    steps: [step('Reboot & Kernels', 'Reboot begins a new era and awards Kernels. Use them for upgrades that last across Reboots.', '⏻')],
  },
  {
    id: 'rewardedAds', introducedIn: '0.29.0', updatedIn: '0.45.0',
    page: 'settings', manualSection: 'sleep mode section', priority: 40,
    trigger: byteCreated, deviceScoped: true, availability: 'rewardedAds',
    steps: [step('Rewarded video', 'When offered on the Sleep mode notice, a video raises that return’s offline progress to full speed.', '▶')],
  },
  {
    id: 'store', introducedIn: '0.29.0', updatedIn: '0.46.0',
    page: 'settings', manualSection: 'overview section', priority: 45,
    trigger: always, deviceScoped: true, availability: 'store',
    steps: [step('Store', 'Find optional purchases in Settings → Store. Use Restore purchases to recover purchases supported by your store account.', '🛒')],
  },
  {
    id: 'cloudSave', introducedIn: '0.29.0', updatedIn: '0.29.0',
    page: 'settings', manualSection: 'overview section', priority: 50,
    trigger: always, deviceScoped: true, availability: 'cloudSave',
    steps: [step('Cloud save', 'Sign in under Settings → Cloud save to upload your active save. Sign in on another device to download it.', '☁')],
  },
].map(def => ({ ...def, trigger: def.trigger ?? MANUAL_SECTION_REVEALS[def.manualSection] ?? always }))

export const GUIDE_BY_ID = Object.assign(Object.create(null),
  Object.fromEntries(GUIDE_DEFINITIONS.map(def => [def.id, def])))

export const createInitialGuides = () => ({ seen: {}, skipAll: false, catalog: 1 })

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

// An unreleased mark identifies the actual copy, so cutting a release keeps it seen
// while a later revision of the same guide is still eligible.
const draftMark = def => {
  const content = JSON.stringify([def.steps, Object.values(def.whatsNew ?? {})])
  let hash = 0
  for (let index = 0; index < content.length; index += 1) {
    hash = (Math.imul(hash, 31) + content.charCodeAt(index)) | 0
  }
  return `next:${hash.toString(36)}`
}
export const getGuideVersionMark = def => def.updatedIn === 'next' ? draftMark(def) : def.updatedIn

const getSeenMark = (state, def, deviceSeen) => (
  def.deviceScoped ? deviceSeen : state.guides?.seen
)?.[def.id]

export const isGuideSeen = (state, id, deviceSeen = {}) => {
  const def = GUIDE_BY_ID[id]
  if (!def) return false
  const seen = getSeenMark(state, def, deviceSeen)
  if (typeof seen !== 'string') return false
  if (seen.startsWith('next:')) return seen === draftMark(def)
  if (seen === 'next') return false // Registry-only builds wrote this for the old seed.
  return compareVersions(seen, def.updatedIn) >= 0
}

const isAvailable = (def, capabilities) => {
  if (def.availability === 'achievements') return ACHIEVEMENTS_FEATURE.enabled
  return !def.availability || Boolean(capabilities[def.availability])
}

export const getReachedGuides = (state, capabilities = {}) =>
  GUIDE_DEFINITIONS.filter(def => isAvailable(def, capabilities) && isAchievementConditionMet(state, def.trigger))

export const getReplayableGuides = (state, { capabilities = {}, deviceSeen = {}, seenOnly = false } = {}) =>
  GUIDE_DEFINITIONS.filter(def => isAvailable(def, capabilities) && (
    getSeenMark(state, def, deviceSeen) != null || (!seenOnly && isAchievementConditionMet(state, def.trigger))
  ))

// Unseen or updated guides, highest priority first. Skip-all only affects automatic presentation.
export const getPendingGuides = (state, { capabilities, deviceSeen } = {}) =>
  getReachedGuides(state, capabilities)
    .filter(def => !isGuideSeen(state, def.id, deviceSeen))
    .sort((a, b) => b.priority - a.priority)

export const getNextGuide = (state, page, context) => {
  if (state.guides?.skipAll) return null
  return getPendingGuides(state, context).find(def => page == null || def.page === page) ?? null
}

export const markGuideSeen = id => state => {
  const def = GUIDE_BY_ID[id]
  if (!def || def.deviceScoped || isGuideSeen(state, id)) return state
  const guides = state.guides ?? createInitialGuides()
  return { ...state, guides: { ...guides, seen: { ...guides.seen, [id]: getGuideVersionMark(def) } } }
}

export const setSkipAllGuides = skipAll => state => {
  const guides = state.guides ?? createInitialGuides()
  if (guides.skipAll === Boolean(skipAll)) return state
  return { ...state, guides: { ...guides, skipAll: Boolean(skipAll) } }
}

export const resetGuides = () => state => {
  const guides = state.guides ?? createInitialGuides()
  if (!guides.skipAll && Object.keys(guides.seen).length === 0) return state
  return { ...state, guides: createInitialGuides() }
}

// Registry-only builds persisted an empty guide map before the cards shipped. Migrate
// those and older saves once, preserving skip-all and leaving new mechanics eligible.
export const mergeGuides = (state, savedGuides) => {
  const { seen: savedSeen, catalog, skipAll } = savedGuides ?? {}
  const seen = Object.fromEntries(Object.entries(savedSeen ?? {}).filter(([id, version]) =>
    Object.hasOwn(GUIDE_BY_ID, id) && !GUIDE_BY_ID[id].deviceScoped &&
    typeof version === 'string' && /^(?:\d+\.\d+\.\d+|next:-?[a-z0-9]+)$/.test(version)
  ))
  if (!catalog) {
    for (const def of getReachedGuides(state)) {
      if (def.deviceScoped || seen[def.id] || compareVersions(def.introducedIn, LEGACY_GUIDE_VERSION) > 0) continue
      seen[def.id] = compareVersions(def.updatedIn, LEGACY_GUIDE_VERSION) > 0 ? LEGACY_GUIDE_VERSION : def.updatedIn
    }
  }
  return { ...state, guides: { ...createInitialGuides(), seen, skipAll: Boolean(skipAll) } }
}
