import {
  FIRST_SCALE_UP_REVEAL_LEVELS, formatAmount, getActiveChallenge, getEffectiveLastTier, getLifetimePurges, getOverclockLevel,
  getOverclockRequirement, getScaleUpRequirement, getScaleUpTargetTier,
  getXpMilestoneExponent, isAchievementConditionMet, isBitrateSyncedToCapacity, isComputeFlopsPageRevealed, isEraEligible, isProductionFrozen, isScaleUpRevealed, isSpeedUpgradeArmable, isTierUnlocked,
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
const mission = (page, now, next, later) => ({ page, now, next, later })

// Derive the first climb's rungs from Capacity rather than the running upgrade's draw.
const remainingCapacitySteps = capacity => Math.max(0, Math.ceil(
  Math.log2(INTRO_DISK_UNLOCK_CAPACITY / Math.max(capacity, INTRO_STARTING_CAPACITY)) /
  Math.log2(INTRO_CAPACITY_DOUBLING_STEP),
))
const capacitySteps = remainingCapacitySteps(INTRO_STARTING_CAPACITY)
const capacityProgress = capacity => progress(capacitySteps - remainingCapacitySteps(capacity), capacitySteps, 'steps to 1 KiB')
const openFactoryMission = () => mission(factoryPage, {
  title: 'Open the Factory', hint: 'Your Data Stream reached 1 KiB.',
  action: 'Open the Factory', progress: capacityProgress(INTRO_DISK_UNLOCK_CAPACITY),
})

const foundryMission = state => {
  const { intro } = state
  const capacity = intro.capacity
  if (capacity >= INTRO_DISK_UNLOCK_CAPACITY) {
    return openFactoryMission()
  }
  const doubling = Math.min(capacity * INTRO_CAPACITY_DOUBLING_STEP, INTRO_DISK_UNLOCK_CAPACITY)
  const status = intro.capacityUpgradeQueued ? 'Capacity upgrade running.'
    : intro.speedUpgradeQueued ? 'Finish the Bitrate upgrade, then upgrade Capacity.'
      : `Tap ${isBitrateSyncedToCapacity(intro) ? 'Upgrade' : 'Upgrade Capacity'}.`
  return mission(foundryPage, {
    title: `Grow the Data Stream to ${capacityLabel(doubling)}`,
    hint: status,
    tip: isSpeedUpgradeArmable(state) ? 'Upgrade Bitrate to finish Capacity upgrades faster.' : undefined,
    progress: capacityProgress(capacity),
  }, doubling === INTRO_DISK_UNLOCK_CAPACITY
    ? { title: 'Open the Factory' }
    : { title: 'Reach 1 KiB to unlock the Factory', value: `${capacityLabel(capacity)} / 1 KiB` })
}

const getLevelMission = (tier, tierProgress) => ({
  title: `Complete the next ${tier.symbol} level`,
  hint: `Use Buy on the ${tier.symbol} row to fill the level.`,
  progress: tierProgress,
})

// Derived from existing unlocks and run progress; missions don't add a reward,
// persisted flag, or requirement. A Sprint/Factory challenge has its own goal.
export const getProgressionMission = state => {
  const intro = state.intro
  if (!intro || getActiveChallenge(state)) return null
  if (!intro.mainGameUnlocked) {
    if (!intro.byteCreated) {
      if (!(intro.bits > 0 || state.achievements?.counters?.pings > 0)) return null
      const ready = intro.bits >= INTRO_BYTE_COMBINE_COST
      return mission(foundryPage, {
        title: ready ? 'Compile your first Byte' : `Collect ${INTRO_BYTE_COMBINE_COST} bits`,
        hint: ready ? 'Compile starts a generator that makes bits automatically.'
          : 'Each Ping makes 1 bit. Collect enough to Compile a generator.',
        progress: progress(intro.bits, INTRO_BYTE_COMBINE_COST, 'bits'),
      })
    }
    return foundryMission(state)
  }
  if (isEraEligible(state)) {
    return mission('settings', {
      title: (state.era?.count ?? 0) > 0 ? 'Reboot again' : 'Make your first Reboot',
      hint: 'Open Settings → Reboot to review what carries over before you decide.',
      action: 'Go to Settings',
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
    return mission(factoryPage, {
      title: purged ? 'Purge to earn more Purge Points' : 'Make your first Purge',
      hint: 'Use Purge to restart Factory production and earn Purge Points.',
    }, undefined, compute)
  }

  const isUnlocked = isTierUnlocked(state)
  const availableTiers = TIER_DEFINITIONS.filter(isUnlocked)
  const scaleTier = getScaleUpTargetTier(state)
  const scaleTarget = getScaleUpRequirement(state)
  const scaleDone = completedLevels(state, scaleTier)
  const lastTier = getEffectiveLastTier(state)
  // The ladder advances on tier reveals; Buy retains its own per-level progress.
  const tierProgress = progress(availableTiers.length, TIER_DEFINITIONS.indexOf(lastTier) + 1, 'tiers unlocked')
  const finalTierReady = isUnlocked(lastTier)
  const overclockLevel = getOverclockLevel(state)
  const clockTarget = getOverclockRequirement(state)
  const clockDone = completedLevels(state, lastTier)
  const nextScale = {
    title: 'Scale Up',
    value: `${formatAmount(Math.min(scaleDone, scaleTarget))} / ${formatAmount(scaleTarget)} ${scaleTier.symbol} levels`,
  }
  const nextClock = {
    title: 'Overclock',
    value: `${formatAmount(Math.min(clockDone, clockTarget))} / ${formatAmount(clockTarget)} ${lastTier.symbol} levels`,
  }
  const googol = !purged && finalTierReady && (power >= 95 || (overclockLevel !== null && power >= 90))
    ? { title: 'Reach a googol', value: `10^${power} / 10^100 Bytes` }
    : undefined
  const nearPower = !isGuideSeen(state, 'power') && !isAchievementConditionMet(state, { kind: 'powerPageUnlocked' })
    && intro.capacity >= INTRO_COMPUTE_CORE_UNLOCK_CAPACITY / INTRO_CAPACITY_DOUBLING_STEP
    && intro.capacity < INTRO_COMPUTE_CORE_UNLOCK_CAPACITY
  const later = googol ?? compute ?? (nearPower ? { title: 'Unlock Power with one more Capacity upgrade in Foundry' } : undefined)

  if (!isScaleUpRevealed(state)) {
    const firstTier = TIER_DEFINITIONS[0]
    return mission(factoryPage, getLevelMission(firstTier, tierProgress), {
      title: `Complete ${FIRST_SCALE_UP_REVEAL_LEVELS} KB levels`,
      value: `${completedLevels(state, firstTier)} / ${FIRST_SCALE_UP_REVEAL_LEVELS}`,
    }, later)
  }

  if (finalTierReady && clockDone >= clockTarget) {
    return mission(factoryPage, { title: 'Overclock', hint: 'Use Overclock to strengthen Accelerate for the next climb.', progress: tierProgress }, undefined, later)
  }
  if (isUnlocked(scaleTier) && scaleDone >= scaleTarget) {
    const successor = TIER_DEFINITIONS[TIER_DEFINITIONS.indexOf(scaleTier) + 1]
    const hint = successor && !isUnlocked(successor)
      ? `Use Scale Up to unlock the ${successor.symbol} tier.`
      : 'Use Scale Up to boost Factory production.'
    return mission(factoryPage, { title: 'Scale Up', hint, progress: tierProgress }, finalTierReady ? nextClock : undefined, later)
  }
  if (googol && power >= 95) {
    return mission(factoryPage, {
      title: googol.title, hint: 'Build more levels and upgrade Accelerate to push the balance higher.',
      progress: progress(power, 100, 'powers of ten'),
    })
  }

  // After a reset, the next Scale Up tier can still be hidden. Point to the
  // highest visible predecessor, not a Buy button the player can't access.
  const tier = finalTierReady && overclockLevel === null ? lastTier
    : isUnlocked(scaleTier) ? scaleTier : availableTiers.at(-1)
  const followingTier = TIER_DEFINITIONS[TIER_DEFINITIONS.indexOf(tier) + 1] ?? scaleTier
  const next = finalTierReady && overclockLevel === null ? nextClock
    : isUnlocked(scaleTier) ? nextScale
      : { title: `Open the ${followingTier.symbol} tier`, value: `${Math.min(completedLevels(state, tier), 2)} / 2 ${tier.symbol} levels` }
  return mission(factoryPage, getLevelMission(tier, tierProgress), next, later)
}
