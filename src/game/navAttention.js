import {
  CACHE_WARM_UNLOCK_COST,
  COMPUTE_ENTITY_CAP,
  COMPUTE_ENTITY_AUTO_MERGE_CAP,
  COMPUTE_FLOPS_TIER_DEFINITIONS,
  COMPUTE_MERGE_RATIO,
  COMPUTE_MERGE_BOUNDARIES,
  EON_UPGRADE_BY_ID,
  INTRO_BYTE_COMBINE_COST,
  MONEY_ID,
  PLAYTIME_BONUS_UNLOCK_COST,
  PRESTIGE_SPEED_BONUS_UNLOCK_COST,
  TIER_DEFINITIONS,
} from 'game/layers'
import {
  canBuyAutoHyperscaler,
  canBuyComputeFlopsTier,
  canBuyEonUpgrade,
  canBuyHyperscaler,
  getAutobuyerIntervalUpgradeCost,
  getAutobuyerSpeedUpgradeMaxLevel,
  getAutomationIntervalMaxLevel,
  getAutomationIntervalUpgradeCost,
  getBoosterPurchaseCost,
  getChargerUnlockProgress,
  getComputeFieldEffectiveCap,
  getComputeMergeDurationSeconds,
  getDataLakeCapacity,
  getFoundryReplayActions,
  getOverclockRequirement,
  getPrestigeDoublePpUpgradeCost,
  getPurchaseBlockSize,
  getScaleUpRequirement,
  getScaleUpTargetTier,
  getSleepModeCapLevel,
  getSleepModeCapUpgradeCost,
  getSpeedUpgradeCostBits,
  getTierAffordableQuantity,
  getTierSpendableAmount,
  getTierTickspeedIntervalMaxLevel,
  getTierTickspeedIntervalUpgradeCost,
  isAutomationIntervalChainUnlocked,
  isComputeChargeAvailable,
  isComputeCharging,
  isComputeCoreConversionUnlocked,
  isComputeFlopsPageRevealed,
  isBoosterPurchaseAvailable,
  isDataLakeAutoConvertActive,
  isDataLakeBoosterAuto,
  isDataLakePoolReady,
  isDiskSizeUnlockAvailable,
  isEraEligible,
  isFoundryBufferChurningAtCapacity,
  isGlobalTickspeedAffordable,
  isGlobalTickspeedMultiplierUnlocked,
  isLowerDiskSizePending,
  isMemoryCapacityUpgradeArmable,
  isProductionFrozen,
  isProvisionDiskTurnAvailable,
  isSpeedUpgradeArmable,
  isTierUnlocked,
} from 'game/engine'
import { getChallengeTier, getEffectiveLastTier, getPurgeGoalBits, hasChallengeEffect, isSpeedUpgradeChallengeGated } from 'game/engine/challenges'
import { getDailyAttentionCount } from 'game/dailyChallenges'

export const ATTENTION_HIGH = 'high'
export const ATTENTION_NORMAL = 'normal'
export const MAX_NAV_ATTENTION_WEIGHT = 4

// Each item represents one distinct real action, not each indicator of it.
// A dot is derived from state only; none of these selectors changes the game.
const tally = (levels = []) => ({
  level: levels.includes(ATTENTION_HIGH) ? ATTENTION_HIGH : levels.length ? ATTENTION_NORMAL : false,
  weight: Math.min(MAX_NAV_ATTENTION_WEIGHT, levels.length),
})
const normalActions = count => Array(Math.min(count, MAX_NAV_ATTENTION_WEIGHT)).fill(ATTENTION_NORMAL)

const enabled = value => value ?? true
const GLOBAL_AUTOMATION_FLAGS = {
  speedUp: ['autoGlobalTickspeed', 'autoGlobalTickspeedEnabled'],
  scaleUp: ['autoScaleUp', 'autoScaleUpEnabled'],
  overclock: ['autoOverclock', 'autoOverclockEnabled'],
  purge: ['autoPurge', 'autoPurgeEnabled'],
}
const isGlobalAutomationActive = (state, key) => {
  const [owned, active] = GLOBAL_AUTOMATION_FLAGS[key]
  return enabled(state[active]) && (key === 'purge' ? state[owned] != null : Boolean(state[owned]))
}
const isAutobuyerActive = (owned, active, id) => owned?.[id] != null && enabled(active?.[id])

