import {
  FIRST_SCALE_UP_REVEAL_LEVELS, formatAmount, getActiveChallenge, getEffectiveLastTier, getLifetimePurges, getOverclockLevel,
  getOverclockRequirement, getScaleUpRequirement, getScaleUpTargetTier,
  getMissionUses, isMissionUseKey, MISSION_USE_LIMIT,
  getXpMilestoneExponent, isAchievementConditionMet, isIntroUpgradePacingActive, isStorageUnlocked, isBitrateSyncedToCapacity, getNextIntroCapacity, isComputeFlopsPageRevealed, isEraEligible, isOverflowModeUnlocked, isProductionFrozen, isScaleUpRevealed, isCapacityUpgradeHeldForBitrate, isSpeedUpgradeArmable, isTierUnlocked,
} from 'game/engine'
import { isGuideSeen } from 'game/guides'
import { BITS_PER_BYTE, COMPUTE_FLOPS_REVEAL_PP, INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, INTRO_BYTE_COMBINE_COST, INTRO_CAPACITY_STEP, INTRO_DISK_UNLOCK_CAPACITY, INTRO_STARTING_CAPACITY, MONEY_ID, TIER_DEFINITIONS } from 'game/layers'

const capacityLabel = bits => bits >= INTRO_DISK_UNLOCK_CAPACITY
  ? '1 KB'
  : `${formatAmount(bits / BITS_PER_BYTE)} B`
const factoryPage = 'game'
const foundryPage = 'foundry'
const completedLevels = (state, tier) => Math.max(0, (state.purchaseLevels?.[tier.id] ?? 1) - 1)
const progress = (current, target, unit) => ({ current: Math.min(current, target), target, unit })
const mission = (id, page, now, next, later) => ({ id, page, now, next, later })

// Derive the first climb's rungs from Capacity rather than the running upgrade's draw.
const remainingCapacitySteps = capacity => {
  let steps = 0
  for (let size = Math.max(capacity, INTRO_STARTING_CAPACITY); size < INTRO_DISK_UNLOCK_CAPACITY; size = getNextIntroCapacity(size)) steps += 1
  return steps
}
const capacitySteps = remainingCapacitySteps(INTRO_STARTING_CAPACITY)
const capacityProgress = capacity => progress(capacitySteps - remainingCapacitySteps(capacity), capacitySteps, 'steps to 1 KB')
const openFactoryMission = () => mission('openFactory', factoryPage, {
  title: 'First disk ready',
  action: 'Open the Factory',
})

const foundryMission = state => {
  const { intro } = state
  const capacity = intro.capacity
  if (capacity >= INTRO_DISK_UNLOCK_CAPACITY) {
    return mission('buildFirstDisk', foundryPage, {
      title: 'Add your first disk',
      hint: 'Tap Install 1 KB disk. It’s free.',
    })
  }
  const nextSize = getNextIntroCapacity(capacity)
  const status = intro.capacityUpgradeQueued ? 'Capacity upgrade running.'
    : intro.speedUpgradeQueued ? 'Finish the Bitrate upgrade, then upgrade Capacity.'
      : isCapacityUpgradeHeldForBitrate(state) ? 'Tap Upgrade Bitrate first. Then Capacity fills much sooner.'
        : `Tap ${isBitrateSyncedToCapacity(intro) ? 'Upgrade' : 'Upgrade Capacity'}. Saved bits go in at once.`
  return mission('growStream', foundryPage, {
    title: `Grow the Data Stream to ${capacityLabel(nextSize)}`,
    hint: status,
    tip: isSpeedUpgradeArmable(state) ? 'Upgrade Bitrate makes bits arrive faster.' : undefined,
    progress: capacityProgress(capacity),
  }, nextSize === INTRO_DISK_UNLOCK_CAPACITY
    ? { title: 'Add your first disk' }
    : { title: 'Reach 1 KB to unlock Storage Pools', value: `${capacityLabel(capacity)} / 1 KB` })
}

