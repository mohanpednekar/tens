// Tier-cost primitives (issue #1493, engine.js split slice 3). Leaf module — imports nothing from engine.js.
import { DEFAULT_PURCHASE_BLOCK_SIZE, PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS, PURCHASE_BLOCK_SIZE_GROWTH_STEP, TIER_COST_SPACING_GROWTH_LEVELS, TIER_INDEX_BY_ID } from '../layers.js'
import { clampNonNegative, getLastTierId } from './core.js'

// The shared exponent series driving a cost epoch's multiplier for non-Factory-tier cost objects (the Flops
// tiers; Factory tiers use getTierCostExponent, see getTierCost): 1, 2, 3, 5, 8, 12, 17, 23, 30,
// … for epochs 0, 1, 2, 3, 4, 5, 6, 7, 8, … — each epoch's exponent grows over the previous one by
// a linear increment (1, 1, 2, 3, 4, 5, 6, …: 1 at epoch 0, the epoch number itself from epoch 1
// on), computed iteratively. This matches the Fibonacci-driven sequence it replaces (see
// docs/DESIGN_HISTORY.md) through epoch 4, then grows quadratically in the epoch rather than
// exponentially — a deliberately gentler long-term cost curve. A negative epoch is clamped to 0
// rather than throwing, and getTierCost below separately clamps level 0/negative levels to level 1
// (epoch 0) before this is ever called, so this function itself never needs to handle a negative
// epoch from that caller.
// ⚡ Bolt Optimization: Replaced O(N) loop with O(1) mathematical calculation.
// Reduces the time complexity from O(N) to O(1) which speeds up calculation especially for large epoch values.
export const getCostEpochExponent = epoch => {
  const e = clampNonNegative(epoch)
  if (e === 0) return 1 // exponent at epoch 0
  return 2 + ((e - 1) * e) / 2
}

// The purchase block size every tier's current level currently requires to complete — a single
// global value shared by every tier (not per-tier), read fresh from state rather than a hardcoded
// constant, so it can grow over the course of a run instead of staying fixed forever. Starts at
// DEFAULT_PURCHASE_BLOCK_SIZE and grows by PURCHASE_BLOCK_SIZE_GROWTH_STEP every
// PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS the LAST tier completes — the same "flagship" tier
// getScaleUpRequirement/isLastTierTickspeedXpUnlocked/purgeCardEverRevealed already key off.
// Tying growth to the last tier specifically (rather than any other tier, or a global total) means
// a later increase never retroactively changes an already-unlocked tier's own unlock threshold:
// every earlier tier must already be unlocked (and hence latched via everUnlockedTierIds) by the
// time the last tier is reachable at all, so growth only ever affects whatever level a tier
// currently happens to be working toward, not tiers already past that point.
export const getPurchaseBlockSize = state => {
  const lastTierLevel = state.purchaseLevels?.[getLastTierId()] ?? 1
  const levelsCompleted = Math.max(0, lastTierLevel - 1)
  return DEFAULT_PURCHASE_BLOCK_SIZE + PURCHASE_BLOCK_SIZE_GROWTH_STEP * Math.floor(levelsCompleted / PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS)
}

// Cost-epoch exponent for a FACTORY tier (TIER_DEFINITIONS): the first two increments are +1, +1 for
// every tier (epochs 0, 1, 2 → exponent 1, 2, 3); from the third increment on the spacing starts at
// tierNumber (tier01 1 … tier10 10) and grows by 1 after every TIER_COST_SPACING_GROWTH_LEVELS increments.
// Anything that is not a Factory tier (e.g. the Flops tiers' `{ baseCost }` objects, which carry no
// tier id) keeps the shared linear-increment series of getCostEpochExponent.
export const getTierCostExponent = (tier, epoch) => {
  const tierIndex = TIER_INDEX_BY_ID[tier?.id]
  if (tierIndex === undefined) return getCostEpochExponent(epoch)
  const e = clampNonNegative(epoch)
  if (e <= 2) return e + 1
  // Spacing (powers of ten between consecutive levels) starts at tierNumber and grows by 1 after every
  // TIER_COST_SPACING_GROWTH_LEVELS increments at the same spacing.
  const increments = e - 2
  const groups = Math.floor(increments / TIER_COST_SPACING_GROWTH_LEVELS)
  const rest = increments - groups * TIER_COST_SPACING_GROWTH_LEVELS
  const extra = TIER_COST_SPACING_GROWTH_LEVELS * (groups * (groups - 1)) / 2 + groups * rest
  return 3 + (tierIndex + 1) * increments + extra
}

// The PER-UNIT price of a single purchase — fixed for a given tier+level, independent of the
// current block size: baseCost * 10^(getTierCostExponent(tier, epoch) - 1); each level multiplies
// baseCost by 10 raised to (that level's cost-epoch exponent − 1). epoch = level - 1 — e.g. tier01's
// 4th level (epoch 3, exponent 4) costs 1e3 × 10^3 per unit; an id-less { baseCost: 10 } object (Flops)
// uses the shared series, whose epoch-3 exponent is 5, so it costs 10^5. Every tier scales gently
// relative to its own baseCost (the exponent is added to baseCost's own power of ten, not
// compounded into it), so high tiers don't become permanently out of reach within a handful of
// levels. Deep epochs still eventually overflow to Infinity, which is safe: an infinite cost is
// simply never affordable. Takes the tier's current LEVEL directly (see state.purchaseLevels)
// rather than a lifetime purchased count — level is tracked directly in state, purchase by
// purchase, not derived via division (see getPurchaseBlockSize above for why: the block size a
// level requires can change mid-run, so there's no fixed divisor to derive a level from after the
// fact).
//
// `baseCost` itself is this per-unit price at level 1 (epoch 0) — a fixed constant (see
// TIER_DEFINITIONS in layers.js), not a level-total. A level's TOTAL cost (every purchase within
// it, summed) is this per-unit price times the current `blockSize` (see getTierQuantityCost below)
// — the total that scales with block size, not the per-unit price, so a full level costs more
// once `blockSize` has grown (see getPurchaseBlockSize), even though each individual unit's price
// hasn't changed. No division is involved anywhere in this, so the result is always an exact
// integer — no rounding needed.
export const getTierCost = (tier, level) => {
  const epoch = Math.max(0, level - 1)
  return tier.baseCost * (10 ** (getTierCostExponent(tier, epoch) - 1))
}

// How many units a bulk purchase actually buys: capped by the requested quantity and by the units
// remaining to complete the current level (blockSize - levelProgress, both read directly from
// state rather than derived), so every unit bought is at the same price.
export const getTierBulkQuantity = (blockSize, levelProgress, requestedQuantity) => {
  const remaining = Math.max(0, clampNonNegative(blockSize) - clampNonNegative(levelProgress))
  return Math.max(0, Math.min(clampNonNegative(requestedQuantity), remaining))
}
