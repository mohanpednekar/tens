// PP Compute (Flops) / Era / Kernel-shop cluster (issue #1493, engine.js split slice 3). Leaf module — imports nothing from engine.js.
import { AUTO_HYPERSCALER_EON_COST, COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC, COMPUTE_FLOPS_REVEAL_PP, COMPUTE_FLOPS_TIER_BY_ID, COMPUTE_FLOPS_TIER_DEFINITIONS, COMPUTE_FLOPS_TIER_INDEX_BY_ID, EON_AMPLIFIER_AWARD_BASE, EON_UPGRADE_BY_ID, ERA_ELIGIBILITY_PP, FLOPS_AUTOBUYER_ERA_START, FLOPS_AUTOBUYER_ERA_STEP, HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL, HYPERSCALER_EON_COST_BASE, HYPERSCALER_EON_COST_MULTIPLIER } from '../layers.js'
import { clampNonNegative, TICK_ACCUMULATION_EPSILON } from './core.js'
import { formatAmount } from './format.js'
import { getTierCost } from './tierCost.js'

// --- PP Compute (Flops) screen --- see COMPUTE_FLOPS_* in layers.js

export const isComputeFlopsPageRevealed = state =>
  Boolean(state.computeFlops?.pageUnlocked)
  || clampNonNegative(state.purge?.points ?? 0) >= COMPUTE_FLOPS_REVEAL_PP

export const latchComputeFlopsPageUnlocked = state => {
  if (state.computeFlops?.pageUnlocked) return state
  if (clampNonNegative(state.purge?.points ?? 0) < COMPUTE_FLOPS_REVEAL_PP) return state
  return {
    ...state,
    computeFlops: { ...state.computeFlops, pageUnlocked: true },
  }
}

export const getComputeFlopsAffordableAndCost = (state, flopId, maxQuantity) => {
  const flopTier = COMPUTE_FLOPS_TIER_BY_ID[flopId]
  if (!flopTier) return { affordable: 0, totalCost: 0 }
  const owned = clampNonNegative(state.computeFlops?.owned?.[flopId] ?? 0)
  let spendable = clampNonNegative(state.purge?.points ?? 0)

  // ⚡ Bolt Optimization: Infinity check short-circuit
  // Prevents NaN corruption from Infinity - Infinity and avoids evaluating loop unnecessarily
  if (spendable === Infinity) return { affordable: maxQuantity, totalCost: 0 }

  let quantity = 0
  let totalCost = 0
  let currentOwned = owned

  while (quantity < maxQuantity) {
    const cost = getComputeFlopsTierCost(flopTier, currentOwned)
    if (spendable < cost) break
    spendable -= cost
    totalCost += cost
    quantity++
    currentOwned++
  }

  return { affordable: quantity, totalCost }
}

export const buyComputeFlopsTierQuantity = (flopId, quantity, totalCost) => state => {
  if (quantity <= 0) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  const owned = clampNonNegative(latched.computeFlops?.owned?.[flopId] ?? 0)
  return {
    ...latched,
    purge: { ...latched.purge, points: (latched.purge?.points ?? 0) - totalCost },
    computeFlops: {
      ...latched.computeFlops,
      owned: {
        ...latched.computeFlops.owned,
        [flopId]: owned + quantity,
      },
    },
  }
}
export const getComputeFlopsTierCost = (flopTier, ownedCount = 0) => {
  const level = ownedCount + 1
  return getTierCost({ baseCost: flopTier.baseCostPP }, level)
}

export const canBuyComputeFlopsTier = (state, flopId) => {
  const flopTier = COMPUTE_FLOPS_TIER_BY_ID[flopId]
  if (!flopTier) return false
  const owned = clampNonNegative(state.computeFlops?.owned?.[flopId] ?? 0)
  const cost = getComputeFlopsTierCost(flopTier, owned)
  return clampNonNegative(state.purge?.points ?? 0) >= cost
}

