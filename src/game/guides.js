import { isAchievementConditionMet, isMissionUseKey, isPurgeDividendRevealed, latchAccelerateReveal, MISSION_USE_LIMIT } from './engine.js'
import {
  ACHIEVEMENTS_FEATURE, COMPUTE_FLOPS_REVEAL_PP, COMPUTE_MERGE_RATIO,
  INTRO_BYTE_COMBINE_COST, OFFLINE_PROGRESS_SPEED_MULTIPLIER,
  PRESTIGE_SPEED_BONUS_UNLOCK_COST, SCALE_UP_MULTIPLIER_BASE, SCALE_UP_HEAD_START_BASE_COST,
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
export const OPENING_GUIDE_ID = 'lastBit'
const legacyOpening = {
  id: OPENING_GUIDE_ID, introducedIn: '0.51.0', updatedIn: '0.51.0',
  page: 'foundry', manualSection: 'overview section', priority: 1000,
  trigger: always, firstRunOnly: true, previewOnly: true, presentation: 'full', finishLabel: 'Take the shift',
  steps: [
    step('No response', 'The machine had been silent for so long that the night shift stopped logging it as a fault. Then, at 03:17, a light came on behind the glass.\n\nARCHIVE UNREADABLE\nSURVIVORS: 1 BIT\n\nThe incident report called this “better than zero.” It was the only part of the report anyone agreed on.', '📟'),
    step('The smallest possible reply', 'A bit couldn’t tell you who built the machine, what it had been counting, or why someone had left in such a hurry. But the bit was a 1.\n\nSomeone, somewhere, had answered yes. The machine had lost the question.', '01'),
    step('A very small Foundry', 'Under the console sat a workbench labelled BYTE FOUNDRY. Its manual had been stripped for parts. Somebody had pencilled a note on the cover:\n\nIf the big machine won’t start, build a smaller machine that will.\n\nBeside it was a single button. The label had worn down to four letters: PING.', '🔥'),
    step('A note from the night shift', 'Beyond the workbench were ten dark inspection windows. You could just make out a production line behind the first. The others were too far away to see.\n\nA note was stuck to the glass: If a machine further down the line starts up before you’ve built it, don’t panic. It did that to me too.\n\nThere was no signature. On the back, someone had written your shift number.', '▤'),
    step('Awaiting operator', 'The console flickered again.\n\nESTIMATED REPAIR TIME: OUT OF RANGE\nOPERATOR PRESENT. THAT HELPS.\n\nFor the first time all night, the machine was waiting for something it couldn’t do by itself.', '⏻'),
  ],
}

const CURRENT_OPENING_VERSION = 2
const opening = {
  ...legacyOpening,
  steps: [
    step('An answer', 'The night shift had stopped logging the silence. Now the console had answered, and nobody was here to hear it but you.\n\nThen the screen went dark again. The workbench beside it stayed lit.', '📟'),
    step('The workbench', 'Someone had left a note on the workbench: If the big machine won’t start, build a smaller one that will.\n\nThere was no signature. On the back, someone had written your shift number.', '🔥'),
  ],
}

const openingFinale = {
  ...step('Company at last', 'You took your hand off the button. The counter kept moving.\n\nYou turned over the note and wrote beneath your shift number: “It’s still running.”\n\nFor the first time all night, you weren’t the only one on shift.', '◈'),
  openingFinale: true,
}

const openingFor = version => version === CURRENT_OPENING_VERSION ? opening : legacyOpening
const hasOpeningScene = (scene, version) =>
  Number.isInteger(scene) && scene >= 0 && scene < openingFor(version).steps.length
// A legacy save may already be looking at its first scene. Do not replace it with a new Ping interlude.
export const isAwaitingOpeningPing = guides => !guides?.seen?.[OPENING_GUIDE_ID] &&
  (!hasOpeningScene(guides?.openingScene, guides?.openingVersion) ||
    (guides.openingScene === 0 && guides.openingVersion === CURRENT_OPENING_VERSION))

export const getGuidePresentation = (state, guide) => {
  if (guide?.id === OPENING_GUIDE_ID && hasOpeningScene(state.guides?.openingScene, state.guides?.openingVersion)) {
    return openingFor(state.guides.openingVersion)
  }
  if (guide?.id === 'byteFoundry' && isGuideSeen(state, OPENING_GUIDE_ID)) {
    // In the prologue the player already saw Compile's effect. Keep only the new upgrade help.
    const upgrades = step('Upgrade the Data Stream', 'Upgrade Capacity stores more bits. Upgrade Bitrate makes them arrive faster. Either upgrade takes your stored bits at once, then new ones until its bar fills.', '📶')
    return { ...guide, steps: [openingFinale, upgrades] }
  }
  return guide
}

export const OPENING_PRELUDE_ID = 'openingPrelude'
const openingPrelude = {
  id: OPENING_PRELUDE_ID, introducedIn: '0.57.0', updatedIn: '0.57.0',
  page: 'foundry', manualSection: 'overview section', priority: 1000,
  trigger: always, firstRunOnly: true, previewOnly: true, presentation: 'full', finishLabel: 'Start',
  steps: [
    step('One bit left', 'The Factory has gone quiet, but the Foundry console still responds.\n\nSend a Ping. See what still answers.', '📟'),
  ],
}

export const GUIDE_DEFINITIONS = [
  opening,
  openingPrelude,
  {
    id: 'byteFoundry', milestone: 'First Compile', previewOnly: true, presentation: 'full', introducedIn: '0.9.0', updatedIn: '0.72.0',
    whatsNew: { '0.72.0': 'Every Capacity upgrade is now ×10 and costs the Capacity you had, and sizes read in KB and MB. In your first Factory run, Kilobytes make ×10 and Capacity waits for Bitrate.' },
    page: 'foundry', manualSection: 'byte foundry section', priority: 100,
    trigger: byteCreated,
    steps: [
      step('Byte Foundry', `Compile turns your first ${INTRO_BYTE_COMBINE_COST} Bits into a generator. It fills the Data Stream on its own.`, '🔥'),
      step('Upgrade the Data Stream', 'Tap Upgrade Capacity to hold more bits, or Upgrade Bitrate to get them faster. The upgrade takes your stored bits at once, then new ones until its bar fills. After Compile, the generator fills the stream automatically.', '📶'),
    ],
  },
  {
    id: 'storage', introducedIn: '0.11.0', updatedIn: '0.72.0',
    whatsNew: { '0.72.0': 'Your first disk now installs free with one tap.' },
    page: 'foundry', manualSection: 'storage section', priority: 90,
    steps: [
      step('Storage & Disks', 'Your Data Stream can now feed a Storage Pool, which builds disks. Tap Install 1 KB disk: the first one is free.', '💾'),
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
    id: 'factory', milestone: 'Byte Factory unlocked', presentation: 'full', layout: 'factoryChain', introducedIn: '0.1.0', updatedIn: '0.41.0',
    page: 'game', manualSection: 'overview section', priority: 100,
    trigger: { kind: 'factoryUnlocked' },
    steps: [step('Foundry feeds the Factory', 'Your first disk brought the Factory back online. The Foundry supplies data; the Factory puts it to work.', '🏭')],
  },
  {
    id: 'accelerate', introducedIn: '0.6.0', updatedIn: '0.57.0',
    whatsNew: { '0.57.0': 'Accelerate opens at 1,000 B. Its first level costs 1,000 B until Megahertz myth lowers the starting price to 10 B.' },
    page: 'game', manualSection: 'accelerate section', priority: 85,
    trigger: { kind: 'anyOf', conditions: [{ kind: 'accelerateUnlocked' }, firstPurge] },
    steps: [step('Accelerate', 'Spend Bytes on Accelerate to make every Factory tier deliver more often.', '⚡')],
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
    id: 'power', milestone: 'Power unlocked', presentation: 'full', introducedIn: '0.10.0', updatedIn: '0.51.0',
    whatsNew: { '0.51.0': 'Reformat only resets Power tiers that have unlocked Auto-charge.' },
    page: 'boosters', manualSection: 'power section', priority: 100,
    steps: [
      step('Power', 'The console shows a new reading. Storage wasn’t only keeping a record; it was charging the machine. Data Lakes turn stored data into Power units, starting with Cells. Spend them on Boosts or charge them into the next tier.', '⚡'),
      step('Charge up', `Charge ups use ${COMPUTE_MERGE_RATIO} units of the same tier. Build its Charger to unlock Auto-charge, then manage it in Firmware → Automation.`, '🔌'),
    ],
  },
  {
    id: 'boosts', introducedIn: '0.11.0', updatedIn: '0.70.0',
    whatsNew: { '0.59.0': 'Auto Boost now runs when you log in: with no Boost running, it starts a 10-hour Eco Boost from your highest automated Power tier.', '0.70.0': 'Sprint rewards store first. Set Default Boost once in Firmware for both overflow rewards and login Auto Boost.' },
    page: 'boosters', manualSection: 'power section', priority: 80,
    trigger: { kind: 'anyOf', conditions: [
      { kind: 'computeEntityBuilt', fromIndex: 0 }, { kind: 'achievementEarned', id: 'powerUser' },
    ] },
    steps: [step('Boosts', 'Choose Turbo for a short, strong Boost, Eco for a longer one, or Balanced in between. Higher Power tiers can boost more of the Factory and Foundry. For automatic spending, set Default Boost in Firmware → Automation. It starts on Eco.', '🌟')],
  },
  {
    id: 'dataLakes', introducedIn: '0.15.1', updatedIn: '0.36.0',
    page: 'foundry', manualSection: 'storage section', priority: 70,
    trigger: { kind: 'factoryUnlocked' },
    steps: [step('Data Lakes', 'After building the pool’s first disk, use the lake’s price button to turn stored data into Power units. Smaller lake disks consolidate into larger ones.', '💧')],
  },
  {
    id: 'tapeDrives', introducedIn: '0.60.0', updatedIn: '0.60.0',
    page: 'foundry', manualSection: 'storage section', priority: 71,
    trigger: { kind: 'tapeDrivesUnlocked' },
    steps: [step('Tape Drives', 'After your first Flush, the smaller disks share a 1,000-unit staging bar. A Booster can spend from that bar before it’s full; a cost of 345 leaves 5 if you have 350. Tape Drives consolidate automatically and spend whole. Larger sizes unlock after 10 and 100 Flushes of the same pool.', '📼')],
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
    id: 'purge', milestone: 'Go Googol', presentation: 'full', introducedIn: '0.2.0', updatedIn: '0.42.0',
    page: 'game', manualSection: 'prestige section', priority: 95,
    steps: [step('Purge', 'The console offers to clear the production floor. It doesn’t offer to make the decision for you. A Purge restarts the Factory in exchange for Purge Points, which buy lasting upgrades in Firmware. The Foundry keeps producing. Reading this doesn’t start a Purge.', '💿')],
  },
  {
    id: 'firmware', introducedIn: '0.2.0', updatedIn: '0.43.0',
    page: 'perks', manualSection: 'prestige section', priority: 100,
    trigger: firstPurge,
    steps: [step('Firmware & Purge Points', `Spend Purge Points on lasting upgrades in Firmware → Prestige. The Speed bonus costs ${PRESTIGE_SPEED_BONUS_UNLOCK_COST} PP and grows with your Purge count.`, '🔧')],
  },
  {
    id: 'autobuyerJumpStart', introducedIn: '0.68.0', updatedIn: '0.68.0',
    page: 'perks', manualSection: 'prestige section', priority: 96,
    trigger: firstPurge,
    eligible: state => state.autobuyerJumpStartUnlocked === true && !state.challenges?.active && !state.runLevers && !state.runPeaks,
    steps: [step('Autobuyer Jump Start', 'An enabled autobuyer buys your first generator in an untouched tier as soon as you can afford it. The next buy waits the full interval. Production ticks stay the same.', '⚡')],
  },
  {
    id: 'scaleUpHeadStart', introducedIn: '0.60.0', updatedIn: '0.60.0',
    page: 'perks', manualSection: 'prestige section', priority: 96,
    trigger: firstPurge,
    eligible: state => !state.challenges?.active
      && ((state.purge?.points ?? 0) >= SCALE_UP_HEAD_START_BASE_COST || (state.scaleUpHeadStartLevel ?? 0) > 0),
    steps: [step('Scale Up Head Start', 'Start your next normal Factory run with Scale Ups already done and their production bonuses active. The first costs 30 PP; each further level costs ten times as much. Challenges and Sprints start as usual.', '⏩')],
  },
  {
    id: 'purgeDividend', introducedIn: '0.59.0', updatedIn: '0.70.0',
    whatsNew: {
      '0.61.2': 'Your 16th Purge now unlocks level 1 for free. Level 2 costs 100 PP, and later levels cost 100 times more each.',
      '0.70.0': 'Each payout now rounds down to whole PP. A payout under 1 PP pays nothing.',
    },
    page: 'perks', manualSection: 'prestige section', priority: 95,
    trigger: firstPurge,
    eligible: isPurgeDividendRevealed,
    steps: [step('Purge Dividend', 'Your 16th Purge unlocks 10% of your best Purge PP per second for free. Upgrade it in Firmware → Prestige. It pays a portion every time your shortest Purge duration elapses. Payouts round down to whole PP; fractions are discarded.', '✦')],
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
    id: 'factoryChallenges', introducedIn: '0.35.0', updatedIn: '0.70.0',
    whatsNew: { '0.70.0': 'Your first F1 clear has optional contextual help. Open How challenges work for an overview.', '0.62.0': 'Factory Challenges now pause your current Purge. Exit or finish to pick up where you left off.' },
    page: 'challenges', manualSection: 'factory challenges section', priority: 85,
    steps: [step('Factory challenges', 'Factory Challenges run under special rules while your current Purge waits. Beat the goal to unlock speed upgrades for that automation, or exit any time to resume your Purge.', '🏁')],
  },
  {
    id: 'trials', introducedIn: '0.35.0', updatedIn: '0.50.0', whatsNew: { '0.49.0': 'Trial wins now pay rewards and build a streak that speeds up your Factory.', '0.50.0': 'Trials are now Sprints, in the new Arena. Auto-pause is now set per Sprint, in its details.' },
    page: 'arena', manualSection: 'milestones section', priority: 90,
    trigger: { kind: 'dailyChallengesUnlocked' },
    steps: [step('Sprints', 'The Daily, Weekly, and Monthly Sprints run alongside your main game. Win them for rewards, and keep a Daily streak for a speed bonus.', '🏆')],
  },
  {
    id: 'compute', introducedIn: '0.14.0', updatedIn: '0.41.0',
    page: 'compute', manualSection: 'compute flops section', priority: 90,
    steps: [step('Compute (Flops)', `Compute opens at ${COMPUTE_FLOPS_REVEAL_PP} PP. Spend PP on Compute tiers to generate Flops and boost Factory production.`, '🖥️')],
  },
  {
    id: 'sleep', introducedIn: '0.9.1', updatedIn: '0.68.0',
    page: 'perks', manualSection: 'sleep mode section', priority: 65,
    trigger: firstPurge,
    steps: [step('Sleep mode', `While you’re away, the game catches up at ${OFFLINE_PROGRESS_SPEED_MULTIPLIER * 100}% speed for longer absences. Upgrade the cap in Firmware to catch up for longer. Sleep achievements count real time away, regardless of the cap.`, '💤')],
  },
  {
    id: 'achievements', introducedIn: '0.36.0', updatedIn: '0.59.0', whatsNew: { '0.59.0': 'Kilo-what? now raises every tier’s per-level multiplier from ×1 to ×1.1, and all ten Level power achievements take it to ×1.6.', '0.49.0': 'Each achievement shows ◎ what it takes until you earn it, then 🎁 what it gave. Tap ⓘ for the fine print in the Manual. Ping achievements now reward you: longer-lasting, stronger Pings. A few joke achievements moved to the secret Dark web.' },
    page: 'achievements', manualSection: 'achievements section', priority: 90,
    availability: 'achievements',
    steps: [step('Achievements', 'Earn stars for reaching goals and pick up bonuses from some achievements. New groups appear as you progress.', '⭐')],
  },
  {
    id: 'reboot', milestone: 'First Reboot', milestoneTrigger: { kind: 'eraCount', min: 1 }, presentation: 'full', introducedIn: '0.14.0', updatedIn: '0.43.0',
    page: 'hyperscale', manualSection: 'reboot section', priority: 90,
    steps: [step('Reboot & Kernels', 'The machine is ready to start a new era. This time, it knows what to carry forward. A Reboot awards Kernels for upgrades that last across Reboots. You decide when to begin; the guide does not start a Reboot.', '⏻')],
  },
  {
    id: 'rewardedAds', introducedIn: '0.29.0', updatedIn: '0.56.0',
    whatsNew: { '0.56.0': 'Ad-free players can claim full-speed Sleep mode with one tap and no video. If you don’t tap, you keep 50%.' },
    page: 'settings', manualSection: 'sleep mode section', priority: 40,
    trigger: byteCreated, legacyDeviceScoped: true, availability: 'rewardedAds',
    steps: [step('Rewarded video', 'When offered on the Sleep mode notice, a video (or one tap, if you’re ad-free) raises that return’s offline progress to full speed. Leave it and you keep 50%.', '▶')],
  },
  {
    id: 'store', introducedIn: '0.29.0', updatedIn: '0.46.0',
    page: 'settings', manualSection: 'overview section', priority: 45,
    trigger: always, legacyDeviceScoped: true, availability: 'store',
    steps: [step('Store', 'Find optional purchases where you use them, such as Sandbox, Sleep mode, and About. Use Restore purchases in Settings to recover supported purchases from your store account.', '🛒')],
  },
  {
    id: 'cloudSave', introducedIn: '0.29.0', updatedIn: '0.29.0',
    page: 'settings', manualSection: 'overview section', priority: 50,
    trigger: always, legacyDeviceScoped: true, availability: 'cloudSave',
    steps: [step('Cloud backup', 'Sign in under Settings → Cloud backup to back up your progress. Sign in on another device to restore it.', '☁')],
  },
].map(def => ({ ...def, trigger: def.trigger ?? MANUAL_SECTION_REVEALS[def.manualSection] ?? always }))

export const GUIDE_BY_ID = Object.assign(Object.create(null),
  Object.fromEntries(GUIDE_DEFINITIONS.map(def => [def.id, def])))

export const GUIDE_CATALOG = 2
export const createInitialGuides = () => ({ seen: {}, catalog: GUIDE_CATALOG })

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

const validSeenMark = mark => typeof mark === 'string' && /^(?:\d+\.\d+\.\d+|next:-?[a-z0-9]+)$/.test(mark)

export const isGuideSeen = (state, id) => Object.hasOwn(GUIDE_BY_ID, id) && validSeenMark(state.guides?.seen?.[id])

const isAvailable = (def, capabilities) => {
  if (def.availability === 'achievements') return ACHIEVEMENTS_FEATURE.enabled
  return !def.availability || Boolean(capabilities[def.availability])
}

export const getReachedGuides = (state, capabilities = {}) =>
  GUIDE_DEFINITIONS.filter(def => (!def.firstRunOnly || (hasOpeningScene(state.guides?.openingScene, state.guides?.openingVersion) && !state.intro?.byteCreated && !state.intro?.mainGameUnlocked))
    && isAvailable(def, capabilities) && isAchievementConditionMet(state, def.trigger) && (!def.eligible || def.eligible(state)))

// Acknowledged guide IDs stay seen even when the copy changes.
export const getPendingGuides = (state, { capabilities } = {}) =>
  getReachedGuides(state, capabilities)
    .filter(def => !def.previewOnly && !isGuideSeen(state, def.id))
    .sort((a, b) => b.priority - a.priority)

export const getNextGuide = (state, page, context) =>
  getPendingGuides(state, context).find(def => page == null || def.page === page) ?? null

export const markGuideSeen = id => state => {
  const def = GUIDE_BY_ID[id]
  if (!def || isGuideSeen(state, id)) return state
  const guides = { ...(state.guides ?? createInitialGuides()) }
  if (id === OPENING_GUIDE_ID) {
    delete guides.openingScene
    delete guides.openingVersion
  }
  return { ...state, guides: { ...guides, seen: { ...guides.seen, [id]: getGuideVersionMark(def) } } }
}

// Keeps a saved mission record well-formed; older saves have none.
const normalizeMissionRecord = saved => {
  const done = Object.fromEntries(Object.entries(saved?.done ?? {}).filter(([, value]) => value === true))
  const active = typeof saved?.active === 'string' ? saved.active : undefined
  return active || Object.keys(done).length ? { ...(active ? { active } : {}), done } : undefined
}

// Keep old acknowledgments. Migrate legacy device marks only for saves that predate
// per-save tracking; a fresh save must not inherit acknowledgments from another slot.
export const mergeGuides = (state, savedGuides, legacyDeviceSeen = {}) => {
  const { seen: savedSeen, catalog } = savedGuides ?? {}
  const seen = Object.fromEntries(Object.entries(savedSeen ?? {}).filter(([id, mark]) =>
    Object.hasOwn(GUIDE_BY_ID, id) && validSeenMark(mark)
  ))
  if (!catalog) {
    for (const def of getReachedGuides(state)) {
      if (def.legacyDeviceScoped || seen[def.id] || compareVersions(def.introducedIn, LEGACY_GUIDE_VERSION) > 0) continue
      seen[def.id] = LEGACY_GUIDE_VERSION
    }
  }
  if (catalog !== GUIDE_CATALOG) {
    for (const def of GUIDE_DEFINITIONS) {
      const mark = legacyDeviceSeen[def.id]
      if (def.legacyDeviceScoped && !seen[def.id] && validSeenMark(mark)) seen[def.id] = mark
    }
  }
  // Legacy skip-all is deliberately discarded. Unacknowledged guides remain eligible.
  const { openingScene, openingVersion } = savedGuides ?? {}
  const openingProgress = hasOpeningScene(openingScene, openingVersion) && !seen[OPENING_GUIDE_ID]
    ? { openingScene, ...(openingVersion === CURRENT_OPENING_VERSION ? { openingVersion } : {}) }
    : {}
  const revealProgress = savedGuides?.scaleUpRevealed === true ? { scaleUpRevealed: true } : {}
  const missions = normalizeMissionRecord(savedGuides?.missions)
  const missionUses = Object.fromEntries(Object.entries(savedGuides?.missionUses ?? {})
    .filter(([id, count]) => isMissionUseKey(id) && Number.isSafeInteger(count) && count > 0)
    .map(([id, count]) => [id, Math.min(count, MISSION_USE_LIMIT)]))
  return latchAccelerateReveal({ ...state, guides: {
    ...createInitialGuides(), seen, ...openingProgress, ...revealProgress,
    ...(savedGuides?.accelerateRevealed === true ? { accelerateRevealed: true } : {}),
    ...(missions ? { missions } : {}),
    ...(Object.keys(missionUses).length ? { missionUses } : {}),
  } })
}