const affordableFullLevels = state => {
  if (isProductionFrozen(state)) return []
  const blockSize = getPurchaseBlockSize(state)
  const unlocked = isTierUnlocked(state)
  return TIER_DEFINITIONS.filter(rawTier => {
    const tier = getChallengeTier(state, rawTier.id) ?? rawTier
    if (!unlocked(tier) || isAutobuyerActive(state.autobuyers, state.autobuyersEnabled, tier.id)) return false
    const levelProgress = state.purchaseLevelProgress?.[tier.id] ?? 0
    const remaining = Math.max(0, blockSize - levelProgress)
    return remaining > 0 && getTierAffordableQuantity(
      tier, state.purchaseLevels?.[tier.id] ?? 1, blockSize, levelProgress,
      getTierSpendableAmount(state, tier), remaining,
    ) >= remaining
  })
}

export const hasAffordableFullLevel = state => affordableFullLevels(state).length > 0

export const hasAffordableGlobalTickspeed = state =>
  !isProductionFrozen(state) && !isGlobalAutomationActive(state, 'speedUp') &&
  !hasChallengeEffect(state, 'clockSpeedDisabled') &&
  isGlobalTickspeedMultiplierUnlocked(state) && isGlobalTickspeedAffordable(state)

export const hasScaleUpAvailable = state => {
  if (isProductionFrozen(state) || isGlobalAutomationActive(state, 'scaleUp')) return false
  const tier = getScaleUpTargetTier(state)
  return Math.max(0, (state.purchaseLevels?.[tier.id] ?? 1) - 1) >= getScaleUpRequirement(state)
}

export const hasOverclockAvailable = state => {
  if (isProductionFrozen(state) || isGlobalAutomationActive(state, 'overclock') ||
    hasChallengeEffect(state, 'overclockDisabled')) return false
  const tier = getEffectiveLastTier(state)
  if (!isTierUnlocked(state)(tier)) return false
  return Math.max(0, (state.purchaseLevels?.[tier.id] ?? 1) - 1) >= getOverclockRequirement(state)
}

export const hasPurgeAttention = state =>
  !isGlobalAutomationActive(state, 'purge') && (state.resources?.[MONEY_ID] ?? 0) >= getPurgeGoalBits(state)

const factoryActions = state => [
  ...normalActions(affordableFullLevels(state).length),
  hasPurgeAttention(state) && (isProductionFrozen(state) ? ATTENTION_HIGH : ATTENTION_NORMAL),
  hasAffordableGlobalTickspeed(state) && ATTENTION_NORMAL,
  hasScaleUpAvailable(state) && ATTENTION_NORMAL,
  hasOverclockAvailable(state) && ATTENTION_NORMAL,
].filter(Boolean)

export const hasTiersGameAttention = state => factoryActions(state).length > 0
export const hasTiersAttention = hasTiersGameAttention
export const getTiersAttentionLevel = state => tally(factoryActions(state)).level

const foundryActions = state => {
  const intro = state.intro ?? {}
  const bits = intro.bits ?? 0
  const replay = getFoundryReplayActions(state)
  if (!intro.byteCreated) return !replay.compile && bits >= INTRO_BYTE_COMBINE_COST ? [ATTENTION_HIGH] : []
  const actions = []
  const capacityReady = !replay.capacity && isMemoryCapacityUpgradeArmable(state) && bits >= intro.capacity
  const bitrateReady = !replay.bitrate && isSpeedUpgradeArmable(state) && bits >= getSpeedUpgradeCostBits(intro)
  // A full buffer is not itself another action. Prioritize one feasible Data Stream
  // action only when the buffer actually stalls, not when it is still churning.
  const stalled = bits >= intro.capacity && !isFoundryBufferChurningAtCapacity(state)
  if (capacityReady) actions.push(stalled ? ATTENTION_HIGH : ATTENTION_NORMAL)
  if (bitrateReady) actions.push(stalled && !capacityReady ? ATTENTION_HIGH : ATTENTION_NORMAL)
  if (!replay.provision && !intro.diskBuildQueued && !isLowerDiskSizePending(state) && isProvisionDiskTurnAvailable(state)) {
    actions.push(ATTENTION_NORMAL)
  }
  if (isDiskSizeUnlockAvailable(state)) actions.push(ATTENTION_NORMAL)
  return actions
}