export const getComputeFlopsAffordableQuantity = (flopTier, ownedCount, spendable, requestedQuantity) => {
  // ⚡ Bolt Optimization: Infinity check short-circuit
  // Prevents NaN corruption from Infinity - Infinity and avoids evaluating loop unnecessarily
  if (spendable === Infinity) return { affordable: requestedQuantity, totalCost: 0 }

  let affordable = 0
  let remainingSpendable = spendable
  let currentOwned = ownedCount
  
  while (affordable < requestedQuantity) {
    const cost = getComputeFlopsTierCost(flopTier, currentOwned)
    if (remainingSpendable >= cost) {
      remainingSpendable -= cost
      affordable++
      currentOwned++
    } else {
      break
    }
  }
  return { affordable, totalCost: spendable - remainingSpendable }
}

export const buyComputeFlopsTier = (flopId, quantity = 1) => state => {
  const flopTier = COMPUTE_FLOPS_TIER_BY_ID[flopId]
  if (!flopTier) return state
  
  const latched = latchComputeFlopsPageUnlocked(state)
  const owned = clampNonNegative(latched.computeFlops?.owned?.[flopId] ?? 0)
  const spendable = clampNonNegative(latched.purge?.points ?? 0)
  
  const { affordable, totalCost } = getComputeFlopsAffordableQuantity(flopTier, owned, spendable, quantity)
  if (affordable === 0) return state

  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - totalCost },
    computeFlops: {
      ...latched.computeFlops,
      owned: {
        ...latched.computeFlops.owned,
        [flopId]: clampNonNegative(owned + affordable),
      },
    },
  }
}

export const getComputeFlopsTierWeight = tierIndex => 10 ** clampNonNegative(tierIndex)

// Cumulative Flops display: E = k + 10M + 100G + 1000T + … + 10^9Q — each tier's
// cumulativeBoost on its matching Factory tier, weighted by 10^tierIndex (K=10^0 … Q=10^9).
export const getComputeFlopsTotal = state =>
  COMPUTE_FLOPS_TIER_DEFINITIONS.reduce((sum, flopTier, tierIndex) => {
    const boost = clampNonNegative(state.computeFlops?.cumulativeBoost?.[flopTier.boostsTierId] ?? 0)
    return sum + boost * getComputeFlopsTierWeight(tierIndex)
  }, 0)

// Permanent hyperscaler Flops boost RATE per second (0.01%/s each at base; +efficiency levels) — the
// hyperscalers persist across Purge and Reboot; tickComputeFlops accrues this rate into every Factory
// tier's per-cycle cumulativeBoost (so the boost builds up over a cycle and resets with it).
export const getHyperscalerFlopsBoostRate = state => {
  const count = clampNonNegative(state.hyperscalerCount ?? 0)
  if (count <= 0) return 0
  const efficiencyLevel = clampNonNegative(state.eonsUpgrades?.hyperscalerEfficiencyLevel ?? 0)
  const ratePerHyperscaler = COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC
    + efficiencyLevel * HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL
  return count * ratePerHyperscaler
}

export const getComputeFlopsTierProductionMultiplier = (state, tierId) =>
  1 + clampNonNegative(state.computeFlops?.cumulativeBoost?.[tierId] ?? 0)

export const formatComputeFlopsTotal = value => {
  const safe = clampNonNegative(value)
  if (safe === 0) return '0 Flops'
  return `${formatAmount(safe)} Flops`
}

