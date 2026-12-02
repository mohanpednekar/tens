import {
  CACHE_WARM_UNLOCK_COST,
  PLAYTIME_BONUS_UNLOCK_COST,
  PRESTIGE_SPEED_BONUS_UNLOCK_COST,
  COMPUTE_ENTITY_CAP,
  COMPUTE_FLOPS_TIER_DEFINITIONS,
  COMPUTE_MERGE_RATIO,
  INTRO_BYTE_COMBINE_COST,
  TIER_DEFINITIONS,
} from 'game/layers'
import {
  canBuyComputeFlopsTier,
  getChargerUnlockProgress,
  getSleepModeCapLevel,
  getSleepModeCapUpgradeCost,
  getSpeedUpgradeCostBits,
  isDiskSizeUnlockAvailable,
  isSpeedUpgradeArmable,
  getComputeFieldEffectiveCap,
  getAutomationIntervalMaxLevel,
  getAutomationIntervalSeconds,
  getAutobuyerIntervalSeconds,
  isAutomationIntervalChainUnlocked,
  getLiveChallengeForAutomation,
  isChallengeCompleted,
  getAutomationIntervalUpgradeCost,
  isGlobalTickspeedAffordable,
  getIntroKilobyteConversionCost,
  getOverclockRequirement,
  getPrestigeDoublePpUpgradeCost,
  getPurchaseBlockSize,
  getScaleUpRequirement,
  getScaleUpTargetTier,
  getTierAffordableQuantity,
  getTierSpendableAmount,
  isComputeFlopsPageRevealed,
  isAutoMergeCloudsIntoDatacenterUnlockAvailable,
  isAutoMergeClustersIntoNetworkUnlockAvailable,
  isAutoMergeCoresIntoNodeUnlockAvailable,
  isAutoMergeDatacentersIntoSupercomputerUnlockAvailable,
  isAutoMergeFabricsIntoCloudUnlockAvailable,
  isAutoMergeGridsIntoFabricUnlockAvailable,
  isAutoMergeNetworksIntoGridUnlockAvailable,
  isAutoMergeNodesIntoClusterUnlockAvailable,
  isAutoMergeSupercomputersIntoMegacomputerUnlockAvailable,
  isComputeCoreConversionUnlocked,
  isComputeChargeAvailable,
  isProvisionDiskTurnAvailable,
  isGlobalTickspeedMultiplierUnlocked,
  isIntroConversionUnlocked,
  isMemoryCapacityUpgradeAvailable,
  isProductionFrozen,
  isTierUnlocked,
} from 'game/engine'
import { getDailyAttention } from 'game/dailyChallenges'

// Attention dots on AppNav — lit when a destination has a pending player action. Levels:
//   'high'   — time-sensitive / high-value (Memory full, full purchase level, Prestige freeze,
//              redeemable disk, combine ready) → larger emphasis dot
//   'normal' — other actionable cues (Upgrade Data Stream/Provision Disk, PP upgrades, merges, Scale Up, …)
//   false    — nothing pending
// Pure predicates over game state (`challenges` also reads the UTC date from `nowMs`, default Date.now()); the UI only renders the dot. Engine re-validates on click.

export const ATTENTION_HIGH = 'high'
export const ATTENTION_NORMAL = 'normal'

const lastTier = () => TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]

const COMPUTE_INSTANT_MERGE_BOUNDARIES = [
  { input: 'computeCores', output: 'computeNodes', auto: 'autoMergeCoresIntoNode' },
  { input: 'computeNodes', output: 'computeClusters', auto: 'autoMergeNodesIntoCluster' },
  { input: 'computeClusters', output: 'computeNetworks', auto: 'autoMergeClustersIntoNetwork' },
  { input: 'computeNetworks', output: 'computeGrids', auto: 'autoMergeNetworksIntoGrid' },
  { input: 'computeGrids', output: 'computeFabrics', auto: 'autoMergeGridsIntoFabric' },
  { input: 'computeFabrics', output: 'computeClouds', auto: 'autoMergeFabricsIntoCloud' },
  { input: 'computeClouds', output: 'computeDatacenters', auto: 'autoMergeCloudsIntoDatacenter' },
  { input: 'computeDatacenters', output: 'computeSupercomputers', auto: 'autoMergeDatacentersIntoSupercomputer' },
  { input: 'computeSupercomputers', output: 'computeMegacomputers', auto: 'autoMergeSupercomputersIntoMegacomputer' },
]