export const hasFoundryAttention = state => foundryActions(state).length > 0
export const getFoundryAttentionLevel = state => tally(foundryActions(state)).level

const powerActions = state => {
  if (!isComputeCoreConversionUnlocked(state) || !state.intro?.computeMergePageUnlocked) return []
  const intro = state.intro ?? {}
  const actions = []
  const autoChargeEnabled = enabled(state.computeAutoChargeEnabled)
  let upstreamUnits = 0
  COMPUTE_MERGE_BOUNDARIES.forEach(({ inputField: input, outputField: output, autoFlagField: auto, timerField }, index) => {
    const held = intro[input] ?? 0
    const out = intro[output] ?? 0
    const tier = index + 1
    const price = getBoosterPurchaseCost(tier)(state)
    const affordableLevels = Math.max(0, Math.floor(getDataLakeCapacity(state, tier) - price + 1))
    const lakeUnits = isDataLakeBoosterAuto(state, tier)
      ? (isDataLakePoolReady(state, tier) ? affordableLevels : Number(isBoosterPurchaseAvailable(state, tier)))
      : Number(affordableLevels > 0 && isDataLakePoolReady(state, tier) && isDataLakeAutoConvertActive(state, tier))
    const manualInFlight = isComputeCharging(state, index)
    const automaticInFlight = (intro[timerField] ?? 0) > 0
    const room = out < getComputeFieldEffectiveCap(state, output)
    // Manual Charge needs 8; Auto-charge needs 18. Count only the supply
    // that can arrive without another click, including the lake price wall
    // and the single unit a preceding in-flight Charge will deliver.
    const projected = held + upstreamUnits + lakeUnits - (manualInFlight ? COMPUTE_MERGE_RATIO : 0)
    const autoStarts = Boolean(intro[auto]) && autoChargeEnabled && room &&
      projected >= COMPUTE_ENTITY_AUTO_MERGE_CAP && getComputeMergeDurationSeconds(state, index) > 0
      ? 1 + Math.floor((projected - COMPUTE_ENTITY_AUTO_MERGE_CAP) / COMPUTE_MERGE_RATIO)
      : 0
    upstreamUnits = room ? autoStarts + Number(manualInFlight || automaticInFlight) : 0
    if (intro[auto]) {
      if (!autoStarts && isComputeChargeAvailable(state, index)) actions.push(ATTENTION_NORMAL)
      return
    }
    if (held >= COMPUTE_MERGE_RATIO && (getChargerUnlockProgress(state, auto) < COMPUTE_ENTITY_CAP ||
      out < getComputeFieldEffectiveCap(state, output))) actions.push(ATTENTION_NORMAL)
    if (out >= COMPUTE_ENTITY_CAP) actions.push(ATTENTION_NORMAL)
  })
  return actions
}

export const hasComputeAttention = state => powerActions(state).length > 0
export const getComputeAttentionLevel = state => tally(powerActions(state)).level

const affordableFlops = state => isComputeFlopsPageRevealed(state) ? COMPUTE_FLOPS_TIER_DEFINITIONS.filter(tier =>
  !isAutobuyerActive(state.computeFlopsAutobuyers, state.computeFlopsAutobuyersEnabled, tier.id) &&
  canBuyComputeFlopsTier(state, tier.id),
) : []

export const hasAffordableComputeFlopsTier = state => affordableFlops(state).length > 0
export const getComputeFlopsAttentionLevel = state => hasAffordableComputeFlopsTier(state) ? ATTENTION_NORMAL : false