const REBOOT_MISSION = 'reboot'
const FIRST_PURGE_MISSION = 'firstPurge'
// A later run’s Purge: offered on the first ten runs once the balance nears a googol.
const PURGE_MISSION = 'purge'
const INTERRUPTING_MISSIONS = new Set([REBOOT_MISSION, FIRST_PURGE_MISSION, PURGE_MISSION])
// Bytes power of ten from which Purge is the mission. Scale Up and Overclock restart the Factory,
// so they stop being the mission this close to a googol.
const NEAR_PURGE_POWER = 95

const unlockTierTitle = tier => `Unlock the ${tier.symbol} tier`

// Derived from existing unlocks and run progress; missions don't add a reward or requirement.
// A Sprint/Factory challenge has its own goal.
const deriveMission = state => {
  const intro = state.intro
  if (!intro || getActiveChallenge(state)) return null
  if (!intro.mainGameUnlocked) {
    if (!intro.byteCreated) {
      if (!(intro.bits > 0 || state.achievements?.counters?.pings > 0)) return null
      const ready = intro.bits >= INTRO_BYTE_COMBINE_COST
      return mission(ready ? 'compileByte' : 'collectBits', foundryPage, {
        title: ready ? 'Compile your first Byte' : `Collect ${INTRO_BYTE_COMBINE_COST} bits`,
        hint: ready ? 'Compile turns them into a generator that makes bits for you.'
          : 'Bits are your money. Each Ping adds 1.',
        progress: progress(intro.bits, INTRO_BYTE_COMBINE_COST, 'bits'),
      })
    }
    return foundryMission(state)
  }
  if (isEraEligible(state) && !isMissionDone(state, REBOOT_MISSION)) {
    return mission(REBOOT_MISSION, 'hyperscale', {
      title: (state.era?.count ?? 0) > 0 ? 'Reboot again' : 'Make your first Reboot',
      hint: 'Open Hyperscale to review what carries over before you Reboot.',
      action: 'Go to Hyperscale',
    })
  }
  if (!isProductionFrozen(state) && !isGuideSeen(state, 'factory') && !getLifetimePurges(state) && !(state.era?.count > 0)) {
    return openFactoryMission()
  }

  const purged = getLifetimePurges(state) > 0 || (state.era?.count ?? 0) > 0
  const balance = state.resources?.[MONEY_ID] ?? 0
  const power = getXpMilestoneExponent(balance)
  const compute = purged && !isComputeFlopsPageRevealed(state) && (state.purge?.points ?? 0) >= 10
    ? { title: 'Unlock Compute', value: `${formatAmount(state.purge?.points ?? 0)} / ${COMPUTE_FLOPS_REVEAL_PP} PP` }
    : undefined
  if (isProductionFrozen(state)) {
    return purged
      ? mission(PURGE_MISSION, factoryPage, { title: 'Purge', hint: 'Use Purge to earn Purge Points and restart the Factory.' }, undefined, compute)
      : mission(FIRST_PURGE_MISSION, factoryPage, {
        title: 'Make your first Purge',
        hint: 'Use Purge to restart Factory production and earn Purge Points.',
      }, undefined, compute)
  }
  if (!isOverflowModeUnlocked(state) && power >= NEAR_PURGE_POWER) {
    return mission(purged ? PURGE_MISSION : 'googol', factoryPage, {
      title: purged ? 'Reach a googol to Purge' : 'Reach a googol',
      hint: 'Build more levels and upgrade Accelerate to push the balance higher.',
      progress: progress(power, 100, 'powers of ten'),
    }, purged ? { title: 'Purge' } : undefined, compute)
  }

  const isUnlocked = isTierUnlocked(state)
  const availableTiers = TIER_DEFINITIONS.filter(isUnlocked)
  const firstTier = TIER_DEFINITIONS[0]
  const scaleTier = getScaleUpTargetTier(state)
  const scaleTarget = getScaleUpRequirement(state)
  const scaleDone = completedLevels(state, scaleTier)
  const lastTier = getEffectiveLastTier(state)
  // The ladder advances on tier reveals; Buy retains its own per-level progress.
  const tierProgress = {
    ...progress(availableTiers.length, TIER_DEFINITIONS.indexOf(lastTier) + 1, 'tiers open now'),
    label: 'Factory tier roadmap',
  }
  const finalTierReady = isUnlocked(lastTier)
  const successor = scaleTier === lastTier ? undefined : TIER_DEFINITIONS[TIER_DEFINITIONS.indexOf(scaleTier) + 1]
  const nextUnlock = successor && !isUnlocked(successor) ? successor : undefined
  const overclockLevel = getOverclockLevel(state)
  const clockTarget = getOverclockRequirement(state)
  const clockDone = completedLevels(state, lastTier)
  const scaleGuided = !isMissionDone(state, 'scaleUp')
  const clockGuided = !isMissionDone(state, 'overclock')
  const nextScale = scaleGuided ? { title: 'Scale Up' } : undefined
  const nextClock = clockGuided ? {
    title: 'Overclock',
    value: `${formatAmount(Math.min(clockDone, clockTarget))} / ${formatAmount(clockTarget)} ${lastTier.symbol} levels`,
  } : undefined
  const googol = !purged && finalTierReady && overclockLevel !== null && power >= 90
    ? { title: 'Reach a googol', value: `10^${power} / 10^100 Bytes` }
    : undefined
  const nearPower = !isGuideSeen(state, 'power') && !isAchievementConditionMet(state, { kind: 'powerPageUnlocked' })
    && intro.capacity >= INTRO_COMPUTE_CORE_UNLOCK_CAPACITY / INTRO_CAPACITY_STEP
    && intro.capacity < INTRO_COMPUTE_CORE_UNLOCK_CAPACITY
  const later = googol ?? compute ?? (nearPower ? { title: 'Unlock Power with one more Capacity upgrade in Foundry' } : undefined)

  if (!isScaleUpRevealed(state)) {
    return mission('growFactory', factoryPage, {
      title: 'Grow the Factory',
      hint: completedLevels(state, firstTier) === 0 ? 'Each KB makes Bytes. Tap Buy on the KB row for more.' : 'Buy more KB. Disks also complete levels for free.',
      progress: tierProgress,
    }, { title: `Complete ${FIRST_SCALE_UP_REVEAL_LEVELS} KB levels` }, later)
  }

  if (clockGuided && finalTierReady && clockDone >= clockTarget) {
    return mission('overclock', factoryPage, { title: 'Overclock', hint: 'Use Overclock to strengthen Accelerate for the next climb.', progress: tierProgress }, undefined, later)
  }
  const scaleMissionId = nextUnlock ? `unlock:${nextUnlock.id}` : 'scaleUp'
  if (isUnlocked(scaleTier) && scaleDone >= scaleTarget && !isMissionDone(state, scaleMissionId)) {
    const hint = nextUnlock
      ? `Scale Up restarts the Factory. Rebuild ${scaleTier.symbol} to open ${nextUnlock.symbol}.`
      : 'Use Scale Up to boost Factory production.'
    const title = nextUnlock ? unlockTierTitle(nextUnlock) : 'Scale Up'
    return mission(scaleMissionId, factoryPage, { title, hint, progress: tierProgress }, finalTierReady ? nextClock : undefined, later)
  }
  // After Scale Up, the earned tier stays hidden until its predecessor is
  // rebuilt. Keep the destination stable while the immediate instruction changes.
  if (!isUnlocked(scaleTier) && !(finalTierReady && overclockLevel === null)) {
    const tier = availableTiers.at(-1)
    const rebuilding = TIER_DEFINITIONS[TIER_DEFINITIONS.indexOf(tier) + 1] ?? scaleTier
    const rebuildMissionId = `unlock:${rebuilding.id}`
    if (!isMissionDone(state, rebuildMissionId)) {
      const firstRebuild = !purged && overclockLevel === null && state.scaleUpCount === 1 && tier === firstTier
      return mission(rebuildMissionId, factoryPage, {
        title: unlockTierTitle(rebuilding),
        hint: firstRebuild ? 'Rebuild 2 KB levels to open MB.' : `Rebuild ${tier.symbol} to open ${rebuilding.symbol}.`,
        progress: tierProgress,
      }, undefined, later)
    }
  }
  // Once Scale Up guidance retires, keep preparing the next Overclock at its live threshold.
  if (clockGuided && finalTierReady && (overclockLevel === null || !scaleGuided)) {
    return mission('prepareOverclock', factoryPage, {
      title: 'Prepare for Overclock', hint: `Build ${lastTier.symbol} levels.`, progress: tierProgress,
    }, nextClock, later)
  }
  return mission(nextUnlock ? `unlock:${nextUnlock.id}` : 'prepareScaleUp', factoryPage, {
    title: nextUnlock ? unlockTierTitle(nextUnlock) : 'Grow the Factory',
    hint: `Build ${scaleTier.symbol} levels.`,
    progress: tierProgress,
  }, nextScale, later)
}

