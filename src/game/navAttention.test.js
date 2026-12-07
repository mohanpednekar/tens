import { describe, expect, it } from 'vitest'
import {
  createInitialGameState,
  getAutomationIntervalUpgradeCost,
  getDataLakeCapacity,
  getIntroKilobyteConversionCost,
  getPrestigeDoublePpUpgradeCost,
} from 'game/engine'
import {
  COMPUTE_FLOPS_FIRST_TIER_COST_PP,
  COMPUTE_FLOPS_REVEAL_PP,
  COMPUTE_MERGE_RATIO,
  DISK_LADDER_BASE_SIZE_BITS,
  DEFAULT_PURCHASE_BLOCK_SIZE,
  INTRO_BYTE_COMBINE_COST,
  INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
  INTRO_CONVERSION_UNLOCK_CAPACITY,
  INTRO_DISK_UNLOCK_CAPACITY,
  INTRO_STARTING_CAPACITY,
  BITS_PER_BYTE,
  MONEY_ID,
  ERA_ELIGIBILITY_PP,
  PURGE_THRESHOLD,
  TIER_DEFINITIONS,
} from 'game/layers'
import {
  ATTENTION_HIGH,
  ATTENTION_NORMAL,
  getNavAttention,
  getNavAttentionDetails,
  hasAffordableComputeFlopsTier,
  hasAffordableFullLevel,
  hasAffordableGlobalTickspeed,
  hasAffordableAutomationPerk,
  hasAffordableKernelPerk,
  hasAffordablePrestigePerk,
  hasAffordablePpUpgrade,
  hasComputeAttention,
  hasFoundryAttention,
  hasOverclockAvailable,
  hasScaleUpAvailable,
  hasTiersAttention,
  hasTiersGameAttention,
  maxAttention,
} from 'game/navAttention'

const withIntro = (introOverrides = {}) => {
  const state = createInitialGameState()
  return {
    ...state,
    intro: { ...state.intro, ...introOverrides },
  }
}

const lastTierId = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id

/** Upgrade Data Stream available — a normal-level Foundry cue. */
const investReadyIntro = {
  bits: INTRO_STARTING_CAPACITY,
  capacity: INTRO_STARTING_CAPACITY,
  byteCreated: true,
  productionMilestoneTierClaims: 0,
}

/** Compute Boost available with nothing higher-ranked pending. */
const computeBoostReadyIntro = {
  capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
  bits: 0,
  byteCreated: true,
  productionMilestoneTierClaims: 2,
  computeCores: 1,
}

describe('navAttention arena key', () => {
  it('follows the Daily attention level', () => {
    const NOW = Date.UTC(2026, 0, 5, 12)
    const initial = createInitialGameState()
    const state = { ...initial, purge: { ...initial.purge, count: 1 }, daily: { runs: {}, results: {} } }
    expect(getNavAttention(state, NOW).arena).toBe('normal')
    expect(getNavAttention({ ...state, purge: { count: 0 } }, NOW).arena).toBe(false)
  })
})

