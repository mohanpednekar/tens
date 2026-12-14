import {
  FIRST_SCALE_UP_REVEAL_LEVELS, formatAmount, getActiveChallenge, getEffectiveLastTier, getLifetimePurges, getOverclockLevel,
  getOverclockRequirement, getScaleUpRequirement, getScaleUpTargetTier,
  getXpMilestoneExponent, isAchievementConditionMet, isBitrateSyncedToCapacity, isComputeFlopsPageRevealed, isEraEligible, isOverflowModeUnlocked, isProductionFrozen, isScaleUpRevealed, isSpeedUpgradeArmable, isTierUnlocked,
} from 'game/engine'
import { isGuideSeen } from 'game/guides'
import { BITS_PER_BYTE, COMPUTE_FLOPS_REVEAL_PP, INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, INTRO_BYTE_COMBINE_COST, INTRO_CAPACITY_DOUBLING_STEP, INTRO_DISK_UNLOCK_CAPACITY, INTRO_STARTING_CAPACITY, MONEY_ID, TIER_DEFINITIONS } from 'game/layers'

const capacityLabel = bits => bits >= INTRO_DISK_UNLOCK_CAPACITY
  ? '1 KiB'
  : `${formatAmount(bits / BITS_PER_BYTE)} B`
const factoryPage = 'game'
const foundryPage = 'foundry'
const completedLevels = (state, tier) => Math.max(0, (state.purchaseLevels?.[tier.id] ?? 1) - 1)
const progress = (current, target, unit) => ({ current: Math.min(current, target), target, unit })
const mission = (id, page, now, next, later) => ({ id, page, now, next, later })

// Derive the first climb's rungs from Capacity rather than the running upgrade's draw.
const remainingCapacitySteps = capacity => Math.max(0, Math.ceil(
  Math.log2(INTRO_DISK_UNLOCK_CAPACITY / Math.max(capacity, INTRO_STARTING_CAPACITY)) /
  Math.log2(INTRO_CAPACITY_DOUBLING_STEP),
))
const capacitySteps = remainingCapacitySteps(INTRO_STARTING_CAPACITY)
const capacityProgress = capacity => progress(capacitySteps - remainingCapacitySteps(capacity), capacitySteps, 'steps to 1 KiB')
const openFactoryMission = () => mission('openFactory', factoryPage, {
  title: 'Open the Factory', hint: 'Your first disk is built. The Factory is ready.',
  action: 'Open the Factory',
})

const foundryMission = state => {
  const { intro } = state
  const capacity = intro.capacity
  if (capacity >= INTRO_DISK_UNLOCK_CAPACITY) {
    return mission('buildFirstDisk', foundryPage, {
      title: 'Build your first disk',
      hint: intro.diskBuildQueued || intro.diskBuild
        ? 'Your Storage Pool is funding the first disk.'
        : 'Tap Provision Disk to build a 1 KB disk.',
    })
  }
  const doubling = Math.min(capacity * INTRO_CAPACITY_DOUBLING_STEP, INTRO_DISK_UNLOCK_CAPACITY)
  const status = intro.capacityUpgradeQueued ? 'Capacity upgrade running.'
    : intro.speedUpgradeQueued ? 'Finish the Bitrate upgrade, then upgrade Capacity.'
      : `Tap ${isBitrateSyncedToCapacity(intro) ? 'Upgrade' : 'Upgrade Capacity'}.`
  return mission('growStream', foundryPage, {
    title: `Grow the Data Stream to ${capacityLabel(doubling)}`,
    hint: status,
    tip: isSpeedUpgradeArmable(state) ? 'Upgrade Bitrate to finish Capacity upgrades faster.' : undefined,
    progress: capacityProgress(capacity),
  }, doubling === INTRO_DISK_UNLOCK_CAPACITY
    ? { title: 'Build your first disk' }
    : { title: 'Reach 1 KiB to unlock Storage Pools', value: `${capacityLabel(capacity)} / 1 KiB` })
}