// Preparation and execution are steps of one feature, not separate allowances.
const missionUseKey = id => id === 'prepareScaleUp' ? 'scaleUp' : id === 'prepareOverclock' ? 'overclock' : id
export const isMissionDone = (state, id) => {
  if (id === REBOOT_MISSION) return (state.era?.count ?? 0) >= MISSION_USE_LIMIT
  if (id === PURGE_MISSION || id === FIRST_PURGE_MISSION || id === 'googol') return getLifetimePurges(state) >= MISSION_USE_LIMIT
  const key = missionUseKey(id)
  if (isMissionUseKey(key)) return getMissionUses(state, key) >= MISSION_USE_LIMIT
  return state.guides?.missions?.done?.[id] === true
}

// "How it works": the screen's nouns, verbs and how they feed each other, one [term, text] pair each.
// Read by the page's own header and, on phones, by the group header that stands in for it.
export const getPageHelp = (page, state) => {
  if (page === 'game') return FACTORY_HELP
  const intro = state.intro
  if (page !== 'foundry' || !intro?.byteCreated) return undefined
  return [
    ['Bits', 'Your money. The Data Stream collects them on its own.'],
    ['Max', 'The most bits the stream can hold. Upgrade Capacity raises it.'],
    ['📶 Bitrate', 'How fast bits arrive. Upgrade Bitrate raises it.'],
    ['Upgrades', isIntroUpgradePacingActive(intro) ? 'They take your stored bits at once, then new ones as they arrive.' : 'They draw bits from the stream until their bar fills.'],
    ...(isStorageUnlocked(state) ? [
      ['Storage Pool', 'Collects bits from the stream to build disks. Tap it to speed it up for a while.'],
      ['Disks', intro.mainGameUnlocked ? 'Built from pool data. Each fills itself, then completes a Factory level for free.' : 'Built from pool data. Each fills itself.'],
    ] : []),
    ...(intro.mainGameUnlocked ? [['Factory', 'KB units make Bytes. Spend Bytes on more units.']] : []),
  ]
}