describe('navAttention', () => {
  it('does not count a purchase that Auto Hyperscaler will make; pausing it restores the cue', () => {
    const initial = createInitialGameState()
    const state = { ...initial, eons: { ...initial.eons, balance: 1 }, eonsUpgrades: {
      ...initial.eonsUpgrades, autoHyperscalerUnlocked: true, hyperscalerEfficiencyLevel: 10,
    } }
    expect(hasAffordableKernelPerk(state)).toBe(false)
    expect(getNavAttentionDetails(state).perks.weight).toBe(0)
    expect(hasAffordableKernelPerk({ ...state, eonsUpgrades: { ...state.eonsUpgrades, autoHyperscalerEnabled: false } })).toBe(true)
  })

  it('lights Foundry when a full unlocked disk array can be unlocked further by a Foundry reset', () => {
    const state = withIntro({
      byteCreated: true,
      unlockedDiskSteps: 1,
      disksBuiltTotal: { 8000: 9 }, // 1 KB array full (DISK_ARRAY_LADDER_CAP)
    })
    expect(hasFoundryAttention(state)).toBe(true)
  })

  it('lights Foundry when Memory is full', () => {
    const state = withIntro({
      bits: INTRO_STARTING_CAPACITY,
      capacity: INTRO_STARTING_CAPACITY,
      byteCreated: true,
    })
    expect(hasFoundryAttention(state)).toBe(true)
    expect(getNavAttention(state).foundry).toBe('high')
  })

  it('does not light Foundry for a full Buffer while an Upgrade Data Stream is running', () => {
    const state = withIntro({
      bits: INTRO_STARTING_CAPACITY,
      capacity: INTRO_STARTING_CAPACITY,
      byteCreated: true,
      capacityUpgradeQueued: true,
    })
    expect(hasFoundryAttention(state)).toBe(false)
  })

  it('lights Foundry when combine into a Byte is ready', () => {
    const state = withIntro({
      bits: INTRO_BYTE_COMBINE_COST,
      capacity: INTRO_STARTING_CAPACITY,
      byteCreated: false,
    })
    expect(hasFoundryAttention(state)).toBe(true)
  })

  it('does not count an affordable automatic transfer as a separate action', () => {
    const base = withIntro({
      capacity: INTRO_CONVERSION_UNLOCK_CAPACITY,
      byteCreated: true,
      mainGameUnlocked: false,
    })
    const state = withIntro({
      bits: getIntroKilobyteConversionCost(base),
      capacity: INTRO_CONVERSION_UNLOCK_CAPACITY,
      byteCreated: true,
      mainGameUnlocked: false,
    })
    expect(getNavAttentionDetails(state).foundry).toEqual({ level: ATTENTION_HIGH, weight: 1 })
  })

  it('stays quiet on Foundry with empty Memory and nothing else pending', () => {
    const state = withIntro({
      bits: 0,
      capacity: INTRO_STARTING_CAPACITY,
      byteCreated: true,
    })
    expect(hasFoundryAttention(state)).toBe(false)
  })

  it('lights Foundry for a startable Provision Disk, but not once it is armed (nothing left to click)', () => {
    const FIRST = 8000
    const state = withIntro({
      bits: 0,
      capacity: 8192,
      byteCreated: true,
      poolBuffers: { 1: 0 },
      diskCache: { [FIRST]: FIRST },
    })
    expect(hasFoundryAttention(state)).toBe(true)
    expect(hasFoundryAttention({ ...state, intro: { ...state.intro, diskBuildQueued: true } })).toBe(false)
  })

  it('lights Factory when a full purchase level is affordable', () => {
    const tier01 = TIER_DEFINITIONS[0]
    const unitCost = 1000 // tier01 baseCost
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      resources: { ...createInitialGameState().resources, [MONEY_ID]: unitCost * DEFAULT_PURCHASE_BLOCK_SIZE },
      purchaseLevels: { [tier01.id]: 1 },
      purchaseLevelProgress: { [tier01.id]: 0 },
      unlocked: { [tier01.id]: true },
    }
    // Fresh save already unlocks tier01; ensure spendable covers a full block.
    expect(hasAffordableFullLevel(state)).toBe(true)
    expect(hasTiersGameAttention(state)).toBe(true)
    expect(hasTiersAttention(state)).toBe(true)
    expect(getNavAttention(state).game).toBe('normal')
  })

  it('lights Factory when prestige is required (production frozen)', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true },
      resources: { ...createInitialGameState().resources, [MONEY_ID]: PURGE_THRESHOLD },
    }
    expect(hasTiersGameAttention(state)).toBe(true)
    expect(getNavAttention(state).game).toBe('high')
  })

  it('does not light Factory on a fresh unlocked save with almost no money', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
    }
    expect(hasAffordableFullLevel(state)).toBe(false)
    expect(hasTiersGameAttention(state)).toBe(false)
  })

  it('does not light Foundry for a full, pull-eligible disk — the pull is automatic, nothing to click', () => {
    // 8000-bit disk is tier01's own fixed level-1 disk size, and tier01 defaults to level 1: this
    // disk is pull-eligible (see isDiskPullEligible in engine.js), but tickDiskPull resolves it on
    // the very next tick with no player action, so there's no attention dot to light for it.
    const diskSize = 8000
    const state = withIntro({
      capacity: INTRO_DISK_UNLOCK_CAPACITY,
      byteCreated: true,
      mainGameUnlocked: true,
      disks: { [diskSize]: 1 },
      disksBuiltTotal: { [diskSize]: 1 },
    })
    expect(hasFoundryAttention(state)).toBe(false)
    expect(getNavAttention(state).foundry).toBe(false)
    expect(getNavAttention(state).storage).toBeUndefined()
  })

  it('stays quiet when only an automatic transfer is affordable', () => {
    const capacity = INTRO_CONVERSION_UNLOCK_CAPACITY * 10
    const base = withIntro({
      capacity,
      byteCreated: true,
      mainGameUnlocked: false,
    })
    const cost = getIntroKilobyteConversionCost(base)
    expect(cost).toBeLessThan(capacity)
    const state = withIntro({
      bits: cost,
      capacity,
      speedCapacity: capacity,
      diskBuildQueued: true,
      byteCreated: true,
      mainGameUnlocked: false,
    })
    expect(getNavAttentionDetails(state).foundry).toEqual({ level: false, weight: 0 })
  })

  it('lights Foundry at high when Upgrade Data Stream is available on a full Memory balance', () => {
    const state = withIntro(investReadyIntro)
    expect(hasFoundryAttention(state)).toBe(true)
    expect(getNavAttention(state).foundry).toBe(ATTENTION_HIGH)
  })

  it('maxAttention prefers high over normal', () => {
    expect(maxAttention(ATTENTION_HIGH, ATTENTION_NORMAL)).toBe(ATTENTION_HIGH)
    expect(maxAttention(ATTENTION_NORMAL, false)).toBe(ATTENTION_NORMAL)
    expect(maxAttention(false, false)).toBe(false)
  })

  it('does NOT light Compute for Boost availability alone', () => {
    const state = withIntro(computeBoostReadyIntro)
    expect(hasComputeAttention(state)).toBe(false)
    expect(getNavAttention(state).boosters).toBe(false)
  })

  it('lights manual Charge when there is no automatic supply or Auto-charge is paused', () => {
    const base = {
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
      computeMergePageUnlocked: true,
      bits: 0,
      byteCreated: true,
      productionMilestoneTierClaims: 2,
      computeCores: COMPUTE_MERGE_RATIO,
      computeNodes: 0,
      autoMergeCoresIntoNode: true,
    }
    const state = { ...withIntro(base), computeAutoChargeEnabled: false }
    expect(hasComputeAttention(withIntro(base))).toBe(true)
    const supplied = withIntro({ ...base, disksBuiltTotal: { [DISK_LADDER_BASE_SIZE_BITS]: 1 },
      dataLakes: { 1: { boosterAuto: true, capacityLevel: 1 } } })
    expect(hasComputeAttention(supplied)).toBe(false)
    const almostAtWall = getDataLakeCapacity(supplied, 1) - 1
    expect(hasComputeAttention({ ...supplied, intro: { ...supplied.intro,
      dataLakes: { 1: { boosterAuto: true, capacityLevel: 1, purchased: almostAtWall } },
    } })).toBe(true) // one automatic purchase cannot take 8 to 18
    expect(hasComputeAttention(state)).toBe(true)
    expect(getNavAttention(state).boosters).toBe(ATTENTION_NORMAL)
    expect(hasComputeAttention({ ...state, intro: { ...state.intro, computeCores: COMPUTE_MERGE_RATIO - 1 } })).toBe(false)
    expect(hasComputeAttention({ ...state, intro: { ...state.intro, computeChargeSeconds: { 0: 2 } } })).toBe(false)
  })

  it('does not mistake a preceding one-off merger for enough downstream supply to auto-charge', () => {
    const state = withIntro({
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY * 100,
      computeMergePageUnlocked: true,
      byteCreated: true,
      computeCores: 10,
      computeNodes: COMPUTE_MERGE_RATIO,
      autoMergeCoresIntoNode: true,
      autoMergeNodesIntoCluster: true,
      computeCoresMergeRemainingSeconds: 1,
    })
    expect(getNavAttentionDetails(state).boosters).toEqual({ level: ATTENTION_NORMAL, weight: 1 })
  })

  it('does not light Compute before Compute unlocks', () => {
    const state = withIntro({
      capacity: INTRO_STARTING_CAPACITY,
      byteCreated: true,
      computeCores: 1,
    })
    expect(hasComputeAttention(state)).toBe(false)
    expect(getNavAttention(state).boosters).toBe(false)
  })

  it('lights Compute at normal when an instant Core→Node merge is available', () => {
    const state = withIntro({
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
      computeMergePageUnlocked: true,
      bits: 0,
      byteCreated: true,
      productionMilestoneTierClaims: 2,
      computeCores: COMPUTE_MERGE_RATIO,
      computeNodes: 0,
      autoMergeCoresIntoNode: false,
    })
    expect(hasComputeAttention(state)).toBe(true)
    expect(getNavAttention(state).boosters).toBe(ATTENTION_NORMAL)
  })

  it('lights Compute at normal for an instant merge into an output reserve open past 10 (#740)', () => {
    // Nodes at 10 with Node→Cluster auto-merge unlocked (cap 18), so 8 Cores can still merge.
    // Boosts are blocked (max-stacked Core boost) and the Node reserve merge is in flight, so only
    // the instant merge (normal) and Core→Node auto-merge unlock (normal) remain.
    const state = withIntro({
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
      computeMergePageUnlocked: true,
      bits: 0,
      byteCreated: true,
      productionMilestoneTierClaims: 2,
      computeCores: COMPUTE_MERGE_RATIO,
      computeNodes: 10,
      autoMergeCoresIntoNode: false,
      autoMergeNodesIntoCluster: true,
      computeNodesMergeRemainingSeconds: 100,
      computeBoostType: 'burst',
      computeBoostTierIndex: 1,
      computeBoostStacks: 10,
      computeBoostRemainingSeconds: 60,
    })
    expect(getNavAttention(state).boosters).toBe(ATTENTION_NORMAL)
  })

  it('lights Compute at normal when Core→Node auto-merge unlock is available', () => {
    // 10 Nodes unlocks Core→Node auto-merge, but also funds a Node-tier Boost (high). An already-
    // active max-stacked boost blocks starting a new one; zero Cores blocks Stack / Core merges.
    const state = withIntro({
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
      computeMergePageUnlocked: true,
      bits: 0,
      byteCreated: true,
      productionMilestoneTierClaims: 2,
      computeCores: 0,
      computeNodes: 10,
      autoMergeCoresIntoNode: false,
      autoMergeNodesIntoCluster: true,
      computeBoostType: 'burst',
      computeBoostTierIndex: 1,
      computeBoostStacks: 10,
      computeBoostRemainingSeconds: 60,
    })
    expect(hasComputeAttention(state)).toBe(true)
    expect(getNavAttention(state).boosters).toBe(ATTENTION_NORMAL)
  })

  it('lights Factory when Scale Up is available once every tier is unlocked', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      // The first Scale Up needs 3 completed levels (raw purchaseLevels 4).
      purchaseLevels: { [lastTierId]: 4 },
      scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1,
      scaleUpCount: 0,
    }
    expect(hasScaleUpAvailable(state)).toBe(true)
    expect(hasTiersGameAttention(state)).toBe(true)
    expect(getNavAttention(state).game).toBe(ATTENTION_NORMAL)
  })

  it('suppresses the Scale Up cue while its automation is enabled at any speed', () => {
    const base = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      purchaseLevels: { [lastTierId]: 4 },
      scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1,
      scaleUpCount: 0,
      autoScaleUp: true,
    }
    const withLevel = level => ({ ...base, automationIntervalLevels: { ...base.automationIntervalLevels, scaleUp: level } })
    expect(hasScaleUpAvailable(withLevel(60))).toBe(false) // 64 × 0.9^60 < 1 s, enabled
    expect(hasScaleUpAvailable({ ...withLevel(60), autoScaleUpEnabled: false })).toBe(true) // fast but toggled off
    expect(hasScaleUpAvailable(withLevel(0))).toBe(false) // enabled but 64 s
  })

  it('suppresses the Accelerate and Overclock cues while enabled at any speed', () => {
    const initial = createInitialGameState()
    const tier01 = TIER_DEFINITIONS[0]
    const clockBase = {
      ...initial,
      intro: { ...initial.intro, mainGameUnlocked: true, byteCreated: true },
      purchaseLevels: { [tier01.id]: 2 },
      resources: { ...initial.resources, [MONEY_ID]: 10 * BITS_PER_BYTE },
      globalTickspeedMultiplier: null,
      autoGlobalTickspeed: true,
    }
    const withLevel = level => ({ ...clockBase, automationIntervalLevels: { ...clockBase.automationIntervalLevels, speedUp: level } })
    expect(hasAffordableGlobalTickspeed(withLevel(0))).toBe(false) // enabled even at 1 s
    expect(hasAffordableGlobalTickspeed(withLevel(1))).toBe(false) // 0.9 s, enabled
    expect(hasAffordableGlobalTickspeed({ ...withLevel(1), autoGlobalTickspeedEnabled: false })).toBe(true)
    const oc = { ...initial, intro: { ...initial.intro, mainGameUnlocked: true }, purchaseLevels: { [lastTierId]: 6 }, everUnlockedTierIds: { [lastTierId]: true }, autoOverclock: true, automationIntervalLevels: { ...initial.automationIntervalLevels, overclock: 60 } }
    expect(hasOverclockAvailable(oc)).toBe(false)
    expect(hasOverclockAvailable({ ...oc, autoOverclockEnabled: false })).toBe(true)
  })

  it('suppresses the affordable-level cue for a tier at any enabled autobuyer speed', () => {
    const tierId = TIER_DEFINITIONS[0].id
    const base = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      resources: { [MONEY_ID]: 1e30 },
      autobuyers: { ...createInitialGameState().autobuyers, [tierId]: 1 },
    }
    const fast = { ...base, autobuyerIntervalLevels: { ...base.autobuyerIntervalLevels, [tierId]: 80 } }
    expect(hasAffordableFullLevel(base)).toBe(false)
    expect(hasAffordableFullLevel(fast)).toBe(false)
    expect(hasAffordableFullLevel({ ...fast, autobuyersEnabled: { ...fast.autobuyersEnabled, [tierId]: false } })).toBe(true)
  })

  it('lights Factory when Overclock is available on the last tier', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      purchaseLevels: { [lastTierId]: 6 }, // 5 completed levels
      everUnlockedTierIds: { [lastTierId]: true },
      scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1,
      // Once every tier is unlocked, Scale Up's own requirement on the last tier is a flat 3 (see
      // getScaleUpRequirement).
    }
    expect(hasOverclockAvailable(state)).toBe(true)
    // Scale Up is also available because level 5 > 3
    expect(hasScaleUpAvailable(state)).toBe(true)
    expect(hasTiersGameAttention(state)).toBe(true)
    expect(getNavAttention(state).game).toBe(ATTENTION_NORMAL)
  })

  it('lights Perks (not Factory) when an affordable PP automation speed upgrade is available', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      purge: { count: 1, points: getAutomationIntervalUpgradeCost('speedUp', 0) },
      autoGlobalTickspeed: true,
      challenges: { ...createInitialGameState().challenges, completed: { F21: true, F22: true, F23: true, F24: true, F25: true } },
      // Keep money low so Factory high-cues (full purchase level) stay off.
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 0 },
    }
    expect(hasAffordablePpUpgrade(state)).toBe(true)
    expect(hasTiersAttention(state)).toBe(false)
    expect(getNavAttention(state).game).toBe(false)
    expect(getNavAttention(state).perks).toBe(ATTENTION_NORMAL)
  })

  it('splits PP affordability between automation perks and prestige perks', () => {
    const base = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 0 },
      prestigeSpeedBonusUnlocked: true,
      buyMaxUnlocked: true,
      sleepModeCapLevel: 5,
      cacheWarmUnlocked: true,
      challenges: { ...createInitialGameState().challenges, completed: { F21: true, F22: true, F23: true, F24: true, F25: true } },
    }
    const automationOnly = { ...base, purge: { count: 1, points: getAutomationIntervalUpgradeCost('speedUp', 0) }, autoGlobalTickspeed: true }
    expect(hasAffordableAutomationPerk(automationOnly)).toBe(true)
    expect(hasAffordablePrestigePerk(automationOnly)).toBe(false)

    const doublePpCost = getPrestigeDoublePpUpgradeCost(0)
    const prestigeOnly = {
      ...base,
      purge: { count: 1, points: doublePpCost },
      // Every automation already owned and maxed, so only the leveled Double PP is affordable.
      autoScaleUp: true,
      autoOverclock: true,
      autoGlobalTickspeed: true,
      autoXpTickspeed: true,
      autoPurge: 1,
      automationIntervalLevels: { speedUp: 1e9, restage: 1e9, scaleUp: 1e9, overclock: 1e9, purge: 1e9 },
    }
    expect(hasAffordableAutomationPerk(prestigeOnly)).toBe(false)
    expect(hasAffordablePrestigePerk(prestigeOnly)).toBe(true)
    expect(hasAffordablePpUpgrade(prestigeOnly)).toBe(true)

    // An affordable Auto Purge speed level lights the Automation tab (its whole lifecycle lives there).
    const purgeSpeedOnly = {
      ...prestigeOnly,
      prestigeDoublePpLevel: 5,
      automationIntervalLevels: { purge: 0 },
      purge: { count: 1, points: getAutomationIntervalUpgradeCost('purge', 0) },
    }
    expect(hasAffordableAutomationPerk(purgeSpeedOnly)).toBe(true)

    // An uncompleted live challenge gates the speed upgrade, so it never lights the dot.
    const gated = { ...automationOnly, challenges: createInitialGameState().challenges }
    expect(hasAffordableAutomationPerk(gated)).toBe(false)

    // A locked automation's speed chain never counts, however many PP are held.
    const lockedChain = { ...prestigeOnly, prestigeDoublePpLevel: 5, autoPurge: null, purge: { count: 1, points: 1e6 } }
    expect(hasAffordableAutomationPerk(lockedChain)).toBe(false)
  })

  it('lights the Prestige tab for the 1 PP speed bonus until it is bought', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 0 },
      purge: { count: 1, points: 1 },
    }
    expect(hasAffordablePrestigePerk(state)).toBe(true)
    expect(hasAffordablePrestigePerk({ ...state, prestigeSpeedBonusUnlocked: true })).toBe(false)
  })

  it('does not light PP upgrades before the first Prestige', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      purge: { count: 0, points: getAutomationIntervalUpgradeCost('speedUp', 0) },
      autoGlobalTickspeed: true,
    }
    expect(hasAffordablePpUpgrade(state)).toBe(false)
  })

  it('lights Factory when Accelerate is affordable from the Bits balance', () => {
    const tier01 = TIER_DEFINITIONS[0]
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      // Accelerate unlocks once level 1 of the first tier completes (purchaseLevels advances to 2).
      purchaseLevels: { [tier01.id]: 2 },
      resources: {
        ...createInitialGameState().resources,
        [MONEY_ID]: 10 * BITS_PER_BYTE,
      },
      globalTickspeedMultiplier: null,
    }
    expect(hasAffordableGlobalTickspeed(state)).toBe(true)
    expect(hasTiersGameAttention(state)).toBe(true)
    expect(getNavAttention(state).game).toBe(ATTENTION_NORMAL)
  })

  it('does not light Accelerate when the Bits balance is short of the cost', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      purchaseLevels: { [TIER_DEFINITIONS[0].id]: 2 },
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 10 * BITS_PER_BYTE - 1 },
      globalTickspeedMultiplier: null,
    }
    expect(hasAffordableGlobalTickspeed(state)).toBe(false)
  })

  it('does not light Compute (Flops) before the page reveals', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      purge: { count: 1, points: COMPUTE_FLOPS_REVEAL_PP - 1 },
    }
    expect(hasAffordableComputeFlopsTier(state)).toBe(false)
    expect(getNavAttention(state).compute).toBe(false)
  })

  it('does not light Compute (Flops) when PP is below the first tier cost', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      purge: { count: 1, points: COMPUTE_FLOPS_REVEAL_PP },
      computeFlops: { pageUnlocked: true, owned: {}, cumulativeBoost: {} },
    }
    expect(hasAffordableComputeFlopsTier(state)).toBe(false)
    expect(getNavAttention(state).compute).toBe(false)
  })

  it('lights Compute (Flops) at normal when a tier buy is affordable', () => {
    const state = {
      ...createInitialGameState(),
      intro: { ...createInitialGameState().intro, mainGameUnlocked: true, byteCreated: true },
      purge: { count: 1, points: COMPUTE_FLOPS_FIRST_TIER_COST_PP },
      computeFlops: { pageUnlocked: true, owned: {}, cumulativeBoost: {} },
    }
    expect(hasAffordableComputeFlopsTier(state)).toBe(true)
    expect(getNavAttention(state).compute).toBe(ATTENTION_NORMAL)
  })
})