const REBOOT_MISSION = 'reboot'
const FIRST_PURGE_MISSION = 'firstPurge'
// A later run's Purge: offered every run once the balance nears a googol, like Reboot.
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
        hint: ready ? 'Compile starts a generator that makes bits automatically.'
          : 'Each Ping adds 1 bit. Fill the Byte Generator, then Compile.',
        progress: progress(intro.bits, INTRO_BYTE_COMBINE_COST, 'bits'),
      })
    }
    return foundryMission(state)
  }
  if (isEraEligible(state)) {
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
      title: 'Reach a googol to Purge',
      hint: 'Build more levels and upgrade Accelerate to push the balance higher.',
      progress: progress(power, 100, 'powers of ten'),
    }, { title: purged ? 'Purge' : 'Make your first Purge' }, purged ? compute : undefined)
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
  const nextScale = { title: 'Scale Up' }
  const nextClock = {
    title: 'Overclock',
    value: `${formatAmount(Math.min(clockDone, clockTarget))} / ${formatAmount(clockTarget)} ${lastTier.symbol} levels`,
  }
  const googol = !purged && finalTierReady && overclockLevel !== null && power >= 90
    ? { title: 'Reach a googol', value: `10^${power} / 10^100 Bytes` }
    : undefined
  const nearPower = !isGuideSeen(state, 'power') && !isAchievementConditionMet(state, { kind: 'powerPageUnlocked' })
    && intro.capacity >= INTRO_COMPUTE_CORE_UNLOCK_CAPACITY / INTRO_CAPACITY_DOUBLING_STEP
    && intro.capacity < INTRO_COMPUTE_CORE_UNLOCK_CAPACITY
  const later = googol ?? compute ?? (nearPower ? { title: 'Unlock Power with one more Capacity upgrade in Foundry' } : undefined)

  if (!isScaleUpRevealed(state)) {
    return mission('growFactory', factoryPage, {
      title: 'Grow the Factory',
      hint: completedLevels(state, firstTier) === 0 ? 'Tap Buy on KB to build your first level.' : 'Build up the KB tier.',
      progress: tierProgress,
    }, { title: `Complete ${FIRST_SCALE_UP_REVEAL_LEVELS} KB levels` }, later)
  }

  if (finalTierReady && clockDone >= clockTarget) {
    return mission('overclock', factoryPage, { title: 'Overclock', hint: 'Use Overclock to strengthen Accelerate for the next climb.', progress: tierProgress }, undefined, later)
  }
  if (isUnlocked(scaleTier) && scaleDone >= scaleTarget) {
    const hint = nextUnlock
      ? `Scale Up restarts the Factory. Rebuild ${scaleTier.symbol} to open ${nextUnlock.symbol}.`
      : 'Use Scale Up to boost Factory production.'
    const title = nextUnlock ? unlockTierTitle(nextUnlock) : 'Scale Up'
    return mission(nextUnlock ? `unlock:${nextUnlock.id}` : 'scaleUp', factoryPage, { title, hint, progress: tierProgress }, finalTierReady ? nextClock : undefined, later)
  }
  // After Scale Up, the earned tier stays hidden until its predecessor is
  // rebuilt. Keep the destination stable while the immediate instruction changes.
  if (!isUnlocked(scaleTier) && !(finalTierReady && overclockLevel === null)) {
    const tier = availableTiers.at(-1)
    const rebuilding = TIER_DEFINITIONS[TIER_DEFINITIONS.indexOf(tier) + 1] ?? scaleTier
    const firstRebuild = !purged && overclockLevel === null && state.scaleUpCount === 1 && tier === firstTier
    return mission(`unlock:${rebuilding.id}`, factoryPage, {
      title: unlockTierTitle(rebuilding),
      hint: firstRebuild ? 'Rebuild 2 KB levels to open MB.' : `Rebuild ${tier.symbol} to open ${rebuilding.symbol}.`,
      progress: tierProgress,
    }, undefined, later)
  }
  if (finalTierReady && overclockLevel === null) {
    return mission('prepareOverclock', factoryPage, {
      title: 'Prepare for Overclock', hint: `Build ${lastTier.symbol} levels.`, progress: tierProgress,
    }, nextClock, later)
  }
  return mission(nextUnlock ? `unlock:${nextUnlock.id}` : 'prepareScaleUp', factoryPage, {
    title: nextUnlock ? unlockTierTitle(nextUnlock) : 'Grow the Factory',
    hint: `Build ${scaleTier.symbol} levels to prepare Scale Up.`,
    progress: tierProgress,
  }, nextScale, later)
}

// Each mission is shown once, while its feature is new. A mission counts as done once it has been
// shown and a different mission has taken its place, so a goal the player left unfinished (for
// example, a climb cut short by Purge or Reboot) returns until it is reached. Interruptions don't
// end the mission they interrupt, and Reboot is offered each time it becomes available because it
// is a rare, deliberate decision. The record lives in `guides`, which every reset but a full
// Reset keeps.
export const isMissionDone = (state, id) => state.guides?.missions?.done?.[id] === true

export const getProgressionMission = state => {
  const current = deriveMission(state)
  return current && !isMissionDone(state, current.id) ? current : null
}

export const recordMissionShown = id => state => {
  const guides = state.guides ?? {}
  const { active, done = {} } = guides.missions ?? {}
  if (!id || INTERRUPTING_MISSIONS.has(id) || active === id || done[id] === true) return state
  return {
    ...state,
    guides: { ...guides, missions: { active: id, done: active ? { ...done, [active]: true } : done } },
  }
}