const FACTORY_HELP = [
  ['KB', 'A generator. Every KB you own makes Bytes on its own.'],
  ['Bytes', 'Your money, shown at the top. Spend it on more units.'],
  ['🛒 Buy', 'The number is levels completed. ⏳ is how long until you can afford more. The fill is progress to the next level.'],
  ['⚙ Speed up', 'Spends units of that tier to make it deliver more often.'],
  ['Disks', 'Disks built in the Foundry fill up and complete levels for you, free.'],
]

export const getProgressionMission = state => {
  const current = deriveMission(state)
  return current && !isMissionDone(state, current.id) ? current : null
}

// Retain the existing handoff for one-time onboarding milestones only. Seeing repeatable guidance
// does not start or complete an occurrence, and interrupting prompts never retire an active goal.
export const recordMissionShown = id => state => {
  const guides = state.guides ?? {}
  const { active, done = {} } = guides.missions ?? {}
  if (!id || INTERRUPTING_MISSIONS.has(id) || active === id || done[id] === true) return state
  const repeatable = isMissionUseKey(missionUseKey(id))
  const retireActive = active && !isMissionUseKey(missionUseKey(active))
  if (repeatable && !retireActive) return state
  return {
    ...state,
    guides: { ...guides, missions: { ...(repeatable ? {} : { active: id }), done: retireActive ? { ...done, [active]: true } : done } },
  }
}