const COMPUTE_AUTO_MERGE_UNLOCKS = [
  isAutoMergeCoresIntoNodeUnlockAvailable,
  isAutoMergeNodesIntoClusterUnlockAvailable,
  isAutoMergeClustersIntoNetworkUnlockAvailable,
  isAutoMergeNetworksIntoGridUnlockAvailable,
  isAutoMergeGridsIntoFabricUnlockAvailable,
  isAutoMergeFabricsIntoCloudUnlockAvailable,
  isAutoMergeCloudsIntoDatacenterUnlockAvailable,
  isAutoMergeDatacentersIntoSupercomputerUnlockAvailable,
  isAutoMergeSupercomputersIntoMegacomputerUnlockAvailable,
]

// An automated boundary that can be charged right now (⚡ Charge: 8+ held, nothing running, output has room).
const hasChargeAvailable = state =>
  COMPUTE_INSTANT_MERGE_BOUNDARIES.some((_, index) => isComputeChargeAvailable(state, index))
// Not "full" for attention purposes while an Upgrade Data Stream runs — nothing is waiting on the player.
const isMemoryFull = state =>
  (state.intro?.bits ?? 0) >= (state.intro?.capacity ?? 0) && !state.intro?.capacityUpgradeQueued && !state.intro?.speedUpgradeQueued

const isCombineAvailable = state =>
  !(state.intro?.byteCreated ?? false) && (state.intro?.bits ?? 0) >= INTRO_BYTE_COMBINE_COST

const isTransferBlockAffordable = state =>
  isIntroConversionUnlocked(state) &&
  (state.intro?.bits ?? 0) >= getIntroKilobyteConversionCost(state)

// An automation that is unlocked, enabled and fires faster than once a second (upgrades included) handles its
// action itself, so its cue never lights a nav dot. Paused (toggled off) automations still qualify for the dot.
const FAST_AUTOMATION_SECONDS = 1
const GLOBAL_AUTOMATION_FLAGS = {
  speedUp: ['autoGlobalTickspeed', 'autoGlobalTickspeedEnabled'],
  scaleUp: ['autoScaleUp', 'autoScaleUpEnabled'],
  overclock: ['autoOverclock', 'autoOverclockEnabled'],
  purge: ['autoPurge', 'autoPurgeEnabled'],
}
const isGlobalAutomationFast = (state, key) => {
  const [unlockedField, enabledField] = GLOBAL_AUTOMATION_FLAGS[key]
  const unlocked = key === 'purge' ? (state[unlockedField] ?? null) !== null : (state[unlockedField] ?? false)
  return Boolean(unlocked) && (state[enabledField] ?? true) && getAutomationIntervalSeconds(state, key) < FAST_AUTOMATION_SECONDS
}
const isTierAutobuyerFast = (state, tierId) =>
  (state.autobuyers?.[tierId] ?? null) !== null &&
  (state.autobuyersEnabled?.[tierId] ?? true) &&
  getAutobuyerIntervalSeconds(state, tierId) < FAST_AUTOMATION_SECONDS

const pickLevel = (high, normal) => {
  if (high) return ATTENTION_HIGH
  if (normal) return ATTENTION_NORMAL
  return false
}

/** True when some unlocked tier can afford every remaining unit of its current purchase level. */
export const hasAffordableFullLevel = state => {
  if (isProductionFrozen(state)) return false
  const blockSize = getPurchaseBlockSize(state)
  return TIER_DEFINITIONS.some(tier => {
    if (!isTierUnlocked(state)(tier) || isTierAutobuyerFast(state, tier.id)) return false
    const level = state.purchaseLevels?.[tier.id] ?? 1
    const levelProgress = state.purchaseLevelProgress?.[tier.id] ?? 0
    const remaining = Math.max(0, blockSize - levelProgress)
    if (remaining <= 0) return false
    const affordable = getTierAffordableQuantity(
      tier,
      level,
      blockSize,
      levelProgress,
      getTierSpendableAmount(state, tier),
      Number.MAX_SAFE_INTEGER,
    )
    return affordable >= remaining
  })
}