const GLOBAL_AUTOMATION_KEYS = ['speedUp', 'scaleUp', 'restage', 'overclock', 'purge']
const affordableAutomationPerks = state => {
  if ((state.purge?.count ?? 0) < 1 || isProductionFrozen(state)) return 0
  const points = state.purge?.points ?? 0
  let count = GLOBAL_AUTOMATION_KEYS.filter(key => {
    if (!isAutomationIntervalChainUnlocked(state, key) || isSpeedUpgradeChallengeGated(state, 'global', key)) return false
    const level = state.automationIntervalLevels?.[key] ?? 0
    return level < getAutomationIntervalMaxLevel(key) && points >= getAutomationIntervalUpgradeCost(key, level)
  }).length
  for (const { id } of TIER_DEFINITIONS) {
    const buyerLevel = state.autobuyerIntervalLevels?.[id] ?? 0
    if (state.autobuyers?.[id] != null && !isSpeedUpgradeChallengeGated(state, 'tierAutobuyer', id) &&
        buyerLevel < getAutobuyerSpeedUpgradeMaxLevel(id) && points >= getAutobuyerIntervalUpgradeCost(buyerLevel, id)) count++
    const tickspeedLevel = state.tierTickspeedIntervalLevels?.[id] ?? 0
    if (state.tierTickspeedAutobuyer?.[id] && !isSpeedUpgradeChallengeGated(state, 'tierTickspeed', id) &&
        tickspeedLevel < getTierTickspeedIntervalMaxLevel() && points >= getTierTickspeedIntervalUpgradeCost(tickspeedLevel, id)) count++
  }
  return count
}

const affordablePrestigePerks = state => {
  if ((state.purge?.count ?? 0) < 1) return 0
  const points = state.purge?.points ?? 0
  const sleepCost = getSleepModeCapUpgradeCost(getSleepModeCapLevel(state))
  return [
    points >= getPrestigeDoublePpUpgradeCost(state.prestigeDoublePpLevel ?? 0),
    !state.prestigeSpeedBonusUnlocked && points >= PRESTIGE_SPEED_BONUS_UNLOCK_COST,
    !state.cacheWarmUnlocked && points >= CACHE_WARM_UNLOCK_COST,
    sleepCost !== null && points >= sleepCost,
    !state.playtimeBonusUnlocked && points >= PLAYTIME_BONUS_UNLOCK_COST,
  ].filter(Boolean).length
}

const affordableKernelPerks = state => {
  if (!(state.era?.count > 0 || state.eons?.balance > 0)) return 0
  return [
    !(state.eonsUpgrades?.autoHyperscalerUnlocked && enabled(state.eonsUpgrades.autoHyperscalerEnabled)) &&
      canBuyHyperscaler(state),
    canBuyAutoHyperscaler(state),
    ...Object.keys(EON_UPGRADE_BY_ID).map(id => canBuyEonUpgrade(state, id)),
  ].filter(Boolean).length
}

export const hasAffordableAutomationPerk = state => affordableAutomationPerks(state) > 0
export const hasAffordablePrestigePerk = state => affordablePrestigePerks(state) > 0
export const hasAffordableKernelPerk = state => affordableKernelPerks(state) > 0
export const hasAffordablePpUpgrade = state => hasAffordableAutomationPerk(state) || hasAffordablePrestigePerk(state)

/** Prefer the stronger of two attention levels. */
export const maxAttention = (a, b) => tally([a, b].filter(Boolean)).level

/** Page id → severity and bounded count; distinct pages are combined by AppNav. */
export const getNavAttentionDetails = (state, nowMs = Date.now()) => ({
  game: tally(factoryActions(state)),
  foundry: tally(foundryActions(state)),
  boosters: tally(powerActions(state)),
  compute: tally(normalActions(affordableFlops(state).length)),
  perks: tally(normalActions(affordableAutomationPerks(state) + affordablePrestigePerks(state) + affordableKernelPerks(state))),
  arena: tally(normalActions(getDailyAttentionCount(state, nowMs))),
  settings: tally(isEraEligible(state) ? [ATTENTION_NORMAL] : []),
})

/** Simple severity projection kept for existing callers and diagnostics. */
export const getNavAttention = (state, nowMs) => Object.fromEntries(
  Object.entries(getNavAttentionDetails(state, nowMs)).map(([id, entry]) => [id, entry.level]),
)