export const tickComputeFlops = elapsedSeconds => state => {
  if (elapsedSeconds <= 0) return latchComputeFlopsPageUnlocked(state)
  const latched = latchComputeFlopsPageUnlocked(state)
  const owned = latched.computeFlops?.owned ?? {}
  let changed = false
  const cumulativeBoost = { ...latched.computeFlops.cumulativeBoost }
  const hyperscalerDelta = getHyperscalerFlopsBoostRate(latched) * elapsedSeconds
  COMPUTE_FLOPS_TIER_DEFINITIONS.forEach(flopTier => {
    const count = clampNonNegative(owned[flopTier.id] ?? 0)
    const delta = count * COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC * elapsedSeconds + hyperscalerDelta
    if (delta <= 0) return
    const tierId = flopTier.boostsTierId
    cumulativeBoost[tierId] = clampNonNegative((cumulativeBoost[tierId] ?? 0) + delta)
    changed = true
  })
  if (!changed) return latched
  return {
    ...latched,
    computeFlops: { ...latched.computeFlops, cumulativeBoost },
  }
}

// --- Era / Eons meta layer (#407) ---

export const isEraEligible = state =>
  clampNonNegative(state.purge?.points ?? 0) >= ERA_ELIGIBILITY_PP

export const getEonsAwarded = state => {
  const amplifierLevel = clampNonNegative(state.eonsUpgrades?.eonAmplifierLevel ?? 0)
  return EON_AMPLIFIER_AWARD_BASE ** amplifierLevel
}

export const getHyperscalerEonCost = ownedCount =>
  HYPERSCALER_EON_COST_BASE * (HYPERSCALER_EON_COST_MULTIPLIER ** clampNonNegative(ownedCount))

export const canBuyHyperscaler = state =>
  clampNonNegative(state.eons?.balance ?? 0) >= getHyperscalerEonCost(state.hyperscalerCount ?? 0)

export const buyHyperscaler = state => {
  if (!canBuyHyperscaler(state)) return state
  const cost = getHyperscalerEonCost(state.hyperscalerCount ?? 0)
  return {
    ...state,
    eons: { ...state.eons, balance: clampNonNegative(state.eons.balance) - cost },
    hyperscalerCount: clampNonNegative(state.hyperscalerCount ?? 0) + 1,
  }
}

// --- Kernel shop (#414) — Hyperscaler Efficiency / Kernel Amplifier levels + Auto Hyperscaler unlock ---

export const getEonUpgradeLevel = (state, upgradeId) => {
  const def = EON_UPGRADE_BY_ID[upgradeId]
  return def ? clampNonNegative(state.eonsUpgrades?.[def.levelField] ?? 0) : 0
}

export const getEonUpgradeCost = (upgradeId, level) => {
  const def = EON_UPGRADE_BY_ID[upgradeId]
  return def ? def.costBase * (def.costGrowth ** clampNonNegative(level)) : Infinity
}

export const isEonUpgradeMaxed = (state, upgradeId) => {
  const def = EON_UPGRADE_BY_ID[upgradeId]
  return !def || (def.maxLevel != null && getEonUpgradeLevel(state, upgradeId) >= def.maxLevel)
}

export const canBuyEonUpgrade = (state, upgradeId) =>
  !isEonUpgradeMaxed(state, upgradeId)
  && clampNonNegative(state.eons?.balance ?? 0) >= getEonUpgradeCost(upgradeId, getEonUpgradeLevel(state, upgradeId))

export const buyEonUpgrade = upgradeId => state => {
  if (!canBuyEonUpgrade(state, upgradeId)) return state
  const def = EON_UPGRADE_BY_ID[upgradeId]
  const level = getEonUpgradeLevel(state, upgradeId)
  return {
    ...state,
    eons: { ...state.eons, balance: clampNonNegative(state.eons.balance) - getEonUpgradeCost(upgradeId, level) },
    eonsUpgrades: { ...state.eonsUpgrades, [def.levelField]: level + 1 },
  }
}

export const canBuyAutoHyperscaler = state =>
  !state.eonsUpgrades?.autoHyperscalerUnlocked
  && clampNonNegative(state.eons?.balance ?? 0) >= AUTO_HYPERSCALER_EON_COST