export const hasAffordableGlobalTickspeed = state => {
  if (isProductionFrozen(state)) return false
  if (!isGlobalTickspeedMultiplierUnlocked(state) || isGlobalAutomationFast(state, 'speedUp')) return false
  return isGlobalTickspeedAffordable(state)
}

export const hasScaleUpAvailable = state => {
  if (isProductionFrozen(state) || isGlobalAutomationFast(state, 'scaleUp')) return false
  const tier = getScaleUpTargetTier(state)
  const completedLevels = Math.max(0, (state.purchaseLevels?.[tier.id] ?? 1) - 1)
  return completedLevels >= getScaleUpRequirement(state)
}

export const hasOverclockAvailable = state => {
  if (isProductionFrozen(state) || isGlobalAutomationFast(state, 'overclock')) return false
  const tier = lastTier()
  if (!isTierUnlocked(state)(tier)) return false
  const completedLevels = Math.max(0, (state.purchaseLevels?.[tier.id] ?? 1) - 1)
  return completedLevels >= getOverclockRequirement(state)
}

/** Frozen at the Purge threshold with no fast Auto Purge to clear it. */
export const hasPurgeAttention = state => isProductionFrozen(state) && !isGlobalAutomationFast(state, 'purge')

/** Byte Factory-view cues (buys, purge, Scale Up / Overclock, Money tickspeed). */
export const hasTiersGameAttention = state =>
  hasPurgeAttention(state) ||
  hasAffordableFullLevel(state) ||
  hasAffordableGlobalTickspeed(state) ||
  hasScaleUpAvailable(state) ||
  hasOverclockAvailable(state)

// The Perks page's tabs (see pages/PerksPage), grouped by feature: Automation = every unlocked
// automation's PP speed chain; Prestige = the speed bonus, Double PP and the playtime bonus.
// Pause/resume toggles are never "affordable".
const GLOBAL_AUTOMATION_KEYS = ['speedUp', 'scaleUp', 'restage', 'overclock', 'purge']

export const hasAffordableAutomationPerk = state => {
  if ((state.purge?.count ?? 0) < 1) return false
  if (isProductionFrozen(state)) return false
  const points = state.purge?.points ?? 0
  return GLOBAL_AUTOMATION_KEYS.some(key => {
    if (!isAutomationIntervalChainUnlocked(state, key)) return false
    // A live, uncompleted challenge gates the speed upgrade (buyAutomationIntervalUpgrade refuses it).
    const challenge = getLiveChallengeForAutomation('global', key)
    if (challenge && !isChallengeCompleted(state, challenge.id)) return false
    const level = state.automationIntervalLevels?.[key] ?? 0
    return level < getAutomationIntervalMaxLevel(key) && points >= getAutomationIntervalUpgradeCost(key, level)
  })
}

export const hasAffordablePrestigePerk = state => {
  if ((state.purge?.count ?? 0) < 1) return false
  const points = state.purge?.points ?? 0
  if (points >= getPrestigeDoublePpUpgradeCost(state.prestigeDoublePpLevel ?? 0)) return true
  if (!state.prestigeSpeedBonusUnlocked && points >= PRESTIGE_SPEED_BONUS_UNLOCK_COST) return true
  if (!state.cacheWarmUnlocked && points >= CACHE_WARM_UNLOCK_COST) return true
  const sleepCost = getSleepModeCapUpgradeCost(getSleepModeCapLevel(state))
  if (sleepCost !== null && points >= sleepCost) return true
  return !state.playtimeBonusUnlocked && points >= PLAYTIME_BONUS_UNLOCK_COST
}

export const hasAffordablePpUpgrade = state =>
  hasAffordableAutomationPerk(state) || hasAffordablePrestigePerk(state)

// PP purchases light the Perks nav item (perks), not Factory.
export const hasTiersAttention = state => hasTiersGameAttention(state)

export const getTiersAttentionLevel = state =>
  pickLevel(
    hasPurgeAttention(state) || hasAffordableFullLevel(state),
    hasTiersAttention(state),
  )