describe('Speed upgrade attention', () => {
  const seeded = intro => {
    const s = createInitialGameState()
    return { ...s, intro: { ...s.intro, byteCreated: true, ...intro } }
  }
  it('lights the Foundry dot for an affordable Speed upgrade and not while one runs', () => {
    const ready = seeded({ capacity: 512, speedCapacity: 256, bits: 288 })
    expect(hasFoundryAttention(ready)).toBe(true)
    expect(hasFoundryAttention({ ...ready, intro: { ...ready.intro, speedUpgradeQueued: true, bits: 0 } })).toBe(false)
  })
})

describe('weighted manual attention', () => {
  it('suppresses replayed Foundry progress, then counts distinct manual upgrades at the end of replay', () => {
    const stream = { byteCreated: true, capacity: 128, speedCapacity: 64, bits: 128 }
    const replay = withIntro({ ...stream, foundryResetCaps: { byteCreated: true, capacity: 256, speedCapacity: 128 } })
    const compile = withIntro({ bits: INTRO_BYTE_COMBINE_COST, foundryResetCaps: { byteCreated: true } })
    const ready = withIntro({ ...stream, foundryResetCaps: { byteCreated: true, capacity: 128, speedCapacity: 64 } })
    expect(getNavAttentionDetails(compile).foundry).toEqual({ level: false, weight: 0 })
    expect(getNavAttentionDetails(replay).foundry).toEqual({ level: false, weight: 0 })
    expect(getNavAttentionDetails(ready).foundry).toEqual({ level: 'high', weight: 2 })
    expect(getNavAttentionDetails({ ...ready, intro: { ...ready.intro, speedUpgradeQueued: true } }).foundry)
      .toEqual({ level: false, weight: 0 })
  })

  it('shows ready Reboot as routine and caps the five fast-affordable Prestige actions at four', () => {
    const state = createInitialGameState()
    const ready = { ...state, purge: { ...state.purge, count: 1, points: ERA_ELIGIBILITY_PP } }
    expect(getNavAttentionDetails(state).settings).toEqual({ level: false, weight: 0 })
    expect(getNavAttentionDetails(ready)).toMatchObject({
      settings: { level: 'normal', weight: 1 },
      perks: { level: 'normal', weight: 4 },
    })
  })

  it('keeps frozen manual Purge orange and suppresses it only while Auto Purge is enabled', () => {
    const state = { ...withIntro({ mainGameUnlocked: true }), resources: { [MONEY_ID]: PURGE_THRESHOLD }, autoPurge: 0 }
    expect(getNavAttentionDetails(state).game).toEqual({ level: false, weight: 0 })
    expect(getNavAttentionDetails({ ...state, autoPurgeEnabled: false }).game).toEqual({ level: 'high', weight: 1 })
  })
})