export const buyAutoHyperscaler = state => {
  if (!canBuyAutoHyperscaler(state)) return state
  return {
    ...state,
    eons: { ...state.eons, balance: clampNonNegative(state.eons.balance) - AUTO_HYPERSCALER_EON_COST },
    eonsUpgrades: { ...state.eonsUpgrades, autoHyperscalerUnlocked: true },
  }
}

export const setAutoHyperscalerEnabled = enabled => state => {
  const next = Boolean(enabled)
  if ((state.eonsUpgrades?.autoHyperscalerEnabled ?? true) === next) return state
  return { ...state, eonsUpgrades: { ...state.eonsUpgrades, autoHyperscalerEnabled: next } }
}

// Buys every affordable hyperscaler (one state update, so offline catch-up never loops per tick).
export const tickAutoHyperscaler = state => {
  if (!state.eonsUpgrades?.autoHyperscalerUnlocked || !(state.eonsUpgrades.autoHyperscalerEnabled ?? true)) return state
  let next = state
  while (canBuyHyperscaler(next)) next = buyHyperscaler(next)
  return next
}

export const getFlopsAutobuyerUnlockEra = flopId => {
  const tierIndex = Math.max(0, (COMPUTE_FLOPS_TIER_INDEX_BY_ID[flopId] ?? -1))
  return FLOPS_AUTOBUYER_ERA_START + tierIndex * FLOPS_AUTOBUYER_ERA_STEP
}

export const applyFlopsAutobuyerMilestones = state => {
  const eraCount = clampNonNegative(state.era?.count ?? 0)
  let changed = false
  const nextAutobuyers = { ...state.computeFlopsAutobuyers }
  COMPUTE_FLOPS_TIER_DEFINITIONS.forEach(flopTier => {
    if ((nextAutobuyers[flopTier.id] ?? null) === null && eraCount >= getFlopsAutobuyerUnlockEra(flopTier.id)) {
      nextAutobuyers[flopTier.id] = 1
      changed = true
    }
  })
  if (!changed) return state
  return { ...state, computeFlopsAutobuyers: nextAutobuyers }
}

export const setComputeFlopsAutobuyerEnabled = (flopId, enabled) => state => {
  if (!COMPUTE_FLOPS_TIER_DEFINITIONS.some(t => t.id === flopId)) return state
  if ((state.computeFlopsAutobuyers?.[flopId] ?? null) === null) return state
  return {
    ...state,
    computeFlopsAutobuyersEnabled: {
      ...state.computeFlopsAutobuyersEnabled,
      [flopId]: enabled,
    },
  }
}

export const tickComputeFlopsAutobuyers = elapsedSeconds => state => {
  if (elapsedSeconds <= 0) return state
  let result = state
  COMPUTE_FLOPS_TIER_DEFINITIONS.forEach(flopTier => {
    if ((result.computeFlopsAutobuyers?.[flopTier.id] ?? null) === null) return
    if (!(result.computeFlopsAutobuyersEnabled?.[flopTier.id] ?? true)) return
    let budget = (result.computeFlopsAutobuyerAttemptBudgets?.[flopTier.id] ?? 0) + elapsedSeconds
    // We tolerate TICK_ACCUMULATION_EPSILON for reaching 1, so the max affordable budget
    // is Math.floor(budget + TICK_ACCUMULATION_EPSILON)
    const maxAttempts = Math.floor(budget + TICK_ACCUMULATION_EPSILON)

    if (maxAttempts >= 1) {
      const { affordable, totalCost } = getComputeFlopsAffordableAndCost(result, flopTier.id, maxAttempts)
      if (affordable > 0) {
        result = buyComputeFlopsTierQuantity(flopTier.id, affordable, totalCost)(result)
        budget -= affordable
      }
    }
    result = {
      ...result,
      computeFlopsAutobuyerAttemptBudgets: {
        ...result.computeFlopsAutobuyerAttemptBudgets,
        [flopTier.id]: budget,
      },
    }
  })
  return result
}