// Disk Fill is no longer a player action — Byte Foundry pulls a matching, clean-slate disk (or a
// level-1 tier's own pool cache) into a tier level fully automatically, every tick, with no click
// involved (see isDiskPullEligible/tickDiskPull/tickDiskLevelOneCachePull in engine.js). There is
// nothing left for a nav attention dot to point the player at for it, so Storage no longer
// contributes its own attention signal — Foundry's dot reflects only what's still genuinely
// player-actionable there (Combine, Provision Disk, Upgrade Data Stream, Memory full).
export const hasFoundryAttention = state =>
  isMemoryFull(state) ||
  isCombineAvailable(state) ||
  (isMemoryCapacityUpgradeAvailable(state) && !state.intro?.capacityUpgradeQueued && !state.intro?.speedUpgradeQueued) ||
  (isSpeedUpgradeArmable(state) && (state.intro?.bits ?? 0) >= getSpeedUpgradeCostBits(state.intro)) ||
  (isProvisionDiskTurnAvailable(state) && !state.intro?.diskBuildQueued) || // startable and not already armed
  isDiskSizeUnlockAvailable(state) ||
  isTransferBlockAffordable(state)

export const getFoundryAttentionLevel = state =>
  pickLevel(
    isMemoryFull(state) || isCombineAvailable(state),
    hasFoundryAttention(state),
  )

const hasInstantMergeAvailable = state =>
  COMPUTE_INSTANT_MERGE_BOUNDARIES.some(({ input, output, auto }) => {
    if (state.intro?.[auto]) return false
    const held = state.intro?.[input] ?? 0
    const out = state.intro?.[output] ?? 0
    // While charges still build the Charger they need no output room (see getChargerUnlockProgress).
    return held >= COMPUTE_MERGE_RATIO &&
      (getChargerUnlockProgress(state, auto) < COMPUTE_ENTITY_CAP || out < getComputeFieldEffectiveCap(state, output))
  })

export const hasComputeAttention = state => {
  if (!isComputeCoreConversionUnlocked(state)) return false
  // Only merging/charging and the Auto-charge unlock light Power's dot — Boost availability does not.
  return (
    hasInstantMergeAvailable(state) ||
    COMPUTE_AUTO_MERGE_UNLOCKS.some(fn => fn(state)) ||
    hasChargeAvailable(state)
  )
}

export const getComputeAttentionLevel = state => {
  if (!isComputeCoreConversionUnlocked(state)) return false
  return pickLevel(
    hasInstantMergeAvailable(state),
    hasComputeAttention(state),
  )
}

/** PP Compute (Flops) screen — any tier buyable with current spendable PP. */
export const hasAffordableComputeFlopsTier = state => {
  if (!isComputeFlopsPageRevealed(state)) return false
  return COMPUTE_FLOPS_TIER_DEFINITIONS.some(tier => canBuyComputeFlopsTier(state, tier.id))
}

export const getComputeFlopsAttentionLevel = state =>
  hasAffordableComputeFlopsTier(state) ? ATTENTION_NORMAL : false

/** Prefer the stronger of two attention levels. */
export const maxAttention = (a, b) => {
  if (a === ATTENTION_HIGH || b === ATTENTION_HIGH) return ATTENTION_HIGH
  if (a === ATTENTION_NORMAL || b === ATTENTION_NORMAL) return ATTENTION_NORMAL
  return false
}

/**
 * Map of AppNav page id → 'high' | 'normal' | false.
 * Storage's own disk arrays are continuous Foundry sections; Disk Fill/pull is fully automatic
 * (no click), so Foundry's own attention level already covers everything Storage-adjacent that's
 * still player-actionable (Provision Disk).
 */
export const getNavAttention = (state, nowMs = Date.now()) => ({
  game: getTiersAttentionLevel(state),
  foundry: getFoundryAttentionLevel(state),
  boosters: getComputeAttentionLevel(state),
  compute: getComputeFlopsAttentionLevel(state),
  perks: hasAffordablePpUpgrade(state) ? ATTENTION_NORMAL : false,
  challenges: getDailyAttention(state, nowMs),
})
