import { describe, expect, it } from 'vitest'
import fc from 'fast-check'
import * as boostEngine from 'game/engine'
import {
  getMoneyPerSecond,
  isCapacityUpgradeHeldForBitrate,
  restartPurge,
  isFirstFactoryRun,
  activateComputeBoost,
  detectAchievements,
  getChargerUnlockProgress,
  buyAutobuyerIntervalUpgrade,
  buyAutomationIntervalUpgrade,
  buyTierTickspeedIntervalUpgrade,
  getAutomationIntervalMaxLevel,
  getAutomationIntervalSeconds,
  getAutomationIntervalUpgradeCost,
  getTierTickspeedIntervalMaxLevel,
  getTierTickspeedIntervalSeconds,
  getTierTickspeedIntervalUpgradeCost,
  setAutoOverclockEnabled,
  getAutobuyerBulkExtraLevels,
  getAutobuyerBulkLevels,
  getAutobuyerIntervalMaxLevel,
  getAutobuyerSpeedUpgradeMaxLevel,
  getAutobuyerIntervalSeconds,
  getAutobuyerIntervalSecondsAtLevel,
  getAutobuyerIntervalUpgradeCost,
  isAnyComputeMergeInFlight,
  setDefaultComputeBoostType,
  setComputeAutoBoostEnabled,
  applyLoginAutoBoost,
  canBuyComputeFlopsTier,
  canForfeitComputeBoost,
  forfeitComputeBoost,
  getComputeMergeDurationSeconds,
  applyAutobuyerMilestones,
  applyOfflineProgress,
  buyGlobalTickspeedMultiplier,
  buyComputeFlopsTier,
  buyHyperscaler,
  buyPrestigeDoublePp,
  buyTickspeedMultiplier,
  buyTier,
  buyTierQuantity,
  buyTierMaxLevels,
  getTierMaxLevelsPreview,
  isBuyMaxUnlocked,
  repeatPurchaseMax,
  canActivateComputeBoost,
  canReclaimComputeBoost,
  canStackComputeBoost,
  combineIntroByte,
  getUnlockedDiskSteps,
  getPresentedDiskSize,
  isLowerDiskSizePending,
  tickAutoProvisionLowerDiskSizes,
  getLowerRebuildDiskSeconds,
  getLowerRebuildSummary,
  getProjectedPoolBandwidth,
  getDataStreamSpeedExponent,
  isAchievementEarned,
  isDiskSizeUnlockAvailable,
  unlockNextDiskSizeByFoundryReset,
  normalizePoolMemoryCapacity,
  consumeXpForLastTierTickspeed,
  convertIntroBitsToKilobytes,
  createInitialGameState,
  eraGame,
  enableAutoMergeClustersIntoNetwork,
  enableAutoMergeCloudsIntoDatacenter,
  enableAutoMergeCoresIntoNode,
  enableAutoMergeDatacentersIntoSupercomputer,
  enableAutoMergeFabricsIntoCloud,
  enableAutoMergeGridsIntoFabric,
  enableAutoMergeNetworksIntoGrid,
  enableAutoMergeNodesIntoCluster,
  enableAutoMergeSupercomputersIntoMegacomputer,
  getDataStreamSpeedBytesPerSecond,
  getIntroProductionRate,
  isEraEligible,
  isIntroConversionUnlocked,
  isStorageUnlocked,
  latchMainGameUnlocked,
  pickIntroCapacityMilestone, getNextIntroCapacity,
  isMemoryCapacityUpgradeArmable,
  areStoragePoolDisksFull,
  isStoragePoolProvisioningInProgress,
  isDataLakePoolDrainAvailable,
  tickDataLakePoolDrain,
  tickIntroProduction,
  tickCapacityUpgradeDrain,
  getTimedCapacityUpgradeCostBits,
  upgradePoolCapacity,
  queueIntroCapacityUpgrade,
  clearIntroCapacityUpgradeQueue,
  queueDiskBuild,
  clearDiskBuildQueue,
  tickQueuedDiskBuild,
  eraseAllComputeTokens,
  setAutobuyerEnabled,
  setAutoGlobalTickspeedEnabled,
  setAutoPurgeEnabled,
  setAutoScaleUpEnabled,
  setAutoXpTickspeedEnabled,
  setComputeFlopsAutobuyerEnabled,
  setTierTickspeedAutobuyerEnabled,
  formatAmount,
  formatBitsInNearestUnit,
  formatBytes,
  formatCurrency,
  formatDiskSize,
  formatDiskSizeInPoolUnit,
  formatDiskSizeStable,
  formatMemoryAmount,
  formatMemoryAmountStable,
  formatMoneyBalance,
  formatOfflineDuration,
  formatPoolBalance,
  formatPoolBalanceStable,
  getAutobuyerUnlockCost,
  getAutobuyerUnlockMilestone,
  getAutoPurgeAttemptRate,
  getGlobalAutomationUnlockMilestone,
  getComputeBoostCoveredTierCount,
  getComputeBoostPoolMultiplier,
  getComputeBoostMultiplier,
  getComputeBoostTierDurationSeconds,
  getComputeBoostTierMultiplier,
  getCostEpochExponent,
  getDiskCost,
  getDiskProvisionPassesCollected,
  getDiskProvisionPassesRequired,
  getDiskLadderSizeBits,
  getNextDiskLadderSize,
  canDiskSizeFeedWriteCache,
  getDiskRedeemTierName,
  getDiskSize,
  getPoolIndexForDiskSize,
  getStoragePoolCount,
  getNextSiDoubledValue,
  getStoragePoolBandwidth,
  getUnusedComputeBoostStacks,
  getPoolAvailableFillRate,
  getDataStreamDeliveredRate,
  getRunningUpgradeDraw,
  getStoragePoolCapacity,
  getUnlockedStoragePoolCount,
  getVisibleStoragePoolCount,
  getFillMultiplierPercent,
  getFillCurveSeconds,
  getFillCurveDelta,
  getDataStreamFillFraction,
  getDataStreamBaseMultiplierPercent,
  getDataStreamMultiplierPercent,
  getDataStreamEffectMultiplier,
  getPoolBufferFillFraction,
  getPoolBaseMultiplierPercent,
  getPoolTapBonusPercent,
  getPoolMultiplierPercent,
  getPoolEffectMultiplier,
  tapPoolBuffer,
  tickFillMultiplierDecay,
  getPoolCapacityUnlockThresholdBits,
  isStoragePoolUnlocked,
  isStoragePoolFullyBuilt,
  getPoolCacheReservationBits,
  getDiskSizesToShow,
  getRelevantDiskSizesForFoundry,
  getEffectiveTierTickSpeedSeconds,
  getEonsAwarded,
  getFlopsAutobuyerUnlockEra,
  getHyperscalerFlopsBoostRate,
  buyEonUpgrade,
  isAutoPurgeReady,
  setAutoPurgeSetting,
  getAutoPurgeSettings,
  canBuyEonUpgrade,
  getEonUpgradeCost,
  getEonUpgradeLevel,
  buyAutoHyperscaler,
  setAutoHyperscalerEnabled,
  tickAutoHyperscaler,
  tickComputeFlops as tickComputeFlopsForKernels,
  getComputeFlopsTierProductionMultiplier,
  getGlobalTickspeedMultiplierCost,
  getGlobalTickspeedProductionMultiplier,
  getIntroKilobyteConversionCost,
  getLastTierXpTickspeedMinConsumption,
  getLastTierXpTickspeedMultiplier,
  getMemoryUnit,
  getMoneyExponent,
  getXpMilestoneExponent,
  getOfflineEffectiveSeconds,
  getOfflineRewardBonusSeconds,
  applyOfflineRewardBonus,
  getOverclockMultiplier,
  getOverclockLevel,
  getOverclockRequirement,
  getPrestigeDoublePpUpgradeCost,
  getPrestigePointsAwarded,
  getPrestigePowersPerPp,
  getPrestigePpPerPower,
  getPrestigeProductionMultiplier,
  buyPrestigeSpeedBonus,
  getPlaytimeProductionMultiplier,
  buyPlaytimeBonus,
  recordRapidClick,
  resetRapidClicks,
  withRapidClickBest,
  buyCacheWarm,
  applyCacheWarm,
  getCacheWarmTier,
  buySleepModeCapUpgrade,
  getMaxOfflineSeconds,
  isSleepModeCapRaisable,
  getSleepModeCapLevel,
  getSleepModeCapUpgradeCost,
  addActivePlaySeconds,
  getPurgePercent,
  getNextBytePowerProgressFraction,
  getCostScaledBytePowerFraction,
  getBarScaleCostBits,
  getPurchaseBlockSize,
  getPurchaseMilestoneMultiplier,
  getTierTickspeedAutobuyerMilestone,
  getScaleUpMultiplier,
  getScaleUpRequirement,
  getScaleUpTargetTier,
  getTierScaleUpMultiplier,
  getTickspeedMultiplierBaseCost,
  getTickspeedMultiplierCost,
  getTickspeedMultiplierRequirement,
  getTickspeedMultiplierSpend,
  getTickspeedProductionMultiplier,
  getTierAffordableQuantity,
  getTierBulkQuantity,
  getTierCost,
  getTierCostExponent,
  getTierProductionProgressPercent,
  getTierPurchasedCount,
  getTierQuantityCost,
  getTierSpendableAmount,
  isAutoMergeClustersIntoNetworkUnlockAvailable,
  isAutoMergeCloudsIntoDatacenterUnlockAvailable,
  isAutoMergeCoresIntoNodeUnlockAvailable,
  isAutoMergeDatacentersIntoSupercomputerUnlockAvailable,
  isAutoMergeFabricsIntoCloudUnlockAvailable,
  isAutoMergeGridsIntoFabricUnlockAvailable,
  isAutoMergeNetworksIntoGridUnlockAvailable,
  isAutoMergeNodesIntoClusterUnlockAvailable,
  isAutoMergeSupercomputersIntoMegacomputerUnlockAvailable,
  isComputeBoostTurnAvailable,
  isComputeCloudsMergeStartAvailable,
  isComputeClustersMergeStartAvailable,
  isComputeCoreConversionUnlocked,
  isComputeCoresMergeStartAvailable,
  isComputeMergeStartAvailableAtBoundary,
  isComputeDatacentersMergeStartAvailable,
  isComputeFabricsMergeStartAvailable,
  isComputeGridsMergeStartAvailable,
  isComputeNetworksMergeStartAvailable,
  isComputeNodesMergeStartAvailable,
  isComputeSupercomputersMergeStartAvailable,
  isComputeUpgradeAvailable,
  isComputeUpgradeTurnAvailable,
  isProvisionDiskAvailable,
  isDiskLadderExhaustedForActivePools,
  isProvisionDiskTurnAvailable,
  isDiskFillAvailable,
  isDiskPullEligible,
  isDiskRedeemable,
  isDiskStrandedByAdvancedTier,
  isGlobalTickspeedMultiplierUnlocked,
  isLastTierTickspeedXpUnlocked,
  isMemoryCapacityAtCap,
  isMemoryCapacityUpgradeAvailable,
  isPoolCapacityUpgradeAvailable,
  isProductionFrozen,
  isOverflowModeUnlocked,
  isTierUnlocked,
  TIER_UNLOCK_PREV_LEVEL_REQUIREMENT,
  captureFoundryUpgradeCaps,
  mergeComputeClustersIntoNetwork,
  mergeFoundryUpgradeCaps,
  mergeComputeCloudsIntoDatacenter,
  mergeComputeCoresIntoNode,
  mergeComputeDatacentersIntoSupercomputer,
  mergeComputeFabricsIntoCloud,
  mergeComputeGridsIntoFabric,
  mergeComputeNetworksIntoGrid,
  mergeComputeNodesIntoCluster,
  mergeComputeSupercomputersIntoMegacomputer,
  overclockGame,
  pinMuseumEntry,
  reclaimComputeBoost,
  purgeGame,
  resetByteFoundry,
  scaleUpGame,
  stackComputeBoost,
  startComputeCloudsMerge,
  startComputeClustersMerge,
  startComputeCoresMerge,
  startComputeDatacentersMerge,
  startComputeFabricsMerge,
  startComputeGridsMerge,
  startComputeNetworksMerge,
  startComputeNodesMerge,
  startComputeSupercomputersMerge,
  provisionDisk,
  tapIntroBit,
  tickFoundryResetConvenience,
  tickAutoMergeClustersIntoNetwork,
  unpinMuseumEntry,
  tickAutoMergeCloudsIntoDatacenter,
  tickAutoMergeCoresIntoNode,
  startComputeCharge,
  tickComputeCharges,
  isComputeChargeAvailable,
  isComputeCharging,
  getComputeChargeTransfers,
  tickAutoMergeDatacentersIntoSupercomputer,
  tickAutoMergeFabricsIntoCloud,
  tickAutoMergeGridsIntoFabric,
  tickAutoMergeNetworksIntoGrid,
  tickAutoMergeNodesIntoCluster,
  tickAutoMergeSupercomputersIntoMegacomputer,
  tickComputeBoost,
  tickDiskAutoFill,
  tickDiskPull,
  tickDiskLevelOneCachePull,
  tickProvisionDisk,
  tickDiskWriteCache,
  expediteDiskFill,
  isDiskFillExpediteAvailable,
  getDiskReadCacheFlush,
  getDiskReadCacheFlushSeconds,
  doubleDataLakeCapacity,
  getDataLakeCapacity,
  getDataLakeCapacityDoublingCost,
  getDataLakeCapacityLevel,
  getDataLakeDiskCounts,
  getDataLakeDiskSlotCounts,
  getDataLakeFillBits,
  getDataLakeCurrentDiskFillFraction,
  getDataLakeOverflowRatePercent,
  getReclamationLevel,
  isBitrateSyncedToCapacity,
  settleObsoleteSpeedUpgrade,
  getSpeedBasisBits,
  isDataLakeCapacityDoublingAvailable,
  isDataLakeCapacityDoublingTurnAvailable,
  isDataLakeCapacityMaxed,
  isDataLakeBoosterUnlocked,
  isDataLakePoolReady,
  isDataLakeManualFillAvailable,
  fillDataLakeManually,
  isDataLakeAutoConvertActive,
  isDataLakeAutoConvertStartAvailable,
  isBoosterPurchaseAvailable,
  isBoosterEntityAtCap,
  buyBooster,
  startDataLakeAutoConvert,
  tickDataLakeAutoConvert,
  isDataLakeBoosterAuto,
  isStoragePoolFlushAvailable,
  isLaterPoolProvisioningLocked,
  isStoragePoolRebuilding,
  flushStoragePool,
  getPoolFlushRecovery,
  tickPoolResetReprovision,
  isComputeEntityAutoMergeUnlocked,
  getComputeReserveHeld,
  getDataLakeTierIndex,
  getDataLakeSubSize,
  getDataLakeUnitBits,
  getDataLakeDepositedUnits,
  getDataLakeSpendableUnits,
  getDataLakeBalanceUnits,
  getDataLakeBoosterProgressPercent,
  getDataLakeNextTransferTarget,
  getDataLakeTransfer,
  getDataLakeReachableUnits,
  getDataLakeRepresentableUnits,
  isDataLakeBufferFull,
  isDataLakeBoosterCostReachable,
  tickDataLakeTransfers,
  getDataLakeTier,
  getPoolBufferCapacity,
  getPoolBufferBits,
  tickPoolBufferFill,
  getBoosterPurchaseCost,
  getDiskLadderStep,
  getDiskWriteCacheMerge,
  getDiskWriteCacheSegmentFill,
  getDiskWriteCacheFlushFill,
  isDiskReadCacheFlushPaused,
  isDiskWriteCacheCollectPaused,
  mergeRunPeaks,
  tickGame,
  getLastTierLevelCreditIntervalSeconds,
  tickIntroAutoInvest,
  isSpeedUpgradeArmable,
  upgradePoolSpeed,
  getSpeedUpgradeCostBits,
  queueIntroSpeedUpgrade,
  tickSpeedUpgradeDrain,
  isProvisionDiskInProgress,
  getPoolTapMultiplier,
  getDataStreamTapMultiplier,
} from './engine'
import { BUY_MAX_RUSH_CLICKS, BUY_MAX_RUSH_WINDOW_MS, CACHE_WARM_UNLOCK_COST, AUTOBUYER_BULK_MAX_EXTRA_LEVELS, ACHIEVEMENT_DEFINITIONS, CHALLENGE_DEFINITIONS, BITS_PER_BYTE, BYTES_ID, COMPUTE_BOOST_MAX_STACKS, COMPUTE_BOOST_PRESETS, COMPUTE_CORES_PER_NODE, COMPUTE_ENTITY_CAP, COMPUTE_ENTITY_AUTO_MERGE_CAP, CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER, CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER, COMPUTE_FLOPS_TIER_DEFINITIONS, COMPUTE_MERGE_RATIO, DATA_LAKE_SUB_SIZES, DATA_STREAM_SPEED_EXPONENT_BASE, DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED, COMPUTE_MERGE_BOUNDARIES, COMPUTE_MERGE_RESERVE_CAP, DATA_LAKE_CAPACITY_MAX_LEVEL, DATA_LAKE_OVERFLOW_MAX_PERCENT, DATA_LAKE_OVERFLOW_MIN_PERCENT, DATA_LAKE_TIER_COUNT, DEFAULT_PURCHASE_BLOCK_SIZE, DISK_ARRAY_LADDER_CAP, DISK_BUILD_COST_MULTIPLIER, DISK_CACHE_BLOCK_COUNT, DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER, DISK_LADDER_BASE_SIZE_BITS, DISK_LADDER_SIZE_MULTIPLIER, ERA_ELIGIBILITY_PP, FILL_MULTIPLIER_TAP_BONUS_PERCENT, FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT, FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND, getTierBaseTickSpeedSeconds, GOOGOL, INTRO_BITS_PER_KILOBYTE_CONVERSION, INTRO_BYTE_COMBINE_COST, INTRO_CAPACITY_CAP_BITS, INTRO_CAPACITY_DOUBLING_STEP, INTRO_OPENING_CAPACITY_STEP,  INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, INTRO_DISK_UNLOCK_CAPACITY, INTRO_STARTING_CAPACITY, LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR, MEMORY_BINARY_UNIT_STEP, MAX_OFFLINE_SECONDS, getStoragePoolMemoryBounds, MONEY_ID, MUSEUM_PIN_CAP, OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS, PURGE_THRESHOLD, TICK_RATE_MS, TIER_DEFINITIONS } from './layers'

// Seeds intro.unlockedDiskSteps high enough that the Foundry-reset disk-size gate never clamps the ladder.
const ALL_DISK_STEPS_UNLOCKED = DATA_LAKE_TIER_COUNT * DATA_LAKE_SUB_SIZES.length
// Default (first-disk-size) Data Stream Speed exponent; tests that unlock more disk sizes read getDataStreamSpeedExponent instead.
const DATA_STREAM_SPEED_EXPONENT = DATA_STREAM_SPEED_EXPONENT_BASE
// Speed basis (bits) whose raw Data Stream rate is at least `bytesPerSec` — keeps fixtures valid if DATA_STREAM_SPEED_EXPONENT changes.
const basisBitsForRawRate = bytesPerSec => Math.ceil(bytesPerSec ** (1 / DATA_STREAM_SPEED_EXPONENT) * BITS_PER_BYTE)

// ─── helpers ────────────────────────────────────────────────────────────────

const withMoney = (state, amount) => ({
  ...state,
  resources: { ...state.resources, [MONEY_ID]: amount },
})

// Bytes and Bits are one pool (MONEY_ID) — 8 Bits per Byte.
const bytesOf = state => (state.resources[MONEY_ID] ?? 0) / BITS_PER_BYTE
const withBytes = (state, amount) => ({
  ...state,
  resources: { ...state.resources, [MONEY_ID]: amount * BITS_PER_BYTE },
})

const withResource = (state, resourceId, amount) => ({
  ...state,
  resources: { ...state.resources, [resourceId]: amount },
})

const withOwned = (state, tierId, count) => ({
  ...state,
  owned: { ...state.owned, [tierId]: count },
})

const withPurchased = (state, tierId, count) => ({
  ...state,
  purchased: { ...state.purchased, [tierId]: count },
})

const withPurchaseLevel = (state, tierId, level) => ({
  ...state,
  purchaseLevels: { ...state.purchaseLevels, [tierId]: level },
})

const withPurchaseLevelProgress = (state, tierId, progress) => ({
  ...state,
  purchaseLevelProgress: { ...state.purchaseLevelProgress, [tierId]: progress },
})

const withXP = (state, xp) => ({
  ...state,
  purge: { ...state.purge, xp },
})

const withAutobuyer = (state, tierId, level = 1) => ({
  ...state,
  autobuyers: { ...state.autobuyers, [tierId]: level },
})

const withTickspeedLevel = (state, tierId, level) => ({
  ...state,
  tickspeedLevels: { ...state.tickspeedLevels, [tierId]: level },
})

const withPrestigePoints = (state, points) => ({
  ...state,
  purge: { ...state.purge, points },
})

// DeGoogol needs Auto-Prestige upgraded to <= 1 s (level 66+ of the 1024 s base × 0.9 chain).
const withOverflowMode = (state, level = 70) => ({
  ...state,
  autoPurge: 1,
  automationIntervalLevels: { ...(state.automationIntervalLevels ?? {}), purge: level },
})

const withPurgeCount = (state, count) => ({
  ...state,
  purge: { ...state.purge, count },
})

const withTierTickspeedAutobuyer = (state, tierId, active = true) => ({
  ...state,
  tierTickspeedAutobuyer: { ...state.tierTickspeedAutobuyer, [tierId]: active },
})

const withAutobuyerEnabled = (state, tierId, enabled) => ({
  ...state,
  autobuyersEnabled: { ...state.autobuyersEnabled, [tierId]: enabled },
})

const withTierTickspeedAutobuyerEnabled = (state, tierId, enabled) => ({
  ...state,
  tierTickspeedAutobuyerEnabled: { ...state.tierTickspeedAutobuyerEnabled, [tierId]: enabled },
})

const withAutoPurge = (state, level = 1) => ({
  ...state,
  autoPurge: level,
})

const withAutoPurgeBudget = (state, budget) => ({
  ...state,
  autoPurgeAttemptBudget: budget,
})

const withGlobalTickspeedMultiplier = (state, level = 1) => ({
  ...state,
  globalTickspeedMultiplier: level,
})

// Bought speed bonus with a Purge count (default 100 → ×11).
const withPrestigeSpeedBonusUnlocked = (state, count = 100) => ({
  ...state,
  prestigeSpeedBonusUnlocked: true,
  purge: { ...state.purge, count },
})

const withScaleUpCount = (state, count) => ({
  ...state,
  scaleUpCount: count,
  scaleUpTierCounts: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, count])),
})

const withOverclockLevel = (state, level) => ({
  ...state,
  overclockLastClaimCompletedLevels: level,
})

const withAutoScaleUp = (state, active = true) => ({
  ...state,
  autoScaleUp: active,
})

const withAutoGlobalTickspeed = (state, active = true) => ({
  ...state,
  autoGlobalTickspeed: active,
})

const withAutoScaleUpEnabled = (state, enabled) => ({
  ...state,
  autoScaleUpEnabled: enabled,
})

const withAutoGlobalTickspeedEnabled = (state, enabled) => ({
  ...state,
  autoGlobalTickspeedEnabled: enabled,
})

const withAutoPurgeEnabled = (state, enabled) => ({
  ...state,
  autoPurgeEnabled: enabled,
})

// The XP-funded last-tier boost unlocks once the last tier's first Scale Up lands (see
// isLastTierTickspeedXpUnlocked) — this helper expresses exactly that condition, not a proxy.
// consumeXpForLastTierTickspeed also requires the last tier to currently own at least 1 (see its
// own guard in engine.js — spending XP to speed up a tier with nothing left to speed up would
// just wipe every other tier for no benefit), so this helper also raises owned to at least 1 if
// it isn't already there, without clobbering a test's own higher value for it.
const withLastTierTickspeedXpUnlocked = (state, unlocked = true) => ({
  ...state,
  scaleUpTierCounts: {
    ...state.scaleUpTierCounts,
    [lastTier.id]: unlocked ? Math.max(state.scaleUpTierCounts?.[lastTier.id] ?? 0, 1) : 0,
  },
  owned: unlocked
    ? { ...state.owned, [lastTier.id]: Math.max(state.owned?.[lastTier.id] ?? 0, 1) }
    : state.owned,
})

const withLastTierXpConsumed = (state, amount) => ({
  ...state,
  lastTierXpConsumed: amount,
})

const withEverUnlockedTierIds = (state, tierId, unlocked = true) => ({
  ...state,
  everUnlockedTierIds: { ...state.everUnlockedTierIds, [tierId]: unlocked },
})

const withIntro = (state, overrides) => ({
  ...state,
  intro: { ...state.intro, ...overrides },
})

// Seeds a size's own POOL buffer directly (see intro.poolBuffers) — the currency Provision
// Disk/the cache fill-from-Memory pass now spend from exclusively, since tickPoolBufferFill's own
// bandwidth-throttled top-up from intro.bits isn't in play for tests isolating a different
// mechanic. Defaults to pool 1 (FIRST_DISK_SIZE's own pool) when no poolIndex is passed.
const withPoolBuffer = (state, bits, poolIndex = 1) =>
  withIntro(state, { poolBuffers: { ...state.intro.poolBuffers, [poolIndex]: bits } })

// Drops the given top-level keys from state entirely (rather than setting them to null/undefined)
// — used to simulate a state object that predates a field's introduction, exercising this file's
// many `?.`/`??` defensive fallbacks (see engine.js) that a value merely being falsy/0 doesn't.
const omit = (state, ...keys) => {
  const copy = { ...state }
  keys.forEach(key => delete copy[key])
  return copy
}

// TIER_DEFINITIONS[0] ('Kilobytes') costs Bits but produces Bytes — the Factory's byte-scale
// output currency. TIER_DEFINITIONS[1] ('Megabytes') is the first tier that needs unlocking (a full
// purchase block of Kilobytes owned) and produces Kilobytes.
const tensTier = TIER_DEFINITIONS[0]
const thousandsTier = TIER_DEFINITIONS[1]

// ─── createInitialGameState ─────────────────────────────────────────────────

describe('createInitialGameState', () => {
  it('starts with MONEY_STARTING_AMOUNT money', () => {
    const state = createInitialGameState()
    expect(state.resources[MONEY_ID]).toBe(1)
  })

  it('initialises all tiers with owned = 0', () => {
    const state = createInitialGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(state.owned[tier.id]).toBe(0)
    })
  })

  it('initialises all tiers with purchased = 0', () => {
    const state = createInitialGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(state.purchased[tier.id]).toBe(0)
    })
  })

  it('initialises all autobuyers as null (locked)', () => {
    const state = createInitialGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(state.autobuyers[tier.id]).toBeNull()
    })
  })

  it('initialises all tiers with autobuyersEnabled/tierTickspeedAutobuyerEnabled = true', () => {
    const state = createInitialGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(state.autobuyersEnabled[tier.id]).toBe(true)
      expect(state.tierTickspeedAutobuyerEnabled[tier.id]).toBe(true)
    })
  })

  it('initialises every tier\'s tickspeed level at the baseline (1), independent of autobuyer unlock', () => {
    const state = createInitialGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(state.tickspeedLevels[tier.id]).toBe(1)
    })
  })

  it('initialises all autobuyer attempt budgets to 0', () => {
    const state = createInitialGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(state.autobuyerAttemptBudgets[tier.id]).toBe(0)
    })
  })

  it('initialises all tier production accumulators to 0', () => {
    const state = createInitialGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(state.tierProductionAccumulators[tier.id]).toBe(0)
    })
  })

  it('starts at prestige count 0 with 0 points and 0 XP', () => {
    const { purge } = createInitialGameState()
    expect(purge.count).toBe(0)
    expect(purge.points).toBe(0)
    expect(purge.xp).toBe(0)
  })

  it('initialises autoPurge to null (not yet bought) and its attempt budget to 0', () => {
    const state = createInitialGameState()
    expect(state.autoPurge).toBeNull()
    expect(state.autoPurgeAttemptBudget).toBe(0)
  })

  it('initialises scaleUpCount to 0', () => {
    const state = createInitialGameState()
    expect(state.scaleUpCount).toBe(0)
  })

  it('initialises autoScaleUp to false', () => {
    const state = createInitialGameState()
    expect(state.autoScaleUp).toBe(false)
  })

  it('initialises the three global automations\' enabled (pause/resume) flags to true', () => {
    const state = createInitialGameState()
    expect(state.autoScaleUpEnabled).toBe(true)
    expect(state.autoGlobalTickspeedEnabled).toBe(true)
    expect(state.autoPurgeEnabled).toBe(true)
  })

  it('initialises with the last tier\'s XP tickspeed mechanic disengaged and lastTierXpConsumed at 0', () => {
    const state = createInitialGameState()
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(false)
    expect(state.lastTierXpConsumed).toBe(0)
  })

  it('initialises everUnlockedTierIds with only the first tier true', () => {
    const state = createInitialGameState()
    expect(state.everUnlockedTierIds[TIER_DEFINITIONS[0].id]).toBe(true)
    TIER_DEFINITIONS.slice(1).forEach(tier => {
      expect(state.everUnlockedTierIds[tier.id]).toBe(false)
    })
  })

  it('initialises all non-money resources to 0', () => {
    const state = createInitialGameState()
    TIER_DEFINITIONS.forEach(tier => {
      if (tier.producesResourceId !== MONEY_ID && tier.producesResourceId !== BYTES_ID) {
        expect(state.resources[tier.producesResourceId]).toBe(0)
      }
    })
    // Bytes and Bits are one pool — there is no separate Bytes resource.
    expect(state.resources[BYTES_ID]).toBeUndefined()
  })
})

// ─── Byte Foundry intro ────────────────────────────────────────────────────────

describe('getIntroProductionRate / getDataStreamSpeedBytesPerSecond', () => {
  it('derives Speed from Capacity — 1 bit/s on a brand-new save, 8 bits/s (1 B/s) at full gain', () => {
    const { intro } = createInitialGameState()
    expect(intro.capacity).toBe(8)
    expect(getDataStreamSpeedBytesPerSecond(intro.capacity)).toBe(1)
    expect(getIntroProductionRate(intro)).toBe(1)
    expect(getIntroProductionRate({ ...intro, bitrateGainLevel: 3 })).toBe(8)
    expect(getIntroProductionRate({ ...intro, bitrateGainLevel: undefined })).toBe(8)
  })

  it.each([
    [1, 1],
    [1024, 2 ** (10 * DATA_STREAM_SPEED_EXPONENT)],
    [64 * 1024, 2 ** (16 * DATA_STREAM_SPEED_EXPONENT)],
    [1024 * 1024, 2 ** (20 * DATA_STREAM_SPEED_EXPONENT)],
    [2 ** 30, 2 ** (30 * DATA_STREAM_SPEED_EXPONENT)],
  ])('Speed at %i Bytes basis is basis^DATA_STREAM_SPEED_EXPONENT B/s (%d)', (basisBytes, expectedSpeed) => {
    expect(getDataStreamSpeedBytesPerSecond(basisBytes * BITS_PER_BYTE)).toBeCloseTo(expectedSpeed, 6)
  })

  it('grows by x2^DATA_STREAM_SPEED_EXPONENT (about x1.74) per basis doubling', () => {
    const rate64 = getDataStreamSpeedBytesPerSecond(64 * 1024 * BITS_PER_BYTE)
    const rate128 = getDataStreamSpeedBytesPerSecond(128 * 1024 * BITS_PER_BYTE)
    expect(rate128 / rate64).toBeCloseTo(2 ** DATA_STREAM_SPEED_EXPONENT, 9)
  })

  it('expresses the derived Speed in bits/sec through getIntroProductionRate', () => {
    expect(getIntroProductionRate({ capacity: 1024 * BITS_PER_BYTE })).toBeCloseTo(2 ** (10 * DATA_STREAM_SPEED_EXPONENT) * BITS_PER_BYTE, 6)
    // The Speed basis, when present, wins over Capacity.
    expect(getIntroProductionRate({ capacity: 1024 * BITS_PER_BYTE, speedCapacity: 8 })).toBe(8)
  })

  it('returns 0 for a missing/non-positive capacity (defensive)', () => {
    expect(getDataStreamSpeedBytesPerSecond(0)).toBe(0)
    expect(getIntroProductionRate({})).toBe(0)
  })
})

describe('tapIntroBit', () => {
  it('credits a second of base production on a rebuild below the Storage threshold', () => {
    // 512-Byte capacity (4,096 bits) derives a 512^DATA_STREAM_SPEED_EXPONENT B/s Speed (about 108 B/s =
    // 861 bits/sec at 0.75) — still below the Storage-pool reveal threshold, so the tap credits bits directly.
    const state = withIntro(createInitialGameState(), { capacity: 4096, byteCreated: true, mainGameUnlocked: true, bitrateGainLevel: 3 })
    const after = tapIntroBit(state)
    expect(after.intro.bits).toBe(Math.floor(getIntroProductionRate(state.intro)))
    expect(after.intro.bits).toBeCloseTo(Math.floor(512 ** DATA_STREAM_SPEED_EXPONENT * BITS_PER_BYTE), 0)
  })

  it('credits one bit per ping until Compile', () => {
    const state = createInitialGameState()
    const after = tapIntroBit(state)
    expect(after.intro.bits).toBe(1)
  })

  it('caps at capacity rather than overshooting', () => {
    const state = withIntro(createInitialGameState(), { bits: 7, capacity: 8 })
    const after = tapIntroBit(state)
    expect(after.intro.bits).toBe(8)
  })

  it('is a no-op once already full', () => {
    const state = withIntro(createInitialGameState(), { bits: 8, capacity: 8 })
    expect(tapIntroBit(state)).toBe(state)
  })

  it('keeps working after mainGameUnlocked — nothing about tapping ever freezes', () => {
    const state = withIntro(createInitialGameState(), { mainGameUnlocked: true, byteCreated: true, bits: 0, capacity: 8, bitrateGainLevel: 3 })
    const after = tapIntroBit(state)
    expect(after.intro.bits).toBe(8)
  })

  it('once Storage pools are revealed at 1 KiB, replaces the direct bit-credit effect with a decaying Data Stream multiplier bonus instead', () => {
    // capacity clears getPoolCapacityUnlockThresholdBits(1) (8,192 bits = 1 KiB) — pool 1 is
    // "revealed" (getVisibleStoragePoolCount >= 1) the moment this threshold is crossed,
    // independent of disk-build progress (pool 1 is always structurally unlocked).
    const state = withIntro(createInitialGameState(), { bits: 100, capacity: 10_000, byteCreated: true })
    expect(getVisibleStoragePoolCount(state)).toBeGreaterThanOrEqual(1)
    const after = tapIntroBit(state)
    expect(after.intro.bits).toBe(100) // no direct bit credit in this mode
    expect(after.intro.dataStreamTapBonusPercent).toBe(FILL_MULTIPLIER_TAP_BONUS_PERCENT)
  })

  it('stacks the Data Stream tap bonus across repeated taps once Storage pools are revealed', () => {
    const state = withIntro(createInitialGameState(), { bits: 100, capacity: 10_000, byteCreated: true })
    const after = tapIntroBit(tapIntroBit(state))
    expect(after.intro.dataStreamTapBonusPercent).toBe(FILL_MULTIPLIER_TAP_BONUS_PERCENT * 2)
  })

  it('still grants the bonus on a full Buffer in the post-reveal tap mode (it speeds consumers)', () => {
    const state = withIntro(createInitialGameState(), { bits: 10_000, capacity: 10_000, byteCreated: true })
    const after = tapIntroBit(state)
    expect(after.intro.dataStreamTapBonusPercent).toBe(FILL_MULTIPLIER_TAP_BONUS_PERCENT)
    expect(after.intro.bits).toBe(10_000)
  })

  it('is a no-op once the stored tap bonus is already at FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT', () => {
    // The bonus is its own 0..100 value — a tap has nothing left to add once it caps out,
    // regardless of the fill-based base reading.
    const state = withIntro(createInitialGameState(), {
      bits: 0, capacity: 10_000, byteCreated: true,
      dataStreamTapBonusPercent: FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT,
    })
    expect(tapIntroBit(state)).toBe(state)
  })

  it('clamps the stored bonus to its own 0..100 cap, independent of the fill-based base', () => {
    const state = withIntro(createInitialGameState(), {
      bits: 0, capacity: 10_000, byteCreated: true,
      dataStreamTapBonusPercent: FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT - 2,
    })
    const after = tapIntroBit(state)
    expect(after.intro.dataStreamTapBonusPercent).toBe(FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT)
    expect(getDataStreamTapMultiplier(after.intro)).toBe(2)
  })
})

describe('fill-based Speed/Bandwidth multiplier (FILL_MULTIPLIER_* in layers.js)', () => {
  describe('getFillMultiplierPercent', () => {
    it('uses the selected multiplier when empty', () => {
      expect(getFillMultiplierPercent(0, 3)).toBe(300)
    })

    it('is exactly 100 at 50% full', () => {
      expect(getFillMultiplierPercent(0.5)).toBe(100)
    })

    it('uses the reciprocal when full', () => {
      expect(getFillMultiplierPercent(1, 2)).toBe(50)
    })

    it('clamps a defensively out-of-range fraction', () => {
      expect(getFillMultiplierPercent(-1, 2)).toBe(200)
      expect(getFillMultiplierPercent(2, 2)).toBe(50)
    })

    it('getFillCurveDelta and getFillCurveSeconds invert each other', () => {
      const cap = 1000
      const rate = 10
      const start = 100
      const dt = getFillCurveSeconds(start, 400, cap, rate, 3)
      expect(dt).toBeGreaterThan(0)
      expect(start + getFillCurveDelta(start, cap, rate, dt, 3)).toBeCloseTo(400, 6)
      expect(getFillCurveSeconds(cap, cap, cap, rate)).toBeNull()
      expect(getFillCurveDelta(cap, cap, rate, 1)).toBe(0)
    })
  })

  describe('Data Stream multiplier', () => {
    it('getDataStreamFillFraction reads bits over capacity, clamped at 1', () => {
      expect(getDataStreamFillFraction({ bits: 25, capacity: 100 })).toBeCloseTo(0.25)
      expect(getDataStreamFillFraction({ bits: 200, capacity: 100 })).toBe(1)
      expect(getDataStreamFillFraction({ bits: 0, capacity: 0 })).toBe(0)
    })

    it('keeps the fill-curve percentage separate from the Data Stream Ping bonus', () => {
      const intro = { bits: 50, capacity: 100, dataStreamTapBonusPercent: 5 }
      expect(getDataStreamBaseMultiplierPercent(intro)).toBe(100)
      expect(getDataStreamMultiplierPercent(intro)).toBe(100)
      expect(getDataStreamEffectMultiplier(intro)).toBeCloseTo(1)
      expect(getDataStreamTapMultiplier(intro)).toBeCloseTo(1.05)
      expect(getDataStreamTapMultiplier({})).toBe(1)
    })

    it('the Data Stream Ping bonus doubles production at 100% without changing base Bitrate', () => {
      const base = withIntro(createInitialGameState(), { byteCreated: true, bits: 0, capacity: 1_000_000 })
      const tapped = withIntro(base, { dataStreamTapBonusPercent: 100 })
      const elapsed = 84 / getIntroProductionRate(base.intro)
      expect(tickIntroProduction(elapsed)(base).intro.bits).toBe(80)
      expect(tickIntroProduction(elapsed)(tapped).intro.bits).toBe(168)
      expect(getIntroProductionRate(tapped.intro)).toBe(getIntroProductionRate(base.intro))
    })

    it('the tap bonus speeds the Upgrade Capacity / Upgrade Bitrate drains ×(1 + bonus%)', () => {
      const base = withIntro(createInitialGameState(), { byteCreated: true, bits: 1e9, capacity: 1_000_000, capacityUpgradeQueued: true, capacityUpgradeProgress: 0, speedUpgradeQueued: false })
      const tapped = withIntro(base, { dataStreamTapBonusPercent: 100 })
      const rate = getIntroProductionRate(base.intro)
      expect(tickCapacityUpgradeDrain(0.01)(base).intro.capacityUpgradeProgress).toBeCloseTo(rate * 0.01, 6)
      expect(tickCapacityUpgradeDrain(0.01)(tapped).intro.capacityUpgradeProgress).toBeCloseTo(2 * rate * 0.01, 6)
      const speedBase = withIntro(base, { capacityUpgradeQueued: false, speedUpgradeQueued: true, speedUpgradeProgress: 0 })
      const speedTapped = withIntro(speedBase, { dataStreamTapBonusPercent: 100 })
      expect(tickSpeedUpgradeDrain(0.01)(speedTapped).intro.speedUpgradeProgress).toBeCloseTo(2 * tickSpeedUpgradeDrain(0.01)(speedBase).intro.speedUpgradeProgress, 6)
      expect(getRunningUpgradeDraw(tapped.intro).rate).toBeCloseTo(2 * rate, 6)
    })
  })

  describe('pool multiplier', () => {
    it('getPoolBufferFillFraction reads that pool\'s own buffer over its own buffer capacity', () => {
      // Pool 1's own buffer capacity is 8 at the Data Stream's starting Capacity (INTRO_STARTING_CAPACITY).
      const state = withPoolBuffer(createInitialGameState(), 4, 1)
      expect(getPoolBufferFillFraction(state, 1)).toBeCloseTo(0.5)
    })

    it('keeps the pool fill-curve percentage separate from the Ping bonus', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), 4, 1), { poolTapBonusPercents: { 1: 5 } })
      expect(getPoolBaseMultiplierPercent(state, 1)).toBe(100)
      expect(getPoolTapBonusPercent(state, 1)).toBe(5)
      expect(getPoolMultiplierPercent(state, 1)).toBe(100)
      expect(getPoolEffectMultiplier(state, 1)).toBeCloseTo(1.05)
      expect(getPoolTapMultiplier(state, 1)).toBeCloseTo(1.05)
      expect(getPoolTapMultiplier(createInitialGameState(), 1)).toBe(1)
    })

    it('a real pool Ping speeds both a refill and disk provisioning without creating data', () => {
      const startingBits = 1000
      const base = withIntro(createInitialGameState(), {
        capacity: INTRO_DISK_UNLOCK_CAPACITY, byteCreated: true, bits: startingBits, diskBuildQueued: true,
        diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
      })
      const tapped = tapPoolBuffer(1)(base)
      const speedup = getPoolTapMultiplier(tapped, 1)
      const untappedRefill = tickPoolBufferFill(0.1)(base)
      const tappedRefill = tickPoolBufferFill(0.1)(tapped)
      expect(speedup).toBeGreaterThan(1)
      expect(tappedRefill.intro.poolBuffers[1]).toBeCloseTo(untappedRefill.intro.poolBuffers[1] * speedup, 9)
      expect(tappedRefill.intro.bits + tappedRefill.intro.poolBuffers[1]).toBeCloseTo(startingBits, 9)
      expect(getPoolTapMultiplier(tapped, 2)).toBe(1)
      expect(getDataStreamTapMultiplier(tapped.intro)).toBe(1)
      const provisioned = tickQueuedDiskBuild(0.1)(withPoolBuffer(base, FIRST_DISK_SIZE, 1))
      const tappedProvisioned = tickQueuedDiskBuild(0.1)(withPoolBuffer(tapped, FIRST_DISK_SIZE, 1))
      const fraction = provisioned.intro.diskProvisionPasses[FIRST_DISK_SIZE]
      expect(fraction).toBeGreaterThan(0)
      expect(tappedProvisioned.intro.diskProvisionPasses[FIRST_DISK_SIZE]).toBeCloseTo(fraction * speedup, 9)
    })

    it('a locked/invalid pool has no fill fraction and no tap bonus', () => {
      const state = createInitialGameState()
      expect(getPoolBufferFillFraction(state, 2)).toBe(0)
      expect(getPoolTapBonusPercent(state, 2)).toBe(0)
    })
  })

  describe('tapPoolBuffer', () => {
    it('adds FILL_MULTIPLIER_TAP_BONUS_PERCENT to that pool\'s own bonus only', () => {
      const state = createInitialGameState()
      const after = tapPoolBuffer(1)(state)
      expect(after.intro.poolTapBonusPercents[1]).toBe(FILL_MULTIPLIER_TAP_BONUS_PERCENT)
    })

    it('stacks across repeated taps', () => {
      const state = createInitialGameState()
      const after = tapPoolBuffer(1)(tapPoolBuffer(1)(state))
      expect(after.intro.poolTapBonusPercents[1]).toBe(FILL_MULTIPLIER_TAP_BONUS_PERCENT * 2)
    })

    it('is a no-op for a locked pool', () => {
      const state = createInitialGameState()
      expect(tapPoolBuffer(2)(state)).toBe(state)
    })

    it('still grants the bonus when that pool\'s own buffer is already full', () => {
      // Pool 1's own buffer capacity is 8 at the Data Stream's starting Capacity.
      const state = withPoolBuffer(createInitialGameState(), 8, 1)
      expect(tapPoolBuffer(1)(state).intro.poolTapBonusPercents[1]).toBe(FILL_MULTIPLIER_TAP_BONUS_PERCENT)
    })

    it('is a no-op once that pool\'s own stored tap bonus is at FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT', () => {
      const state = withIntro(createInitialGameState(), {
        poolTapBonusPercents: { 1: FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT },
      })
      expect(tapPoolBuffer(1)(state)).toBe(state)
    })

    it('clamps the stored bonus to its own 0..100 cap, independent of the fill-based base', () => {
      const state = withIntro(createInitialGameState(), {
        poolTapBonusPercents: { 1: FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT - 2 },
      })
      const after = tapPoolBuffer(1)(state)
      expect(after.intro.poolTapBonusPercents[1]).toBe(FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT)
      expect(getPoolTapMultiplier(after, 1)).toBe(2)
    })
  })

  describe('tickFillMultiplierDecay', () => {
    it('decays the Data Stream\'s own tap bonus by FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND per second', () => {
      const state = withIntro(createInitialGameState(), { dataStreamTapBonusPercent: 5 })
      const after = tickFillMultiplierDecay(2)(state)
      expect(after.intro.dataStreamTapBonusPercent).toBe(5 - FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND * 2)
    })

    it('floors at 0 rather than going negative', () => {
      const state = withIntro(createInitialGameState(), { dataStreamTapBonusPercent: 1 })
      const after = tickFillMultiplierDecay(10)(state)
      expect(after.intro.dataStreamTapBonusPercent).toBe(0)
    })

    it('decays every pool\'s own tap bonus independently', () => {
      const state = withIntro(createInitialGameState(), { poolTapBonusPercents: { 1: 5, 2: 1 } })
      const after = tickFillMultiplierDecay(2)(state)
      expect(after.intro.poolTapBonusPercents[1]).toBe(3)
      expect(after.intro.poolTapBonusPercents[2]).toBe(0)
    })

    it('is a same-reference no-op for a non-positive elapsedSeconds', () => {
      const state = withIntro(createInitialGameState(), { dataStreamTapBonusPercent: 5 })
      expect(tickFillMultiplierDecay(0)(state)).toBe(state)
    })

    it('is a same-reference no-op when there is nothing to decay', () => {
      const state = createInitialGameState()
      expect(tickFillMultiplierDecay(1)(state)).toBe(state)
    })

    // The stored bonus is its own 0..FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT value — a save
    // carrying an over-large value (hand-edited, or written before the bonus had its own cap)
    // is clamped on the next tick, independent of elapsedSeconds.
    it('clamps a stored Data Stream bonus above 100 down to the cap, even with elapsedSeconds=0', () => {
      const state = withIntro(createInitialGameState(), {
        bits: 0, capacity: 1000, dataStreamTapBonusPercent: 170,
      })
      const after = tickFillMultiplierDecay(0)(state)
      expect(after.intro.dataStreamTapBonusPercent).toBe(FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT)
      expect(getDataStreamTapMultiplier(after.intro)).toBe(2)
    })

    it("keeps a pool's tap bonus on a full buffer (it speeds consumers) and only decays it", () => {
      const baseState = withIntro(createInitialGameState(), { poolTapBonusPercents: { 1: 50 } })
      const state = withIntro(baseState, { poolBuffers: { 1: getPoolBufferCapacity(baseState, 1) } })
      expect(tickFillMultiplierDecay(0)(state)).toBe(state)
      expect(tickFillMultiplierDecay(2)(state).intro.poolTapBonusPercents[1]).toBe(50 - 2 * FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND)
      expect(getPoolMultiplierPercent(state, 1)).toBe(100)
    })

    it('leaves a pool\'s tap bonus untouched at zero elapsed time while its buffer still has room', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), 4, 1), { poolTapBonusPercents: { 1: 5 } })
      const after = tickFillMultiplierDecay(0)(state)
      expect(after.intro.poolTapBonusPercents[1]).toBe(5)
    })

    it('never truncates a bonus that already fits within the current headroom', () => {
      const state = withIntro(createInitialGameState(), { dataStreamTapBonusPercent: 5 })
      expect(tickFillMultiplierDecay(0)(state)).toBe(state)
    })
  })

  describe('applied to the real per-tick delivery, never to the displayed rate', () => {
    it('tickIntroProduction uses the selected curve at an empty MB Buffer', () => {
      const state = withIntro(createInitialGameState(), { byteCreated: true, bits: 0, capacity: 8_388_608 })
      const after = tickIntroProduction(0.01)(state)
      expect(after.intro.bits % BITS_PER_BYTE).toBe(0)
      expect(after.intro.bits + after.intro.byteCreditRemainder).toBeCloseTo(getFillCurveDelta(0, 8_388_608, getIntroProductionRate(state.intro), 0.01, 2))
      expect(after.intro.bits).toBeGreaterThan(getIntroProductionRate(state.intro) * 0.01)
    })

    it('tickIntroProduction delivers exactly the displayed rate at a half-full Buffer (100%)', () => {
      const state = withIntro(createInitialGameState(), { byteCreated: true, bits: 500_000, capacity: 1_000_000 })
      const after = tickIntroProduction(0.01)(state)
      expect(after.intro.bits + after.intro.byteCreditRemainder - state.intro.bits).toBeCloseTo(
        getFillCurveDelta(500_000, 1_000_000, getIntroProductionRate(state.intro), 0.01),
      )
    })

    it('tickPoolBufferFill transfers more than the raw rate into an empty pool buffer at MB', () => {
      const state = withIntro(createInitialGameState(), {
        byteCreated: true, bits: 1_000_000, capacity: 32_000_000,
      })
      const rawRate = getStoragePoolBandwidth(state, 1)
      const bufferCap = getPoolBufferCapacity(state, 1)
      const after = tickPoolBufferFill(0.01)(state)
      expect(after.intro.poolBuffers[1]).toBeGreaterThan(rawRate * 0.01)
      expect(after.intro.poolBuffers[1]).toBeCloseTo(getFillCurveDelta(0, bufferCap, rawRate, 0.01, 2))
    })

    it('a 1s tickIntroProduction matches ten 0.1s ticks on an empty small buffer', () => {
      const start = withIntro(createInitialGameState(), { byteCreated: true, bits: 0, capacity: 256, speedCapacity: 256 })
      let fine = start
      for (let i = 0; i < 10; i += 1) fine = tickIntroProduction(0.1)(fine)
      const coarse = tickIntroProduction(1)(start)
      // Whole bits are credited and the deferred sub-bit output still counts for the fill curve.
      expect(coarse.intro.bits + coarse.intro.bitsRemainder).toBeCloseTo(fine.intro.bits + fine.intro.bitsRemainder, 6)
      expect(coarse.intro.bits + coarse.intro.bitsRemainder).toBeCloseTo(
        getFillCurveDelta(0, 256, getIntroProductionRate(start.intro), 1),
        6,
      )
    })
  })
})

describe('Data Stream credit quanta', () => {
  it('credits whole bits below 1 KiB and carries the fraction', () => {
    let state = withIntro(createInitialGameState(), { byteCreated: true, bits: 0, capacity: 64, speedCapacity: 16 })
    const rate = getIntroProductionRate(state.intro)
    expect(rate).toBeLessThan(2)
    for (let i = 0; i < 40; i += 1) {
      state = tickIntroProduction(0.1)(state)
      expect(Number.isInteger(state.intro.bits)).toBe(true)
    }
    expect(state.intro.bits + state.intro.bitsRemainder).toBeGreaterThan(Math.floor(rate * 4 * 0.9))
  })

  it('switches at current 1 KiB Capacity, not Bitrate or balance', () => {
    const slow = withIntro(createInitialGameState(), { byteCreated: true, bits: 0, capacity: 8192, speedCapacity: 8, bitrateGainLevel: 3 })
    const under = tickIntroProduction(0.25)(withIntro(slow, { capacity: 4096 }))
    expect(under.intro.bits).toBe(2)
    const above = tickIntroProduction(0.25)(slow)
    expect(above.intro.bits).toBe(0)
    expect(above.intro.byteCreditRemainder).toBe(2)
    expect(tickIntroProduction(0.75)(above).intro).toMatchObject({ bits: 8, byteCreditRemainder: 0 })
  })

  it('carries at rates above 100 bit/s and has the same isolated live and offline accrual', () => {
    const start = withIntro(createInitialGameState(), { byteCreated: true, bits: 0, capacity: 8_388_608, speedCapacity: 8192, bitrateGainLevel: 3 })
    const rate = getIntroProductionRate(start.intro)
    expect(rate).toBeGreaterThan(100)
    let fine = start
    for (let i = 0; i < 10; i += 1) {
      fine = tickIntroProduction(0.1)(fine)
      expect(fine.intro.bits % BITS_PER_BYTE).toBe(0)
    }
    const coarse = tickIntroProduction(1)(start)
    expect(coarse.intro.bits).toBe(fine.intro.bits)
    expect(coarse.intro.byteCreditRemainder).toBeCloseTo(fine.intro.byteCreditRemainder, 7)
    expect(coarse.intro.bits + coarse.intro.byteCreditRemainder)
      .toBeCloseTo(getFillCurveDelta(0, start.intro.capacity, rate, 1, 2), 7)
  })

  it('discards bit carry at the exact 1 KiB upgrade while preserving the booked balance', () => {
    const start = withIntro(createInitialGameState(), {
      byteCreated: true, bits: 17, capacity: 4096, speedCapacity: 8, bitrateGainLevel: 3,
      capacityUpgradeQueued: true, bitsRemainder: 0.9, byteCreditRemainder: 6,
    })
    const ready = withIntro(start, { capacityUpgradeProgress: getTimedCapacityUpgradeCostBits(start.intro) - 1 })
    const crossed = tickCapacityUpgradeDrain(1)(ready)
    expect(crossed.intro).toMatchObject({ capacity: 8192, bits: 16, bitsRemainder: 0, byteCreditRemainder: 0 })
    expect(tickIntroProduction(0.9)(crossed).intro.bits).toBe(16)
    expect(tickIntroProduction(1)(crossed).intro.bits).toBe(24)
  })

  it('clears carries on Reformat and enters Byte mode cleanly when its replay crosses 1 KiB', () => {
    const before = withIntro(createInitialGameState(), { byteCreated: true, bits: 500, capacity: 8192, speedCapacity: 8, byteCreditRemainder: 7 })
    const reformatted = resetByteFoundry(before)
    expect(reformatted.intro).toMatchObject({ capacity: 8, bitsRemainder: 0, byteCreditRemainder: 0 })
    const replay = withIntro(reformatted, {
      byteCreated: true, bits: 42, capacity: 4096, speedCapacity: 8, bitsRemainder: 0.75,
      capacityUpgradeQueued: true,
    })
    const ready = withIntro(replay, { capacityUpgradeProgress: getTimedCapacityUpgradeCostBits(replay.intro) - 1 })
    expect(tickCapacityUpgradeDrain(1)(ready).intro)
      .toMatchObject({ capacity: 8192, bits: 41, bitsRemainder: 0, byteCreditRemainder: 0 })
  })

  it('delivers the same Byte credit in offline catch-up when there are no competing consumers', () => {
    const start = withIntro(createInitialGameState(), { byteCreated: true, bits: 0, capacity: 8192, speedCapacity: 8, bitrateGainLevel: 3 })
    const buffered = withIntro({ ...start, purchaseLevels: { [TIER_DEFINITIONS[0].id]: 2 } },
      { poolBuffers: { 1: getPoolBufferCapacity(start, 1) }, diskCache: { 8000: 8000 } })
    let live = buffered
    for (let i = 0; i < 10; i += 1) live = tickGame(0.1)(live)
    const offline = applyOfflineProgress(1)(buffered)
    expect(live.intro.bits).toBe(8)
    expect(offline.intro).toMatchObject({ bits: live.intro.bits, byteCreditRemainder: live.intro.byteCreditRemainder })
  })

  it('does not round a fractional balance or fill partial room before earning a whole Byte', () => {
    const start = withIntro(createInitialGameState(), { byteCreated: true, bits: 8190.5, capacity: 8192, speedCapacity: 8, bitrateGainLevel: 3 })
    const half = tickIntroProduction(0.5)(start)
    expect(half.intro).toMatchObject({ bits: 8190.5, byteCreditRemainder: 4 })
    const full = tickIntroProduction(0.5)(half)
    expect(full.intro).toMatchObject({ bits: 8192, byteCreditRemainder: 0 })
    expect(tickIntroProduction(1)(start).intro).toEqual(full.intro)
    expect(tickIntroProduction(1)(full)).toBe(full)
  })
})

describe('getDataStreamDeliveredRate', () => {
  it('is the instantaneous displayed reading (base Speed × Compute Boost × fill multiplier)', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true, bits: 0, capacity: 1000,
      computeBoostType: 'standard', computeBoostTierIndex: 1, computeBoostStacks: 1, computeBoostRemainingSeconds: 600,
    })
    expect(getComputeBoostMultiplier(state.intro)).toBeGreaterThan(1)
    const delivered = getDataStreamDeliveredRate(state.intro)
    expect(delivered).toBeCloseTo(getIntroProductionRate(state.intro) * getComputeBoostMultiplier(state.intro))
    const unmultiplied = getIntroProductionRate(state.intro) * getComputeBoostMultiplier(state.intro)
    expect(tickIntroProduction(0.01)(state).intro.bits).toBe(
      Math.min(1000, Math.floor(getFillCurveDelta(0, 1000, unmultiplied, 0.01))),
    )
  })
})

describe('getRunningUpgradeDraw', () => {
  it('is null while no upgrade runs', () => {
    expect(getRunningUpgradeDraw(withIntro(createInitialGameState(), { byteCreated: true }).intro)).toBeNull()
  })

  it('matches what tickCapacityUpgradeDrain pulls in a second from a banked Buffer', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true, bits: 1_000_000, capacity: 32_000_000, capacityUpgradeQueued: true, capacityUpgradeProgress: 16_000_000,
    })
    const draw = getRunningUpgradeDraw(state.intro)
    expect(draw).toMatchObject({ kind: 'capacity', cost: 32_000_000, progress: 16_000_000, multiplierPercent: 100 })
    expect(draw.rate).toBeCloseTo(getIntroProductionRate(state.intro))
    const after = tickCapacityUpgradeDrain(1)(state)
    expect(after.intro.capacityUpgradeProgress - 16_000_000).toBeCloseTo(draw.rate)
  })
})

describe('getPoolAvailableFillRate', () => {
  it('caps each pool at its Bandwidth, limited by the Data Stream rate left after earlier pools', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true, bits: 1_000_000, capacity: 32_000_000, speedCapacity: 1024,
    })
    const rate = getIntroProductionRate(state.intro)
    const bw1 = getStoragePoolBandwidth(state, 1)
    const bw2 = getStoragePoolBandwidth(state, 2)
    expect(getPoolAvailableFillRate(state, 1)).toBe(Math.min(bw1, rate))
    expect(getPoolAvailableFillRate(state, 2)).toBe(Math.min(bw2, Math.max(0, rate - bw1)))
  })

  it('is below the theoretical Bandwidth when the Data Stream cannot supply it, and matches the real fill', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true, bits: 1_000_000, capacity: 32_000_000, speedCapacity: 1024,
    })
    state.intro.dataLakes = { ...state.intro.dataLakes, 1: { ...(state.intro.dataLakes?.[1] ?? {}), bandwidthSteps: 4 } }
    const available = getPoolAvailableFillRate(state, 1)
    expect(available).toBe(getIntroProductionRate(state.intro))
    expect(available).toBeLessThan(getStoragePoolBandwidth(state, 1))
    const after = tickPoolBufferFill(1)(state)
    const tapK = 1 + getPoolTapBonusPercent(state, 1) / 100
    expect(after.intro.poolBuffers[1]).toBeCloseTo(
      getFillCurveDelta(0, getPoolBufferCapacity(state, 1), available * tapK, 1, 2),
    )
  })
})

describe('combineIntroByte', () => {
  it('consumes INTRO_BYTE_COMBINE_COST bits and leaves Capacity on its doubling ladder', () => {
    const state = withIntro(createInitialGameState(), { bits: INTRO_BYTE_COMBINE_COST })
    const after = combineIntroByte(state)
    expect(after.intro.byteCreated).toBe(true)
    expect(after.intro.bits).toBe(0)
    expect(after.intro.capacity).toBe(INTRO_STARTING_CAPACITY)
  })

  it('is a no-op below the combine cost', () => {
    const state = withIntro(createInitialGameState(), { bits: INTRO_BYTE_COMBINE_COST - 1 })
    expect(combineIntroByte(state)).toBe(state)
  })

  it('is a no-op once already created', () => {
    const state = withIntro(createInitialGameState(), { bits: INTRO_BYTE_COMBINE_COST, byteCreated: true })
    expect(combineIntroByte(state)).toBe(state)
  })
})

// Pool Memory Capacity doubles from each pool's start bound up to its end bound.
// Capacity upgrade needs nothing more than a full Buffer now that Speed is derived from Capacity.
const noOtherUpgradesLeft = { byteCreated: true }

// The smallest ACTUAL doubling-reachable intro.capacity value at which the final pool's own derived
// Capacity (getStoragePoolCapacity) reaches that pool's own end bound — i.e. the true value
// isMemoryCapacityAtCap requires. Not simply getStoragePoolMemoryBounds(finalPoolIndex).endBits
// itself: that raw arithmetic value isn't generally an exact doubling-sequence value, and
// getDecadePowerEquivalentBits' log2-step-based derivation can floor to a full decade below it for
// an off-lattice input (see docs/DESIGN_HISTORY.md) — mirrors how every other capacity ceiling in
// this suite (e.g. INTRO_CAPACITY_CAP_BITS) is itself an exact doubling-sequence value, not a raw
// formula result.
const getFinalPoolCapacityCapBits = () => {
  const finalPoolIndex = getStoragePoolCount()
  const finalEndBits = getStoragePoolMemoryBounds(finalPoolIndex).endBits
  let probeCapacity = INTRO_STARTING_CAPACITY
  while (getStoragePoolCapacity(withIntro(createInitialGameState(), { capacity: probeCapacity }), finalPoolIndex) < finalEndBits) {
    probeCapacity *= INTRO_CAPACITY_DOUBLING_STEP
  }
  return probeCapacity
}

// getDiskSize's own real-Byte-accurate ladder — a fresh cycle's smallest disk is 8000 bits (1 KB),
// matching tier01's own level-1 per-unit cost (1000 Bits) expressed in bits via BITS_PER_BYTE.
const FIRST_DISK_SIZE = getTierCost(TIER_DEFINITIONS[0], 1) * BITS_PER_BYTE

describe('isMemoryCapacityUpgradeAvailable', () => {
  it('is available when the selected pool is full and no higher-priority action is available', () => {
    const state = withIntro(createInitialGameState(), {
      bits: INTRO_STARTING_CAPACITY, capacity: INTRO_STARTING_CAPACITY, ...noOtherUpgradesLeft,
    })
    expect(isMemoryCapacityUpgradeAvailable(state)).toBe(true)
  })

  it('stays available past pool 1\'s own end bound — the true cap is the FINAL pool\'s own ceiling, not any one pool along the way', () => {
    const state = withIntro(createInitialGameState(), {
      bits: INTRO_CAPACITY_CAP_BITS, capacity: INTRO_CAPACITY_CAP_BITS, ...noOtherUpgradesLeft,
    })
    expect(isMemoryCapacityAtCap(state)).toBe(false)
    expect(isMemoryCapacityUpgradeAvailable(state)).toBe(true)
  })

  it('stops only once Capacity reaches the FINAL pool\'s own end bound', () => {
    const finalCapBits = getFinalPoolCapacityCapBits()
    const state = withIntro(createInitialGameState(), {
      bits: finalCapBits, capacity: finalCapBits, ...noOtherUpgradesLeft,
    })
    expect(isMemoryCapacityAtCap(state)).toBe(true)
    expect(isMemoryCapacityUpgradeAvailable(state)).toBe(false)
  })

  it('is available even while Disk Fill AND Provision Disk are BOTH currently available — Upgrade Data Stream is no longer part of the forced priority order at all', () => {
    const state = withIntro(createInitialGameState(), {
      ...noOtherUpgradesLeft,
      bits: 8192,
      capacity: 8192, // pool 1's buffer can hold a pass, so Provision Disk is offered
      disks: { [FIRST_DISK_SIZE]: 1 }, // a full disk ready to pull — Disk Fill, the highest priority action
    })
    expect(isDiskFillAvailable(state)).toBe(true)
    expect(isProvisionDiskAvailable(state)).toBe(true)
    expect(isPoolCapacityUpgradeAvailable(state)).toBe(true)
    expect(isMemoryCapacityUpgradeAvailable(state)).toBe(true)
  })

  it('is available with unspent Compute Cores because Capacity ×2 resets Compute tokens', () => {
    const state = withIntro(createInitialGameState(), {
      bits: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
      computeCores: 1,
      ...noOtherUpgradesLeft,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [FIRST_DISK_SIZE * 10]: DISK_ARRAY_LADDER_CAP, [FIRST_DISK_SIZE * 100]: DISK_ARRAY_LADDER_CAP },
    })
    expect(isComputeUpgradeAvailable(state)).toBe(true)
    expect(isDiskFillAvailable(state)).toBe(false)
    expect(isProvisionDiskAvailable(state)).toBe(false)
    expect(isMemoryCapacityUpgradeAvailable(state)).toBe(true)
  })
})

describe('isMemoryCapacityAtCap / normalizePoolMemoryCapacity', () => {
  it('is false below the FINAL pool\'s own end bound and true at/above it — independent of any earlier pool\'s own ceiling', () => {
    const finalCapBits = getFinalPoolCapacityCapBits()
    expect(isMemoryCapacityAtCap(withIntro(createInitialGameState(), { capacity: INTRO_STARTING_CAPACITY }))).toBe(false)
    expect(isMemoryCapacityAtCap(withIntro(createInitialGameState(), { capacity: INTRO_CAPACITY_CAP_BITS }))).toBe(false)
    expect(isMemoryCapacityAtCap(withIntro(createInitialGameState(), { capacity: finalCapBits / INTRO_CAPACITY_DOUBLING_STEP }))).toBe(false)
    expect(isMemoryCapacityAtCap(withIntro(createInitialGameState(), { capacity: finalCapBits }))).toBe(true)
  })

  it('normalizePoolMemoryCapacity does not raise capacity to the end bound', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true, capacity: INTRO_STARTING_CAPACITY, capacityUpgradeQueued: true,
    })
    const after = normalizePoolMemoryCapacity(state)
    expect(after.intro.capacity).toBe(INTRO_STARTING_CAPACITY)
    expect(after.intro.capacityUpgradeQueued).toBe(true) // an armed upgrade survives a reload
  })

  it('normalizePoolMemoryCapacity clears an armed upgrade that can never fire', () => {
    const noByte = withIntro(createInitialGameState(), { capacityUpgradeQueued: true })
    expect(normalizePoolMemoryCapacity(noByte).intro.capacityUpgradeQueued).toBe(false)
    const atCap = withIntro(createInitialGameState(), {
      byteCreated: true, capacity: getFinalPoolCapacityCapBits(), capacityUpgradeQueued: true,
    })
    expect(normalizePoolMemoryCapacity(atCap).intro.capacityUpgradeQueued).toBe(false)
  })

  it('normalizePoolMemoryCapacity is a no-op before Combine', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: false, capacity: INTRO_STARTING_CAPACITY })
    expect(normalizePoolMemoryCapacity(state)).toBe(state)
  })

  it('normalizePoolMemoryCapacity clamps a pool buffer saved above the new decade-power Capacity ceiling', () => {
    // At 14 doublings, pool 1's OLD SI-clean Capacity was 128,000 bits (16,000 Bytes); the current
    // decade-power Capacity is 80,000 bits (10,000 Bytes) — see the pool-1-decade-ladder test above.
    // A save written before that formula changed could carry a poolBuffers[1] value in that gap
    // (fully valid then, over-cap now); without a load-time clamp it stays spendable on Provision
    // Disk despite the pool card now displaying the lower cap.
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: BITS_PER_BYTE * (2 ** 14),
      poolBuffers: { 1: 100_000 },
    })
    const after = normalizePoolMemoryCapacity(state)
    expect(after.intro.poolBuffers[1]).toBe(getStoragePoolCapacity(state, 1))
    expect(after.intro.poolBuffers[1]).toBe(80_000)
  })

  it('normalizePoolMemoryCapacity leaves a pool buffer within the current Capacity ceiling untouched', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: BITS_PER_BYTE * (2 ** 14),
      poolBuffers: { 1: 50_000 },
    })
    expect(normalizePoolMemoryCapacity(state)).toBe(state)
  })

  it('normalizePoolMemoryCapacity clamps a NOT-YET-Capacity-visible pool\'s legacy buffer to its own ENTRY-CAPACITY ceiling, not its eventual absolute maximum (see docs/DESIGN_HISTORY.md)', () => {
    // A save from before pool liveness moved to Capacity-only could carry a legitimate pool 2
    // buffer (under the old disk-build-based eligibility) while Capacity hasn't yet crossed pool
    // 2's own visibility threshold — getVisibleStoragePoolCount(state) === 1 here, so pool 2 isn't
    // "visible" at all. The clamp must land on what pool 2's own Capacity will compute to the
    // MOMENT it's revealed (its "entry Capacity" — the same ungated formula getStoragePoolCapacity
    // uses once visible, evaluated at pool 2's own unlock threshold, since intro.capacity only ever
    // grows in doublings and so always lands exactly on that threshold on the way up), not its
    // far-larger absolute structural ceiling (getStoragePoolMemoryBounds(2).endBits) — clamping to
    // the absolute bound would leave the buffer sitting well above what the pool will actually read
    // the instant it becomes visible, with nothing left to re-clamp it at that transition.
    const pool2AbsoluteCeiling = getStoragePoolMemoryBounds(2).endBits
    const capacity = getPoolCapacityUnlockThresholdBits(2) - 1 // one bit short of pool 2's own threshold
    // AT pool 2's own unlock threshold so getStoragePoolCapacity's own visibility gate doesn't zero
    // it out — giving the exact value ("entry Capacity") pool 2 will read the instant it's revealed.
    const pool2EntryCapacityCeiling = getStoragePoolCapacity(
      withIntro(createInitialGameState(), { byteCreated: true, capacity: getPoolCapacityUnlockThresholdBits(2) }),
      2,
    )
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity,
      poolBuffers: { 2: pool2AbsoluteCeiling * 2 }, // far beyond even the absolute structural ceiling
    })
    expect(getVisibleStoragePoolCount(state)).toBe(1)
    const after = normalizePoolMemoryCapacity(state)
    expect(after.intro.poolBuffers[2]).toBeLessThan(pool2AbsoluteCeiling)
    expect(after.intro.poolBuffers[2]).toBe(pool2EntryCapacityCeiling)
  })

  it('normalizePoolMemoryCapacity clamps a hidden pool\'s legacy buffer to the SAME entry-Capacity ceiling even when current Capacity sits far BELOW that pool\'s own threshold, not a lower value derived from today\'s low Capacity', () => {
    // The clamp ceiling must be pool 2's fixed entry Capacity — what it will read the MOMENT it's
    // revealed — regardless of how far below its own threshold intro.capacity currently sits. An
    // earlier, rejected fix attempt fed the LIVE (far-below-threshold) capacity straight through the
    // ungated Capacity formula, which floors to pool 1's own end bound (a much LOWER value than
    // pool 2's real, higher entry Capacity) whenever capacity is this low — wrongly truncating a
    // legitimate legacy buffer that would fit fine once pool 2 is actually revealed.
    const pool2EntryCapacityCeiling = getStoragePoolCapacity(
      withIntro(createInitialGameState(), { byteCreated: true, capacity: getPoolCapacityUnlockThresholdBits(2) }),
      2,
    )
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: getPoolCapacityUnlockThresholdBits(1), // pool 1 only just became visible — far below pool 2's own threshold
      poolBuffers: { 2: pool2EntryCapacityCeiling - 1 }, // a legitimate legacy buffer just under pool 2's real entry Capacity
    })
    expect(getVisibleStoragePoolCount(state)).toBe(1)
    expect(normalizePoolMemoryCapacity(state)).toBe(state) // no truncation — already within the correct ceiling
  })

  it('normalizePoolMemoryCapacity refunds and clears orphaned passes toward a since-removed 10th disk (DISK_ARRAY_LADDER_CAP dropped 10 → 9 — regression)', () => {
    // A save written before DISK_ARRAY_LADDER_CAP dropped from 10 to 9 could have 9 disks already
    // built at a size, with diskProvisionPasses partway toward what used to be that size's 10th
    // disk. Under the new cap that array already reads as complete at 9 — getDiskSize will never
    // return this size again — so without a refund, those already-spent passes (real currency the
    // player paid) would sit forever as dead state with nothing to show for them.
    const size1KB = getDiskLadderSizeBits(1)
    const poolIndex = getPoolIndexForDiskSize(size1KB)
    const passes = 4
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: BITS_PER_BYTE * (2 ** 20), // deep enough that pool 1's buffer ceiling isn't limiting
      unlockedDiskSteps: 2, // the 10 KB size is unlocked, so the ladder has moved past 1 KB
      disksBuiltTotal: { [size1KB]: DISK_ARRAY_LADDER_CAP },
      diskProvisionPasses: { [size1KB]: passes },
      poolBuffers: { [poolIndex]: 0 },
    })
    const after = normalizePoolMemoryCapacity(state)
    expect(after.intro.diskProvisionPasses[size1KB]).toBeUndefined()
    expect(after.intro.poolBuffers[poolIndex]).toBe(passes * size1KB)
    // getDiskSize has already moved past this size — the refund can't be re-spent on a disk this
    // size will never offer again, only banked toward whatever the ladder currently offers instead.
    expect(getDiskSize(after)).not.toBe(size1KB)
  })

  it('normalizePoolMemoryCapacity caps an orphaned-tenth-disk refund at the pool buffer\'s own ceiling rather than manufacturing bits past it', () => {
    // Pool 2's own smallest disk size (ladder step 4 — each pool spans 3 ladder steps, ×1/×10/×100)
    // is vastly larger than pool 2's ENTRY-CAPACITY ceiling while pool 2 itself stays hidden
    // (Capacity only just past pool 1's own threshold) — an easy way to force the refund to exceed
    // the ceiling regardless of exact disk-size constants.
    const pool2SmallestSize = getDiskLadderSizeBits(4)
    const poolIndex = getPoolIndexForDiskSize(pool2SmallestSize)
    expect(poolIndex).toBe(2)
    const pool2EntryCapacityCeiling = getStoragePoolCapacity(
      withIntro(createInitialGameState(), { byteCreated: true, capacity: getPoolCapacityUnlockThresholdBits(2) }),
      2,
    )
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: getPoolCapacityUnlockThresholdBits(1), // pool 2 stays hidden
      disksBuiltTotal: { [pool2SmallestSize]: DISK_ARRAY_LADDER_CAP },
      diskProvisionPasses: { [pool2SmallestSize]: DISK_ARRAY_LADDER_CAP },
      poolBuffers: { [poolIndex]: 0 },
    })
    const after = normalizePoolMemoryCapacity(state)
    expect(after.intro.diskProvisionPasses[pool2SmallestSize]).toBeUndefined()
    expect(after.intro.poolBuffers[poolIndex]).toBe(pool2EntryCapacityCeiling)
  })

  it('normalizePoolMemoryCapacity leaves in-progress diskProvisionPasses for the CURRENTLY offered (not-yet-complete) size untouched', () => {
    const currentSize = getDiskSize(createInitialGameState())
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      diskProvisionPasses: { [currentSize]: 1 }, // partial funding toward a size well below DISK_ARRAY_LADDER_CAP
    })
    const after = normalizePoolMemoryCapacity(state)
    expect(after.intro.diskProvisionPasses[currentSize]).toBe(1)
  })

  it('normalizePoolMemoryCapacity clamps a Data Lake capacityLevel saved past the new, shorter ladder\'s array bounds', () => {
    // The Data Lake capacity ladder narrowed from 11 SI-clean levels (0-10) to 4 decade-power ones
    // (0-3) — a save written under the old ladder could carry a capacityLevel of, say, 7, which
    // would index DATA_LAKE_CAPACITY_BY_LEVEL (now length 4) out of bounds and return undefined.
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      dataLakes: { 1: { deposits: { 1: 0, 10: 0, 100: 0 }, purchased: 0, transfers: [], capacityLevel: 7 } },
    })
    const after = normalizePoolMemoryCapacity(state)
    expect(after.intro.dataLakes[1].capacityLevel).toBe(DATA_LAKE_CAPACITY_MAX_LEVEL)
    expect(getDataLakeCapacity(after, 1)).toBe(1000)
  })

  it('normalizePoolMemoryCapacity leaves a Data Lake capacityLevel within the new ladder\'s bounds untouched', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      dataLakes: { 1: { deposits: { 1: 0, 10: 0, 100: 0 }, purchased: 0, transfers: [], capacityLevel: 2 } },
    })
    expect(normalizePoolMemoryCapacity(state)).toBe(state)
  })

  it('normalizePoolMemoryCapacity floors a negative or truncates a fractional Data Lake capacityLevel, both of which would also index DATA_LAKE_CAPACITY_BY_LEVEL out of bounds', () => {
    // Only reachable via Dev Mode's Variables-tree free-text number input (setDevState), which
    // accepts anything Number() parses — a negative or non-integer array index reads back
    // undefined just like an above-bounds one does.
    const negative = withIntro(createInitialGameState(), {
      byteCreated: true,
      dataLakes: { 1: { deposits: { 1: 0, 10: 0, 100: 0 }, purchased: 0, transfers: [], capacityLevel: -1 } },
    })
    expect(normalizePoolMemoryCapacity(negative).intro.dataLakes[1].capacityLevel).toBe(0)

    const fractional = withIntro(createInitialGameState(), {
      byteCreated: true,
      dataLakes: { 1: { deposits: { 1: 0, 10: 0, 100: 0 }, purchased: 0, transfers: [], capacityLevel: 1.7 } },
    })
    expect(normalizePoolMemoryCapacity(fractional).intro.dataLakes[1].capacityLevel).toBe(1)

    const notANumber = withIntro(createInitialGameState(), {
      byteCreated: true,
      dataLakes: { 1: { deposits: { 1: 0, 10: 0, 100: 0 }, purchased: 0, transfers: [], capacityLevel: NaN } },
    })
    expect(normalizePoolMemoryCapacity(notANumber).intro.dataLakes[1].capacityLevel).toBe(0)
  })

  it('normalizePoolMemoryCapacity floors a negative pool buffer to 0', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: BITS_PER_BYTE * (2 ** 14),
      poolBuffers: { 1: -500 },
    })
    expect(normalizePoolMemoryCapacity(state).intro.poolBuffers[1]).toBe(0)
  })

  it('normalizePoolMemoryCapacity auto-arms diskBuildQueued for a genuinely partial diskProvisionPasses entry left over from before provisionDisk\'s own auto-arm existed', () => {
    // The 3rd disk needs 3 passes; 1 already banked with diskBuildQueued still false is exactly the
    // shape a save predating provisionDisk's own auto-arm-on-partial-funding fix would carry — it
    // would otherwise need one extra manual Provision Disk click to resume auto-continuing.
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 2 },
      diskProvisionPasses: { [FIRST_DISK_SIZE]: 1 },
    })
    expect(state.intro.diskBuildQueued).toBeFalsy()
    const after = normalizePoolMemoryCapacity(state)
    expect(after.intro.diskBuildQueued).toBe(true)
  })

  it('normalizePoolMemoryCapacity does not arm diskBuildQueued when the current offer owes nothing (no diskProvisionPasses entry at all)', () => {
    const state = withIntro(createInitialGameState(), {})
    expect(normalizePoolMemoryCapacity(state).intro.diskBuildQueued).toBeFalsy()
  })

  it('normalizePoolMemoryCapacity does not arm diskBuildQueued for a stale, already-over-required pass count — nothing is left to auto-continue', () => {
    const state = withIntro(createInitialGameState(), {
      capacity: INTRO_DISK_UNLOCK_CAPACITY,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 2 },
      diskProvisionPasses: { [FIRST_DISK_SIZE]: 7 },
    })
    expect(normalizePoolMemoryCapacity(state).intro.diskBuildQueued).toBeFalsy()
  })

  it('normalizePoolMemoryCapacity does not arm diskBuildQueued while a build is already in progress', () => {
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 2 },
      diskProvisionPasses: { [FIRST_DISK_SIZE]: 1 },
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
    })
    expect(normalizePoolMemoryCapacity(state).intro.diskBuildQueued).toBeFalsy()
  })

  it('normalizePoolMemoryCapacity does not arm diskBuildQueued for a save reloaded mid-Reset-Byte-Foundry-replay that already sits exactly at its own foundryResetCaps ceiling (Devin Review finding)', () => {
    // Same partial-pass shape as the genuine-wake-up test above, but this time an ACTIVE
    // foundryResetCaps entry says the replay was only ever entitled to exactly this much for free —
    // arming here would hand tickQueuedDiskBuild a green light to fund further, unearned passes the
    // instant an affordable buffer refills, with no manual click.
    const state = withIntro(createInitialGameState(), {
      poolBuffers: { 1: FIRST_DISK_SIZE }, // affordable — would matter if the queue got armed
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 2 },
      diskProvisionPasses: { [FIRST_DISK_SIZE]: 1 },
      foundryResetCaps: {
        byteCreated: true,
        capacity: INTRO_STARTING_CAPACITY,
        disksBuiltTotal: { [FIRST_DISK_SIZE]: 2 },
        diskProvisionPasses: { [FIRST_DISK_SIZE]: 1 },
      },
    })
    expect(normalizePoolMemoryCapacity(state).intro.diskBuildQueued).toBeFalsy()
  })
})

describe('pickIntroCapacityMilestone', () => {
  it('multiplies the opening Capacity by ten, stopping exactly on 1 KiB, then doubles', () => {
    const ladder = [INTRO_STARTING_CAPACITY]
    while (ladder.length < 6) ladder.push(getNextIntroCapacity(ladder.at(-1)))
    expect(ladder).toEqual([8, 80, 800, 8192, 16384, 32768])
    expect(getNextIntroCapacity(512)).toBe(8192) // a save part-way up the old ladder still lands on 1 KiB
  })

  it('raises Capacity and drains the full balance', () => {
    const state = withIntro(createInitialGameState(), {
      bits: INTRO_STARTING_CAPACITY, capacity: INTRO_STARTING_CAPACITY, ...noOtherUpgradesLeft,
    })
    const after = upgradePoolCapacity(state)
    expect(after.intro.capacity).toBe(INTRO_STARTING_CAPACITY * INTRO_OPENING_CAPACITY_STEP)
    expect(after.intro.bits).toBe(0)
  })

  it('is a no-op at the FINAL pool\'s own end bound', () => {
    const finalCapBits = getFinalPoolCapacityCapBits()
    const state = withIntro(createInitialGameState(), {
      bits: finalCapBits, capacity: finalCapBits, ...noOtherUpgradesLeft,
    })
    const after = pickIntroCapacityMilestone(state)
    expect(after).toBe(state)
    expect(after.intro.bits).toBe(finalCapBits)
    expect(after.intro.capacity).toBe(finalCapBits)
  })

  it('doubles plainly through 64 KiB too — no SI-clean deviation for intro.capacity itself (it also drives the Data Stream tile\'s own binary display; see docs/DESIGN_HISTORY.md)', () => {
    const state = withIntro(createInitialGameState(), {
      bits: BITS_PER_BYTE * 65536, capacity: BITS_PER_BYTE * 65536, ...noOtherUpgradesLeft,
    })
    const after = upgradePoolCapacity(state)
    expect(after.intro.capacity).toBe(BITS_PER_BYTE * 131072)
  })

  it('no longer clamps the raw intro.capacity value to the pool ceiling — only the pool\'s own decade-power derived Capacity (getStoragePoolCapacity) stays clamped there', () => {
    const state = withIntro(createInitialGameState(), {
      bits: 8 * 2 ** 16, capacity: 8 * 2 ** 16, ...noOtherUpgradesLeft,
    })
    expect(getStoragePoolCapacity(state, 1)).toBe(80_000) // 10,000 Bytes (decade power) — below the 100 KB ceiling
    const after = upgradePoolCapacity(state)
    expect(after.intro.capacity).toBe(8 * 2 ** 17) // raw doubles plainly, unclamped...
    expect(after.intro.capacity).toBeGreaterThan(INTRO_CAPACITY_CAP_BITS) // ...now past the pool's own ceiling
    expect(getStoragePoolCapacity(after, 1)).toBe(INTRO_CAPACITY_CAP_BITS) // the pool's own derived value still clamps there
    // The true cap is the FINAL pool's own end bound, not pool 1's — raw capacity keeps growing
    // past pool 1's ceiling toward further pools' own thresholds, so the upgrade stays available.
    expect(isMemoryCapacityAtCap(after)).toBe(false)
  })
})

describe('Upgrade Data Stream arming (isMemoryCapacityUpgradeArmable)', () => {
  const capacity = 8 * 2 ** 16
  const armState = bits => withIntro(createInitialGameState(), {
    bits, capacity, byteCreated: true, mainGameUnlocked: true,
  })

  it('is not armable before Combine or at the Capacity cap', () => {
    const noByte = withIntro(createInitialGameState(), { bits: 0 })
    expect(isMemoryCapacityUpgradeArmable(noByte)).toBe(false)
    const atCap = withIntro(createInitialGameState(), { byteCreated: true, capacity: getFinalPoolCapacityCapBits() })
    expect(isMemoryCapacityUpgradeArmable(atCap)).toBe(false)
    expect(pickIntroCapacityMilestone(atCap)).toBe(atCap)
  })

  it('starts the upgrade at any fill, even a full Buffer, without changing Capacity yet', () => {
    expect(pickIntroCapacityMilestone(armState(0)).intro.capacityUpgradeQueued).toBe(true)
    const state = armState(capacity)
    expect(isMemoryCapacityUpgradeArmable(state)).toBe(true)
    const after = pickIntroCapacityMilestone(state)
    expect(after.intro).toMatchObject({ capacityUpgradeQueued: true, capacity, bits: capacity })
    expect(isMemoryCapacityUpgradeArmable(after)).toBe(false)
  })

  it('pours the stored bits straight in during the opening, completing at once when they cover the cost', () => {
    const opening = bits => withIntro(createInitialGameState(), { bits, capacity: 80, byteCreated: true })
    const cost = getTimedCapacityUpgradeCostBits(opening(0).intro)
    expect(pickIntroCapacityMilestone(opening(3)).intro).toMatchObject({ capacityUpgradeQueued: true, capacityUpgradeProgress: 3, bits: 0 })
    expect(pickIntroCapacityMilestone(opening(cost)).intro).toMatchObject({ capacityUpgradeQueued: false, capacity: 800, bits: 0 })
  })

  it('holds back at most half the stream for an armed disk, and nothing for one that cannot draw', () => {
    const base = { byteCreated: true, mainGameUnlocked: true, capacity: 8192, speedCapacity: 8192, bits: 100000, capacityUpgradeQueued: true, capacityUpgradeProgress: 0 }
    const pulled = extra => tickCapacityUpgradeDrain(0.1)(withIntro(createInitialGameState(), { ...base, ...extra })).intro.capacityUpgradeProgress
    const plain = pulled({})
    // Plenty banked: the reservation never slows a bar that has stored bits to draw on.
    expect(pulled({ diskBuildQueued: true })).toBeCloseTo(plain)
    const starved = extra => pulled({ bits: plain, ...extra })
    expect(starved({ diskBuildQueued: true })).toBeCloseTo(plain / 2)
    // Nine 1 KB disks built and the 10 KB size needs more Capacity than this: the build cannot draw.
    expect(starved({ diskBuildQueued: true, unlockedDiskSteps: 2, disksBuiltTotal: { 8000: 9 } })).toBeCloseTo(plain)
  })

  it("pulls base Speed at a constant 1x (no fill multiplier) from the Buffer into the bar", () => {
    const started = pickIntroCapacityMilestone(armState(capacity / 2))
    const rate = getIntroProductionRate(started.intro)
    const after = tickCapacityUpgradeDrain(1)(started)
    expect(after.intro.capacityUpgradeProgress).toBeCloseTo(rate)
    expect(after.intro.bits).toBeCloseTo(capacity / 2 - rate)
  })

  it('pulls only what the Buffer holds', () => {
    const started = pickIntroCapacityMilestone(armState(5))
    const after = tickCapacityUpgradeDrain(1)(started)
    expect(after.intro.capacityUpgradeProgress).toBe(5)
    expect(after.intro.bits).toBe(0)
  })

  it('does not pause pool-buffer fill or tier01 auto-invest while upgrading', () => {
    const started = pickIntroCapacityMilestone(armState(capacity / 2))
    expect(tickPoolBufferFill(1)(started)).not.toBe(started)
  })

  it('cancelling returns the bar\'s bits to the Buffer', () => {
    let state = pickIntroCapacityMilestone(armState(0))
    state = tickCapacityUpgradeDrain(1)(withIntro(state, { bits: 100 }))
    const progress = state.intro.capacityUpgradeProgress
    const cancelled = clearIntroCapacityUpgradeQueue(state)
    expect(cancelled.intro.capacityUpgradeQueued).toBe(false)
    expect(cancelled.intro.capacityUpgradeProgress).toBe(0)
    expect(cancelled.intro.bits).toBeCloseTo(state.intro.bits + progress)
  })

  it('an armed upgrade carries through a real Prestige', () => {
    const armed = pickIntroCapacityMilestone(armState(capacity / 2))
    const after = purgeGame(withMoney(armed, PURGE_THRESHOLD))
    expect(after.intro.capacityUpgradeQueued).toBe(true)
    expect(after.intro.capacity).toBe(capacity)
  })

  it('Reclamation V (every pool compacted) syncs Bitrate to Capacity: no separate Bitrate upgrade, one Upgrade does both', () => {
    const everyPool = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i + 1, 1]))
    const lagging = intro => withIntro(createInitialGameState(), { byteCreated: true, capacity, bits: capacity, speedCapacity: capacity / 4, ...intro })
    expect(isBitrateSyncedToCapacity(lagging({ poolExponentBonuses: everyPool }).intro)).toBe(true)
    expect(isBitrateSyncedToCapacity(lagging({ poolExponentBonuses: { 1: 1, 2: 1 } }).intro)).toBe(false)
    // Without V Bitrate trails Capacity and has its own upgrade; with V it derives from Capacity and that upgrade is gone.
    const plain = lagging({})
    expect(isSpeedUpgradeArmable(plain)).toBe(true)
    const synced = lagging({ poolExponentBonuses: everyPool })
    expect(isSpeedUpgradeArmable(synced)).toBe(false)
    expect(queueIntroSpeedUpgrade(synced)).toBe(synced)
    expect(getIntroProductionRate(synced.intro)).toBeGreaterThan(getIntroProductionRate(plain.intro))
    expect(getSpeedBasisBits(synced.intro)).toBe(capacity)
    // One Capacity upgrade doubles both.
    const before = getIntroProductionRate(synced.intro)
    const after = upgradePoolCapacity(synced)
    expect(after.intro.capacity).toBe(capacity * INTRO_CAPACITY_DOUBLING_STEP)
    expect(getSpeedBasisBits(after.intro)).toBe(capacity * INTRO_CAPACITY_DOUBLING_STEP)
    expect(getIntroProductionRate(after.intro) / before).toBeCloseTo(2 ** getDataStreamSpeedExponent(synced.intro), 12)
    // A Bitrate upgrade already running when V arrives is refunded to the Buffer.
    const running = withIntro(queueIntroSpeedUpgrade(withIntro(plain, { bits: 0 })), { bits: 10, speedUpgradeProgress: 30, poolExponentBonuses: everyPool })
    const settled = tickSpeedUpgradeDrain(0.1)(running)
    expect(settled.intro.speedUpgradeQueued).toBe(false)
    expect(settled.intro.bits).toBe(40)
    // An ordinary tick clears the obsolete bar; the refund itself is asserted on the helper.
    const nearlyFull = withIntro(queueIntroSpeedUpgrade(withIntro(plain, { bits: 0 })), { bits: capacity - 100, speedUpgradeProgress: 90, poolExponentBonuses: everyPool })
    const afterTick = tickGame(0.1)(nearlyFull)
    expect(afterTick.intro.speedUpgradeQueued).toBe(false)
    expect(afterTick.intro.speedUpgradeProgress).toBe(0)
    expect(settleObsoleteSpeedUpgrade(nearlyFull).intro.bits).toBe(capacity - 10) // the refund itself
    // A refund larger than the free space is clamped to Capacity.
    expect(settleObsoleteSpeedUpgrade(withIntro(queueIntroSpeedUpgrade(withIntro(plain, { bits: 0 })), { bits: capacity - 5, speedUpgradeProgress: 90, poolExponentBonuses: everyPool })).intro.bits).toBe(capacity)
  })

  it('tickGame fills the bar and fires the upgrade, doubling Capacity', () => {
    let state = pickIntroCapacityMilestone(armState(capacity / 2))
    for (let i = 0; i < 10_000 && state.intro.capacity === capacity; i += 1) {
      state = tickGame(1)(state)
    }
    expect(state.intro.capacity).toBe(capacity * INTRO_CAPACITY_DOUBLING_STEP)
    expect(state.intro.capacityUpgradeQueued).toBe(false)
    expect(state.intro.capacityUpgradeProgress).toBe(0)
  })
})

describe('tickDataLakePoolDrain (buffer priority: disk filling > provisioning in progress > lake)', () => {
  const sizes = [
    DISK_LADDER_BASE_SIZE_BITS,
    DISK_LADDER_BASE_SIZE_BITS * DISK_LADDER_SIZE_MULTIPLIER,
    DISK_LADDER_BASE_SIZE_BITS * DISK_LADDER_SIZE_MULTIPLIER ** 2,
  ]
  const full = Object.fromEntries(sizes.map(size => [size, DISK_ARRAY_LADDER_CAP]))
  const pool = (extra = {}) => withIntro(createInitialGameState(), {
    byteCreated: true,
    mainGameUnlocked: true,
    bits: 0,
    capacity: 8 * 2 ** 16,
    disksBuiltTotal: full,
    disks: full,
    diskCache: { [DISK_LADDER_BASE_SIZE_BITS]: DISK_LADDER_BASE_SIZE_BITS },
    poolBuffers: { 1: 80_000 },
    ...extra,
  })

  it('drains even when the pool is only partly provisioned, as long as every BUILT disk is full', () => {
    const partial = { [sizes[0]]: 3 }
    const state = pool({ disksBuiltTotal: partial, disks: partial })
    expect(isDataLakePoolDrainAvailable(state, 1)).toBe(true)
    expect(getDataLakeSpendableUnits(tickDataLakePoolDrain(1e6)(state), 1)).toBe(1)
  })

  it('the pool tap bonus speeds the drain ×(1 + bonus%) — the lake is a pool consumer', () => {
    const drained = extra => 80_000 - tickDataLakePoolDrain(0.001)(pool(extra)).intro.poolBuffers[1]
    expect(drained({})).toBeGreaterThan(0)
    expect(drained({ poolTapBonusPercents: { 1: 100 } })).toBeCloseTo(2 * drained({}), 6)
  })

  it('moves bits from the pool buffer into its lake, even while an upgrade is diverting the Data Stream', () => {
    const state = pool({ capacityUpgradeQueued: true })
    const after = tickDataLakePoolDrain(1e6)(state)
    // A fresh lake is exactly its 1-unit buffer (one smallest-disk's worth of bits).
    expect(getDataLakeSpendableUnits(after, 1)).toBe(1)
    expect(after.intro.poolBuffers[1]).toBe(80_000 - DISK_LADDER_BASE_SIZE_BITS)
    expect(after.intro.bits).toBe(0) // the Data Stream itself is untouched
  })

  it('waits while any built disk in the pool is still empty (disk filling comes first)', () => {
    const state = pool({ disks: { ...full, [sizes[1]]: 0 } })
    expect(areStoragePoolDisksFull(state, 1)).toBe(false)
    expect(tickDataLakePoolDrain(1e6)(state)).toBe(state)
  })

  it('waits while a disk build is in progress in the pool (provisioning comes before the lake)', () => {
    const partial = { [sizes[0]]: 3 }
    const base = { disksBuiltTotal: partial, disks: partial }
    const funding = pool({ ...base, diskProvisionPasses: { [sizes[0]]: 1 } })
    expect(isStoragePoolProvisioningInProgress(funding, 1)).toBe(true)
    expect(tickDataLakePoolDrain(1e6)(funding)).toBe(funding)
    const queued = pool({ ...base, diskBuildQueued: true })
    expect(isStoragePoolProvisioningInProgress(queued, 1)).toBe(true)
    expect(tickDataLakePoolDrain(1e6)(queued)).toBe(queued)
    // Merely being able to provision another disk isn't "in progress".
    expect(isStoragePoolProvisioningInProgress(pool(base), 1)).toBe(false)
  })

  it('is unavailable once the lake buffer is full and nothing can move out of it', () => {
    const maxed = tickDataLakePoolDrain(1e6)(pool()) // a fresh lake is exactly its 1-unit buffer
    expect(isDataLakeBufferFull(maxed, 1)).toBe(true)
    expect(isDataLakePoolDrainAvailable(maxed, 1)).toBe(false)
    expect(tickDataLakePoolDrain(1e6)(maxed)).toBe(maxed)
  })

  it('leaves the read cache\'s own refill claim in the buffer (and reports nothing to drain)', () => {
    const state = pool({ diskCache: {}, poolBuffers: { 1: DISK_LADDER_BASE_SIZE_BITS } })
    expect(isDataLakePoolDrainAvailable(state, 1)).toBe(false)
    expect(tickDataLakePoolDrain(1e6)(state)).toBe(state)
  })

  it('a full eligible pool feeds its lake at most once per tick (overflow yields to the drain)', () => {
    const seed = pool({ bits: 1e9, capacity: 32_000_000 })
    const state = { ...seed, intro: { ...seed.intro, poolBuffers: { 1: getPoolBufferCapacity(seed, 1) } } }
    const rate = getStoragePoolBandwidth(state, 1)
    const dt = 0.001
    const before = getDataLakeDepositedUnits(1)(state) * DISK_LADDER_BASE_SIZE_BITS + (state.intro.dataLakes?.[1]?.fillBits ?? 0)
    const after = tickDataLakePoolDrain(dt)(tickPoolBufferFill(dt)(state))
    const lake = after.intro.dataLakes[1]
    const gained = getDataLakeDepositedUnits(1)(after) * DISK_LADDER_BASE_SIZE_BITS + (lake?.fillBits ?? 0) - before
    expect(gained).toBeGreaterThan(0)
    expect(gained).toBeLessThanOrEqual(rate * dt + 1e-6)
  })

  it('does not start a lake disk unless the pool buffer is full', () => {
    const state = pool({ poolBuffers: { 1: 79_999 } })
    expect(isDataLakePoolDrainAvailable(state, 1)).toBe(false)
    expect(tickDataLakePoolDrain(1e6)(state)).toBe(state)
  })

  it('never interrupts a lake disk already under way — not for a non-full buffer, an empty disk, a build in progress or the read cache\'s claim', () => {
    const lake = { ...getDataLakeTier(createInitialGameState(), 1), fillBits: 1 }
    const state = pool({
      dataLakes: { ...createInitialGameState().intro.dataLakes, 1: lake },
      disks: { ...full, [sizes[1]]: 0 },
      diskBuildQueued: true,
      diskCache: {},
      poolBuffers: { 1: DISK_LADDER_BASE_SIZE_BITS },
    })
    expect(areStoragePoolDisksFull(state, 1)).toBe(false)
    expect(isDataLakePoolDrainAvailable(state, 1)).toBe(true)
    const after = tickDataLakePoolDrain(1e6)(state)
    expect(isDataLakeBufferFull(after, 1)).toBe(true)
    expect(after.intro.poolBuffers[1]).toBe(1)
  })

  it('fills at most one buffer unit per call — the next one needs the buffer emptied and a full pool again', () => {
    const lake = { ...getDataLakeTier(createInitialGameState(), 1), capacityLevel: 1 }
    const state = pool({ dataLakes: { ...createInitialGameState().intro.dataLakes, 1: lake } })
    const after = tickDataLakePoolDrain(1e6)(state)
    expect(getDataLakeDepositedUnits(1)(after)).toBe(0) // the buffer is not a disk until a transfer moves it
    expect(getDataLakeFillBits(after, 1)).toBe(DISK_LADDER_BASE_SIZE_BITS)
    expect(isDataLakePoolDrainAvailable(after, 1)).toBe(false)
    expect(tickDataLakePoolDrain(1e6)(after)).toBe(after)
  })

  it('skips a lake the overflow branch already fed this tick (no double credit on the tick a disk starts)', () => {
    const lake = { ...getDataLakeTier(createInitialGameState(), 1), capacityLevel: 1 }
    const seed = pool({
      bits: 1e9,
      capacity: 32_000_000,
      disks: { ...full, [sizes[1]]: 0 },
      dataLakes: { ...createInitialGameState().intro.dataLakes, 1: lake },
    })
    const state = { ...seed, intro: { ...seed.intro, poolBuffers: { 1: getPoolBufferCapacity(seed, 1) } } }
    const afterFill = tickPoolBufferFill(0.001)(state)
    expect(getDataLakeFillBits(afterFill, 1)).toBeGreaterThan(0)
    expect(tickDataLakePoolDrain(0.001, state)(afterFill)).toBe(afterFill)
    expect(tickDataLakePoolDrain(0.001)(afterFill)).not.toBe(afterFill)
  })

  it('is paced by the pool\'s Bandwidth', () => {
    const state = pool()
    const rate = getStoragePoolBandwidth(state, 1)
    const after = tickDataLakePoolDrain(0.001)(state)
    expect(80_000 - after.intro.poolBuffers[1]).toBeCloseTo(rate * 0.1 * 0.001, 6) // lake speed = 10% of pool Bandwidth
  })
})

describe('getNextSiDoubledValue', () => {
  it('doubles plainly below the 64-Byte deviation point', () => {
    expect(getNextSiDoubledValue(BITS_PER_BYTE * 1)).toBe(BITS_PER_BYTE * 2)
    expect(getNextSiDoubledValue(BITS_PER_BYTE * 32)).toBe(BITS_PER_BYTE * 64)
  })

  it('deviates from 64 to 125 instead of doubling to 128', () => {
    expect(getNextSiDoubledValue(BITS_PER_BYTE * 64)).toBe(BITS_PER_BYTE * 125)
  })

  it('resumes plain doubling after the deviation', () => {
    expect(getNextSiDoubledValue(BITS_PER_BYTE * 125)).toBe(BITS_PER_BYTE * 250)
  })

  it('repeats the same 64→125 deviation once per decade of ten doublings', () => {
    expect(getNextSiDoubledValue(BITS_PER_BYTE * 64_000)).toBe(BITS_PER_BYTE * 125_000)
  })

  it('operates on bits, converting to/from Bytes internally', () => {
    expect(getNextSiDoubledValue(8)).toBe(16) // 1 Byte -> 2 Bytes, expressed in bits
  })
})

describe('storage pools', () => {
  it('derives a decade-power Capacity from intro.capacity\'s plain binary doubling count, distinct from the raw binary value', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: 8 * 2 ** 14, // 14 doublings from 1 Byte = 16,384 Bytes raw (binary-clean, decade-unclean)
    })
    expect(state.intro.capacity).toBe(131_072) // 16,384 Bytes in bits — not what the pool itself shows
    expect(getStoragePoolCapacity(state, 1)).toBe(80_000) // 10,000 Bytes (10^4, decade power) in bits instead
  })

  it('pool 1 Capacity climbs 1 KB → 10 KB → 100 KB (the pool\'s own ceiling), jumping only at each decade threshold and holding flat in between', () => {
    const capacityAtDoublings = steps => withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: BITS_PER_BYTE * (2 ** steps),
    })
    // 10-13 doublings all land in [8,192, 65,536) bits raw — Capacity holds at a flat 1 KB
    // (8,000 bits) throughout, only jumping once intro.capacity actually crosses the next decade.
    expect(getStoragePoolCapacity(capacityAtDoublings(10), 1)).toBe(8_000)
    expect(getStoragePoolCapacity(capacityAtDoublings(12), 1)).toBe(8_000)
    expect(getStoragePoolCapacity(capacityAtDoublings(13), 1)).toBe(8_000)
    // Crossing into 14 doublings (131,072 bits raw) jumps Capacity straight to 10 KB — no
    // intermediate SI-clean-style steps (2 KB/4 KB/etc.) in between.
    expect(getStoragePoolCapacity(capacityAtDoublings(14), 1)).toBe(80_000)
    expect(getStoragePoolCapacity(capacityAtDoublings(16), 1)).toBe(80_000)
    // 17 doublings crosses into 100 KB — pool 1's own ceiling (INTRO_CAPACITY_CAP_BITS), where it
    // then clamps regardless of how much further intro.capacity keeps doubling past this point.
    expect(getStoragePoolCapacity(capacityAtDoublings(17), 1)).toBe(INTRO_CAPACITY_CAP_BITS)
    expect(getStoragePoolCapacity(capacityAtDoublings(19), 1)).toBe(INTRO_CAPACITY_CAP_BITS)
    expect(getStoragePoolCapacity(capacityAtDoublings(20), 1)).toBe(INTRO_CAPACITY_CAP_BITS)
    expect(getStoragePoolCapacity(capacityAtDoublings(30), 1)).toBe(INTRO_CAPACITY_CAP_BITS)
  })

  it('each decade Capacity step exactly funds the disk-build cost one step behind it — reaching "10 KB" Capacity affords a 1 KB disk\'s own 80,000-bit build cost', () => {
    const size1KB = getDiskLadderSizeBits(1)
    // The flat DISK_BUILD_COST_MULTIPLIER-times total, not getDiskCost's own ordinal-scaled figure
    // (which now varies per disk) — this test checks the decade-power Capacity ladder's own fixed
    // relationship to that flat constant, independent of which disk ordinal is currently being built.
    const cost1KB = size1KB * DISK_BUILD_COST_MULTIPLIER
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: BITS_PER_BYTE * (2 ** 14), // crosses into the 10 KB Capacity step
    })
    expect(getStoragePoolCapacity(state, 1)).toBe(cost1KB)
  })

  it('stays SI-clean at very large doubling counts — pool 8\'s own boundary (N=90), reachable within a single Era — where an iterative transform would lose precision and pick the wrong decade multiplier past Number.MAX_SAFE_INTEGER', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: 8 * 2 ** 90, // exactly pool 8's own ceiling in raw binary doubling terms
      disksBuiltTotal: Object.fromEntries(
        // isStoragePoolUnlocked(state, poolIndex) checks the PRECEDING pool's own 3 disk sizes
        // (completing pool N's arrays unlocks pool N+1) — sizes 1-21 covers pools 1-7's own three
        // sizes each, satisfying pools 2 through 8's sequential unlock checks in turn
        [...Array(21)].map((_, index) => [getDiskLadderSizeBits(index + 1), DISK_ARRAY_LADDER_CAP]),
      ),
    })
    expect(getUnlockedStoragePoolCount(state)).toBe(8)
    // 1e26 Bytes exactly — pool 8's own SI ceiling (10x smaller than an earlier 1e27-Byte bound,
    // see DISK_BUILD_COST_MULTIPLIER/Provision Disk's own funding-pass split in engine.js); a naive
    // iterative getNextSiDoubledValue walk would drift to the wrong decade multiplier well before
    // reaching this raw magnitude regardless of exactly which decade the ceiling itself lands on
    // (verified independently before this fix)
    expect(getStoragePoolCapacity(state, 8)).toBe(1e26 * BITS_PER_BYTE)
  })

  it('each pool\'s Capacity end bound exactly equals its own largest disk\'s FACE VALUE (one Provision Disk funding pass) — not that disk\'s own build cost', () => {
    // Each pool spans exactly 3 disk-ladder steps (DISK_LADDER_SIZE_MULTIPLIER progression), so
    // pool n's own largest disk sits at ladder step 3n — this ties the pool boundary formula
    // directly to the disk ladder itself, rather than asserting a parallel but independently
    // hardcoded number, so it would catch future drift if DISK_BUILD_COST_MULTIPLIER,
    // DISK_LADDER_SIZE_MULTIPLIER, or the "3 sizes per pool" grouping ever changed independently.
    for (let poolIndex = 1; poolIndex <= DATA_LAKE_TIER_COUNT; poolIndex += 1) {
      const largestDiskFaceValue = getDiskLadderSizeBits(poolIndex * 3)
      const endBits = getStoragePoolMemoryBounds(poolIndex).endBits
      // Compares the RATIO, not the raw values — both sides are computed via different floating-
      // point paths (a divided power-of-1000 vs. a repeated ×10 ladder walk) that can drift by a
      // few ULPs at large magnitudes despite being mathematically identical.
      expect(endBits / largestDiskFaceValue).toBeCloseTo(1, 9)
      // The ratio check above tolerates a few ULPs either side of 1, but provisionDisk's
      // Math.floor(bufferBits / size) is a hard cutoff: even a ULP short of the disk's face value
      // reads as 0 affordable passes. A fully-funded buffer must always afford at least one pass of
      // its own pool's largest disk, or that pool's final disk array could never start (this is
      // exactly the pool-10 regression a divide-then-multiply ordering in
      // getStoragePoolMemoryBounds previously introduced).
      expect(Math.floor(endBits / largestDiskFaceValue)).toBeGreaterThanOrEqual(1)
    }
  })

  it('snaps a pool\'s Bandwidth cap down to the nearest SI-clean value below Capacity^DATA_STREAM_SPEED_EXPONENT', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: 8 * 2 ** 14, // pool Capacity derives to 16,000 Bytes; 16,000^0.5 ≈ 126 Bytes/sec
    })
    expect(getStoragePoolBandwidth(state, 1)).toBe(1_000) // 125 Bytes/sec (SI-clean), not a raw ~126
  })

  it('unlocks pool 2 only after all three pool 1 arrays reach the build cap', () => {
    const partial = withIntro(createInitialGameState(), {
      disksBuiltTotal: {
        [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP,
        [FIRST_DISK_SIZE * 10]: DISK_ARRAY_LADDER_CAP,
        [FIRST_DISK_SIZE * 100]: DISK_ARRAY_LADDER_CAP - 1,
      },
    })
    expect(isStoragePoolUnlocked(partial, 2)).toBe(false)
    const complete = withIntro(partial, {
      disksBuiltTotal: {
        ...partial.intro.disksBuiltTotal,
        [FIRST_DISK_SIZE * 100]: DISK_ARRAY_LADDER_CAP,
      },
    })
    expect(isStoragePoolUnlocked(complete, 2)).toBe(true)
    expect(getUnlockedStoragePoolCount(complete)).toBe(2)
  })

  it('getPoolCapacityUnlockThresholdBits is 1024^poolIndex Bytes: 1 KiB for pool 1, 1 MiB for pool 2, 1 GiB for pool 3', () => {
    expect(getPoolCapacityUnlockThresholdBits(1)).toBe(1024 * BITS_PER_BYTE)
    expect(getPoolCapacityUnlockThresholdBits(2)).toBe(1024 * 1024 * BITS_PER_BYTE)
    expect(getPoolCapacityUnlockThresholdBits(3)).toBe(1024 * 1024 * 1024 * BITS_PER_BYTE)
  })

  it('getVisibleStoragePoolCount stays behind getUnlockedStoragePoolCount when a pool\'s disk-build condition is met but its own capacity threshold is not', () => {
    // Pool 1 + pool 2's own three disk sizes all fully built — disk-build progress alone says
    // pool 3 is unlocked (getUnlockedStoragePoolCount === 3) — but capacity is only 2 MiB, above
    // pool 2's own 1 MiB threshold yet below pool 3's own 1 GiB one, so pool 3's CARD stays hidden.
    const state = withIntro(createInitialGameState(), {
      capacity: 1024 * 1024 * 2 * BITS_PER_BYTE,
      disksBuiltTotal: Object.fromEntries(
        [...Array(6)].map((_, index) => [getDiskLadderSizeBits(index + 1), DISK_ARRAY_LADDER_CAP]),
      ),
    })
    expect(getUnlockedStoragePoolCount(state)).toBe(3)
    expect(getVisibleStoragePoolCount(state)).toBe(2)
  })

  it('getVisibleStoragePoolCount reaches a pool the instant its capacity threshold is crossed, once its disk-build condition is already met', () => {
    const base = withIntro(createInitialGameState(), {
      disksBuiltTotal: Object.fromEntries(
        [...Array(3)].map((_, index) => [getDiskLadderSizeBits(index + 1), DISK_ARRAY_LADDER_CAP]),
      ),
    })
    const belowThreshold = withIntro(base, { capacity: getPoolCapacityUnlockThresholdBits(2) - 1 })
    expect(getVisibleStoragePoolCount(belowThreshold)).toBe(1)
    const atThreshold = withIntro(base, { capacity: getPoolCapacityUnlockThresholdBits(2) })
    expect(getVisibleStoragePoolCount(atThreshold)).toBe(2)
  })

  it('a pool that is disk-build-complete still reads 0 Bandwidth/Capacity until ITS OWN Capacity threshold is separately crossed — pool LIVENESS and disk PROVISIONING are independent chains', () => {
    // Pool 1 fully built (all 3 of its own ladder sizes) unlocks pool 2 for DISK PROVISIONING
    // purposes (isStoragePoolUnlocked/getUnlockedStoragePoolCount) — but pool 2's own Bandwidth/
    // Capacity (getStoragePoolBandwidth/getStoragePoolCapacity, both keyed on
    // getVisibleStoragePoolCount) stay locked at 0 until the Data Stream's raw Capacity separately
    // reaches pool 2's own threshold. "The disk prerequisites are pool to pool; pool prerequisite
    // is just the Data Stream Capacity threshold" — the two were folded into one shared primitive
    // once already and reverted (see docs/DESIGN_HISTORY.md); this is the regression that reversion
    // guards against in the other direction.
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      bits: 0,
      capacity: getPoolCapacityUnlockThresholdBits(2) - 1, // one bit short of pool 2's own threshold
      disksBuiltTotal: Object.fromEntries(
        [...Array(3)].map((_, index) => [getDiskLadderSizeBits(index + 1), DISK_ARRAY_LADDER_CAP]),
      ),
    })
    expect(getUnlockedStoragePoolCount(state)).toBe(2) // pool 2 IS disk-provisioning-reachable
    expect(getVisibleStoragePoolCount(state)).toBe(1) // but NOT yet live
    expect(getStoragePoolBandwidth(state, 2)).toBe(0)
    expect(getStoragePoolCapacity(state, 2)).toBe(0)
    // Pool 1's own values are entirely unaffected by pool 2's disk-build progress.
    expect(getStoragePoolCapacity(state, 1)).toBe(INTRO_CAPACITY_CAP_BITS)

    const afterThreshold = withIntro(state, { capacity: getPoolCapacityUnlockThresholdBits(2) })
    expect(getVisibleStoragePoolCount(afterThreshold)).toBe(2)
    expect(getStoragePoolBandwidth(afterThreshold, 2)).toBeGreaterThan(0)
    expect(getStoragePoolCapacity(afterThreshold, 2)).toBeGreaterThan(0)
  })

  it('caps a pool\'s own Bandwidth at its own Capacity (in Bytes) ^ DATA_STREAM_SPEED_EXPONENT once the production rate outgrows it', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      // Pool 1's own Capacity is hard-bounded at INTRO_CAPACITY_CAP_BITS (800,000 bits =
      // 100,000 Bytes, a clean SI 100 KB — see POOL_CAPACITY_SI_STEP in layers.js);
      // (100,000 Bytes)^0.5 ≈ 316 Bytes/sec, SI-clean-snapped to 250 Bytes/sec =
      // 2,000 bits/sec — the clean SI Bandwidth cap the pool's own 100 KB Capacity produces. Pin the
      // Speed basis at Capacity so the raw stream rate is above that cap.
      capacity: INTRO_CAPACITY_CAP_BITS, speedCapacity: INTRO_CAPACITY_CAP_BITS,
    })
    expect(getIntroProductionRate(state.intro)).toBeGreaterThanOrEqual(2_000)
    expect(getStoragePoolBandwidth(state, 1)).toBe(2_000)
  })

  it('Bandwidth is the SI-clean equivalent of the Capacity^DATA_STREAM_SPEED_EXPONENT bound once the derived rate outgrows it', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: 40_000_000, // pool 1 Capacity 100 KB; (100,000 B)^0.5 ≈ 316 B/s vs the higher derived Speed
    })
    expect(getIntroProductionRate(state.intro)).toBeGreaterThan(768 * BITS_PER_BYTE)
    // bound ≈ 316 Bytes/sec → SI-clean 250 Bytes/sec = 2,000 bits/sec
    expect(getStoragePoolBandwidth(state, 1)).toBe(2_000)
  })

  it('Bandwidth still matches the plain-binary derived rate below the 64→125 SI-clean deviation', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      // A Speed basis giving a raw ~16 B/s (128 bits/sec) sits below pool 1's own 1 KB Capacity cap
      // (1000^0.5 ≈ 32 B/s), so Bandwidth is just the raw rate in its SI-clean form (16 B/s).
      capacity: 8 * 2 ** 10,
      speedCapacity: basisBitsForRawRate(16),
    })
    expect(getIntroProductionRate(state.intro)).toBeCloseTo(128, 0)
    expect(getStoragePoolBandwidth(state, 1)).toBe(128)
  })

  it('Bandwidth diverges from the raw binary rate past 64 Bytes/sec, e.g. a raw 256 Bytes/sec rate reads as a clean 250', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: INTRO_CAPACITY_CAP_BITS, // pool 1 maxed — its cap ((100,000 B)^0.5 ≈ 316 B/s) is above the raw rate
      speedCapacity: basisBitsForRawRate(256), // raw rate ≈ 256 B/s
    })
    expect(getIntroProductionRate(state.intro)).toBeCloseTo(256 * BITS_PER_BYTE, 0)
    expect(getStoragePoolBandwidth(state, 1)).toBe(2000) // 250 Bytes/sec (SI-clean), not the raw 256
  })

  it('is unaffected by disk-build progress — the true cap depends purely on Capacity vs. the FINAL pool\'s own ceiling', () => {
    // Pool 1's own ceiling is nowhere near the true final cap (the last pool's own end bound), so
    // the upgrade stays available at this Capacity regardless of how many disks have been built —
    // isMemoryCapacityAtCap must never re-couple to disk-build progress (see docs/DESIGN_HISTORY.md
    // for the incident this guards against).
    const noDisksBuilt = withIntro(createInitialGameState(), { capacity: INTRO_CAPACITY_CAP_BITS, disksBuiltTotal: {} })
    const pool1Complete = withIntro(createInitialGameState(), {
      capacity: INTRO_CAPACITY_CAP_BITS,
      disksBuiltTotal: {
        [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP,
        [FIRST_DISK_SIZE * 10]: DISK_ARRAY_LADDER_CAP,
        [FIRST_DISK_SIZE * 100]: DISK_ARRAY_LADDER_CAP,
      },
    })
    expect(isMemoryCapacityAtCap(noDisksBuilt)).toBe(false)
    expect(getUnlockedStoragePoolCount(pool1Complete)).toBe(2)
    expect(isMemoryCapacityAtCap(pool1Complete)).toBe(false)
  })
})

describe('pool buffers', () => {
  it('getPoolBufferCapacity matches the pool\'s own Capacity exactly', () => {
    // The fraction is 1 — the buffer's own ceiling matches the pool's Capacity exactly (see
    // getPoolBufferCapacity's own doc comment for why any meaningfully smaller fraction leaves a
    // pool's own largest disk permanently unaffordable).
    const state = withIntro(createInitialGameState(), { capacity: 4_000_000 })
    expect(getPoolBufferCapacity(state, 1)).toBe(getStoragePoolCapacity(state, 1))
    expect(getPoolBufferCapacity(state, 1)).toBe(800_000) // 100,000 Bytes (10^5, decade power)
  })

  it('getPoolBufferBits defaults to 0 for an untouched pool', () => {
    expect(getPoolBufferBits(createInitialGameState(), 1)).toBe(0)
  })

  it('tickPoolBufferFill is a same-reference no-op below INTRO_DISK_UNLOCK_CAPACITY, even with production flowing', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: true, capacity: INTRO_DISK_UNLOCK_CAPACITY - 1 })
    expect(tickPoolBufferFill(1)(state)).toBe(state)
  })

  it('tickPoolBufferFill transfers bits out of intro.bits into the pool\'s own buffer, capped at its own Bandwidth × elapsedSeconds', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      bits: 1000,
      // Pool 1's own Capacity is hard-clamped to INTRO_CAPACITY_CAP_BITS (800,000 bits =
      // 100,000 Bytes) regardless of this seeded value; its Bandwidth cap is (100,000 Bytes)^0.8 =
      // 10,000 Bytes/sec (SI-snapped to 8,000 = 64,000 bits/sec) — plenty above the 1,000-bit balance
      // below, so the exact number doesn't matter here (see getStoragePoolBandwidth).
      capacity: 32_000_000,
    })
    const after = tickPoolBufferFill(1)(state)
    expect(after.intro.poolBuffers[1]).toBe(1000)
    expect(after.intro.bits).toBe(0)
  })

  it('tickPoolBufferFill stops the BUFFER at its own room, but the leftover reserved production for that same tick still overflows into the pool\'s own (fresh, 1-unit-capacity) Data Lake rather than just sitting unused in intro.bits — capped at exactly what that lake can hold, with the rest correctly left in intro.bits rather than destroyed', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      bits: 1_000_000,
      // 16 doublings from the 1-Byte start — its decade-power pool equivalent is exactly 10,000
      // Bytes (80,000 bits), deliberately below the seeded bits balance.
      capacity: 8 * 2 ** 16,
      // Automatic overflow only feeds a lake once its own pool is entirely COMPLETE
      // (isStoragePoolFullyBuilt) — every one of pool 1's three ladder sizes fully built, not
      // merely isDataLakePoolReady's own single-disk gate.
      disksBuiltTotal: {
        [DISK_LADDER_BASE_SIZE_BITS]: DISK_ARRAY_LADDER_CAP,
        [DISK_LADDER_BASE_SIZE_BITS * DISK_LADDER_SIZE_MULTIPLIER]: DISK_ARRAY_LADDER_CAP,
        [DISK_LADDER_BASE_SIZE_BITS * DISK_LADDER_SIZE_MULTIPLIER ** 2]: DISK_ARRAY_LADDER_CAP,
      },
    })
    const after = tickPoolBufferFill(1e6)(state) // ample elapsed time — room, not rate, binds
    const bufferCapacity = getPoolBufferCapacity(state, 1)
    expect(bufferCapacity).toBe(80_000)
    expect(after.intro.poolBuffers[1]).toBe(bufferCapacity)
    // A fresh (capacityLevel 0) lake 1 can only ever hold 1 unit — exactly its own ×1 disk size
    // (kb1 bits) — so with this much leftover production it maxes out completely this same tick.
    expect(getDataLakeSpendableUnits(after, 1)).toBe(1) // the full 1-unit buffer
    expect(isDataLakeBoosterUnlocked(after, 1)).toBe(true)
    // Everything beyond what the buffer AND the (now-full) lake could absorb stays as ordinary
    // Bits — not destroyed, even though the raw overflow this tick vastly exceeded the lake's own
    // tiny capacity (see fillDataLakeDisks's unconsumedBits / docs/DESIGN_HISTORY.md).
    expect(after.intro.bits).toBe(1_000_000 - bufferCapacity - DISK_LADDER_BASE_SIZE_BITS)
  })

  it('tickPoolBufferFill allocates "leftover speed" across unlocked pools ascending — an earlier pool\'s own Bandwidth cap always claims first', () => {
    const kb100 = FIRST_DISK_SIZE * 100
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      bits: 1_000_000,
      // Pool 1's own Capacity is hard-bounded at INTRO_CAPACITY_CAP_BITS (800,000 bits, a
      // clean SI 100 KB) regardless of the shared Capacity's own magnitude; pool 1 Bandwidth cap
      // = (100,000 Bytes)^0.75 ≈ 5,623 Bytes/sec, SI-clean-snapped to 4,000 Bytes/sec = 32,000 bits/sec.
      capacity: 32_000_000,
      disksBuiltTotal: {
        [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP,
        [FIRST_DISK_SIZE * 10]: DISK_ARRAY_LADDER_CAP,
        [kb100]: DISK_ARRAY_LADDER_CAP,
      }, // unlocks pool 2
      // Pool 1's buffer starts at exactly 50% of its own Capacity (800,000 / 2) so its
      // fill-based multiplier (see FILL_MULTIPLIER_* in layers.js) is neutral (100%) — this test
      // is about the leftover-speed reservation order, not the multiplier, which gets its own
      // dedicated coverage elsewhere.
      poolBuffers: { 1: 400_000 },
    })
    const after = tickPoolBufferFill(1)(state)
    // Pool 1 reserves exactly its own 2,000 bits/sec cap off the top of the shared rate; pool 2
    // gets whatever's left of the (effectively unlimited, here) remaining rate, still bounded by
    // its own Bandwidth cap and buffer room.
    const pool1Transfer = after.intro.poolBuffers[1] - 400_000
    const pool2Transfer = after.intro.poolBuffers[2]
    const pool1Cap = getPoolBufferCapacity(state, 1)
    const pool1Rate = getPoolAvailableFillRate(state, 1)
    expect(pool1Transfer).toBeCloseTo(getFillCurveDelta(400_000, pool1Cap, pool1Rate, 1, 2))
    expect(pool2Transfer).toBeGreaterThan(0)
    expect(after.intro.bits).toBe(1_000_000 - pool1Transfer - pool2Transfer)
  })

  it('tickPoolBufferFill is a same-reference no-op with nothing to transfer (empty Buffer)', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: true, bits: 0, capacity: 4_000_000 })
    expect(tickPoolBufferFill(1)(state)).toBe(state)
  })

})

describe('queueDiskBuild / clearDiskBuildQueue / tickQueuedDiskBuild', () => {
  it('queueDiskBuild arms diskBuildQueued after the KB pool is live', () => {
    expect(queueDiskBuild(createInitialGameState()).intro.diskBuildQueued).toBe(false)
    const state = withIntro(createInitialGameState(), { capacity: INTRO_DISK_UNLOCK_CAPACITY })
    const queued = queueDiskBuild(state)
    expect(queued).not.toBe(state)
    expect(queued.intro.diskBuildQueued).toBe(true)
  })

  it('queueDiskBuild is a same-reference no-op while a build is already in progress', () => {
    const state = withIntro(createInitialGameState(), {
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 5, totalSeconds: 10 },
    })
    expect(queueDiskBuild(state)).toBe(state)
  })

  it('queueDiskBuild is a same-reference no-op once already queued', () => {
    const state = withIntro(createInitialGameState(), { diskBuildQueued: true })
    expect(queueDiskBuild(state)).toBe(state)
  })

  it('queueDiskBuild is a same-reference no-op once the disk ladder is exhausted for active pools', () => {
    const disksBuiltTotal = {}
    for (let step = 1; step <= DATA_LAKE_TIER_COUNT * 3; step += 1) {
      disksBuiltTotal[getDiskLadderSizeBits(step)] = DISK_ARRAY_LADDER_CAP
    }
    const state = withIntro(createInitialGameState(), { disksBuiltTotal })
    expect(isDiskLadderExhaustedForActivePools(state)).toBe(true)
    expect(queueDiskBuild(state)).toBe(state)
  })

  it('clearDiskBuildQueue disarms it, and is a same-reference no-op once already clear', () => {
    const queued = withIntro(createInitialGameState(), { diskBuildQueued: true })
    const cleared = clearDiskBuildQueue(queued)
    expect(cleared.intro.diskBuildQueued).toBe(false)
    expect(clearDiskBuildQueue(cleared)).toBe(cleared)
  })

  it('a queued build takes its turn inside tickGame once the forced priority chain clears', () => {
    let state = withIntro(createInitialGameState(), {
      byteCreated: true,
      diskBuildQueued: true,
      bits: 0,
      capacity: 4_000_000,
    })
    // Ample elapsed time both funds the pool buffer (via tickPoolBufferFill) and lets the queued
    // build fire the same call, end to end, exactly as a real player leaving the queue armed would
    // experience it.
    state = tickGame(1000)(state)
    expect(state.intro.diskBuildQueued).toBe(false)
    expect(state.intro.disksBuiltTotal[FIRST_DISK_SIZE]).toBe(1)
  })

  it('diskBuildQueued is permanent — carried over unchanged by a real Prestige', () => {
    const state = withMoney(withIntro(createInitialGameState(), { diskBuildQueued: true }), PURGE_THRESHOLD)
    expect(purgeGame(state).intro.diskBuildQueued).toBe(true)
  })

  it('diskProvisionPasses is permanent — a partially-funded disk keeps its passes through a real Prestige', () => {
    const state = withMoney(withIntro(createInitialGameState(), {
      diskProvisionPasses: { [FIRST_DISK_SIZE]: 3 },
    }), PURGE_THRESHOLD)
    expect(purgeGame(state).intro.diskProvisionPasses).toEqual({ [FIRST_DISK_SIZE]: 3 })
  })
})

describe('queueIntroCapacityUpgrade', () => {
  it('queues a Capacity upgrade before the Buffer is full', () => {
    const state = withIntro(createInitialGameState(), { bits: 1, capacity: INTRO_STARTING_CAPACITY, byteCreated: true })
    const queued = queueIntroCapacityUpgrade(state)
    expect(queued).not.toBe(state)
    expect(queued.intro.capacityUpgradeQueued).toBe(true)
  })

  it('clearIntroCapacityUpgradeQueue clears a legacy queued flag', () => {
    const queued = withIntro(createInitialGameState(), { capacityUpgradeQueued: true })
    const cleared = clearIntroCapacityUpgradeQueue(queued)
    expect(cleared.intro.capacityUpgradeQueued).toBe(false)
    expect(clearIntroCapacityUpgradeQueue(cleared)).toBe(cleared)
  })

  it('refuses to queue once Capacity is already at the FINAL pool\'s own end bound', () => {
    const state = withIntro(createInitialGameState(), { capacity: getFinalPoolCapacityCapBits(), byteCreated: true })
    expect(queueIntroCapacityUpgrade(state)).toBe(state)
  })
})

describe('eraseAllComputeTokens', () => {
  it('wipes ladder balances and an active Boost, leaving unlock flags alone', () => {
    const state = withIntro(createInitialGameState(), {
      computeCores: 4,
      computeNodes: 2,
      autoMergeCoresIntoNode: true,
      computeCoresEverEarned: 20,
      computeBoosts: { burst: { queue: [1, 1], remainingSeconds: 30 } },
      computeCoresMergeRemainingSeconds: 15,
    })
    const after = eraseAllComputeTokens(state)
    expect(after.intro.computeCores).toBe(0)
    expect(after.intro.computeNodes).toBe(0)
    expect(after.intro.computeBoosts).toEqual({})
    expect(after.intro.computeCoresMergeRemainingSeconds).toBe(0)
    expect(after.intro.autoMergeCoresIntoNode).toBe(true)
    expect(after.intro.computeCoresEverEarned).toBe(20)
  })
})

describe('Bitrate gain across resets', () => {
  it('survives Reformat, Purge and Reboot', () => {
    const initial = createInitialGameState()
    const state = { ...initial, intro: { ...initial.intro, bitrateGainLevel: 2, byteCreated: true, mainGameUnlocked: true } }
    expect(resetByteFoundry(state).intro.bitrateGainLevel).toBe(2)
    expect(purgeGame({ ...state, resources: { ...state.resources, [MONEY_ID]: PURGE_THRESHOLD } }).intro.bitrateGainLevel).toBe(2)
    expect(eraGame({ ...state, purge: { ...state.purge, points: ERA_ELIGIBILITY_PP } }).intro.bitrateGainLevel).toBe(2)
  })
})

describe('Hackathon ladder across resets', () => {
  it('survives Reformat, Purge and Reboot', () => {
    const initial = createInitialGameState()
    const hackathon = { ...initial.hackathon, level: 4, joinedWeek: '2026-W46', joinedAt: 1, settledAt: 1 }
    const state = { ...initial, hackathon, intro: { ...initial.intro, byteCreated: true, mainGameUnlocked: true } }
    expect(resetByteFoundry(state).hackathon).toEqual(hackathon)
    expect(purgeGame({ ...state, resources: { ...state.resources, [MONEY_ID]: PURGE_THRESHOLD } }).hackathon).toEqual(hackathon)
    expect(eraGame({ ...state, purge: { ...state.purge, points: ERA_ELIGIBILITY_PP } }).hackathon).toEqual(hackathon)
  })
})

describe('resetByteFoundry', () => {
  it('keeps manual Power tiers and unlocks, but resets Auto-charge tiers even when paused', () => {
    const initial = createInitialGameState()
    const diskSize = INTRO_STARTING_CAPACITY * 8000
    const state = {
      ...initial,
      resources: { ...initial.resources, base: 50_000, tier01: 3 },
      owned: { ...initial.owned, tier01: 12, tier02: 2 },
      purge: { ...initial.purge, points: 42, count: 3, xp: 10 },
      autobuyers: { ...initial.autobuyers, tier01: true },
      computeAutoChargeEnabled: false,
      intro: {
        ...initial.intro,
        bits: 500,
        capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
        byteCreated: true,
        mainGameUnlocked: true,
        capacityUpgradeQueued: true,
        disks: { [diskSize]: 2 },
        disksBuiltTotal: { [diskSize]: 5 },
        diskCache: { [diskSize]: 100 },
        computeCores: 7,
        computeCoresEverEarned: 20,
        computeMergePageUnlocked: true,
        computeNodes: 4,
        computeClusters: 8,
        computeCoresMergeRemainingSeconds: 10,
        autoMergeCoresIntoNode: true,
        autoMergeClustersIntoNetwork: true,
        computeAutoBoostEnabled: false,
        computeDefaultBoostType: 'sustain',
        computeChargeSeconds: { 2: 3 },
        computeBoosts: { standard: { queue: [1, 2], remainingSeconds: 42 } },
      },
    }

    const after = resetByteFoundry(state)
    expect(after.intro.capacity).toBe(INTRO_STARTING_CAPACITY)
    expect(after.intro.bits).toBe(0)
    expect(after.intro.byteCreated).toBe(false)
    expect(after.intro.disks).toEqual({})
    expect(after.intro.disksBuiltTotal).toEqual({})
    expect(after.intro).toMatchObject({
      computeCores: 0, computeCoresEverEarned: 20, computeMergePageUnlocked: true,
      computeNodes: 4, computeClusters: 0, computeCoresMergeRemainingSeconds: 0,
      autoMergeCoresIntoNode: true, autoMergeClustersIntoNetwork: true,
      computeAutoBoostEnabled: false, computeDefaultBoostType: 'sustain', computeChargeSeconds: {},
      computeBoosts: { standard: { queue: [1, 2], remainingSeconds: 42 } },
    })
    expect(isComputeCoreConversionUnlocked(after)).toBe(true)
    expect(after.computeAutoChargeEnabled).toBe(false)
    expect(after.intro.mainGameUnlocked).toBe(true)
    expect(after.intro.foundryResetCaps).toEqual({
      lakes: {},
      byteCreated: true,
      speedCapacity: 400000,
      disksBuiltTotal: { [String(diskSize)]: 5 },
      diskProvisionPasses: {},
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
    })
    expect(after.resources).toEqual(state.resources)
    expect(after.owned).toEqual(state.owned)
    expect(after.purge).toEqual(state.purge)
  })

  it('keeps Power while Capacity rebuilds but applies the usual Power wipe to a new Capacity high', () => {
    const capacity = INTRO_COMPUTE_CORE_UNLOCK_CAPACITY
    const state = withIntro(createInitialGameState(), {
      byteCreated: true, capacity: capacity * 2, computeCores: 5,
    })
    const reset = resetByteFoundry(state)
    const rebuilding = withIntro(reset, { byteCreated: true, capacity, bits: capacity })
    const restored = upgradePoolCapacity(rebuilding)
    expect(restored.intro.capacity).toBe(state.intro.capacity)
    expect(restored.intro.computeCores).toBe(5)
    const expanded = upgradePoolCapacity(withIntro(restored, { bits: restored.intro.capacity }))
    expect(expanded.intro.capacity).toBe(restored.intro.capacity * 2)
    expect(expanded.intro.computeCores).toBe(0)
  })

  it('preserves Power on the last rebuild doubling for an older off-ladder Capacity high', () => {
    const capacity = INTRO_COMPUTE_CORE_UNLOCK_CAPACITY * 2
    const originalHigh = capacity * 1.5
    const state = withIntro(createInitialGameState(), { byteCreated: true, capacity: originalHigh, computeCores: 5 })
    const rebuilding = withIntro(resetByteFoundry(state), { byteCreated: true, capacity, bits: capacity })
    const restored = upgradePoolCapacity(rebuilding)
    expect(restored.intro.capacity).toBe(capacity * 2)
    expect(restored.intro.computeCores).toBe(5)
    expect(upgradePoolCapacity(withIntro(restored, { bits: restored.intro.capacity })).intro.computeCores).toBe(0)
  })

  it('keeps the manual tier’s next price even with lake auto-buy, but restarts the Auto-charge tier’s price', () => {
    const initial = createInitialGameState()
    const state = withIntro(initial, {
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeCores: 2,
      autoMergeNodesIntoCluster: true, computeNodes: 4,
      dataLakes: {
        ...initial.intro.dataLakes,
        1: { ...initial.intro.dataLakes[1], purchased: 3, depositedUnits: 4, capacityLevel: 1, boosterAuto: true },
        2: { ...initial.intro.dataLakes[2], purchased: 7 },
      },
      foundryResetCaps: { lakes: { 1: { capacityLevel: 1, purchased: 9 } } },
    })
    const reset = resetByteFoundry(state)
    expect(getBoosterPurchaseCost(1)(reset)).toBe(4)
    expect(getBoosterPurchaseCost(2)(reset)).toBe(1)
    expect(reset.intro.computeNodes).toBe(0)
    expect(reset.intro.autoMergeNodesIntoCluster).toBe(true)
    expect(reset.intro.foundryResetCaps.lakes[2].purchased).toBe(7)
    expect(getDataLakeBalanceUnits(reset, 1)).toBe(0)
    expect(isBoosterPurchaseAvailable(reset, 1)).toBe(false)
    expect(reset.intro.foundryResetCaps.lakes[1].purchased).toBe(3)
    expect(buyBooster(1)(reset)).toBe(reset)

    const rebuilt = withIntro(reset, {
      disksBuiltTotal: { [getDiskLadderSizeBits(1)]: DISK_ARRAY_LADDER_CAP },
    })
    const restored = tickFoundryResetConvenience(rebuilt)
    expect(restored.intro.dataLakes[1].capacityLevel).toBe(1)
    expect(restored.intro.computeCores).toBe(2)
    const fund = units => withIntro(restored, {
      dataLakes: { ...restored.intro.dataLakes, 1: { ...restored.intro.dataLakes[1], depositedUnits: units } },
    })
    const short = fund(3)
    expect(tickDataLakeAutoConvert(short).intro.computeCores).toBe(2)
    const paid = tickDataLakeAutoConvert(fund(4))
    expect(paid.intro.computeCores).toBe(3)
    expect(getBoosterPurchaseCost(1)(paid)).toBe(5)
  })

  it('merges caps across repeated Foundry resets', () => {
    const initial = createInitialGameState()
    const first = resetByteFoundry({
      ...initial,
      intro: {
        ...initial.intro,
        byteCreated: true,
        capacity: INTRO_DISK_UNLOCK_CAPACITY,
        disksBuiltTotal: { 8000: 3 },
        mainGameUnlocked: true,
      },
    })
    const second = resetByteFoundry({
      ...first,
      intro: {
        ...first.intro,
        byteCreated: true,
        capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
        disksBuiltTotal: { 8000: 1, 80000: 2 },
      },
    })
    expect(second.intro.foundryResetCaps.byteCreated).toBe(true)
    expect(second.intro.foundryResetCaps.disksBuiltTotal['8000']).toBe(3)
    expect(second.intro.foundryResetCaps.disksBuiltTotal['80000']).toBe(2)
    expect(second.intro.foundryResetCaps.capacity).toBe(INTRO_COMPUTE_CORE_UNLOCK_CAPACITY)
  })

  it('mergeFoundryUpgradeCaps never regresses Capacity progress when the right side is behind', () => {
    const ahead = { disksBuiltTotal: {}, byteCreated: true, capacity: INTRO_DISK_UNLOCK_CAPACITY }
    const behind = { disksBuiltTotal: {}, byteCreated: false, capacity: INTRO_STARTING_CAPACITY }
    const merged = mergeFoundryUpgradeCaps(ahead, behind)
    expect(merged.capacity).toBe(INTRO_DISK_UNLOCK_CAPACITY)
    expect(merged.byteCreated).toBe(true)
  })

  it('mergeFoundryUpgradeCaps never combines an earlier reset\'s higher pass count with a later reset\'s higher disk count for the same size (Devin Review finding)', () => {
    const size = String(getDiskLadderSizeBits(1))
    // Earlier reset: only 2 disks complete, but 9 of 10 passes already banked toward the 3rd.
    const earlier = {
      byteCreated: false,
      disksBuiltTotal: { [size]: 2 }, diskProvisionPasses: { [size]: 9 }, capacity: INTRO_STARTING_CAPACITY,
    }
    // Later reset: 5 disks complete now, with nothing currently in progress.
    const later = {
      byteCreated: false,
      disksBuiltTotal: { [size]: 5 }, diskProvisionPasses: {}, capacity: INTRO_STARTING_CAPACITY,
    }
    const merged = mergeFoundryUpgradeCaps(earlier, later)
    // Independently maximizing each axis would wrongly produce { disksBuiltTotal: 5, diskProvisionPasses: 9 }
    // — a combination the player never actually had (9 passes were only ever banked toward the 3rd
    // disk, back when only 2 were complete) — granting 9 unpaid passes toward whatever disk the
    // replay reaches once it catches up to 5. The later (more-advanced) snapshot's whole position
    // must win instead.
    expect(merged.disksBuiltTotal[size]).toBe(5)
    expect(merged.diskProvisionPasses[size]).toBeUndefined()
  })

  it('captureFoundryUpgradeCaps credits a fully-funded, mid-timed-build disk as one more completed disk (Devin Review finding)', () => {
    const size = getDiskLadderSizeBits(1)
    // provisionDisk clears diskProvisionPasses[size] the instant the final pass lands and the timer
    // starts (see provisionDisk), so at this exact moment the disk's whole cost has been paid but
    // disksBuiltTotal[size] hasn't incremented yet either — without the fix, this disk's already-
    // paid-for cost would vanish from the cap entirely rather than just losing partial progress.
    const caps = captureFoundryUpgradeCaps({
      disksBuiltTotal: { [size]: 2 },
      diskProvisionPasses: {},
      diskBuild: { size, remainingSeconds: 5, totalSeconds: 10 },
    })
    expect(caps.disksBuiltTotal[String(size)]).toBe(3)
    expect(caps.diskProvisionPasses[String(size)]).toBeUndefined()
  })

  it('keeps the Foundry gate closed when mainGameUnlocked was still false', () => {
    const state = withIntro(createInitialGameState(), {
      bits: 8,
      byteCreated: true,
      capacity: INTRO_DISK_UNLOCK_CAPACITY,
      mainGameUnlocked: false,
      disks: { 8000: 1 },
      computeCores: 2,
    })
    const after = resetByteFoundry(state)
    expect(after.intro.mainGameUnlocked).toBe(false)
    expect(after.intro.byteCreated).toBe(false)
    expect(after.intro.capacity).toBe(INTRO_STARTING_CAPACITY)
    expect(after.intro.foundryResetCaps.byteCreated).toBe(true)
  })
})

describe('tickFoundryResetConvenience', () => {
  it('auto-combines and then auto-upgrades Capacity up to the recorded cap through the progress-bar upgrade', () => {
    const caps = {
      byteCreated: true,
      disksBuiltTotal: {},
      capacity: INTRO_STARTING_CAPACITY * 10,
    }
    let state = withIntro(createInitialGameState(), {
      bits: INTRO_BYTE_COMBINE_COST,
      capacity: INTRO_STARTING_CAPACITY,
      foundryResetCaps: caps,
      mainGameUnlocked: true,
    })

    state = tickFoundryResetConvenience(state)
    expect(state.intro.byteCreated).toBe(true)
    // The Capacity upgrade is only QUEUED (ordinary progress bar) — nothing is paid or doubled instantly.
    expect(state.intro.capacityUpgradeQueued).toBe(true)
    expect(state.intro.capacity).toBe(INTRO_STARTING_CAPACITY)

    for (let i = 0; i < 60000 && state.intro.capacity < caps.capacity; i += 1) state = tickGame(1)(state)
    expect(state.intro.capacity).toBe(INTRO_STARTING_CAPACITY * 10)
  })

  it('is a no-op without foundryResetCaps', () => {
    const state = withIntro(createInitialGameState(), {
      bits: INTRO_BYTE_COMBINE_COST,
      capacity: INTRO_STARTING_CAPACITY * 10,
    })
    expect(tickFoundryResetConvenience(state)).toBe(state)
  })

  it('never auto-upgrades Capacity when the cap has no headroom above the current capacity', () => {
    const state = withIntro(createInitialGameState(), {
      bits: INTRO_STARTING_CAPACITY,
      capacity: INTRO_STARTING_CAPACITY,
      byteCreated: true,
      foundryResetCaps: {
        byteCreated: true,
        disksBuiltTotal: {},
      },
    })
    const after = tickFoundryResetConvenience(state)
    expect(after.intro.capacity).toBe(INTRO_STARTING_CAPACITY)
    expect(after.intro.capacityUpgradeQueued).toBe(false)
  })

  it('auto-queues the ordinary progress-bar Capacity upgrade during convenience', () => {
    const state = withIntro(createInitialGameState(), {
      bits: 1,
      capacity: INTRO_STARTING_CAPACITY,
      byteCreated: true,
      foundryResetCaps: {
        byteCreated: true,
        disksBuiltTotal: {},
        capacity: INTRO_CAPACITY_CAP_BITS,
      },
    })
    const after = tickFoundryResetConvenience(state)
    expect(after.intro.capacityUpgradeQueued).toBe(true)
    expect(after.intro.capacity).toBe(INTRO_STARTING_CAPACITY) // not raised until the bar fills
    expect(after.intro).toMatchObject({ bits: 0, capacityUpgradeProgress: 1 }) // the stored bit pours in
  })

  it('auto-Combine during convenience leaves Capacity on the doubling ladder', () => {
    const state = withIntro(createInitialGameState(), {
      bits: INTRO_BYTE_COMBINE_COST,
      capacity: INTRO_STARTING_CAPACITY,
      byteCreated: false,
      foundryResetCaps: {
        byteCreated: true,
        disksBuiltTotal: {},
        capacity: INTRO_CAPACITY_CAP_BITS,
      },
    })
    const after = tickFoundryResetConvenience(state)
    expect(after.intro.byteCreated).toBe(true)
    expect(after.intro.capacity).toBe(INTRO_STARTING_CAPACITY)
  })
})





// Base and forced-priority-turn predicates for the Byte Foundry's recurring "upgrade"
// actions — Disk Fill > Speed > Provision Disk > Compute; Capacity ×2 uses the shared full-Buffer
// ladder outside that ordering (see CLAUDE.md's "Byte Foundry" section).
describe('isDiskFillAvailable', () => {
  it('is false with no built disks', () => {
    expect(isDiskFillAvailable(withIntro(createInitialGameState(), {}))).toBe(false)
  })

  it('is true with a FULL disk whose own fixed corresponding tier is at its required level', () => {
    const state = withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1 } })
    expect(isDiskFillAvailable(state)).toBe(true)
  })

  it('is false with a FULL disk whose own fixed corresponding tier hasn\'t reached the required level yet', () => {
    const futureDiskSize = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), { disks: { [futureDiskSize]: 1 } })
    expect(isDiskFillAvailable(state)).toBe(false)
  })

  it('is false with a built disk that is still EMPTY', () => {
    const state = withIntro(createInitialGameState(), { disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 } })
    expect(isDiskFillAvailable(state)).toBe(false)
  })
})


describe('isProvisionDiskAvailable', () => {
  it('is true once pool 1\'s buffer can hold a pass — with an empty buffer (timed build, nothing is paid)', () => {
    const state = withIntro(createInitialGameState(), { capacity: 8192 })
    expect(state.intro.poolBuffers?.[1] ?? 0).toBe(0)
    expect(isProvisionDiskAvailable(state)).toBe(true)
  })

  it('is false in the early game, while the pool buffer cannot hold even one pass', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_STARTING_CAPACITY })
    expect(isProvisionDiskAvailable(state)).toBe(false)
  })

  it('is false while an array is already mid-build, even with the build cost affordable', () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), getDiskCost(createInitialGameState(), FIRST_DISK_SIZE)), {
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
    })
    expect(isProvisionDiskAvailable(state)).toBe(false)
  })

  it('is false once the disk ladder is exhausted for every currently-active pool, even with the (stale) build cost fully affordable', () => {
    const size10KB = FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER
    const size100KB = size10KB * DISK_LADDER_SIZE_MULTIPLIER
    // The flat DISK_BUILD_COST_MULTIPLIER-times figure — comfortably affordable regardless of
    // ordinal, which is the point (even a fully-topped buffer can't help once the ladder itself is
    // exhausted for every active pool).
    const state = withPoolBuffer(withIntro(createInitialGameState(), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [size10KB]: DISK_ARRAY_LADDER_CAP, [size100KB]: DISK_ARRAY_LADDER_CAP },
    }), size100KB * DISK_BUILD_COST_MULTIPLIER)
    expect(isProvisionDiskAvailable(state)).toBe(false)
  })

  it('is true for a stale, already-over-required pass count even with an EMPTY pool buffer — otherwise provisionDisk\'s own self-heal clamp could never run', () => {
    // The 3rd disk only needs 3 passes now, but this carries a count an older, flat
    // DISK_BUILD_COST_MULTIPLIER-passes-always version of provisionDisk could have left behind —
    // already past what's required, and owing nothing further. Without this early check,
    // isProvisionDiskAvailable's own buffer-size floor would gate out a disk that has nothing left
    // to fund, making provisionDisk's self-heal branch unreachable behind an empty buffer.
    const state = withIntro(createInitialGameState(), {
      capacity: INTRO_DISK_UNLOCK_CAPACITY,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 2 },
      diskProvisionPasses: { [FIRST_DISK_SIZE]: 7 },
    })
    expect(state.intro.poolBuffers?.[1] ?? 0).toBe(0)
    expect(isProvisionDiskAvailable(state)).toBe(true)
  })
})

describe('isComputeUpgradeAvailable', () => {
  it('is false below INTRO_COMPUTE_CORE_UNLOCK_CAPACITY even with a Compute Core in hand', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY - 1, computeCores: 1 })
    expect(isComputeUpgradeAvailable(state)).toBe(false)
  })

  it('is false once unlocked but with no Compute Core to spend', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeCores: 0 })
    expect(isComputeUpgradeAvailable(state)).toBe(false)
  })

  it('is true once unlocked with at least 1 Compute Core available to spend', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeCores: 1 })
    expect(isComputeUpgradeAvailable(state)).toBe(true)
  })

  it('is false while every preset already has a running lane, even if more could queue', () => {
    const lane = { queue: [1], remainingSeconds: 30 }
    const state = withIntro(createInitialGameState(), {
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
      computeCores: 1,
      computeBoosts: { burst: lane, standard: lane, sustain: lane },
    })
    expect(isComputeUpgradeAvailable(state)).toBe(false)
  })
})


describe('isProvisionDiskTurnAvailable', () => {
  it('matches isProvisionDiskAvailable with nothing ranked above it pending', () => {
    const state = withIntro(createInitialGameState(), { capacity: 8192 })
    expect(isProvisionDiskTurnAvailable(state)).toBe(true)
  })

  it('is false while a Disk Fill (higher priority) is currently available', () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), getDiskCost(createInitialGameState(), FIRST_DISK_SIZE)), {
      disks: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    expect(isProvisionDiskTurnAvailable(state)).toBe(false)
  })
})

describe('isComputeBoostTurnAvailable / isComputeUpgradeTurnAvailable', () => {
  const computeReady = { capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeCores: 1}

  it('matches canActivateComputeBoost with nothing ranked above Compute pending', () => {
    const state = withIntro(createInitialGameState(), computeReady)
    expect(isComputeBoostTurnAvailable(state, 'burst', 1)).toBe(true)
    expect(isComputeUpgradeTurnAvailable(state)).toBe(true)
  })


  it('stays true while Disk Fill or an armed Provision Disk is pending — boosts are not arbitrated against them', () => {
    const fill = withIntro(createInitialGameState(), { ...computeReady, disks: { [FIRST_DISK_SIZE]: 1 } })
    expect(isComputeBoostTurnAvailable(fill, 'burst', 1)).toBe(true)
    const prov = withIntro(createInitialGameState(), { ...computeReady, capacity: 8192, diskBuildQueued: true })
    expect(isComputeBoostTurnAvailable(prov, 'burst', 1)).toBe(true)
    expect(isComputeUpgradeTurnAvailable(prov)).toBe(true)
  })
})

describe('isIntroConversionUnlocked', () => {
  it('is false below INTRO_CONVERSION_UNLOCK_CAPACITY', () => {
    const state = withIntro(createInitialGameState(), { capacity: 800 })
    expect(isIntroConversionUnlocked(state)).toBe(false)
  })

  it('is true once capacity reaches INTRO_CONVERSION_UNLOCK_CAPACITY', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_BITS_PER_KILOBYTE_CONVERSION })
    expect(isIntroConversionUnlocked(state)).toBe(true)
  })
})

describe('isStorageUnlocked', () => {
  it('is false below INTRO_DISK_UNLOCK_CAPACITY (8,192 bits, "1 KiB" in Memory\'s own binary scale)', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_DISK_UNLOCK_CAPACITY - 1 })
    expect(isStorageUnlocked(state)).toBe(false)
  })

  it('is true once capacity reaches INTRO_DISK_UNLOCK_CAPACITY', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_DISK_UNLOCK_CAPACITY })
    expect(isStorageUnlocked(state)).toBe(true)
  })

  it('unlocks at exactly the same instant pool 1\'s own card becomes visible, with pool 1 already showing a clean "1 KB" Capacity', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_DISK_UNLOCK_CAPACITY })
    expect(INTRO_DISK_UNLOCK_CAPACITY).toBe(getPoolCapacityUnlockThresholdBits(1))
    expect(isStorageUnlocked(state)).toBe(true)
    expect(getVisibleStoragePoolCount(state)).toBe(1)
    expect(getStoragePoolCapacity(state, 1)).toBe(8000) // "1 KB" (1,000 Bytes)
  })
})

describe('getMemoryUnit', () => {
  it('is null before byteCreated — nothing to denominate in yet', () => {
    expect(getMemoryUnit(INTRO_STARTING_CAPACITY, false)).toBeNull()
  })

  it('stays in raw Bytes (divisor BITS_PER_BYTE) below the KiB threshold', () => {
    expect(getMemoryUnit(INTRO_STARTING_CAPACITY, true)).toEqual({ symbol: 'B', divisor: BITS_PER_BYTE })
  })

  it('steps up through multiple binary units as capacity grows, matching tier symbols with an "i"', () => {
    // 400,000 bits (INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, half of pool 1's INTRO_CAPACITY_CAP_BITS)
    // is ~48.8 KiB in Memory's own binary scale — not a clean binary figure, but still comfortably
    // within the KiB tier (>= 1 KiB, < 1 MiB), which is all this assertion checks.
    expect(getMemoryUnit(INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, true)).toEqual({ symbol: 'KiB', divisor: BITS_PER_BYTE * MEMORY_BINARY_UNIT_STEP })
  })

  it('caps at the largest unit (QiB) rather than running off the end of the symbol list', () => {
    const hugeCapacity = BITS_PER_BYTE * MEMORY_BINARY_UNIT_STEP ** 11
    expect(getMemoryUnit(hugeCapacity, true)).toEqual({ symbol: 'QiB', divisor: BITS_PER_BYTE * MEMORY_BINARY_UNIT_STEP ** 10 })
  })

  it('1 KiB is 1.024x a real (SI) KB — 1024 Bytes, not 1000', () => {
    const oneKiB = getMemoryUnit(BITS_PER_BYTE * MEMORY_BINARY_UNIT_STEP, true)
    expect(oneKiB).toEqual({ symbol: 'KiB', divisor: BITS_PER_BYTE * MEMORY_BINARY_UNIT_STEP })
    expect(oneKiB.divisor / BITS_PER_BYTE).toBe(1024)
  })
})

describe('formatMemoryAmount', () => {
  it('renders raw bits with singular/plural grammar when there is no unit yet', () => {
    expect(formatMemoryAmount(1, null)).toBe('1 bit')
    expect(formatMemoryAmount(2, null)).toBe('2 bits')
  })

  it('renders in the given unit, flooring rather than rounding so a balance never overstates', () => {
    const unit = { symbol: 'KiB', divisor: 1024 }
    expect(formatMemoryAmount(2047, unit)).toBe('1.999 KiB')
  })

  it('never renders a "0.xyz <unit>" fraction — falls back to raw bits instead, regardless of which unit was picked', () => {
    const kib = { symbol: 'KiB', divisor: 1024 }
    // 500 bits in a KiB-sized unit (e.g. a small balance shown alongside a much larger capacity —
    // see formatMemoryBalanceValue in ByteFoundryPage/index.jsx, which shares one capacity-sized
    // unit across both figures) would floor to a nonzero 0.488 — falls back to raw bits instead.
    expect(formatMemoryAmount(500, kib)).toBe('500 bits')
    // 4 bits in a KiB-sized unit floors to a still-nonzero 0.003 at 3 decimals — also falls back.
    expect(formatMemoryAmount(4, kib)).toBe('4 bits')
  })

  describe('formatPoolBalance / formatPoolBalanceStable', () => {
    it('self-sizes to a finer SI unit when the balance sits below the pool\'s own fixed unit', () => {
      // Pool 2's own fixed unit is MB (divisor 8,000,000 bits) — a 3,187,000-bit balance is below
      // that, so this must read in the pool's own next-finer unit (KB) rather than falling back to
      // formatDiskSizeInPoolUnit's raw-bits case (the bug this fix addresses: "3.187e6 bits").
      expect(formatPoolBalance(3_187_000, 2)).toBe('398.3 KB')
      expect(formatPoolBalanceStable(3_187_000, 2)).toBe('398.3 KB')
    })

    it('stays in the pool\'s own fixed unit once the balance reaches it', () => {
      expect(formatPoolBalance(8_000_000, 2)).toBe('1 MB')
      expect(formatPoolBalance(12_000_000, 2)).toBe('1.5 MB')
    })

    it('renders a zero balance the same as the fixed-unit formatter', () => {
      expect(formatPoolBalance(0, 2)).toBe(formatDiskSizeInPoolUnit(0, 2))
    })
  })

  it('a true zero is unaffected — "0 <unit>" has no decimal to violate the no-fraction rule', () => {
    const mib = { symbol: 'MiB', divisor: 1024 * 1024 }
    expect(formatMemoryAmount(0, mib)).toBe('0 MiB')
    // 3 bits in a MiB-sized unit floors to exactly 0.000 at 3 decimals — also a clean "0 MiB", not
    // a fallback to raw bits, since there's no nonzero fraction being hidden.
    expect(formatMemoryAmount(3, mib)).toBe('0 MiB')
  })

  it('floors a fractional raw bit count instead of ever showing it as a fraction — bits are this game\'s atomic unit', () => {
    // A genuinely fractional `bits` isn't hypothetical: tickPoolBufferFill's own transfer amount
    // (elapsedSeconds x fillRate, both real numbers) is never floored before being subtracted from
    // intro.bits / added to a pool buffer, so a balance can sit at e.g. 0.3 bits mid-tick while
    // filling up from near zero. Without flooring here, the below-1-in-its-unit fallback above would
    // just relabel "0.012 B" as the equally rule-violating "0.3 bits".
    expect(formatMemoryAmount(0.3, null)).toBe('0 bits')
    expect(formatMemoryAmount(0.9, null)).toBe('0 bits')
    expect(formatMemoryAmount(1.9, null)).toBe('1 bit')
    // Same fix, reached via the below-1-in-its-unit fallback rather than the null-unit branch: a
    // divisor of 1 (the bit-scale ladder's own bottom "b" unit — see getBitUnit) makes `scaled`
    // equal `bits` itself, so 0.3 lands in the fallback and must floor the same way.
    const bitUnit = { symbol: 'b', divisor: 1 }
    expect(formatMemoryAmount(0.3, bitUnit)).toBe('0 bits')
  })
})

describe('formatMemoryAmountStable', () => {
  it('never trims a trailing zero — a balance that floors to a round decimal still shows all 3 places', () => {
    // formatMemoryAmount itself would trim this to "5.6 KiB" (Intl.NumberFormat's default
    // fraction-digit handling) — a fast-changing balance reading "3.578" one tick and "5.6" the
    // next reads as a bigger jump than actually happened, purely because a digit landed on zero.
    const kib = { symbol: 'KiB', divisor: 1 }
    expect(formatMemoryAmountStable(5.6, kib)).toBe('5.600 KiB')
    expect(formatMemoryAmount(5.6, kib)).toBe('5.6 KiB')
  })

  it('still floors (never rounds), matching formatMemoryAmount\'s own precision exactly', () => {
    const kib = { symbol: 'KiB', divisor: 1024 }
    expect(formatMemoryAmountStable(2047, kib)).toBe('1.999 KiB')
  })

  it('shares the below-1-in-its-unit raw-bits fallback and the true-zero exemption with formatMemoryAmount', () => {
    const kib = { symbol: 'KiB', divisor: 1024 }
    expect(formatMemoryAmountStable(500, kib)).toBe('500 bits')
    expect(formatMemoryAmountStable(4, kib)).toBe('4 bits')
    const mib = { symbol: 'MiB', divisor: 1024 * 1024 }
    expect(formatMemoryAmountStable(0, mib)).toBe('0 MiB')
    expect(formatMemoryAmountStable(3, mib)).toBe('0 MiB')
  })

  it('falls back to flooredBitsLabel with no unit, same as formatMemoryAmount', () => {
    expect(formatMemoryAmountStable(1, null)).toBe('1 bit')
    expect(formatMemoryAmountStable(2, null)).toBe('2 bits')
  })
})

describe('formatDiskSizeStable', () => {
  it('is formatDiskSize\'s fixed-decimal counterpart — same SI unit, trailing zeros preserved', () => {
    // 5.6 KB in Bytes (BITS_PER_BYTE-scaled), a round-looking decimal that formatDiskSize itself
    // would trim to "5.6 KB".
    const bits = Math.floor(5.6 * 1000) * BITS_PER_BYTE
    expect(formatDiskSizeStable(bits)).toBe('5.600 KB')
    expect(formatDiskSize(bits)).toBe('5.6 KB')
  })
})

describe('formatBitsInNearestUnit', () => {
  it('picks the binary unit that best fits the given amount itself', () => {
    // A literal clean binary value (512 KiB), not INTRO_COMPUTE_CORE_UNLOCK_CAPACITY — that
    // constant no longer lands on a clean binary figure now that pool Capacity bounds are
    // SI-aligned (see POOL_CAPACITY_SI_STEP in layers.js), so this test uses its own
    // independent, deliberately clean fixture to exercise the unit-picking logic itself.
    expect(formatBitsInNearestUnit(BITS_PER_BYTE * 512 * 1024)).toBe('512 KiB')
  })

  it('renders a clean binary-power bit count as 1 MiB', () => {
    // A literal 1 MiB (BITS_PER_BYTE * 1024^2), not INTRO_CAPACITY_CAP_BITS — that constant is
    // now a clean SI 1 MB (8,000,000 bits) rather than a clean binary 1 MiB, since pool Capacity
    // bounds are SI-aligned (see POOL_CAPACITY_SI_STEP in layers.js). This test exercises the
    // binary formatter itself, independent of that constant's own current value.
    expect(formatBitsInNearestUnit(BITS_PER_BYTE * 1024 * 1024)).toBe('1 MiB')
  })
})

describe('getIntroKilobyteConversionCost', () => {
  it('is tier01\'s own starting per-unit cost (1000, matching INTRO_BITS_PER_KILOBYTE_CONVERSION) on a fresh cycle', () => {
    expect(getIntroKilobyteConversionCost(createInitialGameState())).toBe(INTRO_BITS_PER_KILOBYTE_CONVERSION)
  })

  it('grows to tier01\'s own CURRENT per-unit level cost as it levels up, not a fixed rate', () => {
    const state = withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2)
    expect(getIntroKilobyteConversionCost(state)).toBe(getTierCost(TIER_DEFINITIONS[0], 2) * BITS_PER_BYTE)
    expect(getIntroKilobyteConversionCost(state)).toBe(80000)
  })
})

describe('convertIntroBitsToKilobytes', () => {
  const firstTierId = TIER_DEFINITIONS[0].id
  const level1Cost = getTierCost(TIER_DEFINITIONS[0], 1) * BITS_PER_BYTE // 8000, === INTRO_BITS_PER_KILOBYTE_CONVERSION
  const level2Cost = getTierCost(TIER_DEFINITIONS[0], 2) * BITS_PER_BYTE // 80,000

  it('spends tier01\'s CURRENT per-unit cost (getIntroKilobyteConversionCost) and grants 1 free unit', () => {
    const state = withIntro(createInitialGameState(), { bits: level1Cost, capacity: level1Cost })
    const after = convertIntroBitsToKilobytes(state)
    expect(after.intro.bits).toBe(0)
    expect(after.owned[firstTierId]).toBe(1)
  })

  it('is a no-op below the current conversion cost', () => {
    const state = withIntro(createInitialGameState(), { bits: level1Cost - 1, capacity: level1Cost })
    expect(convertIntroBitsToKilobytes(state)).toBe(state)
  })

  it('does not itself touch mainGameUnlocked — that is latchMainGameUnlocked\'s job now, keyed off Storage\'s own capacity threshold', () => {
    const state = withIntro(createInitialGameState(), { bits: level1Cost, capacity: level1Cost })
    const after = convertIntroBitsToKilobytes(state)
    expect(after.intro.mainGameUnlocked).toBe(false)
  })

  // Regression test for a past design: the conversion cost used to be a flat
  // INTRO_BITS_PER_KILOBYTE_CONVERSION forever, undervaluing a transfer once tier01's real price
  // grew past it — see docs/DESIGN_HISTORY.md. The cost now steps up mid-sequence exactly like a
  // manual Buy would.
  it('steps its own cost up once tier01 levels up, and keeps working indefinitely — there is no per-cycle transfer cap', () => {
    const totalBits = DEFAULT_PURCHASE_BLOCK_SIZE * level1Cost + 2 * level2Cost
    const state = withIntro(createInitialGameState(), { mainGameUnlocked: true, bits: totalBits, capacity: totalBits })
    let after = state
    for (let i = 0; i < DEFAULT_PURCHASE_BLOCK_SIZE + 2; i++) after = convertIntroBitsToKilobytes(after)
    expect(after.intro.bits).toBe(0)
    expect(after.owned[firstTierId]).toBe(DEFAULT_PURCHASE_BLOCK_SIZE + 2)
    expect(after.purchaseLevels[firstTierId]).toBe(2)
  })

  it('advances the first tier\'s own purchaseLevelProgress on every convert, rolling over once a level completes', () => {
    const totalBits = DEFAULT_PURCHASE_BLOCK_SIZE * level1Cost + level2Cost
    const state = withIntro(withPurchaseLevel(createInitialGameState(), firstTierId, 1), {
      bits: totalBits, capacity: totalBits,
    })
    let after = state
    for (let i = 0; i < DEFAULT_PURCHASE_BLOCK_SIZE; i++) after = convertIntroBitsToKilobytes(after)
    expect(after.purchaseLevels[firstTierId]).toBe(2)
    expect(after.purchaseLevelProgress[firstTierId]).toBe(0)

    const afterOneMore = convertIntroBitsToKilobytes(after)
    expect(afterOneMore.purchaseLevelProgress[firstTierId]).toBe(1)
    expect(afterOneMore.intro.bits).toBe(0)
  })
})

describe('tickIntroProduction', () => {
  it('is a no-op before byteCreated', () => {
    const state = createInitialGameState()
    expect(tickIntroProduction(1)(state)).toBe(state)
  })

  it('keeps producing after mainGameUnlocked — nothing about passive production ever freezes', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: true, mainGameUnlocked: true, bits: 500_000, capacity: 1_000_000, speedCapacity: 1024 })
    const after = tickIntroProduction(0.1)(state)
    expect(after.intro.bits).toBeGreaterThan(state.intro.bits)
    expect(after.intro.bits + after.intro.byteCreditRemainder - state.intro.bits).toBeCloseTo(getIntroProductionRate(state.intro) * 0.1)
  })

  it('returns the same state reference for a true zero-delta tick, not just an equal-valued one', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: true, capacity: 100 })
    expect(tickIntroProduction(0)(state)).toBe(state)
  })

  it('accrues continuously over a fractional second but books only full Bytes', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: true, capacity: 100000 })
    const after = tickIntroProduction(0.4)(state)
    expect(after.intro.bits % BITS_PER_BYTE).toBe(0)
    expect(after.intro.bits + after.intro.byteCreditRemainder).toBeCloseTo(getFillCurveDelta(0, 100000, getIntroProductionRate(state.intro), 0.4))
    expect(after.intro.productionAccumulator).toBeUndefined()
  })

  it('integrates the fill curve so a longer elapsed window matches stepped live ticks', () => {
    const start = withIntro(createInitialGameState(), { byteCreated: true, bits: 50, capacity: 100, speedCapacity: 8 })
    let fine = start
    for (let i = 0; i < 14; i += 1) fine = tickIntroProduction(0.1)(fine)
    const coarse = tickIntroProduction(1.4)(start)
    expect(coarse.intro.bits).toBeCloseTo(fine.intro.bits, 6)
  })

  it('delivers multiple seconds of production in one call', () => {
    const start = withIntro(createInitialGameState(), { byteCreated: true, bits: 500, capacity: 1000, speedCapacity: 8 })
    let fine = start
    for (let i = 0; i < 20; i += 1) fine = tickIntroProduction(0.1)(fine)
    const coarse = tickIntroProduction(2)(start)
    expect(coarse.intro.bits).toBeCloseTo(fine.intro.bits, 6)
  })

  it('caps delivered bits at capacity rather than overshooting', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: true, bits: 5, capacity: 8})
    expect(tickIntroProduction(1)(state).intro.bits).toBeLessThanOrEqual(8)
    expect(tickIntroProduction(1000)(state).intro.bits).toBe(8)
  })
})

describe('latchMainGameUnlocked', () => {
  it('is a same-reference no-op below the Storage-reveal capacity threshold', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_DISK_UNLOCK_CAPACITY - 1 })
    expect(latchMainGameUnlocked(state)).toBe(state)
  })

  it('opens Storage at 1 KiB but keeps Factory locked through partial provisioning', () => {
    const state = withIntro(createInitialGameState(), {
      capacity: INTRO_DISK_UNLOCK_CAPACITY, byteCreated: true, bits: INTRO_DISK_UNLOCK_CAPACITY,
      diskBuildQueued: true, diskProvisionPasses: { 8000: 0.99 }, poolBuffers: { 1: 0 },
    })
    expect(isStorageUnlocked(state)).toBe(true)
    expect(latchMainGameUnlocked(state)).toBe(state)
    const next = tickGame(0)(state)
    expect(next.intro.mainGameUnlocked).toBe(false)
    expect(next.owned.tier01).toBe(0)
    const built = withIntro(next, { diskBuildQueued: false, diskProvisionPasses: {}, disksBuiltTotal: { 8000: 1 } })
    expect(latchMainGameUnlocked(built).intro.mainGameUnlocked).toBe(true)
  })

  it('latches Factory in the tick that completes a queued disk, before Factory consumes any data', () => {
    const before = withIntro(createInitialGameState(), {
      capacity: INTRO_DISK_UNLOCK_CAPACITY, byteCreated: true, bits: INTRO_DISK_UNLOCK_CAPACITY,
      diskBuildQueued: true, diskProvisionPasses: { 8000: 0.99 }, poolBuffers: { 1: 8000 },
    })
    const after = tickGame(10)(before)
    expect(after.intro.disksBuiltTotal[8000]).toBe(1)
    expect(after.intro.mainGameUnlocked).toBe(true)
    expect(after.owned.tier01).toBe(0)
  })

  it('is a same-reference no-op once already true, regardless of capacity', () => {
    const state = withIntro(createInitialGameState(), { mainGameUnlocked: true, capacity: INTRO_STARTING_CAPACITY })
    expect(latchMainGameUnlocked(state)).toBe(state)
  })
})

describe('tickIntroAutoInvest', () => {
  const firstTierId = TIER_DEFINITIONS[0].id

  it('is a no-op below a single INTRO_BITS_PER_KILOBYTE_CONVERSION unit', () => {
    const state = withIntro(createInitialGameState(), { bits: INTRO_BITS_PER_KILOBYTE_CONVERSION - 1 })
    expect(tickIntroAutoInvest(state)).toBe(state)
  })

  // Regression test: an earlier version waited for a whole getPurchaseBlockSize(state)-sized batch
  // (8000 bits at a fresh cycle) before converting anything at all, which made the transfer-block
  // row look permanently stuck on block 1 (pinned at 100%, bits clamped past 1000) for the entire
  // time bits climbed from 1000 up toward the full batch — see docs/DESIGN_HISTORY.md. Converting a
  // single unit as soon as it's affordable is what makes the row advance live, block by block.
  it('converts a single unit as soon as one is affordable, without waiting for a whole batch', () => {
    const state = withIntro(createInitialGameState(), { bits: INTRO_BITS_PER_KILOBYTE_CONVERSION + 500, capacity: 80000, byteCreated: true })
    const after = tickIntroAutoInvest(state)
    expect(after.owned[firstTierId]).toBe(1)
    expect(after.intro.bits).toBe(500)
    // Does not itself touch mainGameUnlocked any more — see latchMainGameUnlocked.
    expect(after.intro.mainGameUnlocked).toBe(false)
  })

  it('converts every complete unit that fits in a single call, not just one, when several are affordable at once', () => {
    const state = withIntro(createInitialGameState(), { bits: 5 * INTRO_BITS_PER_KILOBYTE_CONVERSION, capacity: 10000, byteCreated: true })
    const after = tickIntroAutoInvest(state)
    expect(after.owned[firstTierId]).toBe(5)
    expect(after.intro.bits).toBe(0)
  })

  // Same "at most one level's worth per call" safety bound buyTierQuantity's own autobuyer path
  // uses (getTierBulkQuantity) — so an extreme bits balance can't loop this an unbounded number of
  // times in a single tick; a jump spanning more than one level's worth of units completes the
  // rest on a later tick instead.
  it('caps at the current level\'s remaining block boundary, leaving the rest for a later call', () => {
    const level1Cost = getTierCost(TIER_DEFINITIONS[0], 1) * BITS_PER_BYTE // 8000
    const level2Cost = getTierCost(TIER_DEFINITIONS[0], 2) * BITS_PER_BYTE // 80,000
    const bitsForTwoFullLevels = DEFAULT_PURCHASE_BLOCK_SIZE * level1Cost + DEFAULT_PURCHASE_BLOCK_SIZE * level2Cost
    const state = withIntro(createInitialGameState(), { bits: bitsForTwoFullLevels, capacity: bitsForTwoFullLevels, byteCreated: true })
    const after = tickIntroAutoInvest(state)
    expect(after.owned[firstTierId]).toBe(DEFAULT_PURCHASE_BLOCK_SIZE)
    expect(after.purchaseLevels[firstTierId]).toBe(2)
    expect(after.purchaseLevelProgress[firstTierId]).toBe(0)
    expect(after.intro.bits).toBe(DEFAULT_PURCHASE_BLOCK_SIZE * level2Cost)

    const again = tickIntroAutoInvest(after)
    expect(again.owned[firstTierId]).toBe(DEFAULT_PURCHASE_BLOCK_SIZE * 2)
    expect(again.intro.bits).toBe(0)
  })

  it('fires again every time another unit becomes affordable, with no per-cycle cap', () => {
    const state = withIntro(createInitialGameState(), {
      mainGameUnlocked: true, bits: INTRO_BITS_PER_KILOBYTE_CONVERSION, capacity: 80000, byteCreated: true,
    })
    const after = tickIntroAutoInvest(state)
    expect(after.intro.bits).toBe(0)
    expect(after.owned[firstTierId]).toBe(1)

    const again = withIntro(after, { bits: INTRO_BITS_PER_KILOBYTE_CONVERSION })
    const afterAgain = tickIntroAutoInvest(again)
    expect(afterAgain.intro.bits).toBe(0)
    expect(afterAgain.owned[firstTierId]).toBe(2)
  })
})

// ─── Byte Foundry Storage (bank blocks) ───────────────────────────────────────

describe('getDiskSize', () => {
  it('starts at 8000 bits (1 KB, Byte-accurate) on a fresh cycle', () => {
    const state = createInitialGameState()
    expect(getDiskSize(state)).toBe(FIRST_DISK_SIZE)
    expect(getDiskSize(state)).toBe(DISK_LADDER_BASE_SIZE_BITS)
    expect(getDiskSize(state)).toBe(8000)
  })

  it('is independent of tier01\'s own level cost — it does not advance just because tier01 levels up', () => {
    const state = withPurchaseLevel(createInitialGameState(), tensTier.id, 5)
    expect(getDiskSize(state)).toBe(FIRST_DISK_SIZE)
  })

  it('advances to the next Byte power-of-ten size once DISK_ARRAY_LADDER_CAP disks have ever been built at the current size', () => {
    const state = withIntro(createInitialGameState(), { unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED, disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP } })
    expect(getDiskSize(state)).toBe(FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER) // 80,000 = 10 KB
  })

  it('does not regress after disks of the maxed-out size are later redeemed — the ladder only ever advances', () => {
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP },
      disks: { [FIRST_DISK_SIZE]: 3 }, // some already redeemed, some still full — either way, below the cap
    })
    expect(getDiskSize(state)).toBe(FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER)
  })

  it('advances through 10 KB then 100 KB — every size within pool 1\'s own funded ladder is offered (issue #368)', () => {
    const size10KB = FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER
    const size100KB = size10KB * DISK_LADDER_SIZE_MULTIPLIER
    const after10KB = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP },
    })
    expect(getDiskSize(after10KB)).toBe(size10KB)
    expect(size10KB).toBe(80000)

    const after100KB = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [size10KB]: DISK_ARRAY_LADDER_CAP },
    })
    expect(getDiskSize(after100KB)).toBe(size100KB)
    expect(size100KB).toBe(800000)
  })

  it('advances to 1 MB once pool 2 is unlocked', () => {
    const size10KB = FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER
    const size100KB = size10KB * DISK_LADDER_SIZE_MULTIPLIER
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: {
        [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP,
        [size10KB]: DISK_ARRAY_LADDER_CAP,
        [size100KB]: DISK_ARRAY_LADDER_CAP,
      },
    })
    expect(getDiskSize(state)).toBe(size100KB * DISK_LADDER_SIZE_MULTIPLIER)
  })
})

describe('isDiskLadderExhaustedForActivePools', () => {
  it('is false before the 100 KB array is fully built', () => {
    const size10KB = FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER
    const size100KB = size10KB * DISK_LADDER_SIZE_MULTIPLIER
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [size10KB]: DISK_ARRAY_LADDER_CAP, [size100KB]: DISK_ARRAY_LADDER_CAP - 1 },
    })
    expect(isDiskLadderExhaustedForActivePools(state)).toBe(false)
  })

  it('is false at pool 1 completion because pool 2 is now active', () => {
    const size10KB = FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER
    const size100KB = size10KB * DISK_LADDER_SIZE_MULTIPLIER
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [size10KB]: DISK_ARRAY_LADDER_CAP, [size100KB]: DISK_ARRAY_LADDER_CAP },
    })
    expect(isDiskLadderExhaustedForActivePools(state)).toBe(false)
  })

  it('is true only once pool 10\'s largest array is fully built', () => {
    const disksBuiltTotal = {}
    for (let step = 1; step <= DATA_LAKE_TIER_COUNT * 3; step += 1) {
      disksBuiltTotal[getDiskLadderSizeBits(step)] = DISK_ARRAY_LADDER_CAP
    }
    const state = withIntro(createInitialGameState(), { unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED, disksBuiltTotal })
    expect(getUnlockedStoragePoolCount(state)).toBe(DATA_LAKE_TIER_COUNT)
    expect(isDiskLadderExhaustedForActivePools(state)).toBe(true)
  })
})

describe('getNextDiskLadderSize', () => {
  it('returns the canonical ladder size for every step, including the ones where ×10 drifts in floating point', () => {
    for (let step = 1; step < DATA_LAKE_TIER_COUNT * 3; step += 1) {
      const sourceSize = getDiskLadderSizeBits(step)
      expect(getNextDiskLadderSize(sourceSize)).toBe(getDiskLadderSizeBits(step + 1))
      expect(getDiskLadderStep(getNextDiskLadderSize(sourceSize))).toBe(step + 1)
    }
    // Step 22 → 23 is the first transition where sourceSize * 10 !== getDiskLadderSizeBits(23).
    expect(getDiskLadderSizeBits(22) * DISK_LADDER_SIZE_MULTIPLIER).not.toBe(getDiskLadderSizeBits(23))
  })
})

describe('getDiskProvisionPassesRequired', () => {
  it('is 1 for the array\'s very first disk, N for its Nth, capped at DISK_BUILD_COST_MULTIPLIER (10) for its last', () => {
    const fresh = createInitialGameState()
    expect(getDiskProvisionPassesRequired(fresh, FIRST_DISK_SIZE)).toBe(1)
    const fifthBuilt = withIntro(fresh, { disksBuiltTotal: { [FIRST_DISK_SIZE]: 4 } })
    expect(getDiskProvisionPassesRequired(fifthBuilt, FIRST_DISK_SIZE)).toBe(5)
    const ninthBuilt = withIntro(fresh, { disksBuiltTotal: { [FIRST_DISK_SIZE]: 9 } })
    expect(getDiskProvisionPassesRequired(ninthBuilt, FIRST_DISK_SIZE)).toBe(DISK_BUILD_COST_MULTIPLIER)
    expect(getDiskProvisionPassesRequired(ninthBuilt, FIRST_DISK_SIZE)).toBe(10)
    // DISK_ARRAY_LADDER_CAP disks already built would normally mean the ladder has already advanced
    // past this size entirely (getDiskSize never offers it again) — this only checks the defensive
    // cap itself holds even for a size an ordinary game state could never still be offering.
    const capBuilt = withIntro(fresh, { disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP } })
    expect(getDiskProvisionPassesRequired(capBuilt, FIRST_DISK_SIZE)).toBe(DISK_BUILD_COST_MULTIPLIER)
  })
})

describe('getDiskCost', () => {
  it('is getDiskProvisionPassesRequired passes times the disk\'s own size — no further BITS_PER_BYTE conversion needed, the size itself is already Byte-accurate', () => {
    // The array's first disk (fresh state, ordinal 1) costs just its own face value — a real 1 KB
    // (8000-bit) disk costs 8,000 bits, not the flat 80,000-bit ("10 KB") figure every disk used to
    // cost regardless of ordinal (see docs/DESIGN_HISTORY.md).
    const fresh = createInitialGameState()
    expect(getDiskCost(fresh, FIRST_DISK_SIZE)).toBe(FIRST_DISK_SIZE)
    expect(getDiskCost(fresh, FIRST_DISK_SIZE)).toBe(8000)
    // The array's LAST disk (9 already built, so this is its 10th) still costs the same flat
    // DISK_BUILD_COST_MULTIPLIER-times figure every disk used to cost — see the "Byte Foundry
    // Storage" comment in layers.js for the Kilobit->Kilobyte bug that figure originally fixed.
    const ninthBuilt = withIntro(fresh, { disksBuiltTotal: { [FIRST_DISK_SIZE]: 9 } })
    expect(getDiskCost(ninthBuilt, FIRST_DISK_SIZE)).toBe(FIRST_DISK_SIZE * DISK_BUILD_COST_MULTIPLIER)
    expect(getDiskCost(ninthBuilt, FIRST_DISK_SIZE)).toBe(80000)
  })
})

describe('formatDiskSize', () => {
  // Disk sizes are real, Byte-accurate bit counts (see getDiskSize above), rendered in the SI B/KB/
  // MB/… scale — Storage stays SI even though Memory Capacity's own formatBitsInNearestUnit moved
  // to binary units (see docs/DESIGN_HISTORY.md). formatDiskSize is deliberately NOT the same
  // function as formatBitsInNearestUnit any more (it once was, back when both scales were SI — see
  // that history entry) — a disk size must never render in Ki/Mi units.
  it('is NOT the same function as formatBitsInNearestUnit (SI vs. binary scale)', () => {
    expect(formatDiskSize).not.toBe(formatBitsInNearestUnit)
  })

  it('renders a fresh cycle\'s disk size (8000 bits) as "1 KB", not a raw bit count', () => {
    expect(formatDiskSize(FIRST_DISK_SIZE)).toBe('1 KB')
  })

  it('falls back to raw bits below the 1-Byte (8-bit) threshold, rather than a "0.xyz B" fraction', () => {
    expect(formatDiskSize(4)).toBe('4 bits')
    expect(formatDiskSize(1)).toBe('1 bit')
  })

  it('scales into KB/MB/… reusing TIER_DEFINITIONS\' own symbols', () => {
    expect(formatDiskSize(getTierCost(tensTier, 2) * BITS_PER_BYTE)).toBe('10 KB')
    expect(formatDiskSize(1000000 * BITS_PER_BYTE)).toBe('1 MB')
  })
})

describe('getDiskSizesToShow', () => {
  it('shows only the currently-offered size (at 0 built) on a fresh cycle', () => {
    const state = createInitialGameState()
    expect(getDiskSizesToShow(state)).toEqual([getDiskSize(state)])
  })

  it('includes every size ever built, even after its disks have all been redeemed back to 0 full', () => {
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 3 },
      disks: { [FIRST_DISK_SIZE]: 0 },
    })
    expect(getDiskSizesToShow(state)).toContain(FIRST_DISK_SIZE)
  })

  it('includes a size that is currently held but has no matching disksBuiltTotal entry (a migrated pre-ladder save)', () => {
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: {},
      disks: { [FIRST_DISK_SIZE]: 2 },
    })
    expect(getDiskSizesToShow(state)).toContain(FIRST_DISK_SIZE)
  })

  it('excludes a size with a zero/absent entry in both maps that also is not the currently-offered size', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const level3Size = getTierCost(tensTier, 3) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level3Size]: 0 },
      disks: { [level3Size]: 0 },
    })
    // Reaching DISK_ARRAY_LADDER_CAP at the first size advances the currently-offered size to
    // level2Size — leaving level3Size present as a key in both maps, but at 0 in each, and not current.
    expect(getDiskSize(state)).toBe(level2Size)
    expect(getDiskSizesToShow(state)).not.toContain(level3Size)
  })

  it('de-duplicates a size present in both maps and sorts the result ascending', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: 4 },
      disks: { [level2Size]: 2 },
    })
    // Reaching DISK_ARRAY_LADDER_CAP at the first size has advanced the ladder to level2Size (the
    // currently-offered size) — the first size still shows because it was built, level2Size shows
    // only once despite appearing in disksBuiltTotal, disks, AND as the current size.
    expect(getDiskSize(state)).toBe(level2Size)
    expect(getDiskSizesToShow(state)).toEqual([FIRST_DISK_SIZE, level2Size])
  })

  it('includes a capacity-visible pool\'s own smallest size even though the disk-provisioning chain hasn\'t reached it yet, so its own cache activity (tickDiskAutoFill pre-fills/consumes it purely on Capacity liveness) always has a row to render against', () => {
    const pool2SmallestSize = getDataLakeUnitBits(2)
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      capacity: getPoolCapacityUnlockThresholdBits(2), // pool 2 live via Capacity alone
      // No disksBuiltTotal at all — pool 1 hasn't even started, let alone completed.
    })
    expect(getUnlockedStoragePoolCount(state)).toBe(1) // disk-provisioning chain hasn't reached pool 2
    expect(getVisibleStoragePoolCount(state)).toBe(2) // but pool 2 is already Capacity-live
    expect(getDiskSizesToShow(state)).toContain(pool2SmallestSize)
  })
})

describe('getRelevantDiskSizesForFoundry', () => {
  it('includes the currently-offered size when tier01 is at its required level 1', () => {
    const state = createInitialGameState()
    expect(getRelevantDiskSizesForFoundry(state)).toEqual([FIRST_DISK_SIZE])
  })

  it('keeps an older built size while its own fixed tier is still at the right level, even after the ladder advances', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP },
    })
    expect(getDiskSize(state)).toBe(level2Size)
    // 1 KB still maps to Kilobytes' level 1; highest (10 KB offer) is also kept even though it does not match.
    expect(getRelevantDiskSizesForFoundry(state)).toEqual([FIRST_DISK_SIZE, level2Size])
  })

  it('still keeps the highest shown size once no shown size\'s own fixed corresponding tier is at the required level', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withPurchaseLevel(
      withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
        disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP },
      }),
      tensTier.id,
      3
    )
    expect(getDiskSize(state)).toBe(level2Size)
    expect(getRelevantDiskSizesForFoundry(state)).toEqual([level2Size])
  })

  it('lists multiple matching sizes ascending (smallest first)', () => {
    const megabyteDiskSize = getTierCost(TIER_DEFINITIONS[1], 1) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1, [megabyteDiskSize]: 1 },
    })
    expect(getRelevantDiskSizesForFoundry(state)).toEqual([FIRST_DISK_SIZE, megabyteDiskSize])
  })
})

describe('provisionDisk', () => {
  // The default Data Stream capacity (8 bits) derives exactly 8 bits/sec (1 B/s) of production
  // before any Capacity upgrade.

  it('is a no-op while an array is already mid-build', () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), getDiskCost(createInitialGameState(), FIRST_DISK_SIZE)), {

      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
    })
    expect(provisionDisk(state)).toBe(state)
  })


  it('is a no-op while a Disk Fill (higher priority) is currently available', () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), getDiskCost(createInitialGameState(), FIRST_DISK_SIZE)), {
      disks: { [FIRST_DISK_SIZE]: 1 },
    })
    expect(provisionDisk(state)).toBe(state)
  })
})

describe('tickProvisionDisk', () => {
  it('is a same-reference no-op when no build is in progress', () => {
    const state = withIntro(createInitialGameState(), { diskBuild: null })
    expect(tickProvisionDisk(1)(state)).toBe(state)
  })

  it('counts remainingSeconds down by elapsedSeconds without completing early', () => {
    const state = withIntro(createInitialGameState(), {
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 6, totalSeconds: 6 },
    })
    const after = tickProvisionDisk(2)(state)
    expect(after.intro.diskBuild).toEqual({ size: FIRST_DISK_SIZE, remainingSeconds: 4, totalSeconds: 6 })
    expect(after.intro.disksBuiltTotal[FIRST_DISK_SIZE]).toBeUndefined()
  })

  it('completes the build once the countdown reaches 0 — increments disksBuiltTotal and clears diskBuild', () => {
    const state = withIntro(createInitialGameState(), {
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
    })
    const after = tickProvisionDisk(1)(state)
    expect(after.intro.diskBuild).toBeNull()
    expect(after.intro.disksBuiltTotal[FIRST_DISK_SIZE]).toBe(1)
  })

  it('completes the build when elapsedSeconds overshoots remainingSeconds', () => {
    const state = withIntro(createInitialGameState(), {
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
    })
    const after = tickProvisionDisk(5)(state)
    expect(after.intro.diskBuild).toBeNull()
    expect(after.intro.disksBuiltTotal[FIRST_DISK_SIZE]).toBe(1)
  })

  it('accumulates onto an existing disksBuiltTotal count for that size rather than overwriting it', () => {
    const state = withIntro(createInitialGameState(), {
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 5 },
    })
    const after = tickProvisionDisk(1)(state)
    expect(after.intro.disksBuiltTotal[FIRST_DISK_SIZE]).toBe(6)
  })
})

describe('tickGame Provision Disk integration', () => {
  it('completes a full build through tickGame itself, not just the raw reducer', () => {
    const state = withIntro(createInitialGameState(), {
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
    })
    const after = tickGame(1)(state)
    expect(after.intro.diskBuild).toBeNull()
    expect(after.intro.disksBuiltTotal[FIRST_DISK_SIZE]).toBe(1)
  })
})

// While intro.diskBuild?.size === X, every operation against size-X disks is a no-op — even a full
// disk/full cache block that would otherwise qualify — resuming the instant the build completes.
describe('Disk array IO lockout during a build', () => {
  it('tickDiskAutoFill skips the mid-build size entirely, while another size still fills normally', () => {
    // Only the pool's own smallest size (FIRST_DISK_SIZE) ever keeps a read cache (see
    // isDiskReadCacheEligible) — level2Size is a good "unrelated size" stand-in here precisely
    // because it has no read-cache path of its own to disturb either way.
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 2), {
      bits: FIRST_DISK_SIZE,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1, [level2Size]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE }, // already full — read cache pours into the empty disk
      diskBuild: { size: level2Size, remainingSeconds: 1, totalSeconds: 1 },
    })
    const after = tickDiskAutoFill(1e12)(state)
    // The mid-build size stays untouched (it never had a read cache to begin with)...
    expect(after.intro.diskCache?.[level2Size] ?? 0).toBe(0)
    expect(after.intro.disks?.[level2Size] ?? 0).toBe(0)
    // ...while the smallest size's read cache still pours into its own empty disk normally,
    // proving the lockout is scoped to the building size and doesn't block an unrelated one.
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(1)
    expect(after.intro.diskCache?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(after.intro.bits).toBe(FIRST_DISK_SIZE)
  })

  it('tickDiskPull skips a full, otherwise pull-eligible disk of the mid-build size', () => {
    const state = withIntro(createInitialGameState(), {
      disks: { [FIRST_DISK_SIZE]: 1 },
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
    })
    expect(isDiskPullEligible(state, FIRST_DISK_SIZE)).toBe(false)
    expect(tickDiskPull(state)).toBe(state)
  })

  it('every operation against the size resumes working the instant its build completes', () => {
    const blockBits = FIRST_DISK_SIZE / DISK_CACHE_BLOCK_COUNT
    const state = withIntro(createInitialGameState(), {
      disks: { [FIRST_DISK_SIZE]: 1 },
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: blockBits },
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
    })
    const afterBuild = tickProvisionDisk(1)(state)
    expect(afterBuild.intro.diskBuild).toBeNull()
    expect(isDiskPullEligible(afterBuild, FIRST_DISK_SIZE)).toBe(true)
    expect(tickDiskPull(afterBuild)).not.toBe(afterBuild)
  })
})

describe('tickDiskAutoFill', () => {
  const blockBits = FIRST_DISK_SIZE / DISK_CACHE_BLOCK_COUNT
  // Storage unlocks at 80_000 capacity; seed that so bit balances in these tests aren't above
  // capacity (which would look "full" and trip the capacity&lt;block dump path).
  const storageCapacity = 80_000

  it('is a same-reference no-op with no built disks', () => {
    const state = withIntro(createInitialGameState(), { bits: 5000, capacity: storageCapacity })
    expect(tickDiskAutoFill(1e12)(state)).toBe(state)
  })

  it("pre-fills a pool's own smallest size's read cache from its own buffer the instant the pool unlocks, before any disk of that size has ever been built — reinstated eager pre-fill (see docs/DESIGN_HISTORY.md)", () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), blockBits * 3), {
      capacity: INTRO_DISK_UNLOCK_CAPACITY, // pool 1 unlocked; well below this size's own disk cost
    })
    expect(state.intro.disksBuiltTotal?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    const after = tickDiskAutoFill(1e12)(state)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(blockBits * 3)
    expect(after.intro.poolBuffers[1]).toBe(0)
  })

  it("a freshly pre-filled cache goes on to fund the tier's own first level automatically, end to end, in one real tickGame call — the cache is never wasted, it always either funds level 1 or waits for a disk to flush into", () => {
    const unitCost = getTierCost(tensTier, 1)
    const state = withIntro(withPoolBuffer(createInitialGameState(), FIRST_DISK_SIZE), {
      capacity: INTRO_DISK_UNLOCK_CAPACITY, mainGameUnlocked: true, // existing Factory at level 1
    })
    expect(state.intro.disksBuiltTotal?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(state.purchaseLevels[tensTier.id]).toBe(1)

    // Ample elapsed time both fills pool 1's own read cache to capacity (tickDiskAutoFill's own
    // Pass 1, from the pool buffer above) and lets tickDiskLevelOneCachePull spend that same cache
    // to fund tier01's whole level-1 block, all within this one call — exactly what "the cache
    // pre-fills the instant the pool unlocks, then funds the first level if asked" means in
    // practice, not just in theory (see docs/DESIGN_HISTORY.md).
    const after = tickGame(1e6)(state)
    expect(after.owned[tensTier.id]).toBe(DEFAULT_PURCHASE_BLOCK_SIZE)
    expect(after.purchaseLevels[tensTier.id]).toBe(2)
    // The whole face-value cache (exactly enough for one tier level, by construction) was spent
    // funding it — none left over, none ever flowed anywhere else.
    expect(after.intro.diskCache?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(FIRST_DISK_SIZE).toBe(unitCost * DEFAULT_PURCHASE_BLOCK_SIZE)
  })

  it('is a same-reference no-op when the pool buffer is empty, even before any disk of that size has been built', () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), 0), {
      capacity: getDiskCost(createInitialGameState(), FIRST_DISK_SIZE) * 2, // comfortably affordable once funded — nothing built yet
    })
    expect(state.intro.disksBuiltTotal?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(tickDiskAutoFill(1e12)(state)).toBe(state)
  })

  it("starts filling the read cache once a disk of that size has actually been built, even at the pool's own starting capacity", () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), blockBits * 3), {
      capacity: INTRO_DISK_UNLOCK_CAPACITY, // pool 1's own starting capacity — well below this size's own disk cost
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
    })
    const after = tickDiskAutoFill(1e12)(state)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(blockBits * 3)
    expect(after.intro.poolBuffers[1]).toBe(0)
  })

  it('is a same-reference no-op when Memory has no bits at all to add to the cache', () => {
    const state = withIntro(createInitialGameState(), {
      bits: 0,
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
    })
    expect(tickDiskAutoFill(1e12)(state)).toBe(state)
  })

  it('leaves Memory untouched when bits are fewer than one cache block — progress stays visible in Memory', () => {
    const state = withIntro(createInitialGameState(), {
      bits: blockBits - 1,
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
    })
    expect(tickDiskAutoFill(1e12)(state)).toBe(state)
  })

  it('fills the read cache continuously from its pool buffer — a partial block is real progress, limited by what the buffer holds', () => {
    const ampleCapacity = blockBits * MEMORY_BINARY_UNIT_STEP * 2
    const state = withIntro(withPoolBuffer(createInitialGameState(), blockBits * 3 + 250), {
      capacity: ampleCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      disks: { [FIRST_DISK_SIZE]: 1 }, // no empty disk — only cache refill
    })
    const after = tickDiskAutoFill(1e12)(state)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(blockBits * 3 + 250)
    expect(after.intro.poolBuffers[1]).toBe(0)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(1)
  })

  it('refills as a TIMED transfer at CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER (5x) the pool Bandwidth, ×(1 + tap bonus)', () => {
    const base = withIntro(withPoolBuffer(createInitialGameState(), FIRST_DISK_SIZE * 2), {
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      disks: { [FIRST_DISK_SIZE]: 1 },
    })
    const budgetPerSecond = getStoragePoolBandwidth(base, 1) * CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER
    expect(CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER).toBe(5)
    expect(budgetPerSecond * 2).toBeLessThan(FIRST_DISK_SIZE)
    const after = tickDiskAutoFill(1)(base)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBeCloseTo(budgetPerSecond)
    expect(tickDiskAutoFill(2)(base).intro.diskCache[FIRST_DISK_SIZE]).toBeCloseTo(budgetPerSecond * 2)
    const tapped = withIntro(base, { poolTapBonusPercents: { 1: 100 } })
    expect(tickDiskAutoFill(1)(tapped).intro.diskCache[FIRST_DISK_SIZE]).toBeCloseTo(budgetPerSecond * 2)
  })

  it('a 0-elapsed call moves nothing into the cache (the budget is time-based)', () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), blockBits * 5 + 7), {
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      disks: { [FIRST_DISK_SIZE]: 1 },
    })
    expect(tickDiskAutoFill(0)(state)).toBe(state)
  })

  it('moves the whole pool buffer balance into the cache when it is smaller than one cache block and the budget allows', () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), INTRO_STARTING_CAPACITY), {
      capacity: INTRO_STARTING_CAPACITY,
      disksBuiltTotal: {
        [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP,
        [FIRST_DISK_SIZE * 10]: DISK_ARRAY_LADDER_CAP,
        [FIRST_DISK_SIZE * 100]: DISK_ARRAY_LADDER_CAP,
      },
      disks: { [FIRST_DISK_SIZE]: 1 },
    })
    const after = tickDiskAutoFill(1e12)(state)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(INTRO_STARTING_CAPACITY)
    expect(after.intro.poolBuffers[1]).toBe(0)
  })

  it('keeps an already-full read cache full and does not pour into an empty disk while that size\'s own fixed tier is at its required level', () => {
    const state = withIntro(createInitialGameState(), {
      bits: 0,
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    expect(tickDiskAutoFill(1e12)(state)).toBe(state)
  })

  it('fills read cache from its pool buffer, then pours into an empty disk once its own fixed tier moves past the required level', () => {
    const state = withIntro(withPoolBuffer(withPurchaseLevel(createInitialGameState(), tensTier.id, 2), FIRST_DISK_SIZE * 2), {
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
    })
    const afterPour = tickDiskAutoFill(1e12)(state)
    expect(afterPour.intro.disks[FIRST_DISK_SIZE]).toBe(1)
    expect(afterPour.intro.diskCache?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(afterPour.intro.poolBuffers[1]).toBe(FIRST_DISK_SIZE)

    const afterRefill = tickDiskAutoFill(1e12)(afterPour)
    expect(afterRefill.intro.diskCache[FIRST_DISK_SIZE]).toBe(FIRST_DISK_SIZE)
    expect(afterRefill.intro.poolBuffers[1]).toBe(0)
  })

  it('pours a full read cache into an empty disk once its own fixed tier moves past the required level, leaving its pool buffer for the next cache refill', () => {
    const state = withIntro(withPoolBuffer(withPurchaseLevel(createInitialGameState(), tensTier.id, 2), FIRST_DISK_SIZE), {
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    const after = tickDiskAutoFill(1e12)(state)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(1)
    expect(after.intro.diskCache?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(after.intro.poolBuffers[1]).toBe(FIRST_DISK_SIZE)
  })

  it('only the pool\'s smallest size ever accumulates a read cache — a second built size never does, however much its pool buffer holds', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withIntro(withPoolBuffer(withPurchaseLevel(createInitialGameState(), tensTier.id, 3), FIRST_DISK_SIZE * 2 + level2Size), {
      capacity: FIRST_DISK_SIZE * 2 + level2Size,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 2, [level2Size]: 1 },
    })
    const after = tickDiskAutoFill(1e12)(state)
    // The smallest size fills its own read cache and pours it into its empty disk as usual...
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(1)
    expect(after.intro.diskCache?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    // ...but level2Size never gets a read cache or an auto-filled disk at all — only a write-cache
    // ripple from FIRST_DISK_SIZE (a separate mechanism, see tickDiskWriteCache) can fill it.
    expect(after.intro.disks?.[level2Size] ?? 0).toBe(0)
    expect(after.intro.diskCache?.[level2Size] ?? 0).toBe(0)
    expect(after.intro.poolBuffers[1]).toBe(FIRST_DISK_SIZE + level2Size)
  })

  it('self-heals a save carrying a stale read cache for a size that is no longer read-cache-eligible, refunding it to its own pool buffer', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      // High enough that pool 1's own buffer ceiling covers the refund — the refund is clamped
      // against getPoolBufferClampCeilingBits, and a fresh cycle's tiny starting Capacity would
      // otherwise truncate it, which isn't what this test is about (see docs/DESIGN_HISTORY.md).
      capacity: INTRO_CAPACITY_CAP_BITS,
      disksBuiltTotal: { [level2Size]: 1 },
      // A save from before only the smallest size kept a read cache could still carry one here.
      diskCache: { [level2Size]: level2Size },
    })
    const after = tickDiskAutoFill(0)(state)
    expect(after.intro.diskCache?.[level2Size] ?? 0).toBe(0)
    // The refund lands in the buffer, where the pool's own read cache may later take it.
    expect(after.intro.poolBuffers[1] + (after.intro.diskCache?.[FIRST_DISK_SIZE] ?? 0)).toBe(level2Size)
  })

  it('self-heals a save carrying a stale in-flight read-cache flush for a now-ineligible size, dropping it without touching its pool buffer', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      // High enough that pool 1's own buffer ceiling covers the refund — see the sibling test above.
      capacity: INTRO_CAPACITY_CAP_BITS,
      disksBuiltTotal: { [level2Size]: 1 },
      // A save from before only the smallest size kept a read cache could still carry a full cache
      // mid-flush into an empty disk at this now-ineligible size.
      diskCache: { [level2Size]: level2Size },
      diskReadCacheFlush: { [level2Size]: { remainingSeconds: 5, totalSeconds: 10 } },
    })
    // elapsedSeconds=0 — FIRST_DISK_SIZE (pool 1's own smallest size, always cache-eligible once
    // pool 1 unlocks, whether or not any disk of that size has ever been built) would otherwise
    // siphon a few bits out of the just-refunded pool 1 buffer in this same tick, which isn't what
    // this test is about.
    const after = tickDiskAutoFill(0)(state)
    expect(after.intro.diskReadCacheFlush?.[level2Size]).toBeUndefined()
    // The stale cache itself is still refunded to its pool buffer (same as the sibling test above)
    // — the flush entry is just the timer wrapped around it, dropped alongside.
    expect(after.intro.diskCache?.[level2Size] ?? 0).toBe(0)
    // The refund lands in the buffer, where the pool's own read cache may later take it.
    expect(after.intro.poolBuffers[1] + (after.intro.diskCache?.[FIRST_DISK_SIZE] ?? 0)).toBe(level2Size)
    // No disk was ever credited from this stale, now-abandoned flush.
    expect(after.intro.disks?.[level2Size] ?? 0).toBe(0)
  })

  it('clamps a read-cache self-heal refund into a NOT-YET-Capacity-visible pool\'s buffer against its own ENTRY-CAPACITY ceiling, not its eventual absolute maximum (see docs/DESIGN_HISTORY.md)', () => {
    const pool2SmallestSize = getDataLakeUnitBits(2)
    const pool2AbsoluteCeiling = getStoragePoolMemoryBounds(2).endBits
    const capacity = getPoolCapacityUnlockThresholdBits(2) - 1 // pool 2 not yet Capacity-visible
    // AT pool 2's own unlock threshold so getStoragePoolCapacity's own visibility gate doesn't zero
    // it out — giving the exact value ("entry Capacity") pool 2 will read the instant it's revealed.
    const pool2EntryCapacityCeiling = getStoragePoolCapacity(
      withIntro(createInitialGameState(), { capacity: getPoolCapacityUnlockThresholdBits(2) }),
      2,
    )
    const state = withIntro(createInitialGameState(), {
      capacity,
      disksBuiltTotal: { [pool2SmallestSize]: 1 },
      // A pre-existing buffer already sitting near pool 2's own entry-capacity ceiling, plus a
      // stale cache that would otherwise refund it well past even the absolute structural ceiling.
      poolBuffers: { 2: pool2EntryCapacityCeiling - 1 },
      diskCache: { [pool2SmallestSize]: pool2AbsoluteCeiling },
    })
    expect(getVisibleStoragePoolCount(state)).toBe(1)
    const after = tickDiskAutoFill(0)(state)
    expect(after.intro.diskCache?.[pool2SmallestSize] ?? 0).toBe(0)
    expect(after.intro.poolBuffers[2]).toBeLessThan(pool2AbsoluteCeiling)
    expect(after.intro.poolBuffers[2]).toBe(pool2EntryCapacityCeiling)
  })

  it('does NOT refund a full read cache staged before any disk of that size was built — eager pre-fill makes this legitimate, not stale', () => {
    const state = withIntro(withPoolBuffer(createInitialGameState(), 0), {
      capacity: INTRO_DISK_UNLOCK_CAPACITY,
      // FIRST_DISK_SIZE (pool 1's own smallest size) is read-cache-eligible and pool 1 is
      // unlocked, so a full cache here — even with no disk of this size ever built — is exactly
      // what eager pre-fill produces, not a stale/orphaned state to self-heal.
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    expect(tickDiskAutoFill(0)(state)).toBe(state) // same-reference no-op — cache already full, no disk to flush into yet
  })

  it('self-heals a full read cache for a pool\'s own smallest size when that POOL itself is not currently unlocked, even though the size is structurally read-cache-eligible', () => {
    // getDiskLadderSizeBits(4) is pool 2's own smallest denomination (each pool spans exactly 3
    // disk-ladder steps — see the "each pool's Capacity end bound" test above) — structurally
    // isDiskReadCacheEligible, but pool 2 is only unlocked once pool 1's own three sizes are fully
    // built, which nothing here does, so getUnlockedStoragePoolCount(state) stays 1. A save can't
    // reach this via ordinary play (nothing currently populates diskCache for a not-yet-unlocked
    // pool), but the self-heal loop must still close it defensively — see isCacheStillEligible.
    const pool2SmallestSize = getDiskLadderSizeBits(4)
    const state = withIntro(createInitialGameState(), {
      diskCache: { [pool2SmallestSize]: pool2SmallestSize },
    })
    expect(getUnlockedStoragePoolCount(state)).toBe(1)
    const after = tickDiskAutoFill(0)(state)
    expect(after.intro.diskCache?.[pool2SmallestSize] ?? 0).toBe(0)
    expect(after.intro.poolBuffers?.[2]).toBe(pool2SmallestSize)
  })

  it('does not pour read cache into an empty disk while that size\'s own fixed tier is at its required level, even with surplus Memory', () => {
    const state = withIntro(createInitialGameState(), {
      bits: 1_000_000,
      capacity: 1_000_000,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 2 },
      disks: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    const after = tickDiskAutoFill(1e12)(state)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(1)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(FIRST_DISK_SIZE)
    expect(after.intro.bits).toBe(1_000_000)
  })

  it('still tops up cache when every disk of that size is already full', () => {
    // A roomy pool buffer capacity (storageCapacity alone would be tiny).
    const ampleCapacity = blockBits * MEMORY_BINARY_UNIT_STEP * 2
    const state = withIntro(withPoolBuffer(createInitialGameState(), blockBits * 2 + 100), {
      capacity: ampleCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      disks: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: 0 },
    })
    const after = tickDiskAutoFill(1e12)(state)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(blockBits * 2 + 100)
    expect(after.intro.poolBuffers[1]).toBe(0)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(1)
  })

  it('dumps a full-but-sub-block pool buffer balance into cache when its own capacity cannot hold one block', () => {
    // 512 = 8 * 2**6, an exact SI-clean pool capacity (no switchover deviation below term 7) —
    // still below one FIRST_DISK_SIZE cache block (blockBits = 1000). Note: the pool-card
    // capacity-unlock threshold (getPoolCapacityUnlockThresholdBits) deliberately does NOT gate
    // isStoragePoolUnlocked/tickDiskAutoFill's own cache eligibility — only which pool CARDS
    // ByteFoundryPage renders (getVisibleStoragePoolCount) — so this scenario stays reachable here.
    const state = withIntro(withPoolBuffer(createInitialGameState(), 512), {
      capacity: 512,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      disks: { [FIRST_DISK_SIZE]: 1 },
    })
    const after = tickDiskAutoFill(1e12)(state)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(512)
    expect(after.intro.poolBuffers[1]).toBe(0)
  })

  it('starts a timed read-cache flush instead of pouring instantly when an empty disk is ready', () => {
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 2), {
      bits: 0,
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    const expectedSeconds = getDiskReadCacheFlushSeconds(state, FIRST_DISK_SIZE)
    // A DISK filling FROM a cache runs at DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER (2x) the
    // pool's own current bandwidth.
    expect(expectedSeconds).toBe(blockBits / (DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER * getStoragePoolBandwidth(state, 1)))

    const started = tickDiskAutoFill(0)(state)
    expect(started.intro.disks?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(started.intro.diskCache[FIRST_DISK_SIZE]).toBe(FIRST_DISK_SIZE)
    const flush = getDiskReadCacheFlush(started, FIRST_DISK_SIZE)
    expect(flush).toEqual({ remainingSeconds: expectedSeconds, totalSeconds: expectedSeconds })
  })

  it('paces read-cache flushes at the full Byte Foundry bandwidth for every unlocked pool', () => {
    const megabyteSize = FIRST_DISK_SIZE * 1000
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: {
        [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP,
        [FIRST_DISK_SIZE * 10]: DISK_ARRAY_LADDER_CAP,
        [FIRST_DISK_SIZE * 100]: DISK_ARRAY_LADDER_CAP,
        [megabyteSize]: 1,
      },
    })
    const pool2FlushSeconds = getDiskReadCacheFlushSeconds(state, megabyteSize)
    const pool1FlushSeconds = getDiskReadCacheFlushSeconds(state, FIRST_DISK_SIZE)
    // Both pools pace at the shared production rate — the raw 1 B/s derived rate sits under every
    // pool's own Capacity^0.8 bound here, so each reads the same 8 bits/sec.
    expect(pool2FlushSeconds).toBe(megabyteSize / DISK_CACHE_BLOCK_COUNT / DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER / getStoragePoolBandwidth(state, 2))
    expect(pool1FlushSeconds).toBe(FIRST_DISK_SIZE / DISK_CACHE_BLOCK_COUNT / DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER / getStoragePoolBandwidth(state, 1))
  })

  it('completes the read-cache flush after one cache-block production duration and fills the disk', () => {
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 2), {
      bits: 0,
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    const flushSeconds = getDiskReadCacheFlushSeconds(state, FIRST_DISK_SIZE)
    const mid = tickDiskAutoFill(flushSeconds / 2)(state)
    expect(getDiskReadCacheFlush(mid, FIRST_DISK_SIZE).remainingSeconds).toBeCloseTo(flushSeconds / 2)
    expect(mid.intro.disks?.[FIRST_DISK_SIZE] ?? 0).toBe(0)

    const done = tickDiskAutoFill(flushSeconds / 2)(mid)
    expect(getDiskReadCacheFlush(done, FIRST_DISK_SIZE)).toBeNull()
    expect(done.intro.disks[FIRST_DISK_SIZE]).toBe(1)
    expect(done.intro.diskCache?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
  })

  it('pauses an in-flight read-cache flush while that size\'s own fixed tier is at its required level', () => {
    const unlocked = withPurchaseLevel(createInitialGameState(), tensTier.id, 2)
    const state = withIntro(unlocked, {
      bits: 0,
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    const flushSeconds = getDiskReadCacheFlushSeconds(state, FIRST_DISK_SIZE)
    const started = tickDiskAutoFill(0)(state)
    expect(getDiskReadCacheFlush(started, FIRST_DISK_SIZE)).toBeTruthy()

    // Drop back to level 1 — FIRST_DISK_SIZE's own fixed tier is at its required level again — flush must pause.
    const pausedState = withPurchaseLevel(started, tensTier.id, 1)
    expect(isDiskReadCacheFlushPaused(pausedState, FIRST_DISK_SIZE)).toBe(true)
    const afterPauseTick = tickDiskAutoFill(flushSeconds)(pausedState)
    expect(getDiskReadCacheFlush(afterPauseTick, FIRST_DISK_SIZE).remainingSeconds).toBe(flushSeconds)
    expect(afterPauseTick.intro.disks?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
  })

  it('scales flush duration with Byte Foundry production rate (one cache block / rate)', () => {
    const fast = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 2), {
      bits: 0,
      capacity: storageCapacity,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    expect(getDiskReadCacheFlushSeconds(fast, FIRST_DISK_SIZE)).toBe(blockBits / getStoragePoolBandwidth(fast, 1) / DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER)
  })

  it('tickGame advances an in-flight read-cache flush by exactly one tick of elapsed time (not twice)', () => {
    const flushSeconds = 10
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 2), {
      bits: 0,
      capacity: storageCapacity,
      byteCreated: true,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
      diskReadCacheFlush: {
        [FIRST_DISK_SIZE]: { remainingSeconds: flushSeconds, totalSeconds: flushSeconds },
      },
    })
    const elapsed = TICK_RATE_MS / 1000
    const after = tickGame(elapsed)(state)
    expect(getDiskReadCacheFlush(after, FIRST_DISK_SIZE).remainingSeconds).toBeCloseTo(
      flushSeconds - elapsed,
      9,
    )
  })
})

describe('tickDiskWriteCache', () => {
  const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
  const level3Size = getTierCost(tensTier, 3) * BITS_PER_BYTE

  const expediting = (merge, extra = {}) => ({
    sourceSize: FIRST_DISK_SIZE,
    segmentsCollected: 0,
    collectedBits: 0,
    transfers: [],
    flushRemainingSeconds: 10,
    flushTotalSeconds: 10,
    expedite: true,
    ...merge,
    ...extra,
  })

  it('starts a merge for any size above its pool\'s smallest as soon as that array has an empty disk — no full source array needed', () => {
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level2Size]: 1 },
      disks: {},
    })
    const after = tickDiskWriteCache(0)(state)
    const merge = getDiskWriteCacheMerge(after, level2Size)
    expect(merge).toBeTruthy()
    expect(merge.sourceSize).toBe(FIRST_DISK_SIZE)
    expect(merge.segmentsCollected).toBe(0)
    expect(merge.expedite).toBe(false)
    // #1087: an ordinary fill draws straight from the pool into the disk — no write-cache flush stage.
    expect(merge.flushTotalSeconds).toBe(0)
  })

  it('never starts a write cache for a pool\'s smallest size (it fills via its read cache)', () => {
    const state = withIntro(createInitialGameState(), { disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 }, disks: {} })
    expect(getDiskWriteCacheMerge(tickDiskWriteCache(0)(state), FIRST_DISK_SIZE)).toBeNull()
  })

  it('gives no new fill a flush stage; each expedited smaller-disk transfer runs at cache-from-disk 5x', () => {
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: 1 },
      disks: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP },
    })
    const bandwidth = getStoragePoolBandwidth(state, 1)
    const merge = getDiskWriteCacheMerge(tickDiskWriteCache(0)(state), level2Size)
    expect(merge.flushTotalSeconds).toBe(0)
    // tier01 at level 2 so FIRST_DISK_SIZE isn't claimed by its tier this tick.
    const expedited = getDiskWriteCacheMerge(tickDiskWriteCache(0)(expediteDiskFill(level2Size)(withPurchaseLevel(state, tensTier.id, 2))), level2Size)
    expect(expedited.flushTotalSeconds).toBe(0) // no flush stage for any new fill
    expect(expedited.transfers[0].totalSeconds).toBe(FIRST_DISK_SIZE / CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER / bandwidth)
  })

  it('lands an ordinary fill DIRECTLY the instant the pool buffer has funded the whole disk (no flush)', () => {
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level2Size]: 1 },
      disks: {},
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
      poolBuffers: { 1: level2Size },
    })
    const after = tickDiskWriteCache(0)(state)
    expect(after.intro.disks[level2Size]).toBe(1)
    expect(getDiskWriteCacheMerge(after, level2Size)).toBeNull()
    expect(after.intro.poolBuffers[1]).toBe(0)
  })

  it('scales an expedited smaller-disk transfer with Byte Foundry production rate', () => {
    const fast = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [FIRST_DISK_SIZE * 10]: DISK_ARRAY_LADDER_CAP, [FIRST_DISK_SIZE * 100]: DISK_ARRAY_LADDER_CAP, [level2Size]: 1 },
      disks: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: 0 },
      capacity: INTRO_CAPACITY_CAP_BITS,
    })
    const merge = getDiskWriteCacheMerge(tickDiskWriteCache(0)(expediteDiskFill(level2Size)(withPurchaseLevel(fast, tensTier.id, 2))), level2Size)
    expect(getStoragePoolBandwidth(fast, 1)).toBe(2_000)
    expect(merge.transfers[0].totalSeconds).toBe(FIRST_DISK_SIZE / (getStoragePoolBandwidth(fast, 1) * CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER))
  })

  it('fills from the pool buffer by default (after the read cache\'s claim) and never consumes lower disks', () => {
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level2Size]: DISK_ARRAY_LADDER_CAP, [level3Size]: 1 },
      disks: { [level2Size]: DISK_ARRAY_LADDER_CAP },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE - 100 },
      poolBuffers: { 1: 5_000 },
    })
    const after = tickDiskWriteCache(0)(state)
    const merge = getDiskWriteCacheMerge(after, level3Size)
    const reserved = getPoolCacheReservationBits(state, 1)
    expect(reserved).toBe(100)
    expect(merge.collectedBits).toBe(5_000 - reserved)
    expect(after.intro.poolBuffers[1]).toBe(reserved)
    expect(after.intro.disks[level2Size]).toBe(DISK_ARRAY_LADDER_CAP)
  })

  it('keeps the pool fill order: the smaller write-cache target draws from the buffer before the larger one', () => {
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level2Size]: 1, [level3Size]: 1 },
      disks: {},
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
      poolBuffers: { 1: level2Size + 50 },
    })
    const after = tickDiskWriteCache(0)(state)
    // The smaller target is served first and lands directly; the larger one gets what is left.
    expect(after.intro.disks[level2Size]).toBe(1)
    expect(getDiskWriteCacheMerge(after, level2Size)).toBeNull()
    expect(getDiskWriteCacheMerge(after, level3Size).collectedBits).toBe(50)
    expect(after.intro.poolBuffers[1]).toBe(0)
  })

  it('an expedited merge transfers every smaller disk it needs IN PARALLEL, largest first, and only as many as fit', () => {
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 4), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: DISK_ARRAY_LADDER_CAP, [level3Size]: 1 },
      disks: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: DISK_ARRAY_LADDER_CAP },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
      poolBuffers: { 1: 0 },
    })
    const queued = tickDiskWriteCache(0)(expediteDiskFill(level3Size)(state))
    const merge = getDiskWriteCacheMerge(queued, level3Size)
    // 9 × 80,000 + 9 × 8,000 = 792,000 of the 800,000 needed, all started at once.
    expect(merge.transfers.map(transfer => transfer.size)).toEqual([
      ...Array(DISK_ARRAY_LADDER_CAP).fill(level2Size),
      ...Array(DISK_ARRAY_LADDER_CAP).fill(FIRST_DISK_SIZE),
    ])
    // They all land within one transfer of the largest size.
    const landed = tickDiskWriteCache(merge.transfers[0].totalSeconds)(queued)
    expect(getDiskWriteCacheMerge(landed, level3Size).collectedBits).toBe(DISK_ARRAY_LADDER_CAP * (level2Size + FIRST_DISK_SIZE))
    expect(landed.intro.disks[level2Size] ?? 0).toBe(0)
    expect(landed.intro.disks[FIRST_DISK_SIZE] ?? 0).toBe(0)
  })

  it('an expedited write cache jumps the Staging queue ahead of smaller, non-expedited write caches (the read cache keeps first claim)', () => {
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level2Size]: 1, [level3Size]: 1 },
      disks: {},
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE - 100 },
      poolBuffers: { 1: 50_100 },
    })
    const after = tickDiskWriteCache(0)(expediteDiskFill(level3Size)(state))
    expect(getDiskWriteCacheMerge(after, level3Size).collectedBits).toBe(50_000)
    expect(getDiskWriteCacheMerge(after, level2Size).collectedBits).toBe(0)
    expect(after.intro.poolBuffers[1]).toBe(100) // the read cache's reservation is untouched
  })

  it('an expedited merge is funded by smaller-disk transfers and the pool buffer at once, reserving the transfers so it never overshoots', () => {
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 4), {
      disksBuiltTotal: { [level2Size]: DISK_ARRAY_LADDER_CAP, [level3Size]: 1 },
      disks: { [level2Size]: 2 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
      poolBuffers: { 1: 50_000 },
    })
    const after = tickDiskWriteCache(0)(expediteDiskFill(level3Size)(state))
    let merge = getDiskWriteCacheMerge(after, level3Size)
    expect(merge.collectedBits).toBe(50_000)
    expect(merge.transfers.map(transfer => transfer.size)).toEqual([level2Size, level2Size])
    // More buffer mid-transfer (not enough for everything): it pays all but the reserved transfers.
    const topped = tickDiskWriteCache(0)(withIntro(after, { poolBuffers: { 1: 600_000 } }))
    merge = getDiskWriteCacheMerge(topped, level3Size)
    expect(merge.collectedBits).toBe(level3Size - 2 * level2Size)
    const done = tickDiskWriteCache(merge.transfers[0].totalSeconds)(topped)
    expect(done.intro.disks[level3Size]).toBe(1) // lands directly the moment it is funded
    expect(getDiskWriteCacheMerge(done, level3Size)).toBeNull()
    expect(done.intro.disks[level2Size] ?? 0).toBe(0)
  })

  it('expediting is never slower than the default fill: a buffer that covers the need takes no smaller disk', () => {
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 4), {
      disksBuiltTotal: { [level2Size]: DISK_ARRAY_LADDER_CAP, [level3Size]: 1 },
      disks: { [level2Size]: DISK_ARRAY_LADDER_CAP },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
      poolBuffers: { 1: level3Size },
    })
    const expedited = tickDiskWriteCache(0)(expediteDiskFill(level3Size)(state))
    expect(expedited.intro.disks[level3Size]).toBe(1) // lands in the same tick as an ordinary fill would
    expect(expedited.intro.disks[level2Size]).toBe(DISK_ARRAY_LADDER_CAP)
    // In-flight transfers are dropped (disks kept) once the buffer can cover the whole remaining need.
    const inFlight = tickDiskWriteCache(0)(expediteDiskFill(level3Size)(withIntro(state, { poolBuffers: { 1: 0 } })))
    expect(getDiskWriteCacheMerge(inFlight, level3Size).transfers.length).toBeGreaterThan(0)
    const covered = tickDiskWriteCache(0)(withIntro(inFlight, { poolBuffers: { 1: level3Size } }))
    expect(covered.intro.disks[level3Size]).toBe(1)
    expect(covered.intro.disks[level2Size]).toBe(DISK_ARRAY_LADDER_CAP)
  })

  it('two expedited merges never both claim the same single smaller disk', () => {
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 4), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: 1, [level3Size]: 1 },
      disks: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    const after = tickDiskWriteCache(0)(expediteDiskFill(level3Size)(expediteDiskFill(level2Size)(state)))
    const claims = [level2Size, level3Size].flatMap(size => getDiskWriteCacheMerge(after, size).transfers.map(transfer => transfer.size))
    expect(claims).toEqual([FIRST_DISK_SIZE])
  })

  it('expediteDiskFill only queues an empty disk of a write-cache size, once', () => {
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 2, [level2Size]: 2 },
      disks: { [FIRST_DISK_SIZE]: 1, [level2Size]: 1 },
    })
    expect(isDiskFillExpediteAvailable(state, FIRST_DISK_SIZE)).toBe(false)
    expect(expediteDiskFill(FIRST_DISK_SIZE)(state)).toBe(state)
    expect(isDiskFillExpediteAvailable(state, level2Size)).toBe(true)
    const queued = expediteDiskFill(level2Size)(state)
    expect(getDiskWriteCacheMerge(queued, level2Size).expedite).toBe(true)
    expect(isDiskFillExpediteAvailable(queued, level2Size)).toBe(false)
    expect(expediteDiskFill(level2Size)(queued)).toBe(queued)
    const noEmpty = withIntro(state, { disks: { [FIRST_DISK_SIZE]: 1, [level2Size]: 2 } })
    expect(isDiskFillExpediteAvailable(noEmpty, level2Size)).toBe(false)
  })

  it('the pool tap bonus speeds expedited transfers and the flush countdown ×(1 + bonus%)', () => {
    const merging = (merge, extra = {}) => withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level2Size]: DISK_ARRAY_LADDER_CAP, [level3Size]: 1 },
      disks: { [level2Size]: DISK_ARRAY_LADDER_CAP },
      diskWriteCache: { [level3Size]: expediting({ sourceSize: level2Size, flushTotalSeconds: 10, ...merge }) },
      ...extra,
    })
    const collecting = { transfers: [{ size: level2Size, remainingSeconds: 10, totalSeconds: 10 }], flushRemainingSeconds: 10 }
    const tap = { poolTapBonusPercents: { 1: 100 } }
    expect(getDiskWriteCacheMerge(tickDiskWriteCache(1)(merging(collecting)), level3Size).transfers[0].remainingSeconds).toBeCloseTo(9)
    expect(getDiskWriteCacheMerge(tickDiskWriteCache(1)(merging(collecting, tap)), level3Size).transfers[0].remainingSeconds).toBeCloseTo(8)
    const flushing = { segmentsCollected: DISK_LADDER_SIZE_MULTIPLIER, collectedBits: level3Size, flushRemainingSeconds: 10 }
    expect(getDiskWriteCacheMerge(tickDiskWriteCache(1)(merging(flushing, tap)), level3Size).flushRemainingSeconds).toBeCloseTo(8)
  })

  // Regression: the segment count must stay DISK_LADDER_SIZE_MULTIPLIER (10, the source→target size
  // ratio), not DISK_ARRAY_LADDER_CAP (9) — otherwise a merge would manufacture value.
  it('needs DISK_LADDER_SIZE_MULTIPLIER (10) segments to flush, not DISK_ARRAY_LADDER_CAP (9) — conserves value across the merge (regression)', () => {
    const almostDone = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level2Size]: DISK_ARRAY_LADDER_CAP, [level3Size]: 1 },
      disks: { [level2Size]: 1 },
      diskWriteCache: {
        [level3Size]: expediting({
          sourceSize: level2Size,
          segmentsCollected: DISK_LADDER_SIZE_MULTIPLIER - 1,
          collectedBits: (DISK_LADDER_SIZE_MULTIPLIER - 1) * level2Size,
          transfers: [{ size: level2Size, remainingSeconds: 1, totalSeconds: 1 }],
        }),
      },
    })
    expect(getDiskWriteCacheFlushFill(getDiskWriteCacheMerge(almostDone, level3Size))).toBe(0)
    // The last transfer completes the 10th segment: the disk lands directly (no flush stage) with value conserved.
    const landed = tickDiskWriteCache(1)(almostDone)
    expect(getDiskWriteCacheMerge(landed, level3Size)).toBeNull()
    expect(landed.intro.disks[level3Size]).toBe(1)
    expect(landed.intro.disks[level2Size] ?? 0).toBe(0)
  })

  it('pauses an expedited transfer while that smaller disk has an active tier claim, and resumes once the tier moves past it', () => {
    const segmentTotalSeconds = 1
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: 1 },
      disks: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP },
      diskWriteCache: {
        [level2Size]: expediting({ transfers: [{ size: FIRST_DISK_SIZE, remainingSeconds: segmentTotalSeconds, totalSeconds: segmentTotalSeconds }] }),
      },
    })
    expect(isDiskWriteCacheCollectPaused(state, level2Size)).toBe(true)
    const paused = tickDiskWriteCache(1)(state)
    expect(getDiskWriteCacheMerge(paused, level2Size).segmentsCollected).toBe(0)
    expect(paused.intro.disks[FIRST_DISK_SIZE]).toBe(DISK_ARRAY_LADDER_CAP)

    const resumed = withPurchaseLevel(paused, tensTier.id, 2)
    expect(isDiskWriteCacheCollectPaused(resumed, level2Size)).toBe(false)
    const after = tickDiskWriteCache(segmentTotalSeconds)(resumed)
    expect(getDiskWriteCacheMerge(after, level2Size).segmentsCollected).toBe(1)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(DISK_ARRAY_LADDER_CAP - 1)
  })

  it('holds a finished write cache until its target has an empty disk — nothing banked is lost', () => {
    const full = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 3), {
      disksBuiltTotal: { [level2Size]: 1 },
      disks: { [level2Size]: 1 },
      diskWriteCache: {
        [level2Size]: expediting({ segmentsCollected: DISK_LADDER_SIZE_MULTIPLIER, collectedBits: level2Size, flushRemainingSeconds: 0 }),
      },
    })
    const held = tickDiskWriteCache(1)(full)
    expect(held).toBe(full)
    const emptied = withIntro(full, { disks: {} })
    const after = tickDiskWriteCache(0)(emptied)
    expect(getDiskWriteCacheMerge(after, level2Size)).toBeNull()
    expect(after.intro.disks[level2Size]).toBe(1)
  })

  it('DOES start a new merge from an already-stranded source — a disk its own tier can never redeem again this cycle still has real value feeding the array above it (see docs/DESIGN_HISTORY.md)', () => {
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 2), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: 1 },
      disks: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: 0 },
    })
    expect(isDiskRedeemable(state, FIRST_DISK_SIZE)).toBe(false) // tier01 already past level 1
    const after = tickDiskWriteCache(0)(state)
    const merge = getDiskWriteCacheMerge(after, level2Size)
    expect(merge).toBeTruthy()
    expect(merge.sourceSize).toBe(FIRST_DISK_SIZE)
    expect(merge.segmentsCollected).toBe(0)
  })

  it('ALSO starts a new merge when the TARGET is stranded too — a target stranded relative to its own tier can still be a necessary stepping stone toward a further, still-useful tier (regression for a Devin Review finding on PR #603: blocking on the target broke the cross-tier-boundary chain, e.g. 100 KB stranded under tier01 but still needed to build 1 MB for tier02)', () => {
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 4), {
      disksBuiltTotal: { [level2Size]: DISK_ARRAY_LADDER_CAP, [level3Size]: 1 },
      disks: { [level2Size]: DISK_ARRAY_LADDER_CAP, [level3Size]: 0 },
    })
    expect(isDiskRedeemable(state, level2Size)).toBe(false)
    expect(isDiskStrandedByAdvancedTier(state, level2Size)).toBe(true) // source stranded
    expect(isDiskStrandedByAdvancedTier(state, level3Size)).toBe(true) // target ALSO stranded
    const after = tickDiskWriteCache(0)(state)
    const merge = getDiskWriteCacheMerge(after, level3Size)
    expect(merge).toBeTruthy()
    expect(merge.sourceSize).toBe(level2Size)
    expect(merge.segmentsCollected).toBe(0)
  })

  it('never starts a merge across a pool boundary: a full 100 KB array (pool 1) never feeds 1 MB (pool 2)', () => {
    const megabyteSize = getTierCost(TIER_DEFINITIONS[1], 1) * BITS_PER_BYTE // disk ladder step 4
    expect(getNextDiskLadderSize(level3Size)).toBe(megabyteSize)
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level3Size]: DISK_ARRAY_LADDER_CAP, [megabyteSize]: 1 },
      disks: { [level3Size]: DISK_ARRAY_LADDER_CAP, [megabyteSize]: 0 },
    })
    const after = tickDiskWriteCache(0)(state)
    expect(getDiskWriteCacheMerge(after, megabyteSize)).toBeNull()
    expect(after.intro.disks[level3Size]).toBe(DISK_ARRAY_LADDER_CAP)
  })

  it('canDiskSizeFeedWriteCache is false only for each pool\'s largest size', () => {
    const megabyteSize = getTierCost(TIER_DEFINITIONS[1], 1) * BITS_PER_BYTE
    expect(canDiskSizeFeedWriteCache(FIRST_DISK_SIZE)).toBe(true)
    expect(canDiskSizeFeedWriteCache(level2Size)).toBe(true)
    expect(canDiskSizeFeedWriteCache(level3Size)).toBe(false)
    expect(canDiskSizeFeedWriteCache(megabyteSize)).toBe(true)
  })

  it('cancels a legacy in-flight cross-pool merge and returns its collected disks to the source pool', () => {
    const megabyteSize = getTierCost(TIER_DEFINITIONS[1], 1) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level3Size]: DISK_ARRAY_LADDER_CAP, [megabyteSize]: 1 },
      disks: { [level3Size]: DISK_ARRAY_LADDER_CAP - 3 },
      diskWriteCache: {
        [megabyteSize]: {
          sourceSize: level3Size,
          segmentsCollected: 3,
          segmentRemainingSeconds: 1,
          segmentTotalSeconds: 1,
          flushRemainingSeconds: 10,
          flushTotalSeconds: 10,
        },
      },
    })
    const after = tickDiskWriteCache(0)(state)
    expect(getDiskWriteCacheMerge(after, megabyteSize)).toBeNull()
    expect(after.intro.disks[level3Size]).toBe(DISK_ARRAY_LADDER_CAP)
    expect(after.intro.disks[megabyteSize] ?? 0).toBe(0)
  })

  it('cancels a legacy cross-pool merge before starting new merges, so none targets the refilled source array', () => {
    const megabyteSize = getTierCost(TIER_DEFINITIONS[1], 1) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: {
        [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP,
        [level2Size]: DISK_ARRAY_LADDER_CAP,
        [level3Size]: DISK_ARRAY_LADDER_CAP,
        [megabyteSize]: 1,
      },
      disks: {
        [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP,
        [level2Size]: DISK_ARRAY_LADDER_CAP,
        [level3Size]: DISK_ARRAY_LADDER_CAP - 3,
      },
      diskWriteCache: {
        [megabyteSize]: {
          sourceSize: level3Size,
          segmentsCollected: 3,
          segmentRemainingSeconds: 1,
          segmentTotalSeconds: 1,
          flushRemainingSeconds: 10,
          flushTotalSeconds: 10,
        },
      },
    })
    const after = tickDiskWriteCache(0)(state)
    expect(after.intro.disks[level3Size]).toBe(DISK_ARRAY_LADDER_CAP)
    expect(after.intro.diskWriteCache).toEqual({})
  })

  it('credits a legacy cross-pool merge refund that exceeds the source array\'s empty slots to the source pool buffer', () => {
    const megabyteSize = getTierCost(TIER_DEFINITIONS[1], 1) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      capacity: getPoolCapacityUnlockThresholdBits(2),
      disksBuiltTotal: { [level3Size]: DISK_ARRAY_LADDER_CAP, [megabyteSize]: 1 },
      disks: { [level3Size]: DISK_ARRAY_LADDER_CAP - 1 },
      poolBuffers: {},
      diskWriteCache: {
        [megabyteSize]: {
          sourceSize: level3Size,
          segmentsCollected: 3,
          segmentRemainingSeconds: 1,
          segmentTotalSeconds: 1,
          flushRemainingSeconds: 10,
          flushTotalSeconds: 10,
        },
      },
    })
    const after = tickDiskWriteCache(0)(state)
    expect(after.intro.disks[level3Size]).toBe(DISK_ARRAY_LADDER_CAP)
    // 2 of the 3 collected disks don't fit back; they become pool-1 buffer bits, clamped to its ceiling.
    const ceiling = getPoolBufferCapacity(after, 1)
    expect(ceiling).toBeLessThan(2 * level3Size)
    expect(after.intro.poolBuffers[1]).toBe(ceiling)
  })

  it('lets a legacy cross-pool merge already in its flush phase complete losslessly without consuming more source disks', () => {
    const megabyteSize = getTierCost(TIER_DEFINITIONS[1], 1) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [level3Size]: DISK_ARRAY_LADDER_CAP, [megabyteSize]: 1 },
      disks: { [level3Size]: DISK_ARRAY_LADDER_CAP },
      diskWriteCache: {
        [megabyteSize]: {
          sourceSize: level3Size,
          segmentsCollected: DISK_LADDER_SIZE_MULTIPLIER,
          segmentRemainingSeconds: 0,
          segmentTotalSeconds: 1,
          flushRemainingSeconds: 1,
          flushTotalSeconds: 1,
        },
      },
    })
    const after = tickDiskWriteCache(1)(state)
    expect(getDiskWriteCacheMerge(after, megabyteSize)).toBeNull()
    expect(after.intro.disks[megabyteSize]).toBe(1)
    expect(after.intro.disks[level3Size]).toBe(DISK_ARRAY_LADDER_CAP)
  })

  it('an expedited merge keeps consuming a stranded smaller disk — progress stays banked', () => {
    const segmentTotalSeconds = 1
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 3), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [level2Size]: 1 },
      disks: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP - 1 },
      diskWriteCache: {
        [level2Size]: expediting({
          segmentsCollected: 1,
          collectedBits: FIRST_DISK_SIZE,
          transfers: [{ size: FIRST_DISK_SIZE, remainingSeconds: segmentTotalSeconds, totalSeconds: segmentTotalSeconds }],
        }),
      },
    })
    expect(isDiskStrandedByAdvancedTier(state, FIRST_DISK_SIZE)).toBe(true)
    expect(isDiskStrandedByAdvancedTier(state, level2Size)).toBe(true)
    expect(isDiskWriteCacheCollectPaused(state, level2Size)).toBe(false)
    const after = tickDiskWriteCache(segmentTotalSeconds)(state)
    expect(getDiskWriteCacheMerge(after, level2Size).segmentsCollected).toBe(2)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(DISK_ARRAY_LADDER_CAP - 2)
  })
})

describe('isDiskPullEligible / tickDiskPull', () => {
  it('is true for a full, clean-slate, matching-level disk not currently mid-build', () => {
    const state = withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1 } })
    expect(isDiskPullEligible(state, FIRST_DISK_SIZE)).toBe(true)
  })

  it('is false when no disk of that size is held', () => {
    const state = createInitialGameState()
    expect(isDiskPullEligible(state, FIRST_DISK_SIZE)).toBe(false)
  })

  it('is false once the level already has partial progress — a disk only ever funds a clean-slate level', () => {
    const state = withPurchaseLevelProgress(
      withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1 } }),
      tensTier.id,
      1
    )
    expect(isDiskPullEligible(state, FIRST_DISK_SIZE)).toBe(false)
    expect(tickDiskPull(state)).toBe(state)
  })

  it('is false while its corresponding tier isn\'t currently at this disk\'s required level', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withIntro(createInitialGameState(), { disks: { [level2Size]: 1 } })
    expect(isDiskPullEligible(state, level2Size)).toBe(false)
  })

  it('is false while the disk\'s own size is currently mid-build, even though it is otherwise full and matching', () => {
    const state = withIntro(createInitialGameState(), {
      disks: { [FIRST_DISK_SIZE]: 1 },
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 1, totalSeconds: 1 },
    })
    expect(isDiskPullEligible(state, FIRST_DISK_SIZE)).toBe(false)
    expect(tickDiskPull(state)).toBe(state)
  })

  it('tickDiskPull consumes one matching disk and completes the tier\'s current level in one shot', () => {
    const state = withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 2 } })

    const after = tickDiskPull(state)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(1)
    // Grants the whole level-1 block (DEFAULT_PURCHASE_BLOCK_SIZE, 8) in one pull, not 1 unit —
    // "fills one level" is a full level completion, always the FULL block since isDiskPullEligible
    // already requires zero progress (see pullDiskForCurrentLevel's own doc comment).
    expect(after.owned[tensTier.id]).toBe(8)
    expect(after.purchaseLevels[tensTier.id]).toBe(2)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
  })

  it('removes the denomination key entirely once its count reaches 0, rather than leaving a 0 entry', () => {
    const state = withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1 } })
    const after = tickDiskPull(state)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBeUndefined()
  })

  it('is a no-op with nothing eligible', () => {
    const state = createInitialGameState()
    expect(tickDiskPull(state)).toBe(state)
  })

  it('does not sync-fill after a pull — Forced Priority can hand Memory to Bandwidth first', () => {
    const state = withIntro(createInitialGameState(), {
      bits: FIRST_DISK_SIZE,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 2 },
      disks: { [FIRST_DISK_SIZE]: 1 },
      diskCache: {},
    })
    const after = tickDiskPull(state)
    expect(after.owned[tensTier.id]).toBe(8)
    // Emptied, but Memory is left intact for Bandwidth/Invest rather than pulled into cache here.
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBeUndefined()
    expect(after.intro.bits).toBe(FIRST_DISK_SIZE)
    expect(after.intro.diskCache[FIRST_DISK_SIZE] ?? 0).toBe(0)
  })

  it('bypasses isProductionFrozen, same as convertIntroBitsToKilobytes', () => {
    const state = withMoney(withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1 } }), PURGE_THRESHOLD)
    expect(isProductionFrozen(state)).toBe(true)

    const after = tickDiskPull(state)
    expect(after.owned[tensTier.id]).toBe(8)
  })

  it('only pulls the smallest eligible size per call — a smaller, no-longer-matching disk stays untouched', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withPurchaseLevel(
      withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1, [level2Size]: 1 } }),
      tensTier.id,
      2
    )

    const after = tickDiskPull(state)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(1) // tier past its required level — no longer eligible
    expect(after.intro.disks[level2Size]).toBeUndefined() // tier at its required level — pulled
  })
})

describe('tickDiskLevelOneCachePull', () => {
  const blockBits = FIRST_DISK_SIZE / DISK_CACHE_BLOCK_COUNT
  const unitCost = getTierCost(tensTier, 1)

  it('pulls as many whole units as the cache affords, capped at the level\'s own remaining requirement', () => {
    const state = withIntro(createInitialGameState(), { diskCache: { [FIRST_DISK_SIZE]: unitCost * 3 } })
    const after = tickDiskLevelOneCachePull(state)
    expect(after.owned[tensTier.id]).toBe(3)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(3)
    expect(after.purchaseLevels[tensTier.id]).toBe(1)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(unitCost * 3 - unitCost * 3)
  })

  it('caps at the level\'s remaining requirement even with a much larger cache, rolling the tier to its next level', () => {
    const state = withIntro(createInitialGameState(), { diskCache: { [FIRST_DISK_SIZE]: unitCost * 100 } })
    const after = tickDiskLevelOneCachePull(state)
    expect(after.owned[tensTier.id]).toBe(DEFAULT_PURCHASE_BLOCK_SIZE)
    expect(after.purchaseLevels[tensTier.id]).toBe(2)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(unitCost * 100 - unitCost * DEFAULT_PURCHASE_BLOCK_SIZE)
  })

  it('is a no-op below the cost of a single unit', () => {
    const state = withIntro(createInitialGameState(), { diskCache: { [FIRST_DISK_SIZE]: unitCost - 1 } })
    expect(tickDiskLevelOneCachePull(state)).toBe(state)
  })

  it('is a no-op while a fresh matching disk is pull-eligible this tick — a disk always gets first claim', () => {
    const state = withIntro(createInitialGameState(), {
      disks: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: unitCost * 3 },
    })
    expect(tickDiskLevelOneCachePull(state)).toBe(state)
  })

  it('never applies past level 1, even with cache banked at that size', () => {
    const state = withPurchaseLevel(
      withIntro(createInitialGameState(), { diskCache: { [FIRST_DISK_SIZE]: unitCost * 3 } }),
      tensTier.id,
      2
    )
    expect(tickDiskLevelOneCachePull(state)).toBe(state)
  })

  it('is a no-op with an empty cache', () => {
    const state = createInitialGameState()
    expect(tickDiskLevelOneCachePull(state)).toBe(state)
  })

  it('is a no-op while the size\'s own array is mid-build, even with cache banked and no disk available (Devin Review finding)', () => {
    const state = withIntro(createInitialGameState(), {
      // disksBuiltTotal seeded so this size stays read-cache-eligible (isDiskReadCacheEligible) —
      // otherwise tickDiskAutoFill's own stale-cache self-heal would refund the cache into the pool
      // buffer, masking the mid-build check this test is actually isolating.
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: unitCost * 3 },
      // remainingSeconds well past this call's own 1-elapsed-second tick, so the build genuinely
      // stays in progress through the assertion below (rather than completing the same tick and
      // making the mid-build lock moot by the time tickStorage's own pull/cache-pull passes run).
      diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 10, totalSeconds: 10 },
    })
    expect(tickDiskLevelOneCachePull(state)).toBe(state)
    const afterTick = tickGame(1)(state)
    expect(afterTick.intro.diskBuild?.size).toBe(FIRST_DISK_SIZE) // still mid-build
    expect(afterTick.owned[tensTier.id] ?? 0).toBe(0)
    expect(afterTick.intro.diskCache[FIRST_DISK_SIZE]).toBe(unitCost * 3)
  })

  it('the pool tap bonus speeds an in-flight read-cache flush countdown ×(1 + bonus%)', () => {
    // Tier past this size's level, so the flush isn't paused by a tier claim (isDiskRedeemable).
    const flushing = extra => ({ ...withIntro(createInitialGameState(), {
      capacity: INTRO_DISK_UNLOCK_CAPACITY,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
      diskReadCacheFlush: { [FIRST_DISK_SIZE]: { remainingSeconds: 5, totalSeconds: 10 } },
      ...extra,
    }), purchaseLevels: { [tensTier.id]: 2 } })
    expect(tickDiskAutoFill(1)(flushing({})).intro.diskReadCacheFlush[FIRST_DISK_SIZE].remainingSeconds).toBeCloseTo(4)
    expect(tickDiskAutoFill(1)(flushing({ poolTapBonusPercents: { 1: 100 } })).intro.diskReadCacheFlush[FIRST_DISK_SIZE].remainingSeconds).toBeCloseTo(3)
  })

  it('cancels an in-flight read-cache flush for the same size it just spent from (Devin Review finding — a preserved flush after a level reset otherwise blocks refill for its whole remaining duration, then produces no disk)', () => {
    const state = withIntro(createInitialGameState(), {
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: unitCost * 3 },
      diskReadCacheFlush: { [FIRST_DISK_SIZE]: { remainingSeconds: 5, totalSeconds: 10 } },
    })

    const after = tickDiskLevelOneCachePull(state)
    expect(after.owned[tensTier.id]).toBe(3)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(0)
    expect(after.intro.diskReadCacheFlush[FIRST_DISK_SIZE]).toBeUndefined()

    // With the stale flush gone, the cache is immediately free to start refilling again — nothing
    // left over there to block Pass 1 of tickDiskAutoFill on the very next tick.
    const refilled = tickDiskAutoFill(1)(withIntro(after, { poolBuffers: { 1: unitCost * 3 } }))
    expect(refilled.intro.diskCache[FIRST_DISK_SIZE]).toBeGreaterThan(0)
  })
})

describe('isDiskRedeemable / getDiskRedeemTierName', () => {
  it('is true only when tier01 is CURRENTLY at exactly the level this disk size fixedly corresponds to', () => {
    const state = withPurchaseLevel(createInitialGameState(), tensTier.id, 2) // now sitting at level 2
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE // disk step 2 — tier01's own level 2
    expect(isDiskRedeemable(state, level2Size)).toBe(true) // level matches exactly
    expect(isDiskRedeemable(state, FIRST_DISK_SIZE)).toBe(false) // step 1/level 1 — already past it
    expect(isDiskRedeemable(state, getTierCost(tensTier, 3) * BITS_PER_BYTE)).toBe(false) // step 3/level 3 — not there yet
    expect(getDiskRedeemTierName(state, level2Size)).toBe(tensTier.name)
    expect(getDiskRedeemTierName(state, FIRST_DISK_SIZE)).toBeNull()
  })

  it('is not redeemable once tier01\'s level jumps straight past the level a disk was fixedly sized for', () => {
    // An autobuyer burst can complete more than one level in a single tick (see tickGame's
    // autobuyer loop), skipping level 2 (this disk's own fixed corresponding level) entirely on
    // the way to level 5 — the disk stays full and held, not lost, but won't redeem again until a
    // Scale Up/Overclock/Prestige resets tier01's level back down through exactly level 2 again.
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const state = withPurchaseLevel(createInitialGameState(), tensTier.id, 5)
    expect(isDiskRedeemable(state, level2Size)).toBe(false)
  })

  it('each tier owns its own disk-ladder range — a step-4 disk (tier02\'s own first level) never involves tier01', () => {
    const secondTier = TIER_DEFINITIONS[1]
    const secondTierSize = getTierCost(secondTier, 1) * BITS_PER_BYTE // disk step 4 — tier02's own level 1
    const state = createInitialGameState()
    expect(isDiskRedeemable(state, secondTierSize)).toBe(true)
    expect(getDiskRedeemTierName(state, secondTierSize)).toBe(secondTier.name)
  })

  it('a disk\'s tier is fixed by its own size alone — a different tier\'s level has no bearing on it', () => {
    // Disk ladder step 4 (1 MB) is tier02's (Megabytes') own first local level — purely by
    // position (getDataLakeTierIndex/getDataLakeSubSize), never by any tier's current cost. Under
    // the OLD price-coincidence design, whichever tier's price happened to match a size could shift
    // with level; under the fixed mapping, tier01's level is simply irrelevant to this size,
    // however far it's progressed.
    const secondTier = TIER_DEFINITIONS[1]
    const step4Size = getDiskLadderSizeBits(4)

    const state = withPurchaseLevel(withPurchaseLevel(createInitialGameState(), tensTier.id, 4), secondTier.id, 1)
    expect(getDiskRedeemTierName(state, step4Size)).toBe(secondTier.name)

    const withDisk = withIntro(state, { disks: { [step4Size]: 1 } })
    const after = tickDiskPull(withDisk)
    expect(after.owned[tensTier.id]).toBe(0) // tier01 untouched — this size was never its to redeem
    expect(after.owned[secondTier.id]).toBeGreaterThan(0)
  })
})

describe('isComputeCoreConversionUnlocked', () => {
  it('is false below INTRO_COMPUTE_CORE_UNLOCK_CAPACITY', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY / 10 })
    expect(isComputeCoreConversionUnlocked(state)).toBe(false)
  })

  it('is true once capacity reaches INTRO_COMPUTE_CORE_UNLOCK_CAPACITY', () => {
    const state = withIntro(createInitialGameState(), { capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY })
    expect(isComputeCoreConversionUnlocked(state)).toBe(true)
  })
})

describe('manual Charge already in flight in an older save', () => {
  const base = () => withIntro(createInitialGameState(), {
    autoMergeCoresIntoNode: true,
    computeCores: 10,
    computeNodes: 0,
    computeChargeSeconds: { 0: 0 },
  })

  it('moves one unit per second into the bottom row, then merges 8 → 1 instantly when it is full', () => {
    let state = base()
    expect(isComputeCharging(state, 0)).toBe(true)
    state = tickComputeCharges(3)(state)
    expect(getComputeChargeTransfers(state, 0)).toBe(3)
    expect(getComputeReserveHeld(state, 1)).toBe(3)
    expect(state.intro.computeCores).toBe(10) // nothing spent until the merge
    state = tickComputeCharges(4.5)(state)
    expect(getComputeReserveHeld(state, 1)).toBe(7)
    state = tickComputeCharges(1)(state)
    expect(state.intro.computeCores).toBe(2)
    expect(state.intro.computeNodes).toBe(1)
    expect(isComputeCharging(state, 0)).toBe(false)
  })

  it('only transfers what the bottom row still lacks (units already held past 10 count)', () => {
    let state = withIntro(base(), { computeCores: 15 }) // 5 already in the bottom row
    state = tickComputeCharges(2)(state)
    expect(getComputeReserveHeld(state, 1)).toBe(7)
    state = tickComputeCharges(1)(state)
    expect(state.intro.computeCores).toBe(7)
    expect(state.intro.computeNodes).toBe(1)
  })

  it('shows one unit moving down per second even when only 8 or 9 are held (display matches the engine)', () => {
    let state = withIntro(base(), { computeCores: 8 })
    state = tickComputeCharges(2)(state)
    expect(getComputeReserveHeld(state, 1)).toBe(2)
    state = tickComputeCharges(5)(state)
    expect(getComputeReserveHeld(state, 1)).toBe(7)
    expect(tickComputeCharges(1)(state).intro.computeNodes).toBe(1)
  })

  it('takes 8 seconds of 0.1 s live ticks, not 8.1 (no float drift)', () => {
    let state = base()
    let ticks = 0
    while (isComputeCharging(state, 0) && ticks < 200) { state = tickComputeCharges(0.1)(state); ticks += 1 }
    expect(ticks).toBe(80)
    expect(state.intro.computeNodes).toBe(1)
  })

  it('cancels as soon as the output fills mid-charge (units untouched)', () => {
    const started = tickComputeCharges(2)(base())
    const full = tickComputeCharges(1)(withIntro(started, { computeNodes: COMPUTE_ENTITY_CAP }))
    expect(isComputeCharging(full, 0)).toBe(false)
    expect(full.intro.computeCores).toBe(10)
  })

  it('cancels (units untouched) if the input falls below 8 mid-charge, and the automatic start waits while charging', () => {
    const started = base()
    const spent = tickComputeCharges(1)(withIntro(started, { computeCores: 5 }))
    expect(isComputeCharging(spent, 0)).toBe(false)
    expect(spent.intro.computeCores).toBe(5)
    const full = withIntro(started, { computeCores: COMPUTE_ENTITY_AUTO_MERGE_CAP })
    expect(tickAutoMergeCoresIntoNode(1)(full).intro.computeCoresMergeRemainingSeconds ?? 0).toBe(0)
  })
})

describe.each([
  { tick: tickAutoMergeCoresIntoNode, enable: enableAutoMergeCoresIntoNode, isUnlockAvailable: isAutoMergeCoresIntoNodeUnlockAvailable, start: startComputeCoresMerge, isStartAvailable: isComputeCoresMergeStartAvailable, inputField: 'computeCores', outputField: 'computeNodes', autoFlagField: 'autoMergeCoresIntoNode', timerField: 'computeCoresMergeRemainingSeconds', boundaryIndex: 0, label: 'coresIntoNode' },
  { tick: tickAutoMergeNodesIntoCluster, enable: enableAutoMergeNodesIntoCluster, isUnlockAvailable: isAutoMergeNodesIntoClusterUnlockAvailable, start: startComputeNodesMerge, isStartAvailable: isComputeNodesMergeStartAvailable, inputField: 'computeNodes', outputField: 'computeClusters', autoFlagField: 'autoMergeNodesIntoCluster', timerField: 'computeNodesMergeRemainingSeconds', boundaryIndex: 1, label: 'nodesIntoCluster' },
  { tick: tickAutoMergeClustersIntoNetwork, enable: enableAutoMergeClustersIntoNetwork, isUnlockAvailable: isAutoMergeClustersIntoNetworkUnlockAvailable, start: startComputeClustersMerge, isStartAvailable: isComputeClustersMergeStartAvailable, inputField: 'computeClusters', outputField: 'computeNetworks', autoFlagField: 'autoMergeClustersIntoNetwork', timerField: 'computeClustersMergeRemainingSeconds', boundaryIndex: 2, label: 'clustersIntoNetwork' },
  { tick: tickAutoMergeNetworksIntoGrid, enable: enableAutoMergeNetworksIntoGrid, isUnlockAvailable: isAutoMergeNetworksIntoGridUnlockAvailable, start: startComputeNetworksMerge, isStartAvailable: isComputeNetworksMergeStartAvailable, inputField: 'computeNetworks', outputField: 'computeGrids', autoFlagField: 'autoMergeNetworksIntoGrid', timerField: 'computeNetworksMergeRemainingSeconds', boundaryIndex: 3, label: 'networksIntoGrid' },
  { tick: tickAutoMergeGridsIntoFabric, enable: enableAutoMergeGridsIntoFabric, isUnlockAvailable: isAutoMergeGridsIntoFabricUnlockAvailable, start: startComputeGridsMerge, isStartAvailable: isComputeGridsMergeStartAvailable, inputField: 'computeGrids', outputField: 'computeFabrics', autoFlagField: 'autoMergeGridsIntoFabric', timerField: 'computeGridsMergeRemainingSeconds', boundaryIndex: 4, label: 'gridsIntoFabric' },
  { tick: tickAutoMergeFabricsIntoCloud, enable: enableAutoMergeFabricsIntoCloud, isUnlockAvailable: isAutoMergeFabricsIntoCloudUnlockAvailable, start: startComputeFabricsMerge, isStartAvailable: isComputeFabricsMergeStartAvailable, inputField: 'computeFabrics', outputField: 'computeClouds', autoFlagField: 'autoMergeFabricsIntoCloud', timerField: 'computeFabricsMergeRemainingSeconds', boundaryIndex: 5, label: 'fabricsIntoCloud' },
  { tick: tickAutoMergeCloudsIntoDatacenter, enable: enableAutoMergeCloudsIntoDatacenter, isUnlockAvailable: isAutoMergeCloudsIntoDatacenterUnlockAvailable, start: startComputeCloudsMerge, isStartAvailable: isComputeCloudsMergeStartAvailable, inputField: 'computeClouds', outputField: 'computeDatacenters', autoFlagField: 'autoMergeCloudsIntoDatacenter', timerField: 'computeCloudsMergeRemainingSeconds', boundaryIndex: 6, label: 'cloudsIntoDatacenter' },
  { tick: tickAutoMergeDatacentersIntoSupercomputer, enable: enableAutoMergeDatacentersIntoSupercomputer, isUnlockAvailable: isAutoMergeDatacentersIntoSupercomputerUnlockAvailable, start: startComputeDatacentersMerge, isStartAvailable: isComputeDatacentersMergeStartAvailable, inputField: 'computeDatacenters', outputField: 'computeSupercomputers', autoFlagField: 'autoMergeDatacentersIntoSupercomputer', timerField: 'computeDatacentersMergeRemainingSeconds', boundaryIndex: 7, label: 'datacentersIntoSupercomputer' },
  { tick: tickAutoMergeSupercomputersIntoMegacomputer, enable: enableAutoMergeSupercomputersIntoMegacomputer, isUnlockAvailable: isAutoMergeSupercomputersIntoMegacomputerUnlockAvailable, start: startComputeSupercomputersMerge, isStartAvailable: isComputeSupercomputersMergeStartAvailable, inputField: 'computeSupercomputers', outputField: 'computeMegacomputers', autoFlagField: 'autoMergeSupercomputersIntoMegacomputer', timerField: 'computeSupercomputersMergeRemainingSeconds', boundaryIndex: 8, label: 'supercomputersIntoMegacomputer' },
])('auto-merge / reserve-merge timer: $label', ({ tick, enable, isUnlockAvailable, start, isStartAvailable, inputField, outputField, autoFlagField, timerField, boundaryIndex }) => {
  // Capacity high enough for all 10 pools to be visible, so every boundary's pool has Bandwidth
  // (a pool with 0 Bandwidth makes its merge duration 0, i.e. unavailable).
  // The Speed basis is pinned (1 KiB -> 256 B/s raw) so merge timers stay long relative to a 1s tick.
  const allPoolsVisibleState = () => withIntro(createInitialGameState(), { capacity: 8 * 1024 ** 10, speedCapacity: 8 * 2 ** 10, byteCreated: true })
  const durationOf = (introOverrides = {}) =>
    getComputeMergeDurationSeconds(withIntro(allPoolsVisibleState(), introOverrides), boundaryIndex)

  it('tick is a same-reference no-op while the auto flag is unset, even with the input entity completely full', () => {
    const state = withIntro(allPoolsVisibleState(), { [inputField]: COMPUTE_ENTITY_CAP })
    expect(tick(1)(state)).toBe(state)
  })

  it('tick is a same-reference no-op once enabled but the input entity is below COMPUTE_ENTITY_CAP (the auto-trigger threshold is stricter than the manual button\'s own COMPUTE_MERGE_RATIO)', () => {
    const state = withIntro(allPoolsVisibleState(), { [inputField]: COMPUTE_MERGE_RATIO, [autoFlagField]: true })
    expect(tick(1)(state)).toBe(state)
  })

  it('tick is still a same-reference no-op at the OLD instant-pull threshold (COMPUTE_ENTITY_CAP, 10) — the auto-trigger now needs the full extended cap (18)', () => {
    const state = withIntro(allPoolsVisibleState(), { [inputField]: COMPUTE_ENTITY_CAP, [autoFlagField]: true })
    expect(tick(1)(state)).toBe(state)
  })

  it('tick auto-starts a reserve merge once enabled and the input entity reaches the extended cap (COMPUTE_ENTITY_AUTO_MERGE_CAP, 18 — primary 10 plus the gradually-filled reserve) — moving COMPUTE_MERGE_RATIO out of the input and starting the timer, without granting the output yet', () => {
    const state = withIntro(allPoolsVisibleState(), { [inputField]: COMPUTE_ENTITY_AUTO_MERGE_CAP, [autoFlagField]: true })
    const after = tick(1)(state)
    expect(after.intro[inputField]).toBe(COMPUTE_ENTITY_AUTO_MERGE_CAP - COMPUTE_MERGE_RATIO) // back to the primary 10
    expect(after.intro[outputField]).toBe(0)
    expect(after.intro[timerField]).toBe(durationOf() - 1) // the same tick's elapsedSeconds also counts down
  })

  it('tick starts no NEW reserve merge while Auto-charge is paused (computeAutoChargeEnabled false), but still counts an in-flight one down', () => {
    const full = { ...withIntro(allPoolsVisibleState(), { [inputField]: COMPUTE_ENTITY_AUTO_MERGE_CAP, [autoFlagField]: true }), computeAutoChargeEnabled: false }
    const after = tick(1)(full)
    expect(after.intro[inputField]).toBe(COMPUTE_ENTITY_AUTO_MERGE_CAP)
    expect(after.intro[timerField] ?? 0).toBe(0)
    const inFlight = { ...withIntro(allPoolsVisibleState(), { [autoFlagField]: true, [timerField]: durationOf() }), computeAutoChargeEnabled: false }
    expect(tick(1)(inFlight).intro[timerField]).toBe(durationOf() - 1)
  })

  it('tick does not start a second reserve merge while one is already in flight, even if the input has refilled all the way back to the extended cap', () => {
    const state = withIntro(allPoolsVisibleState(), { [inputField]: COMPUTE_ENTITY_AUTO_MERGE_CAP, [autoFlagField]: true, [timerField]: durationOf() })
    const after = tick(1)(state)
    expect(after.intro[inputField]).toBe(COMPUTE_ENTITY_AUTO_MERGE_CAP) // untouched — no second merge started
    expect(after.intro[timerField]).toBe(durationOf() - 1) // only the in-flight merge's own timer ticks down
  })

  it('tick completes an in-flight merge once its full duration has elapsed, granting 1 of the output and clearing the timer', () => {
    const state = withIntro(allPoolsVisibleState(), { [autoFlagField]: true, [timerField]: 1 })
    const after = tick(1)(state)
    expect(after.intro[outputField]).toBe(1)
    expect(after.intro[timerField]).toBe(0)
  })

  it('tick caps the completed output at COMPUTE_ENTITY_CAP defensively, even if the output somehow filled up while the merge was in flight', () => {
    const state = withIntro(allPoolsVisibleState(), { [autoFlagField]: true, [timerField]: 1, [outputField]: COMPUTE_ENTITY_CAP })
    const after = tick(1)(state)
    expect(after.intro[outputField]).toBe(COMPUTE_ENTITY_CAP)
    expect(after.intro[timerField]).toBe(0)
  })

  it.each([true, false])('rejects both manual paths after Auto-charge unlock (global enabled: %s)', computeAutoChargeEnabled => {
    const state = {
      ...withIntro(allPoolsVisibleState(), { [inputField]: COMPUTE_ENTITY_AUTO_MERGE_CAP, [autoFlagField]: true }),
      computeAutoChargeEnabled,
    }
    expect(isStartAvailable(state)).toBe(false)
    expect(isComputeMergeStartAvailableAtBoundary(state, boundaryIndex)).toBe(false)
    expect(isComputeChargeAvailable(state, boundaryIndex)).toBe(false)
    expect(start(state)).toBe(state)
    expect(startComputeCharge(boundaryIndex)(state)).toBe(state)
  })

  it('isUnlockAvailable requires COMPUTE_ENTITY_CAP of the OUTPUT entity held and not already enabled', () => {
    const notEnough = withIntro(allPoolsVisibleState(), { [outputField]: COMPUTE_ENTITY_CAP - 1 })
    expect(isUnlockAvailable(notEnough)).toBe(false)
    const enough = withIntro(allPoolsVisibleState(), { [outputField]: COMPUTE_ENTITY_CAP })
    expect(isUnlockAvailable(enough)).toBe(true)
    const alreadyEnabled = withIntro(allPoolsVisibleState(), { [outputField]: COMPUTE_ENTITY_CAP, [autoFlagField]: true })
    expect(isUnlockAvailable(alreadyEnabled)).toBe(false)
  })

  it('enable is a same-reference no-op below isUnlockAvailable\'s own gate', () => {
    const state = withIntro(allPoolsVisibleState(), { [outputField]: COMPUTE_ENTITY_CAP - 1 })
    expect(enable(state)).toBe(state)
  })

  it('enable sacrifices exactly COMPUTE_ENTITY_CAP (10) held units of the output entity and permanently flips the auto flag', () => {
    const state = withIntro(allPoolsVisibleState(), { [outputField]: COMPUTE_ENTITY_CAP })
    const after = enable(state)
    expect(after.intro[outputField]).toBe(0)
    expect(after.intro[autoFlagField]).toBe(true)
  })

  it('enable subtracts exactly COMPUTE_ENTITY_CAP, preserving any excess above it — regression: an earlier version zeroed the whole field, silently destroying reserve progress the output entity\'s OWN outbound boundary may already be gradually accumulating past its primary 10 (see COMPUTE_ENTITY_AUTO_MERGE_CAP)', () => {
    const state = withIntro(allPoolsVisibleState(), { [outputField]: COMPUTE_ENTITY_CAP + 5 })
    const after = enable(state)
    expect(after.intro[outputField]).toBe(5) // NOT 0
    expect(after.intro[autoFlagField]).toBe(true)
  })

  it('the auto flag is permanent — carried over unchanged by a real Prestige', () => {
    const state = withMoney(withIntro(allPoolsVisibleState(), { [autoFlagField]: true }), PURGE_THRESHOLD)
    expect(purgeGame(state).intro[autoFlagField]).toBe(true)
  })

  it('an in-flight merge timer is permanent — carried over unchanged by a real Prestige rather than being cancelled', () => {
    const state = withMoney(withIntro(allPoolsVisibleState(), { [autoFlagField]: true, [timerField]: durationOf() - 5 }), PURGE_THRESHOLD)
    expect(purgeGame(state).intro[timerField]).toBe(durationOf() - 5)
  })

  it('is wired into tickGame — a real tick auto-starts a reserve merge once enabled and the input reaches the extended cap', () => {
    const state = withIntro(allPoolsVisibleState(), { [inputField]: COMPUTE_ENTITY_AUTO_MERGE_CAP, [autoFlagField]: true, byteCreated: true })
    const after = tickGame(1)(state)
    expect(after.intro[inputField]).toBe(COMPUTE_ENTITY_AUTO_MERGE_CAP - COMPUTE_MERGE_RATIO)
    expect(after.intro[timerField]).toBeGreaterThan(0)
  })

  it('is wired into tickGame — a real tick completes an in-flight merge once its duration fully elapses', () => {
    const state = withIntro(allPoolsVisibleState(), { [autoFlagField]: true, [timerField]: durationOf(), byteCreated: true })
    const after = tickGame(durationOf())(state)
    expect(after.intro[outputField]).toBe(1)
    expect(after.intro[timerField]).toBe(0)
  })
})

describe('isComputeEntityAutoMergeUnlocked / getComputeReserveHeld (tier 1 Cores → Node boundary)', () => {
  it('isComputeEntityAutoMergeUnlocked reflects the matching boundary\'s own auto flag, and false for an out-of-range tierIndex', () => {
    expect(isComputeEntityAutoMergeUnlocked(createInitialGameState(), 1)).toBe(false)
    expect(isComputeEntityAutoMergeUnlocked(withIntro(createInitialGameState(), { autoMergeCoresIntoNode: true }), 1)).toBe(true)
    expect(isComputeEntityAutoMergeUnlocked(createInitialGameState(), 0)).toBe(false)
    expect(isComputeEntityAutoMergeUnlocked(createInitialGameState(), 11)).toBe(false)
  })

  it('getComputeReserveHeld is 0 whenever this boundary\'s auto-merge isn\'t unlocked, regardless of how many are held', () => {
    const state = withIntro(createInitialGameState(), { computeCores: COMPUTE_ENTITY_CAP + 5 })
    expect(getComputeReserveHeld(state, 1)).toBe(0)
  })

  it('getComputeReserveHeld is 0 right at COMPUTE_ENTITY_CAP once unlocked — the reserve is still empty at the primary cap', () => {
    const state = withIntro(createInitialGameState(), { computeCores: COMPUTE_ENTITY_CAP, autoMergeCoresIntoNode: true })
    expect(getComputeReserveHeld(state, 1)).toBe(0)
  })

  it('getComputeReserveHeld grows 1-for-1 with the live count past COMPUTE_ENTITY_CAP, clamped at COMPUTE_MERGE_RESERVE_CAP', () => {
    const partial = withIntro(createInitialGameState(), { computeCores: COMPUTE_ENTITY_CAP + 3, autoMergeCoresIntoNode: true })
    expect(getComputeReserveHeld(partial, 1)).toBe(3)

    const full = withIntro(createInitialGameState(), { computeCores: COMPUTE_ENTITY_AUTO_MERGE_CAP, autoMergeCoresIntoNode: true })
    expect(getComputeReserveHeld(full, 1)).toBe(COMPUTE_MERGE_RESERVE_CAP)

    // Defensively clamped even if the live count somehow exceeded the extended cap.
    const overshoot = withIntro(createInitialGameState(), { computeCores: COMPUTE_ENTITY_AUTO_MERGE_CAP + 4, autoMergeCoresIntoNode: true })
    expect(getComputeReserveHeld(overshoot, 1)).toBe(COMPUTE_MERGE_RESERVE_CAP)
  })

  it('getComputeReserveHeld reads as fully committed (COMPUTE_MERGE_RESERVE_CAP) while a merge is in flight, regardless of the live count having already dropped back down for the next batch', () => {
    const state = withIntro(createInitialGameState(), {
      computeCores: COMPUTE_ENTITY_CAP + 2, // the next batch already re-accumulating
      autoMergeCoresIntoNode: true,
      computeCoresMergeRemainingSeconds: 5,
    })
    expect(getComputeReserveHeld(state, 1)).toBe(COMPUTE_MERGE_RESERVE_CAP)
  })
})

describe('compute merge duration = 8 normal-disk fills of the input tier\'s pool (#755)', () => {
  const poolVisible = overrides => withIntro(createInitialGameState(), {
    capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
    speedCapacity: basisBitsForRawRate(250), // raw stream rate ≈ 250 B/s (2,000 bits/sec), so merge durations stay long vs. a 1s tick
    byteCreated: true,
    ...overrides,
  })

  it('returns 0 for an out-of-range boundaryIndex', () => {
    const state = poolVisible()
    expect(getComputeMergeDurationSeconds(state, -1)).toBe(0)
    expect(getComputeMergeDurationSeconds(state, COMPUTE_MERGE_BOUNDARIES.length)).toBe(0)
    expect(getComputeMergeDurationSeconds(state, 1.5)).toBe(0)
  })

  it('Core→Node is 8 fills of pool 1\'s smallest disk (one read-cache flush fills one disk)', () => {
    const state = poolVisible()
    const bandwidth = getStoragePoolBandwidth(state, 1)
    expect(bandwidth).toBeGreaterThan(0)
    const flushSeconds = getDiskReadCacheFlushSeconds(state, getDiskLadderSizeBits(1))
    expect(getComputeMergeDurationSeconds(state, 0)).toBeCloseTo(COMPUTE_MERGE_RATIO * flushSeconds, 9)
    expect(flushSeconds).toBeCloseTo(
      getDiskLadderSizeBits(1) / DISK_CACHE_BLOCK_COUNT / (bandwidth * DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER),
      9,
    )
  })

  it('uses each pool\'s smallest disk, not the ×10/×100 sizes, and no boundary-to-boundary ×10 chain', () => {
    // Enough Capacity for pool 2 to be visible.
    const state = poolVisible({ capacity: 8 * 1024 ** 2 * 4 })
    expect(getStoragePoolBandwidth(state, 2)).toBeGreaterThan(0)
    const pool2SmallestDisk = getDiskLadderSizeBits(DATA_LAKE_SUB_SIZES.length + 1)
    expect(getComputeMergeDurationSeconds(state, 1)).toBeCloseTo(
      COMPUTE_MERGE_RATIO * getDiskReadCacheFlushSeconds(state, pool2SmallestDisk),
      9,
    )
  })

  it('is 0 (merge unavailable) while the input tier\'s pool has no Bandwidth', () => {
    const state = poolVisible()
    const lastBoundary = COMPUTE_MERGE_BOUNDARIES.length - 1
    expect(getStoragePoolBandwidth(state, lastBoundary + 1)).toBe(0)
    expect(getComputeMergeDurationSeconds(state, lastBoundary)).toBe(0)
  })

  it('an in-flight timer is clamped down to the live duration on tick (legacy/Bandwidth growth), never lengthened', () => {
    const duration = getComputeMergeDurationSeconds(poolVisible(), 0)
    const legacy = poolVisible({ autoMergeCoresIntoNode: true, computeCoresMergeRemainingSeconds: duration * 1000 })
    expect(tickAutoMergeCoresIntoNode(1)(legacy).intro.computeCoresMergeRemainingSeconds).toBeCloseTo(duration - 1, 9)
    const short = poolVisible({ autoMergeCoresIntoNode: true, computeCoresMergeRemainingSeconds: duration / 2 })
    expect(tickAutoMergeCoresIntoNode(1)(short).intro.computeCoresMergeRemainingSeconds).toBeCloseTo(duration / 2 - 1, 9)
    // Pool 2 not visible → duration 0 → the timer just counts down as snapshotted.
    const hidden = poolVisible({ autoMergeNodesIntoCluster: true, computeNodesMergeRemainingSeconds: 5e6 })
    expect(tickAutoMergeNodesIntoCluster(1)(hidden).intro.computeNodesMergeRemainingSeconds).toBe(5e6 - 1)
  })

  it('manual merge fills the output tier\'s reserve once its own auto-merge is unlocked (#740)', () => {
    const state = withIntro(createInitialGameState(), {
      autoMergeNodesIntoCluster: true,
      // Legacy state: Cells→Batteries Charger progress already full but its flag unset.
      chargerUnlockProgress: { autoMergeCoresIntoNode: COMPUTE_ENTITY_CAP },
      computeCores: COMPUTE_MERGE_RATIO,
      computeNodes: COMPUTE_ENTITY_CAP,
    })
    expect(mergeComputeCoresIntoNode(state).intro.computeNodes).toBe(COMPUTE_ENTITY_CAP + 1)
    const full = withIntro(state, { computeNodes: COMPUTE_ENTITY_AUTO_MERGE_CAP })
    expect(mergeComputeCoresIntoNode(full)).toBe(full)
  })

  it("an automatic merge can still fill the output tier's reserve", () => {
    const state = withIntro(createInitialGameState(), {
      autoMergeCoresIntoNode: true,
      autoMergeNodesIntoCluster: true,
      computeCoresMergeRemainingSeconds: 1,
      computeNodes: COMPUTE_ENTITY_CAP,
    })
    expect(tickAutoMergeCoresIntoNode(1)(state).intro.computeNodes).toBe(COMPUTE_ENTITY_CAP + 1)
  })

  it('completing a reserve merge never lowers an output that grew past its cap mid-merge (#740)', () => {
    const state = withIntro(createInitialGameState(), {
      computeCoresMergeRemainingSeconds: 1,
      computeNodes: COMPUTE_ENTITY_CAP + 5,
    })
    expect(tickAutoMergeCoresIntoNode(1)(state).intro.computeNodes).toBe(COMPUTE_ENTITY_CAP + 5)
  })

})

describe('login Auto Boost', () => {
  const ECO = COMPUTE_BOOST_PRESETS.sustain.durationSeconds
  // Cores→Node and Nodes→Cluster automated; tokens held on tiers 1 and 2.
  const automated = extra => withIntro(createInitialGameState(), {
    autoMergeCoresIntoNode: true,
    autoMergeNodesIntoCluster: true,
    computeCores: 5,
    computeNodes: 3,
    ...extra,
  })

  it('starts a 10-hour Eco boost from the highest automated tier when no Boost runs', () => {
    expect(ECO).toBe(10 * 3600)
    const after = applyLoginAutoBoost(automated())
    expect(after.intro.computeBoosts).toEqual({ sustain: { queue: [2], remainingSeconds: ECO } })
    expect(after.intro.computeNodes).toBe(2)
    expect(after.intro.computeCores).toBe(5)
  })

  it('uses the same selected default at login without overriding an explicit manual preset', () => {
    const selected = setDefaultComputeBoostType('burst')(automated())
    expect(applyLoginAutoBoost(selected).intro.computeBoosts.burst.queue).toEqual([2])
    expect(activateComputeBoost('standard', 1)(selected).intro.computeBoosts.standard.queue).toEqual([1])
  })

  it('falls back to the next automated tier down when the highest has no token', () => {
    const after = applyLoginAutoBoost(automated({ computeNodes: 0 }))
    expect(after.intro.computeBoosts.sustain.queue).toEqual([1])
    expect(after.intro.computeCores).toBe(4)
  })

  it('does nothing while any Boost is running, manual or not', () => {
    const running = automated({ computeBoosts: { burst: { queue: [1], remainingSeconds: 30 } } })
    expect(applyLoginAutoBoost(running)).toBe(running)
  })

  it('does nothing when paused, with no automated tier, or with no token on an automated tier', () => {
    const paused = setComputeAutoBoostEnabled(false)(automated())
    expect(paused.intro.computeAutoBoostEnabled).toBe(false)
    expect(setComputeAutoBoostEnabled(false)(paused)).toBe(paused)
    expect(applyLoginAutoBoost(paused)).toBe(paused)
    const manualOnly = withIntro(createInitialGameState(), { computeCores: 5 })
    expect(applyLoginAutoBoost(manualOnly)).toBe(manualOnly)
    const empty = automated({ computeCores: 0, computeNodes: 0 })
    expect(applyLoginAutoBoost(empty)).toBe(empty)
  })

  it('no longer spends a token when an automated merge starts', () => {
    const ready = withIntro(createInitialGameState(), {
      capacity: 8 * 1024 ** 2,
      computeCores: COMPUTE_ENTITY_AUTO_MERGE_CAP,
      autoMergeCoresIntoNode: true,
    })
    const after = tickGame(1)(ready)
    expect(after.intro.computeCoresMergeRemainingSeconds).toBeGreaterThan(0)
    expect(after.intro.computeBoosts ?? {}).toEqual({})
    expect(after.intro.computeCores).toBe(COMPUTE_ENTITY_AUTO_MERGE_CAP - COMPUTE_MERGE_RATIO)
  })

  it('keeps the explicit preference through Prestige', () => {
    const state = withMoney(withIntro(createInitialGameState(), { computeDefaultBoostType: 'burst' }), PURGE_THRESHOLD)
    expect(purgeGame(state).intro.computeDefaultBoostType).toBe('burst')
  })

  it('setDefaultComputeBoostType updates the preference; unknown keys are a no-op', () => {
    const state = createInitialGameState()
    expect(state.intro.computeDefaultBoostType).toBeNull()
    const after = setDefaultComputeBoostType('burst')(state)
    expect(after.intro.computeDefaultBoostType).toBe('burst')
    expect(setDefaultComputeBoostType('nope')(after)).toBe(after)
  })
})

describe.each([
  { merge: mergeComputeCoresIntoNode, inputField: 'computeCores', outputField: 'computeNodes', autoFlagField: 'autoMergeCoresIntoNode', label: 'mergeComputeCoresIntoNode' },
  { merge: mergeComputeNodesIntoCluster, inputField: 'computeNodes', outputField: 'computeClusters', autoFlagField: 'autoMergeNodesIntoCluster', label: 'mergeComputeNodesIntoCluster' },
  { merge: mergeComputeClustersIntoNetwork, inputField: 'computeClusters', outputField: 'computeNetworks', autoFlagField: 'autoMergeClustersIntoNetwork', label: 'mergeComputeClustersIntoNetwork' },
  { merge: mergeComputeNetworksIntoGrid, inputField: 'computeNetworks', outputField: 'computeGrids', autoFlagField: 'autoMergeNetworksIntoGrid', label: 'mergeComputeNetworksIntoGrid' },
  { merge: mergeComputeGridsIntoFabric, inputField: 'computeGrids', outputField: 'computeFabrics', autoFlagField: 'autoMergeGridsIntoFabric', label: 'mergeComputeGridsIntoFabric' },
  { merge: mergeComputeFabricsIntoCloud, inputField: 'computeFabrics', outputField: 'computeClouds', autoFlagField: 'autoMergeFabricsIntoCloud', label: 'mergeComputeFabricsIntoCloud' },
  { merge: mergeComputeCloudsIntoDatacenter, inputField: 'computeClouds', outputField: 'computeDatacenters', autoFlagField: 'autoMergeCloudsIntoDatacenter', label: 'mergeComputeCloudsIntoDatacenter' },
  { merge: mergeComputeDatacentersIntoSupercomputer, inputField: 'computeDatacenters', outputField: 'computeSupercomputers', autoFlagField: 'autoMergeDatacentersIntoSupercomputer', label: 'mergeComputeDatacentersIntoSupercomputer' },
  { merge: mergeComputeSupercomputersIntoMegacomputer, inputField: 'computeSupercomputers', outputField: 'computeMegacomputers', autoFlagField: 'autoMergeSupercomputersIntoMegacomputer', label: 'mergeComputeSupercomputersIntoMegacomputer' },
])('$label', ({ merge, inputField, outputField, autoFlagField }) => {
  it('is a same-reference no-op once the auto flag has ever been unlocked — merging fully transitions to the timed reserve system (issue #321)', () => {
    const state = withIntro(createInitialGameState(), { [inputField]: COMPUTE_MERGE_RATIO, [autoFlagField]: true })
    expect(merge(state)).toBe(state)
  })

  it('is a same-reference no-op below COMPUTE_MERGE_RATIO of the input entity', () => {
    const state = withIntro(createInitialGameState(), { [inputField]: COMPUTE_MERGE_RATIO - 1 })
    expect(merge(state)).toBe(state)
  })

  it('puts the first COMPUTE_ENTITY_CAP charges into the Charger instead of the output, banking the remainder', () => {
    const state = withIntro(createInitialGameState(), { [inputField]: COMPUTE_MERGE_RATIO * 2 + 3, [outputField]: COMPUTE_ENTITY_CAP })
    const after = merge(state)
    expect(after.intro[outputField]).toBe(COMPUTE_ENTITY_CAP) // no output made — and none needed room
    expect(after.intro[inputField]).toBe(3)
    expect(getChargerUnlockProgress(after, autoFlagField)).toBe(2)
    expect(after.intro[autoFlagField]).toBe(false)
  })

  it('unlocks the Charger automatically on the COMPUTE_ENTITY_CAP-th charge, with no sacrifice, and stops there', () => {
    const state = withIntro(createInitialGameState(), {
      [inputField]: COMPUTE_MERGE_RATIO * 3,
      [outputField]: 4,
      chargerUnlockProgress: { [autoFlagField]: COMPUTE_ENTITY_CAP - 1 },
    })
    const after = merge(state)
    expect(after.intro[autoFlagField]).toBe(true)
    expect(getChargerUnlockProgress(after, autoFlagField)).toBe(COMPUTE_ENTITY_CAP)
    expect(after.intro[outputField]).toBe(4) // nothing sacrificed, nothing made
    expect(after.intro[inputField]).toBe(COMPUTE_MERGE_RATIO * 2) // only the unlocking charge spent
  })

  it('keeps Charger progress through a real Prestige', () => {
    const state = withMoney(withIntro(createInitialGameState(), { chargerUnlockProgress: { [autoFlagField]: 6 } }), PURGE_THRESHOLD)
    expect(getChargerUnlockProgress(purgeGame(state), autoFlagField)).toBe(6)
  })

  // Legacy state only (progress full but flag unset): charges then make output, as before.
  const full = { chargerUnlockProgress: { [autoFlagField]: COMPUTE_ENTITY_CAP } }

  it('converts every complete group of COMPUTE_MERGE_RATIO into 1 of the output entity, banking the remainder', () => {
    const state = withIntro(createInitialGameState(), { ...full, [inputField]: COMPUTE_MERGE_RATIO * 2 + 3 })
    const after = merge(state)
    expect(after.intro[outputField]).toBe(2)
    expect(after.intro[inputField]).toBe(3)
  })

  it('accumulates onto any already-permanent output balance rather than overwriting it', () => {
    const state = withIntro(createInitialGameState(), { ...full, [inputField]: COMPUTE_MERGE_RATIO, [outputField]: 7 })
    const after = merge(state)
    expect(after.intro[outputField]).toBe(8)
  })

  it('is a same-reference no-op once the output is already at COMPUTE_ENTITY_CAP, even with enough input to merge', () => {
    const state = withIntro(createInitialGameState(), {
      ...full,
      [inputField]: COMPUTE_MERGE_RATIO * 3,
      [outputField]: COMPUTE_ENTITY_CAP,
    })
    expect(merge(state)).toBe(state)
  })

  it('caps the gain at the remaining room under COMPUTE_ENTITY_CAP, leaving surplus input unconverted rather than overflowing the output past the cap', () => {
    const state = withIntro(createInitialGameState(), {
      ...full,
      [inputField]: COMPUTE_MERGE_RATIO * 3, // enough for 3 more of the output
      [outputField]: COMPUTE_ENTITY_CAP - 1, // only room for 1 more
    })
    const after = merge(state)
    expect(after.intro[outputField]).toBe(COMPUTE_ENTITY_CAP)
    expect(after.intro[inputField]).toBe(COMPUTE_MERGE_RATIO * 2) // only 1 group spent
  })

  it('is never fired automatically by tickGame — only ever by an explicit player action', () => {
    const state = withIntro(createInitialGameState(), { [inputField]: COMPUTE_MERGE_RATIO * 2, byteCreated: true })
    const after = tickGame(1)(state)
    expect(after.intro[outputField]).toBe(0)
    expect(after.intro[inputField]).toBe(COMPUTE_MERGE_RATIO * 2)
  })

  it('is permanent — carried over unchanged by a real Prestige', () => {
    const state = withMoney(
      withIntro(createInitialGameState(), { [outputField]: 4 }),
      PURGE_THRESHOLD
    )
    const after = purgeGame(state)
    expect(after.intro[outputField]).toBe(4)
  })
})

describe('tickGame Compute Core/Node integration', () => {
  it('carries computeCores/computeCoresEverEarned/computeNodes through a real Prestige unchanged, same permanence as the Byte generator/Storage', () => {
    const state = withMoney(
      withIntro(createInitialGameState(), {
        computeCores: 5, computeCoresEverEarned: 13, computeNodes: 2, byteCreated: true, capacity: 800, bits: 300,
      }),
      PURGE_THRESHOLD
    )
    const after = purgeGame(state)
    expect(after.intro.computeCores).toBe(5)
    expect(after.intro.computeCoresEverEarned).toBe(13)
    expect(after.intro.computeNodes).toBe(2)
    // The Data Stream balance is kept as well.
    expect(after.intro.bits).toBe(300)
  })

  it('carries every merge-chain entity (Clusters through Megacomputers) through a real Prestige unchanged', () => {
    const state = withMoney(
      withIntro(createInitialGameState(), {
        computeClusters: 3, computeNetworks: 2, computeGrids: 1, computeFabrics: 4,
        computeClouds: 1, computeDatacenters: 1, computeSupercomputers: 1, computeMegacomputers: 1,
        computeMergePageUnlocked: true, byteCreated: true, capacity: 800,
      }),
      PURGE_THRESHOLD
    )
    const after = purgeGame(state)
    expect(after.intro.computeClusters).toBe(3)
    expect(after.intro.computeNetworks).toBe(2)
    expect(after.intro.computeGrids).toBe(1)
    expect(after.intro.computeFabrics).toBe(4)
    expect(after.intro.computeClouds).toBe(1)
    expect(after.intro.computeDatacenters).toBe(1)
    expect(after.intro.computeSupercomputers).toBe(1)
    expect(after.intro.computeMegacomputers).toBe(1)
    expect(after.intro.computeMergePageUnlocked).toBe(true)
  })
})

describe('getComputeBoostTierMultiplier / getComputeBoostTierDurationSeconds', () => {
  it('tier 1 (Core) returns each preset\'s own base multiplier/duration unscaled', () => {
    expect(getComputeBoostTierMultiplier('burst', 1)).toBe(COMPUTE_BOOST_PRESETS.burst.multiplier)
    expect(getComputeBoostTierDurationSeconds('burst', 1)).toBe(COMPUTE_BOOST_PRESETS.burst.durationSeconds)
  })

  it('returns the same multiplier and duration whichever compute-ladder tier funds the boost', () => {
    for (const boostType of Object.keys(COMPUTE_BOOST_PRESETS)) {
      for (let tierIndex = 1; tierIndex <= 10; tierIndex += 1) {
        expect(getComputeBoostTierMultiplier(boostType, tierIndex)).toBe(COMPUTE_BOOST_PRESETS[boostType].multiplier)
        expect(getComputeBoostTierDurationSeconds(boostType, tierIndex)).toBe(COMPUTE_BOOST_PRESETS[boostType].durationSeconds)
      }
    }
  })

  it('returns 0 for an invalid boostType or an out-of-range tierIndex', () => {
    expect(getComputeBoostTierMultiplier('does_not_exist', 1)).toBe(0)
    expect(getComputeBoostTierMultiplier('burst', 0)).toBe(0)
    expect(getComputeBoostTierMultiplier('burst', 11)).toBe(0)
    expect(getComputeBoostTierDurationSeconds('burst', 0)).toBe(0)
  })
})

describe('getComputeBoostPoolMultiplier', () => {
  it('gives covered pools +200% / +50% / +10% (not the production multiplier) and others ×1', () => {
    expect(getComputeBoostPoolMultiplier({ computeBoostType: 'burst', computeBoostTierIndex: 2 }, 1)).toBe(3)
    expect(getComputeBoostPoolMultiplier({ computeBoostType: 'burst', computeBoostTierIndex: 2 }, 2)).toBe(3)
    expect(getComputeBoostPoolMultiplier({ computeBoostType: 'burst', computeBoostTierIndex: 2 }, 3)).toBe(1)
    expect(getComputeBoostPoolMultiplier({ computeBoostType: 'standard', computeBoostTierIndex: 1 }, 1)).toBeCloseTo(1.5)
    expect(getComputeBoostPoolMultiplier({ computeBoostType: 'sustain', computeBoostTierIndex: 1 }, 1)).toBeCloseTo(1.1)
    expect(getComputeBoostPoolMultiplier({ computeBoostType: null }, 1)).toBe(1)
  })

  it('scales a covered pool\'s real buffer-fill multiplier but not an uncovered one\'s', () => {
    const base = createInitialGameState()
    const boosted = { ...base, intro: { ...base.intro, computeBoostType: 'burst', computeBoostTierIndex: 1, computeBoostStacks: 1, computeBoostRemainingSeconds: 60 } }
    expect(getPoolEffectMultiplier(boosted, 1)).toBeCloseTo(getPoolEffectMultiplier(base, 1) * 3)
    expect(getPoolEffectMultiplier(boosted, 2)).toBeCloseTo(getPoolEffectMultiplier(base, 2))
  })
})

describe('getComputeBoostCoveredTierCount', () => {
  it('is 0 with no boost active', () => {
    expect(getComputeBoostCoveredTierCount(createInitialGameState().intro)).toBe(0)
    expect(getComputeBoostCoveredTierCount({ computeBoostType: null })).toBe(0)
  })

  it('is the broadest running lane\'s head tier, 0 while idle; a pre-lane save reads as one lane (tier defaults to 1)', () => {
    expect(getComputeBoostCoveredTierCount({})).toBe(0)
    expect(getComputeBoostCoveredTierCount({ computeBoosts: { burst: { queue: [4], remainingSeconds: 5 } } })).toBe(4)
    expect(getComputeBoostCoveredTierCount({ computeBoosts: { burst: { queue: [4], remainingSeconds: 5 }, sustain: { queue: [7, 1], remainingSeconds: 5 } } })).toBe(7)
    expect(getComputeBoostCoveredTierCount({ computeBoostType: 'burst', computeBoostTierIndex: 10, computeBoostStacks: 1, computeBoostRemainingSeconds: 5 })).toBe(10)
    expect(getComputeBoostCoveredTierCount({ computeBoostType: 'burst', computeBoostStacks: 1, computeBoostRemainingSeconds: 5 })).toBe(1)
  })
})

describe('getComputeBoostMultiplier', () => {
  it('is 1 (no bonus) when no boost is active', () => {
    expect(getComputeBoostMultiplier(createInitialGameState().intro)).toBe(1)
    expect(getComputeBoostMultiplier({ computeBoostType: null })).toBe(1)
  })

  it('returns the active preset\'s own tier-scaled multiplier', () => {
    expect(getComputeBoostMultiplier({ computeBoostType: 'burst', computeBoostTierIndex: 1 })).toBe(COMPUTE_BOOST_PRESETS.burst.multiplier)
    expect(getComputeBoostMultiplier({ computeBoostType: 'standard', computeBoostTierIndex: 1 })).toBe(COMPUTE_BOOST_PRESETS.standard.multiplier)
    expect(getComputeBoostMultiplier({ computeBoostType: 'sustain', computeBoostTierIndex: 1 })).toBe(COMPUTE_BOOST_PRESETS.sustain.multiplier)
    expect(getComputeBoostMultiplier({ computeBoostType: 'burst', computeBoostTierIndex: 3 })).toBe(getComputeBoostTierMultiplier('burst', 3))
  })
})

describe('tickGame Compute Boost integration', () => {
  it('multiplies Memory\'s own passive production while a boost is active', () => {
    const state = withIntro(createInitialGameState(), {
      // bits seeded at exactly 50% of capacity to neutralize the fill-based Speed multiplier (see
      // FILL_MULTIPLIER_* in layers.js) — this test is about the Compute Boost multiplier, not
      // that one. tickIntroProduction itself reads the boost, so no tickGame wrapper needed.
      byteCreated: true, bits: 500_000, capacity: 1_000_000, speedCapacity: 8,
      computeBoostType: 'burst', computeBoostTierIndex: 1, computeBoostStacks: 1, computeBoostRemainingSeconds: 10,
    })
    const after = tickIntroProduction(1)(state)
    const unmultiplied = getIntroProductionRate(state.intro) * COMPUTE_BOOST_PRESETS.burst.multiplier
    expect(after.intro.bits - state.intro.bits).toBeCloseTo(
      getFillCurveDelta(500_000, 1_000_000, unmultiplied, 1),
    )
  })

  it('multiplies tier01\'s own production while a boost is active, leaving every other tier unaffected', () => {
    const secondTier = TIER_DEFINITIONS[1]
    const state = withOwned(
      withOwned(
        withIntro(createInitialGameState(), { computeBoostType: 'standard', computeBoostTierIndex: 1, computeBoostStacks: 1, computeBoostRemainingSeconds: 60 }),
        tensTier.id, 1
      ),
      secondTier.id, 1
    )
    // tier01's own baseTickSpeedSeconds is 1s, so a 1-second tick completes exactly one full period.
    const after = tickGame(1)(state)
    // tier01 produces 1 unit/period at the starting values; standard multiplies it ×8, and each
    // Byte is mirrored into Bits at BITS_PER_BYTE on top of the 1-money starting balance.
    expect(after.resources[MONEY_ID]).toBe(1 + COMPUTE_BOOST_PRESETS.standard.multiplier * BITS_PER_BYTE)
    // The second tier (produces tier01 itself) is NOT boosted — its own production this tick (if
    // any) is unmultiplied, so tier01's owned count only ever reflects tier02's own unboosted rate,
    // confirming the boost credit above landed solely via tier01's resource production, not owned.
    expect(after.owned[tensTier.id]).toBe(1)
  })

  it('a boost funded from tier N boosts the first N Factory tiers only — a Node boost also boosts tier02, a Core boost does not', () => {
    const secondTier = TIER_DEFINITIONS[1]
    const gainFor = boostOverrides => {
      const state = withOwned(
        withIntro(createInitialGameState(), boostOverrides),
        secondTier.id, 1
      )
      return tickGame(1000)(state).owned[tensTier.id] - (state.owned[tensTier.id] ?? 0)
    }
    const unboosted = gainFor({})
    const boost = tierIndex => ({ computeBoostType: 'burst', computeBoostTierIndex: tierIndex, computeBoostStacks: 1, computeBoostRemainingSeconds: 10_000 })
    expect(unboosted).toBeGreaterThan(0)
    expect(gainFor(boost(1))).toBe(unboosted)
    expect(gainFor(boost(2))).toBeGreaterThan(unboosted)
  })

  it('a tier-2 boost leaves tier03 unboosted, while a tier-3 boost covers it', () => {
    const thirdTier = TIER_DEFINITIONS[2]
    const secondTier = TIER_DEFINITIONS[1]
    const gainFor = boostOverrides => {
      const state = withOwned(withIntro(createInitialGameState(), boostOverrides), thirdTier.id, 1)
      return tickGame(1000)(state).owned[secondTier.id] - (state.owned[secondTier.id] ?? 0)
    }
    const boost = tierIndex => ({ computeBoostType: 'burst', computeBoostTierIndex: tierIndex, computeBoostStacks: 1, computeBoostRemainingSeconds: 10_000 })
    const unboosted = gainFor({})
    expect(unboosted).toBeGreaterThan(0)
    expect(gainFor(boost(2))).toBe(unboosted)
    expect(gainFor(boost(3))).toBeGreaterThan(unboosted)
  })

  it('counts the boost down as part of a regular tick, alongside everything else', () => {
    const state = withIntro(createInitialGameState(), { computeBoosts: { sustain: { queue: [1], remainingSeconds: 5 } } })
    const after = tickGame(1)(state)
    expect(after.intro.computeBoosts.sustain.remainingSeconds).toBe(4)
  })

  it('carries the paid boost and its funding inventory through a real Purge', () => {
    const state = withMoney(
      withIntro(createInitialGameState(), {
        computeCores: 5, computeNodes: 2,
        computeBoosts: { burst: { queue: [1, 1, 1], remainingSeconds: 7 } },
      }),
      PURGE_THRESHOLD
    )
    const after = purgeGame(state)
    expect(after.intro.computeCores).toBe(5) // permanent, carried over
    expect(after.intro.computeNodes).toBe(2) // permanent, carried over
    expect(after.intro.computeBoosts).toEqual(state.intro.computeBoosts) // paid queue keeps the same remaining time
  })

  it('preserves every running and queued Power lane across manual and Auto-Purge', () => {
    const fresh = createInitialGameState()
    const computeBoosts = {
      burst: { queue: [1, 3], remainingSeconds: 8 },
      standard: { queue: [2, 1], remainingSeconds: 17 },
      sustain: { queue: [5, 1, 2], remainingSeconds: 71 },
    }
    const state = withMoney(withIntro(fresh, { computeBoosts }), PURGE_THRESHOLD)
    expect(purgeGame(state).intro.computeBoosts).toEqual(computeBoosts)
    const automatic = tickGame(1)({ ...state, autoPurge: 1, autoPurgeAttemptBudget: 100 })
    expect(automatic.purge.count).toBe(1)
    expect(automatic.intro.computeBoosts).toEqual(Object.fromEntries(Object.entries(computeBoosts)
      .map(([type, lane]) => [type, { ...lane, remainingSeconds: lane.remainingSeconds - 1 }])))
  })

  it('carries the boost through Scale Up/Overclock untouched — an intra-cycle soft reset, not a new cycle', () => {
    const eligibleState = withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, getScaleUpRequirement(createInitialGameState()))
    const state = withIntro(
      eligibleState,
      { computeBoostType: 'sustain', computeBoostTierIndex: 2, computeBoostStacks: 4, computeBoostRemainingSeconds: 200 }
    )
    const after = scaleUpGame(state)
    expect(after.intro.computeBoostType).toBe('sustain')
    expect(after.intro.computeBoostTierIndex).toBe(2)
    expect(after.intro.computeBoostStacks).toBe(4)
    expect(after.intro.computeBoostRemainingSeconds).toBe(200)
  })
})

describe('tickGame Disk pull integration', () => {
  it('pulls a matching disk as part of a regular tick', () => {
    const state = withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1 } })

    const after = tickGame(1)(state)
    expect(after.owned[tensTier.id]).toBeGreaterThanOrEqual(1)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBeUndefined()
  })

  it('refills that size\'s disk from read cache ASAP after a pull when tier no longer blocks ladder use', () => {
    const state = withIntro(createInitialGameState(), {
      bits: FIRST_DISK_SIZE * 2,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 },
      disks: { [FIRST_DISK_SIZE]: 1 },
      diskCache: { [FIRST_DISK_SIZE]: FIRST_DISK_SIZE },
    })
    const afterPull = tickDiskPull(state)
    expect(afterPull).not.toBe(state)
    // Completes tier01's whole level 1 (DEFAULT_PURCHASE_BLOCK_SIZE, 8), not just 1 unit.
    expect(afterPull.owned[tensTier.id]).toBe(8)
    expect(afterPull.intro.disks[FIRST_DISK_SIZE]).toBeUndefined()

    const afterFill = tickDiskAutoFill(1e12)(withPurchaseLevel(afterPull, tensTier.id, 2))
    expect(afterFill.intro.disks[FIRST_DISK_SIZE]).toBe(1)
    expect(afterFill.intro.diskCache?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(afterFill.intro.bits).toBe(FIRST_DISK_SIZE * 2)
  })

  // Regression: a disk pull used to only run after tickGame's normal (non-frozen) path, so it was
  // silently unreachable once isProductionFrozen — Storage pays from its own separate currency
  // pool and must bypass the freeze entirely (see the isDiskPullEligible/tickDiskPull tests above).
  it('pulls a matching disk even while production is frozen, with no Auto-Prestige bought', () => {
    const state = withMoney(
      withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1 } }),
      PURGE_THRESHOLD
    )
    expect(isProductionFrozen(state)).toBe(true)

    const after = tickGame(1)(state)
    // Completes tier01's whole level 1 (DEFAULT_PURCHASE_BLOCK_SIZE, 8), not just 1 unit.
    expect(after.owned[tensTier.id]).toBe(8)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBeUndefined()
  })

  it('pulls a matching disk even while frozen with Auto-Prestige accumulating (attempt budget not yet full)', () => {
    const state = withMoney(
      withPrestigePoints(
        withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1 } }),
        0
      ),
      PURGE_THRESHOLD
    )
    const frozenState = { ...state, autoPurge: 1 }
    expect(isProductionFrozen(frozenState)).toBe(true)

    const after = tickGame(0.001)(frozenState) // tiny elapsed time — attempt budget stays well below 1
    // Completes tier01's whole level 1 (DEFAULT_PURCHASE_BLOCK_SIZE, 8), not just 1 unit.
    expect(after.owned[tensTier.id]).toBe(8)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBeUndefined()
    expect(after.resources[MONEY_ID]).toBe(PURGE_THRESHOLD) // still frozen — no Prestige fired yet
  })

  it('pulls against the fresh post-Prestige tier01 level when Auto-Prestige fires the same tick', () => {
    const state = withMoney(
      withIntro(createInitialGameState(), { disks: { [FIRST_DISK_SIZE]: 1 } }),
      PURGE_THRESHOLD
    )
    const frozenState = { ...state, autoPurge: 1, autoPurgeAttemptBudget: 1 } // budget already full
    expect(isProductionFrozen(frozenState)).toBe(true)

    const after = tickGame(1)(frozenState)
    expect(after.resources[MONEY_ID]).toBeLessThan(PURGE_THRESHOLD) // Prestige fired, resources reset
    // tier01 resets to level 1 (cost 1000) on Prestige — the level-1-sized disk is still
    // pull-eligible, completing that whole level (DEFAULT_PURCHASE_BLOCK_SIZE, 8), not just 1 unit.
    expect(after.owned[tensTier.id]).toBe(8)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBeUndefined()
  })
})

describe('purgeGame keeps Storage permanent', () => {
  it('carries disks/disksBuiltTotal/diskCache/diskBuild through a real Prestige unchanged, like the Byte generator itself', () => {
    const state = withMoney(
      withIntro(createInitialGameState(), {
        disks: { [FIRST_DISK_SIZE]: 3 },
        disksBuiltTotal: { [FIRST_DISK_SIZE]: 5 },
        diskCache: { [FIRST_DISK_SIZE]: 250 },
        diskBuild: { size: FIRST_DISK_SIZE * 10, remainingSeconds: 4, totalSeconds: 10 },
      }),
      PURGE_THRESHOLD
    )

    const after = purgeGame(state)
    expect(after.intro.disks[FIRST_DISK_SIZE]).toBe(3)
    expect(after.intro.disksBuiltTotal[FIRST_DISK_SIZE]).toBe(5)
    expect(after.intro.diskCache[FIRST_DISK_SIZE]).toBe(250)
    expect(after.intro.diskBuild).toEqual({ size: FIRST_DISK_SIZE * 10, remainingSeconds: 4, totalSeconds: 10 })
  })

  it('carries an in-flight write-cache merge and read-cache flush through a real Prestige unchanged (Devin Review finding — these used to reset unconditionally, silently destroying any segments already collected)', () => {
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const merge = {
      sourceSize: FIRST_DISK_SIZE,
      segmentsCollected: 4,
      segmentRemainingSeconds: 1,
      segmentTotalSeconds: 1,
      flushRemainingSeconds: 10,
      flushTotalSeconds: 10,
    }
    const readFlush = { remainingSeconds: 2, totalSeconds: 5 }
    const state = withMoney(
      withIntro(createInitialGameState(), {
        diskWriteCache: { [level2Size]: merge },
        diskReadCacheFlush: { [FIRST_DISK_SIZE]: readFlush },
      }),
      PURGE_THRESHOLD
    )

    const after = purgeGame(state)
    expect(after.intro.diskWriteCache[level2Size]).toEqual(merge)
    expect(after.intro.diskReadCacheFlush[FIRST_DISK_SIZE]).toEqual(readFlush)
  })

  it('a write-cache merge paused by an active tier claim on its source survives a real Prestige with its progress intact, and resumes once the reset purchase level clears the claim', () => {
    // level2Size (required tier01 level 2) as the source, level3Size (required level 3) as the
    // target — tier01 sitting exactly at level 2 makes the source actively redeemable, pausing the
    // merge mid-collection (the one remaining pause reason; stranded status no longer pauses
    // anything — see docs/DESIGN_HISTORY.md).
    const level2Size = getTierCost(tensTier, 2) * BITS_PER_BYTE
    const level3Size = getTierCost(tensTier, 3) * BITS_PER_BYTE
    const merge = {
      sourceSize: level2Size,
      segmentsCollected: 3,
      transferSize: level2Size,
      expedite: true,
      segmentRemainingSeconds: 1,
      segmentTotalSeconds: 1,
      flushRemainingSeconds: 10,
      flushTotalSeconds: 10,
    }
    const state = withMoney(
      withPurchaseLevel(
        withIntro(createInitialGameState(), { diskWriteCache: { [level3Size]: merge } }),
        tensTier.id,
        2
      ),
      PURGE_THRESHOLD
    )
    expect(isDiskWriteCacheCollectPaused(state, level3Size)).toBe(true)

    const after = purgeGame(state)
    // Purchase levels reset to 1 on a real Prestige — level2Size (required level 2) is now "too
    // early" rather than exactly redeemable, clearing the contention, and the already-collected 3
    // segments are still exactly where they were, free to keep collecting again instead of being
    // lost.
    expect(after.purchaseLevels[tensTier.id]).toBe(1)
    expect(after.intro.diskWriteCache[level3Size]).toEqual(merge)
    expect(isDiskWriteCacheCollectPaused(after, level3Size)).toBe(false)
  })
})

// ─── formatAmount ────────────────────────────────────────────────────────────

describe('formatAmount', () => {
  it('formats zero', () => {
    expect(formatAmount(0)).toBe('0')
  })

  it('formats small decimals', () => {
    // Intl.NumberFormat with maximumFractionDigits:2 trims trailing zeros
    expect(formatAmount(1.5)).toBe('1.5')
    expect(formatAmount(1.55)).toBe('1.55')
  })

  it('formats large integers without decimals', () => {
    expect(formatAmount(1000)).toBe('1,000')
  })

  it('switches to exponential notation at the threshold, like formatCurrency', () => {
    expect(formatAmount(9999)).toBe('9,999')
    expect(formatAmount(10000)).toBe('1e4')
  })

  it('treats negative values as 0', () => {
    expect(formatAmount(-5)).toBe('0')
  })

  it('treats non-finite values as 0', () => {
    expect(formatAmount(Infinity)).toBe('0')
    expect(formatAmount(NaN)).toBe('0')
  })
})

// ─── formatCurrency ──────────────────────────────────────────────────────────

describe('formatCurrency', () => {
  it('snaps a near-8e92 bit amount to a clean 1e92 B instead of truncating to 9.999e91 B', () => {
    expect(formatCurrency(8e92 * (1 - 5e-11))).toBe('1e92 B')
    expect(formatCurrency(8e92)).toBe('1e92 B')
  })

  it('formats zero', () => {
    expect(formatCurrency(0)).toBe('0 b')
  })

  it('formats a comma-grouped mid-size amount with a b suffix, just below the exponential threshold', () => {
    expect(formatCurrency(9999)).toBe('9,999 b')
  })

  it('switches to exponential notation at the threshold, like formatAmount', () => {
    expect(formatCurrency(10000)).toBe('1e4 b')
    // Truncates, never rounds up: a balance must never read as covering a cost it can't.
    expect(formatCurrency(19999)).toBe('1.999e4 b')
    expect(formatAmount(99999)).toBe('9.999e4')
  })

  it('reads computed powers of ten as clean 1eN, never 9.999eN or a 0.0xx mantissa', () => {
    const bad = []
    for (const tier of TIER_DEFINITIONS) {
      for (let level = 1; level <= 60; level += 1) {
        const cost = getTierCost(tier, level)
        if (!Number.isFinite(cost)) continue
        const text = formatCurrency(cost)
        if (/^0\.|9\.999e/.test(text)) bad.push(`${tier.id} L${level}: ${text}`)
      }
    }
    expect(bad).toEqual([])
    expect(formatAmount(9.999999999999999e82)).toBe('1e83')
    expect(formatAmount(6.5e13)).toBe('6.5e13')
    expect(formatAmount(1.2345e300)).toBe('1.234e300')
  })

  it('switches to exponential notation at huge magnitudes', () => {
    expect(formatCurrency(1e21)).toBe('1e21 b')
  })

  it('treats negative values as 0', () => {
    expect(formatCurrency(-5)).toBe('0 b')
  })

  it('floors fractional amounts instead of rounding, so it never overstates the balance', () => {
    expect(formatCurrency(1.6)).toBe('1 b')
    expect(formatCurrency(1.999)).toBe('1 b')
    expect(formatCurrency(2)).toBe('2 b')
  })

  it('renders an exponential-range amount with a mantissa of exactly 8 (BITS_PER_BYTE) converted to Bytes instead of bits', () => {
    // 8e6 bits is exactly 1e6 Bytes — no precision lost dividing by 8 — so it reads as "1e6 B"
    // rather than the arbitrary-looking "8e6 b". PURGE_THRESHOLD (8e100) is a real live example
    // of this exact pattern — see docs/DESIGN_HISTORY.md.
    expect(formatCurrency(8e6)).toBe('1e6 B')
    expect(formatCurrency(8e21)).toBe('1e21 B')
    expect(formatCurrency(8e100)).toBe('1e100 B')
  })

  it('leaves any other exponential-range mantissa in bits — only an exact 8 converts', () => {
    expect(formatCurrency(2e6)).toBe('2e6 b')
    expect(formatCurrency(4e6)).toBe('4e6 b')
    expect(formatCurrency(1.6e6)).toBe('1.6e6 b')
  })
})

// ─── formatBytes ───────────────────────────────────────────────────────────

describe('formatBytes', () => {
  it('formats a comma-grouped amount with a B suffix, just below the exponential threshold', () => {
    expect(formatBytes(500)).toBe('500 B')
    expect(formatBytes(9999)).toBe('9,999 B')
  })

  it('switches to exponential notation at the threshold, like formatCurrency', () => {
    expect(formatBytes(10000)).toBe('1e4 B')
  })

  it('treats negative values as 0', () => {
    expect(formatBytes(-5)).toBe('0 B')
  })

  it('floors fractional amounts instead of rounding', () => {
    expect(formatBytes(1.9)).toBe('1 B')
  })
})

// ─── formatMoneyBalance ──────────────────────────────────────────────────────
// MainPage's own MoneyHero balance readout only — every other formatCurrency call (costs,
// production rates, the Prestige overlay) is unaffected by this and stays in raw Bits.

describe('formatMoneyBalance', () => {
  it('is identical to formatCurrency below the 8000-bit (1000-Byte) threshold', () => {
    expect(formatMoneyBalance(0)).toBe(formatCurrency(0))
    expect(formatMoneyBalance(500)).toBe(formatCurrency(500))
    expect(formatMoneyBalance(7999)).toBe(formatCurrency(7999))
  })

  it('switches to whole Bytes (floored, ÷ BITS_PER_BYTE) with a B suffix at/above the threshold', () => {
    expect(formatMoneyBalance(8000)).toBe('1,000 B')
    expect(formatMoneyBalance(8000)).not.toContain(' b')
  })

  it('floors rather than rounds when converting to Bytes, so it never overstates the balance', () => {
    expect(formatMoneyBalance(8007)).toBe('1,000 B') // 1000.875 Bytes floors to 1000
    expect(formatMoneyBalance(8008)).toBe('1,001 B')
  })

  it('reuses formatCurrency\'s own exponential-notation threshold once converted to Bytes', () => {
    expect(formatMoneyBalance(9_999 * BITS_PER_BYTE)).toBe('9,999 B') // 9,999 Bytes — still plain
    expect(formatMoneyBalance(10_000 * BITS_PER_BYTE)).toBe('1e4 B') // 10,000 Bytes — switches to scientific
  })

  it('renders huge balances in scientific notation, matching formatCurrency\'s own behavior', () => {
    expect(formatMoneyBalance(8e21)).toBe('1e21 B')
  })

  it('treats negative values as 0', () => {
    expect(formatMoneyBalance(-5)).toBe('0 b')
  })
})

// ─── getCostEpochExponent ────────────────────────────────────────────────────

describe('getCostEpochExponent', () => {
  it('follows the 1, 2, 3, 5, 8, 12, 17, 23 linear-increment progression across epochs 0-7, matching the prior Fibonacci sequence through epoch 4 and diverging (growing more slowly) from epoch 5 on', () => {
    expect(getCostEpochExponent(0)).toBe(1)
    expect(getCostEpochExponent(1)).toBe(2)
    expect(getCostEpochExponent(2)).toBe(3)
    expect(getCostEpochExponent(3)).toBe(5)
    expect(getCostEpochExponent(4)).toBe(8)
    expect(getCostEpochExponent(5)).toBe(12)
    expect(getCostEpochExponent(6)).toBe(17)
    expect(getCostEpochExponent(7)).toBe(23)
  })

  it('clamps a negative epoch to 0', () => {
    expect(getCostEpochExponent(-1)).toBe(1)
  })
})

// ─── getTierCost ─────────────────────────────────────────────────────────────
// getTierCost now takes a tier's current LEVEL directly (not a lifetime purchased count) — level
// is tracked directly in state (purchaseLevels), not derived via division. See getPurchaseBlockSize
// tests below for the block-size-growth mechanic, and getTierBulkQuantity for within-level capping.
//
// getTierCost returns the PER-UNIT price — fixed for a given tier+level, independent of blockSize
// entirely (no division happens anywhere in this formula). A level's TOTAL cost (every purchase
// within it, summed) is this per-unit price times the CURRENT blockSize (see getTierQuantityCost
// below) — the total that scales with block size, not the per-unit price itself.

describe('getTierCost (no tier id: shared Flops/fallback series)', () => {
  const tier = { baseCost: 10 }

  it('costs baseCost at level 1', () => {
    expect(getTierCost(tier, 1)).toBe(10)
  })

  it('costs baseCost * 10^1 at level 2', () => {
    expect(getTierCost(tier, 2)).toBe(100)
  })

  it('costs baseCost * 10^2 at level 3', () => {
    expect(getTierCost(tier, 3)).toBe(1000)
  })

  it('costs baseCost * 10^4 at level 4', () => {
    expect(getTierCost(tier, 4)).toBe(1e5)
  })

  it('costs baseCost * 10^7 at level 5', () => {
    expect(getTierCost(tier, 5)).toBe(1e8)
  })

  it('scales a larger baseCost by the same epoch-exponent multiplier, not a compounded power', () => {
    const thousands = { baseCost: 1e3 }
    expect(getTierCost(thousands, 1)).toBe(1e3)
    expect(getTierCost(thousands, 2)).toBe(1e4)
    expect(getTierCost(thousands, 3)).toBe(1e5)
    expect(getTierCost(thousands, 4)).toBe(1e7)
    expect(getTierCost(thousands, 5)).toBe(1e10)
  })

  it('treats level 0 and negative levels as level 1', () => {
    expect(getTierCost(tier, 0)).toBe(10)
    expect(getTierCost(tier, -1)).toBe(10)
  })

  it('is independent of blockSize — the per-unit price is fixed regardless of how big the current block is', () => {
    // getTierQuantityCost multiplies this fixed per-unit price by however many units are bought —
    // completing an entire level costs per-unit price × blockSize, which grows if blockSize grows,
    // even though the per-unit price itself never changes.
    expect(getTierQuantityCost(tier, 1, 8, 0, 8)).toBe(80) // full level at blockSize 8: 10/unit × 8
    expect(getTierQuantityCost(tier, 1, 13, 0, 13)).toBe(130) // full level at blockSize 13: 10/unit × 13
  })
})

describe('getTierCostExponent (per-tier constant increments)', () => {
  it('opens with +1, +1 for every Factory tier (epochs 0, 1, 2 → exponent 1, 2, 3)', () => {
    for (const tier of TIER_DEFINITIONS) {
      expect([0, 1, 2].map(e => getTierCostExponent(tier, e))).toEqual([1, 2, 3])
    }
  })

  it('then grows by a constant tierNumber per level: tier01 +1, tier02 +2, … tier10 +10', () => {
    TIER_DEFINITIONS.forEach((tier, index) => {
      const k = index + 1
      expect([3, 4, 5, 10].map(e => getTierCostExponent(tier, e))).toEqual([3 + k, 3 + 2 * k, 3 + 3 * k, 3 + 8 * k])
    })
  })

  it('prices real tiers through getTierCost (tier01 level 5 = 1e3 × 10^4, tier10 level 5 = 1e30 × 10^(3 + 10×2 − 1))', () => {
    expect(getTierCost(TIER_DEFINITIONS[0], 5)).toBe(1e3 * 10 ** 4)
    expect(getTierCost(TIER_DEFINITIONS[9], 5)).toBe(1e30 * 10 ** 22)
  })

  it('leaves objects that are not Factory tiers (no tier id, e.g. Flops tiers) on the shared linear-increment series', () => {
    for (const e of [0, 1, 2, 3, 4, 7]) {
      expect(getTierCostExponent({ baseCost: 10 }, e)).toBe(getCostEpochExponent(e))
    }
  })
})

describe('getTierCost for Factory tiers (property-based)', () => {
  it('never decreases with level, matches the shared series for levels 1-3, and grows faster for higher tiers beyond level 3', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: TIER_DEFINITIONS.length - 1 }),
        fc.integer({ min: 1, max: 30 }),
        fc.integer({ min: 1, max: 30 }),
        (tierIndex, levelA, levelB) => {
          const tier = TIER_DEFINITIONS[tierIndex]
          const [lower, higher] = levelA <= levelB ? [levelA, levelB] : [levelB, levelA]
          expect(getTierCost(tier, lower)).toBeLessThanOrEqual(getTierCost(tier, higher))
          if (lower <= 3) {
            expect(getTierCost(tier, lower)).toBe(getTierCost({ baseCost: tier.baseCost }, lower))
          }
          if (tierIndex < TIER_DEFINITIONS.length - 1 && higher > 3) {
            const nextTier = TIER_DEFINITIONS[tierIndex + 1]
            // same level: a higher tier's cost exponent is at least as large (its baseCost is larger too)
            expect(getTierCost(nextTier, higher) / nextTier.baseCost).toBeGreaterThanOrEqual(getTierCost(tier, higher) / tier.baseCost)
          }
        }
      ),
      { numRuns: 200 }
    )
  })
})

describe('getTierCost (property-based)', () => {
  it('never decreases as level increases, for any positive baseCost', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 1_000_000 }),
        fc.integer({ min: 1, max: 40 }),
        fc.integer({ min: 1, max: 40 }),
        (baseCost, levelA, levelB) => {
          const tier = { baseCost }
          const [lowerLevel, higherLevel] = levelA <= levelB ? [levelA, levelB] : [levelB, levelA]
          expect(getTierCost(tier, lowerLevel)).toBeLessThanOrEqual(getTierCost(tier, higherLevel))
        }
      ),
      { numRuns: 200 }
    )
  })
})

// ─── getTierBulkQuantity / getTierQuantityCost ────────────────────────────────
// Both now take blockSize/levelProgress explicitly (read directly from state by callers) instead
// of a tier + lifetime purchased count.

describe('getTierBulkQuantity', () => {
  it('returns the requested quantity when it fits entirely in the current block', () => {
    expect(getTierBulkQuantity(8, 0, 8)).toBe(8)
    expect(getTierBulkQuantity(8, 0, 1)).toBe(1)
  })

  it('caps at the units remaining in the current block', () => {
    expect(getTierBulkQuantity(8, 5, 8)).toBe(3)
    expect(getTierBulkQuantity(8, 7, 8)).toBe(1)
  })

  it('returns 0 when nothing was requested', () => {
    expect(getTierBulkQuantity(8, 0, 0)).toBe(0)
  })

  it('supports a block size other than the default (configurable block size)', () => {
    expect(getTierBulkQuantity(12, 0, 100)).toBe(12)
    expect(getTierBulkQuantity(12, 10, 100)).toBe(2)
  })

  it('returns 0 once progress already meets or exceeds the block size', () => {
    expect(getTierBulkQuantity(8, 8, 8)).toBe(0)
    expect(getTierBulkQuantity(8, 9, 8)).toBe(0)
  })
})

describe('getTierQuantityCost', () => {
  const tier = { baseCost: 10 }

  it('multiplies the fixed per-unit cost by the capped bulk quantity', () => {
    expect(getTierQuantityCost(tier, 1, 8, 0, 8)).toBe(80) // 10/unit × 8 units = 80 (the level total at blockSize 8)
    expect(getTierQuantityCost(tier, 1, 8, 5, 8)).toBe(30) // only 3 fit in the current block: 10 × 3
    expect(getTierQuantityCost(tier, 2, 8, 0, 8)).toBe(800) // next level: per-unit 100 × 8 = 800
  })

  it('scales the level total with block size, while the per-unit price stays fixed', () => {
    expect(getTierQuantityCost(tier, 1, 13, 0, 13)).toBe(130) // 10/unit × 13 units at a grown block size
  })
})

describe('getTierAffordableQuantity', () => {
  const tier = { baseCost: 8 } // per-unit cost at level 1 is a fixed 8, regardless of blockSize

  it('returns the full block-capped quantity when fully affordable', () => {
    expect(getTierAffordableQuantity(tier, 1, 8, 0, 1000, 8)).toBe(8)
  })

  it('caps at what can actually be afforded, partial-filling a bulk request', () => {
    // $40 at $8/unit affords 5, even though 8 were requested
    expect(getTierAffordableQuantity(tier, 1, 8, 0, 40, 8)).toBe(5)
  })

  it('returns 0 when nothing is affordable', () => {
    expect(getTierAffordableQuantity(tier, 1, 8, 0, 0, 8)).toBe(0)
  })

  it('never exceeds the block boundary even with unlimited funds', () => {
    expect(getTierAffordableQuantity(tier, 1, 8, 5, 1_000_000, 8)).toBe(3)
  })

  it('falls back to the block-capped quantity when the per-unit cost is 0, avoiding a divide-by-zero', () => {
    const freeTier = { baseCost: 0 }
    expect(getTierAffordableQuantity(freeTier, 1, 8, 0, 0, 8)).toBe(8)
  })
})

// ─── getPurchaseBlockSize ──────────────────────────────────────────────────────

describe('getPurchaseBlockSize', () => {
  it('is DEFAULT_PURCHASE_BLOCK_SIZE (8) on a fresh state', () => {
    expect(getPurchaseBlockSize(createInitialGameState())).toBe(8)
  })

  it('stays at the default while the last tier is below level 101', () => {
    expect(getPurchaseBlockSize(withPurchaseLevel(createInitialGameState(), lastTier.id, 100))).toBe(8)
  })

  it('grows by 1 once the last tier reaches level 101 (100 levels completed)', () => {
    expect(getPurchaseBlockSize(withPurchaseLevel(createInitialGameState(), lastTier.id, 101))).toBe(9)
  })

  it('grows by 1 again at level 201 (200 levels completed)', () => {
    expect(getPurchaseBlockSize(withPurchaseLevel(createInitialGameState(), lastTier.id, 201))).toBe(10)
  })

  it('is unaffected by any other tier\'s level, only the last tier\'s', () => {
    const state = withPurchaseLevel(createInitialGameState(), tensTier.id, 500)
    expect(getPurchaseBlockSize(state)).toBe(8)
  })

  it('falls back to the default when purchaseLevels is missing from state entirely', () => {
    expect(getPurchaseBlockSize({})).toBe(DEFAULT_PURCHASE_BLOCK_SIZE)
  })
})

// ─── getAutobuyerCost ────────────────────────────────────────────────────────

describe('getTickspeedMultiplierBaseCost', () => {
  it('is 10^10 for the first tier (index 0)', () => {
    expect(getTickspeedMultiplierBaseCost(0)).toBe(10 ** 10)
  })

  it('decreases by a power of ten per subsequent tier', () => {
    expect(getTickspeedMultiplierBaseCost(1)).toBe(10 ** 9)
    expect(getTickspeedMultiplierBaseCost(2)).toBe(10 ** 8)
  })

  it('is 10^1 for the 10th/last tier (index 9)', () => {
    expect(getTickspeedMultiplierBaseCost(9)).toBe(10)
  })

  it('clamps an out-of-range index into the valid range', () => {
    expect(getTickspeedMultiplierBaseCost(-1)).toBe(10 ** 10)
    expect(getTickspeedMultiplierBaseCost(99)).toBe(10)
  })
})

describe('getTickspeedMultiplierCost', () => {
  it('costs nothing (base^0 = 1) for level 1 — the free baseline every tier already starts at', () => {
    expect(getTickspeedMultiplierCost(tensTier.id, 1)).toBe(1)
    expect(getTickspeedMultiplierCost(thousandsTier.id, 1)).toBe(1)
  })

  it('costs exactly the tier base for the first real purchase (level 1 → 2)', () => {
    expect(getTickspeedMultiplierCost(tensTier.id, 2)).toBe(10 ** 10)
    expect(getTickspeedMultiplierCost(thousandsTier.id, 2)).toBe(10 ** 9)
  })

  it('raises the tier base to (targetLevel - 1) for later levels', () => {
    expect(getTickspeedMultiplierCost(thousandsTier.id, 4)).toBe((10 ** 9) ** 3)
  })

  it('treats an unrecognized tier id as index 0 (the priciest base)', () => {
    expect(getTickspeedMultiplierCost('does_not_exist', 2)).toBe(10 ** 10)
  })

  it('treats Object.prototype member names as unrecognized tier ids', () => {
    for (const id of ['toString', 'constructor', '__proto__', 'valueOf']) {
      const state = createInitialGameState()
      expect(getTickspeedMultiplierCost(id, 2)).toBe(10 ** 10)
      expect(getAutobuyerUnlockCost(id)).toBe(1)
      expect(buyTier(id)(state)).toBe(state)
      expect(buyTierQuantity(id, 5)(state)).toBe(state)
      expect(buyTickspeedMultiplier(id)(state)).toBe(state)
      expect(buyComputeFlopsTier(id)(state)).toBe(state)
      expect(canBuyComputeFlopsTier(state, id)).toBe(false)
    }
  })
})

describe('getAutobuyerUnlockCost', () => {
  it('costs 1 PP for the first tier, independent of the (much steeper) tickspeed multiplier ladder', () => {
    expect(getAutobuyerUnlockCost(tensTier.id)).toBe(1)
  })

  it('increases by 1 PP per subsequent tier, up to 10 PP for the 10th/last tier', () => {
    expect(getAutobuyerUnlockCost(thousandsTier.id)).toBe(2)
    expect(getAutobuyerUnlockCost(TIER_DEFINITIONS[9].id)).toBe(10)
  })

  it('treats an unrecognized tier id as index 0 (the cheapest tier)', () => {
    expect(getAutobuyerUnlockCost('does_not_exist')).toBe(1)
  })
})

describe('getAutobuyerUnlockMilestone', () => {
  it('requires 1 purge for the first tier', () => {
    expect(getAutobuyerUnlockMilestone(tensTier.id)).toBe(1)
  })

  it('the nth tier unlocks at Purge n, up to 10 for the 10th/last tier', () => {
    expect(getAutobuyerUnlockMilestone(thousandsTier.id)).toBe(2)
    expect(getAutobuyerUnlockMilestone(TIER_DEFINITIONS[9].id)).toBe(10)
  })

  it('treats an unrecognized tier id as index 0 (the earliest milestone)', () => {
    expect(getAutobuyerUnlockMilestone('does_not_exist')).toBe(1)
  })
})

describe('getTierTickspeedAutobuyerMilestone', () => {
  it('requires 11 purges for the first tier', () => {
    expect(getTierTickspeedAutobuyerMilestone(tensTier.id)).toBe(11)
  })

  it('the nth tier unlocks at Purge n + 10, up to 20 for the 10th/last tier', () => {
    expect(getTierTickspeedAutobuyerMilestone(thousandsTier.id)).toBe(12)
    expect(getTierTickspeedAutobuyerMilestone(TIER_DEFINITIONS[9].id)).toBe(20)
  })

  it('treats an unrecognized tier id as index 0 (the earliest milestone)', () => {
    expect(getTierTickspeedAutobuyerMilestone('does_not_exist')).toBe(11)
  })
})

describe('applyAutobuyerMilestones', () => {
  it('unlocks no tier autobuyers before the first prestige', () => {
    const state = withPurgeCount(createInitialGameState(), 0)
    expect(applyAutobuyerMilestones(state)).toBe(state)
  })

  it('unlocks exactly the tiers whose milestone is met, and nothing else', () => {
    const state = withPurgeCount(createInitialGameState(), 3)
    const after = applyAutobuyerMilestones(state)
    expect(after.autobuyers[TIER_DEFINITIONS[0].id]).toBe(1)
    expect(after.autobuyers[TIER_DEFINITIONS[1].id]).toBe(1)
    expect(after.autobuyers[TIER_DEFINITIONS[2].id]).toBe(1)
    expect(after.autobuyers[TIER_DEFINITIONS[3].id]).toBeNull()
  })

  it('never unlocks a tier tickspeed autobuyer before Purge 11', () => {
    const state = withPurgeCount(createInitialGameState(), 10)
    const after = applyAutobuyerMilestones(state)
    expect(after.tierTickspeedAutobuyer[TIER_DEFINITIONS[0].id]).toBe(false)
  })

  it('unlocks the first tier tickspeed autobuyer at Purge 11, the second at 12', () => {
    const state = withPurgeCount(createInitialGameState(), 12)
    const after = applyAutobuyerMilestones(state)
    expect(after.tierTickspeedAutobuyer[TIER_DEFINITIONS[0].id]).toBe(true)
    expect(after.tierTickspeedAutobuyer[TIER_DEFINITIONS[1].id]).toBe(true)
    expect(after.tierTickspeedAutobuyer[TIER_DEFINITIONS[2].id]).toBe(false)
  })

  it('never revokes an already-unlocked tier, even if reached by other means', () => {
    const state = withPurgeCount(
      withAutobuyer(createInitialGameState(), TIER_DEFINITIONS[5].id),
      0
    )
    const after = applyAutobuyerMilestones(state)
    expect(after.autobuyers[TIER_DEFINITIONS[5].id]).toBe(1)
  })

  it('returns the same state reference when nothing newly qualifies', () => {
    const state = withPurgeCount(createInitialGameState(), 0)
    expect(applyAutobuyerMilestones(state)).toBe(state)
  })

  it('treats a missing prestige field entirely as count 0 rather than crashing', () => {
    const state = { autobuyers: {}, tierTickspeedAutobuyer: {} }
    expect(applyAutobuyerMilestones(state)).toBe(state)
  })
})

describe('getTickspeedProductionMultiplier', () => {
  it('is 1 (no bonus) at level 1 (just unlocked)', () => {
    expect(getTickspeedProductionMultiplier(1)).toBe(1)
  })

  it('treats a locked (null) tier as level 1, no bonus', () => {
    expect(getTickspeedProductionMultiplier(null)).toBe(1)
  })

  it('compounds by 10% per level above 1', () => {
    expect(getTickspeedProductionMultiplier(2)).toBeCloseTo(1.1)
    expect(getTickspeedProductionMultiplier(3)).toBeCloseTo(1.21)
    expect(getTickspeedProductionMultiplier(4)).toBeCloseTo(1.331)
  })
})

// ─── getGlobalTickspeedMultiplierCost / getGlobalTickspeedProductionMultiplier ──

describe('getGlobalTickspeedMultiplierCost', () => {
  const initial = createInitialGameState()
  it('starts at 1,000 Bytes and multiplies by ten per level', () => {
    expect(getGlobalTickspeedMultiplierCost(initial)).toBe(1000)
    expect(getGlobalTickspeedMultiplierCost({ ...initial, globalTickspeedMultiplier: 1 })).toBe(10000)
    expect(getGlobalTickspeedMultiplierCost({ ...initial, globalTickspeedMultiplier: 2 })).toBe(100000)
    expect(getGlobalTickspeedMultiplierCost({ ...initial, globalTickspeedMultiplier: -1 })).toBe(1000)
  })

  it('starts at 10 Bytes with Megahertz myth or in an isolated run', () => {
    const rewarded = { ...initial, achievements: { ...initial.achievements, earned: { megahertzMyth: true } } }
    expect(getGlobalTickspeedMultiplierCost(rewarded)).toBe(10)
    expect(getGlobalTickspeedMultiplierCost({ ...rewarded, globalTickspeedMultiplier: 1 })).toBe(100)
    expect(getGlobalTickspeedMultiplierCost({ ...initial, runLevers: {} })).toBe(10)
  })
})

describe('getGlobalTickspeedProductionMultiplier', () => {
  it('is 1 (no bonus) at level 0 / not yet bought', () => {
    expect(getGlobalTickspeedProductionMultiplier(0)).toBe(1)
    expect(getGlobalTickspeedProductionMultiplier(null)).toBe(1)
  })

  it('compounds the same 1% step at every level, including milestone levels', () => {
    for (const level of [1, 9, 10, 15, 20, 100, 200, 1000, 2000]) {
      expect(getGlobalTickspeedProductionMultiplier(level)).toBeCloseTo(1.01 ** level)
    }
  })

  it('scales that single per-level step by Overclock', () => {
    const boostedStep = 0.01 * 1.1 ** 5
    expect(getGlobalTickspeedProductionMultiplier(10, 5)).toBeCloseTo((1 + boostedStep) ** 10)
  })

  it('is still 1 at level 0 regardless of the Overclock level', () => {
    expect(getGlobalTickspeedProductionMultiplier(0, 5)).toBe(1)
    expect(getGlobalTickspeedProductionMultiplier(null, 5)).toBe(1)
  })
})

describe('getOverclockMultiplier', () => {
  it('is 1 (no bonus) with no Overclock levels claimed', () => {
    expect(getOverclockMultiplier(0)).toBe(1)
  })

  it('compounds ×1.1 (1 + OVERCLOCK_MULTIPLIER_STEP) per claimed level', () => {
    expect(getOverclockMultiplier(1)).toBeCloseTo(1.1)
    expect(getOverclockMultiplier(2)).toBeCloseTo(1.1 ** 2)
    expect(getOverclockMultiplier(10)).toBeCloseTo(1.1 ** 10)
  })

  it('treats a negative count as 0', () => {
    expect(getOverclockMultiplier(-1)).toBe(1)
  })
})

// ─── buyPrestigeSpeedBonus ───────────────────────────────────────────────────

describe('buyPrestigeSpeedBonus', () => {
  it('spends 1 PP once to unlock the Purge speed bonus', () => {
    const state = withPrestigePoints(createInitialGameState(), 3)
    const after = buyPrestigeSpeedBonus(state)
    expect(after.prestigeSpeedBonusUnlocked).toBe(true)
    expect(after.purge.points).toBe(2)
    expect(buyPrestigeSpeedBonus(after)).toBe(after)
  })

  it('is a no-op without 1 PP', () => {
    const state = withPrestigePoints(createInitialGameState(), 0)
    expect(buyPrestigeSpeedBonus(state)).toBe(state)
  })

  it('does not boost production until bought', () => {
    const base = withOwned(createInitialGameState(), tensTier.id, 1)
    const counted = { ...base, purge: { ...base.purge, count: 100 } }
    expect(bytesOf(tickGame(1)(counted))).toBe(bytesOf(base) + 1)
  })
})

// ─── getPrestigeProductionMultiplier ─────────────────────────────────────────

describe('getPrestigeProductionMultiplier', () => {
  it('is 1 before the first Purge', () => {
    expect(getPrestigeProductionMultiplier(0)).toBe(1)
  })

  it('adds 10% of base production per completed Purge', () => {
    expect(getPrestigeProductionMultiplier(1)).toBe(1.1)
    expect(getPrestigeProductionMultiplier(2)).toBeCloseTo(1.2)
    expect(getPrestigeProductionMultiplier(10)).toBeCloseTo(2)
    expect(getPrestigeProductionMultiplier(100)).toBe(11)
    expect(getPrestigeProductionMultiplier(1000)).toBe(101)
    expect(getPrestigeProductionMultiplier(1e6)).toBe(100001)
  })

  it('is non-decreasing from 0 through the hardcoded 1st-Purge value into the log curve', () => {
    let previous = 0
    for (const n of [0, 1, 2, 3, 9, 10, 99, 100, 999, 1000]) {
      const value = getPrestigeProductionMultiplier(n)
      expect(value).toBeGreaterThanOrEqual(previous)
      previous = value
    }
  })

  it('treats negative counts as 0', () => {
    expect(getPrestigeProductionMultiplier(-10)).toBe(1)
  })

  it('is 1 until the speed bonus has been bought', () => {
    expect(getPrestigeProductionMultiplier(100, false)).toBe(1)
  })
})

// ─── getPrestigePointsAwarded ─────────────────────────────────────────────────

describe('getPrestigePointsAwarded', () => {
  it('awards floor(100 / 64) = 1 point at exactly PURGE_THRESHOLD', () => {
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD)).toBe(1)
  })

  it('holds the numerator at 100 powers until Overflow mode (unbounded) is unlocked', () => {
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD * 1e9)).toBe(1)
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD * 1e64, 1)).toBe(3)
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD * 1e64, 6)).toBe(100)
  })

  it('uses the BYTES exponent (Bits ÷ 8), not the Bits exponent, once unbounded', () => {
    // 1e101 Bits = 1.25e100 Bytes (exponent 100), 7.9e164 Bits ≈ 9.9e163 Bytes (exponent 163).
    expect(getPrestigePointsAwarded(1e101, 6, true)).toBe(100)
    expect(getPrestigePointsAwarded(7.9e164, 6, true)).toBe(163)
  })

  it('uses the actual powers once unbounded: floor(exponent / powers-per-PP)', () => {
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD, 0, true)).toBe(1)
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD * 1e64, 0, true)).toBe(2) // 164 / 64
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD * 1e192, 0, true)).toBe(4) // 292 / 64
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD * 1e64, 1, true)).toBe(5) // 164 / 32
  })

  it('halves powers-per-PP with each Compression level through level 6 (100/32 = 3, 100/16 = 6, …)', () => {
    expect([0, 1, 2, 3, 4, 5, 6].map(level => getPrestigePointsAwarded(PURGE_THRESHOLD, level)))
      .toEqual([1, 3, 6, 12, 25, 50, 100])
  })

  it('doubles PP-per-power after level 6 instead of halving further', () => {
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD, 7)).toBe(200)
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD, 8)).toBe(400)
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD * 1e64, 7, true)).toBe(328) // 164 × 2
  })

  it('returns 0 below PURGE_THRESHOLD, including at GOOGOL alone', () => {
    expect(getPrestigePointsAwarded(0)).toBe(0)
    expect(getPrestigePointsAwarded(GOOGOL)).toBe(0)
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD / 10)).toBe(0)
  })
})

describe('getPrestigePointsAwarded (property-based)', () => {
  it('is monotonically non-decreasing in money, for any fixed Double PP level', () => {
    fc.assert(
      fc.property(
        fc.double({ min: 0, max: 1e300, noNaN: true }),
        fc.double({ min: 0, max: 1e300, noNaN: true }),
        fc.integer({ min: 0, max: 10 }),
        (moneyA, moneyB, doublePpLevel) => {
          const [lowerMoney, higherMoney] = moneyA <= moneyB ? [moneyA, moneyB] : [moneyB, moneyA]
          expect(getPrestigePointsAwarded(lowerMoney, doublePpLevel)).toBeLessThanOrEqual(
            getPrestigePointsAwarded(higherMoney, doublePpLevel)
          )
        }
      ),
      { numRuns: 200 }
    )
  })

  it('never awards a negative amount', () => {
    fc.assert(
      fc.property(
        fc.double({ min: 0, max: 1e300, noNaN: true }),
        fc.integer({ min: 0, max: 10 }),
        (money, doublePpLevel) => {
          expect(getPrestigePointsAwarded(money, doublePpLevel)).toBeGreaterThanOrEqual(0)
        }
      ),
      { numRuns: 200 }
    )
  })
})

// ─── getGlobalAutomationUnlockMilestone / applyAutobuyerMilestones (global automations) ──────

describe('global automation unlock milestones', () => {
  it('unlock by Purge count (Accelerate 8, Scale Up 16, Restage 32, Overclock 64, Purge 128)', () => {
    expect(['speedUp', 'scaleUp', 'restage', 'overclock', 'purge'].map(getGlobalAutomationUnlockMilestone)).toEqual([8, 16, 32, 64, 128])
  })

  it('leave each interval-upgrade ladder starting at its own PP baseCost', () => {
    expect(['speedUp', 'scaleUp', 'restage', 'overclock', 'purge'].map(key => getAutomationIntervalUpgradeCost(key, 0))).toEqual([8, 16, 32, 32, 64])
  })

  it('applyAutobuyerMilestones unlocks each global automation exactly at its milestone, spending no PP', () => {
    const at = count => applyAutobuyerMilestones({ ...createInitialGameState(), purge: { ...createInitialGameState().purge, count, points: 5 } })
    const flags = s => [s.autoGlobalTickspeed, s.autoXpTickspeed, s.autoScaleUp, s.autoOverclock, s.autoPurge ?? null]
    expect(flags(at(7))).toEqual([false, false, false, false, null])
    expect(flags(at(8))).toEqual([true, false, false, false, null])
    expect(flags(at(16))).toEqual([true, false, true, false, null])
    expect(flags(at(32))).toEqual([true, true, true, false, null])
    expect(flags(at(64))).toEqual([true, true, true, true, null])
    expect(flags(at(128))).toEqual([true, true, true, true, 1])
    expect(at(128).purge.points).toBe(5)
  })
})
// ─── getAutoPurgeAttemptRate ───────────────────────────────────────────────

const withReadyIntervalBudgets = state => ({
  ...state,
  automationAttemptBudgets: { speedUp: 1, scaleUp: 1, overclock: 1 },
  tierTickspeedAttemptBudgets: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 1])),
})

describe('getAutoPurgeAttemptRate', () => {
  it('is 1/1024 at the base interval — fires roughly every 1024 seconds', () => {
    expect(getAutoPurgeAttemptRate(createInitialGameState())).toBeCloseTo(1 / 1024)
  })

  it('speeds up by 1/0.9 per interval upgrade level', () => {
    const state = { ...createInitialGameState(), automationIntervalLevels: { speedUp: 0, scaleUp: 0, overclock: 0, purge: 2 } }
    expect(getAutoPurgeAttemptRate(state)).toBeCloseTo(1 / (1024 * 0.81))
  })
})

// ─── getAutobuyerProductionMultiplier ────────────────────────────────────────

// getPurchaseMilestoneMultiplier now takes a tier's current LEVEL directly, not a lifetime
// purchased count.
describe('getPurchaseMilestoneMultiplier', () => {
  it('returns 1 at level 1', () => {
    expect(getPurchaseMilestoneMultiplier(1, 1.25)).toBe(1)
  })

  it('compounds x1.25 per completed level', () => {
    expect(getPurchaseMilestoneMultiplier(2, 1.25)).toBeCloseTo(1.25)
    expect(getPurchaseMilestoneMultiplier(3, 1.25)).toBeCloseTo(1.5625)
    expect(getPurchaseMilestoneMultiplier(4, 1.25)).toBeCloseTo(1.953125)
  })

  it('treats level 0 and negative levels as level 1', () => {
    expect(getPurchaseMilestoneMultiplier(0, 1.25)).toBe(1)
    expect(getPurchaseMilestoneMultiplier(-1, 1.25)).toBe(1)
  })

  it('uses a 10x jump instead of x1.25 for the 10th completed level (level 11)', () => {
    // 9 regular completed levels (1.25^9) × 1 mega level (10x) — not the 1.25^10 a plain
    // compounding ladder would give. This "every 10th level" mega cadence stays fixed at 10 levels,
    // independent of the (now variable) purchase block size.
    expect(getPurchaseMilestoneMultiplier(10, 1.25)).toBeCloseTo(1.25 ** 9)
    expect(getPurchaseMilestoneMultiplier(11, 1.25)).toBeCloseTo(1.25 ** 9 * 10)
  })

  it('resumes regular x1.25 levels after a mega level, on top of its 10x', () => {
    expect(getPurchaseMilestoneMultiplier(12, 1.25)).toBeCloseTo(1.25 ** 10 * 10)
  })

  it('applies a second 10x mega level at level 21', () => {
    expect(getPurchaseMilestoneMultiplier(21, 1.25)).toBeCloseTo(1.25 ** 18 * 10 ** 2)
  })
})

// ─── getScaleUpMultiplier ─────────────────────────────────────────────────────

describe('getScaleUpMultiplier', () => {
  it('is 1x (no bonus) with no Scale Up activations', () => {
    expect(getScaleUpMultiplier(0)).toBe(1)
  })

  it('doubles per activation', () => {
    expect(getScaleUpMultiplier(1)).toBe(2)
    expect(getScaleUpMultiplier(2)).toBe(4)
    expect(getScaleUpMultiplier(3)).toBe(8)
  })

  it('treats a negative count as 0', () => {
    expect(getScaleUpMultiplier(-1)).toBe(1)
  })
})

describe('getScaleUpTargetTier', () => {
  it('is the first tier on a fresh game (scaleUpTargetTierIndex 0)', () => {
    expect(getScaleUpTargetTier(createInitialGameState())).toBe(TIER_DEFINITIONS[0])
  })

  it('is the tier at scaleUpTargetTierIndex, regardless of which tiers have separately unlocked via ordinary play', () => {
    const state = { ...withEverUnlockedTierIds(createInitialGameState(), TIER_DEFINITIONS[3].id, true), scaleUpTargetTierIndex: 2 }
    expect(getScaleUpTargetTier(state)).toBe(TIER_DEFINITIONS[2])
  })

  it('is permanently the last tier once scaleUpTargetTierIndex reaches it, even if it climbs further past', () => {
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    expect(getScaleUpTargetTier({ ...createInitialGameState(), scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1 })).toBe(lastTier)
    expect(getScaleUpTargetTier({ ...createInitialGameState(), scaleUpTargetTierIndex: TIER_DEFINITIONS.length + 4 })).toBe(lastTier)
  })

  it('treats a negative scaleUpTargetTierIndex as 0', () => {
    expect(getScaleUpTargetTier({ ...createInitialGameState(), scaleUpTargetTierIndex: -3 })).toBe(TIER_DEFINITIONS[0])
  })
})

// getScaleUpRequirement returns a COMPLETED-LEVELS target for the current scale-up target tier.
// Every tier's first claim requires 3; repeated final-tier claims then advance 6, 9, 12, ….
describe('getScaleUpRequirement', () => {
  it('is 3 completed levels on a fresh game', () => {
    expect(getScaleUpRequirement(createInitialGameState())).toBe(3)
  })

  it('stays at 3 while the first claim walks through all ten tiers', () => {
    expect(getScaleUpRequirement({ ...createInitialGameState(), scaleUpCount: 1 })).toBe(3)
    expect(getScaleUpRequirement({ ...createInitialGameState(), scaleUpCount: 7, scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 2 })).toBe(3)
    expect(getScaleUpRequirement({ ...createInitialGameState(), scaleUpCount: 9, scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1 })).toBe(3)
  })

  it('grows by 3 for repeated final-tier claims after the first ten Scale Ups', () => {
    expect(getScaleUpRequirement({ ...createInitialGameState(), scaleUpCount: 10 })).toBe(6)
    expect(getScaleUpRequirement({ ...createInitialGameState(), scaleUpCount: 11 })).toBe(9)
    expect(getScaleUpRequirement({ ...createInitialGameState(), scaleUpCount: 12 })).toBe(12)
  })

  it('treats a missing or negative scaleUpCount as 0', () => {
    expect(getScaleUpRequirement({})).toBe(3)
    expect(getScaleUpRequirement({ ...createInitialGameState(), scaleUpCount: -2 })).toBe(3)
  })
})

describe('getOverclockRequirement', () => {
  it('is 5 completed last-tier levels before the first claim', () => {
    expect(getOverclockRequirement(createInitialGameState())).toBe(5)
    expect(getOverclockRequirement({})).toBe(5)
  })

  it('requires four more completed levels than the count the previous claim was actually taken at', () => {
    // available at 5, claimed at 7 -> next at 11; claimed at 11 -> next at 15.
    expect(getOverclockRequirement({ overclockLastClaimCompletedLevels: 7 })).toBe(11)
    expect(getOverclockRequirement({ overclockLastClaimCompletedLevels: 11 })).toBe(15)
  })

  it('falls back to the legacy banked overclockCount for saves written before overclockLastClaimCompletedLevels existed', () => {
    expect(getOverclockRequirement({ overclockCount: 8 })).toBe(12)
  })

  it('treats a negative recorded claim as 0 (+4)', () => {
    expect(getOverclockRequirement({ overclockLastClaimCompletedLevels: -1 })).toBe(4)
  })
})

// ─── isProductionFrozen ──────────────────────────────────────────────────────

describe('isProductionFrozen', () => {
  it('is false below PURGE_THRESHOLD', () => {
    // PURGE_THRESHOLD - 1 rounds back to PURGE_THRESHOLD at this magnitude (float precision), so use a value
    // that's meaningfully smaller instead of relying on an off-by-one difference.
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD / 10)
    expect(isProductionFrozen(state)).toBe(false)
  })

  it('is true at exactly PURGE_THRESHOLD', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD)
    expect(isProductionFrozen(state)).toBe(true)
  })

  it('is false at/above PURGE_THRESHOLD once DeGoogol is unlocked (Auto-Prestige <= 1 s)', () => {
    const state = withOverflowMode(withMoney(createInitialGameState(), PURGE_THRESHOLD * 2))
    expect(isProductionFrozen(state)).toBe(false)
    expect(isOverflowModeUnlocked(state)).toBe(true)
  })
})

// ─── isTierUnlocked ──────────────────────────────────────────────────────────

describe('isTierUnlocked', () => {
  it('always unlocks tier 0', () => {
    const state = createInitialGameState()
    expect(isTierUnlocked(state)(TIER_DEFINITIONS[0])).toBe(true)
  })

  it('locks tier 1 when tier 0 is not owned', () => {
    const state = createInitialGameState()
    expect(isTierUnlocked(state)(TIER_DEFINITIONS[1])).toBe(false)
  })

  it('keeps tier 1 locked when tier 0 has only fully purchased one level (level 2)', () => {
    const state = withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2)
    expect(isTierUnlocked(state)(TIER_DEFINITIONS[1])).toBe(false)
  })

  it('does not first reveal tier 1 merely when tier 0 reaches level 3', () => {
    const state = withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 3)
    expect(isTierUnlocked(state)(TIER_DEFINITIONS[1])).toBe(false)
  })

  it('does not first reveal tier 2 merely when tier 1 reaches level 3', () => {
    const lockedState = withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[1].id, 2)
    const unlockedState = withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[1].id, 3)
    expect(isTierUnlocked(lockedState)(TIER_DEFINITIONS[2])).toBe(false)
    expect(isTierUnlocked(unlockedState)(TIER_DEFINITIONS[2])).toBe(false)
  })

  it('keeps an already-claimed tier unlocked for older saves (2 completed predecessor levels)', () => {
    const state = withPurchaseLevel(
      withEverUnlockedTierIds(createInitialGameState(), TIER_DEFINITIONS[1].id, true),
      TIER_DEFINITIONS[0].id, 3
    )
    expect(isTierUnlocked(state)(TIER_DEFINITIONS[1])).toBe(true)
  })

  it('re-reveals a recorded tier only after its predecessor reaches 2 completed levels (purchaseLevels 3)', () => {
    const recorded = withEverUnlockedTierIds(createInitialGameState(), TIER_DEFINITIONS[2].id, true)
    expect(isTierUnlocked(recorded)(TIER_DEFINITIONS[2])).toBe(false)
    const almost = withPurchaseLevel(recorded, TIER_DEFINITIONS[1].id, 2)
    expect(isTierUnlocked(almost)(TIER_DEFINITIONS[2])).toBe(false)
    const revealed = withPurchaseLevel(recorded, TIER_DEFINITIONS[1].id, 3)
    expect(isTierUnlocked(revealed)(TIER_DEFINITIONS[2])).toBe(true)
  })

  it('stays locked when everUnlockedTierIds is false and neither live condition is met', () => {
    const state = withEverUnlockedTierIds(createInitialGameState(), TIER_DEFINITIONS[1].id, false)
    expect(isTierUnlocked(state)(TIER_DEFINITIONS[1])).toBe(false)
  })

  it('treats a missing owned entry as 0 for both the tier itself and its predecessor', () => {
    const state = { owned: {} }
    expect(isTierUnlocked(state)(TIER_DEFINITIONS[1])).toBe(false)
  })
})

// ─── getMoneyExponent ──────────────────────────────────────────────────────────

describe('getMoneyExponent', () => {
  it('reads as 0 below 1', () => {
    expect(getMoneyExponent(0)).toBe(0)
    expect(getMoneyExponent(0.5)).toBe(0)
  })

  it('floors to the order of magnitude', () => {
    expect(getMoneyExponent(1)).toBe(0)
    expect(getMoneyExponent(9.999)).toBe(0)
    expect(getMoneyExponent(10)).toBe(1)
    expect(getMoneyExponent(999)).toBe(2)
    expect(getMoneyExponent(1000)).toBe(3)
  })

  it('reaches 100 at a Googol', () => {
    // Deliberately GOOGOL, not PURGE_THRESHOLD — this formula keys off GOOGOL's own clean
    // exponent (see the getPrestigePointsAwarded describe block above).
    expect(getMoneyExponent(GOOGOL)).toBe(100)
  })

  it('treats negative and non-finite values as 0', () => {
    expect(getMoneyExponent(-5)).toBe(0)
    expect(getMoneyExponent(NaN)).toBe(0)
  })
})

// ─── getPurgePercent ─────────────────────────────────────────────────

describe('getPurgePercent', () => {
  it('is 0% below an exponent of 1', () => {
    expect(getPurgePercent(0)).toBe(0)
    expect(getPurgePercent(5)).toBe(0)
  })

  it('is 100% at a Googol', () => {
    // Deliberately GOOGOL, not PURGE_THRESHOLD — same reasoning as getMoneyExponent above.
    expect(getPurgePercent(GOOGOL)).toBe(100)
  })

  it('never exceeds 100% beyond a Googol', () => {
    expect(getPurgePercent(GOOGOL * 1e10)).toBe(100)
  })

  it('scales linearly with the exponent (Googol is exponent 100)', () => {
    expect(getPurgePercent(1e50)).toBe(50)
    expect(getPurgePercent(1e25)).toBe(25)
  })
})

// ─── getBarScaleCostBits / getCostScaledBytePowerFraction ─────────────────────
// MainPage's 8-segment bar under MoneyHero scales to the cheapest next level.

describe('getBarScaleCostBits', () => {
  it('reads 8000 Bits at a fresh start (tier01, level 1, full block)', () => {
    expect(getBarScaleCostBits(createInitialGameState())).toBe(8000)
  })

  it('ignores a locked tier, and drops only once a cheaper tier unlocks', () => {
    const fresh = createInitialGameState()
    // tier01 at level 6 is dear (1e8 Bytes); locked tier02 would be cheaper but must not count yet.
    const locked = { ...fresh, purchaseLevels: { ...fresh.purchaseLevels, tier01: 6 } }
    const lockedCost = getBarScaleCostBits(locked)
    // Recorded tier02 re-reveals once tier01 reaches 3 completed levels; its cheaper next level now counts.
    const unlocked = { ...locked, everUnlockedTierIds: { ...fresh.everUnlockedTierIds, tier02: true } }
    expect(getBarScaleCostBits(unlocked)).toBeLessThan(lockedCost)
  })

  it('uses challenge-priced costs of unlocked tiers and only rises as levels rise', () => {
    const levels = Object.fromEntries(TIER_DEFINITIONS.map((t, i) => [t.id, i === 0 ? 30 : 5]))
    const plain = { ...createInitialGameState(), purchaseLevels: levels }
    const cheap = { ...plain, runLevers: { costMultiplier: 0.001 } }
    expect(getBarScaleCostBits(cheap)).toBeLessThan(getBarScaleCostBits(plain))
    // Raising any one tier's level (e.g. a Scale Up/level purchase) only raises or holds the cost.
    const raised = { ...plain, purchaseLevels: { ...levels, tier02: 9 } }
    expect(getBarScaleCostBits(raised)).toBeGreaterThanOrEqual(getBarScaleCostBits(plain))
  })

  it('is the cheapest next level (full block) and never falls as levels rise', () => {
    const base = createInitialGameState()
    let previous = getBarScaleCostBits(base)
    expect(previous).toBeGreaterThan(0)
    let state = base
    for (let level = 2; level <= 40; level++) {
      state = { ...state, purchaseLevels: Object.fromEntries(TIER_DEFINITIONS.map(t => [t.id, level])) }
      const cost = getBarScaleCostBits(state)
      expect(cost).toBeGreaterThanOrEqual(previous)
      previous = cost
    }
  })
})

describe('getCostScaledBytePowerFraction', () => {
  it('scales to the next power of ten at or above the cost', () => {
    expect(getCostScaledBytePowerFraction(5e6 * 8, 3e8 * 8)).toBeCloseTo(5e6 / 1e9)
    expect(getCostScaledBytePowerFraction(5e6 * 8, 1e8 * 8)).toBeCloseTo(5e6 / 1e8)
    expect(getCostScaledBytePowerFraction(0, 8)).toBe(0)
    expect(getCostScaledBytePowerFraction(1e12, 8)).toBe(1)
  })
})

describe('getNextBytePowerProgressFraction', () => {

  it('is 0 for empty / non-positive balances', () => {
    expect(getNextBytePowerProgressFraction(0)).toBe(0)
    expect(getNextBytePowerProgressFraction(-10)).toBe(0)
  })

  it('matches the 5e7 Bytes → 4/8 (0.5) example toward 1e8 Bytes', () => {
    // 5e7 Bytes = 4e8 Bits; next power is 1e8 Bytes = 8e8 Bits → 4e8/8e8 = 0.5
    expect(getNextBytePowerProgressFraction(5e7 * BITS_PER_BYTE)).toBe(0.5)
  })

  it('progresses within a Bytes order of magnitude toward the next power of ten', () => {
    // 2e6 Bytes → next 1e7 → 0.2
    expect(getNextBytePowerProgressFraction(2e6 * BITS_PER_BYTE)).toBeCloseTo(0.2)
    // Exactly 1e6 Bytes → next 1e7 → 0.1
    expect(getNextBytePowerProgressFraction(1e6 * BITS_PER_BYTE)).toBeCloseTo(0.1)
  })

  it('treats sub-Byte balances as progress toward 1 Byte', () => {
    // 4 Bits = 0.5 Bytes → next power 10^0 = 1 Byte → 0.5
    expect(getNextBytePowerProgressFraction(4)).toBe(0.5)
  })

  it('never exceeds 1', () => {
    expect(getNextBytePowerProgressFraction(PURGE_THRESHOLD)).toBeLessThanOrEqual(1)
  })
})

// ─── getEffectiveTierTickSpeedSeconds ───────────────────────────────────────

describe('getEffectiveTierTickSpeedSeconds', () => {
  it('equals the tier\'s raw base tickspeed when neither multiplier is active', () => {
    expect(getEffectiveTierTickSpeedSeconds(createInitialGameState(), tensTier.id)).toBe(1)
  })

  it('shrinks by the per-tier tickspeed multiplier', () => {
    const state = withTickspeedLevel(createInitialGameState(), tensTier.id, 3)
    expect(getEffectiveTierTickSpeedSeconds(state, tensTier.id)).toBeCloseTo(1 / 1.21)
  })

  it('shrinks by the global tickspeed multiplier too, applied to every tier', () => {
    // Level 10 uses the same compounded 1% step as every other level.
    const globalMultiplier = 1.01 ** 10
    const state = withGlobalTickspeedMultiplier(createInitialGameState(), 10)
    expect(getEffectiveTierTickSpeedSeconds(state, tensTier.id)).toBeCloseTo(1 / globalMultiplier)
    // Megabytes' own base tickspeed is 2s (tier index 1 → tierIndex + 1), so the same global
    // multiplier shrinks it from a different starting point than Kilobytes' 1s.
    expect(getEffectiveTierTickSpeedSeconds(state, thousandsTier.id)).toBeCloseTo(2 / globalMultiplier)
  })

  it('stacks both multiplicatively, not additively', () => {
    // Per-tier level 2 → ×1.1, global level 10 (1.01^10 ≈ ×1.1046) → combined, not simply
    // additive.
    const globalMultiplier = 1.01 ** 10
    const state = withGlobalTickspeedMultiplier(
      withTickspeedLevel(createInitialGameState(), tensTier.id, 2),
      10
    )
    expect(getEffectiveTierTickSpeedSeconds(state, tensTier.id)).toBeCloseTo(1 / (1.1 * globalMultiplier))
  })

  it('composes the last tier\'s XP-funded multiplier with its own tickspeed level once unlocked', () => {
    const lastTierId = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id
    const baseTickSpeed = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].baseTickSpeedSeconds
    const state = withLastTierXpConsumed(
      withTickspeedLevel(
        withLastTierTickspeedXpUnlocked(createInitialGameState()),
        lastTierId,
        5
      ),
      37
    )
    expect(getEffectiveTierTickSpeedSeconds(state, lastTierId)).toBeCloseTo(baseTickSpeed / ((1.1 ** 4) * (1.01 ** 37)))
  })

  it('never returns a non-finite or zero period even once the last tier\'s XP multiplier overflows to Infinity', () => {
    // 1.01^xpConsumed overflows double-precision float to Infinity somewhere around xpConsumed ~
    // 71,333 — reachable in principle within a single run, before the next Prestige/Scale Up resets
    // lastTierXpConsumed back to 0 (see MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS in engine.js) —
    // dividing the base period by Infinity would give exactly 0, which corrupts tickGame's
    // accumulator math.
    const lastTierId = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id
    expect(getLastTierXpTickspeedMultiplier(1_000_000)).toBe(Infinity)
    const state = withLastTierXpConsumed(withLastTierTickspeedXpUnlocked(createInitialGameState()), 1_000_000)
    const period = getEffectiveTierTickSpeedSeconds(state, lastTierId)
    expect(Number.isFinite(period)).toBe(true)
    expect(period).toBeGreaterThan(0)
  })

  it('leaves every other tier on the normal per-tier tickspeed ladder even once the last tier is XP-unlocked', () => {
    const state = withLastTierTickspeedXpUnlocked(createInitialGameState())
    expect(getEffectiveTierTickSpeedSeconds(state, tensTier.id)).toBe(1)
  })

  it('falls back to baseline (level 1, no global multiplier) when tickspeedLevels/globalTickspeedMultiplier are missing from state entirely', () => {
    expect(getEffectiveTierTickSpeedSeconds({ owned: {} }, tensTier.id)).toBe(1)
  })

  it('falls back to 0 already-consumed XP for the last tier when lastTierXpConsumed is missing from state entirely', () => {
    const lastTierId = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id
    const baseTickSpeed = getTierBaseTickSpeedSeconds(lastTierId)
    const state = { owned: { [lastTierId]: 1000 } }
    expect(getEffectiveTierTickSpeedSeconds(state, lastTierId)).toBeCloseTo(baseTickSpeed)
  })

  it('boosts the global tickspeed multiplier\'s own regular step once claimed, when a level is already bought', () => {
    // 5 claimed Overclock levels multiply the regular 1% step by getOverclockMultiplier(5) = 1.1^5,
    // folded directly into the global tickspeed multiplier itself — not a separate factor.
    const state = withOverclockLevel(withGlobalTickspeedMultiplier(createInitialGameState(), 9), 5)
    const boostedRegularStep = 0.01 * 1.1 ** 5
    expect(getEffectiveTierTickSpeedSeconds(state, tensTier.id)).toBeCloseTo(1 / (1 + boostedRegularStep) ** 9)
  })

  it('has no effect at all while the global tickspeed multiplier is still at level 0/not yet bought', () => {
    // Overclock only boosts the per-level step of an existing global tickspeed level — with 0
    // levels bought, there's nothing for that boosted step to compound over, so the effective
    // tickspeed is unaffected regardless of the Overclock level.
    const state = withOverclockLevel(createInitialGameState(), 5)
    expect(getEffectiveTierTickSpeedSeconds(state, tensTier.id)).toBe(1)
  })

  it('stacks the boosted global tickspeed step multiplicatively with the per-tier tickspeed multiplier', () => {
    const state = withOverclockLevel(
      withGlobalTickspeedMultiplier(
        withTickspeedLevel(createInitialGameState(), tensTier.id, 2),
        9
      ),
      5
    )
    const boostedRegularStep = 0.01 * 1.1 ** 5
    expect(getEffectiveTierTickSpeedSeconds(state, tensTier.id))
      .toBeCloseTo(1 / (1.1 * (1 + boostedRegularStep) ** 9))
  })

  it('falls back to 0 Overclock levels (no bonus) when overclockLastClaimCompletedLevels is missing from state entirely', () => {
    const state = omit(withGlobalTickspeedMultiplier(createInitialGameState(), 9), 'overclockLastClaimCompletedLevels')
    expect(getEffectiveTierTickSpeedSeconds(state, tensTier.id)).toBeCloseTo(1 / (1.01 ** 9))
  })
})

// ─── getTierProductionProgressPercent ───────────────────────────────────────

describe('getTierProductionProgressPercent', () => {
  it('is 0% on a fresh state', () => {
    expect(getTierProductionProgressPercent(createInitialGameState(), thousandsTier.id)).toBe(0)
  })

  it('reflects a partial fraction of a tier\'s tickspeed', () => {
    // Megabytes' base tickspeed is 2s — half a second's worth of elapsed time banks a quarter
    // of it.
    const state = withOwned(
      withOwned(createInitialGameState(), tensTier.id, 10),
      thousandsTier.id, 2
    )
    const afterHalfSecond = tickGame(0.5)(state)
    expect(getTierProductionProgressPercent(afterHalfSecond, thousandsTier.id)).toBe(25)
  })

  it('drops back down to the banked remainder once a batch fires', () => {
    const state = withOwned(
      withOwned(createInitialGameState(), tensTier.id, 10),
      thousandsTier.id, 2
    )
    const afterTwoSeconds = tickGame(2)(state)
    // Megabytes' base tickspeed is 2s: a single 2-second tick crosses the threshold and delivers
    // a batch, banking 0s of remainder.
    expect(getTierProductionProgressPercent(afterTwoSeconds, thousandsTier.id)).toBe(0)
  })

  it('is 100% for a 1s-tickspeed tier with a full period already banked', () => {
    expect(getTierProductionProgressPercent(
      { tierProductionAccumulators: { [tensTier.id]: 1 } },
      tensTier.id
    )).toBe(100)
  })

  it('reports 100% instead of the wrapped remainder when the previous accumulator just crossed the threshold', () => {
    // Kilobytes' tickspeed is 1s: a previous accumulator of 1 plus the default 1 elapsed second
    // crosses 1s, so a delivery just happened even though the freshly-wrapped remainder is 0.
    const state = { tierProductionAccumulators: { [tensTier.id]: 0 } }
    expect(getTierProductionProgressPercent(state, tensTier.id, 1)).toBe(100)
  })

  it('falls through to the normal calculation when the previous accumulator has not yet crossed the threshold', () => {
    // previousAccumulator (0.4) + elapsedSeconds (0.1) = 0.5, below Kilobytes' 1s tickspeed
    // threshold, so this falls through to the normal accumulated/tickSpeed calculation using the
    // raw stored accumulator (0.5) instead of reporting 100.
    const state = { tierProductionAccumulators: { [tensTier.id]: 0.5 } }
    expect(getTierProductionProgressPercent(state, tensTier.id, 0.4, 0.1)).toBe(50)
  })

  it('reports a 1s-tickspeed tier as 100% once the previous accumulator plus the default elapsed second reaches the threshold', () => {
    const state = { tierProductionAccumulators: { [tensTier.id]: 0 } }
    expect(getTierProductionProgressPercent(state, tensTier.id, 1)).toBe(100)
  })

  it('measures against the shrunk effective tickspeed once a tier has a tickspeed multiplier level', () => {
    // Level 2 → ×1.1 effective speed (see getEffectiveTierTickSpeedSeconds), so the period shrinks
    // from 1s to 1/1.1s — half of that banked is 50% of the way there.
    const state = withTickspeedLevel(
      { tierProductionAccumulators: { [tensTier.id]: (1 / 1.1) / 2 } },
      tensTier.id,
      2
    )
    expect(getTierProductionProgressPercent(state, tensTier.id)).toBe(50)
  })

  it('ignores a null/undefined previous accumulator, preserving the 2-arg behavior', () => {
    const state = { tierProductionAccumulators: { [thousandsTier.id]: 0 } }
    expect(getTierProductionProgressPercent(state, thousandsTier.id, null)).toBe(0)
    expect(getTierProductionProgressPercent(state, thousandsTier.id, undefined)).toBe(0)
  })

  it('defaults elapsedSeconds to 1, matching a full real second (e.g. offline-progress replay)', () => {
    const state = { tierProductionAccumulators: { [thousandsTier.id]: 0 } }
    expect(getTierProductionProgressPercent(state, thousandsTier.id, 1)).toBe(
      getTierProductionProgressPercent(state, thousandsTier.id, 1, 1)
    )
  })

  it('accepts a fractional elapsedSeconds (e.g. a 10Hz live tick) for the just-delivered check', () => {
    // Kilobytes' tickspeed is 1s: a previous accumulator of 0.95 plus a 0.1 elapsed tick crosses 1s.
    const state = { tierProductionAccumulators: { [tensTier.id]: 0.05 } }
    expect(getTierProductionProgressPercent(state, tensTier.id, 0.95, 0.1)).toBe(100)
  })

  it('does not report 100% early when a fractional elapsedSeconds has not yet crossed the threshold', () => {
    const state = { tierProductionAccumulators: { [tensTier.id]: 0.85 } }
    expect(getTierProductionProgressPercent(state, tensTier.id, 0.75, 0.1)).toBe(85)
  })

  it('falls back to 0 accumulated when tierProductionAccumulators is missing from state entirely', () => {
    expect(getTierProductionProgressPercent({}, tensTier.id)).toBe(0)
  })
})

// ─── getTierSpendableAmount ──────────────────────────────────────────────────

describe('getTierSpendableAmount', () => {
  it('returns the balance of the tier\'s cost resource (the base currency, for every tier)', () => {
    const state = withMoney(createInitialGameState(), 42)
    TIER_DEFINITIONS.forEach(tier => {
      expect(getTierSpendableAmount(state, tier)).toBe(42)
    })
  })

  it('falls back to 0 when the cost resource is missing from state.resources entirely', () => {
    const state = { resources: {} }
    TIER_DEFINITIONS.forEach(tier => {
      expect(getTierSpendableAmount(state, tier)).toBe(0)
    })
  })
})

// ─── getTierPurchasedCount ───────────────────────────────────────────────────

describe('getTierPurchasedCount', () => {
  it('returns a tier\'s purchased count', () => {
    const state = withPurchased(createInitialGameState(), tensTier.id, 5)
    expect(getTierPurchasedCount(state, tensTier.id)).toBe(5)
  })

  it('falls back to 0 when purchased is missing from state entirely', () => {
    expect(getTierPurchasedCount({}, tensTier.id)).toBe(0)
  })
})

// ─── buyTier ─────────────────────────────────────────────────────────────────

describe('buyTier', () => {
  it('deducts cost and increments owned/purchased', () => {
    const state = withMoney(createInitialGameState(), 1000) // enough for exactly 1 unit
    // tensTier (baseCost 1000) level 1: per-unit cost = 1000
    const after = buyTier(tensTier.id)(state)
    expect(after.owned[tensTier.id]).toBe(1)
    expect(after.purchased[tensTier.id]).toBe(1)
    expect(after.resources[MONEY_ID]).toBe(0)
  })

  it('returns the same state object when funds are insufficient', () => {
    const state = withMoney(createInitialGameState(), 0)
    expect(buyTier(tensTier.id)(state)).toBe(state)
  })

  it('returns the same state object for a locked tier', () => {
    const state = createInitialGameState()
    expect(buyTier(thousandsTier.id)(state)).toBe(state)
  })

  it('returns the same state object for an unknown tier ID', () => {
    const state = createInitialGameState()
    expect(buyTier('does_not_exist')(state)).toBe(state)
  })

  it('refuses to buy once production is frozen at PURGE_THRESHOLD, even with plenty of funds', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD)
    expect(buyTier(tensTier.id)(state)).toBe(state)
  })

  it('cost is flat within a level, then jumps 10x at the next level', () => {
    const costAtLevel1 = getTierCost(tensTier, 1, 8)
    const costAtLevel2 = getTierCost(tensTier, 2, 8)
    expect(costAtLevel2).toBe(costAtLevel1 * 10)
  })

  it('can chain multiple purchases', () => {
    let state = withMoney(createInitialGameState(), 2000)
    state = buyTier(tensTier.id)(state)
    state = buyTier(tensTier.id)(state)
    expect(state.owned[tensTier.id]).toBe(2)
  })

  it('an unlocked higher tier is purchasable directly with the base currency', () => {
    const cost = getTierCost(thousandsTier, 1, 8)
    const state = withMoney(
      // Predecessor needs 2 completed levels (purchaseLevels 3) for the recorded tier to re-reveal.
      withEverUnlockedTierIds(withPurchaseLevel(withOwned(createInitialGameState(), tensTier.id, 16), tensTier.id, 3), thousandsTier.id, true),
      cost
    )
    const after = buyTier(thousandsTier.id)(state)
    expect(after.owned[thousandsTier.id]).toBe(1)
    expect(after.purchased[thousandsTier.id]).toBe(1)
    expect(after.resources[MONEY_ID]).toBe(0)
  })

  it('buying a higher tier does not touch the tier below\'s owned/resource count', () => {
    const cost = getTierCost(thousandsTier, 1, 8)
    const state = withMoney(
      withOwned(createInitialGameState(), tensTier.id, 10),
      cost
    )
    const after = buyTier(thousandsTier.id)(state)
    expect(after.owned[tensTier.id]).toBe(10)
  })

  it('does not buy an unlocked tier when funds are insufficient', () => {
    const state = withMoney(
      withOwned(createInitialGameState(), tensTier.id, 10),
      getTierCost(thousandsTier, 0, 8) - 1
    )
    expect(buyTier(thousandsTier.id)(state)).toBe(state)
  })

  it('deducts the current flat cost on each consecutive purchase within a block', () => {
    let state = withMoney(createInitialGameState(), 5000)
    state = buyTier(tensTier.id)(state) // per-unit cost 1000, purchased 0→1
    state = buyTier(tensTier.id)(state) // cost 1000 (flat), purchased 1→2
    expect(state.owned[tensTier.id]).toBe(2)
    expect(state.purchased[tensTier.id]).toBe(2)
    expect(state.resources[MONEY_ID]).toBe(5000 - 1000 - 1000)
  })

  it('uses purchaseLevels (not owned) for cost scaling', () => {
    const state = withMoney(
      withOwned(createInitialGameState(), tensTier.id, 50),
      1000
    )

    expect(state.purchaseLevels[tensTier.id]).toBe(1)
    expect(getTierCost(tensTier, state.purchaseLevels[tensTier.id], 8)).toBe(1000)

    const after = buyTier(tensTier.id)(state)
    expect(after.resources[MONEY_ID]).toBe(0)
    expect(after.owned[tensTier.id]).toBe(51)
    expect(after.purchased[tensTier.id]).toBe(1)
  })

  it('does NOT engage the last tier\'s XP tickspeed mechanic off a purchase alone — only the first Scale Up of the final tier unlocks it (see isLastTierTickspeedXpUnlocked)', () => {
    const state = withMoney(
      withPurchaseLevelProgress(
        withPurchased(withOwned(createInitialGameState(), lastTier.id, 7), lastTier.id, 7),
        lastTier.id,
        7
      ),
      getTierCost(lastTier, 1, 8)
    )
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(false)
    const after = buyTier(lastTier.id)(state)
    expect(after.owned[lastTier.id]).toBe(8)
    expect(isLastTierTickspeedXpUnlocked(after)).toBe(false)
  })

  it('does not engage the last tier\'s XP tickspeed mechanic before owned reaches a full block', () => {
    const state = withMoney(
      withPurchased(unlockedLastTierState(), lastTier.id, 5),
      getTierCost(lastTier, 1, 8)
    )
    const after = buyTier(lastTier.id)(state)
    expect(after.owned[lastTier.id]).toBe(2)
    expect(isLastTierTickspeedXpUnlocked(after)).toBe(false)
  })

  it('does not record everUnlockedTierIds merely when a predecessor reaches level 3', () => {
    // Completing tensTier's 2nd level (owned 15 → 16, purchaseLevels 2 → 3) unlocks thousandsTier —
    // confirm the permanent flag is set the same instant, not just the live two-full-levels condition.
    const state = withMoney(
      withPurchaseLevelProgress(
        withPurchaseLevel(withOwned(createInitialGameState(), tensTier.id, 15), tensTier.id, 2),
        tensTier.id,
        7
      ),
      getTierCost(tensTier, 2, 8)
    )
    expect(state.everUnlockedTierIds[thousandsTier.id]).toBe(false)
    const after = buyTier(tensTier.id)(state)
    expect(after.owned[tensTier.id]).toBe(16)
    expect(after.purchaseLevels[tensTier.id]).toBe(3)
    expect(after.everUnlockedTierIds[thousandsTier.id]).toBe(false)
  })

  it('leaves everUnlockedTierIds unchanged when the purchase does not cross any tier\'s unlock threshold', () => {
    const state = withMoney(createInitialGameState(), 1000)
    const after = buyTier(tensTier.id)(state)
    expect(after.everUnlockedTierIds[thousandsTier.id]).toBe(false)
  })

  it('a grown blockSize does not change the per-unit price', () => {
    // Growing blockSize to 9 (last tier at level 101) doesn't change tensTier's own per-unit price
    // at all — getTierCost is independent of blockSize entirely (see getTierCost's own tests).
    const state = withMoney(
      withPurchaseLevel(createInitialGameState(), lastTier.id, 101),
      1100
    )
    expect(getPurchaseBlockSize(state)).toBe(9)
    const after = buyTier(tensTier.id)(state)
    expect(after.resources[MONEY_ID]).toBe(100) // per-unit cost is still 1000, same as at the default blockSize 8
  })

  it('falls back to defaults (level 1, 0 progress, 0 owned) when purchaseLevels/purchaseLevelProgress/owned entries are missing from state for this tier', () => {
    const state = {
      resources: { [MONEY_ID]: 1000 },
      owned: {},
      purchased: {},
      everUnlockedTierIds: {},
    }
    const after = buyTier(tensTier.id)(state)
    expect(after.owned[tensTier.id]).toBe(1)
    expect(after.purchaseLevels[tensTier.id]).toBe(1)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(1)
  })

  it('does not synthesize everUnlockedTierIds when the field is missing', () => {
    const state = {
      resources: { [MONEY_ID]: getTierCost(tensTier, 2) },
      owned: { [tensTier.id]: 15 },
      purchased: {},
      purchaseLevels: { [tensTier.id]: 2 },
      purchaseLevelProgress: { [tensTier.id]: 7 },
    }
    const after = buyTier(tensTier.id)(state)
    expect(after.owned[tensTier.id]).toBe(16)
    expect(after.purchaseLevels[tensTier.id]).toBe(3)
    expect(after.everUnlockedTierIds?.[thousandsTier.id]).not.toBe(true)
  })
})

// ─── buyTierQuantity ─────────────────────────────────────────────────────────

describe('buyTierQuantity', () => {
  it('is a same-reference no-op while production is frozen', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD * 2)
    expect(buyTierQuantity(tensTier.id, 8)(state)).toBe(state)
  })

  it('buys the full requested quantity when affordable and within the same block', () => {
    const state = withMoney(createInitialGameState(), 10000)
    // tensTier (baseCost 1000) level 1: fixed per-unit cost = 1000
    const after = buyTierQuantity(tensTier.id, 8)(state)
    expect(after.owned[tensTier.id]).toBe(8)
    expect(after.purchased[tensTier.id]).toBe(8)
    expect(after.resources[MONEY_ID]).toBe(10000 - 1000 * 8)
  })

  it('costs more in total to complete a level once blockSize has grown, at the same fixed per-unit price', () => {
    // Growing blockSize to 9 (last tier at level 101) means tensTier's level 1 now requires 9
    // purchases instead of 8 — at the same fixed per-unit price of 1000, that's 9000 total instead
    // of 8000.
    const state = withMoney(
      withPurchaseLevel(createInitialGameState(), lastTier.id, 101),
      10000
    )
    expect(getPurchaseBlockSize(state)).toBe(9)
    const after = buyTierQuantity(tensTier.id, 9)(state)
    expect(after.purchaseLevels[tensTier.id]).toBe(2) // level completed
    expect(after.resources[MONEY_ID]).toBe(10000 - 9000) // 9 units × $1000/unit = $9000
  })

  it('caps the purchase at the block boundary even with unlimited funds', () => {
    const state = withMoney(
      withPurchaseLevelProgress(createInitialGameState(), tensTier.id, 5),
      1_000_000
    )
    const after = buyTierQuantity(tensTier.id, 10)(state)
    // Only 3 more fit in the current level (5 already done, block size 8) — completes the level.
    expect(after.purchased[tensTier.id]).toBe(3)
    expect(after.purchaseLevels[tensTier.id]).toBe(2)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
  })

  it('stops early when funds run out partway through', () => {
    const state = withMoney(createInitialGameState(), 3000) // affords 3 at the fixed per-unit cost of 1000
    const after = buyTierQuantity(tensTier.id, 10)(state)
    expect(after.purchased[tensTier.id]).toBe(3)
    expect(after.resources[MONEY_ID]).toBe(0)
  })

  it('returns the same state object for a locked tier', () => {
    const state = createInitialGameState()
    expect(buyTierQuantity(thousandsTier.id, 10)(state)).toBe(state)
  })

  it('returns the same state object for an unknown tier ID', () => {
    const state = createInitialGameState()
    expect(buyTierQuantity('does_not_exist', 10)(state)).toBe(state)
  })

  it('returns the same state object as a no-op for a zero or negative quantity', () => {
    const state = withMoney(createInitialGameState(), 1000)
    expect(buyTierQuantity(tensTier.id, 0)(state)).toBe(state)
    expect(buyTierQuantity(tensTier.id, -5)(state)).toBe(state)
  })

  it('falls back to 0 levelProgress when purchaseLevelProgress is missing from state entirely', () => {
    const state = {
      resources: { [MONEY_ID]: 3000 },
      owned: {},
      purchased: {},
      everUnlockedTierIds: {},
      purchaseLevels: {},
    }
    const after = buyTierQuantity(tensTier.id, 3)(state)
    expect(after.owned[tensTier.id]).toBe(3)
  })
})

describe('buyTierQuantity (property-based)', () => {
  it('never leaves the cost resource negative, regardless of starting money or requested quantity', () => {
    fc.assert(
      fc.property(
        fc.double({ min: 0, max: 1e12, noNaN: true }),
        fc.integer({ min: 0, max: 1000 }),
        (money, quantity) => {
          const state = withMoney(createInitialGameState(), money)
          const after = buyTierQuantity(tensTier.id, quantity)(state)
          expect(after.resources[MONEY_ID]).toBeGreaterThanOrEqual(0)
        }
      ),
      { numRuns: 200 }
    )
  })
})

// ─── tickGame ────────────────────────────────────────────────────────────────

describe('tickGame', () => {
  it('produces Bytes from Kilobytes generators over a full 1s tick', () => {
    const state = withOwned(createInitialGameState(), tensTier.id, 5)
    const after = tickGame(1)(state)
    // 5 generators × 1 full 1s tick = +5 Bytes
    expect(bytesOf(after)).toBe(
      bytesOf(state) + 5
    )
    expect(after.owned[BYTES_ID]).toBeUndefined()
  })

  it('mirrors Kilobyte Byte production into Bits so MoneyHero / Prestige keep moving', () => {
    // Regression: #430 redirected tier01 onto BYTES_ID; without a Bits mirror, MoneyHero
    // (resources.base) and Prestige stayed frozen despite Factory production.
    const state = withOwned(createInitialGameState(), tensTier.id, 5)
    const after = tickGame(1)(state)
    expect(bytesOf(after)).toBe(bytesOf(state) + 5)
    expect(after.resources[MONEY_ID]).toBe(state.resources[MONEY_ID] + 5 * BITS_PER_BYTE)
    expect(formatMoneyBalance(after.resources[MONEY_ID])).not.toBe(
      formatMoneyBalance(state.resources[MONEY_ID]),
    )
  })

  it('produces nothing when no generators are owned', () => {
    const state = createInitialGameState()
    const after = tickGame(1)(state)
    expect(after.resources[MONEY_ID]).toBe(state.resources[MONEY_ID])
  })

  it('keeps an owned tier visible for compatibility without recording it', () => {
    // Bootstrap owned generators on the 3rd tier directly (simulating an already-unlocked tier),
    // with thousandsTier (2nd tier) starting at 0 owned and not yet flagged. The 3rd tier's own
    // production credits thousandsTier's owned/resources (producesResourceId chains down one
    // tier at a time) — once that first delivery lands, thousandsTier's live "owned > 0" unlock
    // condition is satisfied for the first time, purely via production, with no buyTier call at all.
    const megabytesTier = TIER_DEFINITIONS[2]
    const state = withOwned(createInitialGameState(), megabytesTier.id, 5)
    expect(state.owned[thousandsTier.id]).toBe(0)
    expect(state.everUnlockedTierIds[thousandsTier.id]).toBe(false)
    const after = tickGame(getTierBaseTickSpeedSeconds(megabytesTier.id))(state)
    expect(after.owned[thousandsTier.id]).toBeGreaterThan(0)
    expect(after.everUnlockedTierIds[thousandsTier.id]).toBe(false)
  })

  it('freezes production once Money reaches PURGE_THRESHOLD while measuring Dividend time', () => {
    // 'Remind me later' still counts the unclaimed wait until earned, so seed it as earned: nothing left to track.
    const base = withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 5)
    const state = detectAchievements({ ...base, achievements: { ...base.achievements, earned: { ...base.achievements.earned, remindMeLater: true } } })
    expect(tickGame(1)(state)).toEqual({
      ...state, purge: { ...state.purge, dividend: { ...state.purge.dividend, cycleSeconds: 1 } },
    })
  })

  it('does not immediately auto-prestige at PURGE_THRESHOLD if Auto-Prestige was just bought (attempt budget starts at 0, not yet crossed 1)', () => {
    const state = withAutoPurge(withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 5))
    const after = tickGame(1)(state)
    expect(after.purge.count).toBe(0)
    expect(after.resources[MONEY_ID]).toBe(PURGE_THRESHOLD)
    expect(after.autoPurgeAttemptBudget).toBeCloseTo(1 / 1000)
  })

  it('does not freeze production at PURGE_THRESHOLD when DeGoogol is unlocked', () => {
    const state = { ...withOverflowMode(withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 5)), autoPurgeEnabled: false }
    const after = tickGame(1)(state)
    expect(after).not.toBe(state)
    expect(after.resources[MONEY_ID]).toBeGreaterThanOrEqual(PURGE_THRESHOLD)
  })

  it('automatically purges in DeGoogol mode when Auto-Prestige budget crosses 1 at PURGE_THRESHOLD', () => {
    const state = withPurgeCount(
      withAutoPurgeBudget(
        withAutoPurge(withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 5)),
        1,
      ),
      100,
    )
    const after = tickGame(0)(state)
    expect(after.purge.count).toBe(101)
  })

  it('automatically purges the instant its attempt budget crosses 1, once Money is at PURGE_THRESHOLD', () => {
    const state = withAutoPurgeBudget(
      withAutoPurge(withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 5)),
      0.9995 // + the level-1 rate (1/1000) crosses 1 this tick
    )
    const after = tickGame(1)(state)
    expect(after.purge.count).toBe(1)
    expect(after.resources[MONEY_ID]).toBe(1)
    expect(after.owned[tensTier.id]).toBe(0)
    expect(after.autoPurgeAttemptBudget).toBe(0)
  })

  it('does not accumulate or fire the Auto-Prestige attempt budget while paused (autoPurgeEnabled false), even at PURGE_THRESHOLD', () => {
    const paused = withAutoPurgeEnabled(
      withAutoPurgeBudget(
        withAutoPurge(withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 5)),
        0.9995
      ),
      false
    )
    // 'Remind me later' is earned, so the unclaimed-Purge wait is no longer tracked (which would change the state).
    const state = detectAchievements({ ...paused, achievements: { ...paused.achievements, earned: { ...paused.achievements.earned, remindMeLater: true } } })
    const after = tickGame(1)(state)
    expect(after).toEqual({
      ...state, purge: { ...state.purge, dividend: { ...state.purge.dividend, cycleSeconds: 1 } },
    }) // only the independently measured Dividend clock advances
    expect(after.purge.count).toBe(0)
    expect(after.autoPurgeAttemptBudget).toBe(0.9995)
  })

  it('does not accumulate the Auto-Prestige attempt budget during ordinary play while paused', () => {
    const state = withAutoPurgeEnabled(withAutoPurge(createInitialGameState()), false)
    const after = tickGame(1)(state)
    expect(after.autoPurgeAttemptBudget).toBe(0)
  })

  it('resumes accumulating/firing the Auto-Prestige attempt budget once re-enabled', () => {
    const paused = withAutoPurgeEnabled(
      withAutoPurgeBudget(
        withAutoPurge(withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 5)),
        0.9995
      ),
      false
    )
    const resumed = setAutoPurgeEnabled(true)(paused)
    const after = tickGame(1)(resumed)
    expect(after.purge.count).toBe(1)
  })

  it('keeps banking the Auto-Prestige attempt budget tick after tick while frozen, without firing early', () => {
    let state = withAutoPurge(withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 5))
    for (let i = 0; i < 512; i++) state = tickGame(1)(state)
    // 512 ticks at the base rate (1/1024) accumulates to 0.5 — still frozen, not yet fired.
    expect(state.purge.count).toBe(0)
    expect(state.autoPurgeAttemptBudget).toBeCloseTo(0.5)
    for (let i = 0; i < 512; i++) state = tickGame(1)(state)
    // Another 512 ticks crosses the 1.0 threshold — fires now, exactly once.
    expect(state.purge.count).toBe(1)
    expect(state.resources[MONEY_ID]).toBe(1)
  })

  it('accumulates the Auto-Prestige attempt budget during ordinary (non-frozen) play too, not only once frozen', () => {
    const state = withAutoPurge(createInitialGameState())
    const after = tickGame(1)(state)
    expect(after.autoPurgeAttemptBudget).toBeCloseTo(1 / 1000)
  })

  it('falls back to 0 attempt budget when autoPurgeAttemptBudget is missing from state entirely (frozen branch)', () => {
    const state = omit(
      withAutoPurge(withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 5)),
      'autoPurgeAttemptBudget'
    )
    const after = tickGame(1)(state)
    expect(after.autoPurgeAttemptBudget).toBeCloseTo(1 / 1000)
  })

  it('falls back to 0 attempt budget when autoPurgeAttemptBudget is missing from state entirely (non-frozen accumulation)', () => {
    const state = omit(withAutoPurge(createInitialGameState()), 'autoPurgeAttemptBudget')
    const after = tickGame(1)(state)
    expect(after.autoPurgeAttemptBudget).toBeCloseTo(1 / 1000)
  })

  it('accumulates the Auto-Prestige attempt budget when autoPurgeEnabled is missing from state entirely (defaults to active)', () => {
    const state = omit(withAutoPurge(createInitialGameState()), 'autoPurgeEnabled')
    const after = tickGame(1)(state)
    expect(after.autoPurgeAttemptBudget).toBeCloseTo(1 / 1000)
  })

  it('lets an unlocked autobuyer buy when autobuyersEnabled is missing from state entirely (defaults to active)', () => {
    const state = omit(withMoney(withAutobuyer(createInitialGameState(), tensTier.id, 1), 10000), 'autobuyersEnabled')
    const after = tickGame(1)(state)
    expect(after.owned[tensTier.id]).toBeGreaterThan(0)
  })

  it('lets an active tier tickspeed autobuyer upgrade when tierTickspeedAutobuyerEnabled is missing from state entirely (defaults to active)', () => {
    const state = omit(
      withResource(withTierTickspeedAutobuyer(unlockedLastTierState(), lastTier.id), lastTier.id, 11),
      'tierTickspeedAutobuyerEnabled'
    )
    const after = tickGame(1)(withReadyIntervalBudgets(state))
    expect(after.tickspeedLevels[lastTier.id]).toBe(2)
  })

  it('lets the global tickspeed autobuyer upgrade when autoGlobalTickspeedEnabled is missing from state entirely (defaults to active)', () => {
    const state = omit(
      withBytes(withAutoGlobalTickspeed(withPurchaseLevel(createInitialGameState(), tensTier.id, 2)), 1000),
      'autoGlobalTickspeedEnabled'
    )
    const after = tickGame(1)(state)
    expect(after.globalTickspeedMultiplier).toBe(1)
  })

  it('lets Auto Scale Up trigger automatically when autoScaleUpEnabled is missing from state entirely (defaults to active)', () => {
    const state = omit(
      withAutoScaleUp(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 4)),
      'autoScaleUpEnabled'
    )
    const after = tickGame(1)(withReadyIntervalBudgets(state))
    expect(after.scaleUpCount).toBe(1)
  })

  it('applies no Scale Up production bonus (falls back to 0) when scaleUpCount is missing from state entirely', () => {
    const state = omit(withOwned(createInitialGameState(), tensTier.id, 1), 'scaleUpCount')
    const after = tickGame(2)(state)
    expect(bytesOf(after)).toBeGreaterThan(bytesOf(state))
  })

  it('scales production with elapsed time', () => {
    const state = withOwned(createInitialGameState(), tensTier.id, 1)
    const after = tickGame(3)(state) // 3 full 1s ticks
    expect(bytesOf(after)).toBe(bytesOf(state) + 3)
  })

  it('still delivers a 1s-tickspeed tier\'s production on the 10th tick despite fractional elapsedSeconds floating-point drift', () => {
    // Summing 0.1 ten times lands on 0.9999999999999999 in IEEE-754, not exactly 1 — matching a
    // live tick loop accumulating fractional elapsedSeconds. Without the epsilon tolerance in
    // tickGame's ticksElapsed calculation, this would delay delivery to an 11th tick instead of
    // firing on the 10th, as it does at a coarser (e.g. 1-tick-per-second) granularity.
    let state = withOwned(createInitialGameState(), tensTier.id, 1)
    for (let i = 0; i < 10; i++) state = tickGame(0.1)(state)
    expect(state.resources[MONEY_ID]).toBe(1 + BITS_PER_BYTE) // 1 tick's worth of Byte production, on the 1-Bit start
  })

  it('does not apply the Prestige Points production-speed bonus until it has been unlocked', () => {
    const base = withOwned(createInitialGameState(), tensTier.id, 1)
    const boosted = withPrestigePoints(base, 100) // Unspent PP does not count as completed Purges.
    expect(bytesOf(tickGame(1)(boosted))).toBe(bytesOf(base) + 1)
  })

  it('applies the Purge-count production-speed bonus once unlocked', () => {
    const base = withOwned(createInitialGameState(), tensTier.id, 1)
    const boosted = withPrestigeSpeedBonusUnlocked(base) // 100 Purges → ×11
    expect(bytesOf(tickGame(1)(boosted))).toBe(bytesOf(base) + 11)
  })

  it('floors a fractional Prestige Points production multiplier instead of crediting a fraction', () => {
    const base = withOwned(createInitialGameState(), tensTier.id, 1)
    // 23 Purges → ×3.3; the credited production is still a whole number of Bytes.
    const boosted = withPrestigeSpeedBonusUnlocked(base, 23)
    const after = tickGame(1)(boosted)
    expect(bytesOf(after)).toBe(bytesOf(base) + 3) // floor(3.3) = 3
  })

  it('does not lose a whole Byte to rounding at an exact Purge bonus boundary', () => {
    const base = withOwned(createInitialGameState(), tensTier.id, 45)
    const boosted = withPrestigeSpeedBonusUnlocked(base, 4)
    expect(bytesOf(tickGame(1)(boosted))).toBe(bytesOf(base) + 63)
  })

  it('multiplies production by the Scale Up multiplier', () => {
    const base = withOwned(createInitialGameState(), tensTier.id, 5)
    const sped = withScaleUpCount(base, 2) // ×4
    const after = tickGame(1)(sped)
    expect(bytesOf(after)).toBe(bytesOf(base) + 20) // 5 × 4
  })

  it('stacks the Scale Up multiplier with the Purge-count speed bonus', () => {
    const base = withOwned(createInitialGameState(), tensTier.id, 10)
    // ×2 (Scale Up) × ×11 (100 Purges) = ×22
    const state = withScaleUpCount(
      withPrestigeSpeedBonusUnlocked(base), 1
    )
    const after = tickGame(1)(state)
    expect(bytesOf(after)).toBe(bytesOf(base) + 220) // 10 × 22
  })

  it('Megabytes generators produce Kilobytes resource and owned generators once its 2s base tickspeed accumulates, banking fractional sub-second ticks along the way', () => {
    let state = withOwned(
      withOwned(createInitialGameState(), tensTier.id, 10),
      thousandsTier.id, 2
    )
    // Megabytes' base tickspeed is 2s — nineteen 0.1s ticks (the live game's real 10Hz cadence)
    // only accumulate toward that, they don't produce yet.
    for (let i = 0; i < 19; i++) {
      state = tickGame(0.1)(state)
      expect(state.resources[tensTier.id]).toBe(0)
    }
    expect(state.owned[tensTier.id]).toBe(10)
    // The 20th 0.1s tick crosses the 2s threshold and delivers one tick's worth (owned × 1).
    state = tickGame(0.1)(state)
    expect(state.resources[tensTier.id]).toBe(2)
    expect(state.owned[tensTier.id]).toBe(12) // 10 initial + 2 produced
  })

  it('a tier further down the line banks fractional sub-second ticks the same way', () => {
    const millionsTier = TIER_DEFINITIONS[2]
    let state = withOwned(
      withOwned(createInitialGameState(), thousandsTier.id, 10), // unlocks Gigabytes
      millionsTier.id, 5
    )
    // Gigabytes' base tickspeed is 3s — the first 29 sub-second ticks only accumulate toward that
    // threshold, no production yet.
    for (let i = 0; i < 29; i++) {
      state = tickGame(0.1)(state)
      expect(state.resources[thousandsTier.id]).toBe(0)
    }
    // The 30th tick crosses the 3s threshold and delivers exactly one tick's worth (owned × 1).
    state = tickGame(0.1)(state)
    expect(state.resources[thousandsTier.id]).toBe(5)
  })

  it('counts XP milestones in powers of ten of Bytes, not Bits', () => {
    expect(getXpMilestoneExponent(7)).toBe(0) // < 1 Byte
    expect(getXpMilestoneExponent(8)).toBe(0) // 1 Byte
    expect(getXpMilestoneExponent(80)).toBe(1) // 10 Bytes
    expect(getXpMilestoneExponent(79)).toBe(0) // 9.875 Bytes (would be exponent 1 in Bits)
    expect(getXpMilestoneExponent(8000)).toBe(3) // 1000 Bytes
  })

  it('awards XP when money crosses a power-of-10 milestone', () => {
    const state = {
      ...createInitialGameState(),
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 95 },
      purge: { xp: 0, points: 0, count: 0, highestMilestone: 1 },
    }
    const after = tickGame(0)({
      ...state,
      resources: { ...state.resources, [MONEY_ID]: 1000 },
    })
    expect(after.purge.xp).toBeGreaterThan(0)
  })

  it('does not reduce xp or highestMilestone when money is below the watermark exponent (e.g. just after spending it)', () => {
    // owned: 0 so no production changes money across the tick — isolates the
    // currentMilestone <= highestMilestone guard: money's exponent (1, for 50) is now below the
    // watermark (2), which without the guard would compute a negative XP delta and regress
    // highestMilestone.
    const state = {
      ...createInitialGameState(),
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 50 },
      purge: { xp: 10, points: 0, count: 0, highestMilestone: 2 },
    }
    const after = tickGame(1)(state)
    expect(after.purge.xp).toBe(10)
    expect(after.purge.highestMilestone).toBe(2)
  })

  it('an unlocked-but-not-upgraded autobuyer (level 0) already buys 1 full level per tick', () => {
    const state = withAutobuyer(
      withMoney(createInitialGameState(), 8000),
      tensTier.id,
      0
    )
    const after = tickGame(1)(state)
    // Level 0 = 1 purchase attempt per tick (the flat baseline rate); each attempt buys one whole
    // level (8 blocks at 1000 each).
    expect(after.owned[tensTier.id]).toBe(8)
    expect(after.purchased[tensTier.id]).toBe(8)
    expect(after.purchaseLevels[tensTier.id]).toBe(2)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
  })

  it('the tickspeed multiplier level has no effect on purchase-attempt frequency — every unlocked level buys exactly 1 level per tick', () => {
    const runTicks = (level, ticks) => {
      let result = withAutobuyer(withMoney(createInitialGameState(), 1e60), tensTier.id, level)
      for (let i = 0; i < ticks; i++) result = tickGame(1)(result)
      return result
    }
    // Purchase-attempt rate is now flat regardless of tickspeed level — level 1 and level 2 both
    // fire exactly 1 attempt/tick, 10 levels (80 blocks) over 10 ticks (the level 2+ production
    // bonus is covered separately, see the production-multiplier tests below).
    expect(runTicks(1, 10).purchased[tensTier.id]).toBe(80)
    expect(runTicks(2, 10).purchased[tensTier.id]).toBe(80)
  })

  it('scales the autobuyer attempt budget by elapsedSeconds, so real-world purchase cadence is unaffected by tick granularity', () => {
    const oneSecondTick = withAutobuyer(withMoney(createInitialGameState(), 10000), tensTier.id, 1)
    const tenTenthSecondTicks = withAutobuyer(withMoney(createInitialGameState(), 10000), tensTier.id, 1)
    // A single elapsedSeconds=1 call vs. ten elapsedSeconds=0.1 calls (10x more often, as at a
    // 10Hz tick rate) must reach the same real-world purchase count after 1 real second.
    let tenTicksResult = tenTenthSecondTicks
    for (let i = 0; i < 10; i++) tenTicksResult = tickGame(0.1)(tenTicksResult)
    expect(tenTicksResult.purchased[tensTier.id]).toBe(tickGame(1)(oneSecondTick).purchased[tensTier.id])
  })

  it('autobuyer does not purchase when funds are insufficient', () => {
    const state = withAutobuyer(
      withMoney(createInitialGameState(), 0),
      tensTier.id
    )
    const after = tickGame(1)(state)
    expect(after.owned[tensTier.id]).toBe(0)
  })

  it('an autobuyer buys one full level per attempt, ignoring the batch size argument and Buy max', () => {
    const state = withAutobuyer(withMoney(createInitialGameState(), 90000), tensTier.id)
    const after = tickGame(1, 10)(state)
    expect(after.purchased[tensTier.id]).toBe(8)
    expect(after.owned[tensTier.id]).toBe(8)
  })

  it('an autobuyer never buys a partial level from a clean slate when the whole level is unaffordable', () => {
    const state = withAutobuyer(createInitialGameState(), tensTier.id)
    const after = tickGame(1)(withMoney(state, 7999))
    expect(after.purchased[tensTier.id]).toBe(0)
    expect(after.resources[MONEY_ID]).toBe(7999)
  })

  it('an autobuyer completes a partly bought level when the rest of it is fully affordable', () => {
    const state = withAutobuyer(withMoney(withPurchaseLevelProgress(createInitialGameState(), tensTier.id, 3), 5000), tensTier.id)
    const after = tickGame(1)(state)
    expect(after.purchased[tensTier.id]).toBe(5)
    expect(after.purchaseLevels[tensTier.id]).toBe(2)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
  })

  it('an autobuyer does not buy a partial remainder of a started level when it is not fully affordable', () => {
    const state = withAutobuyer(withMoney(withPurchaseLevelProgress(createInitialGameState(), tensTier.id, 3), 4999), tensTier.id)
    const after = tickGame(1)(state)
    expect(after.purchased[tensTier.id]).toBe(0)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(3)
  })

  const withBulkSpeed = (state, extra) => ({
    ...state,
    autobuyerIntervalLevels: { ...state.autobuyerIntervalLevels, [tensTier.id]: getAutobuyerIntervalMaxLevel(tensTier.id) + extra },
  })

  it('past the interval floor the autobuyer buys 2**extra full levels in one attempt when affordable', () => {
    const state = withBulkSpeed(withAutobuyer(withMoney(createInitialGameState(), 1e60), tensTier.id), 2)
    const after = tickGame(0.011)(state)
    expect(after.purchaseLevels[tensTier.id]).toBe(1 + 4)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
  })

  it('bulk speed falls back to a single level when only one level is affordable', () => {
    const state = withBulkSpeed(withAutobuyer(withMoney(createInitialGameState(), 10000), tensTier.id), 2)
    const after = tickGame(0.011)(state)
    expect(after.purchased[tensTier.id]).toBe(8)
    expect(after.purchaseLevels[tensTier.id]).toBe(2)
  })

  it('bulk speed is only an upper limit: with 2-3 levels affordable it buys exactly those, not one or four', () => {
    const state = withBulkSpeed(withAutobuyer(withMoney(createInitialGameState(), 1e6), tensTier.id), 2) // levels 1-3 cost 8e3 + 8e4 + 8e5 = 8.9e5
    const after = tickGame(0.011)(state)
    expect(after.purchaseLevels[tensTier.id]).toBeGreaterThan(2)
    expect(after.purchaseLevels[tensTier.id]).toBeLessThan(5)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
  })

  it('bulk speed only buys whole levels from a clean slate — partial progress completes the rest of the level', () => {
    const state = withBulkSpeed(
      withAutobuyer(withMoney(withPurchaseLevelProgress(createInitialGameState(), tensTier.id, 3), 1e60), tensTier.id),
      2,
    )
    const after = tickGame(0.011)(state)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
    expect(after.purchaseLevels[tensTier.id]).toBe(2)
  })

  it('when multiple autobuyers compete for the same money and both have owned units, the lower tier is bought first', () => {
    // $8,000,000 affords exactly 1 Megabyte level (8 × $1,000,000). Kilobytes at purchase
    // level 3 costs 8 × $100,000 = $800,000, so if Kilobytes buys first the remainder cannot
    // afford Megabytes. tickGame(2) gives both autobuyers a chance (KB interval 1s, MB 2s).
    const state = withAutobuyer(
      withAutobuyer(
        withMoney(
          withOwned(
            withEverUnlockedTierIds(
              withPurchaseLevel(withOwned(createInitialGameState(), tensTier.id, 16), tensTier.id, 3),
              thousandsTier.id,
              true,
            ),
            thousandsTier.id,
            1,
          ),
          8_000_000
        ),
        tensTier.id
      ),
      thousandsTier.id
    )
    const after = tickGame(2)(state)
    expect(after.purchased[tensTier.id]).toBe(8)
    expect(after.purchased[thousandsTier.id]).toBe(0)
  })

  it.each([
    { earned: false, dailyPriority: false, emptyTierWins: false },
    { earned: true, dailyPriority: false, emptyTierWins: true },
    { earned: false, dailyPriority: true, emptyTierWins: true },
  ])('uses zero-owned priority with achievement $earned or fixed Daily rules $dailyPriority', ({ earned, dailyPriority, emptyTierWins }) => {
    // Same $8,000,000 / 1 Megabyte-level budget as the both-owned case, but Megabytes has
    // never been owned. Zero-owned priority lets Megabytes spend the pool ahead of Kilobytes.
    const state = withAutobuyer(
      withAutobuyer(
        withMoney(
          // Predecessor needs 2 completed levels (purchaseLevels 3) for the recorded tier to re-reveal.
          withEverUnlockedTierIds(
            withPurchaseLevel(withOwned(createInitialGameState(), tensTier.id, 16), tensTier.id, 3),
            thousandsTier.id,
            true,
          ),
          8_000_000
        ),
        tensTier.id
      ),
      thousandsTier.id
    )
    const after = tickGame(2, undefined, { zeroOwnedAutobuyerPriority: dailyPriority })({
      ...state,
      achievements: { ...state.achievements, earned: earned ? { jumpTheQueue: true } : {} },
    })
    expect(after.purchased[thousandsTier.id]).toBe(emptyTierWins ? 8 : 0)
    expect(after.purchased[tensTier.id]).toBe(emptyTierWins ? 0 : 8)
  })

  it('automatically upgrades a tier\'s tickspeed multiplier once per tick once its tier tickspeed autobuyer is bought, with no autobuyer unlock required', () => {
    // The last tier (index 9) has the cheapest tickspeed base (10), so level 1 → 2 costs a
    // testable 10^1 = 10 — the tickspeed cost ladder is otherwise astronomically large for
    // earlier tiers (see getTickspeedMultiplierBaseCost). Zero money so the ordinary autobuyer
    // tier-purchase step (which competes for money) can't interfere; withOwned marks the tier as
    // already-unlocked (isTierUnlocked) without needing the full prerequisite chain.
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    const state = withMoney(
      withResource(
        withTierTickspeedAutobuyer(withOwned(createInitialGameState(), lastTier.id, 1), lastTier.id),
        lastTier.id,
        11
      ),
      0
    )
    expect(state.autobuyers[lastTier.id]).toBeNull()
    const after = tickGame(1)(withReadyIntervalBudgets(state))
    expect(after.tickspeedLevels[lastTier.id]).toBe(2)
    // The last tier spends its full cost (11 → 1).
    expect(after.resources[lastTier.id]).toBe(1)
  })

  it('does not auto-upgrade a tier\'s tickspeed multiplier without its tier tickspeed autobuyer bought, even though the autobuyer itself is unlocked', () => {
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    const state = withMoney(
      withResource(
        withAutobuyer(withOwned(createInitialGameState(), lastTier.id, 1), lastTier.id, 1),
        lastTier.id,
        101
      ),
      0
    )
    const after = tickGame(1)(state)
    expect(after.tickspeedLevels[lastTier.id]).toBe(1)
    expect(after.resources[lastTier.id]).toBe(101)
  })

  it('does not auto-upgrade a tier\'s tickspeed multiplier without its tier tickspeed autobuyer bought, even when the autobuyer itself was never unlocked either', () => {
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    const state = withResource(
      withOwned(createInitialGameState(), lastTier.id, 1),
      lastTier.id,
      1000
    )
    const after = tickGame(1)(state)
    expect(after.autobuyers[lastTier.id]).toBeNull()
    expect(after.tickspeedLevels[lastTier.id]).toBe(1)
    expect(after.resources[lastTier.id]).toBe(1000)
  })

  it('auto-upgrade is a no-op when the tier cannot yet afford the next level', () => {
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    const state = withTierTickspeedAutobuyer(withOwned(createInitialGameState(), lastTier.id, 1), lastTier.id)
    const after = tickGame(1)(state)
    expect(after.tickspeedLevels[lastTier.id]).toBe(1)
  })

  it('never auto-consumes XP for the last tier — once XP-unlocked its tier tickspeed autobuyer keeps driving the ordinary resource-funded upgrade', () => {
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    let state = createInitialGameState()
    state = withLastTierTickspeedXpUnlocked(state)
    state = withTierTickspeedAutobuyer(state, lastTier.id)
    state = withResource(withOwned(state, lastTier.id, 11), lastTier.id, 11)
    state = withOwned(state, thousandsTier.id, 30)
    state = withResource(state, thousandsTier.id, 30)
    state = withMoney(state, 5)
    state = withXP(state, 50)

    const after = tickGame(1)(withReadyIntervalBudgets(state))
    expect(after.lastTierXpConsumed).toBe(0)
    expect(after.purge.xp).toBe(50)
    expect(after.owned[thousandsTier.id]).toBe(30)
    expect(after.tickspeedLevels[lastTier.id]).toBe(2)
    expect(after.resources[lastTier.id]).toBe(1)
  })

  it('regression: before the last tier is XP-unlocked, its tier tickspeed autobuyer still drives the ordinary buyTickspeedMultiplier auto-upgrade, untouched by the XP-consumption branch', () => {
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    let state = createInitialGameState()
    state = withOwned(state, lastTier.id, 1) // below the block-size threshold, so not XP-unlocked
    state = withResource(state, lastTier.id, 11)
    state = withTierTickspeedAutobuyer(state, lastTier.id)
    state = withXP(state, 50)
    state = withMoney(state, 0)
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(false)

    const after = tickGame(1)(withReadyIntervalBudgets(state))
    expect(after.tickspeedLevels[lastTier.id]).toBe(2)
    expect(after.purge.xp).toBe(50)
    expect(after.lastTierXpConsumed).toBe(0)
  })

  it('does not scale a single delivery\'s amount by the tickspeed multiplier — it speeds up delivery frequency instead', () => {
    // Level 3 → ×1.21 (see getTickspeedProductionMultiplier), so this tier's effective tickspeed
    // period shrinks from the base 1s to 1/1.21s. Passing exactly that shrunk period as
    // elapsedSeconds triggers exactly one delivery — confirming it's still just `owned` (10), not
    // owned × 1.21 (12): the multiplier no longer inflates the delivered amount, only how soon the
    // next one arrives. Zero money so the autobuyer purchase step (which would otherwise buy
    // another unit and change `owned` before production is calculated) can't interfere.
    const tickspeedMultiplier = getTickspeedProductionMultiplier(3)
    const state = withMoney(
      withTickspeedLevel(withOwned(createInitialGameState(), tensTier.id, 10), tensTier.id, 3),
      0
    )
    const after = tickGame(1 / tickspeedMultiplier)(state)
    expect(bytesOf(after)).toBe(10)
  })

  it('fires more delivery ticks within a fixed elapsed window at a higher tickspeed level, without changing the per-tick amount', () => {
    // Over a fixed 1000-second window, the baseline (level 1, 1s period) delivers 1000 batches of
    // 10 = 10000 total; level 3 (×1.21 speed — 10% per level, see TICKSPEED_PRODUCTION_STEP)
    // delivers floor(1000 × 1.21) = 1210 batches of the same 10 each = 12100 total — the same
    // economy bonus arrived at via more (not bigger) deliveries.
    const baseline = withMoney(withOwned(createInitialGameState(), tensTier.id, 10), 0)
    expect(bytesOf(tickGame(1000)(baseline))).toBe(10000)

    const sped = withMoney(
      withTickspeedLevel(withOwned(createInitialGameState(), tensTier.id, 10), tensTier.id, 3),
      0
    )
    expect(bytesOf(tickGame(1000)(sped))).toBe(12100)
  })

  it('speeds up every tier\'s delivery frequency at once via the global tickspeed multiplier, without changing the per-tick amount', () => {
    // Global level 10 = 9 regular 1% levels compounded, then the level-10 milestone at 10%
    // instead of 1% (see getGlobalTickspeedProductionMultiplier) — 1.01^9 * 1.10 ≈ ×1.2031, the
    // same frequency-scaling effect as the per-tier multiplier above, applied uniformly to every
    // tier at once, no per-tier tickspeed level involved here at all. Over a 100-second window
    // against tensTier's 1s base period: baseline delivers floor(100/1) = 100 batches of 10 = 1000,
    // while floor(100 × 1.2031 / 1) = 120 batches of 10 = 1200.
    const state = withMoney(
      withGlobalTickspeedMultiplier(withOwned(createInitialGameState(), tensTier.id, 10), 10),
      0
    )
    const after = tickGame(100)(state)
    expect(bytesOf(after)).toBe(1100)
  })

  it('stacks the global tickspeed multiplier multiplicatively with the per-tier tickspeed multiplier — both speed up the same delivery frequency together', () => {
    // Per-tier level 2 → ×1.1 (10% per level), global level 10 → 1.01^10 ≈ ×1.1046 →
    // combined ≈ ×1.2151, not simply additive. Over a 100-second window against tensTier's 1s
    // base period: floor(100 × 1.2151 / 1) = 121 batches of 10 each = 1210.
    const state = withGlobalTickspeedMultiplier(
      withMoney(
        withTickspeedLevel(withOwned(createInitialGameState(), tensTier.id, 10), tensTier.id, 2),
        0
      ),
      10
    )
    const after = tickGame(100)(state)
    expect(bytesOf(after)).toBe(1210)
  })

  it('automatically triggers Scale Up when Auto Scale Up is bought and the first tier is eligible', () => {
    const firstTier = TIER_DEFINITIONS[0]
    const state = withAutoScaleUp(
      withPurchaseLevel(createInitialGameState(), firstTier.id, 4) // 3 completed levels
    )
    const after = tickGame(1)(withReadyIntervalBudgets(state))
    expect(after.scaleUpCount).toBe(1)
    expect(after.purchaseLevels[firstTier.id]).toBe(1)
  })

  it('claims a Scale Up at 3 completed final-tier levels, leaving the Overclock minimum at 5 completed', () => {
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    const state = withAutoScaleUp(withPurchaseLevel({
      ...createInitialGameState(),
      scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1,
      scaleUpCount: TIER_DEFINITIONS.length - 1,
    }, lastTier.id, 4)) // 3 completed levels — meets the first Scale Up's requirement
    const after = tickGame(1)(withReadyIntervalBudgets(state))
    expect(after.scaleUpCount).toBe(TIER_DEFINITIONS.length)
    expect(after.purchaseLevels[lastTier.id]).toBe(1)
    expect(getScaleUpRequirement(after)).toBe(6)
    expect(getOverclockRequirement(after)).toBe(5)
  })

  it('does not trigger Scale Up automatically when the first tier is not yet eligible', () => {
    const firstTier = TIER_DEFINITIONS[0]
    const state = withAutoScaleUp(
      withPurchaseLevel(createInitialGameState(), firstTier.id, 2)
    )
    const after = tickGame(1)(state)
    expect(after.scaleUpCount).toBe(0)
  })

  it('does not trigger Scale Up automatically without Auto Scale Up bought', () => {
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    const state = withPurchased(createInitialGameState(), lastTier.id, 10)
    const after = tickGame(1)(state)
    expect(after.scaleUpCount).toBe(0)
  })

  it('does not trigger Scale Up automatically while Auto Scale Up is paused (autoScaleUpEnabled false), even when eligible', () => {
    const firstTier = TIER_DEFINITIONS[0]
    const state = withAutoScaleUpEnabled(
      withAutoScaleUp(withPurchaseLevel(createInitialGameState(), firstTier.id, 4)),
      false
    )
    const after = tickGame(1)(state)
    expect(after.scaleUpCount).toBe(0)
  })

  it('resumes triggering Scale Up automatically once Auto Scale Up is re-enabled', () => {
    const firstTier = TIER_DEFINITIONS[0]
    const paused = withAutoScaleUpEnabled(
      withAutoScaleUp(withPurchaseLevel(createInitialGameState(), firstTier.id, 4)),
      false
    )
    const resumed = setAutoScaleUpEnabled(true)(paused)
    const after = tickGame(1)(withReadyIntervalBudgets(resumed))
    expect(after.scaleUpCount).toBe(1)
  })

  it('automatically upgrades the global tickspeed multiplier when the Tickspeed Autobuyer is bought and it is affordable', () => {
    const state = withAutoGlobalTickspeed(
      withBytes(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2), 1000)
    )
    const after = tickGame(1)(state)
    expect(after.globalTickspeedMultiplier).toBe(1)
  })

  it('does not upgrade the global tickspeed multiplier automatically without enough Bytes', () => {
    const state = withAutoGlobalTickspeed(
      withBytes(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2), 999)
    )
    const after = tickGame(1)(state)
    expect(after.globalTickspeedMultiplier).toBeNull()
  })

  it('does not upgrade the global tickspeed multiplier automatically without the Tickspeed Autobuyer bought', () => {
    const state = withBytes(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2), 1000)
    const after = tickGame(1)(state)
    expect(after.globalTickspeedMultiplier).toBeNull()
  })

  it('does not upgrade the global tickspeed multiplier automatically while the Tickspeed Autobuyer is paused (autoGlobalTickspeedEnabled false)', () => {
    const state = withAutoGlobalTickspeedEnabled(
      withAutoGlobalTickspeed(withBytes(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2), 1000)),
      false
    )
    const after = tickGame(1)(state)
    expect(after.globalTickspeedMultiplier).toBeNull()
  })

  it('resumes automatically upgrading the global tickspeed multiplier once the Tickspeed Autobuyer is re-enabled', () => {
    const paused = withAutoGlobalTickspeedEnabled(
      withAutoGlobalTickspeed(withBytes(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2), 1000)),
      false
    )
    const resumed = setAutoGlobalTickspeedEnabled(true)(paused)
    const after = tickGame(1)(resumed)
    expect(after.globalTickspeedMultiplier).toBe(1)
  })

  it('Single buy mode: an autobuyer attempt buys one unit (same interval), Level mode finishes the whole level', () => {
    const state = withAutobuyer(withMoney(createInitialGameState(), 1e12), tensTier.id)
    const startLevel = state.purchaseLevels?.[tensTier.id] ?? 1
    const level = tickGame(1, Number.MAX_SAFE_INTEGER)(state)
    const single = tickGame(1, boostEngine.AUTOBUYER_UNIT_BATCH)(state)
    expect(level.purchaseLevels[tensTier.id]).toBeGreaterThan(startLevel)
    expect(single.purchaseLevelProgress[tensTier.id]).toBe(1)
    expect(single.purchaseLevels[tensTier.id]).toBe(startLevel)
  })

  it('Single buy mode: an unaffordable attempt buys nothing and keeps the attempt budget banked', () => {
    const state = withAutobuyer(withMoney(createInitialGameState(), 0), tensTier.id)
    const after = tickGame(1, boostEngine.AUTOBUYER_UNIT_BATCH)(state)
    expect(after.owned[tensTier.id]).toBe(0)
    expect(after.autobuyerAttemptBudgets[tensTier.id]).toBeGreaterThanOrEqual(1 - 1e-9)
  })

  it('does not purchase automatically while a tier\'s autobuyer is paused (autobuyersEnabled false), even when affordable', () => {
    const state = withAutobuyerEnabled(
      withAutobuyer(withMoney(createInitialGameState(), 10000), tensTier.id),
      tensTier.id,
      false
    )
    const after = tickGame(1)(state)
    expect(after.owned[tensTier.id]).toBe(0)
    // Treated exactly like "never unlocked" for automation purposes — the attempt budget stops
    // accumulating too, not just the purchase itself.
    expect(after.autobuyerAttemptBudgets[tensTier.id]).toBe(0)
  })

  it('resumes purchasing automatically once a paused tier\'s autobuyer is re-enabled', () => {
    const paused = withAutobuyerEnabled(
      withAutobuyer(withMoney(createInitialGameState(), 10000), tensTier.id),
      tensTier.id,
      false
    )
    const resumed = setAutobuyerEnabled(tensTier.id, true)(paused)
    const after = tickGame(1)(resumed)
    expect(after.owned[tensTier.id]).toBe(8)
  })

  it('pausing one tier\'s autobuyer does not affect a different tier\'s autobuyer', () => {
    const state = withAutobuyerEnabled(
      withAutobuyer(
        withAutobuyer(withMoney(withOwned(createInitialGameState(), thousandsTier.id, 1), 20_000_000), tensTier.id),
        thousandsTier.id
      ),
      tensTier.id,
      false
    )
    // Tier 2's autobuyer fires every 2 s at base, so bank one attempt up front.
    state.autobuyerAttemptBudgets = { ...state.autobuyerAttemptBudgets, [thousandsTier.id]: 1 }
    const after = tickGame(1)(state)
    expect(after.owned[tensTier.id]).toBe(0)
    expect(after.owned[thousandsTier.id]).toBeGreaterThan(1)
  })

  it('does not upgrade a tier\'s own tickspeed multiplier automatically while its tier tickspeed autobuyer is paused (tierTickspeedAutobuyerEnabled false)', () => {
    const tier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 2]
    const state = withTierTickspeedAutobuyerEnabled(
      withTierTickspeedAutobuyer(
        withResource(withOwned(createInitialGameState(), tier.id, 1), tier.id, 101),
        tier.id
      ),
      tier.id,
      false
    )
    const after = tickGame(1)(state)
    expect(after.tickspeedLevels[tier.id]).toBe(1)
  })

  it('resumes automatically upgrading a tier\'s own tickspeed multiplier once its tier tickspeed autobuyer is re-enabled', () => {
    const tier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 2]
    const paused = withTierTickspeedAutobuyerEnabled(
      withTierTickspeedAutobuyer(
        withResource(withOwned(createInitialGameState(), tier.id, 1), tier.id, 101),
        tier.id
      ),
      tier.id,
      false
    )
    const resumed = setTierTickspeedAutobuyerEnabled(tier.id, true)(paused)
    const after = tickGame(1)(withReadyIntervalBudgets(resumed))
    expect(after.tickspeedLevels[tier.id]).toBe(2)
  })

  it('pausing one tier\'s tier tickspeed autobuyer does not affect a different tier\'s', () => {
    const tierA = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 2]
    const tierB = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 3]
    const state = withTierTickspeedAutobuyerEnabled(
      withTierTickspeedAutobuyer(
        withTierTickspeedAutobuyer(
          withResource(
            withResource(withOwned(withOwned(createInitialGameState(), tierA.id, 1), tierB.id, 1), tierA.id, 101),
            tierB.id,
            1001
          ),
          tierA.id
        ),
        tierB.id
      ),
      tierA.id,
      false
    )
    const after = tickGame(1)(withReadyIntervalBudgets(state))
    expect(after.tickspeedLevels[tierA.id]).toBe(1)
    expect(after.tickspeedLevels[tierB.id]).toBe(2)
  })

  it('never corrupts the second-to-last tier\'s owned/resources into NaN even once the last tier\'s XP multiplier overflows to Infinity', () => {
    // Regression test for MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS: without the safety floor in
    // getEffectiveTierTickSpeedSeconds, an overflowed (Infinity) multiplier divides the period down
    // to exactly 0, which turns ticksElapsed into Infinity and the accumulator update into
    // `Infinity * 0 = NaN` — permanently zeroing the produced tier's owned/resources every tick from
    // then on (clampNonNegative treats non-finite values as 0).
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    const secondToLastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 2]
    const state = withOwned(
      withLastTierXpConsumed(withLastTierTickspeedXpUnlocked(createInitialGameState()), 1_000_000),
      lastTier.id,
      50
    )
    const after = tickGame(getTierBaseTickSpeedSeconds(lastTier.id))(state)
    expect(Number.isNaN(after.owned[secondToLastTier.id])).toBe(false)
    expect(Number.isNaN(after.resources[secondToLastTier.id])).toBe(false)
    expect(after.owned[secondToLastTier.id]).toBeGreaterThan(0)
    // A second tick should keep producing normally rather than staying stuck at a corrupted value.
    const afterTwice = tickGame(getTierBaseTickSpeedSeconds(lastTier.id))(after)
    expect(afterTwice.owned[secondToLastTier.id]).toBeGreaterThan(after.owned[secondToLastTier.id])
  })
})

// ─── getOfflineEffectiveSeconds ──────────────────────────────────────────────

describe('getOfflineEffectiveSeconds', () => {
  it('runs at 100% speed at or below the full-speed threshold', () => {
    expect(getOfflineEffectiveSeconds(300)).toBe(300)
    expect(getOfflineEffectiveSeconds(OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS)).toBe(
      OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS
    )
  })

  it('scales the entire elapsed duration down to 50% once past the full-speed threshold', () => {
    expect(getOfflineEffectiveSeconds(1000)).toBe(500)
  })

  it('floors a fractional result once past the threshold', () => {
    expect(getOfflineEffectiveSeconds(1001)).toBe(500) // 500.5 → 500
  })

  it('caps real elapsed time at MAX_OFFLINE_SECONDS before scaling', () => {
    expect(getOfflineEffectiveSeconds(MAX_OFFLINE_SECONDS * 10)).toBe(
      Math.floor(MAX_OFFLINE_SECONDS * 0.5)
    )
  })

  it('treats negative input as 0', () => {
    expect(getOfflineEffectiveSeconds(-50)).toBe(0)
  })

  it('caps at a smaller per-save cap when given one', () => {
    expect(getOfflineEffectiveSeconds(MAX_OFFLINE_SECONDS, 4 * 3600)).toBe(2 * 3600)
    expect(getOfflineRewardBonusSeconds(MAX_OFFLINE_SECONDS, 4 * 3600)).toBe(2 * 3600)
  })
})

describe('Autobuyer Jump Start', () => {
  const id = TIER_DEFINITIONS[0].id
  const firstCost = getTierCost(TIER_DEFINITIONS[0], 1)
  const update = seconds => tickGame(seconds, boostEngine.AUTOBUYER_UNIT_BATCH)
  const starting = (balance = 1e8, points = 20) => {
    const initial = createInitialGameState()
    return {
      ...initial,
      resources: { ...initial.resources, [MONEY_ID]: balance },
      autobuyers: { ...initial.autobuyers, [id]: 1 },
      purge: { ...initial.purge, count: 1, points },
    }
  }
  const buy = boostEngine.buyAutobuyerJumpStart

  it('costs 20 PP once, changes no production clock, and survives restarting the Factory', () => {
    const state = starting()
    const owned = buy(state)
    expect(owned.autobuyerJumpStartUnlocked).toBe(true)
    expect(owned.purge.points).toBe(0)
    expect(owned.tierProductionAccumulators).toBe(state.tierProductionAccumulators)
    expect(owned.purchased).toBe(state.purchased)
    expect(buy(owned)).toBe(owned)
    const poor = starting(1e8, 19)
    expect(buy(poor)).toBe(poor)
    expect(boostEngine.restartPurge(owned).autobuyerJumpStartUnlocked).toBe(true)
  })

  it('buys exactly one even in level mode, pays full price, then waits a full interval', () => {
    const input = buy(starting())
    expect(update(0.1)(starting()).purchased[id]).toBe(0)
    const funded = tickGame(0.1)(input)
    expect(funded.purchased[id]).toBe(1)
    expect(funded.resources[MONEY_ID]).toBe(input.resources[MONEY_ID] - firstCost)
    expect(funded.autobuyerAttemptBudgets[id]).toBe(0)
    const almost = update(0.99)(funded)
    expect(almost.purchased[id]).toBe(1)
    expect(update(0.01)(almost).purchased[id]).toBe(2)
  })

  it('waits for funds and does not spend banked attempts on the second buy immediately', () => {
    const broke = update(4)(buy(starting(0)))
    expect(broke.purchased[id]).toBe(0)
    const after = update(0.1)({ ...broke, resources: { ...broke.resources, [MONEY_ID]: 1e8 } })
    expect(after.purchased[id]).toBe(1)
    expect(after.autobuyerAttemptBudgets[id]).toBe(0)
  })

  it('does not affect disabled autobuyers, isolated runs, or a tier already bought by hand', () => {
    const live = buy(starting())
    expect(update(0.1)({ ...live, autobuyersEnabled: { ...live.autobuyersEnabled, [id]: false } }).purchased[id]).toBe(0)
    expect(update(0.1)({ ...live, runLevers: {} }).purchased[id]).toBe(0)
    expect(update(0.1)(buyTier(id)(live)).purchased[id]).toBe(1)
  })

  it('applies independently when a later tier unlocks', () => {
    const live = buy(starting())
    const later = TIER_DEFINITIONS[1]
    const prepared = {
      ...live,
      autobuyers: { ...live.autobuyers, [later.id]: 1 },
      purchased: { ...live.purchased, [id]: 1 },
      everUnlockedTierIds: { ...live.everUnlockedTierIds, [later.id]: true },
    }
    expect(update(0.1)(prepared).purchased[later.id]).toBe(0)
    const revealed = { ...prepared, purchaseLevels: { ...prepared.purchaseLevels, [id]: 3 } }
    const first = update(0.1)(revealed)
    expect(first.purchased[later.id]).toBe(1)
    expect(first.purchased[id]).toBe(1)
    expect(update(1.9)(first).purchased[later.id]).toBe(1)
    expect(update(2)(first).purchased[later.id]).toBe(2)
  })

  it('uses the same first-buy rule during offline progress', () => {
    const live = buy(starting())
    expect(applyOfflineProgress(1, boostEngine.AUTOBUYER_UNIT_BATCH)(live).purchased[id]).toBe(1)
    expect(applyOfflineProgress(2, boostEngine.AUTOBUYER_UNIT_BATCH)(live).purchased[id]).toBe(2)
  })
})

describe('Cache Warm', () => {
  const kb = TIER_DEFINITIONS[0].id
  const blockSize = DEFAULT_PURCHASE_BLOCK_SIZE

  it('buyCacheWarm spends 20 PP once, completing KB level 1 immediately; no-ops when unaffordable or owned', () => {
    const state = withPrestigePoints(createInitialGameState(), CACHE_WARM_UNLOCK_COST + 5)
    const after = buyCacheWarm(state)
    expect(after.cacheWarmUnlocked).toBe(true)
    expect(after.purge.points).toBe(5)
    expect(after.purchaseLevels[kb]).toBe(2)
    expect(after.owned[kb]).toBe(blockSize)
    expect(after.resources[MONEY_ID]).toBe(state.resources[MONEY_ID])
    expect(buyCacheWarm(after)).toBe(after)
    const poor = withPrestigePoints(createInitialGameState(), CACHE_WARM_UNLOCK_COST - 1)
    expect(buyCacheWarm(poor)).toBe(poor)
  })

  it('tops up a partly bought level 1 and leaves a tier past level 1 alone', () => {
    const base = { ...createInitialGameState(), cacheWarmUnlocked: true }
    const partial = { ...base, owned: { ...base.owned, [kb]: 3 }, purchased: { ...base.purchased, [kb]: 3 }, purchaseLevelProgress: { ...base.purchaseLevelProgress, [kb]: 3 } }
    const warmed = applyCacheWarm(partial)
    expect(warmed.owned[kb]).toBe(blockSize)
    expect(warmed.purchaseLevels[kb]).toBe(2)
    expect(warmed.purchaseLevelProgress[kb]).toBe(0)
    expect(applyCacheWarm(warmed)).toBe(warmed)
    expect(applyCacheWarm(createInitialGameState())).toEqual(createInitialGameState())
  })

  it('completes the target tier\'s level 1 for free, revealing it', () => {
    const tier02 = TIER_DEFINITIONS[1].id
    const twoPools = withIntro({ ...createInitialGameState(), cacheWarmUnlocked: true }, { capacity: 8 * 1024 ** 2 })
    expect(getCacheWarmTier(createInitialGameState()).id).toBe(kb) // only pool 1 live
    expect(getCacheWarmTier(twoPools).id).toBe(tier02)
    expect(isTierUnlocked(twoPools)(TIER_DEFINITIONS[1])).toBe(false)
    const warmed = applyCacheWarm(twoPools)
    expect(warmed.purchaseLevels[tier02]).toBe(2)
    expect(warmed.owned[tier02]).toBe(blockSize)
    expect(warmed.purchaseLevels[kb]).toBe(1)
    expect(warmed.resources[MONEY_ID]).toBe(twoPools.resources[MONEY_ID])
    expect(isTierUnlocked(warmed)(TIER_DEFINITIONS[1])).toBe(true)
  })

  it('follows the highest pool live by Capacity, even with no disks there and an earlier pool incomplete', () => {
    // 4 TiB of Capacity makes the TB pool (4) live; no disks anywhere → Terabytes, not Kilobytes/Gigabytes.
    const state = withIntro({ ...createInitialGameState(), cacheWarmUnlocked: true }, { capacity: 8 * 1024 ** 4 })
    expect(getVisibleStoragePoolCount(state)).toBe(4)
    expect(getCacheWarmTier(state).id).toBe(TIER_DEFINITIONS[3].id)
    expect(getCacheWarmTier(withIntro(state, { capacity: 8 * 1024 ** 3 })).id).toBe(TIER_DEFINITIONS[2].id)
  })

  it('re-applies after Scale Up and Overclock, and a refused one stays a same-reference no-op', () => {
    const owned = { ...createInitialGameState(), cacheWarmUnlocked: true }
    expect(scaleUpGame(owned)).toBe(owned)
    expect(overclockGame(owned)).toBe(owned)
    const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id
    const ready = { ...owned, purchaseLevels: { ...owned.purchaseLevels, [kb]: 10, [lastTier]: 9 }, owned: { ...owned.owned, [kb]: 99 } }
    for (const reset of [scaleUpGame, overclockGame]) {
      const after = reset(ready)
      expect(after).not.toBe(ready)
      expect(after.purchaseLevels[kb]).toBe(2)
      expect(after.owned[kb]).toBe(blockSize)
    }
  })

  it('applies after every Purge and Reboot, keeping the unlock', () => {
    const owned = { ...createInitialGameState(), cacheWarmUnlocked: true }
    const purged = purgeGame({ ...owned, resources: { ...owned.resources, [MONEY_ID]: PURGE_THRESHOLD } })
    expect(purged.cacheWarmUnlocked).toBe(true)
    expect(purged.purchaseLevels[kb]).toBe(2)
    const rebooted = eraGame({ ...owned, purge: { ...owned.purge, points: ERA_ELIGIBILITY_PP } })
    expect(rebooted.purchaseLevels[kb]).toBe(2)
  })
})

describe('Sleep mode cap', () => {
  it('starts at 4h and adds 4h per level up to the 24h ceiling', () => {
    const state = createInitialGameState()
    expect(getMaxOfflineSeconds(state)).toBe(4 * 3600)
    expect([1, 2, 3, 4, 5].map(level => getMaxOfflineSeconds({ ...state, sleepModeCapLevel: level }) / 3600))
      .toEqual([8, 12, 16, 20, 24])
    expect(getMaxOfflineSeconds({ ...state, sleepModeCapLevel: 99 })).toBe(MAX_OFFLINE_SECONDS)
  })

  it('costs 4, 40, 400, 4,000, 40,000 PP and stops at the last level', () => {
    let state = withPrestigePoints(createInitialGameState(), 44444)
    for (const cost of [4, 40, 400, 4000, 40000]) {
      expect(getSleepModeCapUpgradeCost(getSleepModeCapLevel(state))).toBe(cost)
      const before = state.purge.points
      state = buySleepModeCapUpgrade(state)
      expect(state.purge.points).toBe(before - cost)
    }
    expect(state.sleepModeCapLevel).toBe(5)
    expect(state.purge.points).toBe(0)
    const rich = withPrestigePoints(state, 1e9)
    expect(buySleepModeCapUpgrade(rich)).toBe(rich)
    const poor = withPrestigePoints(createInitialGameState(), 3)
    expect(buySleepModeCapUpgrade(poor)).toBe(poor)
  })

  it('a 24h absence simulates 2h at the base 4h cap and 12h at the max level (50% speed)', () => {
    const state = createInitialGameState()
    expect(getOfflineEffectiveSeconds(MAX_OFFLINE_SECONDS, getMaxOfflineSeconds(state))).toBe(7200)
    expect(getOfflineEffectiveSeconds(MAX_OFFLINE_SECONDS, getMaxOfflineSeconds({ ...state, sleepModeCapLevel: 5 }))).toBe(43200)
  })
})

// ─── applyOfflineProgress ─────────────────────────────────────────────────────

describe('offline rewarded-video bonus', () => {
  it('owes the other half of a reduced-speed absence, capped like the catch-up itself', () => {
    expect(getOfflineRewardBonusSeconds(1000)).toBe(500)
    expect(getOfflineRewardBonusSeconds(1001)).toBe(1001 - getOfflineEffectiveSeconds(1001))
    expect(getOfflineRewardBonusSeconds(MAX_OFFLINE_SECONDS * 3)).toBe(MAX_OFFLINE_SECONDS / 2)
  })

  it('owes nothing for a short absence that already ran at full speed', () => {
    expect(getOfflineRewardBonusSeconds(100)).toBe(0)
    const state = withOwned(createInitialGameState(), tensTier.id, 5)
    expect(applyOfflineRewardBonus(100)(state)).toBe(state)
  })

  it('makes 50% catch-up + bonus equal the full absence at 100% speed', () => {
    const state = withOwned(createInitialGameState(), tensTier.id, 5)
    const topped = applyOfflineRewardBonus(1000)(applyOfflineProgress(1000)(state))
    // 1000 simulated seconds × 5 generators of tensTier (1s tickspeed) = +5000 Bytes
    expect(bytesOf(topped)).toBe(bytesOf(state) + 5000)
  })
})

describe('applyOfflineProgress', () => {
  it('produces resources at 100% speed for a gap at or below the full-speed threshold', () => {
    const state = withOwned(createInitialGameState(), tensTier.id, 5)
    const after = applyOfflineProgress(100)(state) // 100s real, below threshold → 100 simulated seconds
    // tensTier's own 1s tickspeed fits 100 full periods into 100 simulated seconds: 5 generators ×
    // 100 periods = +500 Bytes
    expect(bytesOf(after)).toBe(bytesOf(state) + 500)
  })

  it('produces resources for 50% of the elapsed real time once past the full-speed threshold', () => {
    const state = withOwned(createInitialGameState(), tensTier.id, 5)
    const after = applyOfflineProgress(1000)(state) // 1000s real, past threshold → 500 simulated seconds
    // tensTier's own 1s tickspeed fits 500 full periods into 500 simulated seconds: 5 generators ×
    // 500 periods = +2500 Bytes
    expect(bytesOf(after)).toBe(bytesOf(state) + 2500)
  })

  it('is a no-op for a gap too short to register a single simulated second', () => {
    const state = withOwned(createInitialGameState(), tensTier.id, 5)
    const after = applyOfflineProgress(0.5)(state) // below threshold, at 100% speed → floors to 0
    expect(after).toBe(state)
  })

  it('runs an active autobuyer across each simulated second, not just once', () => {
    const state = withAutobuyer(withMoney(createInitialGameState(), 1e95), tensTier.id, 2)
    const after = applyOfflineProgress(20)(state) // 20s real, below threshold → 20 simulated seconds/ticks
    // The autobuyer attempt rate is flat (1/tick) regardless of tickspeed level (see tickGame) —
    // Each tick buys at most one whole level (8 blocks); level prices escalate steeply, so the
    // balance — not the 20 attempts — bounds the count. Many more than one level proves the
    // per-second loop ran, and only whole levels are ever bought.
    expect(after.purchased[tensTier.id]).toBeGreaterThan(8)
    expect(after.purchased[tensTier.id] % 8).toBe(0)
    expect(after.purchased[tensTier.id]).toBeLessThanOrEqual(160)
  })
})

// ─── formatOfflineDuration ────────────────────────────────────────────────────

describe('formatOfflineDuration', () => {
  it('formats seconds-only durations', () => {
    expect(formatOfflineDuration(45)).toBe('45s')
  })

  it('formats minutes and seconds', () => {
    expect(formatOfflineDuration(90)).toBe('1m 30s')
  })

  it('formats hours and minutes, omitting seconds', () => {
    expect(formatOfflineDuration(3725)).toBe('1h 2m')
  })

  it('formats an exact hour with 0 minutes rather than dropping to the minutes-only branch', () => {
    expect(formatOfflineDuration(3600)).toBe('1h 0m')
  })

  it('formats an exact minute with 0 seconds rather than dropping to the seconds-only branch', () => {
    expect(formatOfflineDuration(60)).toBe('1m 0s')
  })

  it('clamps negative input to 0s', () => {
    expect(formatOfflineDuration(-10)).toBe('0s')
  })
})

// ─── buyAutobuyer ────────────────────────────────────────────────────────────

// The last tier (index 9) has the cheapest tickspeed base (10 — see
// getTickspeedMultiplierBaseCost), keeping its unlock/level-up costs (10, 100, 1000, …) testable;
// earlier tiers' costs are astronomically large by design (e.g. the first tier's unlock alone
// costs 10^10 PP). withOwned marks it as already-unlocked (isTierUnlocked) without needing the
// full prerequisite chain up from tier01.
const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
const unlockedLastTierState = () => withOwned(createInitialGameState(), lastTier.id, 1)

describe('buyTickspeedMultiplier', () => {
  const ninthTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 2]
  const unlockedNinthTierState = () => withOwned(createInitialGameState(), ninthTier.id, 1)

  it('last tier: level 1 → 2 requires 10 owned and spends the full 10, with no autobuyer unlock', () => {
    const state = withResource(unlockedLastTierState(), lastTier.id, 10)
    expect(state.autobuyers[lastTier.id]).toBeNull()
    const after = buyTickspeedMultiplier(lastTier.id)(state)
    expect(after.tickspeedLevels[lastTier.id]).toBe(2)
    expect(after.resources[lastTier.id]).toBe(0)
    expect(after.owned[lastTier.id]).toBe(0)
  })

  it('last tier: level 2 → 3 requires 100 owned and spends the full 100', () => {
    const state = withResource(withTickspeedLevel(unlockedLastTierState(), lastTier.id, 2), lastTier.id, 100)
    const after = buyTickspeedMultiplier(lastTier.id)(state)
    expect(after.tickspeedLevels[lastTier.id]).toBe(3)
    expect(after.resources[lastTier.id]).toBe(0)
  })

  it('last tier: refuses below the full requirement', () => {
    const state = withResource(withTickspeedLevel(unlockedLastTierState(), lastTier.id, 2), lastTier.id, 99)
    expect(buyTickspeedMultiplier(lastTier.id)(state)).toBe(state)
  })

  it('returns the same state for a tier that is not itself unlocked yet', () => {
    const state = withResource(createInitialGameState(), thousandsTier.id, 1000)
    expect(buyTickspeedMultiplier(thousandsTier.id)(state)).toBe(state)
  })

  it('other tiers: deducts the full cost (base 100 for the 9th tier), keeping 1 generator', () => {
    const state = withResource(unlockedNinthTierState(), ninthTier.id, 101)
    const after = buyTickspeedMultiplier(ninthTier.id)(state)
    expect(after.tickspeedLevels[ninthTier.id]).toBe(2)
    expect(after.resources[ninthTier.id]).toBe(1)
    expect(after.owned[ninthTier.id]).toBe(1)
  })

  it('other tiers: refuses when paying the cost would leave zero generators', () => {
    const state = withResource(unlockedNinthTierState(), ninthTier.id, 100)
    expect(buyTickspeedMultiplier(ninthTier.id)(state)).toBe(state)
  })

  it('returns the same state when the tier\'s own resource is insufficient', () => {
    const state = withResource(unlockedLastTierState(), lastTier.id, 5)
    expect(buyTickspeedMultiplier(lastTier.id)(state)).toBe(state)
  })

  it('refuses to level up once production is frozen at PURGE_THRESHOLD, even with plenty of the tier\'s own resource', () => {
    const state = withMoney(
      withResource(unlockedLastTierState(), lastTier.id, 11),
      PURGE_THRESHOLD
    )
    expect(buyTickspeedMultiplier(lastTier.id)(state)).toBe(state)
  })

  it('returns the same state for an unknown tier ID', () => {
    const state = withMoney(createInitialGameState(), 100)
    expect(buyTickspeedMultiplier('does_not_exist')(state)).toBe(state)
  })

  it('still works for the last tier while its XP tickspeed is unlocked (the XP upgrade is separate)', () => {
    const state = withResource(
      withLastTierTickspeedXpUnlocked(unlockedLastTierState()),
      lastTier.id,
      1_000
    )
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(true)
    const after = buyTickspeedMultiplier(lastTier.id)(state)
    expect(after.tickspeedLevels[lastTier.id]).toBe(2)
    expect(after.resources[lastTier.id]).toBe(990)
  })

  it('falls back to level 1 (baseline) when tickspeedLevels is missing from state entirely, upgrading to level 2', () => {
    const state = omit(withResource(unlockedLastTierState(), lastTier.id, 11), 'tickspeedLevels')
    const after = buyTickspeedMultiplier(lastTier.id)(state)
    expect(after.tickspeedLevels[lastTier.id]).toBe(2)
  })
})

describe('getTickspeedMultiplierSpend / getTickspeedMultiplierRequirement', () => {
  it('last tier spends its full cost like every tier', () => {
    expect(getTickspeedMultiplierRequirement(lastTier.id, 3)).toBe(100) // may spend down to exactly 0
    expect(getTickspeedMultiplierSpend(lastTier.id, 3)).toBe(100)
  })

  it('other tiers spend the full cost and require cost + 1', () => {
    const ninth = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 2]
    expect(getTickspeedMultiplierSpend(ninth.id, 2)).toBe(100)
    expect(getTickspeedMultiplierRequirement(ninth.id, 2)).toBe(101)
  })
})

// ─── buyGlobalTickspeedMultiplier ───────────────────────────────────────────────

describe('isGlobalTickspeedMultiplierUnlocked', () => {
  it('is false below the first 1,000 Bytes without reveal history', () => {
    expect(isGlobalTickspeedMultiplierUnlocked(createInitialGameState())).toBe(false)
  })

  it('reveals at precisely 1,000 Bytes, independent of completed KB levels', () => {
    const state = withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2)
    expect(isGlobalTickspeedMultiplierUnlocked(withMoney(state, 8000 - 1))).toBe(false)
    expect(isGlobalTickspeedMultiplierUnlocked(withBytes(createInitialGameState(), 1000))).toBe(true)
  })

  it('stays true once the multiplier is already active, even if the first tier is later reset', () => {
    const state = withGlobalTickspeedMultiplier(createInitialGameState(), 1)
    expect(isGlobalTickspeedMultiplierUnlocked(state)).toBe(true)
  })

  it('falls back to false when purchaseLevels/globalTickspeedMultiplier are missing from state entirely', () => {
    expect(isGlobalTickspeedMultiplierUnlocked({ owned: {} })).toBe(false)
  })
})

describe('buyGlobalTickspeedMultiplier', () => {
  it('spends 1,000 Bytes to activate and keeps the reveal after the balance drops', () => {
    const state = withBytes(createInitialGameState(), 1000)
    const after = buyGlobalTickspeedMultiplier(state)
    expect(after.globalTickspeedMultiplier).toBe(1)
    expect(bytesOf(after)).toBe(0)
    expect(after.guides.accelerateRevealed).toBe(true)
  })

  it('spends 8,000 Bits, and is a no-op one Bit short even if already revealed', () => {
    const base = createInitialGameState()
    const rich = withMoney(base, 9000)
    expect(buyGlobalTickspeedMultiplier(rich).resources[MONEY_ID]).toBe(1000)
    const short = { ...withMoney(base, 7999), guides: { ...base.guides, accelerateRevealed: true } }
    expect(buyGlobalTickspeedMultiplier(short)).toBe(short)
  })

  it('costs 10,000 Bytes for level 1 → 2, then 100,000 for level 2 → 3', () => {
    const state = withBytes(withGlobalTickspeedMultiplier(createInitialGameState(), 1), 10000)
    const after = buyGlobalTickspeedMultiplier(state)
    expect(after.globalTickspeedMultiplier).toBe(2)
    expect(bytesOf(after)).toBe(0)

    const state2 = withBytes(withGlobalTickspeedMultiplier(createInitialGameState(), 2), 100000)
    const after2 = buyGlobalTickspeedMultiplier(state2)
    expect(after2.globalTickspeedMultiplier).toBe(3)
    expect(bytesOf(after2)).toBe(0)
  })

  it('returns the same state when there is not enough Bytes to activate', () => {
    const state = withBytes(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2), 9)
    expect(buyGlobalTickspeedMultiplier(state)).toBe(state)
  })

  it('returns the same state when there is not enough Bytes to upgrade', () => {
    const state = withBytes(
      withGlobalTickspeedMultiplier(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 2), 1),
      99
    )
    expect(buyGlobalTickspeedMultiplier(state)).toBe(state)
  })

  it('stays purchasable even if the first tier is reset once the multiplier is already active', () => {
    const state = withBytes(withGlobalTickspeedMultiplier(createInitialGameState(), 1), 10000)
    const after = buyGlobalTickspeedMultiplier(state)
    expect(after.globalTickspeedMultiplier).toBe(2)
  })

  it('refuses to spend once production is frozen at PURGE_THRESHOLD', () => {
    const state = withPurchaseLevel(withMoney(createInitialGameState(), PURGE_THRESHOLD), TIER_DEFINITIONS[0].id, 2)
    expect(buyGlobalTickspeedMultiplier(state)).toBe(state)
  })

  it('returns the same state when Bytes are missing from state.resources entirely (falls back to 0, insufficient)', () => {
    const state = { resources: {}, purchaseLevels: { [TIER_DEFINITIONS[0].id]: 2 }, globalTickspeedMultiplier: null }
    expect(buyGlobalTickspeedMultiplier(state)).toBe(state)
  })
})

// ─── buyPrestigeDoublePp / getPrestigeDoublePpUpgradeCost ────────────────────

describe('getPrestigeDoublePpUpgradeCost', () => {
  it('costs 10 PP for the first upgrade', () => {
    expect(getPrestigeDoublePpUpgradeCost(0)).toBe(10)
  })

  it('costs 10^(level+1) PP for each subsequent level', () => {
    expect(getPrestigeDoublePpUpgradeCost(1)).toBe(100)
    expect(getPrestigeDoublePpUpgradeCost(2)).toBe(1_000)
  })
})

describe('getPrestigePowersPerPp / getPrestigePpPerPower', () => {
  it('halves powers-per-PP for the first six upgrades', () => {
    expect(getPrestigePowersPerPp(0)).toBe(64)
    expect(getPrestigePowersPerPp(1)).toBe(32)
    expect(getPrestigePowersPerPp(6)).toBe(1)
  })

  it('doubles PP-per-power after the sixth upgrade', () => {
    expect(getPrestigePpPerPower(6)).toBe(1)
    expect(getPrestigePpPerPower(7)).toBe(2)
    expect(getPrestigePpPerPower(8)).toBe(4)
  })
})

describe('buyPrestigeDoublePp', () => {
  it('spends the upgrade cost and increments prestigeDoublePpLevel', () => {
    const state = withPrestigePoints(createInitialGameState(), 10)
    const after = buyPrestigeDoublePp(state)
    expect(after.prestigeDoublePpLevel).toBe(1)
    expect(after.purge.points).toBe(0)
  })

  it('is a no-op without enough PP', () => {
    const state = withPrestigePoints(createInitialGameState(), 9)
    expect(buyPrestigeDoublePp(state)).toBe(state)
  })

  it('is not blocked by production freeze at PURGE_THRESHOLD', () => {
    const state = withMoney(withPrestigePoints(createInitialGameState(), 100), PURGE_THRESHOLD)
    const after = buyPrestigeDoublePp(state)
    expect(after.prestigeDoublePpLevel).toBe(1)
  })

  it('latches Compute Flops pageUnlocked so reveal survives spending 100 PP', () => {
    const state = withPrestigePoints({ ...createInitialGameState(), prestigeDoublePpLevel: 1 }, 100)
    expect(state.computeFlops.pageUnlocked).toBe(false)
    const after = buyPrestigeDoublePp(state)
    expect(after.computeFlops.pageUnlocked).toBe(true)
    expect(after.purge.points).toBe(0)
  })

  it('carries prestigeDoublePpLevel across prestige', () => {
    const state = withPrestigePoints(
      { ...withMoney(createInitialGameState(), PURGE_THRESHOLD), prestigeDoublePpLevel: 2 },
      0,
    )
    const after = purgeGame(state)
    expect(after.prestigeDoublePpLevel).toBe(2)
  })
})

// ─── purgeGame ────────────────────────────────────────────────────────────

describe('purgeGame', () => {
  it('does nothing when money < PURGE_THRESHOLD', () => {
    // PURGE_THRESHOLD - 1 rounds back to PURGE_THRESHOLD at this magnitude (float precision), so use a value
    // that's meaningfully smaller instead of relying on an off-by-one difference.
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD / 10)
    expect(purgeGame(state)).toBe(state)
  })

  it('does nothing when money is undefined or non-finite (corrupted save)', () => {
    const undefinedMoney = withMoney(createInitialGameState(), undefined)
    expect(purgeGame(undefinedMoney)).toBe(undefinedMoney)

    const nanMoney = withMoney(createInitialGameState(), NaN)
    expect(purgeGame(nanMoney)).toBe(nanMoney)
  })

  it('increments prestige count by 1', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD)
    const after = purgeGame(state)
    expect(after.purge.count).toBe(1)
  })

  it('appends a Prestige museum history entry and carries it across Scale Up', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD)
    const after = purgeGame(state)
    expect(after.prestigeMuseum.history).toHaveLength(1)
    expect(after.prestigeMuseum.history[0].purgeNumber).toBe(1)
    expect(after.prestigeMuseum.history[0].pointsAwarded).toBe(1)

    const firstTier = TIER_DEFINITIONS[0]
    const readyToScaleUp = {
      ...after,
      purchaseLevels: { ...after.purchaseLevels, [firstTier.id]: getScaleUpRequirement(after) },
      owned: { ...after.owned, [firstTier.id]: DEFAULT_PURCHASE_BLOCK_SIZE },
    }
    const sped = scaleUpGame(readyToScaleUp)
    expect(sped.prestigeMuseum.history).toHaveLength(1)
    expect(sped.prestigeMuseum.history[0].id).toBe(after.prestigeMuseum.history[0].id)
  })

  it('pins and unpins museum entries up to the pin cap', () => {
    const withHistory = {
      ...createInitialGameState(),
      prestigeMuseum: {
        history: [
          { id: 'a', at: 1, purgeNumber: 1, pointsAwarded: 1, moneyBits: 1 },
          { id: 'b', at: 2, purgeNumber: 2, pointsAwarded: 1, moneyBits: 1 },
        ],
        pinnedIds: [],
      },
    }
    const pinned = pinMuseumEntry('a')(withHistory)
    expect(pinned.prestigeMuseum.pinnedIds).toEqual(['a'])
    expect(unpinMuseumEntry('a')(pinned).prestigeMuseum.pinnedIds).toEqual([])
    expect(pinMuseumEntry('missing')(withHistory)).toBe(withHistory)
  })

  it('is a no-op re-pinning an already-pinned entry', () => {
    const withHistory = {
      ...createInitialGameState(),
      prestigeMuseum: {
        history: [{ id: 'a', at: 1, purgeNumber: 1, pointsAwarded: 1, moneyBits: 1 }],
        pinnedIds: ['a'],
      },
    }
    expect(pinMuseumEntry('a')(withHistory)).toBe(withHistory)
  })

  it('refuses to pin past MUSEUM_PIN_CAP, leaving state unchanged', () => {
    const history = Array.from({ length: 11 }, (_, i) => ({
      id: `entry${i}`,
      at: i,
      purgeNumber: i + 1,
      pointsAwarded: 1,
      moneyBits: 1,
    }))
    const pinnedIds = history.slice(0, MUSEUM_PIN_CAP).map(entry => entry.id)
    expect(pinnedIds).toHaveLength(MUSEUM_PIN_CAP)
    const atCap = {
      ...createInitialGameState(),
      prestigeMuseum: { history, pinnedIds },
    }
    const result = pinMuseumEntry('entry10')(atCap)
    expect(result).toBe(atCap)
    expect(result.prestigeMuseum.pinnedIds).toHaveLength(MUSEUM_PIN_CAP)
  })

  it('awards 1 Prestige Point at exactly PURGE_THRESHOLD', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD)
    const after = purgeGame(state)
    expect(after.purge.points).toBe(1)
  })

  it('holds the PP numerator at 100 powers until Overflow mode, then follows the actual powers', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD * 1e64)
    expect(purgeGame(state).purge.points).toBe(1)
    const overflow = { ...state, purge: { ...state.purge, unboundedUnlocked: true } }
    expect(purgeGame(overflow).purge.points).toBe(2) // floor(164 / 64)
  })

  it('awards 3 PP at Googol after one Compression (100 / 32)', () => {
    const state = { ...withMoney(createInitialGameState(), PURGE_THRESHOLD), prestigeDoublePpLevel: 1 }
    expect(purgeGame(state).purge.points).toBe(3)
  })

  it('adds newly-awarded points on top of any already-unspent points', () => {
    const state = withPrestigePoints(withMoney(createInitialGameState(), PURGE_THRESHOLD), 10)
    const after = purgeGame(state)
    expect(after.purge.points).toBe(11)
  })

  it('keeps an unlocked autobuyer permanently active across prestige, resetting the tier\'s tickspeed level to baseline (1)', () => {
    const state = withTickspeedLevel(
      withAutobuyer(
        withMoney(createInitialGameState(), PURGE_THRESHOLD),
        tensTier.id,
        1
      ),
      tensTier.id,
      3
    )
    const after = purgeGame(state)
    expect(after.autobuyers[tensTier.id]).not.toBeNull()
    expect(after.tickspeedLevels[tensTier.id]).toBe(1)
  })

  it('keeps era/eons/hyperscalerCount/eonsUpgrades/computeFlopsAutobuyers(Enabled) permanently, resetting only the attempt budget', () => {
    const flopId = COMPUTE_FLOPS_TIER_DEFINITIONS[0].id
    const state = {
      ...withMoney(createInitialGameState(), PURGE_THRESHOLD),
      era: { count: 2 },
      eons: { balance: 7 },
      hyperscalerCount: 4,
      eonsUpgrades: { someUpgrade: 3 },
      computeFlopsAutobuyers: { [flopId]: 1 },
      computeFlopsAutobuyersEnabled: { [flopId]: false },
      computeFlopsAutobuyerAttemptBudgets: { [flopId]: 0.5 },
    }
    const after = purgeGame(state)
    expect(after.era.count).toBe(2)
    expect(after.eons).toEqual({ balance: 7 })
    expect(after.hyperscalerCount).toBe(4)
    expect(after.eonsUpgrades).toEqual({ someUpgrade: 3 })
    expect(after.computeFlopsAutobuyers[flopId]).toBe(1)
    expect(after.computeFlopsAutobuyersEnabled[flopId]).toBe(false)
    expect(after.computeFlopsAutobuyerAttemptBudgets).toEqual(
      createInitialGameState().computeFlopsAutobuyerAttemptBudgets
    )
  })

  it('keeps the tier tickspeed autobuyer flag permanently across prestige', () => {
    const state = withTierTickspeedAutobuyer(
      withMoney(createInitialGameState(), PURGE_THRESHOLD),
      tensTier.id
    )
    const after = purgeGame(state)
    expect(after.tierTickspeedAutobuyer[tensTier.id]).toBe(true)
  })

  it('keeps a paused (disabled) per-tier autobuyer/tier tickspeed autobuyer permanently paused across prestige', () => {
    const state = withTierTickspeedAutobuyerEnabled(
      withAutobuyerEnabled(
        withTierTickspeedAutobuyer(
          withAutobuyer(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id),
          tensTier.id
        ),
        tensTier.id,
        false
      ),
      tensTier.id,
      false
    )
    const after = purgeGame(state)
    expect(after.autobuyersEnabled[tensTier.id]).toBe(false)
    expect(after.tierTickspeedAutobuyerEnabled[tensTier.id]).toBe(false)
  })

  it('keeps the Auto-Prestige level permanently across prestige', () => {
    const state = withAutoPurge(withMoney(createInitialGameState(), PURGE_THRESHOLD), 3)
    const after = purgeGame(state)
    expect(after.autoPurge).toBe(3)
  })

  it('resets the global tickspeed multiplier level to not-yet-bought across prestige, same as Scale Up', () => {
    const state = withGlobalTickspeedMultiplier(withMoney(createInitialGameState(), PURGE_THRESHOLD), 3)
    const after = purgeGame(state)
    expect(after.globalTickspeedMultiplier).toBeNull()
  })

  it('resets the Scale Up count to 0 across prestige', () => {
    const state = withScaleUpCount(
      withMoney(createInitialGameState(), PURGE_THRESHOLD), 3
    )
    const after = purgeGame(state)
    expect(after.scaleUpCount).toBe(0)
  })

  it('resets scaleUpTargetTierIndex to 0 across prestige, along with everUnlockedTierIds relocking the last tier', () => {
    const state = {
      ...withMoney(createInitialGameState(), PURGE_THRESHOLD),
      scaleUpTargetTierIndex: 5,
    }
    const after = purgeGame(state)
    expect(after.scaleUpTargetTierIndex).toBe(0)
  })

  it('resets the Overclock level across prestige, same as Scale Up', () => {
    const state = withOverclockLevel(
      withMoney(createInitialGameState(), PURGE_THRESHOLD), 3
    )
    const after = purgeGame(state)
    expect(after.overclockLastClaimCompletedLevels).toBeNull()
  })

  it('keeps the Auto Scale Up flag permanently across prestige', () => {
    const state = withAutoScaleUp(
      withMoney(createInitialGameState(), PURGE_THRESHOLD)
    )
    const after = purgeGame(state)
    expect(after.autoScaleUp).toBe(true)
  })

  it('keeps the Tickspeed Autobuyer flag permanently across prestige', () => {
    const state = withAutoGlobalTickspeed(
      withMoney(createInitialGameState(), PURGE_THRESHOLD)
    )
    const after = purgeGame(state)
    expect(after.autoGlobalTickspeed).toBe(true)
  })

  it('keeps a paused (disabled) global automation permanently paused across prestige, same as the parent unlock flag', () => {
    const state = withAutoPurgeEnabled(
        withAutoGlobalTickspeedEnabled(
          withAutoScaleUpEnabled(
            withAutoPurge(
                withAutoGlobalTickspeed(
                  withAutoScaleUp(withMoney(createInitialGameState(), PURGE_THRESHOLD))
                ),
                1
              ),
            false
          ),
          false
        ),
        false
      )
    const after = purgeGame(state)
    expect(after.autoScaleUpEnabled).toBe(false)
    expect(after.autoGlobalTickspeedEnabled).toBe(false)
    expect(after.autoPurgeEnabled).toBe(false)
  })

  it('resets the Auto-Prestige attempt budget to 0 on prestige', () => {
    const state = withAutoPurgeBudget(
      withAutoPurge(withMoney(createInitialGameState(), PURGE_THRESHOLD)),
      0.7
    )
    const after = purgeGame(state)
    expect(after.autoPurgeAttemptBudget).toBe(0)
  })

  it('resets XP to 0, a run-scoped currency unlike Prestige Points', () => {
    const state = withXP(withMoney(createInitialGameState(), PURGE_THRESHOLD), 7)
    const after = purgeGame(state)
    expect(after.purge.xp).toBe(0)
  })

  it('resets money to starting amount', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD + 99999)
    const after = purgeGame(state)
    expect(after.resources[MONEY_ID]).toBe(1)
  })

  it('resets all owned counts to 0, along with every tier\'s purchaseLevels/purchaseLevelProgress', () => {
    const state = withPurchaseLevelProgress(
      withPurchaseLevel(
        withOwned(
          withMoney(createInitialGameState(), PURGE_THRESHOLD),
          tensTier.id, 50
        ),
        tensTier.id, 5
      ),
      tensTier.id, 3
    )
    const after = purgeGame(state)
    TIER_DEFINITIONS.forEach(tier => {
      expect(after.owned[tier.id]).toBe(0)
      expect(after.purchaseLevels[tier.id]).toBe(1)
      expect(after.purchaseLevelProgress[tier.id]).toBe(0)
    })
    // Resetting the last tier's level also resets the (derived) block size back to the default.
    expect(getPurchaseBlockSize(after)).toBe(DEFAULT_PURCHASE_BLOCK_SIZE)
  })

  it('keeps an unlocked tier\'s autobuyer flag active across prestige', () => {
    const state = withAutobuyer(
      withMoney(createInitialGameState(), PURGE_THRESHOLD),
      tensTier.id, 1
    )
    const after = purgeGame(state)
    expect(after.autobuyers[tensTier.id]).not.toBeNull()
  })

  it('resets a tier\'s tickspeed level back to the baseline (1) on prestige', () => {
    const state = withTickspeedLevel(
      withMoney(createInitialGameState(), PURGE_THRESHOLD),
      tensTier.id, 3
    )
    const after = purgeGame(state)
    expect(after.tickspeedLevels[tensTier.id]).toBe(1)
  })

  it('auto-unlocks the first tier\'s autobuyer on the first prestige (milestone 1), the second tier\'s on the second', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD)
    const first = purgeGame(state)
    expect(first.autobuyers[tensTier.id]).toBe(1)
    expect(first.autobuyers[thousandsTier.id]).toBeNull()
    const after = purgeGame(withMoney(first, PURGE_THRESHOLD))
    expect(after.autobuyers[thousandsTier.id]).toBe(1)
  })

  it('leaves a later tier\'s autobuyer locked (null) until its own milestone is reached', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD)
    const after = purgeGame(state)
    expect(after.purge.count).toBe(1)
    expect(after.autobuyers[thousandsTier.id]).toBeNull()
  })

  it('resets the last tier\'s owned count and lastTierXpConsumed to 0 across prestige — its Scale Up count (the XP-tickspeed unlock driver) resets too', () => {
    const state = withLastTierXpConsumed(
      withLastTierTickspeedXpUnlocked(withMoney(createInitialGameState(), PURGE_THRESHOLD)),
      42
    )
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(true)
    const after = purgeGame(state)
    expect(after.owned[lastTier.id]).toBe(0)
    expect(isLastTierTickspeedXpUnlocked(after)).toBe(false)
    expect(after.lastTierXpConsumed).toBe(0)
    // Even re-unlocking via a future final-tier Scale Up would restart from the baseline (x1),
    // not the pre-reset bonus — the consumed total is gone.
    const reEngaged = withLastTierTickspeedXpUnlocked(after)
    expect(isLastTierTickspeedXpUnlocked(reEngaged)).toBe(true)
    expect(getLastTierXpTickspeedMultiplier(reEngaged.lastTierXpConsumed)).toBe(1)
  })

  it('resets everUnlockedTierIds on prestige, same as owned/purchased, so a tier relocks like it always has', () => {
    const state = withEverUnlockedTierIds(
      withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), thousandsTier.id, 50),
      thousandsTier.id,
      true
    )
    const after = purgeGame(state)
    expect(after.owned[thousandsTier.id]).toBe(0)
    expect(after.everUnlockedTierIds[thousandsTier.id]).toBe(false)
    expect(isTierUnlocked(after)(thousandsTier)).toBe(false)
  })

  it('falls back to fresh-state defaults for every permanent automation flag when the incoming state predates them entirely (e.g. a state that never went through storage.js\'s schema-migration fallbacks)', () => {
    const fresh = createInitialGameState()
    const state = omit(
      withMoney(fresh, PURGE_THRESHOLD),
      'autobuyers', 'autobuyersEnabled', 'tierTickspeedAutobuyer',
      'tierTickspeedAutobuyerEnabled', 'autoPurge', 'autoPurgeEnabled',
      'autoScaleUp', 'autoScaleUpEnabled', 'autoGlobalTickspeed', 'autoGlobalTickspeedEnabled'
    )
    const after = purgeGame(state)
    // The first tier's autobuyer unlocks at milestone 1 — confirms the autobuyers fallback produced a
    // real object (not undefined) applyAutobuyerMilestones could safely build on, with later tiers null.
    expect(after.autobuyers[tensTier.id]).toBe(1)
    expect(after.autobuyers[thousandsTier.id]).toBeNull()
    expect(after.autobuyersEnabled).toEqual(fresh.autobuyersEnabled)
    expect(after.tierTickspeedAutobuyer).toEqual(fresh.tierTickspeedAutobuyer)
    expect(after.tierTickspeedAutobuyerEnabled).toEqual(fresh.tierTickspeedAutobuyerEnabled)
    expect(after.autoPurge).toBe(fresh.autoPurge)
    expect(after.autoPurgeEnabled).toBe(fresh.autoPurgeEnabled)
    expect(after.autoScaleUp).toBe(fresh.autoScaleUp)
    expect(after.autoScaleUpEnabled).toBe(fresh.autoScaleUpEnabled)
    expect(after.autoGlobalTickspeed).toBe(fresh.autoGlobalTickspeed)
    expect(after.autoGlobalTickspeedEnabled).toBe(fresh.autoGlobalTickspeedEnabled)
  })

  it('keeps the Byte Foundry\'s Data Stream balance across prestige, and keeps the generator/its upgrades AND mainGameUnlocked permanent', () => {
    const state = withIntro(withMoney(createInitialGameState(), PURGE_THRESHOLD), {
      bits: 500,
      capacity: 8000,
      byteCreated: true,
      mainGameUnlocked: true,
    })
    const after = purgeGame(state)
    // The Data Stream balance survives Prestige.
    expect(after.intro.bits).toBe(500)
    // mainGameUnlocked is now PERMANENT (see latchMainGameUnlocked) — a real Prestige never
    // re-gates it once it's ever been true.
    expect(after.intro.mainGameUnlocked).toBe(true)
    // The Data Stream generator (capacity) and the byteCreated latch are permanent — carried over
    // unchanged; speed is derived from capacity, so nothing else can go stale.
    expect(after.intro.capacity).toBe(8000)
    expect(after.intro.byteCreated).toBe(true)
  })

  it('resets resources/owned in the same prestige while keeping the intro\'s Data Stream balance, with no stale Byte-Foundry-granted units left over', () => {
    const state = withIntro(
      withOwned(withMoney(createInitialGameState(), PURGE_THRESHOLD), tensTier.id, 8),
      { bits: 4000, capacity: 8000, byteCreated: true, mainGameUnlocked: true }
    )
    const after = purgeGame(state)
    expect(after.owned[tensTier.id]).toBe(0)
    expect(after.intro.bits).toBe(4000)
    // mainGameUnlocked is permanent now — see latchMainGameUnlocked.
    expect(after.intro.mainGameUnlocked).toBe(true)
    // capacity/byteCreated (the generator) are untouched by this same reset — no
    // stale/wiped generator progress either.
    expect(after.intro.capacity).toBe(8000)
    expect(after.intro.byteCreated).toBe(true)
  })

  it('falls back to fresh generator defaults when the incoming state predates the Byte Foundry intro field entirely', () => {
    const fresh = createInitialGameState()
    const state = omit(withMoney(fresh, PURGE_THRESHOLD), 'intro')
    const after = purgeGame(state)
    expect(after.intro).toEqual(fresh.intro)
  })
})

// ─── scaleUpGame ─────────────────────────────────────────────────────────────

describe('scaleUpGame', () => {
  const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
  const lastIndex = TIER_DEFINITIONS.length - 1
  // getScaleUpRequirement is a COMPLETED-LEVELS count, so eligibility means
  // purchaseLevels - 1 >= the requirement — 3 completed levels = raw purchaseLevels 4. Most tests
  // below exercise scaleUpGame's own reset behavior once eligible, not the eligibility formula
  // itself (see the getScaleUpRequirement describe block above for that).
  const eligibleState = () => withPurchaseLevel(
    { ...createInitialGameState(), scaleUpTargetTierIndex: lastIndex },
    lastTier.id, 4
  )

  it('does nothing when the target tier is below the required completed-level count', () => {
    // purchaseLevels 3 = 2 completed levels — one short of the 3 an early Scale Up requires.
    const state = withPurchaseLevel(
      { ...createInitialGameState(), scaleUpTargetTierIndex: lastIndex, scaleUpCount: 1 },
      lastTier.id, 3
    )
    expect(scaleUpGame(state)).toBe(state)
  })

  it('does nothing while production is frozen at PURGE_THRESHOLD', () => {
    const state = withMoney(eligibleState(), PURGE_THRESHOLD)
    expect(scaleUpGame(state)).toBe(state)
  })

  it('increments scaleUpCount by 1', () => {
    const after = scaleUpGame(eligibleState())
    expect(after.scaleUpCount).toBe(1)
  })

  it('increments scaleUpTargetTierIndex by 1 on every activation, unconditionally', () => {
    const after = scaleUpGame(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 4))
    expect(after.scaleUpTargetTierIndex).toBe(1)
  })

  it('doubles only tiers unlocked before the claim, leaving the newly unlocked tier at ×1', () => {
    const after = scaleUpGame(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 4))
    expect(getTierScaleUpMultiplier(after, TIER_DEFINITIONS[0].id)).toBe(2)
    expect(getTierScaleUpMultiplier(after, TIER_DEFINITIONS[1].id)).toBe(1)
  })

  it('builds the expected cumulative multiplier staircase at the first final-tier claim', () => {
    const counts = Object.fromEntries(TIER_DEFINITIONS.map((tier, index) => [tier.id, 9 - index]))
    // scaleUpCount 9 is the tenth tier's first claim -> 3 completed levels (raw level 4).
    const state = {
      ...withPurchaseLevel(
        { ...createInitialGameState(), scaleUpTargetTierIndex: lastIndex },
        lastTier.id, 4
      ),
      scaleUpCount: 9,
      scaleUpTierCounts: counts,
      everUnlockedTierIds: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, true])),
    }
    const after = scaleUpGame(state)
    expect(TIER_DEFINITIONS.map(tier => getTierScaleUpMultiplier(after, tier.id)))
      .toEqual([1024, 512, 256, 128, 64, 32, 16, 8, 4, 2])
  })

  it('requires the next three-completed-level increment after all tiers receive a claim', () => {
    // The eleventh Scale Up needs 6 completed levels (raw purchaseLevels 7): at 5 completed it's
    // still a no-op; at 6 it fires.
    const level5 = withPurchaseLevel(
      { ...createInitialGameState(), scaleUpTargetTierIndex: lastIndex + 1, scaleUpCount: 10 },
      lastTier.id, 6
    )
    expect(scaleUpGame(level5)).toBe(level5)
    const level6 = withPurchaseLevel(level5, lastTier.id, 7)
    expect(scaleUpGame(level6).scaleUpTargetTierIndex).toBe(lastIndex + 2)
  })

  it('stacks across repeated activations', () => {
    // The final-tier requirement continues advancing after the first ten activations.
    const state = {
      ...withPurchaseLevel(
        { ...createInitialGameState(), scaleUpTargetTierIndex: lastIndex + 2 },
        lastTier.id, 10
      ),
      scaleUpCount: 11,
    }
    const after = scaleUpGame(state)
    expect(after.scaleUpCount).toBe(12)
    expect(after.scaleUpTargetTierIndex).toBe(lastIndex + 3)
  })

  it('preserves a recorded tier ahead of the current target but re-reveals it only after its predecessor reaches level 2', () => {
    // scaleUpTargetTierIndex stays at its default (0, targeting the first tier) even though the
    // third tier already separately unlocked via ordinary play (e.g. an earlier session that never
    // fired Scale Up) — firing Scale Up off the first tier's own level must not disturb that.
    const thirdTier = TIER_DEFINITIONS[2]
    const state = withEverUnlockedTierIds(
      withPurchaseLevel(
        withPurchaseLevel(createInitialGameState(), thirdTier.id, 50),
        TIER_DEFINITIONS[0].id, 4
      ),
      thirdTier.id,
      true
    )
    const after = scaleUpGame(state)
    expect(after.scaleUpTargetTierIndex).toBe(1)
    expect(after.purchaseLevels[thirdTier.id]).toBe(1)
    expect(after.everUnlockedTierIds[thirdTier.id]).toBe(true)
    expect(isTierUnlocked(after)(thirdTier)).toBe(false)
    const almost = withPurchaseLevel(after, TIER_DEFINITIONS[1].id, 2)
    expect(isTierUnlocked(almost)(thirdTier)).toBe(false) // 1 completed level is not enough
    const revealed = withPurchaseLevel(after, TIER_DEFINITIONS[1].id, 3)
    expect(isTierUnlocked(revealed)(thirdTier)).toBe(true) // 2 completed levels re-reveal it
    expect(getTierScaleUpMultiplier(after, thirdTier.id)).toBe(1)
  })

  it('resets money to the starting amount', () => {
    const state = withMoney(eligibleState(), 99999)
    const after = scaleUpGame(state)
    expect(after.resources[MONEY_ID]).toBe(1)
  })

  it('resets all owned and purchased counts to 0, along with every tier\'s purchaseLevels/purchaseLevelProgress', () => {
    const state = withPurchaseLevelProgress(
      withOwned(eligibleState(), tensTier.id, 50),
      tensTier.id, 3
    )
    const after = scaleUpGame(state)
    TIER_DEFINITIONS.forEach(tier => {
      expect(after.owned[tier.id]).toBe(0)
      expect(after.purchased[tier.id]).toBe(0)
      expect(after.purchaseLevels[tier.id]).toBe(1)
      expect(after.purchaseLevelProgress[tier.id]).toBe(0)
    })
    // Resetting the last tier's level also resets the (derived) block size back to the default.
    expect(getPurchaseBlockSize(after)).toBe(DEFAULT_PURCHASE_BLOCK_SIZE)
  })

  it('keeps an unlocked tier\'s autobuyer flag active across Scale Up', () => {
    const state = withAutobuyer(eligibleState(), tensTier.id, 1)
    const after = scaleUpGame(state)
    expect(after.autobuyers[tensTier.id]).not.toBeNull()
  })

  it('resets a tier\'s tickspeed level back to the baseline (1) on Scale Up', () => {
    const state = withTickspeedLevel(eligibleState(), tensTier.id, 3)
    const after = scaleUpGame(state)
    expect(after.tickspeedLevels[tensTier.id]).toBe(1)
  })

  it('leaves a not-yet-active autobuyer locked (null)', () => {
    const after = scaleUpGame(eligibleState())
    expect(after.autobuyers[tensTier.id]).toBeNull()
  })

  it('keeps the tier tickspeed autobuyer flag permanently', () => {
    const state = withTierTickspeedAutobuyer(eligibleState(), tensTier.id)
    const after = scaleUpGame(state)
    expect(after.tierTickspeedAutobuyer[tensTier.id]).toBe(true)
  })

  it('keeps a paused (disabled) per-tier autobuyer/tier tickspeed autobuyer permanently paused', () => {
    const state = withTierTickspeedAutobuyerEnabled(
      withAutobuyerEnabled(
        withTierTickspeedAutobuyer(withAutobuyer(eligibleState(), tensTier.id), tensTier.id),
        tensTier.id,
        false
      ),
      tensTier.id,
      false
    )
    const after = scaleUpGame(state)
    expect(after.autobuyersEnabled[tensTier.id]).toBe(false)
    expect(after.tierTickspeedAutobuyerEnabled[tensTier.id]).toBe(false)
  })

  it('keeps the Auto-Prestige level permanently', () => {
    const state = withAutoPurge(eligibleState(), 3)
    const after = scaleUpGame(state)
    expect(after.autoPurge).toBe(3)
  })

  it('resets the global tickspeed multiplier level back to not-yet-bought (null)', () => {
    // Unlike Prestige (see the purgeGame describe block above), Scale Up is a much more
    // frequent soft-reset — the global tickspeed multiplier resets along with everything else
    // rather than carrying over, so a repeatedly-Scale-Up'd run can't keep stacking it for free.
    const state = withGlobalTickspeedMultiplier(eligibleState(), 3)
    const after = scaleUpGame(state)
    expect(after.globalTickspeedMultiplier).toBeNull()
  })

  it('keeps the Tickspeed Autobuyer (automation toggle) permanently even though the level itself resets', () => {
    const state = withAutoGlobalTickspeed(withGlobalTickspeedMultiplier(eligibleState(), 3))
    const after = scaleUpGame(state)
    expect(after.autoGlobalTickspeed).toBe(true)
    expect(after.globalTickspeedMultiplier).toBeNull()
  })

  it('keeps prestigeDoublePpLevel permanently', () => {
    const state = { ...eligibleState(), prestigeDoublePpLevel: 3 }
    const after = scaleUpGame(state)
    expect(after.prestigeDoublePpLevel).toBe(3)
  })

  it('keeps the Auto Scale Up flag permanently', () => {
    const state = withAutoScaleUp(eligibleState())
    const after = scaleUpGame(state)
    expect(after.autoScaleUp).toBe(true)
  })

  it('keeps the Tickspeed Autobuyer flag permanently', () => {
    const state = withAutoGlobalTickspeed(eligibleState())
    const after = scaleUpGame(state)
    expect(after.autoGlobalTickspeed).toBe(true)
  })

  it('keeps era/eons/hyperscalerCount/eonsUpgrades/computeFlopsAutobuyers(Enabled) permanently', () => {
    const flopId = COMPUTE_FLOPS_TIER_DEFINITIONS[0].id
    const state = {
      ...eligibleState(),
      era: { count: 2 },
      eons: { balance: 7 },
      hyperscalerCount: 4,
      eonsUpgrades: { someUpgrade: 3 },
      computeFlopsAutobuyers: { [flopId]: 1 },
      computeFlopsAutobuyersEnabled: { [flopId]: false },
    }
    const after = scaleUpGame(state)
    expect(after.era).toEqual({ count: 2, resetTrends: expect.any(Object) })
    expect(after.eons).toEqual({ balance: 7 })
    expect(after.hyperscalerCount).toBe(4)
    expect(after.eonsUpgrades).toEqual({ someUpgrade: 3 })
    expect(after.computeFlopsAutobuyers[flopId]).toBe(1)
    expect(after.computeFlopsAutobuyersEnabled[flopId]).toBe(false)
  })

  it('keeps a paused (disabled) global automation permanently paused, same as the parent unlock flag', () => {
    const state = withAutoPurgeEnabled(
        withAutoGlobalTickspeedEnabled(
          withAutoScaleUpEnabled(
            withAutoPurge(
                withAutoGlobalTickspeed(withAutoScaleUp(eligibleState())),
                1
              ),
            false
          ),
          false
        ),
        false
      )
    const after = scaleUpGame(state)
    expect(after.autoScaleUpEnabled).toBe(false)
    expect(after.autoGlobalTickspeedEnabled).toBe(false)
    expect(after.autoPurgeEnabled).toBe(false)
  })

  it('leaves Prestige Points and count untouched, but resets XP to 0', () => {
    const state = withXP(withPrestigePoints(eligibleState(), 42), 7)
    const after = scaleUpGame(state)
    expect(after.purge.points).toBe(42)
    expect(after.purge.count).toBe(0)
    expect(after.purge.xp).toBe(0)
  })

  it('resets the highestMilestone watermark to the fresh initial value, so the next run earns XP from scratch instead of only past the previous run\'s peak', () => {
    const state = {
      ...eligibleState(),
      purge: { ...eligibleState().purge, highestMilestone: 30 },
    }
    const after = scaleUpGame(state)
    expect(after.purge.highestMilestone).toBe(createInitialGameState().purge.highestMilestone)
  })

  it('resets the last tier\'s owned count and lastTierXpConsumed to 0 on Scale Up — a final-tier claim is itself what flips the XP boost on', () => {
    const state = withLastTierXpConsumed(
      withLastTierTickspeedXpUnlocked(eligibleState()),
      42
    )
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(true)
    const after = scaleUpGame(state)
    expect(after.owned[lastTier.id]).toBe(0)
    // The claim itself bumps scaleUpTierCounts[last] — the mechanic stays unlocked after this
    // same Scale Up (it IS the first final-tier Scale Up's own product).
    expect(after.scaleUpTierCounts[lastTier.id]).toBe(state.scaleUpTierCounts[lastTier.id] + 1)
    expect(isLastTierTickspeedXpUnlocked(after)).toBe(true)
    expect(after.lastTierXpConsumed).toBe(0)
  })

  it('resets a tier\'s owned count on Scale Up (like every other per-run field) even though its permanent unlock latch survives', () => {
    const state = withEverUnlockedTierIds(
      withOwned(eligibleState(), thousandsTier.id, 50),
      thousandsTier.id,
      true
    )
    const after = scaleUpGame(state)
    expect(after.owned[thousandsTier.id]).toBe(0)
    expect(after.everUnlockedTierIds[thousandsTier.id]).toBe(true)
    expect(isTierUnlocked(after)(thousandsTier)).toBe(false)
  })

  it('falls back to fresh-state defaults for every permanent automation flag when the incoming state predates them entirely', () => {
    const fresh = createInitialGameState()
    const state = omit(
      eligibleState(),
      'autobuyers', 'autobuyersEnabled', 'tierTickspeedAutobuyer',
      'tierTickspeedAutobuyerEnabled', 'autoPurge', 'autoPurgeEnabled',
      'autoScaleUp', 'autoScaleUpEnabled', 'autoGlobalTickspeed', 'autoGlobalTickspeedEnabled'
    )
    const after = scaleUpGame(state)
    expect(after.autobuyers).toEqual(fresh.autobuyers)
    expect(after.autobuyersEnabled).toEqual(fresh.autobuyersEnabled)
    expect(after.tierTickspeedAutobuyer).toEqual(fresh.tierTickspeedAutobuyer)
    expect(after.tierTickspeedAutobuyerEnabled).toEqual(fresh.tierTickspeedAutobuyerEnabled)
    expect(after.autoPurge).toBe(fresh.autoPurge)
    expect(after.autoPurgeEnabled).toBe(fresh.autoPurgeEnabled)
    expect(after.autoScaleUp).toBe(fresh.autoScaleUp)
    expect(after.autoScaleUpEnabled).toBe(fresh.autoScaleUpEnabled)
    expect(after.autoGlobalTickspeed).toBe(fresh.autoGlobalTickspeed)
    expect(after.autoGlobalTickspeedEnabled).toBe(fresh.autoGlobalTickspeedEnabled)
  })

  it('falls back to level 1 for the first tier when purchaseLevels is missing from state entirely, which never meets the (≥3) requirement', () => {
    const state = omit(withMoney(createInitialGameState(), 1), 'purchaseLevels')
    expect(scaleUpGame(state)).toBe(state)
  })

  it('falls back to 0 when scaleUpCount is missing from state entirely', () => {
    const state = omit(eligibleState(), 'scaleUpCount')
    const after = scaleUpGame(state)
    expect(after.scaleUpCount).toBe(1)
  })

  it('falls back to 0 when scaleUpTargetTierIndex is missing from state entirely, targeting the first tier', () => {
    const state = omit(withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 4), 'scaleUpTargetTierIndex')
    const after = scaleUpGame(state)
    expect(after.scaleUpTargetTierIndex).toBe(1)
  })

  it('boosts only the current target prefix even when a legacy save recorded tiers ahead', () => {
    const state = {
      ...withPurchaseLevel(createInitialGameState(), TIER_DEFINITIONS[0].id, 4),
      everUnlockedTierIds: {
        ...createInitialGameState().everUnlockedTierIds,
        [TIER_DEFINITIONS[1].id]: true,
        [TIER_DEFINITIONS[2].id]: true,
      },
    }
    const after = scaleUpGame(state)
    expect(getTierScaleUpMultiplier(after, TIER_DEFINITIONS[0].id)).toBe(2)
    expect(getTierScaleUpMultiplier(after, TIER_DEFINITIONS[1].id)).toBe(1)
    expect(getTierScaleUpMultiplier(after, TIER_DEFINITIONS[2].id)).toBe(1)
  })

  it('keeps a legacy save\'s banked overclockCount (resolved as its Overclock level) across Scale Up', () => {
    const state = { ...eligibleState(), overclockCount: 8 }
    const after = scaleUpGame(state)
    expect(getOverclockLevel(after)).toBe(8)
    expect(getOverclockRequirement(after)).toBe(12)
  })

  it('keeps the Overclock level across an ordinary Scale Up', () => {
    const state = withOverclockLevel(eligibleState(), 4)
    const after = scaleUpGame(state)
    expect(after.overclockLastClaimCompletedLevels).toBe(4)
  })

  it('keeps the Byte Foundry intro state permanently untouched across speed up, unlike prestige', () => {
    const seededIntro = {
      bits: 500, capacity: 8000, byteCreated: true,
      mainGameUnlocked: true,
      disks: { 8000: 2 }, disksBuiltTotal: { 8000: 5 }, diskCache: { 8000: 4000 }, diskBuild: null,
      computeCores: 3, computeNodes: 1,
      computeClusters: 2, computeNetworks: 1, computeGrids: 0, computeMergePageUnlocked: true,
      computeBoostType: 'burst', computeBoostStacks: 2, computeBoostRemainingSeconds: 5, bitrateGainLevel: 3,
    }
    const state = withIntro(eligibleState(), seededIntro)
    const after = scaleUpGame(state)
    expect(after.intro).toEqual(state.intro)
  })
})

// ─── overclockGame ───────────────────────────────────────────────────────────

describe('overclockGame', () => {
  const lastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
  // The first Overclock requires 5 COMPLETED last-tier levels — raw purchaseLevels 6.
  const eligibleState = () => withPurchaseLevel(createInitialGameState(), lastTier.id, 6)

  it('does nothing when the last tier is still at its untouched default level (1) — the first claim of a cycle is never free', () => {
    const state = withPurchaseLevel(createInitialGameState(), lastTier.id, 1)
    expect(overclockGame(state)).toBe(state)
  })

  it('does nothing when the last tier is below the required completed-level count', () => {
    // A previous claim at 7 completed levels makes the next requirement 10 — 9 isn't there yet.
    const state = {
      ...withPurchaseLevel(createInitialGameState(), lastTier.id, 10),
      overclockLastClaimCompletedLevels: 7,
    }
    expect(overclockGame(state)).toBe(state)
  })

  it('does nothing while production is frozen at PURGE_THRESHOLD', () => {
    const state = withMoney(eligibleState(), PURGE_THRESHOLD)
    expect(overclockGame(state)).toBe(state)
  })

  it('keeps the Hackathon ladder, like Scale Up', () => {
    const hackathon = { ...createInitialGameState().hackathon, level: 6, joinedWeek: '2026-W46', joinedAt: 1, settledAt: 1 }
    const after = overclockGame({ ...eligibleState(), hackathon })
    expect(after.overclockLastClaimCompletedLevels).toBe(5)
    expect(after.hackathon).toEqual(hackathon)
    const scaleUpReady = withPurchaseLevel({ ...createInitialGameState(), scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1 }, lastTier.id, 4)
    const scaled = scaleUpGame({ ...scaleUpReady, hackathon })
    expect(scaled.scaleUpCount).toBe(1)
    expect(scaled.hackathon).toEqual(hackathon)
  })

  it('sets the Overclock level to the claim\'s completed-level count on a claim', () => {
    const after = overclockGame(eligibleState())
    expect(after.overclockLastClaimCompletedLevels).toBe(5)
  })

  it('requires four more completed levels than the count the last claim was taken at', () => {
    // Claimed at 7 completed levels -> next requirement is 11 completed: raw purchaseLevels 11
    // (10 completed) is too early, raw 12 (11 completed) is eligible.
    const stillEarly = {
      ...withPurchaseLevel(createInitialGameState(), lastTier.id, 11),
      overclockLastClaimCompletedLevels: 7,
    }
    expect(overclockGame(stillEarly)).toBe(stillEarly)

    const eligible = {
      ...withPurchaseLevel(createInitialGameState(), lastTier.id, 12),
      overclockLastClaimCompletedLevels: 7,
    }
    const after = overclockGame(eligible)
    expect(after.overclockLastClaimCompletedLevels).toBe(11)
  })

  it('sets the Overclock level to the whole current completed-level count in one claim — Overclocking at a count ABOVE the minimum is allowed and next-requirement grows from the actual claim', () => {
    // Last claimed at 5 completed (requirement 9); the player keeps climbing to 11 completed —
    // a single claim replaces the level with 11 and pushes the next requirement to 15, not to a
    // predetermined 9-then-13 slot.
    const state = {
      ...withPurchaseLevel(createInitialGameState(), lastTier.id, 12),
      overclockLastClaimCompletedLevels: 5,
      accelerateBoughtThisCycle: true, // keeps the 'without Accelerate' step achievement out of this test
    }
    const after = overclockGame(state)
    expect(after.overclockLastClaimCompletedLevels).toBe(11)
    expect(getOverclockRequirement(after)).toBe(15)
  })

  it('does not accumulate across claims — the multiplier follows only the level reached at the latest claim', () => {
    const prior = {
      ...withPurchaseLevel(createInitialGameState(), lastTier.id, 8), // 7 completed
      overclockLastClaimCompletedLevels: 3,
    }
    const after = overclockGame(prior)
    expect(after.overclockLastClaimCompletedLevels).toBe(7)
    expect(after.overclockCount).toBeUndefined()
    expect(getGlobalTickspeedProductionMultiplier(9, getOverclockLevel(after)))
      .toBeCloseTo(getGlobalTickspeedProductionMultiplier(9, 7))
  })

  it('resets the aggregate Scale Up count and per-tier production bonuses to 0', () => {
    const state = {
      ...withScaleUpCount(eligibleState(), 5),
      scaleUpTierCounts: {
        ...eligibleState().scaleUpTierCounts,
        [TIER_DEFINITIONS[0].id]: 5,
      },
    }
    const after = overclockGame(state)
    expect(after.scaleUpCount).toBe(0)
    expect(after.scaleUpTierCounts[TIER_DEFINITIONS[0].id]).toBe(0)
    expect(getTierScaleUpMultiplier(after, TIER_DEFINITIONS[0].id)).toBe(1)
  })

  it('resets scaleUpTargetTierIndex to 0, along with everUnlockedTierIds relocking the last tier', () => {
    const state = { ...eligibleState(), scaleUpTargetTierIndex: 4 }
    const after = overclockGame(state)
    expect(after.scaleUpTargetTierIndex).toBe(0)
  })

  it('resets money to the starting amount', () => {
    const state = withMoney(eligibleState(), 99999)
    const after = overclockGame(state)
    expect(after.resources[MONEY_ID]).toBe(1)
  })

  it('resets all owned and purchased counts to 0, along with every tier\'s purchaseLevels/purchaseLevelProgress', () => {
    const state = withPurchaseLevelProgress(
      withOwned(eligibleState(), tensTier.id, 50),
      tensTier.id, 3
    )
    const after = overclockGame(state)
    TIER_DEFINITIONS.forEach(tier => {
      expect(after.owned[tier.id]).toBe(0)
      expect(after.purchased[tier.id]).toBe(0)
      expect(after.purchaseLevels[tier.id]).toBe(1)
      expect(after.purchaseLevelProgress[tier.id]).toBe(0)
    })
    expect(getPurchaseBlockSize(after)).toBe(DEFAULT_PURCHASE_BLOCK_SIZE)
  })

  it('keeps an unlocked tier\'s autobuyer flag active across Overclock', () => {
    const state = withAutobuyer(eligibleState(), tensTier.id, 1)
    const after = overclockGame(state)
    expect(after.autobuyers[tensTier.id]).not.toBeNull()
  })

  it('resets a tier\'s tickspeed level back to the baseline (1) on Overclock', () => {
    const state = withTickspeedLevel(eligibleState(), tensTier.id, 3)
    const after = overclockGame(state)
    expect(after.tickspeedLevels[tensTier.id]).toBe(1)
  })

  it('keeps the tier tickspeed autobuyer flag permanently', () => {
    const state = withTierTickspeedAutobuyer(eligibleState(), tensTier.id)
    const after = overclockGame(state)
    expect(after.tierTickspeedAutobuyer[tensTier.id]).toBe(true)
  })

  it('keeps the Auto-Prestige level permanently', () => {
    const state = withAutoPurge(eligibleState(), 3)
    const after = overclockGame(state)
    expect(after.autoPurge).toBe(3)
  })

  it('keeps era/eons/hyperscalerCount/eonsUpgrades/computeFlopsAutobuyers(Enabled) permanently', () => {
    const flopId = COMPUTE_FLOPS_TIER_DEFINITIONS[0].id
    const state = {
      ...eligibleState(),
      era: { count: 2 },
      eons: { balance: 7 },
      hyperscalerCount: 4,
      eonsUpgrades: { someUpgrade: 3 },
      computeFlopsAutobuyers: { [flopId]: 1 },
      computeFlopsAutobuyersEnabled: { [flopId]: false },
    }
    const after = overclockGame(state)
    expect(after.era).toEqual({ count: 2, resetTrends: expect.any(Object) })
    expect(after.eons).toEqual({ balance: 7 })
    expect(after.hyperscalerCount).toBe(4)
    expect(after.eonsUpgrades).toEqual({ someUpgrade: 3 })
    expect(after.computeFlopsAutobuyers[flopId]).toBe(1)
    expect(after.computeFlopsAutobuyersEnabled[flopId]).toBe(false)
  })

  it('resets the global tickspeed multiplier level back to not-yet-bought (null)', () => {
    const state = withGlobalTickspeedMultiplier(eligibleState(), 3)
    const after = overclockGame(state)
    expect(after.globalTickspeedMultiplier).toBeNull()
  })

  it('keeps the Tickspeed Autobuyer (automation toggle) permanently even though the level itself resets', () => {
    const state = withAutoGlobalTickspeed(withGlobalTickspeedMultiplier(eligibleState(), 3))
    const after = overclockGame(state)
    expect(after.autoGlobalTickspeed).toBe(true)
    expect(after.globalTickspeedMultiplier).toBeNull()
  })

  it('keeps prestigeDoublePpLevel permanently', () => {
    const state = { ...eligibleState(), prestigeDoublePpLevel: 3 }
    const after = overclockGame(state)
    expect(after.prestigeDoublePpLevel).toBe(3)
  })

  it('keeps the Auto Scale Up flag permanently', () => {
    const state = withAutoScaleUp(eligibleState())
    const after = overclockGame(state)
    expect(after.autoScaleUp).toBe(true)
  })

  it('keeps a paused (disabled) global automation permanently paused, same as the parent unlock flag', () => {
    const state = withAutoPurgeEnabled(
        withAutoGlobalTickspeedEnabled(
          withAutoScaleUpEnabled(
            withAutoPurge(
                withAutoGlobalTickspeed(withAutoScaleUp(eligibleState())),
                1
              ),
            false
          ),
          false
        ),
        false
      )
    const after = overclockGame(state)
    expect(after.autoScaleUpEnabled).toBe(false)
    expect(after.autoGlobalTickspeedEnabled).toBe(false)
    expect(after.autoPurgeEnabled).toBe(false)
  })

  it('leaves Prestige Points and count untouched, but resets XP to 0', () => {
    const state = withXP(withPrestigePoints(eligibleState(), 42), 7)
    const after = overclockGame(state)
    expect(after.purge.points).toBe(42)
    expect(after.purge.count).toBe(0)
    expect(after.purge.xp).toBe(0)
  })

  it('resets the highestMilestone watermark to the fresh initial value', () => {
    const state = {
      ...eligibleState(),
      purge: { ...eligibleState().purge, highestMilestone: 30 },
    }
    const after = overclockGame(state)
    expect(after.purge.highestMilestone).toBe(createInitialGameState().purge.highestMilestone)
  })

  it('resets the last tier\'s owned count and lastTierXpConsumed to 0 across Overclock — its Scale Up count resets too, relocking the XP boost', () => {
    const state = withLastTierXpConsumed(
      withLastTierTickspeedXpUnlocked(eligibleState()),
      42
    )
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(true)
    const after = overclockGame(state)
    expect(after.owned[lastTier.id]).toBe(0)
    expect(isLastTierTickspeedXpUnlocked(after)).toBe(false)
    expect(after.lastTierXpConsumed).toBe(0)
  })

  it('resets everUnlockedTierIds on Overclock, same as owned/purchased, so a tier relocks like it always has', () => {
    const state = withEverUnlockedTierIds(
      withOwned(eligibleState(), thousandsTier.id, 50),
      thousandsTier.id,
      true
    )
    const after = overclockGame(state)
    expect(after.owned[thousandsTier.id]).toBe(0)
    expect(after.everUnlockedTierIds[thousandsTier.id]).toBe(false)
    expect(isTierUnlocked(after)(thousandsTier)).toBe(false)
  })

  it('falls back to fresh-state defaults for every permanent automation flag when the incoming state predates them entirely', () => {
    const fresh = createInitialGameState()
    const state = omit(
      eligibleState(),
      'autobuyers', 'autobuyersEnabled', 'tierTickspeedAutobuyer',
      'tierTickspeedAutobuyerEnabled', 'autoPurge', 'autoPurgeEnabled',
      'autoScaleUp', 'autoScaleUpEnabled', 'autoGlobalTickspeed', 'autoGlobalTickspeedEnabled'
    )
    const after = overclockGame(state)
    expect(after.autobuyers).toEqual(fresh.autobuyers)
    expect(after.autobuyersEnabled).toEqual(fresh.autobuyersEnabled)
    expect(after.tierTickspeedAutobuyer).toEqual(fresh.tierTickspeedAutobuyer)
    expect(after.tierTickspeedAutobuyerEnabled).toEqual(fresh.tierTickspeedAutobuyerEnabled)
    expect(after.autoPurge).toBe(fresh.autoPurge)
    expect(after.autoPurgeEnabled).toBe(fresh.autoPurgeEnabled)
    expect(after.autoScaleUp).toBe(fresh.autoScaleUp)
    expect(after.autoScaleUpEnabled).toBe(fresh.autoScaleUpEnabled)
    expect(after.autoGlobalTickspeed).toBe(fresh.autoGlobalTickspeed)
    expect(after.autoGlobalTickspeedEnabled).toBe(fresh.autoGlobalTickspeedEnabled)
  })

  it('falls back to level 1 for the last tier when purchaseLevels is missing from state entirely, which still falls short of the (≥5) requirement', () => {
    const state = omit(createInitialGameState(), 'purchaseLevels')
    expect(overclockGame(state)).toBe(state)
  })

  it('falls back to the 5-level first requirement when the Overclock level is missing from state entirely', () => {
    const state = omit(eligibleState(), 'overclockLastClaimCompletedLevels')
    const after = overclockGame(state)
    expect(after.overclockLastClaimCompletedLevels).toBe(5)
  })

  it('keeps the Byte Foundry intro state permanently untouched across overclock, unlike prestige', () => {
    const seededIntro = {
      bits: 500, capacity: 8000, byteCreated: true,
      mainGameUnlocked: true,
      disks: { 8000: 2 }, disksBuiltTotal: { 8000: 5 }, diskCache: { 8000: 4000 }, diskBuild: null,
      computeCores: 3, computeNodes: 1,
      computeClusters: 2, computeNetworks: 1, computeGrids: 0, computeMergePageUnlocked: true,
      computeBoostType: 'burst', computeBoostStacks: 2, computeBoostRemainingSeconds: 5, bitrateGainLevel: 3,
    }
    const state = withIntro(eligibleState(), seededIntro)
    const after = overclockGame(state)
    expect(after.intro).toEqual(state.intro)
  })
})

// ─── setAutoScaleUpEnabled / setAutoGlobalTickspeedEnabled / setAutoPurgeEnabled ─────────────

describe('setAutoXpTickspeedEnabled', () => {
  it('toggle is a no-op until bought, then flips the preference', () => {
    const state = createInitialGameState()
    expect(setAutoXpTickspeedEnabled(false)(state)).toBe(state)
    expect(setAutoXpTickspeedEnabled(false)({ ...state, autoXpTickspeed: true }).autoXpTickspeedEnabled).toBe(false)
  })

  it('tickGame auto-consumes the whole XP balance once bought, enabled and its interval has elapsed', () => {
    let state = withLastTierTickspeedXpUnlocked(createInitialGameState())
    state = { ...state, autoXpTickspeed: true }
    state = withResource(withOwned(state, thousandsTier.id, 30), thousandsTier.id, 30)
    state = withMoney(state, 5)
    state = withXP(state, 50)
    // Interval-driven like the other global automations: 1 s of a 64 s interval doesn't fire yet.
    const early = tickGame(1)(state)
    expect(early.lastTierXpConsumed).toBe(0)
    expect(early.automationAttemptBudgets.restage).toBeCloseTo(1 / 128)
    state = { ...state, automationAttemptBudgets: { ...state.automationAttemptBudgets, restage: 1 } }
    state = withResource(withOwned(state, thousandsTier.id, 30), thousandsTier.id, 30)
    state = withMoney(state, 5)
    state = withXP(state, 50)
    const after = tickGame(1)(state)
    expect(after.lastTierXpConsumed).toBe(50)
    expect(after.purge.xp).toBe(0)
    expect(after.owned[thousandsTier.id]).toBe(0)
  })

  it('tickGame does not auto-consume XP while paused, when not bought, or below the minimum', () => {
    let base = withLastTierTickspeedXpUnlocked(createInitialGameState())
    base = withMoney(withXP(base, 50), 5)
    expect(tickGame(1)({ ...base, autoXpTickspeed: true, autoXpTickspeedEnabled: false }).lastTierXpConsumed).toBe(0)
    expect(tickGame(1)(base).lastTierXpConsumed).toBe(0)
    const belowMin = withXP({ ...withLastTierXpConsumed(base, 100), autoXpTickspeed: true }, 5)
    expect(tickGame(1)(belowMin).lastTierXpConsumed).toBe(100)
  })

  it('survives a real Prestige (permanent unlock and preference)', () => {
    const state = withMoney({ ...createInitialGameState(), autoXpTickspeed: true, autoXpTickspeedEnabled: false }, PURGE_THRESHOLD)
    const after = purgeGame(state)
    expect(after).not.toBe(state)
    expect(after.autoXpTickspeed).toBe(true)
    expect(after.autoXpTickspeedEnabled).toBe(false)
  })
})

describe('setAutoScaleUpEnabled', () => {
  it('toggles autoScaleUpEnabled once Auto Scale Up is bought', () => {
    const state = withAutoScaleUp(createInitialGameState())
    const paused = setAutoScaleUpEnabled(false)(state)
    expect(paused.autoScaleUpEnabled).toBe(false)
    const resumed = setAutoScaleUpEnabled(true)(paused)
    expect(resumed.autoScaleUpEnabled).toBe(true)
  })

  it('returns the same state when Auto Scale Up has not been bought yet', () => {
    const state = createInitialGameState()
    expect(setAutoScaleUpEnabled(false)(state)).toBe(state)
  })

  it('is not gated by isProductionFrozen — toggling a preference is always possible', () => {
    const state = withMoney(withAutoScaleUp(createInitialGameState()), PURGE_THRESHOLD)
    const after = setAutoScaleUpEnabled(false)(state)
    expect(after.autoScaleUpEnabled).toBe(false)
  })
})

describe('setAutoGlobalTickspeedEnabled', () => {
  it('toggles autoGlobalTickspeedEnabled once the Tickspeed Autobuyer is bought', () => {
    const state = withAutoGlobalTickspeed(createInitialGameState())
    const paused = setAutoGlobalTickspeedEnabled(false)(state)
    expect(paused.autoGlobalTickspeedEnabled).toBe(false)
    const resumed = setAutoGlobalTickspeedEnabled(true)(paused)
    expect(resumed.autoGlobalTickspeedEnabled).toBe(true)
  })

  it('returns the same state when the Tickspeed Autobuyer has not been bought yet', () => {
    const state = createInitialGameState()
    expect(setAutoGlobalTickspeedEnabled(false)(state)).toBe(state)
  })

  it('is not gated by isProductionFrozen', () => {
    const state = withMoney(withAutoGlobalTickspeed(createInitialGameState()), PURGE_THRESHOLD)
    const after = setAutoGlobalTickspeedEnabled(false)(state)
    expect(after.autoGlobalTickspeedEnabled).toBe(false)
  })
})

describe('setAutoPurgeEnabled', () => {
  it('toggles autoPurgeEnabled once Auto-Prestige is bought', () => {
    const state = withAutoPurge(createInitialGameState(), 1)
    const paused = setAutoPurgeEnabled(false)(state)
    expect(paused.autoPurgeEnabled).toBe(false)
    const resumed = setAutoPurgeEnabled(true)(paused)
    expect(resumed.autoPurgeEnabled).toBe(true)
  })

  it('returns the same state when Auto-Prestige has not been bought yet (still null)', () => {
    const state = createInitialGameState()
    expect(setAutoPurgeEnabled(false)(state)).toBe(state)
  })

  it('is not gated by isProductionFrozen', () => {
    const state = withMoney(withAutoPurge(createInitialGameState(), 1), PURGE_THRESHOLD)
    const after = setAutoPurgeEnabled(false)(state)
    expect(after.autoPurgeEnabled).toBe(false)
  })
})

describe('setAutobuyerEnabled', () => {
  it('toggles a tier\'s autobuyersEnabled once its autobuyer is unlocked', () => {
    const state = withAutobuyer(createInitialGameState(), thousandsTier.id)
    const paused = setAutobuyerEnabled(thousandsTier.id, false)(state)
    expect(paused.autobuyersEnabled[thousandsTier.id]).toBe(false)
    const resumed = setAutobuyerEnabled(thousandsTier.id, true)(paused)
    expect(resumed.autobuyersEnabled[thousandsTier.id]).toBe(true)
  })

  it('returns the same state when this tier\'s autobuyer has not been unlocked yet', () => {
    const state = createInitialGameState()
    expect(setAutobuyerEnabled(thousandsTier.id, false)(state)).toBe(state)
  })

  it('only affects the targeted tier', () => {
    const state = withAutobuyer(withAutobuyer(createInitialGameState(), tensTier.id), thousandsTier.id)
    const after = setAutobuyerEnabled(thousandsTier.id, false)(state)
    expect(after.autobuyersEnabled[thousandsTier.id]).toBe(false)
    expect(after.autobuyersEnabled[tensTier.id]).toBe(true)
  })

  it('is not gated by isProductionFrozen — toggling a preference is always possible', () => {
    const state = withMoney(withAutobuyer(createInitialGameState(), thousandsTier.id), PURGE_THRESHOLD)
    const after = setAutobuyerEnabled(thousandsTier.id, false)(state)
    expect(after.autobuyersEnabled[thousandsTier.id]).toBe(false)
  })
})

describe('setTierTickspeedAutobuyerEnabled', () => {
  it('toggles a tier\'s tierTickspeedAutobuyerEnabled once its tier tickspeed autobuyer is bought', () => {
    const state = withTierTickspeedAutobuyer(createInitialGameState(), thousandsTier.id)
    const paused = setTierTickspeedAutobuyerEnabled(thousandsTier.id, false)(state)
    expect(paused.tierTickspeedAutobuyerEnabled[thousandsTier.id]).toBe(false)
    const resumed = setTierTickspeedAutobuyerEnabled(thousandsTier.id, true)(paused)
    expect(resumed.tierTickspeedAutobuyerEnabled[thousandsTier.id]).toBe(true)
  })

  it('returns the same state when this tier\'s tier tickspeed autobuyer has not been bought yet', () => {
    const state = createInitialGameState()
    expect(setTierTickspeedAutobuyerEnabled(thousandsTier.id, false)(state)).toBe(state)
  })

  it('only affects the targeted tier', () => {
    const state = withTierTickspeedAutobuyer(withTierTickspeedAutobuyer(createInitialGameState(), tensTier.id), thousandsTier.id)
    const after = setTierTickspeedAutobuyerEnabled(thousandsTier.id, false)(state)
    expect(after.tierTickspeedAutobuyerEnabled[thousandsTier.id]).toBe(false)
    expect(after.tierTickspeedAutobuyerEnabled[tensTier.id]).toBe(true)
  })

  it('is not gated by isProductionFrozen', () => {
    const state = withMoney(withTierTickspeedAutobuyer(createInitialGameState(), thousandsTier.id), PURGE_THRESHOLD)
    const after = setTierTickspeedAutobuyerEnabled(thousandsTier.id, false)(state)
    expect(after.tierTickspeedAutobuyerEnabled[thousandsTier.id]).toBe(false)
  })
})

// ─── isLastTierTickspeedXpUnlocked ──────────────────────────────────────────

describe('isLastTierTickspeedXpUnlocked', () => {
  it('is false on a fresh state', () => {
    expect(isLastTierTickspeedXpUnlocked(createInitialGameState())).toBe(false)
  })

  it("is false while the last tier has never been Scale Up'd, however much of it is owned — simply revealing/owning the last tier is not enough", () => {
    const state = withOwned(
      withPurchased(createInitialGameState(), lastTier.id, 50),
      lastTier.id,
      250
    )
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(false)
  })

  it('is true once the first Scale Up OF THE FINAL TIER lands (scaleUpTierCounts[last] >= 1) — the 10th Scale Up with the current tier structure', () => {
    const state = withLastTierTickspeedXpUnlocked(createInitialGameState())
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(true)
  })

  it('is true at higher final-tier Scale Up counts too', () => {
    const state = withLastTierTickspeedXpUnlocked(withLastTierTickspeedXpUnlocked(createInitialGameState()))
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(true)
  })

  it("reverts to false once the last tier's Scale Up count resets (e.g. after an Overclock), even if it was unlocked before", () => {
    const unlocked = withLastTierTickspeedXpUnlocked(createInitialGameState())
    expect(isLastTierTickspeedXpUnlocked(unlocked)).toBe(true)
    const reset = withLastTierTickspeedXpUnlocked(unlocked, false)
    expect(isLastTierTickspeedXpUnlocked(reset)).toBe(false)
  })

  it('is false when scaleUpTierCounts is missing from state entirely', () => {
    expect(isLastTierTickspeedXpUnlocked({})).toBe(false)
  })
})

// ─── getLastTierXpTickspeedMultiplier ───────────────────────────────────────

describe('getLastTierXpTickspeedMultiplier', () => {
  it('is ×1 (no bonus) with 0 XP consumed', () => {
    expect(getLastTierXpTickspeedMultiplier(0)).toBe(1)
  })

  it('compounds 1% per XP consumed, matching every other tier\'s multiplicative tickspeed form', () => {
    expect(getLastTierXpTickspeedMultiplier(37)).toBeCloseTo(1.01 ** 37)
    expect(getLastTierXpTickspeedMultiplier(100)).toBeCloseTo(1.01 ** 100)
  })

  it('grows faster than flat/additive growth once enough XP has been consumed', () => {
    // 1.01^100 ≈ 2.7048 — well above the +100% (×2) a flat/additive formula would give.
    expect(getLastTierXpTickspeedMultiplier(100)).toBeGreaterThan(2)
  })

  it('treats a negative/undefined amount as 0', () => {
    expect(getLastTierXpTickspeedMultiplier(-5)).toBe(1)
    expect(getLastTierXpTickspeedMultiplier(undefined)).toBe(1)
  })
})

// ─── getLastTierXpTickspeedMinConsumption ───────────────────────────────────

describe('getLastTierXpTickspeedMinConsumption', () => {
  it(`is the floor (${LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR}) before any XP has been consumed`, () => {
    expect(getLastTierXpTickspeedMinConsumption(0)).toBe(LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR)
  })

  it('is 10% of cumulative XP consumed so far, rounded up', () => {
    expect(getLastTierXpTickspeedMinConsumption(100)).toBe(10)
    expect(getLastTierXpTickspeedMinConsumption(101)).toBe(11) // ceil(10.1)
  })

  it('never drops below the floor even for a small non-zero cumulative amount', () => {
    expect(getLastTierXpTickspeedMinConsumption(5)).toBe(LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR)
  })
})

// ─── consumeXpForLastTierTickspeed ──────────────────────────────────────────

describe('consumeXpForLastTierTickspeed', () => {
  it('returns the same state when not yet unlocked, regardless of available XP', () => {
    const state = withXP(createInitialGameState(), 100)
    expect(consumeXpForLastTierTickspeed(50)(state)).toBe(state)
  })

  it('returns the same state when unlocked but the last tier currently owns 0 — nothing left to speed up, so it refuses rather than wiping every other tier for no benefit', () => {
    const state = withOwned(
      withXP(withLastTierTickspeedXpUnlocked(createInitialGameState()), 100),
      lastTier.id,
      0
    )
    expect(isLastTierTickspeedXpUnlocked(state)).toBe(true)
    expect(consumeXpForLastTierTickspeed(50)(state)).toBe(state)
  })

  it('spends XP, grows lastTierXpConsumed, and resets tier 1 through the second-to-last tier\'s owned/resources counts to 0', () => {
    const secondToLastTier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 2]
    const state = withXP(
      withResource(
        withOwned(
          withLastTierTickspeedXpUnlocked(createInitialGameState()),
          secondToLastTier.id,
          77
        ),
        secondToLastTier.id,
        77
      ),
      50
    )
    const after = consumeXpForLastTierTickspeed(20)(state)
    expect(after.purge.xp).toBe(30)
    expect(after.lastTierXpConsumed).toBe(20)
    expect(after.owned[secondToLastTier.id]).toBe(0)
    expect(after.resources[secondToLastTier.id]).toBe(0)
  })

  it('does not relock a tier whose owned it resets to 0, as long as it was ever unlocked (the everUnlockedTierIds fix)', () => {
    // Regression test: a tier reaching owned > 0 always latches everUnlockedTierIds permanently
    // (see buyTier/tickGame's latchEverUnlockedTiers calls) before this reset could ever run, so
    // isTierUnlocked must stay true even though both this tier's and its predecessor's owned drop
    // to 0 in the same action — otherwise every reset tier (and everything cascading from it)
    // would vanish from the Game view and stop producing/being buyable until it re-earns its way
    // back up from scratch.
    const megabytesTier = TIER_DEFINITIONS[2]
    const state = withXP(
      withEverUnlockedTierIds(
        withEverUnlockedTierIds(
          withOwned(withLastTierTickspeedXpUnlocked(createInitialGameState()), megabytesTier.id, 50),
          thousandsTier.id,
          true
        ),
        megabytesTier.id,
        true
      ),
      50
    )
    const after = consumeXpForLastTierTickspeed(20)(state)
    expect(after.owned[megabytesTier.id]).toBe(0)
    expect(after.owned[thousandsTier.id]).toBe(0)
    expect(isTierUnlocked(after)(megabytesTier)).toBe(false)
    expect(isTierUnlocked(after)(thousandsTier)).toBe(false)
  })

  it('does not touch the last tier\'s own owned/resources/purchased counts', () => {
    const state = withXP(
      withResource(
        withOwned(
          withPurchased(unlockedLastTierState(), lastTier.id, 15),
          lastTier.id,
          15
        ),
        lastTier.id,
        15
      ),
      50
    )
    const unlocked = withLastTierTickspeedXpUnlocked(state)
    const after = consumeXpForLastTierTickspeed(1)(unlocked)
    expect(after.owned[lastTier.id]).toBe(15)
    expect(after.resources[lastTier.id]).toBe(15)
    expect(after.purchased[lastTier.id]).toBe(15)
  })

  it('leaves every tier\'s purchased ("level") count completely untouched', () => {
    const state = withXP(
      withPurchased(
        withLastTierTickspeedXpUnlocked(createInitialGameState()),
        tensTier.id,
        25
      ),
      50
    )
    const after = consumeXpForLastTierTickspeed(20)(state)
    expect(after.purchased[tensTier.id]).toBe(25)
  })

  it('resets the Money balance to 0 alongside every other tier\'s owned/resources', () => {
    const state = withXP(
      withMoney(withLastTierTickspeedXpUnlocked(createInitialGameState()), 999999),
      50
    )
    const after = consumeXpForLastTierTickspeed(20)(state)
    expect(after.resources[MONEY_ID]).toBe(0)
  })

  it('accumulates lastTierXpConsumed across repeated consumptions', () => {
    let state = withXP(withLastTierTickspeedXpUnlocked(createInitialGameState()), 1000)
    state = consumeXpForLastTierTickspeed(10)(state) // min consumption is 1 XP; spend 10
    expect(state.lastTierXpConsumed).toBe(10)
    // Next minimum is ceil(0.1 * 10) = 1, well under the 100 available — spend more than the floor.
    state = consumeXpForLastTierTickspeed(5)(state)
    expect(state.lastTierXpConsumed).toBe(15)
  })

  it('refuses a consumption below the required minimum (10% of cumulative XP consumed so far)', () => {
    const state = withXP(
      withLastTierXpConsumed(withLastTierTickspeedXpUnlocked(createInitialGameState()), 100),
      50
    )
    // Minimum is ceil(0.1 * 100) = 10 — 9 is below it.
    expect(consumeXpForLastTierTickspeed(9)(state)).toBe(state)
  })

  it('refuses to spend more XP than is available', () => {
    const state = withXP(withLastTierTickspeedXpUnlocked(createInitialGameState()), 5)
    expect(consumeXpForLastTierTickspeed(6)(state)).toBe(state)
  })

  it('refuses a zero or non-positive amount', () => {
    const state = withXP(withLastTierTickspeedXpUnlocked(createInitialGameState()), 100)
    expect(consumeXpForLastTierTickspeed(0)(state)).toBe(state)
    expect(consumeXpForLastTierTickspeed(-5)(state)).toBe(state)
  })

  it('refuses to spend once production is frozen at PURGE_THRESHOLD', () => {
    const state = withMoney(
      withXP(withLastTierTickspeedXpUnlocked(createInitialGameState()), 100),
      PURGE_THRESHOLD
    )
    expect(consumeXpForLastTierTickspeed(10)(state)).toBe(state)
  })

  it('falls back to 0 already-consumed XP when lastTierXpConsumed is missing from state entirely', () => {
    const state = omit(
      withXP(withLastTierTickspeedXpUnlocked(createInitialGameState()), 50),
      'lastTierXpConsumed'
    )
    const after = consumeXpForLastTierTickspeed(20)(state)
    expect(after.lastTierXpConsumed).toBe(20)
  })
})

// ─── Era ascension (#407/#410) ───────────────────────────────────────────────

const eraEligibleState = (overrides = {}) => {
  let state = withPrestigePoints(createInitialGameState(), ERA_ELIGIBILITY_PP)
  state = withIntro(state, {
    byteCreated: true,
    mainGameUnlocked: true,
    capacity: INTRO_STARTING_CAPACITY * 100,
    computeCores: 5,
    disks: { [FIRST_DISK_SIZE]: 3 },
    foundryResetCaps: { combineCount: 2 },
    ...overrides.intro,
  })
  state = {
    ...state,
    resources: { ...state.resources, [MONEY_ID]: PURGE_THRESHOLD },
    owned: { ...state.owned, [TIER_DEFINITIONS[0].id]: 10 },
    autobuyers: { ...state.autobuyers, [TIER_DEFINITIONS[0].id]: 1 },
    prestigeDoublePpLevel: 2,
    computeFlops: {
      pageUnlocked: true,
      owned: { [COMPUTE_FLOPS_TIER_DEFINITIONS[0].id]: 5 },
      cumulativeBoost: { [TIER_DEFINITIONS[0].id]: 0.01 },
    },
    hyperscalerCount: 2,
    eons: { balance: 3 },
    eonsUpgrades: { ...createInitialGameState().eonsUpgrades, eonAmplifierLevel: 1 },
    era: { count: 0 },
    purge: { ...state.purge, count: 50 },
    ...overrides,
  }
  return state
}

describe('isEraEligible', () => {
  it('requires unspent PP >= ERA_ELIGIBILITY_PP (1 Googol PP)', () => {
    expect(isEraEligible(withPrestigePoints(createInitialGameState(), 0))).toBe(false)
    expect(isEraEligible(withPrestigePoints(createInitialGameState(), ERA_ELIGIBILITY_PP))).toBe(true)
  })
})

describe('getEonsAwarded / buyHyperscaler / getHyperscalerFlopsBoostRate', () => {
  it('awards 10 ** eonAmplifierLevel Kernels per Reboot', () => {
    const state = withPrestigePoints(createInitialGameState(), ERA_ELIGIBILITY_PP)
    expect(getEonsAwarded(state)).toBe(1)
    const at = level => getEonsAwarded({ ...state, eonsUpgrades: { ...state.eonsUpgrades, eonAmplifierLevel: level } })
    expect(at(1)).toBe(10)
    expect(at(9)).toBe(1e9)
  })

  it('buyHyperscaler spends escalating Eons and increases hyperscaler boost rate', () => {
    const state = { ...createInitialGameState(), eons: { balance: 11 }, hyperscalerCount: 0 }
    const afterFirst = buyHyperscaler(state)
    expect(afterFirst.eons.balance).toBe(10)
    expect(afterFirst.hyperscalerCount).toBe(1)
    expect(getHyperscalerFlopsBoostRate(afterFirst)).toBeGreaterThan(0)
    const broke = { ...createInitialGameState(), eons: { balance: 0 }, hyperscalerCount: 0 }
    expect(buyHyperscaler(broke)).toBe(broke)
  })
})

describe('eraGame', () => {
  it('is a no-op when PP balance is below ERA_ELIGIBILITY_PP', () => {
    const state = withPrestigePoints(createInitialGameState(), 0)
    expect(eraGame(state)).toBe(state)
  })

  it('resets Byte Factory cycle fields and prestige PP/count/doublePpLevel', () => {
    const state = eraEligibleState()
    const after = eraGame(state)
    expect(after.resources[MONEY_ID]).toBe(1)
    expect(after.owned[TIER_DEFINITIONS[0].id]).toBe(0)
    expect(after.purge.points).toBe(0)
    expect(after.purge.count).toBe(0)
    expect(after.prestigeDoublePpLevel).toBe(0)
  })

  it('wipes Foundry assets ordinary Prestige kept but keeps byteCreated and mainGameUnlocked permanent, and resets Buffer', () => {
    const state = withIntro(eraEligibleState(), {
      diskWriteCache: { [FIRST_DISK_SIZE * 10]: { sourceSize: FIRST_DISK_SIZE, segmentsCollected: 2 } },
      diskReadCacheFlush: { [FIRST_DISK_SIZE]: { remainingSeconds: 1, totalSeconds: 5 } },
    })
    const after = eraGame(state)
    expect(after.intro.byteCreated).toBe(true)
    // mainGameUnlocked is PERMANENT now (see latchMainGameUnlocked) — even Era ascension, a much
    // bigger reset than an ordinary Prestige, never re-gates it once it's ever been true.
    expect(after.intro.mainGameUnlocked).toBe(true)
    expect(after.intro.bits).toBe(0)
    expect(after.intro.capacity).toBe(INTRO_STARTING_CAPACITY)
    expect(isIntroConversionUnlocked(after)).toBe(false)
    expect(after.intro.computeCores).toBe(0)
    expect(after.intro.disks).toEqual({})
    expect(after.intro.foundryResetCaps.byteCreated).toBe(true)
    expect(after.autobuyers[TIER_DEFINITIONS[0].id]).toBe(1)
    // Unlike a real Prestige (which now carries these through, see purgeGame), Era ascension is
    // its own, deliberately much bigger full-Foundry reset — diskWriteCache/diskReadCacheFlush wipe
    // along with everything else above.
    expect(after.intro.diskWriteCache).toEqual({})
    expect(after.intro.diskReadCacheFlush).toEqual({})
  })

  it('remembered Reformat targets survive an interrupted rebuild without carrying live assets into Reboot', () => {
    const size = FIRST_DISK_SIZE
    const state = withIntro(eraEligibleState(), {
      unlockedDiskSteps: 2,
      capacity: 2 ** 14, speedCapacity: 2 ** 13, bits: 800,
      disks: { [size]: 1 }, disksBuiltTotal: { [size]: 1 },
      diskBuild: { size, remainingSeconds: 5, totalSeconds: 10 },
      computeCores: 4,
      poolBuffers: { 1: 500 }, lowerRebuild: { size, progress: 0.7 },
      dataLakes: { 1: { capacityLevel: 2, purchased: 5, bufferBits: 400 } },
      // A pre-Bitrate-split replay remembers more Capacity than the current partially rebuilt value.
      foundryResetCaps: { capacity: 2 ** 16, byteCreated: true, disksBuiltTotal: { [size]: 3 }, diskProvisionPasses: { [size]: 2 } },
    })
    const reboot = eraGame(state)
    expect(reboot.intro.foundryResetCaps).toEqual({
      byteCreated: true, capacity: 2 ** 16, speedCapacity: 2 ** 16,
      disksBuiltTotal: { [size]: 3 }, diskProvisionPasses: { [size]: 2 },
      lakes: { 1: { capacityLevel: 2, purchased: 5 } },
    })
    const clean = createInitialGameState().intro
    for (const key of ['bits', 'capacity', 'speedCapacity', 'disks', 'disksBuiltTotal', 'diskBuild', 'diskProvisionPasses', 'poolBuffers', 'dataLakes', 'lowerRebuild', 'computeCores']) {
      expect(reboot.intro[key], key).toEqual(clean[key])
    }
    expect(reboot.intro.unlockedDiskSteps).toBe(2)
    expect(reboot.purge.points).toBe(0)
  })

  it('rebuilds Capacity and Bitrate on normal ticks but not past the recorded targets', () => {
    const state = withIntro(eraEligibleState(), { capacity: 80, speedCapacity: 16 })
    let reboot = eraGame(state)
    for (let tick = 0; tick < 300; tick += 1) reboot = tickGame(1)(reboot)
    expect(reboot.intro.capacity).toBe(80)
    expect(reboot.intro.speedCapacity).toBe(16)
    expect(reboot.intro.capacityUpgradeQueued).toBe(false)
    expect(reboot.intro.speedUpgradeQueued).toBe(false)
  })

  it('reprovisions lower arrays and stops at the exact funded-pass cap on the latest size after Reboot', () => {
    const small = FIRST_DISK_SIZE
    const latest = small * DISK_LADDER_SIZE_MULTIPLIER
    const state = withIntro(eraEligibleState(), {
      unlockedDiskSteps: 2, capacity: 131072, speedCapacity: 65536,
      disks: { [small]: DISK_ARRAY_LADDER_CAP, [latest]: 1 },
      disksBuiltTotal: { [small]: DISK_ARRAY_LADDER_CAP, [latest]: 2 },
      diskProvisionPasses: { [latest]: 2 },
    })
    let reboot = eraGame(state)
    expect(reboot.intro.disks).toEqual({})
    // Simulate two hours of ordinary buffer production: enough to finish the replay,
    // but it must not finish the third latest disk, even when more funding comes in.
    for (let tick = 0; tick < 60; tick += 1) reboot = tickGame(120)(reboot)
    expect(reboot.intro.disks[small]).toBe(DISK_ARRAY_LADDER_CAP)
    expect(reboot.intro.disksBuiltTotal[latest]).toBe(2)
    expect(getDiskProvisionPassesCollected(reboot, latest)).toBeCloseTo(2)
    expect(reboot.intro.diskBuildQueued).toBe(false)
    expect(isProvisionDiskAvailable(reboot)).toBe(true)
  })

  it('resets computeFlops owned and cumulativeBoost but keeps pageUnlocked', () => {
    const state = eraEligibleState()
    const after = eraGame(state)
    expect(after.computeFlops.pageUnlocked).toBe(true)
    expect(after.computeFlops.owned[COMPUTE_FLOPS_TIER_DEFINITIONS[0].id]).toBe(0)
    expect(after.computeFlops.cumulativeBoost[TIER_DEFINITIONS[0].id]).toBe(0)
  })

  it('persists hyperscalers, Eons balance (+ award), and increments era.count', () => {
    const state = eraEligibleState()
    const after = eraGame(state)
    expect(after.hyperscalerCount).toBe(2)
    expect(after.eons.balance).toBe(3 + getEonsAwarded(state))
    expect(after.era.count).toBe(1)
  })

  it('latches unboundedUnlocked from the Auto-Prestige interval before reset', () => {
    const below = withOverflowMode(eraEligibleState(), 10)
    expect(eraGame(below).purge.unboundedUnlocked).toBe(false)

    const atThreshold = withOverflowMode(eraEligibleState())
    expect(eraGame(atThreshold).purge.unboundedUnlocked).toBe(true)
  })

  it('unlocks KFlops autobuyer at Era 1 via applyFlopsAutobuyerMilestones', () => {
    const after = eraGame(eraEligibleState())
    expect(after.computeFlopsAutobuyers[COMPUTE_FLOPS_TIER_DEFINITIONS[0].id]).toBe(1)
    expect(after.computeFlopsAutobuyers[COMPUTE_FLOPS_TIER_DEFINITIONS[1].id]).toBeNull()
    expect(getFlopsAutobuyerUnlockEra(COMPUTE_FLOPS_TIER_DEFINITIONS[0].id)).toBe(1)
    expect(getFlopsAutobuyerUnlockEra(COMPUTE_FLOPS_TIER_DEFINITIONS[1].id)).toBe(2)
  })

  it('unlocks MFlops autobuyer when ascending to Era 2', () => {
    const state = eraEligibleState({ era: { count: 1 } })
    const after = eraGame(state)
    expect(after.era.count).toBe(2)
    expect(after.computeFlopsAutobuyers[COMPUTE_FLOPS_TIER_DEFINITIONS[0].id]).toBe(1)
    expect(after.computeFlopsAutobuyers[COMPUTE_FLOPS_TIER_DEFINITIONS[1].id]).toBe(1)
  })
})

describe('eraGame carry/reset matrix (#407)', () => {
  const flop0 = COMPUTE_FLOPS_TIER_DEFINITIONS[0].id
  const tier0 = TIER_DEFINITIONS[0].id

  const richState = () => eraEligibleState({
    autoPurge: 2,
    autoPurgeEnabled: false,
    tierTickspeedAutobuyer: { ...createInitialGameState().tierTickspeedAutobuyer, [tier0]: true },
    computeAutoBoostUnlocked: true,
    prestigeMuseum: { history: [{ id: 'p1-1', at: 1, purgeNumber: 1, pointsAwarded: 1, moneyBits: 1 }], pinnedIds: [] },
    intro: {
      byteCreated: true,
      mainGameUnlocked: true,
      autoMergeCoresIntoNode: true,
    },
    purge: {
      ...eraEligibleState().purge,
      unboundedUnlocked: true,
    },
  })

  it.each([
    ['prestigeMuseum.history', s => s.prestigeMuseum.history],
    ['autoPurge level', s => s.autoPurge],
    ['autoPurgeEnabled pause flag', s => s.autoPurgeEnabled],
    ['tierTickspeedAutobuyer unlock', s => s.tierTickspeedAutobuyer[tier0]],
    ['computeAutoBoostUnlocked', s => s.computeAutoBoostUnlocked],
    ['autoMergeCoresIntoNode', s => s.intro.autoMergeCoresIntoNode],
    ['hyperscalerCount', s => s.hyperscalerCount],
    ['purge.unboundedUnlocked latch', s => s.purge.unboundedUnlocked],
    ['computeFlops.pageUnlocked', s => s.computeFlops.pageUnlocked],
  ])('carries %s through Era ascension', (_label, pick) => {
    const state = richState()
    const after = eraGame(state)
    expect(pick(after)).toEqual(pick(state))
  })

  it.each([
    ['purge.points', s => s.purge.points, 0],
    ['purge.count', s => s.purge.count, 0],
    ['prestigeDoublePpLevel', s => s.prestigeDoublePpLevel, 0],
    ['owned tier0', s => s.owned[tier0], 0],
    ['computeFlops owned', s => s.computeFlops.owned[flop0], 0],
    ['intro.computeCores', s => s.intro.computeCores, 0],
  ])('resets %s on Era ascension', (_label, pick, expected) => {
    const after = eraGame(richState())
    expect(pick(after)).toEqual(expected)
  })

  it('clears in-flight disk build on Era ascension', () => {
    const state = eraEligibleState({
      intro: {
        ...eraEligibleState().intro,
        diskBuild: { size: 8000, remainingSeconds: 5, totalSeconds: 10 },
      },
    })
    expect(eraGame(state).intro.diskBuild).toBeNull()
  })

  it('carries paused tier autobuyer flags through Era ascension', () => {
    const state = eraEligibleState({
      autobuyersEnabled: { ...eraEligibleState().autobuyersEnabled, [tier0]: false },
    })
    expect(eraGame(state).autobuyersEnabled[tier0]).toBe(false)
  })
})

describe('tickComputeFlopsAutobuyers via tickGame', () => {
  it('spends PP and increments owned when a Flops autobuyer is unlocked and budgeted', () => {
    const flopId = COMPUTE_FLOPS_TIER_DEFINITIONS[0].id
    const initial = createInitialGameState()
    const state = {
      ...withPrestigePoints(initial, 5000),
      computeFlops: {
        ...initial.computeFlops,
        pageUnlocked: true,
      },
      computeFlopsAutobuyers: { ...initial.computeFlopsAutobuyers, [flopId]: 1 },
      computeFlopsAutobuyerAttemptBudgets: { ...initial.computeFlopsAutobuyerAttemptBudgets, [flopId]: 1 },
    }
    const after = tickGame(0.1)(state)
    expect(after.computeFlops.owned[flopId]).toBe(1)
    expect(after.purge.points).toBeLessThan(5000)
  })

  it('buys multiple units in a single tick when accumulated budget covers more than one attempt', () => {
    const flopId = COMPUTE_FLOPS_TIER_DEFINITIONS[0].id
    const initial = createInitialGameState()
    // Costs from owned 0: 1_000, 10_000, 100_000 — enough spendable for all three attempts.
    const state = {
      ...withPrestigePoints(initial, 1_000 + 10_000 + 100_000),
      computeFlops: { ...initial.computeFlops, pageUnlocked: true },
      computeFlopsAutobuyers: { ...initial.computeFlopsAutobuyers, [flopId]: 1 },
      computeFlopsAutobuyerAttemptBudgets: { ...initial.computeFlopsAutobuyerAttemptBudgets, [flopId]: 0 },
    }
    const after = tickGame(3.5)(state)
    expect(after.computeFlops.owned[flopId]).toBe(3)
    expect(after.purge.points).toBe(0)
    expect(after.computeFlopsAutobuyerAttemptBudgets[flopId]).toBeCloseTo(0.5, 10)
  })

  it('banks the whole accumulated budget without buying when not even one unit is affordable', () => {
    const flopId = COMPUTE_FLOPS_TIER_DEFINITIONS[0].id
    const initial = createInitialGameState()
    const state = {
      ...withPrestigePoints(initial, 500),
      computeFlops: { ...initial.computeFlops, pageUnlocked: true },
      computeFlopsAutobuyers: { ...initial.computeFlopsAutobuyers, [flopId]: 1 },
      computeFlopsAutobuyerAttemptBudgets: { ...initial.computeFlopsAutobuyerAttemptBudgets, [flopId]: 0 },
    }
    const after = tickGame(2)(state)
    expect(after.computeFlops.owned[flopId]).toBe(0)
    expect(after.purge.points).toBe(500)
    expect(after.computeFlopsAutobuyerAttemptBudgets[flopId]).toBeCloseTo(2, 10)
  })

  it('does not buy when the Flops autobuyer is paused', () => {
    const flopId = COMPUTE_FLOPS_TIER_DEFINITIONS[0].id
    const initial = createInitialGameState()
    let state = {
      ...withPrestigePoints(initial, 5000),
      computeFlops: { ...initial.computeFlops, pageUnlocked: true },
      computeFlopsAutobuyers: { ...initial.computeFlopsAutobuyers, [flopId]: 1 },
      computeFlopsAutobuyerAttemptBudgets: { ...initial.computeFlopsAutobuyerAttemptBudgets, [flopId]: 1 },
    }
    state = setComputeFlopsAutobuyerEnabled(flopId, false)(state)
    const after = tickGame(0.1)(state)
    expect(after.computeFlops.owned[flopId]).toBe(0)
    expect(after.purge.points).toBe(5000)
  })

  it('setComputeFlopsAutobuyerEnabled is a no-op for an unknown flopId', () => {
    const state = createInitialGameState()
    expect(setComputeFlopsAutobuyerEnabled('not_a_real_flop', true)(state)).toBe(state)
  })

  it('setComputeFlopsAutobuyerEnabled is a no-op while the Flops autobuyer is still locked', () => {
    const flopId = COMPUTE_FLOPS_TIER_DEFINITIONS[0].id
    const state = createInitialGameState()
    expect(state.computeFlopsAutobuyers[flopId]).toBeNull()
    expect(setComputeFlopsAutobuyerEnabled(flopId, false)(state)).toBe(state)
  })
})

describe('Data Lakes', () => {
  const kb1 = DISK_LADDER_BASE_SIZE_BITS
  const kb10 = kb1 * 10
  const kb100 = kb1 * 100
  const mb1 = kb1 * 1000
  // Bit size of one lake unit at tier 1 (same as kb1 — the KB lake's own ×1 sub-size face value).
  const unitBits1 = kb1

  it('maps disk ladder sizes to storage tiers and sub-sizes', () => {
    expect(getDiskLadderStep(kb1)).toBe(1)
    expect(getDataLakeTierIndex(kb1)).toBe(1)
    expect(getDataLakeSubSize(kb1)).toBe(1)
    expect(getDataLakeTierIndex(kb10)).toBe(1)
    expect(getDataLakeSubSize(kb10)).toBe(10)
    expect(getDataLakeTierIndex(kb100)).toBe(1)
    expect(getDataLakeSubSize(kb100)).toBe(100)
    expect(getDataLakeTierIndex(mb1)).toBe(2)
    expect(getDataLakeSubSize(mb1)).toBe(1)
    expect(getDataLakeUnitBits(1)).toBe(unitBits1)
  })

  it('getDiskLadderStep returns null for non-positive, non-finite, or off-ladder sizes', () => {
    expect(getDiskLadderStep(0)).toBeNull()
    expect(getDiskLadderStep(-kb1)).toBeNull()
    expect(getDiskLadderStep(NaN)).toBeNull()
    expect(getDiskLadderStep(Infinity)).toBeNull()
    expect(getDiskLadderStep(kb1 * 1.5)).toBeNull()
  })

  it('getBoosterPurchaseCost is purchased + 1 (no more in-flight transfers to count)', () => {
    const state = withIntro(createInitialGameState(), {
      dataLakes: { ...createInitialGameState().intro.dataLakes, 1: { ...createInitialGameState().intro.dataLakes[1], purchased: 2 } },
    })
    expect(getBoosterPurchaseCost(1)(state)).toBe(3)
  })

  it('getDataLakeTier/getBoosterPurchaseCost/buyBooster no-op for an out-of-range tierIndex', () => {
    const state = createInitialGameState()
    expect(getDataLakeTier(state, 0)).toBeNull()
    expect(getDataLakeTier(state, DATA_LAKE_TIER_COUNT + 1)).toBeNull()
    expect(getBoosterPurchaseCost(0)(state)).toBe(0)
    expect(getBoosterPurchaseCost(DATA_LAKE_TIER_COUNT + 1)(state)).toBe(0)
    expect(buyBooster(0)(state)).toBe(state)
    expect(buyBooster(DATA_LAKE_TIER_COUNT + 1)(state)).toBe(state)
  })

  it('getDataLakeCapacityLevel/getDataLakeCapacity default to level 0 (1 unit) for a fresh lake', () => {
    const state = createInitialGameState()
    expect(getDataLakeCapacityLevel(state, 1)).toBe(0)
    expect(getDataLakeCapacity(state, 1)).toBe(1)
  })

  describe('disk slot counts / decomposition (see DATA_LAKE_SUB_SIZE_DISK_CAPS in layers.js)', () => {
    const withLake = (state, tierIndex, patch) => ({
      ...state,
      intro: {
        ...state.intro,
        dataLakes: { ...state.intro.dataLakes, [tierIndex]: { ...getDataLakeTier(state, tierIndex), ...patch } },
      },
    })
    const withLakeLevel = (state, tierIndex, level) => withLake(state, tierIndex, { capacityLevel: level })
    const withLakeDeposited = (state, tierIndex, depositedUnits, fillBits = 0) =>
      withLake(state, tierIndex, { depositedUnits, fillBits })

    it('slot counts grow 0/0/0 -> 9/0/0 -> 9/9/0 -> 9/9/9 as capacityLevel advances; ×1000 slots exist only at the max level, one per permanent Flush', () => {
      const base = createInitialGameState()
      expect(getDataLakeDiskSlotCounts(withLakeLevel(base, 1, 0), 1)).toEqual({ 1: 0, 10: 0, 100: 0, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskSlotCounts(withLakeLevel(base, 1, 1), 1)).toEqual({ 1: 9, 10: 0, 100: 0, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskSlotCounts(withLakeLevel(base, 1, 2), 1)).toEqual({ 1: 9, 10: 9, 100: 0, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskSlotCounts(withLakeLevel(base, 1, 3), 1)).toEqual({ 1: 9, 10: 9, 100: 9, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskSlotCounts(withLake(base, 1, { capacityLevel: 3, resetCount: 2 }), 1)).toEqual({ 1: 9, 10: 9, 100: 9, 1000: 2, 10000: 0, 100000: 0 })
      // A Flush below the max level opens no ×1000 slot until the ladder below it exists.
      expect(getDataLakeDiskSlotCounts(withLake(base, 1, { capacityLevel: 1, resetCount: 1 }), 1)[1000]).toBe(0)
    })

    it('disks + the permanent 1-unit buffer always equal the capacity at the max level, for every Flush count (the ×1000 rung is coherent with post-Flush capacity)', () => {
      const base = createInitialGameState()
      for (const [level, capacity] of [[0, 1], [1, 10], [2, 100], [3, 1000]]) {
        const state = withLakeLevel(base, 1, level)
        expect(getDataLakeCapacity(state, 1)).toBe(capacity)
        expect(getDataLakeRepresentableUnits(state, 1) + 1).toBe(capacity)
        expect(getDataLakeReachableUnits(state, 1)).toBe(capacity)
      }
      for (const resetCount of [1, 2, 5]) {
        const state = withLake(base, 1, { capacityLevel: 3, resetCount })
        expect(getDataLakeCapacity(state, 1)).toBe(1000 + 1000 * resetCount)
        expect(getDataLakeRepresentableUnits(state, 1) + 1).toBe(getDataLakeCapacity(state, 1))
      }
    })

    it('getDataLakeDiskCounts is the unique 9-capped digit breakdown of depositedUnits across all disk and Tape Drive sizes', () => {
      const state = withLake(createInitialGameState(), 1, { capacityLevel: 3, resetCount: 3 })
      expect(getDataLakeDiskCounts(withLakeDeposited(state, 1, 0), 1)).toEqual({ 1: 0, 10: 0, 100: 0, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskCounts(withLakeDeposited(state, 1, 5), 1)).toEqual({ 1: 5, 10: 0, 100: 0, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskCounts(withLakeDeposited(state, 1, 10), 1)).toEqual({ 1: 0, 10: 1, 100: 0, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskCounts(withLakeDeposited(state, 1, 99), 1)).toEqual({ 1: 9, 10: 9, 100: 0, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskCounts(withLakeDeposited(state, 1, 400), 1)).toEqual({ 1: 0, 10: 0, 100: 4, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskCounts(withLakeDeposited(state, 1, 999), 1)).toEqual({ 1: 9, 10: 9, 100: 9, 1000: 0, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskCounts(withLakeDeposited(state, 1, 1000), 1)).toEqual({ 1: 0, 10: 0, 100: 0, 1000: 1, 10000: 0, 100000: 0 })
      expect(getDataLakeDiskCounts(withLakeDeposited(state, 1, 3999), 1)).toEqual({ 1: 9, 10: 9, 100: 9, 1000: 3, 10000: 0, 100000: 0 })
    })

    it('every total up to what the level\'s slots can represent decomposes with zero leftover and the exact same value', () => {
      for (const [level, resetCount, representable] of [[0, 0, 0], [1, 0, 9], [2, 0, 99], [3, 0, 999], [3, 2, 2999]]) {
        const state = withLake(createInitialGameState(), 1, { capacityLevel: level, resetCount })
        expect(getDataLakeRepresentableUnits(state, 1)).toBe(representable)
        for (let total = 0; total <= representable; total += Math.max(1, Math.floor((representable || 1) / 53))) {
          const counts = getDataLakeDiskCounts(withLakeDeposited(state, 1, total), 1)
          expect(counts[1] + counts[10] * 10 + counts[100] * 100 + counts[1000] * 1000).toBe(total)
          for (const size of [1, 10, 100]) expect(counts[size]).toBeLessThanOrEqual(9)
        }
      }
    })

    it('Boosters are paid with whole disks only, never broken: purchases stop at the first cost with no exact change (costs 1+2+3+4 from 9 ones + a full buffer, then 5 cannot be paid)', () => {
      let state = withLake(createInitialGameState(), 1, { capacityLevel: 2, depositedUnits: 99, fillBits: unitBits1, boostersUnlocked: true })
      expect(getDataLakeSpendableUnits(state, 1)).toBe(100)
      for (let i = 0; i < 5; i += 1) state = buyBooster(1)(state)
      expect(state.intro.dataLakes[1].purchased).toBe(4) // 1+2+3 from ones, 4 needs the buffer; cost 5 has no exact change
      expect(getDataLakeFillBits(state, 1)).toBe(0)
      expect(getDataLakeDiskCounts(state, 1)).toEqual({ 1: 0, 10: 9, 100: 0, 1000: 0, 10000: 0, 100000: 0 }) // the nine ×10 disks are untouched
    })

    it('exact change: a lone ×10 disk cannot pay cost 3 — the lake keeps filling ×1 disks until three exist, and the ×10 disk is never broken', () => {
      const base = { capacityLevel: 2, depositedUnits: 10, purchased: 2, boostersUnlocked: true }
      expect(isBoosterPurchaseAvailable(withLake(createInitialGameState(), 1, base), 1)).toBe(false)
      expect(isBoosterPurchaseAvailable(withLake(createInitialGameState(), 1, { ...base, depositedUnits: 12 }), 1)).toBe(false)
      const ready = withLake(createInitialGameState(), 1, { ...base, depositedUnits: 13 })
      expect(isBoosterPurchaseAvailable(ready, 1)).toBe(true)
      const bought = buyBooster(1)(ready)
      expect(getDataLakeDiskCounts(bought, 1)).toEqual({ 1: 0, 10: 1, 100: 0, 1000: 0, 10000: 0, 100000: 0 })
      // A full buffer is one more ×1 unit: 2 ones + the buffer pay cost 3.
      expect(isBoosterPurchaseAvailable(withLake(createInitialGameState(), 1, { ...base, depositedUnits: 12, fillBits: unitBits1 }), 1)).toBe(true)
    })

    it('exact change can combine denominations (cost 12 = one ×10 + two ×1) and reads 99% — never 100% — while enough is banked but no exact change exists', () => {
      const lake = patch => withLake(createInitialGameState(), 1, { capacityLevel: 3, purchased: 11, boostersUnlocked: true, ...patch })
      expect(isBoosterPurchaseAvailable(lake({ depositedUnits: 12 }), 1)).toBe(true)
      const noChange = lake({ depositedUnits: 100 }) // 100 ≥ 12 but only a ×100 disk
      expect(isBoosterPurchaseAvailable(noChange, 1)).toBe(false)
      expect(getDataLakeBoosterProgressPercent(noChange, 1)).toBe(99)
    })

    it('manual fill keeps filling while enough is banked in total but no exact change exists, then stops once it does', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 5), {
        disksBuiltTotal: { [kb1]: 1 },
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), capacityLevel: 2, depositedUnits: 10, purchased: 2, boostersUnlocked: true } },
      })
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(true)
      const filled = fillDataLakeManually(1)(state)
      expect(getDataLakeFillBits(filled, 1)).toBe(kb1)
    })

    it('a full buffer pays only the LAST unit of a purchase that the disks cannot cover', () => {
      const state = withLake(createInitialGameState(), 1, { capacityLevel: 1, depositedUnits: 9, fillBits: unitBits1, boostersUnlocked: true, purchased: 9 })
      expect(getBoosterPurchaseCost(1)(state)).toBe(10)
      const bought = buyBooster(1)(state) // 9 disk units + the full 1-unit buffer
      expect(getDataLakeDepositedUnits(1)(bought)).toBe(0)
      expect(getDataLakeFillBits(bought, 1)).toBe(0)
      expect(bought.intro.dataLakes[1].purchased).toBe(10)
    })
  })

  describe('overflow fill (see tickPoolBufferFill\'s own overflow branch / fillDataLakeBuffer in engine.js)', () => {
    // Pool 1's own Capacity clamps to INTRO_CAPACITY_CAP_BITS (800,000 bits) regardless of this
    // seeded value, giving a Capacity^0.8 Bandwidth ceiling of 10,000 Bytes/sec (snapped to 8,000);
    // the fixture's `speedCapacity` pin keeps the raw rate (and so Bandwidth) at 250 Bytes/sec =
    // 2,000 bits/sec, and a buffer capacity of 800,000 bits — see the existing
    // tickPoolBufferFill tests above for the same derivation. `poolBuffers: { 1: 800_000 }` seeds
    // that buffer already completely full, so every bit of pool 1's own reserved rate this tick is
    // overflow, none of it topping up the (already-full) buffer itself.
    // A lake only feeds from overflow once its own pool is entirely COMPLETE — every one of its
    // three ladder sizes fully built (isStoragePoolFullyBuilt) — not merely isDataLakePoolReady's
    // own single-disk gate; before completion, a lake fills MANUALLY only (see
    // isDataLakeManualFillAvailable/fillDataLakeManually). Seeded here via disksBuiltTotal so every
    // test below exercises the overflow MATH itself rather than either separate unlock gate
    // (covered by their own describe blocks).
    const fullBufferState = overrides => withIntro(createInitialGameState(), {
      byteCreated: true,
      bits: 1_000_000,
      // Stays below pool 2's own Capacity threshold (8,388,608 bits) so ONLY pool 1 is live —
      // otherwise pool 2 (disk-provisioning-reachable here too, since pool 1 is fully built) would
      // also start reserving/spending intro.bits into its own buffer, defeating every test below's
      // own pool-1-only isolation.
      capacity: 5_000_000,
      speedCapacity: basisBitsForRawRate(256), // raw stream rate ≈ 256 B/s -> pool 1 reserves a clean 250 B/s = 2,000 bits/sec
      poolBuffers: { 1: 800_000 },
      disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP, [kb10]: DISK_ARRAY_LADDER_CAP, [kb100]: DISK_ARRAY_LADDER_CAP },
      ...overrides,
    })

    it('routes leftover reserved production to the lake in the SAME tick the buffer transitions from not-full to full, rather than only starting once a LATER tick recognizes it as already full (regression — a large elapsedSeconds tick, e.g. offline-progress catch-up, that both tops off a nearly-full buffer AND has production left over used to just silently keep that leftover as ordinary Bits, neither topping up the buffer nor reaching the lake, until the next tick)', () => {
      const almostFullState = fullBufferState({ poolBuffers: { 1: 800_000 - 400 } }) // 400 bits of room left
      const after = tickPoolBufferFill(2)(almostFullState) // 2s elapsed (2,000 bits/sec x 2s = 4,000 bits reserved) — enough to fill the remaining room AND leave some over
      expect(after.intro.poolBuffers[1]).toBe(800_000) // buffer topped out exactly, never overshoots its own capacity
      // Some of THIS SAME tick's reserved production already reached the lake — before the fix,
      // both of these would read as 0/false here, only becoming nonzero on the FOLLOWING tick.
      expect(getDataLakeFillBits(after, 1) > 0 || getDataLakeDepositedUnits(1)(after) > 0).toBe(true)
    })

    it('preserves currency even when a single tick\'s overflow vastly exceeds what the lake buffer can hold — the unconsumed portion stays in intro.bits rather than being destroyed', () => {
      const state = fullBufferState({ bits: 1_000_000 })
      const after = tickPoolBufferFill(1000)(state) // huge overflow relative to the lake's 1-unit buffer
      expect(getDataLakeFillBits(after, 1)).toBe(kb1) // buffer exactly full — never above one unit
      expect(isDataLakeBufferFull(after, 1)).toBe(true)
      expect(getDataLakeDepositedUnits(1)(after)).toBe(0) // moving it into a disk is a separate timed transfer
      // Only the 1 unit (kb1 bits) the buffer could actually hold ever left intro.bits.
      expect(after.intro.bits).toBe(1_000_000 - kb1)
    })

    it('never lets the lake exceed a non-max level\'s own capacity, however much overflow arrives, across many ticks (regression)', () => {
      const level1 = fullBufferState({
        dataLakes: {
          ...createInitialGameState().intro.dataLakes,
          // 9 ones already built (the level's own real-disk max) — the buffer's own final unit is
          // next; capacity is 10 at level 1.
          1: { ...getDataLakeTier(createInitialGameState(), 1), capacityLevel: 1, depositedUnits: 9, fillBits: 0, boostersUnlocked: true },
        },
      })
      let state = level1
      for (let i = 0; i < 200; i += 1) {
        state = tickDataLakeTransfers(1)(tickDataLakePoolDrain(1, state)(tickPoolBufferFill(1)(state)))
      }
      expect(getDataLakeDepositedUnits(1)(state)).toBe(9) // all disk slots full
      expect(isDataLakeBufferFull(state, 1)).toBe(true) // and the 1-unit buffer
      expect(getDataLakeBalanceUnits(state, 1)).toBe(10) // capped exactly at capacity, never beyond
      expect(getDataLakeNextTransferTarget(state, 1)).toBe(null) // nothing left to move
      expect(getDataLakeTransfer(state, 1)).toBe(null)
    })

    it('feeds the matching Data Lake at the plain, un-tapered reserved rate once the pool\'s own buffer has no more room — no artificial slowdown, same posture Storage\'s own disk provisioning already uses', () => {
      const state = fullBufferState()
      expect(getDataLakeOverflowRatePercent(state, 1)).toBe(10) // 10% of pool base speed
      const after = tickPoolBufferFill(1)(state) // 1s elapsed, 2,000 bits/sec reserved for pool 1
      expect(after.intro.poolBuffers[1]).toBe(800_000) // untouched — buffer was already full
      expect(getDataLakeFillBits(after, 1)).toBe(200) // 10% of the 2,000 bits/sec reserved rate
      expect(after.intro.bits).toBe(1_000_000 - 200)
      expect(getDataLakeDepositedUnits(1)(after)).toBe(0) // not a whole unit yet
    })

    it('fills the lake buffer once enough overflow accumulates, latching boostersUnlocked permanently — a level-0 lake is exactly that one unit', () => {
      const state = fullBufferState()
      // At the flat 2,000 bits/sec reserved rate (10% lake speed: 200 bits/sec), the 8,000-bit
      // buffer takes 40s; the unconsumed remainder of this tick's overflow stays ordinary Bits.
      const after = tickPoolBufferFill(350)(state)
      expect(getDataLakeFillBits(after, 1)).toBe(kb1)
      expect(getDataLakeSpendableUnits(after, 1)).toBe(1)
      expect(isDataLakeBoosterUnlocked(after, 1)).toBe(true)
      expect(after.intro.bits).toBe(1_000_000 - 8000)
    })

    it('a lake whose buffer is already full stops absorbing overflow — same-reference no-op for that pool', () => {
      const base = fullBufferState()
      const state = {
        ...base,
        intro: {
          ...base.intro,
          dataLakes: { ...base.intro.dataLakes, 1: { ...getDataLakeTier(base, 1), fillBits: kb1, boostersUnlocked: true } },
        },
      }
      expect(isDataLakeBufferFull(state, 1)).toBe(true)
      expect(tickPoolBufferFill(5)(state)).toBe(state)
    })

    it('reports the buffer\'s own fill fraction separately from the lake total while pre-reset lake speed stays at 10%', () => {
      const withBuffer = depositedUnits => withIntro(createInitialGameState(), {
        dataLakes: {
          ...createInitialGameState().intro.dataLakes,
          1: { ...getDataLakeTier(createInitialGameState(), 1), capacityLevel: 1, depositedUnits, fillBits: unitBits1 * 0.5, boostersUnlocked: true },
        },
      })
      // The same half-filled buffer whether the lake already holds 0 or 3 completed disks.
      expect(getDataLakeCurrentDiskFillFraction(withBuffer(0), 1)).toBeCloseTo(0.5)
      expect(getDataLakeCurrentDiskFillFraction(withBuffer(3), 1)).toBeCloseTo(0.5)
      expect(getDataLakeOverflowRatePercent(withBuffer(0), 1)).toBe(10)
      expect(getDataLakeOverflowRatePercent(createInitialGameState(), 1)).toBe(10)
      const full = withIntro(createInitialGameState(), {
        dataLakes: { ...createInitialGameState().intro.dataLakes, 1: { ...getDataLakeTier(createInitialGameState(), 1), fillBits: unitBits1, boostersUnlocked: true } },
      })
      expect(getDataLakeCurrentDiskFillFraction(full, 1)).toBe(1)
    })

    it('is associative — splitting the same total elapsedSeconds into many small ticks produces the SAME lake fill as one big tick (a flat, un-tapered rate is trivially associative, but this guards against a future regression reintroducing a per-segment rate that isn\'t)', () => {
      const wholeState = fullBufferState()
      const tick = seconds => state => tickDataLakePoolDrain(seconds, state)(tickPoolBufferFill(seconds)(state))
      const wholeAfter = tick(2)(wholeState)

      let splitState = fullBufferState()
      for (let i = 0; i < 20; i += 1) {
        splitState = tick(0.1)(splitState)
      }

      expect(getDataLakeFillBits(wholeAfter, 1)).toBeCloseTo(getDataLakeFillBits(splitState, 1), 6)
      expect(getDataLakeDepositedUnits(1)(wholeAfter)).toBe(getDataLakeDepositedUnits(1)(splitState))
    })
  })

  describe('isDataLakePoolReady / isDataLakeBoosterUnlocked (gated on a real Storage disk built for the matching pool)', () => {
    it('isDataLakePoolReady is false before any disk is built for that pool', () => {
      const state = withIntro(createInitialGameState(), {})
      expect(isDataLakePoolReady(state, 1)).toBe(false)
    })

    it('isDataLakePoolReady is true the instant one disk has been built, regardless of the lake\'s own progress', () => {
      const state = withIntro(createInitialGameState(), { disksBuiltTotal: { [kb1]: 1 } })
      expect(isDataLakePoolReady(state, 1)).toBe(true)
    })

    it('isDataLakeBoosterUnlocked follows isDataLakePoolReady even with a totally untouched lake', () => {
      const state = withIntro(createInitialGameState(), { disksBuiltTotal: { [kb1]: 1 } })
      expect(getDataLakeDepositedUnits(1)(state)).toBe(0)
      expect(isDataLakeBoosterUnlocked(state, 1)).toBe(true)
    })

    it('isDataLakeBoosterUnlocked stays true via the legacy boostersUnlocked latch even if disksBuiltTotal were somehow absent (old-save compatibility)', () => {
      const state = withIntro(createInitialGameState(), {
        dataLakes: { ...createInitialGameState().intro.dataLakes, 1: { ...getDataLakeTier(createInitialGameState(), 1), boostersUnlocked: true } },
      })
      expect(isDataLakePoolReady(state, 1)).toBe(false)
      expect(isDataLakeBoosterUnlocked(state, 1)).toBe(true)
    })

    it('tickPoolBufferFill leaves bits/lake untouched by overflow while the pool has never built a disk, even with a full buffer and ample elapsed time', () => {
      const state = withIntro(createInitialGameState(), {
        byteCreated: true,
        bits: 1_000_000,
        // Stays below pool 2's own Capacity threshold (8,388,608 bits) so ONLY pool 1 is live —
        // otherwise pool 2 would also start reserving/spending intro.bits into its own (here
        // unseeded, so unconditionally room-having) buffer, defeating this test's own isolation.
        capacity: 5_000_000,
        speedCapacity: basisBitsForRawRate(256), // raw stream rate ≈ 256 B/s -> pool 1 Bandwidth 2,000 bits/sec, so the lake isn't maxed in one tick
        poolBuffers: { 1: 8_000_000 }, // already completely full
      })
      const after = tickPoolBufferFill(1000)(state)
      expect(after.intro.bits).toBe(1_000_000) // nothing spent — no valid destination for the overflow yet
      expect(getDataLakeDepositedUnits(1)(after)).toBe(0)
      expect(getDataLakeFillBits(after, 1)).toBe(0)
    })

    it('tickPoolBufferFill still leaves the lake untouched by AUTOMATIC overflow with only a single disk built — the pool must be entirely COMPLETE (isStoragePoolFullyBuilt), not merely isDataLakePoolReady\'s own single-disk gate — but the SAME single disk already makes manual filling available', () => {
      const state = withIntro(createInitialGameState(), {
        byteCreated: true,
        bits: 1_000_000,
        capacity: 5_000_000, // see the test above — stays below pool 2's own threshold
        poolBuffers: { 1: 8_000_000 },
        disksBuiltTotal: { [kb1]: 1 },
      })
      expect(isDataLakePoolReady(state, 1)).toBe(true)
      expect(isStoragePoolFullyBuilt(state, 1)).toBe(false)
      const after = tickPoolBufferFill(1000)(state)
      expect(after.intro.bits).toBe(1_000_000) // automatic overflow still hasn't started
      expect(getDataLakeFillBits(after, 1)).toBe(0)
      // Manual fill, by contrast, IS already available — it only needs isDataLakePoolReady.
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(true)
    })

    it('tickPoolBufferFill starts feeding the lake AUTOMATICALLY the very first tick its own pool becomes entirely complete', () => {
      const state = withIntro(createInitialGameState(), {
        byteCreated: true,
        bits: 1_000_000,
        capacity: 5_000_000,
        speedCapacity: basisBitsForRawRate(256), // raw stream rate ≈ 256 B/s, so the lake isn't maxed in a single tick
        poolBuffers: { 1: 8_000_000 },
        disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP, [kb10]: DISK_ARRAY_LADDER_CAP, [kb100]: DISK_ARRAY_LADDER_CAP },
      })
      expect(isStoragePoolFullyBuilt(state, 1)).toBe(true)
      const after = tickPoolBufferFill(1)(state)
      expect(after.intro.bits).toBeLessThan(1_000_000)
      expect(getDataLakeFillBits(after, 1)).toBeGreaterThan(0)
      // Complete now — manual fill is no longer the way in; automatic overflow has taken over.
      expect(isDataLakeManualFillAvailable(after, 1)).toBe(false)
    })
  })

  describe('boosterAuto latch and Foundry-reset lake replay', () => {
    const built = () => withIntro(createInitialGameState(), {
      byteCreated: true,
      disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP, [kb10]: DISK_ARRAY_LADDER_CAP, [kb100]: DISK_ARRAY_LADDER_CAP },
    })

    it('latches boosterAuto once the pool is fully built and keeps it through a Foundry reset', () => {
      const latched = tickDataLakeAutoConvert(built())
      expect(latched.intro.dataLakes[1].boosterAuto).toBe(true)
      expect(resetByteFoundry(latched).intro.dataLakes[1].boosterAuto).toBe(true)
      expect(createInitialGameState().intro.dataLakes[1].boosterAuto).toBe(false)
    })

    it('replays a lake capacity upgrade after a Foundry reset', () => {
      const state = built()
      const withLakeHighs = {
        ...state,
        intro: {
          ...state.intro,
          dataLakes: { ...state.intro.dataLakes, 1: { ...state.intro.dataLakes[1], capacityLevel: 1, purchased: 0 } },
        },
      }
      const reset = resetByteFoundry(withLakeHighs)
      expect(reset.intro.foundryResetCaps.lakes[1]).toEqual({ capacityLevel: 1, purchased: 0 })
      const rebuilt = {
        ...reset,
        intro: { ...reset.intro, disksBuiltTotal: state.intro.disksBuiltTotal },
      }
      const after = tickFoundryResetConvenience(rebuilt)
      expect(after.intro.dataLakes[1].capacityLevel).toBe(1)
    })

    it('replay buys every affordable Booster before a capacity upgrade can empty the lake', () => {
      const state = built()
      const seeded = {
        ...state,
        intro: {
          ...state.intro,
          dataLakes: { ...state.intro.dataLakes, 1: { ...state.intro.dataLakes[1], boostersUnlocked: true, capacityLevel: 1, purchased: 3, depositedUnits: 9 } },
          foundryResetCaps: { lakes: { 1: { capacityLevel: 2, purchased: 10 } } },
        },
      }
      const after = tickFoundryResetConvenience(seeded)
      expect(after.intro.dataLakes[1].purchased).toBe(5)
      expect(after.intro.dataLakes[1].capacityLevel).toBe(1)
      expect(after.intro.dataLakes[1].depositedUnits).toBe(0)
    })

    it('defers the capacity upgrade while Boosters remain, and runs it once the next Booster cannot fit or the entity is capped', () => {
      const state = built()
      const seed = (lake, intro = {}) => ({
        ...state,
        intro: {
          ...state.intro,
          ...intro,
          dataLakes: { ...state.intro.dataLakes, 1: { ...state.intro.dataLakes[1], boostersUnlocked: true, capacityLevel: 1, ...lake } },
          foundryResetCaps: { lakes: { 1: { capacityLevel: 2, purchased: 20 } } },
        },
      })
      // Empty lake, next cost fits capacity: wait for a refill and a buy first.
      expect(tickFoundryResetConvenience(seed({ purchased: 1, depositedUnits: 0 })).intro.dataLakes[1].capacityLevel).toBe(1)
      // Next cost exceeds the lake's capacity: the upgrade unblocks it.
      expect(tickFoundryResetConvenience(seed({ purchased: 10, depositedUnits: 10 })).intro.dataLakes[1].capacityLevel).toBe(2)
      // Entity at its cap: no Booster can be bought, so the upgrade still replays.
      const capped = seed({ purchased: 3, depositedUnits: 10 }, { computeCores: COMPUTE_ENTITY_CAP })
      expect(tickFoundryResetConvenience(capped).intro.dataLakes[1].capacityLevel).toBe(2)
    })

    it('keeps the latch through Prestige and a pool reset, clears it on Era ascension, and merges lake highs by max', () => {
      const latched = tickDataLakeAutoConvert(built())
      expect(latched.intro.dataLakes[1].boosterAuto).toBe(true)
      const withHighs = { ...latched, intro: { ...latched.intro, dataLakes: { ...latched.intro.dataLakes, 1: { ...latched.intro.dataLakes[1], capacityLevel: 2, purchased: 3 } } } }
      const purged = purgeGame({ ...withHighs, resources: { ...withHighs.resources, [MONEY_ID]: PURGE_THRESHOLD } })
      expect(purged.intro.dataLakes[1].boosterAuto).toBe(true)
      const merged = mergeFoundryUpgradeCaps(
        { lakes: { 1: { capacityLevel: 2, purchased: 1 } } },
        { lakes: { 1: { capacityLevel: 1, purchased: 4 } } },
      )
      expect(merged.lakes[1]).toEqual({ capacityLevel: 2, purchased: 4 })
      const eraReady = { ...withHighs, purge: { ...withHighs.purge, points: ERA_ELIGIBILITY_PP } }
      expect(eraGame(eraReady).intro.dataLakes[1].boosterAuto).toBe(false)
    })

    it('treats a latched lake as auto: no manual conversion start, and it buys when its pool is no longer fully built', () => {
      const latched = tickDataLakeAutoConvert(built())
      const rebuilding = {
        ...latched,
        intro: {
          ...latched.intro,
          disksBuiltTotal: { [kb1]: 1 },
          dataLakes: { ...latched.intro.dataLakes, 1: { ...latched.intro.dataLakes[1], depositedUnits: 1, capacityLevel: 1, boostersUnlocked: true } },
        },
      }
      expect(isStoragePoolFullyBuilt(rebuilding, 1)).toBe(false)
      expect(isDataLakeBoosterAuto(rebuilding, 1)).toBe(true)
      expect(isDataLakeAutoConvertStartAvailable(rebuilding, 1)).toBe(false)
      expect(tickDataLakeAutoConvert(rebuilding).intro.dataLakes[1].purchased).toBe(1)
    })
  })

  describe('capacity upgrade (available once the corresponding Storage array is fully built)', () => {
    const withLake = (state, tierIndex, overrides) => ({
      ...state,
      intro: {
        ...state.intro,
        dataLakes: { ...state.intro.dataLakes, [tierIndex]: { ...getDataLakeTier(state, tierIndex), ...overrides } },
      },
    })

    it('is NOT available for a fresh lake whose pool has never built the ×1 array', () => {
      const state = withIntro(createInitialGameState(), { ...noOtherUpgradesLeft })
      expect(isDataLakeCapacityDoublingAvailable(state, 1)).toBe(false)
    })

    it('is NOT available while the ×1 array is only PARTIALLY built (9 of 10)', () => {
      const state = withIntro(createInitialGameState(), {
        disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP - 1 },
        ...noOtherUpgradesLeft,
      })
      expect(isDataLakeCapacityDoublingAvailable(state, 1)).toBe(false)
    })

    it('becomes available the instant the ×1 array is fully built, even with the lake completely EMPTY', () => {
      const state = withIntro(createInitialGameState(), {
        disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP },
        ...noOtherUpgradesLeft,
      })
      expect(getDataLakeDepositedUnits(1)(state)).toBe(0)
      expect(isDataLakeCapacityDoublingAvailable(state, 1)).toBe(true)
      expect(isDataLakeCapacityDoublingTurnAvailable(state, 1)).toBe(true)
    })

    it('is NOT blocked by a higher-priority forced-order action (Disk Fill) — no longer part of the forced priority chain, same as Booster purchases', () => {
      const state = withIntro(createInitialGameState(), {
        disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP },
        disks: { [kb1]: 1 },
        ...noOtherUpgradesLeft,
      })
      expect(isDiskFillAvailable(state)).toBe(true)
      expect(isDataLakeCapacityDoublingAvailable(state, 1)).toBe(true)
      expect(isDataLakeCapacityDoublingTurnAvailable(state, 1)).toBe(true)
    })

    it('doubleDataLakeCapacity drains whatever the lake CURRENTLY holds (not necessarily full) and advances the level', () => {
      const state = withLake(
        withIntro(createInitialGameState(), { bits: 42, disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP }, ...noOtherUpgradesLeft }),
        1,
        { depositedUnits: 0, fillBits: 4321 },
      )
      const after = doubleDataLakeCapacity(1)(state)
      expect(after.intro.bits).toBe(42) // untouched — never spent Data Stream Bits
      expect(getDataLakeDepositedUnits(1)(after)).toBe(0)
      expect(getDataLakeFillBits(after, 1)).toBe(0)
      expect(getDataLakeCapacityLevel(after, 1)).toBe(1)
      expect(getDataLakeCapacity(after, 1)).toBe(10)
      // Doesn't disturb other lakes.
      expect(getDataLakeCapacityLevel(after, 2)).toBe(0)
    })

    it('is a no-op while not available (array not yet complete)', () => {
      const notAvailable = withIntro(createInitialGameState(), { ...noOtherUpgradesLeft })
      expect(doubleDataLakeCapacity(1)(notAvailable)).toBe(notAvailable)
    })

    it('succeeds even while a higher-priority forced-order action (Disk Fill) is also currently available — no longer arbitrated against it', () => {
      const state = withIntro(createInitialGameState(), {
        disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP },
        disks: { [kb1]: 1 },
        ...noOtherUpgradesLeft,
      })
      expect(isDiskFillAvailable(state)).toBe(true)
      const after = doubleDataLakeCapacity(1)(state)
      expect(getDataLakeCapacityLevel(after, 1)).toBe(1)
    })

    it('hard-caps at DATA_LAKE_CAPACITY_MAX_LEVEL — never advances past it even once every array is complete', () => {
      let state = withLake(
        withIntro(createInitialGameState(), { disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP, [kb10]: DISK_ARRAY_LADDER_CAP, [kb100]: DISK_ARRAY_LADDER_CAP }, ...noOtherUpgradesLeft }),
        1,
        { capacityLevel: DATA_LAKE_CAPACITY_MAX_LEVEL },
      )
      expect(isDataLakeCapacityMaxed(state, 1)).toBe(true)
      expect(isDataLakeCapacityDoublingAvailable(state, 1)).toBe(false) // maxed short-circuits regardless of array completion
      expect(doubleDataLakeCapacity(1)(state)).toBe(state)
    })

    it('follows the same decade-power-of-10 ladder as pool Capacity: 1 -> 10 -> 100 -> 1,000, unlocked by the smallest/middle/largest array in turn', () => {
      const expectedByLevel = [1, 10, 100, 1000]
      const requiredArraySizeByLevel = [kb1, kb10, kb100]
      expect(expectedByLevel.length - 1).toBe(DATA_LAKE_CAPACITY_MAX_LEVEL)
      let state = withIntro(createInitialGameState(), { ...noOtherUpgradesLeft })
      expect(getDataLakeCapacity(state, 1)).toBe(expectedByLevel[0])
      for (let level = 1; level <= DATA_LAKE_CAPACITY_MAX_LEVEL; level += 1) {
        expect(isDataLakeCapacityDoublingAvailable(state, 1)).toBe(false) // that level's own array not built yet
        state = withIntro(state, {
          disksBuiltTotal: { ...state.intro.disksBuiltTotal, [requiredArraySizeByLevel[level - 1]]: DISK_ARRAY_LADDER_CAP },
        })
        expect(isDataLakeCapacityDoublingAvailable(state, 1)).toBe(true)
        state = doubleDataLakeCapacity(1)(state)
        expect(getDataLakeCapacity(state, 1)).toBe(expectedByLevel[level])
      }
    })

    it('doubleDataLakeCapacity/isDataLakeCapacityDoublingAvailable are same-reference no-ops for an out-of-range tierIndex', () => {
      const state = withIntro(createInitialGameState(), { ...noOtherUpgradesLeft })
      expect(isDataLakeCapacityDoublingAvailable(state, 0)).toBe(false)
      expect(isDataLakeCapacityDoublingAvailable(state, DATA_LAKE_TIER_COUNT + 1)).toBe(false)
      expect(doubleDataLakeCapacity(0)(state)).toBe(state)
      expect(doubleDataLakeCapacity(DATA_LAKE_TIER_COUNT + 1)(state)).toBe(state)
    })
  })

  describe('buying Boosters (funded only from the lake\'s own banked units — see buyBooster in engine.js)', () => {
    const withLake = (state, tierIndex, overrides) => ({
      ...state,
      intro: {
        ...state.intro,
        dataLakes: { ...state.intro.dataLakes, [tierIndex]: { ...getDataLakeTier(state, tierIndex), ...overrides } },
      },
    })

    it('isBoosterPurchaseAvailable/buyBooster require boostersUnlocked, not just enough deposited', () => {
      const notUnlocked = withLake(createInitialGameState(), 1, { depositedUnits: 5, boostersUnlocked: false })
      expect(isBoosterPurchaseAvailable(notUnlocked, 1)).toBe(false)
      expect(buyBooster(1)(notUnlocked)).toBe(notUnlocked)

      const notEnough = withLake(createInitialGameState(), 1, { depositedUnits: 0, boostersUnlocked: true })
      expect(isBoosterPurchaseAvailable(notEnough, 1)).toBe(false)
    })

    it('buyBooster never interrupts the lake disk under way — its fillBits carry over, re-seated when a smaller slot opens', () => {
      const unit = getDataLakeUnitBits(1)
      // Level 1 (9 ×1 slots + the final unit): 5 banked, half a disk under way, next Cell costs 1.
      const midDisk = withLake(createInitialGameState(), 1, { depositedUnits: 5, fillBits: unit / 2, boostersUnlocked: true, capacityLevel: 1 })
      const bought = buyBooster(1, 1)(midDisk)
      expect(getDataLakeDepositedUnits(1)(bought)).toBe(4)
      expect(getDataLakeFillBits(bought, 1)).toBe(unit / 2)
      // Level 2: all nine ×1 disks + 1 ×10 banked (19), a ×10 disk 30% under way. Spending 1 unit
      // reopens a ×1 slot, so the carried 3 units' worth completes whole ×1 disks instead.
      const bigSlot = withLake(createInitialGameState(), 1, { depositedUnits: 19, fillBits: unit * 3, boostersUnlocked: true, capacityLevel: 2 })
      const after = buyBooster(1, 1)(bigSlot)
      const banked = s => getDataLakeDepositedUnits(1)(s) * unit + getDataLakeFillBits(s, 1)
      expect(banked(after)).toBe(banked(bigSlot) - unit) // nothing lost beyond the Cell's cost
    })

    it('buyBooster spends the cost off depositedUnits, keeps fillBits, increments purchased, and grants the compute-ladder entity', () => {
      const state = withLake(createInitialGameState(), 1, { depositedUnits: 5, fillBits: 123, boostersUnlocked: true, capacityLevel: 1 })
      expect(getBoosterPurchaseCost(1)(state)).toBe(1)
      const after = buyBooster(1)(state)
      expect(getDataLakeDepositedUnits(1)(after)).toBe(4)
      expect(getDataLakeFillBits(after, 1)).toBe(123)
      expect(after.intro.dataLakes[1].purchased).toBe(1)
      expect(after.intro.computeCores).toBe(1)
      // Next cost has escalated to 2.
      expect(getBoosterPurchaseCost(1)(after)).toBe(2)
    })

    // Disks are never broken, so a long run of purchases needs fresh exact change between buys.
    const refill = state => withLake(state, 1, { depositedUnits: 999, fillBits: kb1, boostersUnlocked: true, capacityLevel: DATA_LAKE_CAPACITY_MAX_LEVEL })

    it('tier-1 Boosters latch computeMergePageUnlocked via computeCoresEverEarned', () => {
      let state = refill(createInitialGameState())
      for (let i = 0; i < COMPUTE_CORES_PER_NODE; i += 1) {
        state = buyBooster(1)(refill(state))
      }
      expect(state.intro.computeMergePageUnlocked).toBe(true)
      expect(state.intro.computeCoresEverEarned).toBe(COMPUTE_CORES_PER_NODE)
    })

    it('computeCoresEverEarned is a monotonic LIFETIME counter, unaffected by spending Cores between purchases (regression — an earlier version derived it as max(previous, live balance), which re-read the CURRENT balance instead of truly accumulating, so spending Cores between purchases silently lost credit for everything earned before the most recent spend)', () => {
      let state = withLake(createInitialGameState(), 1, { depositedUnits: 1000, boostersUnlocked: true, capacityLevel: DATA_LAKE_CAPACITY_MAX_LEVEL })
      state = buyBooster(1)(refill(state))
      state = buyBooster(1)(refill(state))
      state = buyBooster(1)(refill(state))
      expect(state.intro.computeCores).toBe(3)
      expect(state.intro.computeCoresEverEarned).toBe(3)
      // Spend all 3 earned Cores (e.g. a merge or Boost activation) between purchases.
      state = { ...state, intro: { ...state.intro, computeCores: 0 } }
      for (let i = 0; i < 5; i += 1) {
        state = buyBooster(1)(refill(state))
      }
      expect(state.intro.computeCores).toBe(5)
      // 3 (before the spend) + 5 (after) = 8 lifetime-earned — NOT max(3, 5) = 5, which the old
      // live-balance-derived formula would have wrongly produced.
      expect(state.intro.computeCoresEverEarned).toBe(8)
    })

    it('buyBooster pauses at COMPUTE_ENTITY_CAP — a same-reference no-op once the compute-ladder entity is already full, however much the lake has banked', () => {
      let state = refill(createInitialGameState())
      state = { ...state, intro: { ...state.intro, computeCores: COMPUTE_ENTITY_CAP } }
      expect(isBoosterPurchaseAvailable(state, 1)).toBe(false)
      const after = buyBooster(1)(state)
      expect(after).toBe(state)
      expect(after.intro.computeCores).toBe(COMPUTE_ENTITY_CAP)
    })

    it('buyBooster resumes, capped to the room actually available, once the entity is spent back below COMPUTE_ENTITY_CAP', () => {
      let state = refill(createInitialGameState())
      state = { ...state, intro: { ...state.intro, computeCores: COMPUTE_ENTITY_CAP - 2 } }
      // Requesting far more than the 2 slots of room actually left still only grants 2.
      const after = buyBooster(1, Number.MAX_SAFE_INTEGER)(state)
      expect(after.intro.computeCores).toBe(COMPUTE_ENTITY_CAP)
    })

    it('isBoosterEntityAtCap is true only once the entity is actually full, distinct from merely being under-deposited', () => {
      const underDeposited = withLake(createInitialGameState(), 1, { depositedUnits: 0, boostersUnlocked: true })
      expect(isBoosterEntityAtCap(underDeposited, 1)).toBe(false)
      expect(isBoosterPurchaseAvailable(underDeposited, 1)).toBe(false) // for the other reason — not enough banked

      const wellFunded = refill(createInitialGameState())
      expect(isBoosterEntityAtCap(wellFunded, 1)).toBe(false)
      expect(isBoosterPurchaseAvailable(wellFunded, 1)).toBe(true)

      const atCap = { ...wellFunded, intro: { ...wellFunded.intro, computeCores: COMPUTE_ENTITY_CAP } }
      expect(isBoosterEntityAtCap(atCap, 1)).toBe(true)
      expect(isBoosterPurchaseAvailable(atCap, 1)).toBe(false)
    })

    it('startDataLakeAutoConvert buys immediately, without arming the flag, when already affordable', () => {
      const state = withIntro(withLake(createInitialGameState(), 1, { depositedUnits: 1, capacityLevel: 1, boostersUnlocked: true }), { disksBuiltTotal: { [kb1]: 1 } })
      const after = startDataLakeAutoConvert(1)(state)
      expect(after.intro.dataLakes[1].purchased).toBe(1)
      expect(after.intro.computeCores).toBe(1)
      expect(isDataLakeAutoConvertActive(after, 1)).toBe(false)
    })

    it('startDataLakeAutoConvert arms autoConvertActive, without buying yet, when not yet affordable', () => {
      const state = withIntro(withLake(createInitialGameState(), 1, { depositedUnits: 0, boostersUnlocked: true }), { disksBuiltTotal: { [kb1]: 1 } })
      const after = startDataLakeAutoConvert(1)(state)
      expect(isDataLakeAutoConvertActive(after, 1)).toBe(true)
      expect(after.intro.dataLakes[1].purchased).toBe(0)
    })

    it('isDataLakeAutoConvertStartAvailable/startDataLakeAutoConvert require unlocked, its pool ready, not already active, and room under the entity cap', () => {
      const base = withIntro(withLake(createInitialGameState(), 1, { boostersUnlocked: true }), { disksBuiltTotal: { [kb1]: 1 } })
      expect(isDataLakeAutoConvertStartAvailable(base, 1)).toBe(true)

      const notUnlocked = withLake(createInitialGameState(), 1, { boostersUnlocked: false })
      expect(isDataLakeAutoConvertStartAvailable(notUnlocked, 1)).toBe(false)
      expect(startDataLakeAutoConvert(1)(notUnlocked)).toBe(notUnlocked)

      const alreadyActive = withIntro(withLake(createInitialGameState(), 1, { boostersUnlocked: true, autoConvertActive: true }), { disksBuiltTotal: { [kb1]: 1 } })
      expect(isDataLakeAutoConvertStartAvailable(alreadyActive, 1)).toBe(false)
      expect(startDataLakeAutoConvert(1)(alreadyActive)).toBe(alreadyActive)

      const atCap = { ...base, intro: { ...base.intro, computeCores: COMPUTE_ENTITY_CAP } }
      expect(isDataLakeAutoConvertStartAvailable(atCap, 1)).toBe(false)
      expect(startDataLakeAutoConvert(1)(atCap)).toBe(atCap)

      // Regression: a legacy save carrying the old boostersUnlocked latch but whose pool has never
      // actually built a real disk this era must NOT be allowed to start a conversion — fillDataLakeManually
      // (isDataLakeManualFillAvailable's own isDataLakePoolReady gate) can never bank anything for it,
      // so arming autoConvertActive here would leave the control permanently stuck showing "converting"
      // with no way to ever clear it (see docs/DESIGN_HISTORY.md).
      const legacyLatchPoolNotReady = withLake(createInitialGameState(), 1, { boostersUnlocked: true })
      expect(isDataLakePoolReady(legacyLatchPoolNotReady, 1)).toBe(false)
      expect(isDataLakeAutoConvertStartAvailable(legacyLatchPoolNotReady, 1)).toBe(false)
      expect(startDataLakeAutoConvert(1)(legacyLatchPoolNotReady)).toBe(legacyLatchPoolNotReady)
    })

    it('startDataLakeAutoConvert still buys an already-affordable Cell under the legacy latch with no built disk (#1002)', () => {
      // The panel shows an enabled Buy button here (isBoosterPurchaseAvailable), so the click must work:
      // an immediate buy only spends banked units and never arms the conversion that gate guards.
      const legacyFunded = withLake(createInitialGameState(), 1, { depositedUnits: 1, capacityLevel: 1, boostersUnlocked: true })
      expect(isDataLakePoolReady(legacyFunded, 1)).toBe(false)
      expect(isBoosterPurchaseAvailable(legacyFunded, 1)).toBe(true)
      const after = startDataLakeAutoConvert(1)(legacyFunded)
      expect(after.intro.dataLakes[1].purchased).toBe(1)
      expect(after.intro.computeCores).toBe(1)
      expect(isDataLakeAutoConvertActive(after, 1)).toBe(false)
    })

    it('tickDataLakeAutoConvert fills from the pool buffer, then buys exactly 1 and stops — never a bulk/repeating buy', () => {
      let state = withIntro(withPoolBuffer(createInitialGameState(), kb1), {
        disksBuiltTotal: { [kb1]: 1 },
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), boostersUnlocked: true, autoConvertActive: true } },
      })
      // First tick: not yet affordable (nothing deposited yet), so it draws from the pool buffer
      // instead — the same fillDataLakeManually mechanism a manual click always used.
      state = tickDataLakeAutoConvert(state)
      expect(getDataLakeSpendableUnits(state, 1)).toBe(1) // exactly the next Booster's own cost, held in the 1-unit buffer
      expect(state.intro.dataLakes[1].purchased).toBe(0)
      expect(isDataLakeAutoConvertActive(state, 1)).toBe(true) // still running — hasn't bought yet

      // Second tick: now affordable — buys exactly 1 and stops.
      state = tickDataLakeAutoConvert(state)
      expect(state.intro.dataLakes[1].purchased).toBe(1)
      expect(state.intro.computeCores).toBe(1)
      expect(isDataLakeAutoConvertActive(state, 1)).toBe(false)

      // A further tick does nothing more — the flag is off, unlike the old persistent auto-buy.
      expect(tickDataLakeAutoConvert(state)).toBe(state)
    })

    it('tickDataLakeAutoConvert skips a lake with autoConvertActive false, even if affordable', () => {
      const state = withLake(createInitialGameState(), 1, { depositedUnits: 100, boostersUnlocked: true, autoConvertActive: false, capacityLevel: 3 })
      expect(tickDataLakeAutoConvert(state)).toBe(state)
    })

    it('automatically buys an affordable Booster from a completed 9/9/9 pool without an active one-shot conversion', () => {
      const state = withIntro(
        withLake(createInitialGameState(), 1, { depositedUnits: 1, boostersUnlocked: true, autoConvertActive: false, capacityLevel: 3 }),
        { disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP, [kb10]: DISK_ARRAY_LADDER_CAP, [kb100]: DISK_ARRAY_LADDER_CAP } },
      )
      const after = tickDataLakeAutoConvert(state)
      expect(after.intro.dataLakes[1].purchased).toBe(1)
      expect(after.intro.computeCores).toBe(1)
      expect(after.intro.dataLakes[1].autoConvertActive).toBe(false)
    })

    it('tickDataLakeAutoConvert stops cleanly, without buying, if the entity fills up some other way (e.g. a merge) while conversion is running', () => {
      const state = withLake(
        { ...createInitialGameState(), intro: { ...createInitialGameState().intro, computeCores: COMPUTE_ENTITY_CAP } },
        1,
        { depositedUnits: 100, boostersUnlocked: true, autoConvertActive: true },
      )
      const after = tickDataLakeAutoConvert(state)
      expect(isDataLakeAutoConvertActive(after, 1)).toBe(false)
      expect(after.intro.dataLakes[1].purchased).toBe(0) // no purchase happened — nothing to convert into
    })

    it('tickDataLakeAutoConvert defensively clears a flag stuck active on an un-ready pool, rather than spinning forever (regression: a state carrying autoConvertActive true with no way for fillDataLakeManually to ever bank anything — e.g. a legacy boostersUnlocked latch with no real disk built, or a raw Dev Mode edit — used to leave the control permanently stuck showing "converting")', () => {
      const state = withLake(createInitialGameState(), 1, { depositedUnits: 0, boostersUnlocked: true, autoConvertActive: true })
      expect(isDataLakePoolReady(state, 1)).toBe(false)
      const after = tickDataLakeAutoConvert(state)
      expect(isDataLakeAutoConvertActive(after, 1)).toBe(false)
      expect(after.intro.dataLakes[1].purchased).toBe(0)
      // Further ticks are a clean no-op — nothing left running to get stuck.
      expect(tickDataLakeAutoConvert(after)).toBe(after)
    })

    it('startDataLakeAutoConvert/tickDataLakeAutoConvert are driven by tickGame every tick', () => {
      const state = withIntro(withLake(createInitialGameState(), 1, { depositedUnits: 1, boostersUnlocked: true, autoConvertActive: true, capacityLevel: 1 }), { disksBuiltTotal: { [kb1]: 1 } })
      const after = tickGame(0.1)(state)
      expect(after.intro.dataLakes[1].purchased).toBe(1)
      expect(after.intro.computeCores).toBe(1)
    })

    it("lets Booster cost exceed capacity to create the pool-reset wall", () => {
      const maxed = withLake(createInitialGameState(), 1, {
        depositedUnits: 1000,
        boostersUnlocked: true,
        capacityLevel: DATA_LAKE_CAPACITY_MAX_LEVEL,
        purchased: 1000,
      })
      // Without the fix this would be 1001 — unaffordable forever, since depositedUnits can never
      // exceed the lake's own (now permanently fixed) 1,000-unit capacity.
      expect(getBoosterPurchaseCost(1)(maxed)).toBe(1001)
      expect(isBoosterPurchaseAvailable(maxed, 1)).toBe(false)
      expect(isDataLakeCapacityDoublingAvailable(maxed, 1)).toBe(false)

      expect(buyBooster(1)(maxed)).toBe(maxed)

      // Below the maxed capacity level, escalation is unaffected — this only kicks in once maxed.
      const notMaxed = withLake(createInitialGameState(), 1, { depositedUnits: 100, boostersUnlocked: true, capacityLevel: 2, purchased: 99 })
      expect(getBoosterPurchaseCost(1)(notMaxed)).toBe(100)
    })
  })

  describe('manual fill before pool completion (see fillDataLakeManually/isDataLakeManualFillAvailable in engine.js)', () => {
    it('is unavailable before the pool has ever built a real disk, even with plenty banked in its buffer', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 5), {})
      expect(isDataLakePoolReady(state, 1)).toBe(false)
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(false)
      expect(fillDataLakeManually(1)(state)).toBe(state)
    })

    it('is available once the pool has built one disk (isDataLakePoolReady) but is not yet entirely complete, with at least one unit\'s worth banked and more still needed for the next Booster', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 5), {
        disksBuiltTotal: { [kb1]: 1 }, // ready, but far from DISK_ARRAY_LADDER_CAP — pool not complete
      })
      expect(isStoragePoolFullyBuilt(state, 1)).toBe(false)
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(true)
    })

    it('is unavailable once the pool is entirely complete — automatic overflow takes over instead', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 5), {
        disksBuiltTotal: { [kb1]: DISK_ARRAY_LADDER_CAP, [kb10]: DISK_ARRAY_LADDER_CAP, [kb100]: DISK_ARRAY_LADDER_CAP },
      })
      expect(isStoragePoolFullyBuilt(state, 1)).toBe(true)
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(false)
      expect(fillDataLakeManually(1)(state)).toBe(state)
    })

    it('is unavailable once already enough is banked for the next Booster — nothing left to manually top up', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 5), {
        disksBuiltTotal: { [kb1]: 1 },
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), depositedUnits: 1, capacityLevel: 1, boostersUnlocked: true } },
      })
      // purchased defaults to 0, so the next Booster costs 1 — already exactly met.
      expect(getBoosterPurchaseCost(1)(state)).toBe(1)
      expect(getDataLakeDepositedUnits(1)(state)).toBe(1)
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(false)
    })

    it('does not START a lake disk unless the pool buffer is full', () => {
      const seed = withIntro(createInitialGameState(), { capacity: 8 * 2 ** 16, disksBuiltTotal: { [kb1]: 1 } })
      const capacity = getPoolBufferCapacity(seed, 1)
      const state = withPoolBuffer(seed, capacity - 1)
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(false)
      expect(fillDataLakeManually(1)(state)).toBe(state)
      expect(isDataLakeManualFillAvailable(withPoolBuffer(seed, capacity), 1)).toBe(true)
    })

    it('keeps filling a lake disk already under way from a pool that is no longer full', () => {
      const seed = withIntro(createInitialGameState(), {
        capacity: 8 * 2 ** 16,
        disksBuiltTotal: { [kb1]: 1 },
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), fillBits: kb1 / 2 } },
      })
      const state = withPoolBuffer(seed, 100)
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(true)
      const after = fillDataLakeManually(1)(state)
      expect(getDataLakeFillBits(after, 1)).toBe(kb1 / 2 + 100)
      expect(after.intro.poolBuffers[1]).toBe(0)
    })

    it('converts exactly enough units for the next Booster, spending only that much from the pool\'s own buffer', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 5), {
        disksBuiltTotal: { [kb1]: 1 },
      })
      const after = fillDataLakeManually(1)(state)
      // Next Booster costs 1 (purchased defaults to 0) — exactly 1 unit converted, not the whole
      // buffer's worth of 5.
      expect(getDataLakeSpendableUnits(after, 1)).toBe(1)
      expect(after.intro.poolBuffers[1]).toBe(kb1 * 4)
      expect(isBoosterPurchaseAvailable(after, 1)).toBe(true)
    })

    it('caps at whatever the buffer can actually afford when that\'s less than what the next Booster needs, as long as further progress at the SAME capacity level can still reach it', () => {
      // Booster #3 costs 3 units; capacity level 1 holds up to 10, so partial progress toward 3
      // stays genuine, reachable progress — never a spend a same-level Scale Out could erase.
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 2), {
        disksBuiltTotal: { [kb1]: 1 },
        disks: { [kb1]: 1 }, diskCache: { [kb1]: kb1 }, // disk and read cache full: nothing else claims the pool buffer
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), purchased: 2, capacityLevel: 1, boostersUnlocked: true } },
      })
      expect(getBoosterPurchaseCost(1)(state)).toBe(3)
      // One buffer unit per step: the full buffer moves into a ×1 disk (a timed transfer) before the
      // next unit can be taken from the (tiny, still-full) pool.
      const filled = fillDataLakeManually(1)(state)
      expect(fillDataLakeManually(1)(filled)).toBe(filled) // buffer full — nothing more until it moves
      const after = fillDataLakeManually(1)(tickDataLakeTransfers(1e6)(filled))
      expect(getDataLakeDepositedUnits(1)(after)).toBe(1)
      expect(getDataLakeSpendableUnits(after, 1)).toBe(2) // only what the pool could afford
      expect(after.intro.poolBuffers[1]).toBe(0)
      expect(isBoosterPurchaseAvailable(after, 1)).toBe(false) // still short of the 3 needed
    })

    it('refuses to fill at all when the next Booster\'s cost can never be reached at the lake\'s current capacity level — that spend would be irrecoverably erased by the Scale Out required to progress (see docs/DESIGN_HISTORY.md)', () => {
      // Booster #2 costs 2 units, but capacity level 0 caps the lake at 1 unit total — filling to
      // that 1-unit max still wouldn't afford Booster #2, and doubleDataLakeCapacity resets
      // depositedUnits/fillBits to 0 on every Scale Out, so that spend would be pure waste.
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 5), {
        disksBuiltTotal: { [kb1]: 1 },
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), purchased: 1, boostersUnlocked: true } },
      })
      expect(getDataLakeCapacity(state, 1)).toBe(1)
      expect(getBoosterPurchaseCost(1)(state)).toBe(2)
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(false)
      expect(fillDataLakeManually(1)(state)).toBe(state)
    })

    it('spends only the bits still needed to complete the currently-open slot when partial progress is already banked — not a naive whole-unit spend (see docs/DESIGN_HISTORY.md)', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 5), {
        disksBuiltTotal: { [kb1]: 1 },
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), fillBits: kb1 - 1 } },
      })
      // Booster #1 costs 1 unit, and the currently-open slot already has all but 1 bit of progress
      // banked toward it — completing it needs only that 1 bit, not a whole extra unitBits.
      expect(getBoosterPurchaseCost(1)(state)).toBe(1)
      const after = fillDataLakeManually(1)(state)
      expect(isDataLakeBufferFull(after, 1)).toBe(true)
      expect(after.intro.poolBuffers[1]).toBe(kb1 * 5 - 1)
    })

    it('is AVAILABLE with less than one whole unit banked when the currently-open slot needs even less than that to complete — the "at least a full unit" minimum only applies to a fresh, empty slot (see docs/DESIGN_HISTORY.md)', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), 1), {
        disksBuiltTotal: { [kb1]: 1 },
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), fillBits: kb1 - 1 } },
      })
      // Only 1 bit banked in the buffer — far less than a whole unitBits — but the open slot already
      // has all but 1 bit of progress, so that lone bit is genuinely enough to complete it.
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(true)
      const after = fillDataLakeManually(1)(state)
      expect(isDataLakeBufferFull(after, 1)).toBe(true)
      expect(after.intro.poolBuffers[1]).toBe(0)
    })

    it('never takes more than ONE buffer unit per step from the pool, however large the lake\'s next disk is', () => {
      // 9 ×1 + 9 ×10 already banked at capacity level 3 and Booster #101 costs 101: the next disk to
      // appear is a ×100 consolidation, but the pool only ever feeds the 1-unit buffer.
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 200), {
        disksBuiltTotal: { [kb1]: 1 },
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), depositedUnits: 99, purchased: 100, capacityLevel: 3, boostersUnlocked: true } },
      })
      expect(getDataLakeNextTransferTarget({ ...state, intro: { ...state.intro, dataLakes: { 1: { ...state.intro.dataLakes[1], fillBits: kb1 } } } }, 1)).toBe(100)
      expect(getBoosterPurchaseCost(1)(state)).toBe(101)
      const after = fillDataLakeManually(1)(state)
      expect(getDataLakeFillBits(after, 1)).toBe(kb1)
      expect(getDataLakeDepositedUnits(1)(after)).toBe(99)
      expect(after.intro.poolBuffers[1]).toBe(kb1 * 200 - kb1)
    })

    it('is unavailable once the lake has no open slot left at its current capacity level, even with plenty banked in the buffer', () => {
      const state = withIntro(withPoolBuffer(createInitialGameState(), kb1 * 5), {
        disksBuiltTotal: { [kb1]: 1 },
        dataLakes: { 1: { ...getDataLakeTier(createInitialGameState(), 1), depositedUnits: 1, purchased: 1, boostersUnlocked: true } },
      })
      // Capacity level 0 caps depositedUnits at 1 unit — already fully maxed there, so nothing more
      // can be deposited until the matching Storage array unlocks the next capacity level.
      expect(getDataLakeCapacity(state, 1)).toBe(1)
      expect(getBoosterPurchaseCost(1)(state)).toBe(2) // needs 1 more unit than currently banked
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(false)
      expect(fillDataLakeManually(1)(state)).toBe(state)
    })
  })

  it('a disk fully built AND full, whose tier has already moved past the level it requires, just sits idle instead of being liquidated (see docs/DESIGN_HISTORY.md)', () => {
    const state = withIntro(withPurchaseLevel(createInitialGameState(), tensTier.id, 4), {
      ...noOtherUpgradesLeft,
      disksBuiltTotal: { [kb10]: DISK_ARRAY_LADDER_CAP, [kb100]: DISK_ARRAY_LADDER_CAP },
      disks: { [kb10]: 2, [kb100]: 1 },
    })
    expect(isDiskRedeemable(state, kb10)).toBe(false)
    expect(isDiskFillAvailable(state)).toBe(false)
    // No liquidation mechanic exists any more — a plain tickGame pass leaves already-stranded,
    // already-full disks completely untouched.
    const after = tickGame(1, Number.MAX_SAFE_INTEGER)(state)
    expect(after.intro.disks[kb10]).toBe(2)
    expect(after.intro.disks[kb100]).toBe(1)
  })

  it('createInitialGameState seeds all DATA_LAKE_TIER_COUNT lakes fresh (0 deposited, locked Boosters)', () => {
    const lakes = createInitialGameState().intro.dataLakes
    expect(Object.keys(lakes)).toHaveLength(DATA_LAKE_TIER_COUNT)
    expect(lakes[1]).toEqual({
      depositedUnits: 0,
      fillBits: 0,
      lakeTransfer: null,
      acquiring: false,
      purchased: 0,
      boostersUnlocked: false,
      autoConvertActive: false,
      capacityLevel: 0,
      resetCount: 0,
      rebuilding: false,
      bandwidthSteps: 0,
      boosterAuto: false,
    })
  })

  describe('hierarchical lake disks: 1-unit buffer, timed transfers, 9 + buffer consolidation (#1087)', () => {
    const fullPool = { [kb1]: DISK_ARRAY_LADDER_CAP, [kb10]: DISK_ARRAY_LADDER_CAP, [kb100]: DISK_ARRAY_LADDER_CAP }
    // Pool 1 Bandwidth is exactly 2,000 bits/s here: buffer → ×1 moves at 2× (4,000 b/s), every
    // consolidation at 5× (10,000 b/s) — so a ×10 disk (80,000 bits) takes 8 s, ×100 80 s, ×1000 800 s.
    const lakeState = (lakePatch = {}, introPatch = {}) => withIntro(createInitialGameState(), {
      byteCreated: true,
      mainGameUnlocked: true,
      bits: 0,
      capacity: 5_000_000,
      speedCapacity: basisBitsForRawRate(256),
      disksBuiltTotal: fullPool,
      disks: fullPool,
      poolBuffers: { 1: 0 },
      dataLakes: {
        ...createInitialGameState().intro.dataLakes,
        1: { ...getDataLakeTier(createInitialGameState(), 1), capacityLevel: 3, resetCount: 1, boostersUnlocked: true, ...lakePatch },
      },
      ...introPatch,
    })
    const SECONDS = { 1: kb1 / 4000, 10: kb10 / 10_000, 100: kb100 / 10_000, 1000: kb1 * 1000 / 10_000, 10000: kb1 * 10000 / 10_000, 100000: kb1 * 100000 / 10_000 }

    it('sanity: the fixture\'s pool 1 Bandwidth is 2,000 bits/s', () => {
      expect(getStoragePoolBandwidth(lakeState(), 1)).toBe(2000)
    })

    // Every 9-disks-of-each-smaller-size + full-buffer boundary, in every pool-1 level.
    it.each([
      // [level, resetCount, depositedUnits, bufferFull, expectedTarget]
      [3, 1, 0, true, 1],
      [3, 1, 8, true, 1],
      [3, 1, 9, true, 10], // 9 × 1 KB + buffer → 10 KB
      [3, 1, 19, true, 10],
      [3, 1, 89, true, 10],
      [3, 1, 99, true, 100], // 9 × 10 + 9 × 1 + buffer → 100 KB
      [3, 1, 199, true, 100],
      [3, 1, 899, true, 100],
      [3, 1, 999, true, 1000], // 9 × 100 + 9 × 10 + 9 × 1 + buffer → 1000 KB (a Flush-unlocked slot)
      [3, 2, 1999, true, 1000],
      [3, 1, 1999, true, null], // the only ×1000 slot is taken
      [3, 9, 9999, true, null], // before the 10th Flush, this is a full lake
      [3, 10, 9999, true, 10_000],
      [3, 10, 10999, true, null], // leave the final unit in the buffer
      [3, 99, 99999, true, null],
      [3, 100, 99999, true, 100_000],
      [3, 0, 999, true, null], // no ×1000 slot before the first Flush: the lake is full
      [1, 0, 9, true, null], // level 1 has no ×10 slot: 9 + buffer is exactly its capacity
      [2, 0, 99, true, null],
      [2, 0, 9, true, 10],
      [3, 1, 5, false, null], // the buffer must be full
    ])('level %i / %i Flush(es), %i units banked, buffer full=%s → next transfer %s', (level, resetCount, units, bufferFull, expected) => {
      const state = lakeState({ capacityLevel: level, resetCount, depositedUnits: units, fillBits: bufferFull ? kb1 : kb1 / 2 })
      expect(getDataLakeNextTransferTarget(state, 1)).toBe(expected)
    })

    it.each([[1, 5], [10, 9], [100, 99], [1000, 999], [10_000, 9_999], [100_000, 99_999]])('a %i-unit transfer takes the buffer and %i units of smaller disks, and conserves every bit through start, flight and landing', (target, lowerUnits) => {
      const start = lakeState({ depositedUnits: lowerUnits, fillBits: kb1, resetCount: Math.max(1, target / 1000) })
      const before = getDataLakeBalanceUnits(start, 1)
      expect(before).toBe(lowerUnits + 1)

      const started = tickDataLakeTransfers(0)(start)
      expect(getDataLakeTransfer(started, 1)).toEqual({ target, movedBits: 0 })
      // Sources are consumed into the transfer: buffer emptied, lower disks removed from the counts.
      expect(getDataLakeFillBits(started, 1)).toBe(0)
      expect(getDataLakeDepositedUnits(1)(started)).toBe(lowerUnits - (target - 1))
      expect(getDataLakeBalanceUnits(started, 1)).toBeCloseTo(before, 9)

      const half = tickDataLakeTransfers(SECONDS[target] / 2)(started)
      expect(getDataLakeTransfer(half, 1).movedBits).toBeCloseTo(target * kb1 / 2, 3)
      expect(getDataLakeDepositedUnits(1)(half)).toBe(lowerUnits - (target - 1)) // nothing lands early
      expect(getDataLakeBalanceUnits(half, 1)).toBeCloseTo(before, 9) // never counted twice or dropped
      expect(getDataLakeSpendableUnits(half, 1)).toBe(lowerUnits - (target - 1)) // in-flight data is not spendable

      const landed = tickDataLakeTransfers(SECONDS[target] / 2 + 1e-6)(half)
      expect(getDataLakeTransfer(landed, 1)).toBeNull()
      expect(getDataLakeDepositedUnits(1)(landed)).toBe(lowerUnits + 1)
      expect(getDataLakeBalanceUnits(landed, 1)).toBeCloseTo(before, 9)
    })

    it('each consolidation empties its sources — 9 × 1 + buffer becomes exactly ONE ×10 disk and nine free ×1 slots', () => {
      const landed = tickDataLakeTransfers(1e6)(lakeState({ depositedUnits: 9, fillBits: kb1 }))
      expect(getDataLakeDiskCounts(landed, 1)).toEqual({ 1: 0, 10: 1, 100: 0, 1000: 0, 10000: 0, 100000: 0 })
      expect(isDataLakeBufferFull(landed, 1)).toBe(false)
    })

    it('a 1000 KB disk needs all of 9 × 100, 9 × 10, 9 × 1 and the buffer, and counts exactly one ×1000 disk when it lands', () => {
      const landed = tickDataLakeTransfers(1e6)(lakeState({ depositedUnits: 999, fillBits: kb1 }))
      expect(getDataLakeDiskCounts(landed, 1)).toEqual({ 1: 0, 10: 0, 100: 0, 1000: 1, 10000: 0, 100000: 0 })
      expect(getDataLakeDepositedUnits(1)(landed)).toBe(1000)
    })

    it('offline-sized (1 s) ticks equal the same time in live (0.1 s) ticks — pool feed, buffer and the full chain of transfers', () => {
      const start = lakeState({ depositedUnits: 98, fillBits: kb1 / 2 }, { bits: 5_000_000, poolBuffers: { 1: 800_000 }, diskCache: { [kb1]: kb1 } })
      const pipeline = seconds => state => tickDataLakeTransfers(seconds)(tickDataLakePoolDrain(seconds, state)(tickPoolBufferFill(seconds)(state)))
      let live = start
      for (let i = 0; i < 1000; i += 1) live = pipeline(0.1)(live)
      let offline = start
      for (let i = 0; i < 100; i += 1) offline = pipeline(1)(offline)
      // 100 s at 200 bits/s feeds up to 2.5 units into the lake either way (each unit's fill only
      // starts from a full pool buffer, #1047), so the lake clearly grew past its 98.5 start.
      expect(getDataLakeBalanceUnits(live, 1)).toBeGreaterThan(99.4)
      expect(getDataLakeBalanceUnits(offline, 1)).toBeCloseTo(getDataLakeBalanceUnits(live, 1), 1)
    })

    it.each([[1, 1000], [10, 10_000], [100, 100_000]])('at %i Flush(es) adding a %i-unit drive preserves capacity and exact whole-media payments', (resetCount, size) => {
      const capacity = (resetCount + 1) * 1000
      const banked = lakeState({ resetCount, depositedUnits: size, purchased: size - 1 })
      expect(getDataLakeCapacity(banked, 1)).toBe(capacity)
      expect(getDataLakeRepresentableUnits(banked, 1)).toBe(capacity - 1)
      expect(getDataLakeDiskSlotCounts(banked, 1)[size]).toBe(1)
      expect(getDataLakeDiskCounts(banked, 1)[size]).toBe(1)
      expect(getDataLakeBalanceUnits(buyBooster(1)(banked), 1)).toBe(0)

      const cannotBreak = lakeState({ resetCount, depositedUnits: size, purchased: size - 2 })
      expect(buyBooster(1)(cannotBreak)).toBe(cannotBreak)

      const full = lakeState({ resetCount, depositedUnits: capacity - 1, fillBits: kb1, purchased: capacity - 1 })
      expect(getDataLakeNextTransferTarget(full, 1)).toBeNull()
      expect(getDataLakeBalanceUnits(buyBooster(1)(full), 1)).toBe(0)
    })

    it('once Tape Drives unlock, staging pays exactly 345 from 350 by manual or automatic conversion', () => {
      const ready = lakeState({ depositedUnits: 1350, purchased: 344, fillBits: kb1 / 2 })
      expect(getDataLakeBoosterProgressPercent(ready, 1)).toBe(100)
      for (const buy of [startDataLakeAutoConvert(1), tickDataLakeAutoConvert]) {
        const after = buy(ready)
        expect(after.intro.dataLakes[1].purchased).toBe(345)
        expect(getDataLakeDepositedUnits(1)(after)).toBe(1005)
        expect(getDataLakeDiskCounts(after, 1)[1000]).toBe(1)
        expect(getDataLakeFillBits(after, 1)).toBe(kb1 / 2)
      }
      const exact = lakeState({ depositedUnits: 344, purchased: 344, fillBits: kb1 })
      expect(getDataLakeBalanceUnits(buyBooster(1)(exact), 1)).toBe(0)
      const below = lakeState({ depositedUnits: 344, purchased: 344, fillBits: kb1 / 2 })
      expect(buyBooster(1)(below)).toBe(below)
      // On the exact 1,000-unit consolidation boundary an armed, affordable purchase still
      // runs first and leaves the remaining 655 units, rather than turning them into tape.
      const armed = lakeState({ autoConvertActive: true, depositedUnits: 999, purchased: 344, fillBits: kb1 }, { disksBuiltTotal: { [kb1]: 1 } })
      const afterTick = tickDataLakeTransfers(0)(tickDataLakeAutoConvert(armed))
      expect(afterTick.intro.dataLakes[1].purchased).toBe(345)
      expect(getDataLakeBalanceUnits(afterTick, 1)).toBe(655)
      expect(getDataLakeTransfer(afterTick, 1)?.target).not.toBe(1000)
      const beforeTape = lakeState({ resetCount: 0, depositedUnits: 350, purchased: 344 })
      expect(buyBooster(1)(beforeTape)).toBe(beforeTape)
    })

    it('keeps a saved bank, buffer, and in-flight legacy ×1,000 transfer intact', () => {
      const legacy = lakeState({ resetCount: 100, depositedUnits: 10_002, fillBits: kb1 / 2, lakeTransfer: { target: 1000, movedBits: kb1 * 250 } })
      const loaded = normalizePoolMemoryCapacity(JSON.parse(JSON.stringify(legacy)))
      expect(getDataLakeBalanceUnits(loaded, 1)).toBe(getDataLakeBalanceUnits(legacy, 1))
      expect(getDataLakeTransfer(loaded, 1)).toEqual({ target: 1000, movedBits: kb1 * 250 })
      expect(getDataLakeDiskCounts(loaded, 1)[10_000]).toBe(1)
      expect(getDataLakeSpendableUnits(loaded, 1)).toBe(10_002)
      const landed = tickDataLakeTransfers(1e6)(loaded)
      expect(getDataLakeBalanceUnits(landed, 1)).toBe(getDataLakeBalanceUnits(legacy, 1))
      expect(getDataLakeDiskCounts(landed, 1)[1000]).toBe(1)
    })

    it('a transfer split into ticks of any size lands at the same moment (associative)', () => {
      const start = tickDataLakeTransfers(0)(lakeState({ depositedUnits: 99, fillBits: kb1 }))
      let split = start
      for (let i = 0; i < 400; i += 1) split = tickDataLakeTransfers(0.2)(split)
      const whole = tickDataLakeTransfers(80)(start)
      expect(getDataLakeTransfer(whole, 1)).toBeNull()
      expect(getDataLakeTransfer(split, 1)).toBeNull()
      expect(getDataLakeDepositedUnits(1)(split)).toBe(getDataLakeDepositedUnits(1)(whole))
    })

    it('a Booster bought mid-transfer spends only banked disks, leaves the transfer and the buffer\'s partial fill untouched, and nothing is lost on landing', () => {
      let state = lakeState({ depositedUnits: 119, fillBits: kb1, purchased: 9 }) // cost 10, paid by the ×10 disk
      state = tickDataLakeTransfers(0)(state) // 119 = 1×100 + 1×10 + 9×1: target is 10 (9 ones + buffer)
      expect(getDataLakeTransfer(state, 1).target).toBe(10)
      const inFlight = state.intro.dataLakes[1]
      state = { ...state, intro: { ...state.intro, dataLakes: { ...state.intro.dataLakes, 1: { ...inFlight, fillBits: kb1 / 4 } } } }
      const totalBefore = getDataLakeBalanceUnits(state, 1)
      const bought = buyBooster(1)(state)
      expect(bought.intro.dataLakes[1].purchased).toBe(10)
      expect(getDataLakeTransfer(bought, 1)).toEqual(getDataLakeTransfer(state, 1))
      expect(getDataLakeFillBits(bought, 1)).toBe(kb1 / 4)
      expect(getDataLakeBalanceUnits(bought, 1)).toBeCloseTo(totalBefore - 10, 9)
      const landed = tickDataLakeTransfers(1e6)(bought)
      expect(getDataLakeBalanceUnits(landed, 1)).toBeCloseTo(totalBefore - 10, 9)
      expect(getDataLakeTransfer(landed, 1)).toBeNull()
    })

    it('spending can never use data that is in flight: a lake whose only data is mid-transfer cannot buy', () => {
      const state = tickDataLakeTransfers(0)(lakeState({ depositedUnits: 9, fillBits: kb1 })) // 10 units, all in flight
      expect(getDataLakeSpendableUnits(state, 1)).toBe(0)
      expect(isBoosterPurchaseAvailable(state, 1)).toBe(false)
      expect(buyBooster(1)(state)).toBe(state)
      // The moment it lands the new ×10 disk pays a cost-10 Booster — nothing deadlocks.
      const landed = tickDataLakeTransfers(1e6)({ ...state, intro: { ...state.intro, dataLakes: { ...state.intro.dataLakes, 1: { ...state.intro.dataLakes[1], purchased: 9 } } } })
      expect(isBoosterPurchaseAvailable(landed, 1)).toBe(true)
    })

    it('never deadlocks at a Booster cost equal to the lake\'s whole capacity: the last unit is paid by the full buffer', () => {
      for (const [level, capacity] of [[1, 10], [2, 100], [3, 1000]]) {
        const state = lakeState({ capacityLevel: level, resetCount: 0, depositedUnits: capacity - 1, fillBits: kb1, purchased: capacity - 1 })
        expect(getBoosterPurchaseCost(1)(state)).toBe(capacity)
        expect(getDataLakeNextTransferTarget(state, 1)).toBeNull() // full: nothing left to move
        const bought = buyBooster(1)(state)
        expect(bought.intro.dataLakes[1].purchased).toBe(capacity)
        expect(getDataLakeBalanceUnits(bought, 1)).toBe(0)
      }
    })

    it('property: any arbitrary run of Booster purchases removes EXACTLY the cost from the lake, never more, never negative', () => {
      fc.assert(fc.property(
        fc.integer({ min: 0, max: 1999 }), fc.integer({ min: 0, max: 60 }), fc.boolean(), fc.integer({ min: 1, max: 6 }),
        (units, purchased, bufferFull, quantity) => {
          const state = lakeState({ depositedUnits: units, fillBits: bufferFull ? kb1 : 0, purchased })
          const spendable = getDataLakeSpendableUnits(state, 1)
          const after = buyBooster(1, quantity)(state)
          if (after === state) return true
          const bought = after.intro.dataLakes[1].purchased - purchased
          const cost = bought * purchased + (bought * (bought + 1)) / 2
          const lake = after.intro.dataLakes[1]
          expect(cost).toBeLessThanOrEqual(spendable)
          expect(getDataLakeSpendableUnits(after, 1)).toBe(spendable - cost)
          expect(lake.depositedUnits).toBeGreaterThanOrEqual(0)
          const counts = getDataLakeDiskCounts(after, 1)
          expect(counts[1] + 10 * counts[10] + 100 * counts[100] + 1000 * counts[1000]).toBe(lake.depositedUnits)
          return true
        },
      ), { numRuns: 200 })
    })

    it('pool isolation: a lake only ever moves its own data — other lakes, other pools\' buffers and disks are never touched', () => {
      const base = lakeState({ depositedUnits: 9, fillBits: kb1 })
      const other = { ...getDataLakeTier(base, 2), depositedUnits: 7, fillBits: 1234 }
      const state = {
        ...base,
        intro: {
          ...base.intro,
          poolBuffers: { ...base.intro.poolBuffers, 2: 555 },
          dataLakes: { ...base.intro.dataLakes, 2: other },
        },
      }
      const after = tickDataLakeTransfers(1e6)(state)
      expect(after.intro.dataLakes[2]).toBe(other)
      expect(after.intro.poolBuffers[2]).toBe(555)
      expect(after.intro.disks).toBe(state.intro.disks)
      expect(getDataLakeDepositedUnits(1)(after)).toBe(10)
    })

    it('a lake whose pool has built no disk yet moves nothing (same-reference no-op)', () => {
      const state = lakeState({ depositedUnits: 9, fillBits: kb1 }, { disksBuiltTotal: {}, disks: {} })
      expect(tickDataLakeTransfers(10)(state)).toBe(state)
    })

    it('only the START of filling toward a Booster waits for a full pool; afterwards it never waits for pool fullness, only for pool balance, until the Booster is bought', () => {
      const notFull = { poolBuffers: { 1: 400_000 }, diskCache: { [kb1]: kb1 } }
      const fresh = lakeState({ capacityLevel: 3 }, notFull)
      expect(isDataLakePoolDrainAvailable(fresh, 1)).toBe(false) // not started: needs a full pool
      const started = lakeState({ capacityLevel: 3, acquiring: true }, notFull)
      expect(isDataLakePoolDrainAvailable(started, 1)).toBe(true)
      expect(getDataLakeFillBits(tickDataLakePoolDrain(1e6)(started), 1)).toBe(kb1)
      // ...but with an empty pool there is simply nothing to take.
      expect(isDataLakePoolDrainAvailable(lakeState({ acquiring: true }, { poolBuffers: { 1: 0 }, diskCache: { [kb1]: kb1 } }), 1)).toBe(false)
      // A full-pool start marks the acquisition; buying the Booster clears it for the next one.
      const full = lakeState({ capacityLevel: 3, boosterAuto: true }, { poolBuffers: { 1: 800_000 }, diskCache: { [kb1]: kb1 } })
      const filling = tickDataLakePoolDrain(1)(full)
      expect(filling.intro.dataLakes[1].acquiring).toBe(true)
      const bought = buyBooster(1)({ ...filling, intro: { ...filling.intro, dataLakes: { ...filling.intro.dataLakes, 1: { ...filling.intro.dataLakes[1], depositedUnits: 1 } } } })
      expect(bought.intro.dataLakes[1].acquiring).toBe(false)
    })

    it('the pool tap bonus speeds a transfer ×(1 + bonus%) like every other pool consumer', () => {
      const slow = tickDataLakeTransfers(0)(lakeState({ depositedUnits: 9, fillBits: kb1 }))
      const fast = tickDataLakeTransfers(0)(lakeState({ depositedUnits: 9, fillBits: kb1 }, { poolTapBonusPercents: { 1: 100 } }))
      const movedSlow = getDataLakeTransfer(tickDataLakeTransfers(1)(slow), 1).movedBits
      const movedFast = getDataLakeTransfer(tickDataLakeTransfers(1)(fast), 1).movedBits
      expect(movedFast).toBeCloseTo(2 * movedSlow, 6)
    })

    it('a capacity upgrade and a Flush both empty the lake together with any in-flight transfer (no orphaned data)', () => {
      const storagePool = withIntro(lakeState({ capacityLevel: 1, resetCount: 0, depositedUnits: 3, fillBits: kb1 / 2, lakeTransfer: { target: 10, movedBits: 100 } }), {})
      const upgraded = doubleDataLakeCapacity(1)(storagePool)
      expect(upgraded.intro.dataLakes[1]).toMatchObject({ depositedUnits: 0, fillBits: 0, lakeTransfer: null, capacityLevel: 2 })
    })

    it('Reformat Byte Foundry and Reboot give fresh lakes (no transfer), while Purge keeps an in-flight transfer', () => {
      const state = lakeState({ lakeTransfer: { target: 100, movedBits: 4 * kb1 }, depositedUnits: 5 })
      expect(resetByteFoundry(state).intro.dataLakes[1].lakeTransfer).toBeNull()
      expect(purgeGame(state).intro.dataLakes[1].lakeTransfer).toEqual({ target: 100, movedBits: 4 * kb1 })
    })

    it('Flush needs a COMPLETELY full lake (disks, buffer and nothing in flight) and then empties the buffer and any transfer', () => {
      const wall = { depositedUnits: 999, fillBits: kb1, purchased: 1000, resetCount: 0, capacityLevel: 3 }
      expect(isStoragePoolFlushAvailable(lakeState(wall), 1)).toBe(true)
      expect(isStoragePoolFlushAvailable(lakeState({ ...wall, fillBits: kb1 / 2 }), 1)).toBe(false) // buffer not full
      expect(isStoragePoolFlushAvailable(lakeState({ ...wall, depositedUnits: 998 }), 1)).toBe(false) // a disk slot short
      expect(isStoragePoolFlushAvailable(lakeState({ ...wall, lakeTransfer: { target: 1, movedBits: 0 } }), 1)).toBe(false)
      const flushed = flushStoragePool(1)(lakeState(wall))
      expect(flushed.intro.dataLakes[1]).toMatchObject({ depositedUnits: 0, fillBits: 0, lakeTransfer: null, resetCount: 1 })
      // The first Flush's permanent capacity is exactly one ×1000 disk slot above the full ladder.
      expect(getDataLakeCapacity(flushed, 1)).toBe(2000)
      expect(getDataLakeRepresentableUnits(flushed, 1)).toBe(1999)
    })

    it('after a Flush the rebuilt lake climbs through ×1000 into its post-Flush capacity without ever exceeding it', () => {
      let state = lakeState({ depositedUnits: 1999, fillBits: kb1, resetCount: 1, capacityLevel: 3 })
      expect(getDataLakeCapacity(state, 1)).toBe(2000)
      expect(getDataLakeNextTransferTarget(state, 1)).toBeNull() // 999 + 1000 + buffer = full
      state = tickDataLakeTransfers(1e6)(state)
      expect(getDataLakeDepositedUnits(1)(state)).toBe(1999)
      expect(getDataLakeBalanceUnits(state, 1)).toBe(2000)
    })

    it('the collapsed percentage is min(100, banked ÷ next cost): <100%, exactly 100%, and capped above', () => {
      const lake = patch => lakeState({ purchased: 9, ...patch }) // cost 10
      expect(getDataLakeBoosterProgressPercent(lake({ depositedUnits: 0, fillBits: 0 }), 1)).toBe(0)
      expect(getDataLakeBoosterProgressPercent(lake({ depositedUnits: 3, fillBits: kb1 / 2 }), 1)).toBe(35)
      expect(getDataLakeBoosterProgressPercent(lake({ depositedUnits: 9, fillBits: kb1 * 0.99 }), 1)).toBe(99) // never rounds up to 100
      expect(getDataLakeBoosterProgressPercent(lake({ depositedUnits: 9, fillBits: kb1 }), 1)).toBe(100)
      expect(getDataLakeBoosterProgressPercent(lake({ depositedUnits: 110, fillBits: kb1 }), 1)).toBe(100)
    })

    it('the percentage counts in-flight transfer data, so it never dips while data moves, and tracks a purchase', () => {
      const idle = lakeState({ purchased: 19, depositedUnits: 9, fillBits: kb1 }) // 10 of 20
      expect(getDataLakeBoosterProgressPercent(idle, 1)).toBe(50)
      const moving = tickDataLakeTransfers(SECONDS[10] / 3)(tickDataLakeTransfers(0)(idle))
      expect(getDataLakeBoosterProgressPercent(moving, 1)).toBe(50)
      // A purchase re-reads the percentage against the NEXT (higher) cost.
      const ready = lakeState({ purchased: 4, depositedUnits: 6, fillBits: 0 }) // cost 5, 6 banked
      expect(getDataLakeBoosterProgressPercent(ready, 1)).toBe(100)
      const afterBuy = buyBooster(1)(ready) // spends 5 → 1 banked toward cost 6
      expect(getDataLakeBoosterProgressPercent(afterBuy, 1)).toBe(16)
    })

    it('a cost the lake can never hold reads below 100% and is flagged unreachable; a zero/unavailable cost reads 100%', () => {
      const full = lakeState({ capacityLevel: 1, resetCount: 0, depositedUnits: 9, fillBits: kb1, purchased: 10 }) // cost 11 > capacity 10
      expect(isDataLakeBoosterCostReachable(full, 1)).toBe(false)
      expect(getDataLakeBoosterProgressPercent(full, 1)).toBe(90)
      expect(getDataLakeBoosterProgressPercent(createInitialGameState(), 0)).toBe(100)
    })

    it('migrates an older lake without value loss or duplication — a virtual last unit becomes the buffer, partial slot progress banks whole units', () => {
      const normalize = lake => normalizePoolMemoryCapacity(lakeState(lake)).intro.dataLakes[1]
      // Old full level-1 lake: 10 deposited units (9 disks + the virtual unit) → 9 disks + a full buffer.
      expect(normalize({ capacityLevel: 1, resetCount: 0, depositedUnits: 10, fillBits: 0 })).toMatchObject({ depositedUnits: 9, fillBits: kb1 })
      // Old open ×100 slot with 40.5 units of progress → 40 whole units into the disks, half a unit in the buffer.
      const partial = normalize({ capacityLevel: 3, resetCount: 0, depositedUnits: 20, fillBits: kb1 * 40.5 })
      expect(partial.depositedUnits).toBe(60)
      expect(partial.fillBits).toBeCloseTo(kb1 / 2, 6)
      // Total data is conserved across the migration (units banked + fractional buffer).
      expect(partial.depositedUnits + partial.fillBits / kb1).toBeCloseTo(20 + 40.5, 9)
      // Post-Flush capacity is honoured (the old clamp ignored resetCount).
      expect(normalize({ capacityLevel: 3, resetCount: 1, depositedUnits: 1500, fillBits: 0 }).depositedUnits).toBe(1500)
    })

    it('migration is idempotent and keeps a valid in-flight transfer while dropping a corrupt one', () => {
      const once = normalizePoolMemoryCapacity(lakeState({ capacityLevel: 3, resetCount: 0, depositedUnits: 20, fillBits: kb1 * 40.5 }))
      expect(normalizePoolMemoryCapacity(once)).toBe(once)
      const valid = normalizePoolMemoryCapacity(lakeState({ lakeTransfer: { target: 10, movedBits: kb1 } }))
      expect(valid.intro.dataLakes[1].lakeTransfer).toEqual({ target: 10, movedBits: kb1 })
      expect(normalizePoolMemoryCapacity(valid)).toBe(valid)
      expect(normalizePoolMemoryCapacity(lakeState({ lakeTransfer: { target: 7, movedBits: 1 } })).intro.dataLakes[1].lakeTransfer).toBeNull()
      expect(normalizePoolMemoryCapacity(lakeState({ lakeTransfer: { target: 10, movedBits: -5 } })).intro.dataLakes[1].lakeTransfer).toEqual({ target: 10, movedBits: 0 })
    })

    it('migration keeps every banked unit for a Flush-expanded lake below capacity level 3 (edited/corrupt save)', () => {
      const lake = normalizePoolMemoryCapacity(lakeState({ capacityLevel: 0, resetCount: 1, depositedUnits: 700, fillBits: 0 })).intro.dataLakes[1]
      expect(lake.depositedUnits + lake.fillBits / kb1).toBeCloseTo(700, 9)
      // ...and the engine keeps them through the next transfers instead of clamping them away.
      let state = normalizePoolMemoryCapacity(lakeState({ capacityLevel: 1, resetCount: 1, depositedUnits: 500, fillBits: kb1 }))
      state = tickDataLakeTransfers(1e6)(state)
      expect(getDataLakeBalanceUnits(state, 1)).toBe(501)
    })

    it('an acquiring lake skips only the full-pool wait: it still yields to an empty disk and keeps the read cache\'s reservation', () => {
      const disks = { [kb1]: DISK_ARRAY_LADDER_CAP, [kb10]: 0, [kb100]: DISK_ARRAY_LADDER_CAP }
      const notFull = { poolBuffers: { 1: 400_000 }, diskCache: { [kb1]: kb1 }, disks }
      expect(isDataLakePoolDrainAvailable(lakeState({ capacityLevel: 3, acquiring: true }, notFull), 1)).toBe(false) // an empty disk comes first
      const reserved = lakeState({ capacityLevel: 3, acquiring: true }, { poolBuffers: { 1: 10_000 }, diskCache: {} })
      const reservation = getPoolCacheReservationBits(reserved, 1)
      expect(reservation).toBeGreaterThan(0)
      expect(tickDataLakePoolDrain(1e6)(reserved).intro.poolBuffers[1]).toBeGreaterThanOrEqual(reservation)
    })

    it('a disarmed, part-funded Provision Disk does not freeze an acquiring lake (regression: auto-convert stuck "converting")', () => {
      const built = { [kb1]: 9, [kb10]: 3 }
      const state = lakeState({ boostersUnlocked: true, capacityLevel: 3, acquiring: true, autoConvertActive: true, purchased: 5 }, {
        disksBuiltTotal: built, disks: built, diskCache: { [kb1]: kb1 }, poolBuffers: { 1: 400_000 },
        diskProvisionPasses: { [kb10]: 0.5 }, diskBuildQueued: false,
      })
      expect(isDataLakeManualFillAvailable(state, 1)).toBe(true)
      expect(isDataLakePoolDrainAvailable(state, 1)).toBe(true)
      // An ARMED build still takes priority.
      const armed = { ...state, intro: { ...state.intro, diskBuildQueued: true } }
      expect(isDataLakeManualFillAvailable(armed, 1)).toBe(false)
    })

    it('the manual / auto-convert path applies the same acquiring gates: it yields to an empty disk and never eats the read cache\'s reservation', () => {
      const base = { boostersUnlocked: true, capacityLevel: 3, acquiring: true, purchased: 5 }
      const emptyDisk = lakeState(base, { disksBuiltTotal: { [kb1]: 9, [kb10]: 3 }, disks: { [kb1]: 9, [kb10]: 2 }, poolBuffers: { 1: 400_000 }, diskCache: { [kb1]: kb1 } })
      expect(isDataLakeManualFillAvailable(emptyDisk, 1)).toBe(false)
      const partial = { [kb1]: 9, [kb10]: 3 }
      const reservedOnly = lakeState(base, { disksBuiltTotal: partial, disks: partial, poolBuffers: { 1: 4000 }, diskCache: {} })
      const reservation = getPoolCacheReservationBits(reservedOnly, 1)
      expect(reservation).toBeGreaterThan(4000 - 1)
      expect(isDataLakeManualFillAvailable(reservedOnly, 1)).toBe(false)
      const rich = lakeState(base, { disksBuiltTotal: partial, disks: partial, poolBuffers: { 1: 4000 + 8000 }, diskCache: {} })
      const after = fillDataLakeManually(1)(rich)
      expect(after.intro.poolBuffers[1]).toBeGreaterThanOrEqual(getPoolCacheReservationBits(rich, 1))
    })

    it('a transfer survives a save/reload round trip (JSON) unchanged', () => {
      const state = tickDataLakeTransfers(SECONDS[100] / 4)(tickDataLakeTransfers(0)(lakeState({ depositedUnits: 99, fillBits: kb1 })))
      const reloaded = normalizePoolMemoryCapacity(JSON.parse(JSON.stringify(state)))
      expect(reloaded.intro.dataLakes[1]).toEqual(state.intro.dataLakes[1])
    })

    it('end to end through tickGame: the pool feeds the buffer, transfers consolidate it, and a fully built pool\'s lake auto-buys Boosters without stalling', () => {
      let state = lakeState({ capacityLevel: 3, resetCount: 0, boosterAuto: true }, {
        bits: 1_000_000,
        poolBuffers: { 1: 800_000 },
        diskCache: { [kb1]: kb1 },
      })
      const seenTargets = new Set()
      let previousBalance = 0
      for (let i = 0; i < 4000; i += 1) {
        state = tickGame(1)(state)
        const transfer = getDataLakeTransfer(state, 1)
        if (transfer) seenTargets.add(transfer.target)
        const purchased = state.intro.dataLakes[1].purchased
        // Balance (everything the lake holds, plus what was spent on Boosters) only ever grows.
        const total = getDataLakeBalanceUnits(state, 1) + purchased * (purchased + 1) / 2
        expect(total).toBeGreaterThanOrEqual(previousBalance - 1e-6)
        previousBalance = total
      }
      expect(seenTargets.has(1)).toBe(true)
      expect(seenTargets.has(10)).toBe(true)
      expect(state.intro.dataLakes[1].purchased).toBeGreaterThan(0)
    })
  })

  describe('pool-local end-of-progression resets', () => {
    const pool1Sizes = [kb1, kb10, kb100]
    const updateLake = (state, poolIndex, updates) => withIntro(state, {
      dataLakes: {
        ...state.intro.dataLakes,
        [poolIndex]: { ...state.intro.dataLakes[poolIndex], ...updates },
      },
    })
    const completePool = (state, poolIndex = 1) => withIntro(state, {
      disksBuiltTotal: {
        ...state.intro.disksBuiltTotal,
        ...Object.fromEntries(pool1Sizes.map(size => [size * (1000 ** (poolIndex - 1)), DISK_ARRAY_LADDER_CAP])),
      },
    })

    it('grants neither reward nor exponent change when Compact Pool is ineligible', () => {
      const state = withIntro(createInitialGameState(), { unlockedDiskSteps: 3 })
      expect(flushStoragePool(1)(state)).toBe(state)
      expect(state.intro.poolExponentBonuses).toEqual({})
      expect(isAchievementEarned(state, 'reclaim1')).toBe(false)
    })

    it('has five Reclamation achievements and only upgrades each pool twice', () => {
      const group = ACHIEVEMENT_DEFINITIONS.filter(def => def.group === 'foundry')
      expect(group.map(def => def.id)).toEqual(['reclaim1', 'reclaim2', 'reclaim3', 'reclaim4', 'reclaim5'])
      expect(group.at(-1).condition.min).toBe(DATA_LAKE_TIER_COUNT)

      let state = completePool(createInitialGameState(), 1)
      state = withIntro(updateLake(state, 1, { capacityLevel: 3, depositedUnits: 1000, purchased: 1000 }), {
        unlockedDiskSteps: 3,
        capacity: 8 * 1024 ** 2,
      })
      const baseline = getDataStreamSpeedExponent(state.intro)
      const first = flushStoragePool(1)(state)
      expect(first.intro.poolExponentBonuses[1]).toBe(1)
      expect(isAchievementEarned(first, 'reclaim1')).toBe(true)
      expect(isAchievementEarned(first, 'reclaim2')).toBe(false)
      expect(getDataStreamSpeedExponent(first.intro)).toBeGreaterThan(baseline)
      expect(getDataStreamSpeedExponent(first.intro)).toBeCloseTo(0.559, 12) // 1 earned step (0.9) × 1 unearned step at Reclamation I's 2% (0.98)
      // Reformat wipes the lake's local resetCount but must not make the next eligible
      // Compact Pool repeat reward I instead of unlocking reward II.
      const reformatted = resetByteFoundry(first)
      expect(reformatted.intro.dataLakes[1].resetCount).toBe(0)
      expect(reformatted.intro.poolExponentBonuses[1]).toBe(1)
      const readyAgain = withIntro(completePool(reformatted), {
        dataLakes: { ...reformatted.intro.dataLakes, 1: { ...reformatted.intro.dataLakes[1], capacityLevel: 3, rebuilding: false, depositedUnits: 1000, purchased: 1000 } },
      })
      const second = flushStoragePool(1)(readyAgain)
      expect(second.intro.dataLakes[1].resetCount).toBe(1)
      expect(second.intro.poolExponentBonuses[1]).toBe(2)
      expect(getDataStreamSpeedExponent(second.intro)).toBeCloseTo(0.595, 12)
      const thirdReady = withIntro(completePool(second), {
        dataLakes: { ...second.intro.dataLakes, 1: { ...second.intro.dataLakes[1], rebuilding: false, depositedUnits: 3000, purchased: 3000 } },
      })
      const third = flushStoragePool(1)(thirdReady)
      expect(third.intro.dataLakes[1].resetCount).toBe(2) // resetCount restarted at 0 on Reformat
      expect(third.intro.poolExponentBonuses[1]).toBe(2)
      expect(getDataStreamSpeedExponent(third.intro)).toBeCloseTo(getDataStreamSpeedExponent(second.intro), 12)
    })

    it('Reclamation levels I/II raise the plain disk-size step to 2%/3%; III/IV add 5% lake speed each', () => {
      const poolsCompacted = count => ({
        ...createInitialGameState(),
        intro: { ...createInitialGameState().intro, unlockedDiskSteps: 3, poolExponentBonuses: Object.fromEntries(Array.from({ length: count }, (_, i) => [i + 1, 1])) },
      })
      // 3 unlocked steps = 2 plain within-pool steps (pool 1's two), none earned by the (level-1) bonus map besides pool 1's first.
      const exponentAt = state => getDataStreamSpeedExponent(state.intro)
      expect([0, 1, 2, 3, 6, 8, 10].map(count => getReclamationLevel(poolsCompacted(count).intro))).toEqual([0, 1, 1, 2, 3, 4, 5])
      // Only real pools (1..10) count; junk keys from a hand-edited save do not.
      expect(getReclamationLevel({ poolExponentBonuses: { 1: 2, foo: 1, 0: 1, 11: 1 } })).toBe(1)
      expect(exponentAt(poolsCompacted(0))).toBeCloseTo(1 - 0.5 * 0.99 ** 2, 12)
      expect(exponentAt(poolsCompacted(1))).toBeCloseTo(1 - 0.5 * 0.9 * 0.98, 12) // first step earned, second plain at 2%
      expect(exponentAt(poolsCompacted(3))).toBeCloseTo(1 - 0.5 * 0.9 * 0.97, 12) // level II: plain step at 3%
      expect(exponentAt(poolsCompacted(6))).toBeCloseTo(exponentAt(poolsCompacted(3)), 12) // III/IV add no further disk step
      expect(exponentAt(poolsCompacted(8))).toBeCloseTo(exponentAt(poolsCompacted(3)), 12)
      expect(exponentAt(poolsCompacted(10))).toBeCloseTo(exponentAt(poolsCompacted(3)), 12) // V (grand) is the free Bitrate upgrade, not an exponent step
      const lake = count => getDataLakeOverflowRatePercent(poolsCompacted(count), 1)
      expect([0, 1, 3, 6, 8, 10].map(lake)).toEqual([10, 10, 10, 15, 20, 20])
      expect(getDataLakeOverflowRatePercent(poolsCompacted(6), 7)).toBe(15) // global: every lake
      expect(getDataLakeOverflowRatePercent(updateLake(poolsCompacted(10), 1, { resetCount: 2 }), 1)).toBe(40)
    })

    it('requires 9/9/9, a full lake, and an unreachable next Booster', () => {
      let state = completePool(createInitialGameState())
      state = updateLake(state, 1, { capacityLevel: 3, depositedUnits: 1000, purchased: 999 })
      expect(isStoragePoolFlushAvailable(state, 1)).toBe(false) // next cost still fits
      state = updateLake(state, 1, { purchased: 1000 })
      expect(isStoragePoolFlushAvailable(state, 1)).toBe(true)
      expect(isStoragePoolFlushAvailable(updateLake(state, 1, { depositedUnits: 999 }), 1)).toBe(false)
    })

    it('empties only its pool, permanently grows lake capacity, and rebuilds sequentially for free', () => {
      let state = completePool(createInitialGameState())
      state = withIntro(updateLake(state, 1, { capacityLevel: 3, depositedUnits: 1000, purchased: 1000 }), {
        disks: { [kb1]: 9, [kb10]: 9, [kb100]: 9 },
        poolBuffers: { 1: 123, 2: 456 },
        capacity: 8 * 1024 ** 2, // pool 1 live with room for every KB disk size (rebuilds wait on pool Capacity)
      })
      const reset = flushStoragePool(1)(state)
      expect(reset.intro.poolExponentBonuses[1]).toBe(1)
      expect(isAchievementEarned(reset, 'reclaim1')).toBe(true)
      expect(getDataLakeCapacity(reset, 1)).toBe(2000)
      expect(reset.intro.dataLakes[1].resetCount).toBe(1)
      expect(reset.intro.dataLakes[1].purchased).toBe(1000)
      expect(reset.intro.poolBuffers).toMatchObject({ 1: 0, 2: 456 })
      expect(isLaterPoolProvisioningLocked(reset, 2)).toBe(true)
      expect(isStoragePoolRebuilding(reset, 1)).toBe(true)
      expect(isProvisionDiskAvailable(reset)).toBe(false)
      expect(provisionDisk(reset)).toBe(reset)
      // Queueing is allowed (it just waits), but nothing is provisioned while the pool rebuilds.
      expect(tickQueuedDiskBuild(1)(queueDiskBuild(reset))).toEqual(queueDiskBuild(reset))
      const first = tickPoolResetReprovision(reset)
      expect(first.intro.disksBuiltTotal[kb1]).toBe(1)
      expect(tickPoolResetReprovision(first)).toBe(first) // first disk must fill before the next appears
      const filled = withIntro(first, { disks: { ...first.intro.disks, [kb1]: 1 } })
      expect(tickPoolResetReprovision(filled).intro.disksBuiltTotal[kb1]).toBe(2)
      expect(getDataLakeOverflowRatePercent(reset, 1)).toBe(20) // 10 base + 10 per flush

      const purged = purgeGame(withMoney(reset, PURGE_THRESHOLD))
      expect(purged.intro.poolResetRebuildingCount).toBe(1)
      expect(tickPoolResetReprovision(purged).intro.disksBuiltTotal[kb1]).toBe(1)
    })

    it('does not restore an empty shell or lose a proven first fill if Factory spends it', () => {
      const base = completePool(createInitialGameState())
      const flushed = flushStoragePool(1)(withIntro(updateLake(base, 1, {
        capacityLevel: 3, depositedUnits: 1000, purchased: 1000,
      }), { capacity: 8 * 1024 ** 2 }))
      const shell = { ...tickPoolResetReprovision(flushed), purchaseLevels: { [tensTier.id]: 2 } }
      expect(getPoolFlushRecovery(shell, 1)).toMatchObject({ restored: 0, total: 27 })
      expect(getPoolFlushRecovery(shell, 2)).toBeNull()
      const inFlight = withIntro(shell, {
        diskCache: { [kb1]: kb1 },
        diskReadCacheFlush: { [kb1]: { remainingSeconds: 0.1, totalSeconds: 1 } },
      })
      const landed = tickDiskAutoFill(1)(inFlight)
      expect(landed.intro.disks[kb1]).toBe(1)
      expect(getPoolFlushRecovery(landed, 1).restored).toBe(1)
      const spent = tickDiskPull({ ...landed, purchaseLevels: { [tensTier.id]: 1 } })
      expect(spent.intro.disks[kb1] ?? 0).toBe(0)
      expect(getPoolFlushRecovery(spent, 1).restored).toBe(1)
      expect(getPoolFlushRecovery(purgeGame(withMoney(spent, PURGE_THRESHOLD)), 1).restored).toBe(1)
      expect(getPoolFlushRecovery(resetByteFoundry(spent), 1)).toBeNull()
    })

    it('waits past the final shell and a mere refill, then hides on the authoritative final fill', () => {
      let state = completePool(createInitialGameState())
      state = withIntro(updateLake(state, 1, { rebuilding: true }), {
        capacity: 8 * 1024 ** 2,
        poolResetRebuildingCount: 1,
        poolFlushRecovery: { 1: { [kb1]: 9, [kb10]: 9, [kb100]: 8 } },
        disks: { [kb1]: 9, [kb10]: 9, [kb100]: 7 },
      })
      const finalShell = tickPoolResetReprovision(state)
      expect(isStoragePoolRebuilding(finalShell, 1)).toBe(false)
      expect(getPoolFlushRecovery(finalShell, 1).restored).toBe(26)
      const fill = current => tickDiskWriteCache(1)(withIntro(current, {
        diskWriteCache: { [kb100]: { sourceSize: kb10, collectedBits: kb100 - 1, segmentsCollected: 9, transfers: [] } },
        poolBuffers: { 1: kb100 },
      }))
      const refill = fill(finalShell)
      expect(refill.intro.disks[kb100]).toBe(8)
      expect(getPoolFlushRecovery(refill, 1).restored).toBe(26)
      const finished = fill(refill)
      expect(finished.intro.disks[kb100]).toBe(9)
      expect(getPoolFlushRecovery(finished, 1)).toBeNull()
      expect(getPoolFlushRecovery(withIntro(finished, { disks: {} }), 1)).toBeNull()
    })

    it('bounds older unfinished recovery from proven previous shells, never from all empty shells', () => {
      const base = completePool(createInitialGameState())
      const legacy = withIntro(updateLake(base, 1, { rebuilding: true }), {
        poolResetRebuildingCount: 1,
        disks: {},
      })
      expect(getPoolFlushRecovery(legacy, 1)).toMatchObject({ restored: 24, total: 27 })
      const afterShellGate = tickPoolResetReprovision(legacy)
      expect(isStoragePoolRebuilding(afterShellGate, 1)).toBe(false)
      expect(getPoolFlushRecovery(afterShellGate, 1).restored).toBe(24)
      expect(getPoolFlushRecovery(base, 1)).toBeNull()
    })

    it('keeps legacy Reclamation flags and the exponent upgrades through Purge, Reformat and Reboot', () => {
      const initial = createInitialGameState()
      const awarded = {
        ...initial,
        achievements: { ...initial.achievements, earned: { pool01ResetI: true, pool01ResetII: true, pool04ResetI: true } },
        intro: { ...initial.intro, unlockedDiskSteps: 14, poolExponentBonuses: { 1: 2, 4: 1 } },
      }
      const expected = awarded.intro.poolExponentBonuses
      const purged = purgeGame(withMoney(awarded, PURGE_THRESHOLD))
      expect(purged.intro.poolExponentBonuses).toEqual(expected)
      const reformatted = resetByteFoundry(awarded)
      expect(reformatted.intro.poolExponentBonuses).toEqual(expected)
      const rebooted = eraGame({ ...awarded, purge: { ...awarded.purge, points: ERA_ELIGIBILITY_PP } })
      expect(rebooted.intro.poolExponentBonuses).toEqual(expected)
      expect(rebooted.intro.unlockedDiskSteps).toBe(14)
      expect(rebooted.achievements.earned).toMatchObject(awarded.achievements.earned)
      expect(getDataStreamSpeedExponent(rebooted.intro)).toBeCloseTo(
        getDataStreamSpeedExponent(awarded.intro), 12
      )
    })

    it('grandfathers recorded earlier pool resets on old save load', () => {
      const initial = createInitialGameState()
      const old = withIntro(initial, {
        unlockedDiskSteps: 9,
        poolExponentBonuses: undefined,
        dataLakes: {
          ...initial.intro.dataLakes,
          1: { ...initial.intro.dataLakes[1], resetCount: 2 },
          3: { ...initial.intro.dataLakes[3], resetCount: 1 },
        },
      })
      const migrated = normalizePoolMemoryCapacity(old)
      expect(migrated.intro.poolExponentBonuses).toMatchObject({ 1: 2, 3: 1 })
      const withBadges = tickGame(0)(migrated)
      expect(isAchievementEarned(withBadges, 'reclaim1')).toBe(true) // 2 distinct pools compacted
      expect(isAchievementEarned(withBadges, 'reclaim2')).toBe(false) // needs 3
    })

    it('auto-buys reachable Boosters only after rebuild and grants bandwidth from reset two onward', () => {
      let rebuilt = completePool(createInitialGameState())
      rebuilt = updateLake(rebuilt, 1, { resetCount: 1, capacityLevel: 3, depositedUnits: 1, purchased: 0 })
      rebuilt = withIntro(rebuilt, { poolResetCount: 1 })
      expect(tickDataLakeAutoConvert(rebuilt).intro.dataLakes[1].purchased).toBe(1)
      const afterPurge = purgeGame(withMoney(rebuilt, PURGE_THRESHOLD))
      expect(afterPurge.intro.poolResetCount).toBe(1)
      expect(tickDataLakeAutoConvert(updateLake(afterPurge, 1, { depositedUnits: 1, purchased: 0 })).intro.dataLakes[1].purchased).toBe(1)

      let wall = updateLake(rebuilt, 1, { depositedUnits: 2000, purchased: 2000 })
      const second = flushStoragePool(1)(wall)
      expect(second.intro.dataLakes[1].resetCount).toBe(2)
      expect(second.intro.poolExponentBonuses[1]).toBe(2)
      expect(getDataLakeOverflowRatePercent(second, 1)).toBe(30)
      expect(second.intro.dataLakes[1].bandwidthSteps).toBe(0)

      const capacityVisible = withIntro(createInitialGameState(), { capacity: 8 * 1000 ** 4 })
      const capped = updateLake(updateLake(capacityVisible, 1, { bandwidthSteps: 20 }), 2, { bandwidthSteps: 0 })
      const raised = updateLake(capped, 2, { bandwidthSteps: 20 })
      expect(getStoragePoolBandwidth(raised, 1)).toBeGreaterThanOrEqual(getStoragePoolBandwidth(capped, 1))
    })
  })

  it('purgeGame carries dataLakes (depositedUnits/fillBits/purchased/boostersUnlocked/autoConvertActive/capacityLevel) through a real Prestige unchanged', () => {
    const seededLake = {
      depositedUnits: 3,
      fillBits: 456,
      purchased: 4,
      boostersUnlocked: true,
      autoConvertActive: true,
      capacityLevel: 2,
    }
    const state = withMoney(
      withIntro(createInitialGameState(), {
        dataLakes: { ...createInitialGameState().intro.dataLakes, 1: seededLake },
      }),
      PURGE_THRESHOLD,
    )
    const after = purgeGame(state)
    expect(after.intro.dataLakes[1]).toEqual(seededLake)
    expect(after.intro.dataLakes[2]).toEqual(createInitialGameState().intro.dataLakes[2])
  })

  it('eraGame resets dataLakes with the rest of the Foundry on Era ascension', () => {
    const seededLake = {
      depositedUnits: 3,
      fillBits: 456,
      purchased: 4,
      boostersUnlocked: true,
      autoConvertActive: true,
      capacityLevel: 2,
    }
    const state = eraEligibleState({
      intro: {
        ...eraEligibleState().intro,
        dataLakes: { ...createInitialGameState().intro.dataLakes, 1: seededLake },
      },
    })
    const after = eraGame(state)
    expect(after.intro.dataLakes).toEqual(createInitialGameState().intro.dataLakes)
    expect(after.intro.dataLakes[1]).not.toEqual(seededLake)
  })
})

describe('purgeGame unboundedUnlocked latch', () => {
  it('sets purge.unboundedUnlocked when Auto-Prestige is upgraded to 1 s or less', () => {
    const slow = withMoney(withOverflowMode(createInitialGameState(), 10), PURGE_THRESHOLD)
    expect(purgeGame(slow).purge.unboundedUnlocked).toBe(false)
    expect(isOverflowModeUnlocked(slow)).toBe(false)

    const state = withMoney(withOverflowMode(createInitialGameState()), PURGE_THRESHOLD)
    const after = purgeGame(state)
    expect(after.purge.unboundedUnlocked).toBe(true)
    expect(isOverflowModeUnlocked(after)).toBe(true)
  })
})

describe('Buy max mode', () => {
  const blockCost = level => getTierCost(tensTier, level) * DEFAULT_PURCHASE_BLOCK_SIZE

  it('unlocks only through the Buy-max rush achievement (or the legacy flag), not by Purge or Era count', () => {
    const state = createInitialGameState()
    expect(isBuyMaxUnlocked(state)).toBe(false)
    expect(isBuyMaxUnlocked({ ...state, purge: { ...state.purge, count: 1 } })).toBe(false)
    expect(isBuyMaxUnlocked({ ...state, era: { count: 1 } })).toBe(false)
    expect(isBuyMaxUnlocked({ ...state, buyMaxUnlocked: true })).toBe(true)
  })

  it('the Buy-max rush achievement unlocks Buy max', () => {
    const state = createInitialGameState()
    expect(isBuyMaxUnlocked(state)).toBe(false)
    const after = withRapidClickBest(BUY_MAX_RUSH_CLICKS)(state)
    expect(after.achievements.earned.buyMaxRush).toBe(true)
    expect(isBuyMaxUnlocked(after)).toBe(true)
  })

  describe('recordRapidClick', () => {
    const run = (keys, step = 50) => {
      let rush = resetRapidClicks()
      let hit = false
      keys.forEach((key, i) => { ({ rush, hit } = recordRapidClick(rush, key, i * step)) })
      return hit
    }
    it('hits on 10 clicks of one button within the window', () => {
      expect(run(Array(BUY_MAX_RUSH_CLICKS).fill('a'))).toBe(true)
    })
    it('misses on 9 clicks, a different button in between, or a slow run', () => {
      expect(run(Array(BUY_MAX_RUSH_CLICKS - 1).fill('a'))).toBe(false)
      expect(run([...Array(5).fill('a'), 'b', ...Array(5).fill('a')])).toBe(false)
      expect(run(Array(BUY_MAX_RUSH_CLICKS).fill('a'), BUY_MAX_RUSH_WINDOW_MS / 5)).toBe(false)
    })
  })

  it('keeps the unlock through Purge and Reboot', () => {
    const owned = { ...createInitialGameState(), buyMaxUnlocked: true, sleepModeCapLevel: 3 }
    const purged = purgeGame({ ...owned, resources: { ...owned.resources, [MONEY_ID]: PURGE_THRESHOLD } })
    expect(purged.buyMaxUnlocked).toBe(true)
    expect(purged.sleepModeCapLevel).toBe(3)
    const rebooted = eraGame({ ...owned, purge: { ...owned.purge, points: ERA_ELIGIBILITY_PP } })
    expect(rebooted.buyMaxUnlocked).toBe(true)
    expect(rebooted.sleepModeCapLevel).toBe(3)
  })

  it('buys every affordable FULL tier level in one click, leaving the remainder unspent', () => {
    const money = blockCost(1) + blockCost(2) + blockCost(3) - 1
    const after = buyTierMaxLevels(tensTier.id)(withMoney(createInitialGameState(), money))
    expect(after.purchaseLevels[tensTier.id]).toBe(3)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
    expect(after.resources[MONEY_ID]).toBe(blockCost(3) - 1)
    expect(getTierMaxLevelsPreview(withMoney(createInitialGameState(), money), tensTier.id))
      .toEqual({ levels: 2, cost: blockCost(1) + blockCost(2), lastLevelCost: blockCost(2), partialQuantity: 7, partialCost: getTierQuantityCost(tensTier, 3, 8, 0, 7) })
  })

  it('previews the actual QB level cost even when the balance is much larger', () => {
    const initial = createInitialGameState()
    const state = {
      ...initial,
      resources: { ...initial.resources, [MONEY_ID]: 4e59, tier10: 32 },
      owned: { ...initial.owned, tier10: 32 },
      purchaseLevels: { ...initial.purchaseLevels, tier10: 5 },
    }
    const preview = getTierMaxLevelsPreview(state, 'tier10')
    expect(preview).toMatchObject({ levels: 1, cost: 8e52, lastLevelCost: 8e52, partialQuantity: 0 })
    expect(formatCurrency(preview.lastLevelCost)).toBe('1e52 B')
    expect(buyTierMaxLevels('tier10')(state).owned.tier10).toBe(40)
  })

  it('never mixes a partial level into a full-level click: partial progress gets its own ordinary click', () => {
    const state = withPurchaseLevelProgress(withMoney(createInitialGameState(), blockCost(1) * 10), tensTier.id, 3)
    const after = buyTierMaxLevels(tensTier.id)(state)
    expect(after).toEqual(buyTierQuantity(tensTier.id, Number.MAX_SAFE_INTEGER)(state))
    expect(after.purchaseLevels[tensTier.id]).toBe(2)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(0)
    expect(getTierMaxLevelsPreview(state, tensTier.id)).toEqual({ levels: 0, cost: 0, lastLevelCost: 0, partialQuantity: 0, partialCost: 0 })
  })

  it('falls back to an ordinary partial Buy when not even one full level is affordable', () => {
    const state = withMoney(createInitialGameState(), getTierCost(tensTier, 1) * 3)
    const after = buyTierMaxLevels(tensTier.id)(state)
    expect(after.purchaseLevels[tensTier.id]).toBe(1)
    expect(after.purchaseLevelProgress[tensTier.id]).toBe(3)
  })

  it('is a same-reference no-op while production is frozen', () => {
    const state = withMoney(createInitialGameState(), PURGE_THRESHOLD * 2)
    expect(buyTierMaxLevels(tensTier.id)(state)).toBe(state)
    expect(getTierMaxLevelsPreview(state, tensTier.id)).toEqual({ levels: 0, cost: 0, lastLevelCost: 0, partialQuantity: 0, partialCost: 0 })
  })

  it('repeatPurchaseMax chains a single-level action until it stops buying', () => {
    const bump = state => (state.n >= 5 ? state : { ...state, n: state.n + 1 })
    expect(repeatPurchaseMax(bump)({ n: 0 }).n).toBe(5)
    const state = { n: 5 }
    expect(repeatPurchaseMax(bump)(state)).toBe(state)
  })

  it('repeatPurchaseMax buys every affordable Double PP level', () => {
    const base = createInitialGameState()
    const points = getPrestigeDoublePpUpgradeCost(0) + getPrestigeDoublePpUpgradeCost(1)
    const after = repeatPurchaseMax(buyPrestigeDoublePp)({ ...base, purge: { ...base.purge, points } })
    expect(after.prestigeDoublePpLevel).toBe(2)
    expect(after.purge.points).toBe(0)
  })
})

describe('Upgrade Bitrate (separate from Capacity)', () => {
  const base = () => {
    const s = createInitialGameState()
    return { ...s, intro: { ...s.intro, byteCreated: true, capacity: 64, bits: 0 } }
  }

  it('is not armable until Speed trails Capacity, and Capacity upgrades leave Speed alone', () => {
    const state = withIntro(base(), { bitrateGainLevel: 3 })
    expect(isSpeedUpgradeArmable(state)).toBe(false)
    const doubled = upgradePoolCapacity({ ...state, intro: { ...state.intro, bits: 64 } })
    expect(doubled.intro.capacity).toBe(640)
    expect(doubled.intro.speedCapacity).toBe(64)
    expect(getIntroProductionRate(doubled.intro)).toBe(getIntroProductionRate(state.intro))
    expect(isSpeedUpgradeArmable(doubled)).toBe(true)
  })

  it('draws the Speed bar at a constant 1x base Speed per second, regardless of bar fill', () => {
    const state = withIntro(queueIntroSpeedUpgrade({ ...base(), intro: { ...base().intro, capacity: 128, speedCapacity: 64 } }), { bits: 128 })
    const rate = getIntroProductionRate(state.intro)
    expect(tickSpeedUpgradeDrain(1)(state).intro.speedUpgradeProgress).toBeCloseTo(rate)
    const partway = { ...state, intro: { ...state.intro, speedUpgradeProgress: 8 } }
    expect(rate).toBeLessThan(56)
    expect(tickSpeedUpgradeDrain(1)(partway).intro.speedUpgradeProgress - 8).toBeCloseTo(rate)
  })

  it('fills its bar from the stream, then raises Speed and clears the queue', () => {
    let state = { ...base(), intro: { ...base().intro, capacity: 128, speedCapacity: 64, bits: 8 } }
    const before = getIntroProductionRate(state.intro)
    state = queueIntroSpeedUpgrade(state)
    expect(state.intro.speedUpgradeQueued).toBe(true)
    expect(isSpeedUpgradeArmable(state)).toBe(false)
    expect(isMemoryCapacityUpgradeArmable(state)).toBe(false)
    for (let i = 0; i < 200 && state.intro.speedUpgradeQueued; i++) state = tickGame(1)(state)
    expect(state.intro.speedUpgradeQueued).toBe(false)
    expect(state.intro.speedCapacity).toBe(128)
    expect(getIntroProductionRate(state.intro)).toBeGreaterThan(before)
  })
})

describe('getSpeedUpgradeCostBits', () => {
  it('costs the current Speed basis, matching the Capacity at which that Speed is the cap', () => {
    expect(getSpeedUpgradeCostBits({ capacity: 512 })).toBe(512)
    expect(getSpeedUpgradeCostBits({ capacity: 512, speedCapacity: 256 })).toBe(256)
    // Speed = (basis bytes)^0.8, so the Capacity at which that Speed is the cap equals the basis.
    const intro = { capacity: 2 ** 40, speedCapacity: 2 ** 30 }
    const speed = getDataStreamSpeedBytesPerSecond(intro.speedCapacity)
    expect((speed ** (1 / DATA_STREAM_SPEED_EXPONENT)) * BITS_PER_BYTE).toBeCloseTo(intro.speedCapacity, -3)
  })

  it('is armable only while the doubled basis still fits within Capacity (Speed <= Capacity^0.8)', () => {
    const s = createInitialGameState()
    const at = intro => ({ ...s, intro: { ...s.intro, byteCreated: true, ...intro } })
    expect(isSpeedUpgradeArmable(at({ capacity: 512, speedCapacity: 256 }))).toBe(true)
    expect(isSpeedUpgradeArmable(at({ capacity: 512, speedCapacity: 512 }))).toBe(false)
    expect(isSpeedUpgradeArmable(at({ capacity: 512 }))).toBe(false)
  })
})

describe('Upgrade Bitrate cross-system paths', () => {
  const seeded = intro => {
    const s = createInitialGameState()
    return { ...s, intro: { ...s.intro, byteCreated: true, ...intro } }
  }

  it('upgradePoolSpeed pays the Speed cost from a full Buffer and doubles the basis', () => {
    const state = seeded({ capacity: 512, speedCapacity: 256, bits: 512 })
    const after = upgradePoolSpeed(state)
    expect(after.intro.speedCapacity).toBe(512)
    expect(after.intro.bits).toBe(512 - 256)
    expect(upgradePoolSpeed(seeded({ capacity: 512, speedCapacity: 256, bits: 10 }))).toEqual(seeded({ capacity: 512, speedCapacity: 256, bits: 10 }))
  })

  it('purgeGame keeps speedCapacity; eraGame resets it with Capacity', () => {
    const state = { ...seeded({ capacity: 512, speedCapacity: 256 }), resources: { ...createInitialGameState().resources, base: PURGE_THRESHOLD } }
    expect(purgeGame(state).intro.speedCapacity).toBe(256)
    const era = eraGame({ ...seeded({ capacity: 512, speedCapacity: 256 }), purge: { ...createInitialGameState().purge, points: ERA_ELIGIBILITY_PP } })
    expect(era.intro.speedCapacity).toBeUndefined()
  })

  it('normalizePoolMemoryCapacity clears a stale speed queue (no byte, or Capacity upgrade also queued)', () => {
    const stale = seeded({ byteCreated: false, speedUpgradeQueued: true, speedUpgradeProgress: 3 })
    const fixed = normalizePoolMemoryCapacity(stale)
    expect(fixed.intro.speedUpgradeQueued).toBe(false)
    expect(fixed.intro.speedUpgradeProgress).toBe(0)
  })

  it('a pre-split Foundry reset cap (capacity only) still replays Speed', () => {
    let state = seeded({ capacity: 8, foundryResetCaps: { byteCreated: true, capacity: 80, disksBuiltTotal: {}, diskProvisionPasses: {} } })
    for (let i = 0; i < 60000 && !(state.intro.capacity >= 80 && state.intro.speedCapacity > 8); i += 1) state = tickGame(1)(state)
    expect(state.intro.capacity).toBe(80)
    expect(state.intro.speedCapacity).toBeGreaterThan(8)
  })
})

describe('pre-split saves (speedCapacity absent)', () => {
  it('derive Speed from Capacity^0.8 until the first Capacity upgrade materializes the Speed basis', () => {
    const s = createInitialGameState()
    const intro = { ...s.intro, byteCreated: true, capacity: 2 ** 30 * BITS_PER_BYTE }
    delete intro.speedCapacity
    expect(getIntroProductionRate(intro)).toBeCloseTo(2 ** (30 * DATA_STREAM_SPEED_EXPONENT) * BITS_PER_BYTE, 3)
    const state = { ...s, intro }
    // Speed already sits at the cap, so no Speed upgrade is offered yet.
    expect(isSpeedUpgradeArmable(state)).toBe(false)
    // The first Capacity upgrade pins the basis at the pre-upgrade Capacity, freeing one Speed upgrade.
    const after = upgradePoolCapacity({ ...state, intro: { ...intro, bits: intro.capacity } })
    expect(after.intro.speedCapacity).toBe(2 ** 30 * BITS_PER_BYTE)
    expect(isSpeedUpgradeArmable(after)).toBe(true)
  })
})

describe('Foundry-reset disk-size unlocks (rising Data Stream Speed exponent)', () => {
  const fullFirstPool = () =>
    withIntro(createInitialGameState(), {
      byteCreated: true,
      unlockedDiskSteps: 1,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP },
    })

  it('starts at 0.5, uses 10% at pool boundaries and 10%-toward-next-pool within each array', () => {
    const intro = createInitialGameState().intro
    expect(getUnlockedDiskSteps(intro)).toBe(1)
    expect(DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED).toBe(0.9)
    for (const [steps, exponent] of [
      [1, 0.5],
      [2, 1 - 0.5 * 0.99],
      [3, 1 - 0.5 * 0.99 ** 2],
      [4, 1 - 0.5 * 0.9 * 0.99 ** 2],
      [6, 1 - 0.5 * 0.9 * 0.99 ** 4],
      [30, 1 - 0.5 * 0.9 ** 9 * 0.99 ** 20],
    ]) {
      expect(getDataStreamSpeedExponent({ ...intro, unlockedDiskSteps: steps })).toBeCloseTo(exponent, 12)
    }
  })

  it('the first and second pool achievements each upgrade a different within-pool step retroactively', () => {
    const base = { ...createInitialGameState().intro, unlockedDiskSteps: 4 }
    const first = { ...base, poolExponentBonuses: { 1: 1 } }
    const both = { ...base, poolExponentBonuses: { 1: 2 } }
    expect(getDataStreamSpeedExponent({ ...first, unlockedDiskSteps: 2 })).toBeCloseTo(0.55, 12)
    expect(getDataStreamSpeedExponent({ ...first, unlockedDiskSteps: 3 })).toBeCloseTo(0.559, 12) // 1 earned step (0.9) × 1 unearned step at Reclamation I's 2% (0.98)
    expect(getDataStreamSpeedExponent({ ...both, unlockedDiskSteps: 3 })).toBeCloseTo(0.595, 12)
    expect(getDataStreamSpeedExponent(first)).toBeCloseTo(0.6031, 12) // 0.9 pool × 0.9 earned × 0.98 plain (Reclamation I)
    expect(getDataStreamSpeedExponent(both)).toBeCloseTo(0.6355, 12)
    expect(getIntroProductionRate({ ...base, speedCapacity: 8 * 1_000_000 })).toBeLessThan(
      getIntroProductionRate({ ...both, speedCapacity: 8 * 1_000_000 })
    )
    // A pool whose steps aren't unlocked upgrades none of the unlocked steps; it only counts toward Reclamation I (plain step 1% → 2%).
    expect(getDataStreamSpeedExponent({ ...base, poolExponentBonuses: { 2: 2 } })).toBeCloseTo(1 - 0.5 * 0.9 * 0.98 ** 2, 12)
    expect(getDataStreamSpeedExponent({ ...base, poolExponentBonuses: { 2: 2 } })).toBeCloseTo(getDataStreamSpeedExponent({ ...base, poolExponentBonuses: { 2: 1 } }), 12)
  })

  it('is monotone and stays below 1 across every disk size and achievement state', () => {
    const intro = createInitialGameState().intro
    for (const rewards of [0, 1, 2]) {
      const poolExponentBonuses = Object.fromEntries(Array.from({ length: DATA_LAKE_TIER_COUNT }, (_, i) => [i + 1, rewards]))
      let previous = 0
      for (let steps = 1; steps <= ALL_DISK_STEPS_UNLOCKED; steps += 1) {
        const exponent = getDataStreamSpeedExponent({ ...intro, unlockedDiskSteps: steps, poolExponentBonuses })
        expect(exponent).toBeGreaterThan(previous)
        expect(exponent).toBeLessThan(1)
        previous = exponent
      }
      if (rewards === 2) expect(previous).toBeCloseTo(1 - 0.5 * 0.9 ** 29, 12)
      if (rewards === 0) expect(previous).toBeCloseTo(1 - 0.5 * 0.9 ** 9 * 0.99 ** 20, 12)
      expect(getDataStreamSpeedExponent({ ...intro, unlockedDiskSteps: 9999, poolExponentBonuses })).toBeCloseTo(previous, 12)
    }
  })

  it('clamps unlocked steps to the ladder length and ignores garbage', () => {
    const max = DATA_LAKE_TIER_COUNT * DATA_LAKE_SUB_SIZES.length
    expect(getUnlockedDiskSteps({ unlockedDiskSteps: 9999 })).toBe(max)
    expect(getUnlockedDiskSteps({ unlockedDiskSteps: -3 })).toBe(1)
    expect(getUnlockedDiskSteps({ unlockedDiskSteps: 'x' })).toBe(1)
  })

  it('a higher exponent raises the Data Stream Speed', () => {
    const intro = { ...createInitialGameState().intro, capacity: 1024 * BITS_PER_BYTE, byteCreated: true }
    expect(getIntroProductionRate({ ...intro, unlockedDiskSteps: 10 })).toBeGreaterThan(getIntroProductionRate(intro))
  })

  it('a full unlocked array stops Provision Disk until a Foundry reset unlocks the next size', () => {
    const state = fullFirstPool()
    expect(getDiskSize(state)).toBe(FIRST_DISK_SIZE)
    expect(isDiskLadderExhaustedForActivePools(state)).toBe(true)
    expect(isProvisionDiskAvailable(state)).toBe(false)
    expect(isDiskSizeUnlockAvailable(state)).toBe(true)
  })

  it('no unlock is offered while the unlocked array is not full', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: true, disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP - 1 } })
    expect(isDiskSizeUnlockAvailable(state)).toBe(false)
    expect(unlockNextDiskSizeByFoundryReset(state)).toBe(state)
  })

  it('no unlock is offered once every reachable size is already unlocked', () => {
    const state = withIntro(fullFirstPool(), { unlockedDiskSteps: ALL_DISK_STEPS_UNLOCKED })
    expect(isDiskSizeUnlockAvailable(state)).toBe(false)
  })

  it('unlockNextDiskSizeByFoundryReset resets the Foundry, unlocks one more step, and keeps prior highs for the replay', () => {
    const state = withIntro(fullFirstPool(), { capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, computeCores: 3 })
    const after = unlockNextDiskSizeByFoundryReset(state)
    expect(after.intro.computeCores).toBe(3)
    expect(isComputeCoreConversionUnlocked(after)).toBe(true)
    expect(getUnlockedDiskSteps(after.intro)).toBe(2)
    expect(getDataStreamSpeedExponent(after.intro)).toBeCloseTo(1 - 0.5 * 0.99, 12)
    expect(after.intro.capacity).toBeLessThan(state.intro.capacity)
    expect(after.intro.disksBuiltTotal[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(isDiskSizeUnlockAvailable(after)).toBe(false)
    expect(getDiskSize(after)).toBe(FIRST_DISK_SIZE) // the next size is offered only once the replay refills the 1 KB array
  })

  it('unlocked disk steps survive Prestige, Reformat, and Reboot', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: true, unlockedDiskSteps: 5 })
    expect(getUnlockedDiskSteps(purgeGame(withMoney(state, PURGE_THRESHOLD)).intro)).toBe(5)
    expect(getUnlockedDiskSteps(resetByteFoundry(state).intro)).toBe(5)
    const era = eraGame({ ...state, purge: { ...state.purge, points: ERA_ELIGIBILITY_PP } })
    expect(getUnlockedDiskSteps(era.intro)).toBe(5)
  })

  it('normalizePoolMemoryCapacity grandfathers sizes already built in an older save', () => {
    const size10KB = FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER
    const old = withIntro(createInitialGameState(), {
      byteCreated: true,
      unlockedDiskSteps: undefined,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP, [size10KB]: 2 },
    })
    expect(getUnlockedDiskSteps(normalizePoolMemoryCapacity(old).intro)).toBe(2)
  })

  it('grandfathering also counts partial passes already paid toward the next size', () => {
    const size10KB = FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER
    const old = withIntro(createInitialGameState(), {
      byteCreated: true,
      unlockedDiskSteps: undefined,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP },
      diskProvisionPasses: { [size10KB]: 1 },
    })
    expect(getUnlockedDiskSteps(normalizePoolMemoryCapacity(old).intro)).toBe(2)
  })
})

describe('Speed/Capacity upgrades alongside provisioning', () => {
  it('a Speed upgrade can be armed and completes while a Disk build is queued, raising Bandwidth immediately', () => {
    const base = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: 1024 * BITS_PER_BYTE,
      speedCapacity: 256 * BITS_PER_BYTE,
      bits: 0,
      diskBuildQueued: true,
    })
    expect(isSpeedUpgradeArmable(base)).toBe(true)
    let state = queueIntroSpeedUpgrade(base)
    expect(state.intro.speedUpgradeQueued).toBe(true)
    expect(state.intro.diskBuildQueued).toBe(true) // the queued provision is untouched
    const before = getIntroProductionRate(state.intro)
    for (let i = 0; i < 2000 && state.intro.speedUpgradeQueued; i += 1) state = tickGame(1)(state)
    expect(state.intro.speedUpgradeQueued).toBe(false)
    expect(state.intro.speedCapacity).toBe(512 * BITS_PER_BYTE)
    expect(getIntroProductionRate(state.intro)).toBeGreaterThan(before)
  })
})

describe('Auto-provisioning of smaller sizes after a Foundry reset', () => {
  const size10KB = FIRST_DISK_SIZE * DISK_LADDER_SIZE_MULTIPLIER
  const afterReset = () => withIntro(createInitialGameState(), {
    byteCreated: true,
    capacity: 1024 * BITS_PER_BYTE,
    unlockedDiskSteps: 2,
  })

  it('presents the newest unlocked size while a smaller one is still incomplete', () => {
    const state = afterReset()
    expect(getDiskSize(state)).toBe(FIRST_DISK_SIZE)
    expect(getPresentedDiskSize(state)).toBe(size10KB)
    expect(isLowerDiskSizePending(state)).toBe(true)
  })

  it('presents the only unlocked size on a fresh save, with nothing auto-provisioned', () => {
    const state = createInitialGameState()
    expect(getPresentedDiskSize(state)).toBe(FIRST_DISK_SIZE)
    expect(isLowerDiskSizePending(state)).toBe(false)
    expect(tickAutoProvisionLowerDiskSizes(1)(state)).toBe(state)
  })

  // A funded pool buffer: the cache reservation plus `disks` disks' worth of spendable bits.
  const funded = (state, disks) => withIntro(state, {
    poolBuffers: { 1: getPoolCacheReservationBits(state, 1) + disks * FIRST_DISK_SIZE },
  })

  it('waits until the disk\'s own pool Capacity can hold one disk of that size', () => {
    const base = funded(afterReset(), 2)
    const tooSmall = withIntro(base, { capacity: FIRST_DISK_SIZE / 2 })
    expect(getPoolBufferCapacity(tooSmall, 1)).toBeLessThan(FIRST_DISK_SIZE)
    expect(tickAutoProvisionLowerDiskSizes(1000)(tooSmall)).toBe(tooSmall)
    expect(tickAutoProvisionLowerDiskSizes(1000)(base)).not.toBe(base)
  })

  it('a capacity-blocked rebuild does not claim the pool buffer, so the lake keeps filling from completed sizes', () => {
    const base = funded(afterReset(), 2)
    expect(isStoragePoolProvisioningInProgress(base, 1)).toBe(true)
    const blocked = withIntro(base, { capacity: FIRST_DISK_SIZE / 2 })
    expect(isStoragePoolProvisioningInProgress(blocked, 1)).toBe(false)
  })

  it('the pool tap bonus speeds the rebuild ×(1 + bonus%)', () => {
    const base = funded(afterReset(), 2)
    const tapped = withIntro(base, { poolTapBonusPercents: { 1: 100 } })
    const diskSeconds = getLowerRebuildDiskSeconds(base, FIRST_DISK_SIZE)
    expect(getLowerRebuildDiskSeconds(tapped, FIRST_DISK_SIZE)).toBeCloseTo(diskSeconds / 2)
    expect(tickAutoProvisionLowerDiskSizes(diskSeconds / 4)(tapped).intro.lowerRebuild.progress).toBeCloseTo(0.5, 9)
    expect(getLowerRebuildSummary(tapped).seconds).toBeCloseTo(getLowerRebuildSummary(base).seconds / 2, 6)
  })

  it('rebuilds each smaller-size disk for one fill from the pool buffer at BASE Bandwidth, one at a time, ignoring the fill multiplier', () => {
    const base = funded(afterReset(), 3)
    const startBuffer = base.intro.poolBuffers[1]
    const diskSeconds = getLowerRebuildDiskSeconds(base, FIRST_DISK_SIZE)
    expect(diskSeconds).toBe(FIRST_DISK_SIZE / getStoragePoolBandwidth(base, 1))
    const half = tickAutoProvisionLowerDiskSizes(diskSeconds / 2)(base)
    expect(half.intro.lowerRebuild).toEqual({ size: FIRST_DISK_SIZE, progress: 0.5 })
    expect(half.intro.disksBuiltTotal[FIRST_DISK_SIZE] ?? 0).toBe(0)
    expect(half.intro.poolBuffers[1]).toBeCloseTo(startBuffer - FIRST_DISK_SIZE / 2, 6)
    const one = tickAutoProvisionLowerDiskSizes(diskSeconds / 2)(half)
    expect(one.intro.disksBuiltTotal[FIRST_DISK_SIZE]).toBe(1)
    expect(one.intro.disks[FIRST_DISK_SIZE]).toBe(1) // lands full
    expect(one.intro.lowerRebuild).toBeNull()
    // exactly one fill per disk — no extra provisioning cost
    expect(one.intro.poolBuffers[1]).toBeCloseTo(startBuffer - FIRST_DISK_SIZE, 6)
    // an offline-sized gap rebuilds several disks in one call
    const three = tickAutoProvisionLowerDiskSizes(diskSeconds * 3)(base)
    expect(three.intro.disks[FIRST_DISK_SIZE]).toBe(3)
    // the Data Stream's tap bonus never changes the pace
    const boosted = withIntro(base, { dataStreamTapBonusPercent: 100 })
    expect(tickAutoProvisionLowerDiskSizes(diskSeconds)(boosted).intro.disks[FIRST_DISK_SIZE]).toBe(1)
  })

  it.each(['manual Purge', 'Auto-Purge'])('keeps paid disk reprovisioning progress across %s', mode => {
    const base = withIntro(funded(afterReset(), 2), { mainGameUnlocked: true })
    const halfTime = getLowerRebuildDiskSeconds(base, FIRST_DISK_SIZE) / 2
    const half = withMoney(tickAutoProvisionLowerDiskSizes(halfTime)(base), PURGE_THRESHOLD)
    expect(half.intro.lowerRebuild).toEqual({ size: FIRST_DISK_SIZE, progress: 0.5 })
    const purged = mode === 'manual Purge' ? purgeGame(half)
      : tickGame(0)(withAutoPurgeBudget(withAutoPurge(half), 1))
    expect(purged.purge.count).toBe(1)
    expect(purged.intro.lowerRebuild).toEqual(half.intro.lowerRebuild)
    expect(purged.intro.poolBuffers).toEqual(half.intro.poolBuffers)

    const rebuilt = tickAutoProvisionLowerDiskSizes(halfTime)(purged)
    expect(rebuilt.intro.disks[FIRST_DISK_SIZE]).toBe(1)
    expect(rebuilt.intro.lowerRebuild).toBeNull()
    expect(rebuilt.intro.poolBuffers[1]).toBeCloseTo(base.intro.poolBuffers[1] - FIRST_DISK_SIZE, 6)
  })

  it('holds the Data Lake drain off its pool while the rebuild is pending, so the lake cannot take its funding', () => {
    // One smallest disk built and full, so the lake is ready and every other drain condition holds.
    const oneDisk = { disksBuiltTotal: { [FIRST_DISK_SIZE]: 1 }, disks: { [FIRST_DISK_SIZE]: 1 } }
    const state = funded(withIntro(afterReset(), oneDisk), 2)
    expect(isLowerDiskSizePending(state)).toBe(true)
    expect(isStoragePoolProvisioningInProgress(state, 1)).toBe(true)
    expect(isDataLakePoolDrainAvailable(state, 1)).toBe(false)
    expect(tickDataLakePoolDrain(1)(state)).toBe(state)
    // The same pool with no rebuild pending (only one size unlocked) does drain — the rebuild alone blocks it.
    const notPending = withIntro(state, { unlockedDiskSteps: 1 })
    expect(isLowerDiskSizePending(notPending)).toBe(false)
    expect(isDataLakePoolDrainAvailable(notPending, 1)).toBe(true)
    // The rebuild gets the whole tick's draw.
    const ticked = tickAutoProvisionLowerDiskSizes(1)(tickDataLakePoolDrain(1)(state))
    expect(ticked.intro.poolBuffers[1]).toBeCloseTo(state.intro.poolBuffers[1] - getStoragePoolBandwidth(state, 1), 6)
    const done = withIntro(state, { disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP }, disks: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP } })
    expect(isStoragePoolProvisioningInProgress(done, 1)).toBe(false)
  })

  it('stalls on an empty buffer (same reference), never dips into the read cache\'s claim, and is limited by what the buffer holds', () => {
    const empty = afterReset()
    expect(tickAutoProvisionLowerDiskSizes(100)(empty)).toBe(empty)
    const reserveOnly = funded(afterReset(), 0)
    expect(tickAutoProvisionLowerDiskSizes(100)(reserveOnly)).toBe(reserveOnly)
    const scarce = withIntro(afterReset(), { poolBuffers: { 1: getPoolCacheReservationBits(afterReset(), 1) + FIRST_DISK_SIZE / 10 } })
    const after = tickAutoProvisionLowerDiskSizes(1e6)(scarce)
    expect(after.intro.lowerRebuild.progress).toBeCloseTo(0.1, 9)
    expect(after.intro.poolBuffers[1]).toBeCloseTo(getPoolCacheReservationBits(afterReset(), 1), 6)
  })

  it('getLowerRebuildSummary totals the exact remaining time and counts in-flight progress', () => {
    const base = funded(afterReset(), 3)
    const diskSeconds = getLowerRebuildDiskSeconds(base, FIRST_DISK_SIZE)
    expect(getLowerRebuildSummary(base)).toEqual({ seconds: DISK_ARRAY_LADDER_CAP * diskSeconds, disksDone: 0, disksTotal: DISK_ARRAY_LADDER_CAP, projected: false })
    const part = tickAutoProvisionLowerDiskSizes(diskSeconds * 2.5)(base)
    const summary = getLowerRebuildSummary(part)
    expect(summary.seconds).toBeCloseTo((DISK_ARRAY_LADDER_CAP - 2.5) * diskSeconds, 6)
    expect(summary.disksDone).toBeCloseTo(2.5, 6)
    expect(getLowerRebuildSummary(createInitialGameState())).toEqual({ seconds: 0, disksDone: 0, disksTotal: 0, projected: false })
  })

  it('projects a not-live pool from the Bandwidth it will have once live (threshold Capacity, Speed trailing one doubling)', () => {
    const notLive = withIntro(afterReset(), { capacity: INTRO_STARTING_CAPACITY, speedCapacity: INTRO_STARTING_CAPACITY, unlockedDiskSteps: 6 })
    const deadPool = getVisibleStoragePoolCount(notLive) + 1
    expect(getStoragePoolBandwidth(notLive, deadPool)).toBe(0)
    const threshold = getPoolCapacityUnlockThresholdBits(deadPool)
    const live = withIntro(notLive, { capacity: threshold, speedCapacity: threshold / INTRO_CAPACITY_DOUBLING_STEP })
    expect(getStoragePoolBandwidth(live, deadPool)).toBeGreaterThan(0)
    expect(getProjectedPoolBandwidth(notLive, deadPool)).toBe(getStoragePoolBandwidth(live, deadPool))
    // far above the current Data Stream Speed — the old stand-in
    expect(getProjectedPoolBandwidth(notLive, deadPool)).toBeGreaterThan(getStoragePoolBandwidth(notLive, 1))
    const summary = getLowerRebuildSummary(notLive)
    expect(Number.isFinite(summary.seconds)).toBe(true)
    expect(summary.seconds).toBeGreaterThan(0)
    expect(summary.projected).toBe(true)
    expect(getLowerRebuildSummary(afterReset()).projected).toBe(false)
  })

  it('keeps going until the smaller array is full, then presents/offers the newest size', () => {
    let state = withIntro(afterReset(), { disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP } })
    expect(getDiskSize(state)).toBe(size10KB)
    expect(isLowerDiskSizePending(state)).toBe(false)
    expect(tickAutoProvisionLowerDiskSizes(1)(state)).toBe(state)
  })

  it('skips while its pool is rebuilding, while a legacy build is in flight, and before the Byte exists', () => {
    const base = afterReset()
    const rebuilding = withIntro(base, { dataLakes: { 1: { rebuilding: true } } })
    expect(tickAutoProvisionLowerDiskSizes(1)(rebuilding)).toBe(rebuilding)
    const building = withIntro(base, { diskBuild: { size: FIRST_DISK_SIZE, remainingSeconds: 5, totalSeconds: 10 } })
    expect(tickAutoProvisionLowerDiskSizes(1)(building)).toBe(building)
    const noByte = withIntro(base, { byteCreated: false })
    expect(tickAutoProvisionLowerDiskSizes(1)(noByte)).toBe(noByte)
  })

  it('the paid manual / queued / replay paths do nothing while a lower size is pending', () => {
    const base = withPoolBuffer(afterReset(), getDiskCost(afterReset(), FIRST_DISK_SIZE))
    expect(isProvisionDiskAvailable(base)).toBe(false)
    expect(provisionDisk(base)).toBe(base)
    expect(queueDiskBuild(base)).toBe(base)
    const queued = withIntro(base, { diskBuildQueued: true })
    expect(tickQueuedDiskBuild(1)(queued)).toBe(queued)
  })

  it('the Foundry-reset convenience replay does not pay for lower-size disks the free loop handles', () => {
    const base = withIntro(withPoolBuffer(afterReset(), getDiskCost(afterReset(), FIRST_DISK_SIZE) * 10), {
      foundryResetCaps: { disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP }, diskProvisionPasses: {} },
    })
    const after = tickFoundryResetConvenience(base)
    expect(after.intro.poolBuffers[1]).toBe(base.intro.poolBuffers[1]) // nothing spent
    expect(after.intro.diskProvisionPasses?.[FIRST_DISK_SIZE] ?? 0).toBe(0)
  })

  it('tickGame drives the free loop end to end until the smaller array is full', () => {
    let state = afterReset()
    for (let i = 0; i < 20000 && isLowerDiskSizePending(state); i += 1) state = tickGame(1)(state)
    expect(isLowerDiskSizePending(state)).toBe(false)
    expect(state.intro.disksBuiltTotal[FIRST_DISK_SIZE]).toBe(DISK_ARRAY_LADDER_CAP)
  })

  it('unlocking a size by Foundry reset leaves earlier sizes to rebuild automatically', () => {
    const full = withIntro(createInitialGameState(), {
      byteCreated: true,
      unlockedDiskSteps: 1,
      capacity: 1024 * BITS_PER_BYTE,
      disksBuiltTotal: { [FIRST_DISK_SIZE]: DISK_ARRAY_LADDER_CAP },
    })
    const after = unlockNextDiskSizeByFoundryReset(full)
    expect(isLowerDiskSizePending(after)).toBe(true)
    expect(getPresentedDiskSize(after)).toBe(size10KB)
  })
})

describe('Foundry-reset replay of Capacity / Speed upgrades (increasing cost order, progress-bar mechanism)', () => {
  const caps = { capacity: 2 ** 15, speedCapacity: 2 ** 14, disksBuiltTotal: {}, diskProvisionPasses: {} }
  const base = (bits = 0) => withIntro(createInitialGameState(), {
    byteCreated: true,
    capacity: 2 ** 13,
    speedCapacity: 2 ** 11,
    bits,
    foundryResetCaps: caps,
  })

  it('starts the cheapest pending upgrade first through the ordinary progress-bar queue (Speed costs its basis, Capacity the Capacity)', () => {
    const after = tickFoundryResetConvenience(base())
    expect(after.intro.speedUpgradeQueued).toBe(true)
    expect(after.intro.capacityUpgradeQueued ?? false).toBe(false)
    expect(after.intro.speedCapacity).toBe(2 ** 11) // nothing is paid instantly
    expect(after.intro.bits).toBe(0)
  })

  it('never starts a second upgrade while one is running', () => {
    const running = tickFoundryResetConvenience(base())
    expect(tickFoundryResetConvenience(running)).toBe(running)
  })

  it('starts Capacity when Speed is not armable, and replays every upgrade up to the prior highs in cost order', () => {
    let state = withIntro(base(2 ** 13), { speedUpgradeProgress: 0 })
    const completed = []
    for (let i = 0; i < 60000; i += 1) {
      const before = state
      state = tickGame(1)(state)
      if (state.intro.speedCapacity > before.intro.speedCapacity) completed.push('speed')
      if (state.intro.capacity > before.intro.capacity) completed.push('capacity')
      if (state.intro.capacity >= caps.capacity && state.intro.speedCapacity >= caps.speedCapacity) break
    }
    expect(state.intro.capacity).toBe(caps.capacity)
    expect(state.intro.speedCapacity).toBe(caps.speedCapacity)
    // Speed is prioritised until it needs Capacity: 2^11 -> 2^12 -> 2^13 (basis*2 <= capacity), then Capacity, then Speed again.
    expect(completed.slice(0, 4)).toEqual(['speed', 'speed', 'capacity', 'speed'])
  })

  it('after a pool-local reset with a raised unlocked step, the rebuild is not "pending" and Provision Disk stays queueable', () => {
    const state = withIntro(createInitialGameState(), {
      byteCreated: true,
      capacity: INTRO_DISK_UNLOCK_CAPACITY,
      unlockedDiskSteps: 4,
      dataLakes: { 1: { rebuilding: true } },
    })
    expect(getDiskSize(state)).toBeLessThan(getPresentedDiskSize(state))
    expect(isLowerDiskSizePending(state)).toBe(false)
    expect(queueDiskBuild(state).intro.diskBuildQueued).toBe(true)
  })

  it('presents the newest unlocked Disk size immediately, even before its pool is reachable', () => {
    const state = withIntro(createInitialGameState(), { byteCreated: true, unlockedDiskSteps: 4 })
    expect(getPresentedDiskSize(state)).toBe(getDiskLadderSizeBits(4))
  })
})

// Challenge gate (epic #1037): speed-upgrade chains are exercised as already-completed (pre-challenge progress).
const allChallengesCompleted = () => Object.fromEntries(CHALLENGE_DEFINITIONS.map(def => [def.id, true]))
const withPpForInterval = (points, autobuyer = 1) => {
  const s = createInitialGameState()
  return { ...s, challenges: { ...s.challenges, completed: allChallengesCompleted() }, purge: { ...s.purge, points }, autobuyers: { ...s.autobuyers, tier01: autobuyer } }
}

describe('autobuyer interval upgrade', () => {
  it('costs 10 PP doubling on the 125-based ladder', () => {
    expect([0, 1, 2, 6, 7, 8, 9, 10, 11].map(l => getAutobuyerIntervalUpgradeCost(l))).toEqual([10, 20, 40, 640, 1250, 2500, 5000, 10000, 20000])
  })

  it('scales the first cost by tier number (10, 20, 30 … PP) on both tier chains', () => {
    const ids = TIER_DEFINITIONS.map(t => t.id)
    expect(ids.map(id => getAutobuyerIntervalUpgradeCost(0, id))).toEqual([10, 20, 30, 40, 50, 60, 70, 80, 90, 100])
    expect(ids.map(id => getTierTickspeedIntervalUpgradeCost(0, id))).toEqual([100, 200, 300, 400, 500, 600, 700, 800, 900, 1000])
    expect(getAutobuyerIntervalUpgradeCost(7, 'tier03')).toBe(3750)
  })

  it('multiplies the interval by 0.9 per level and caps at 10ms', () => {
    let s = withPpForInterval(1e30)
    s = buyAutobuyerIntervalUpgrade('tier01')(s)
    expect(s.purge.points).toBe(1e30 - 1)
    expect(getAutobuyerIntervalSeconds(s, 'tier01')).toBeCloseTo(0.9)
    const maxLevel = getAutobuyerIntervalMaxLevel('tier01')
    for (let i = 0; i < maxLevel; i++) s = buyAutobuyerIntervalUpgrade('tier01')(s)
    expect(s.autobuyerIntervalLevels.tier01).toBe(maxLevel + 1)
    expect(getAutobuyerIntervalSeconds(s, 'tier01')).toBe(0.01)
    // Purchases continue past the 10 ms floor (the interval stays pinned) until the speed-upgrade cap.
    for (let i = 0; i < AUTOBUYER_BULK_MAX_EXTRA_LEVELS + 5; i++) s = buyAutobuyerIntervalUpgrade('tier01')(s)
    expect(s.autobuyerIntervalLevels.tier01).toBe(getAutobuyerSpeedUpgradeMaxLevel('tier01'))
    expect(getAutobuyerIntervalSeconds(s, 'tier01')).toBe(0.01)
  })

  it('refuses to upgrade above getAutobuyerSpeedUpgradeMaxLevel', () => {
    const base = withPpForInterval(1e60)
    const capped = { ...base, autobuyerIntervalLevels: { ...base.autobuyerIntervalLevels, tier01: getAutobuyerSpeedUpgradeMaxLevel('tier01') } }
    expect(buyAutobuyerIntervalUpgrade('tier01')(capped)).toBe(capped)
  })

  it('getAutobuyerBulkLevels is 1 at/below the floor, then doubles per level up to 2**AUTOBUYER_BULK_MAX_EXTRA_LEVELS', () => {
    expect(AUTOBUYER_BULK_MAX_EXTRA_LEVELS).toBe(10)
    const base = createInitialGameState()
    const maxLevel = getAutobuyerIntervalMaxLevel('tier01')
    const at = level => ({ ...base, autobuyerIntervalLevels: { ...base.autobuyerIntervalLevels, tier01: level } })
    expect(getAutobuyerBulkLevels(base, 'tier01')).toBe(1)
    expect(getAutobuyerBulkLevels(at(maxLevel - 1), 'tier01')).toBe(1)
    expect(getAutobuyerBulkLevels(at(maxLevel), 'tier01')).toBe(1)
    expect([1, 2, 3, 4].map(n => getAutobuyerBulkLevels(at(maxLevel + n), 'tier01'))).toEqual([2, 4, 8, 16])
    expect(getAutobuyerBulkExtraLevels(at(maxLevel + 3), 'tier01')).toBe(3)
    expect(getAutobuyerBulkLevels(at(getAutobuyerSpeedUpgradeMaxLevel('tier01') + 5), 'tier01')).toBe(2 ** AUTOBUYER_BULK_MAX_EXTRA_LEVELS)
    expect(2 ** AUTOBUYER_BULK_MAX_EXTRA_LEVELS).toBe(1024)
  })

  it('base interval is N seconds for tier N and caps at 10ms', () => {
    const s = createInitialGameState()
    expect(getAutobuyerIntervalSeconds(s, 'tier01')).toBe(1)
    expect(getAutobuyerIntervalSeconds(s, 'tier10')).toBe(10)
    expect(getAutobuyerIntervalMaxLevel('tier10')).toBe(66)
    expect(getAutobuyerIntervalSecondsAtLevel('tier10', 66)).toBe(0.01)
  })

  it('is a no-op without PP or without the autobuyer unlocked', () => {
    const poor = withPpForInterval(0)
    expect(buyAutobuyerIntervalUpgrade('tier01')(poor)).toBe(poor)
    const locked = withPpForInterval(10, null)
    expect(buyAutobuyerIntervalUpgrade('tier01')(locked)).toBe(locked)
  })

  it('banks attempts faster at a shorter interval', () => {
    const base = withPpForInterval(0)
    const fast = { ...base, autobuyerIntervalLevels: { ...base.autobuyerIntervalLevels, tier01: getAutobuyerIntervalMaxLevel('tier01') } }
    const a = tickGame(0.1)(base)
    const b = tickGame(0.1)(fast)
    expect(b.owned.tier01 + b.autobuyerAttemptBudgets.tier01).toBeGreaterThanOrEqual(a.owned.tier01 + a.autobuyerAttemptBudgets.tier01)
  })
})

describe('automation interval chains', () => {
  // Challenge gate (epic #1037): these chains are exercised as already-completed (pre-challenge progress).
  const base = () => {
    const s = createInitialGameState()
    return { ...s, challenges: { ...s.challenges, completed: allChallengesCompleted() } }
  }
  const withPoints = (state, points) => ({ ...state, purge: { ...state.purge, points } })

  it('start at the specified costs and intervals', () => {
    const s = base()
    expect(['speedUp', 'scaleUp', 'overclock', 'purge'].map(k => getAutomationIntervalUpgradeCost(k, 0))).toEqual([8, 16, 32, 64])
    expect(['speedUp', 'scaleUp', 'overclock', 'purge'].map(k => getAutomationIntervalSeconds(s, k))).toEqual([1, 64, 256, 1024])
    expect(getTierTickspeedIntervalUpgradeCost(0)).toBe(100)
    expect(getTierTickspeedIntervalSeconds(s, 'tier01')).toBe(16)
  })

  it('double on the 125-based ladder and cap at 10ms', () => {
    expect([6, 7, 8, 10].map(l => getAutomationIntervalUpgradeCost('speedUp', l))).toEqual([500, 1000, 2000, 8000])
    for (const k of ['speedUp', 'scaleUp', 'overclock', 'purge']) {
      const s = { ...base(), automationIntervalLevels: { ...base().automationIntervalLevels, [k]: getAutomationIntervalMaxLevel(k) } }
      expect(getAutomationIntervalSeconds(s, k)).toBe(0.01)
    }
    expect(getTierTickspeedIntervalMaxLevel()).toBe(Math.ceil(Math.log(0.01 / 16) / Math.log(0.9)))
  })

  it('buying needs the automation unlocked and enough PP, then spends PP', () => {
    const locked = withPoints(base(), 100)
    expect(buyAutomationIntervalUpgrade('speedUp')(locked)).toBe(locked)
    const unlocked = withPoints({ ...base(), autoGlobalTickspeed: true }, 100)
    const after = buyAutomationIntervalUpgrade('speedUp')(unlocked)
    expect(after.purge.points).toBe(92)
    expect(after.automationIntervalLevels.speedUp).toBe(1)
    const poor = withPoints({ ...base(), autoGlobalTickspeed: true }, 7)
    expect(buyAutomationIntervalUpgrade('speedUp')(poor)).toBe(poor)
  })

  it('tier tickspeed chain needs the tier tickspeed autobuyer and costs 100 PP first', () => {
    const noAuto = withPoints(base(), 150)
    expect(buyTierTickspeedIntervalUpgrade('tier01')(noAuto)).toBe(noAuto)
    const s = withPoints({ ...base(), tierTickspeedAutobuyer: { ...base().tierTickspeedAutobuyer, tier01: true } }, 150)
    const short = withPoints(s, 99)
    expect(buyTierTickspeedIntervalUpgrade('tier01')(short)).toBe(short)
    const after = buyTierTickspeedIntervalUpgrade('tier01')(s)
    expect(after.purge.points).toBe(50)
    expect(after.tierTickspeedIntervalLevels.tier01).toBe(1)
  })

  it('Auto Overclock speed chain starts at 32 PP once Auto Overclock is unlocked, and the pause toggle works', () => {
    const s = base()
    expect(setAutoOverclockEnabled(false)(s)).toBe(s)
    const locked = withPoints(base(), 100)
    expect(buyAutomationIntervalUpgrade('overclock')(locked)).toBe(locked)
    const unlocked = withPoints({ ...base(), autoOverclock: true }, 64)
    const upgraded = buyAutomationIntervalUpgrade('overclock')(unlocked)
    expect(upgraded.automationIntervalLevels.overclock).toBe(1)
    expect(upgraded.purge.points).toBe(32)
    expect(setAutoOverclockEnabled(false)(upgraded).autoOverclockEnabled).toBe(false)
  })

  it('Auto Restage has its own speed chain (32 PP first level, 128 s base), available once Restage is bought', () => {
    const locked = withPoints(base(), 100)
    expect(buyAutomationIntervalUpgrade('restage')(locked)).toBe(locked)
    const s = withPoints({ ...base(), autoXpTickspeed: true }, 40)
    expect(getAutomationIntervalSeconds(s, 'restage')).toBe(128)
    const upgraded = buyAutomationIntervalUpgrade('restage')(s)
    expect(upgraded.automationIntervalLevels.restage).toBe(1)
    expect(upgraded.purge.points).toBe(8)
    expect(getAutomationIntervalSeconds(upgraded, 'restage')).toBeCloseTo(115.2)
  })

  it('Accelerate autobuyer waits for its interval timer', () => {
    const state = { ...base(), autoGlobalTickspeed: true, automationIntervalLevels: { ...base().automationIntervalLevels, speedUp: 0 } }
    const half = tickGame(0.5)(state)
    expect(half.automationAttemptBudgets.speedUp).toBeCloseTo(0.5)
  })
})

// Provision Disk is BUFFER-FUNDED at a FIXED speed: each tick draws up to elapsed x the pool's BASE Bandwidth from the
// pool buffer (never the fill multiplier) — see provisionDisk / tickQueuedDiskBuild in engine.js.
const PROV_FIRST = getDiskLadderSizeBits(1)
// A full read cache keeps the cache reservation out of the way of the buffer under test.
const provBase = (buffer = 1e9) => withIntro(createInitialGameState(), {
  byteCreated: true,
  capacity: 8192,
  poolBuffers: { 1: buffer },
  diskCache: { [PROV_FIRST]: PROV_FIRST },
})
const provDiskSeconds = state => PROV_FIRST / getStoragePoolBandwidth(state, 1)

describe('Provision Disk (buffer-funded, fixed speed)', () => {
  it('is available whenever pool 1 is live and can hold a pass — even with an empty buffer (it just waits for bits)', () => {
    const state = provBase(0)
    expect(isProvisionDiskAvailable(state)).toBe(true)
    expect(isProvisionDiskTurnAvailable(state)).toBe(true)
  })

  it('provisionDisk arms the build, is idempotent, and spends nothing by itself', () => {
    const state = provBase()
    const armed = provisionDisk(state)
    expect(armed.intro.diskBuildQueued).toBe(true)
    expect(armed.intro.diskBuildQueuedByReplay).toBe(false)
    expect(armed.intro.poolBuffers).toEqual(state.intro.poolBuffers)
    expect(provisionDisk(armed)).toBe(armed)
  })

  it('does nothing while Disk Fill (higher priority) is available', () => {
    const state = withIntro(provBase(), { disks: { [PROV_FIRST]: 1 } })
    expect(isProvisionDiskTurnAvailable(state)).toBe(false)
    expect(provisionDisk(state)).toBe(state)
  })

  it('draws bits from the pool buffer at the base Bandwidth and completes one disk, disarming the queue', () => {
    const state = provBase()
    const seconds = provDiskSeconds(state)
    const half = tickQueuedDiskBuild(seconds / 2)(provisionDisk(state))
    expect(getDiskProvisionPassesCollected(half, PROV_FIRST)).toBeCloseTo(0.5, 9)
    expect(half.intro.poolBuffers[1]).toBeCloseTo(1e9 - PROV_FIRST / 2, 3)
    expect(half.intro.diskBuildQueued).toBe(true)
    const done = tickQueuedDiskBuild(seconds / 2)(half)
    expect(done.intro.disksBuiltTotal[PROV_FIRST]).toBe(1)
    expect(done.intro.diskProvisionPasses[PROV_FIRST]).toBeUndefined()
    expect(done.intro.diskBuildQueued).toBe(false)
    expect(done.intro.disks?.[PROV_FIRST] ?? 0).toBe(0) // the container is empty; the cache fills it
  })

  it('runs at the fixed speed regardless of the fill multiplier and of how full the buffer is', () => {
    const seconds = provDiskSeconds(provBase())
    for (const patch of [{}, { poolBuffers: { 1: 5e6 } }]) {
      const state = withIntro(provBase(), patch)
      const after = tickQueuedDiskBuild(seconds / 4)(provisionDisk(state))
      expect(getDiskProvisionPassesCollected(after, PROV_FIRST)).toBeCloseTo(0.25, 9)
    }
  })

  it('the pool tap bonus speeds the draw ×(1 + bonus%) — provisioning is a pool consumer', () => {
    const seconds = provDiskSeconds(provBase())
    const state = withIntro(provBase(), { poolTapBonusPercents: { 1: 100 } })
    const after = tickQueuedDiskBuild(seconds / 4)(provisionDisk(state))
    expect(getDiskProvisionPassesCollected(after, PROV_FIRST)).toBeCloseTo(0.5, 9)
  })

  it('stalls on an empty buffer (same reference) and is limited by what the buffer holds', () => {
    const empty = provisionDisk(provBase(0))
    expect(tickQueuedDiskBuild(100)(empty)).toBe(empty)
    const seconds = provDiskSeconds(provBase())
    const scarce = provisionDisk(provBase(PROV_FIRST / 10))
    const after = tickQueuedDiskBuild(seconds)(scarce)
    expect(getDiskProvisionPassesCollected(after, PROV_FIRST)).toBeCloseTo(0.1, 9)
    expect(after.intro.poolBuffers[1]).toBeCloseTo(0, 9)
    expect(after.intro.diskBuildQueued).toBe(true) // armed, waiting for the buffer to refill
  })

  it('a pool Speed/Capacity upgrade mid-build speeds up the remaining progress immediately', () => {
    const state = provisionDisk(provBase())
    const slowRate = getStoragePoolBandwidth(state, 1)
    const slow = tickQueuedDiskBuild(1)(state)
    const upgraded = withIntro(slow, { capacity: 2 ** 20, speedCapacity: 2 ** 20 })
    const fastRate = getStoragePoolBandwidth(upgraded, 1)
    expect(fastRate).toBeGreaterThan(slowRate)
    const before = getDiskProvisionPassesCollected(upgraded, PROV_FIRST)
    const after = tickQueuedDiskBuild(0.001)(upgraded)
    const gained = getDiskProvisionPassesCollected(after, PROV_FIRST) - before
    expect(gained * PROV_FIRST).toBeCloseTo(0.001 * fastRate, 6) // draws at the NEW rate
  })

  it('a multi-pass disk draws passesRequired x size bits in total and keeps fractional progress', () => {
    const state = withIntro(provBase(), { disksBuiltTotal: { [PROV_FIRST]: 2 }, disks: {} })
    expect(getDiskProvisionPassesRequired(state, PROV_FIRST)).toBe(3)
    const seconds = provDiskSeconds(state)
    const mid = tickQueuedDiskBuild(seconds * 1.5)(provisionDisk(state))
    expect(getDiskProvisionPassesCollected(mid, PROV_FIRST)).toBeCloseTo(1.5, 9)
    const end = tickQueuedDiskBuild(seconds * 1.5)(mid)
    expect(end.intro.disksBuiltTotal[PROV_FIRST]).toBe(3)
    expect(end.intro.poolBuffers[1]).toBeCloseTo(1e9 - 3 * PROV_FIRST, 3)
  })

  it('never loses progress: Disk Fill pauses the build (same reference) and it resumes where it was', () => {
    const state = provBase()
    const seconds = provDiskSeconds(state)
    const mid = tickQueuedDiskBuild(seconds / 2)(provisionDisk(state))
    const paused = withIntro(mid, { disks: { [PROV_FIRST]: 1 } }) // a full, pull-eligible disk outranks provisioning
    expect(tickQueuedDiskBuild(seconds)(paused)).toBe(paused)
    expect(getDiskProvisionPassesCollected(paused, PROV_FIRST)).toBeCloseTo(0.5, 9)
    const resumed = withIntro(paused, { disks: {} })
    const after = tickQueuedDiskBuild(seconds / 4)(resumed)
    expect(getDiskProvisionPassesCollected(after, PROV_FIRST)).toBeCloseTo(0.75, 9)
  })

  it('is a same-reference no-op when not armed or with no elapsed time', () => {
    const state = provBase()
    expect(tickQueuedDiskBuild(5)(state)).toBe(state)
    const armed = provisionDisk(state)
    expect(tickQueuedDiskBuild(0)(armed)).toBe(armed)
  })

  it('completes a stale over-required entry immediately, spending nothing', () => {
    const stale = withIntro(provBase(), { diskProvisionPasses: { [PROV_FIRST]: 5 }, diskBuildQueued: true })
    const after = tickQueuedDiskBuild(0)(stale)
    expect(after.intro.disksBuiltTotal[PROV_FIRST]).toBe(1)
    expect(after.intro.diskBuildQueued).toBe(false)
    expect(after.intro.poolBuffers[1]).toBe(1e9)
  })

  it('queueDiskBuild still arms while the pool rebuilds; the tick holds until it can run', () => {
    const queued = queueDiskBuild(withIntro(provBase(), { dataLakes: { 1: { rebuilding: true } } }))
    expect(queued.intro.diskBuildQueued).toBe(true)
    expect(tickQueuedDiskBuild(100)(queued)).toBe(queued)
  })

  it('isProvisionDiskInProgress is true only while a build is armed (a startable or disarmed part-way build does not starve Compute)', () => {
    const state = provBase()
    expect(isProvisionDiskInProgress(state)).toBe(false)
    expect(isProvisionDiskInProgress(provisionDisk(state))).toBe(true)
    // a part-way build that was disarmed (e.g. stopped at a replay cap) does not outrank Compute
    expect(isProvisionDiskInProgress(withIntro(state, { diskProvisionPasses: { [PROV_FIRST]: 0.3 } }))).toBe(false)
  })

  it('a replay-owned arm stops exactly at the foundryResetCaps allowance', () => {
    const caps = { disksBuiltTotal: { [PROV_FIRST]: 2 }, diskProvisionPasses: { [PROV_FIRST]: 1.5 } }
    const state = withIntro(provBase(), { foundryResetCaps: caps, disksBuiltTotal: { [PROV_FIRST]: 2 }, disks: {} })
    const armed = tickFoundryResetConvenience(state)
    expect(armed.intro.diskBuildQueued).toBe(true)
    expect(armed.intro.diskBuildQueuedByReplay).toBe(true)
    const after = tickQueuedDiskBuild(provDiskSeconds(state) * 10)(armed)
    expect(getDiskProvisionPassesCollected(after, PROV_FIRST)).toBeCloseTo(1.5, 9)
    expect(after.intro.diskBuildQueued).toBe(false)
  })

  it('leaves the read cache its own claim: only the buffer beyond the cache reservation is drawn', () => {
    const seconds = provDiskSeconds(provBase())
    const reserved = withIntro(provBase(PROV_FIRST * 1.25), { diskCache: { [PROV_FIRST]: PROV_FIRST * 0.5 } }) // cache needs 0.5 size
    const after = tickQueuedDiskBuild(seconds * 10)(provisionDisk(reserved))
    // only 1.25 - 0.5 = 0.75 size of the buffer is spendable
    expect(getDiskProvisionPassesCollected(after, PROV_FIRST)).toBeCloseTo(0.75, 9)
    expect(after.intro.poolBuffers[1]).toBeCloseTo(PROV_FIRST * 0.5, 6)
  })

  it('a manual arm is not capped by an old foundryResetCaps entry covering the same size/count', () => {
    const caps = { disksBuiltTotal: { [PROV_FIRST]: 2 }, diskProvisionPasses: { [PROV_FIRST]: 1 } }
    const state = withIntro(provBase(), { foundryResetCaps: caps, disksBuiltTotal: { [PROV_FIRST]: 2 }, disks: {} })
    const armed = provisionDisk(state) // manual: diskBuildQueuedByReplay stays false
    expect(armed.intro.diskBuildQueuedByReplay).toBe(false)
    const after = tickQueuedDiskBuild(provDiskSeconds(state) * 10)(armed)
    expect(after.intro.disksBuiltTotal[PROV_FIRST]).toBe(3) // ran the full 3 passes, past the caps' 1
  })

  it('is not offered while the pool buffer cannot hold even one pass', () => {
    const state = withIntro(provBase(), { capacity: INTRO_STARTING_CAPACITY })
    expect(isProvisionDiskAvailable(state)).toBe(false)
  })

  it('tickGame drives a first disk to completion end to end', () => {
    let state = provisionDisk(provBase())
    expect(getDiskSize(state)).toBe(PROV_FIRST)
    for (let i = 0; i < 4000 && (state.intro.disksBuiltTotal?.[PROV_FIRST] ?? 0) < 1; i += 1) state = tickGame(1)(state)
    expect(state.intro.disksBuiltTotal[PROV_FIRST]).toBe(1)
  })
})

// ─── Playtime bonus ──────────────────────────────────────────────────────────

describe('playtime bonus', () => {
  const unlocked = (hours, state = createInitialGameState()) =>
    ({ ...state, playtimeBonusUnlocked: true, activePlaySeconds: hours * 3600 })

  it('is ×1 until unlocked, regardless of play time', () => {
    expect(getPlaytimeProductionMultiplier({ ...createInitialGameState(), activePlaySeconds: 36000 })).toBe(1)
  })

  it('adds +1% per hour of active play once unlocked', () => {
    expect(getPlaytimeProductionMultiplier(unlocked(0))).toBe(1)
    expect(getPlaytimeProductionMultiplier(unlocked(1))).toBeCloseTo(1.01)
    expect(getPlaytimeProductionMultiplier(unlocked(50))).toBeCloseTo(1.5)
  })

  it('applies to tick production', () => {
    const base = withOwned(createInitialGameState(), tensTier.id, 100)
    const boosted = unlocked(100, base) // ×2
    expect(bytesOf(tickGame(1)(boosted))).toBe(bytesOf(base) + 200)
  })

  it('buyPlaytimeBonus spends 100 PP once, and no-ops when unaffordable or already owned', () => {
    const state = withPrestigePoints(createInitialGameState(), 150)
    const after = buyPlaytimeBonus(state)
    expect(after.playtimeBonusUnlocked).toBe(true)
    expect(after.purge.points).toBe(50)
    expect(buyPlaytimeBonus(after)).toBe(after)
    const poor = withPrestigePoints(createInitialGameState(), 99)
    expect(buyPlaytimeBonus(poor)).toBe(poor)
  })

  it('addActivePlaySeconds accumulates; offline catch-up (applyOfflineProgress) does not', () => {
    const s = addActivePlaySeconds(0.1)(addActivePlaySeconds(0.1)(createInitialGameState()))
    expect(s.activePlaySeconds).toBeCloseTo(0.2)
    expect(applyOfflineProgress(600, 1)(createInitialGameState()).activePlaySeconds).toBe(0)
  })

  it('survives Purge', () => {
    const state = unlocked(5, withMoney(createInitialGameState(), PURGE_THRESHOLD))
    const after = purgeGame(state)
    expect(after.playtimeBonusUnlocked).toBe(true)
    expect(after.activePlaySeconds).toBe(5 * 3600)
  })
})

describe('prestigeSpeedBonusUnlocked persistence', () => {
  it.each([
    ['purgeGame', () => purgeGame(withMoney({ ...createInitialGameState(), prestigeSpeedBonusUnlocked: true }, PURGE_THRESHOLD))],
    ['eraGame', () => eraGame({ ...eraEligibleState(), prestigeSpeedBonusUnlocked: true })],
    ['scaleUpGame', () => scaleUpGame(withPurchaseLevel({ ...createInitialGameState(), prestigeSpeedBonusUnlocked: true, scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1 }, TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id, 4))],
    ['overclockGame', () => overclockGame(withPurchaseLevel({ ...createInitialGameState(), prestigeSpeedBonusUnlocked: true }, TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id, 6))],
  ])('survives %s', (_name, run) => {
    const after = run()
    expect(after.prestigeSpeedBonusUnlocked).toBe(true)
    expect(after.speedBonusGrandfathered).toBe(true)
  })
})

// Compute Boost lanes — parallel multipliers + same-multiplier queue.
describe('Compute Boost lanes', () => {
  const {
    activateComputeBoost, canForfeitComputeBoost, canReclaimComputeBoost, createInitialGameState: createState,
    forfeitComputeBoost, getComputeBoostLanes, getComputeBoostMultiplier, getComputeBoostPoolMultiplier,
    getFactoryTierBoostMultiplier, reclaimComputeBoost, stackComputeBoost, tickComputeBoost,
  } = boostEngine
  const P = COMPUTE_BOOST_PRESETS
  const withIntro = (overrides = {}) => {
    const base = createState()
    return { ...base, intro: { ...base.intro, ...overrides } }
  }
  const run = (state, ...steps) => steps.reduce((acc, step) => step(acc), state)

  it('different multipliers run in parallel and their multipliers add up', () => {
    const state = run(
      withIntro({ computeCores: 2, computeNodes: 1 }),
      activateComputeBoost('burst', 1),
      activateComputeBoost('standard', 2),
    )
    expect(getComputeBoostLanes(state.intro).map(l => l.type)).toEqual(['burst', 'standard'])
    expect(state.intro.computeCores).toBe(1)
    expect(state.intro.computeNodes).toBe(0)
    expect(getComputeBoostMultiplier(state.intro)).toBe(P.burst.multiplier + P.standard.multiplier)
    // Tier 1 is covered by both lanes, tier 2 only by the tier-2 Balanced boost, tier 3 by none.
    expect(getFactoryTierBoostMultiplier(state.intro, 1)).toBe(P.burst.multiplier + P.standard.multiplier)
    expect(getFactoryTierBoostMultiplier(state.intro, 2)).toBe(P.standard.multiplier)
    expect(getFactoryTierBoostMultiplier(state.intro, 3)).toBe(1)
    expect(getComputeBoostPoolMultiplier(state.intro, 1)).toBe(1 + (P.burst.poolBonusPercent + P.standard.poolBonusPercent) / 100)
    expect(getComputeBoostPoolMultiplier(state.intro, 2)).toBe(1 + P.standard.poolBonusPercent / 100)
  })

  it('same multiplier queues behind the running boost in descending strength, never preempting it', () => {
    const state = run(
      withIntro({ computeCores: 3, computeNodes: 1, computeClusters: 1, computeNetworks: 1 }),
      activateComputeBoost('burst', 1), // running head
      activateComputeBoost('burst', 2),
      activateComputeBoost('burst', 4),
      activateComputeBoost('burst', 1),
      activateComputeBoost('burst', 3),
    )
    const [lane] = getComputeBoostLanes(state.intro)
    expect(lane.queue).toEqual([1, 4, 3, 2, 1])
    expect(lane.remainingSeconds).toBe(P.burst.durationSeconds)
    // Only the running head (tier 1) counts for coverage until it finishes.
    expect(getFactoryTierBoostMultiplier(state.intro, 2)).toBe(1)
  })

  it('hands over to the next queued boost (carrying overshoot) and clears when the lane is empty', () => {
    const d = P.burst.durationSeconds
    const state = run(
      withIntro({ computeCores: 1, computeNodes: 1 }),
      activateComputeBoost('burst', 1),
      activateComputeBoost('burst', 2),
    )
    const mid = tickComputeBoost(d + 10)(state)
    const [lane] = getComputeBoostLanes(mid.intro)
    expect(lane.queue).toEqual([2])
    expect(lane.remainingSeconds).toBe(d - 10)
    expect(getFactoryTierBoostMultiplier(mid.intro, 2)).toBe(P.burst.multiplier)
    expect(getComputeBoostLanes(tickComputeBoost(d)(mid).intro)).toEqual([])
  })

  it('lanes tick independently', () => {
    const state = run(
      withIntro({ computeCores: 2 }),
      activateComputeBoost('burst', 1),
      activateComputeBoost('sustain', 1),
    )
    const after = tickComputeBoost(P.burst.durationSeconds)(state)
    expect(getComputeBoostLanes(after.intro).map(l => l.type)).toEqual(['sustain'])
    expect(tickComputeBoost(1)(withIntro())).toEqual(withIntro())
  })

  it('caps a lane at COMPUTE_BOOST_MAX_STACKS and no-ops without a token', () => {
    let state = withIntro({ computeCores: COMPUTE_BOOST_MAX_STACKS + 2 })
    for (let i = 0; i < COMPUTE_BOOST_MAX_STACKS + 2; i += 1) state = activateComputeBoost('standard', 1)(state)
    expect(getComputeBoostLanes(state.intro)[0].queue).toHaveLength(COMPUTE_BOOST_MAX_STACKS)
    expect(state.intro.computeCores).toBe(2)
    const empty = withIntro({ computeCores: 0 })
    expect(activateComputeBoost('burst', 1)(empty)).toBe(empty)
  })

  it('stack queues another boost of the running head tier', () => {
    const state = run(withIntro({ computeNodes: 2 }), activateComputeBoost('burst', 2), stackComputeBoost('burst'))
    expect(getComputeBoostLanes(state.intro)[0].queue).toEqual([2, 2])
    expect(state.intro.computeNodes).toBe(0)
    expect(stackComputeBoost('standard')(state)).toBe(state)
  })

  it('pop refunds the weakest queued boost; forfeit only once nothing is queued, per lane', () => {
    const state = run(
      withIntro({ computeCores: 3, computeNodes: 1 }),
      activateComputeBoost('burst', 1),
      activateComputeBoost('burst', 1),
      activateComputeBoost('burst', 2),
      activateComputeBoost('standard', 1),
    )
    expect(getComputeBoostLanes(state.intro).find(l => l.type === 'burst').queue).toEqual([1, 2, 1])
    expect(canForfeitComputeBoost(state, 'burst')).toBe(false)
    expect(canForfeitComputeBoost(state, 'standard')).toBe(true)

    const popped = reclaimComputeBoost('burst')(state)
    expect(getComputeBoostLanes(popped.intro).find(l => l.type === 'burst').queue).toEqual([1, 2])
    expect(popped.intro.computeCores).toBe(state.intro.computeCores + 1)
    const popped2 = reclaimComputeBoost('burst')(popped)
    expect(popped2.intro.computeNodes).toBe(popped.intro.computeNodes + 1)
    expect(canReclaimComputeBoost(popped2, 'burst')).toBe(false)
    expect(reclaimComputeBoost('burst')(popped2)).toBe(popped2)

    const forfeited = forfeitComputeBoost('burst')(popped2)
    expect(getComputeBoostLanes(forfeited.intro).map(l => l.type)).toEqual(['standard'])
    expect(forfeitComputeBoost('burst')(forfeited)).toBe(forfeited)
    expect(forfeitComputeBoost('standard')(state)).not.toBe(state)
  })

  it('reads a pre-lane save (type/tier/stacks/pooled timer) as one lane and replaces it on the next write', () => {
    const d = P.standard.durationSeconds
    const legacy = withIntro({
      computeBoostType: 'standard', computeBoostTierIndex: 2, computeBoostStacks: 3, computeBoostRemainingSeconds: 2.5 * d,
      computeCores: 1,
    })
    const [lane] = getComputeBoostLanes(legacy.intro)
    expect(lane).toEqual({ type: 'standard', queue: [2, 2, 2], remainingSeconds: 0.5 * d })
    const next = activateComputeBoost('burst', 1)(legacy)
    expect(next.intro.computeBoostType).toBeUndefined()
    expect(Object.keys(next.intro.computeBoosts).sort()).toEqual(['burst', 'standard'])
  })

  it('rejects an unknown preset or an out-of-range funding tier (same-reference no-op, no token spent)', () => {
    const state = withIntro({ computeCores: 5 })
    expect(activateComputeBoost('nope', 1)(state)).toBe(state)
    expect(activateComputeBoost('burst', 0)(state)).toBe(state)
    expect(activateComputeBoost('burst', 11)(state)).toBe(state)
    expect(activateComputeBoost('burst', 1.5)(state)).toBe(state)
  })

  it('reads degenerate legacy saves safely: missing stacks/tier default to one Core boost, no timer or unknown type is no lane', () => {
    const d = P.sustain.durationSeconds
    expect(getComputeBoostLanes({ computeBoostType: 'sustain', computeBoostRemainingSeconds: 5 })).toEqual([
      { type: 'sustain', queue: [1], remainingSeconds: 5 },
    ])
    expect(getComputeBoostLanes({ computeBoostType: 'sustain', computeBoostStacks: 0, computeBoostTierIndex: 99, computeBoostRemainingSeconds: d / 2 })[0].queue).toEqual([1])
    expect(getComputeBoostLanes({ computeBoostType: 'nope', computeBoostRemainingSeconds: 5 })).toEqual([])
    expect(getComputeBoostLanes({ computeBoostType: null })).toEqual([])
    expect(getComputeBoostLanes({ computeBoosts: { burst: { queue: [], remainingSeconds: 3 }, bogus: { queue: [1], remainingSeconds: 3 } } })).toEqual([])
  })
})

describe('last-tier level credit', () => {
  const credited = (levels, seconds, earned = true) => {
    const tier = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    let state = withMoney(withOwned(createInitialGameState(), tier.id, 1), 0)
    state = { ...state, achievements: { ...state.achievements, earned: { quettaSpent: earned } }, purchaseLevels: { ...state.purchaseLevels, [tier.id]: levels + 1 } }
    for (let i = 0; i < seconds; i += 1) state = tickGame(1)(state)
    return state.resources[tier.id] ?? 0
  }

  it('credits logarithmically in completed levels, independent of the balance', () => {
    expect(getLastTierLevelCreditIntervalSeconds(0)).toBe(Infinity)
    expect(getLastTierLevelCreditIntervalSeconds(1)).toBeCloseTo(10)
    expect(getLastTierLevelCreditIntervalSeconds(10)).toBeCloseTo(5)
    expect(getLastTierLevelCreditIntervalSeconds(100)).toBeCloseTo(10 / 3)
    expect(getLastTierLevelCreditIntervalSeconds(Infinity)).toBe(0.01) // floored at 10 ms
    expect(credited(1, 20)).toBe(2)
    expect(credited(10, 20)).toBe(4)
    expect(credited(100, 20)).toBe(6)
    expect(credited(0, 10)).toBe(0)
    expect(credited(10, 20, false)).toBe(0) // gated behind the Quetta broke achievement
    // Whole units only, one per interval: nothing until the first interval elapses, then exactly 1.
    expect(credited(10, 4)).toBe(0)
    expect(credited(10, 5)).toBe(1)
  })
})

describe('run peaks (Daily challenge runs)', () => {
  it('mergeRunPeaks raises each peak and never lowers one', () => {
    const state = { ...createInitialGameState(), globalTickspeedMultiplier: 4 }
    state.resources = { ...state.resources, [MONEY_ID]: 800 }
    state.owned = { ...state.owned, tier01: 12 }
    state.purchaseLevels = { ...state.purchaseLevels, tier02: 5 }
    const peaks = mergeRunPeaks({ balance: 1000, clock: 2, owned: { tier01: 3, tier03: 9 }, purchaseLevels: { tier02: 7 } }, state)
    expect(peaks.balance).toBe(1000)
    expect(peaks.clock).toBe(4)
    expect(peaks.owned.tier01).toBe(12)
    expect(peaks.owned.tier03).toBe(9)
    expect(peaks.purchaseLevels.tier02).toBe(7)
    expect(peaks.purchaseLevels.tier01).toBe(1)
  })

  it('a main-game tick never gains runPeaks', () => {
    const ticked = tickGame(1)(createInitialGameState())
    expect('runPeaks' in ticked).toBe(false)
  })

  it('a reset beats a spend in the same tick: Auto Scale Up wipes QB before the QB tickspeed autobuyer can spend it', () => {
    const last = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
    const base = createInitialGameState()
    let game = withTierTickspeedAutobuyer(base, last.id)
    game = {
      ...game,
      autoScaleUp: true,
      purchaseLevels: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 6])),
      resources: { ...game.resources, [last.id]: 10 }, // exactly the level-2 cost: spending would empty QB
      owned: { ...game.owned, [last.id]: 10 },
    }
    const ticked = tickGame(120)(withReadyIntervalBudgets(game))
    expect(ticked.purchaseLevels.tier01).toBe(1) // the reset ran
    expect(isAchievementEarned(ticked, 'quettaSpent')).toBe(false) // the spend never happened first, so no stall
  })

  it('the biggest reset wins: DeGoogol Auto-Prestige (Purge) fires before Auto Scale Up in the same tick', () => {
    const base = createInitialGameState()
    const game = withAutoPurgeBudget(withOverflowMode(withMoney({
      ...base,
      autoScaleUp: true,
      purchaseLevels: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 6])),
    }, PURGE_THRESHOLD * 2)), 5)
    const ticked = tickGame(1)(withReadyIntervalBudgets(game))
    expect(ticked.purge.count).toBe(1) // the Purge ran (a Scale Up first would have zeroed Money and pre-empted it)
  })

  it('a bigger reset beats a smaller one in the same tick: Auto Overclock runs before Auto Scale Up', () => {
    const base = createInitialGameState()
    const game = {
      ...base,
      autoScaleUp: true,
      autoOverclock: true,
      purchaseLevels: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 6])),
      owned: { ...base.owned, ...Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 1])) },
    }
    const ticked = tickGame(120)(withReadyIntervalBudgets(game))
    expect(ticked.overclockLastClaimCompletedLevels).not.toBeNull() // Overclock claimed first...
    expect(ticked.purchaseLevels.tier01).toBe(1)
  })

  it('a tick samples the peaks before Auto Scale Up resets the ladder', () => {
    const base = createInitialGameState()
    const game = {
      ...base,
      autoScaleUp: true,
      purchaseLevels: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 6])),
      runPeaks: { balance: 0, clock: 0, owned: {}, purchaseLevels: {} },
    }
    const ticked = tickGame(120)(game)
    // The ladder was reset inside the tick...
    expect(ticked.purchaseLevels.tier01).toBe(1)
    // ...and the levels held just before it are kept on the returned state.
    expect(ticked.runPeaks.purchaseLevels.tier01).toBe(6)
  })
})

describe('getChargerUnlockProgress / Charger progress carry (#1141 follow-up)', () => {
  it('reads a corrupted value as 0 instead of NaN', () => {
    const state = withIntro(createInitialGameState(), { chargerUnlockProgress: { autoMergeCoresIntoNode: 'oops' } })
    expect(getChargerUnlockProgress(state, 'autoMergeCoresIntoNode')).toBe(0)
  })

  it('keeps Charger progress through both Reboot and Reformat', () => {
    const seeded = withIntro(createInitialGameState(), { chargerUnlockProgress: { autoMergeCoresIntoNode: 7 } })
    const rebooted = eraGame({ ...seeded, purge: { ...seeded.purge, points: ERA_ELIGIBILITY_PP } })
    expect(getChargerUnlockProgress(rebooted, 'autoMergeCoresIntoNode')).toBe(7)
    expect(getChargerUnlockProgress(resetByteFoundry(seeded), 'autoMergeCoresIntoNode')).toBe(7)
  })
})

describe('getTierCostExponent spacing growth', () => {
  test('spacing grows by 1 after every 10 increments at the same spacing', () => {
    const tier = { id: 'tier01' }
    const gaps = []
    for (let e = 3; e <= 24; e++) gaps.push(getTierCostExponent(tier, e) - getTierCostExponent(tier, e - 1))
    expect(gaps.slice(0, 10)).toEqual(Array(10).fill(1))
    expect(gaps.slice(10, 20)).toEqual(Array(10).fill(2))
    expect(gaps.slice(20)).toEqual([3, 3])
  })
})

describe('Kernel shop (#414)', () => {
  const withKernels = (balance, extra = {}) => {
    const base = createInitialGameState()
    return { ...base, eons: { balance }, ...extra, eonsUpgrades: { ...base.eonsUpgrades, ...(extra.eonsUpgrades ?? {}) } }
  }

  it('buyEonUpgrade is a same-reference no-op when unaffordable, maxed, unknown or legacy', () => {
    const poor = withKernels(0)
    expect(buyEonUpgrade('eonAmplifier')(poor)).toBe(poor)
    const maxed = withKernels(1e12, { eonsUpgrades: { eonAmplifierLevel: 9 } })
    expect(buyEonUpgrade('eonAmplifier')(maxed)).toBe(maxed)
    const rich = withKernels(1e12)
    expect(buyEonUpgrade('nope')(rich)).toBe(rich)
    const legacy = { ...rich, eonsUpgrades: undefined }
    expect(canBuyEonUpgrade(legacy, 'hyperscalerEfficiency')).toBe(true)
  })

  it('buyEonUpgrade deducts the exact cost and raises the level', () => {
    const state = withKernels(1000)
    const after = buyEonUpgrade('eonAmplifier')(state)
    expect(after.eons.balance).toBe(1000 - getEonUpgradeCost('eonAmplifier', 0))
    expect(getEonUpgradeLevel(after, 'eonAmplifier')).toBe(1)
    expect(getEonUpgradeCost('eonAmplifier', 1)).toBe(100)
    expect(getEonUpgradeCost('hyperscalerEfficiency', 3)).toBe(1000)
  })

  it('Auto Hyperscaler unlock costs 100 and buys hyperscalers only when unlocked and enabled', () => {
    const locked = withKernels(99)
    expect(buyAutoHyperscaler(locked)).toBe(locked)
    const unlocked = buyAutoHyperscaler(withKernels(111))
    expect(unlocked.eons.balance).toBe(11)
    expect(unlocked.eonsUpgrades.autoHyperscalerUnlocked).toBe(true)
    const bought = tickAutoHyperscaler(unlocked)
    expect(bought.hyperscalerCount).toBe(2) // 1 + 10 Kernels
    expect(bought.eons.balance).toBe(0)
    const paused = setAutoHyperscalerEnabled(false)(unlocked)
    expect(tickAutoHyperscaler(paused)).toBe(paused)
    expect(tickAutoHyperscaler(withKernels(1000))).toEqual(withKernels(1000))
  })

  it('hyperscalers build up every tier\'s Flops boost over time (no fixed term)', () => {
    const state = { ...createInitialGameState(), hyperscalerCount: 1 }
    const after = tickComputeFlopsForKernels(100)(state)
    expect(after.computeFlops.cumulativeBoost.tier01).toBeCloseTo(getHyperscalerFlopsBoostRate(state) * 100, 10)
    expect(after.computeFlops.cumulativeBoost.tier10).toBeCloseTo(getHyperscalerFlopsBoostRate(state) * 100, 10)
    expect(getComputeFlopsTierProductionMultiplier(state, 'tier01')).toBe(1)
  })

  it('survives Reboot and property: balance never negative, level within cap', () => {
    fc.assert(fc.property(fc.array(fc.constantFrom('hyperscalerEfficiency', 'eonAmplifier'), { maxLength: 40 }), ids => {
      let state = withKernels(1e11)
      ids.forEach(id => { state = buyEonUpgrade(id)(state) })
      expect(state.eons.balance).toBeGreaterThanOrEqual(0)
      expect(getEonUpgradeLevel(state, 'eonAmplifier')).toBeLessThanOrEqual(9)
      expect(getEonUpgradeLevel(state, 'hyperscalerEfficiency')).toBeLessThanOrEqual(10)
    }), { numRuns: 200 })
  })
})

describe('Auto Purge conditions', () => {
  const overflowState = (extra = {}) => ({
    ...createInitialGameState(),
    resources: { ...createInitialGameState().resources, [MONEY_ID]: PURGE_THRESHOLD * 1e40 },
    purge: { ...createInitialGameState().purge, unboundedUnlocked: true, ...(extra.purge ?? {}) },
    prestigeDoublePpLevel: 6,
    ...extra,
  })

  it('setAutoPurgeSetting validates, applies and no-ops on same/invalid values', () => {
    const state = createInitialGameState()
    expect(setAutoPurgeSetting('targetPpExponent', 12)(state).autoPurgeSettings.targetPpExponent).toBe(12)
    expect(setAutoPurgeSetting('minSeconds', 600)(state).autoPurgeSettings.minSeconds).toBe(600)
    expect(setAutoPurgeSetting('minSeconds', 7)(state)).toBe(state)
    expect(setAutoPurgeSetting('bestMultiplier', 3)(state)).toBe(state)
    expect(setAutoPurgeSetting('targetPpExponent', 0)(state)).toBe(state)
    expect(setAutoPurgeSetting('nope', 1)(state)).toBe(state)
    expect(getAutoPurgeSettings(state)).toEqual({ targetPpExponent: 0, minSeconds: 0, bestMultiplier: 0 })
  })

  it('is ready by default and the minimum time waits for the cycle clock', () => {
    const state = overflowState()
    expect(isAutoPurgeReady(state)).toBe(true)
    const timed = setAutoPurgeSetting('minSeconds', 600)(state)
    expect(isAutoPurgeReady(timed)).toBe(false)
    expect(isAutoPurgeReady({ ...timed, purge: { ...timed.purge, cycleSeconds: 600 } })).toBe(true)
  })

  it('Purge-at-PP and best-multiple conditions wait for a big enough pending award (Overflow mode only)', () => {
    const state = overflowState()
    const pending = getPrestigePointsAwarded(state.resources[MONEY_ID], state.prestigeDoublePpLevel, true)
    expect(pending).toBeGreaterThan(1)
    const high = setAutoPurgeSetting('targetPpExponent', Math.ceil(Math.log10(pending)) + 5)(state)
    expect(isAutoPurgeReady(high)).toBe(false)
    const low = setAutoPurgeSetting('targetPpExponent', 1)(state)
    expect(isAutoPurgeReady(low)).toBe(true)
    const best = { ...state, purge: { ...state.purge, highestAward: pending } }
    expect(isAutoPurgeReady(setAutoPurgeSetting('bestMultiplier', 2)(best))).toBe(false)
    expect(isAutoPurgeReady(setAutoPurgeSetting('bestMultiplier', 2)({ ...best, purge: { ...best.purge, highestAward: pending / 2 } }))).toBe(true)
    const frozen = { ...high, purge: { ...high.purge, unboundedUnlocked: false } }
    expect(isAutoPurgeReady(frozen)).toBe(true) // PP conditions are ignored while frozen
  })

  it('tickGame advances purge.cycleSeconds, and a Purge restarts it and records the highest award', () => {
    let state = createInitialGameState()
    state = tickGame(1)(state)
    state = tickGame(1)(state)
    expect(state.purge.cycleSeconds).toBe(2)
    const rich = { ...state, resources: { ...state.resources, [MONEY_ID]: PURGE_THRESHOLD } }
    const purged = purgeGame(rich)
    expect(purged.purge.cycleSeconds).toBe(0)
    expect(purged.purge.highestAward).toBe(1)
  })
})

describe('tickGame wiring: Auto Purge conditions, Auto Hyperscaler, Reboot round-trip (#414)', () => {
  // Auto Purge bought with a full attempt budget and Money at the goal, so the only thing holding it back is the condition.
  const readyToAutoPurge = (extra = {}) => {
    const base = createInitialGameState()
    return {
      ...base,
      autoPurge: 0,
      autoPurgeAttemptBudget: 5,
      resources: { ...base.resources, [MONEY_ID]: PURGE_THRESHOLD },
      ...extra,
    }
  }
  const overflowReady = (extra = {}) => readyToAutoPurge({
    purge: { ...createInitialGameState().purge, unboundedUnlocked: true, ...(extra.purge ?? {}) },
    prestigeDoublePpLevel: 6,
    resources: { ...createInitialGameState().resources, [MONEY_ID]: PURGE_THRESHOLD * 1e40 },
    ...extra,
  })

  it('fires with default settings in both the frozen and Overflow branches', () => {
    expect(tickGame(1)(readyToAutoPurge()).purge.count).toBe(1)
    expect(tickGame(1)(overflowReady()).purge.count).toBe(1)
  })

  it.each([
    ['frozen: minimum time', () => setAutoPurgeSetting('minSeconds', 600)(readyToAutoPurge()), () => ({ purge: { cycleSeconds: 600 } })],
    ['Overflow: minimum time', () => setAutoPurgeSetting('minSeconds', 600)(overflowReady()), () => ({ purge: { cycleSeconds: 600, unboundedUnlocked: true } })],
    ['Overflow: Purge at PP', () => setAutoPurgeSetting('targetPpExponent', 100)(overflowReady()), null],
    ['Overflow: best multiple', () => setAutoPurgeSetting('bestMultiplier', 100)({ ...overflowReady(), purge: { ...overflowReady().purge, highestAward: 1e6 } }), null],
  ])('%s holds Auto Purge back until satisfied', (_name, makeHeld, makeReleased) => {
    const held = makeHeld()
    expect(tickGame(1)(held).purge.count).toBe(0)
    if (makeReleased) {
      const patch = makeReleased()
      const released = { ...held, purge: { ...held.purge, ...patch.purge } }
      expect(tickGame(1)(released).purge.count).toBe(1)
    }
  })

  it('Auto Hyperscaler buys inside tickGame only when unlocked and enabled', () => {
    const base = { ...createInitialGameState(), eons: { balance: 11 } }
    expect(tickGame(1)(base).hyperscalerCount).toBe(0)
    const unlocked = { ...base, eonsUpgrades: { ...base.eonsUpgrades, autoHyperscalerUnlocked: true } }
    expect(tickGame(1)(unlocked).hyperscalerCount).toBe(2)
    const paused = { ...unlocked, eonsUpgrades: { ...unlocked.eonsUpgrades, autoHyperscalerEnabled: false } }
    expect(tickGame(1)(paused).hyperscalerCount).toBe(0)
  })

  it('Reboot keeps Kernel shop levels, hyperscalers and Auto Purge settings, and resets highestAward', () => {
    const base = withPrestigePoints(createInitialGameState(), ERA_ELIGIBILITY_PP)
    const state = {
      ...base,
      hyperscalerCount: 3,
      eonsUpgrades: { ...base.eonsUpgrades, eonAmplifierLevel: 2, hyperscalerEfficiencyLevel: 4, autoHyperscalerUnlocked: true },
      autoPurgeSettings: { targetPpExponent: 7, minSeconds: 60, bestMultiplier: 2 },
      purge: { ...base.purge, highestAward: 50, cycleSeconds: 99 },
    }
    const after = eraGame(state)
    expect(after.hyperscalerCount).toBe(3)
    expect(after.eonsUpgrades).toMatchObject({ eonAmplifierLevel: 2, hyperscalerEfficiencyLevel: 4, autoHyperscalerUnlocked: true })
    expect(after.autoPurgeSettings).toEqual(state.autoPurgeSettings)
    expect(after.purge.highestAward).toBe(0)
    expect(after.purge.cycleSeconds).toBe(0)
    expect(after.eons.balance).toBe(100)
  })
})

describe('Trial streak speed bonus in tickGame', () => {
  it('scales production by the streak and Checkpoints snapshot', () => {
    const base = withOwned(createInitialGameState(), tensTier.id, 100)
    const gained = daily => bytesOf(tickGame(1)({ ...base, daily: { ...base.daily, ...daily } })) - bytesOf(base)
    const plain = gained({})
    expect(plain).toBeGreaterThan(0)
    expect(gained({ streak: 100 }) / plain).toBeCloseTo(2, 3)
    expect(gained({ checkpoints: 5 }) / plain).toBeCloseTo(1.1, 3)
    expect(gained({ monthlySpeedWins: 2, checkpoints: 1 }) / plain).toBeCloseTo(1.22, 3)
  })
})

describe('isSleepModeCapRaisable', () => {
  const base = { purge: { count: 1 }, era: { count: 0 }, sleepModeCapLevel: 0 }
  it('needs the Firmware row revealed and a level left to buy', () => {
    expect(isSleepModeCapRaisable(base)).toBe(true)
    expect(isSleepModeCapRaisable({ ...base, purge: { count: 0 } })).toBe(false)
    expect(isSleepModeCapRaisable({ ...base, purge: { count: 0 }, era: { count: 1 } })).toBe(true)
    expect(isSleepModeCapRaisable({ ...base, sleepModeCapLevel: 4 })).toBe(true)
    expect(isSleepModeCapRaisable({ ...base, sleepModeCapLevel: 5 })).toBe(false)
  })
})

describe('first Factory run boost', () => {
  const firstRun = (overrides = {}) => {
    const base = createInitialGameState()
    return {
      ...base,
      owned: { ...base.owned, tier01: 8 },
      resources: { ...base.resources, tier01: 8 },
      intro: { ...base.intro, byteCreated: true, mainGameUnlocked: true, disksBuiltTotal: { 8000: 1 }, capacity: 8192, speedCapacity: 8 },
      ...overrides,
    }
  }

  it('multiplies Kilobytes output by ten until the first Scale Up, Purge or Reboot', () => {
    expect(isFirstFactoryRun(firstRun())).toBe(true)
    const later = [
      firstRun({ scaleUpCount: 1 }),
      firstRun({ overclockLastClaimCompletedLevels: 5 }),
      firstRun({ guides: { missionUses: { scaleUp: 1 } } }),
      firstRun({ guides: { missionUses: { overclock: 1 } } }),
      firstRun({ purge: { ...createInitialGameState().purge, count: 1 } }),
      firstRun({ era: { ...createInitialGameState().era, count: 1 } }),
      firstRun({ runLevers: { production: 1 } }),
    ]
    later.forEach(state => expect(isFirstFactoryRun(state)).toBe(false))
    expect(isFirstFactoryRun(createInitialGameState())).toBe(false)
    expect(getMoneyPerSecond(firstRun())).toBe(10 * getMoneyPerSecond(firstRun({ scaleUpCount: 1 })) / getTierScaleUpMultiplier(firstRun({ scaleUpCount: 1 }), 'tier01'))
  })

  it('stays over after an Overclock or a restarted Purge, and survives a Reformat', () => {
    const base = firstRun()
    const scaled = scaleUpGame({ ...base, purchaseLevels: { ...base.purchaseLevels, tier01: 4 } })
    expect(scaled.scaleUpCount).toBe(1)
    expect(isFirstFactoryRun(restartPurge(scaled))).toBe(false)
    const reformatted = firstRun({ intro: { ...base.intro, disksBuiltTotal: {}, foundryResetCaps: { disksBuiltTotal: { 8000: 1 } } } })
    expect(isFirstFactoryRun(reformatted)).toBe(true)
  })

  it('credits the boosted amount on a tick', () => {
    const bytes = state => tickGame(1)(state).resources.base - state.resources.base
    expect(bytes(firstRun())).toBeGreaterThan(0)
    expect(bytes(firstRun())).toBe(getMoneyPerSecond(firstRun()))
  })

  it('holds Upgrade Capacity until Bitrate has caught up', () => {
    expect(isCapacityUpgradeHeldForBitrate(firstRun())).toBe(true)
    expect(isCapacityUpgradeHeldForBitrate(firstRun({ intro: { ...firstRun().intro, speedCapacity: 8192 } }))).toBe(false)
    expect(isCapacityUpgradeHeldForBitrate(firstRun({ scaleUpCount: 1 }))).toBe(false)
  })
})
