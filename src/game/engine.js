import { getFactoryTuningCost, getFactoryTuningLevel, normalizeFactoryTuning, normalizeFactoryTuningLevel } from './factoryTuning.js'
import { ACHIEVEMENT_BY_ID, STORAGE_POOLS_ACHIEVEMENT_ID } from './layers.js'
import { recordPrestige, validRunSeconds } from './prestigeHistory.js'
import { createPurgeDividend, getPurgeDividendNextCost, recordPurgeDividendRun, sanitizePurgeDividend, tickPurgeDividend } from './purgeDividend.js'
import { ACCELERATE_REWARDED_START_COST_BYTES, ACCELERATE_START_COST_BYTES } from './layers.js'
import {
  INTRO_CAPACITY_UPGRADE_BASE_SECONDS, INTRO_CAPACITY_UPGRADE_STEP_SECONDS,
  BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS, INTRO_BITRATE_UPGRADE_SECONDS,
} from './layers.js'
import { getFillCurveDelta, getFillCurveSeconds, getFillMultiplierPercent } from './foundryFillCurve.js'
export { getFillCurveDelta, getFillCurveSeconds, getFillMultiplierPercent } from './foundryFillCurve.js'
import { AUTOBUYER_JUMP_START_COST, PURGE_DIVIDEND_UNLOCK_PURGES, SCALE_UP_HEAD_START_BASE_COST, KERNEL_PANIC_WINDOW_SECONDS, MOORES_LAW_WINDOW_SECONDS, REMIND_ME_LATER_SECONDS, REMIND_ME_LATER_PP_GROWTH, DATA_STREAM_SPEED_EXPONENT_BASE, DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED, BUY_MAX_ITERATION_CAP, AUTOBUYER_UNLOCK_BASE_COST, AUTOBUYER_UNLOCK_MILESTONE_START, AUTOBUYER_UNLOCK_MILESTONE_STEP, BITS_PER_BYTE, BYTES_ID, CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER, CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER, COMPUTE_BOOST_MAX_STACKS, COMPUTE_BOOST_PRESETS, LOGIN_AUTO_BOOST_PRESET, COMPUTE_BOOST_TIER_FIELDS, COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC, COMPUTE_FLOPS_REVEAL_PP, COMPUTE_FLOPS_TIER_DEFINITIONS, COMPUTE_CORES_PER_NODE, COMPUTE_ENTITY_CAP, COMPUTE_ENTITY_AUTO_MERGE_CAP, COMPUTE_MERGE_BOUNDARIES, COMPUTE_MERGE_RATIO, COMPUTE_MERGE_RESERVE_CAP, COMPUTE_CHARGE_TRANSFER_SECONDS, DATA_LAKE_CAPACITY_BY_LEVEL, DATA_LAKE_CAPACITY_MAX_LEVEL, DATA_LAKE_CONSOLIDATION_SIZES, DATA_LAKE_THOUSAND_SIZE, DATA_LAKE_TAPE_DRIVE_SIZES, DATA_LAKE_MAX_DISK_LADDER_STEP, DATA_LAKE_OVERFLOW_MAX_PERCENT, DATA_LAKE_OVERFLOW_MIN_PERCENT, DATA_LAKE_SUB_SIZES, DATA_LAKE_SUB_SIZE_DISK_CAPS, DATA_LAKE_TIER_COUNT, DATA_LAKE_TIER_LABELS, DEFAULT_PURCHASE_BLOCK_SIZE, DISK_ARRAY_LADDER_CAP, DISK_BUILD_COST_MULTIPLIER, DISK_CACHE_BLOCK_COUNT, DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER, DISK_LADDER_BASE_SIZE_BITS, DISK_LADDER_SIZE_MULTIPLIER, ERA_ELIGIBILITY_PP, FILL_MULTIPLIER_TAP_BONUS_PERCENT, FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND, FLOPS_AUTOBUYER_ERA_START, FLOPS_AUTOBUYER_ERA_STEP, getTierBaseTickSpeedSeconds, GLOBAL_TICKSPEED_PRODUCTION_STEP, GOOGOL, HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL, HYPERSCALER_EON_COST_BASE, HYPERSCALER_EON_COST_MULTIPLIER, INTRO_BYTE_COMBINE_COST, INTRO_CAPACITY_CAP_BITS, INTRO_CAPACITY_DOUBLING_STEP, INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, INTRO_CONVERSION_UNLOCK_CAPACITY, INTRO_DISK_UNLOCK_CAPACITY, INTRO_STARTING_CAPACITY, FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT, MEMORY_BINARY_UNIT_STEP, MUSEUM_HISTORY_CAP, MUSEUM_PIN_CAP, LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR, LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT, LAST_TIER_XP_TICKSPEED_STEP, LAST_TIER_LEVEL_CREDIT_BASE_PERIOD_SECONDS, LAST_TIER_LEVEL_CREDIT_MIN_PERIOD_SECONDS, MAX_OFFLINE_SECONDS, MONEY_ID, MONEY_STARTING_AMOUNT, DAILY_CHALLENGES_FEATURE, OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS, OFFLINE_PROGRESS_SPEED_MULTIPLIER, OVERCLOCK_FAST_SCALE_UP_CAP, OVERCLOCK_MULTIPLIER_STEP, OVERCLOCK_REQUIREMENT_STEP, PRESTIGE_DOUBLE_PP_UPGRADE_COST_BASE, PLAYTIME_BONUS_PER_HOUR, PLAYTIME_BONUS_UNLOCK_COST, CACHE_WARM_UNLOCK_COST, SLEEP_MODE_BASE_CAP_SECONDS, SLEEP_MODE_CAP_STEP_SECONDS, SLEEP_MODE_CAP_UPGRADE_COSTS, PRESTIGE_POWERS_PER_PP_BASE, PRESTIGE_SPEED_BONUS_UNLOCK_COST, PRESTIGE_SPEED_BONUS_PER_PURGE, PURGE_THRESHOLD, OVERFLOW_MODE_MAX_INTERVAL_SECONDS, PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS, PURCHASE_BLOCK_SIZE_GROWTH_STEP, TIER_COST_SPACING_GROWTH_LEVELS, OVERFLOW_OVERCLOCK_ACHIEVEMENT_LEVEL, LEVEL_POWER_ACHIEVEMENT_BONUS, STARTER_LEVEL_MULTIPLIER_ACHIEVEMENT_ID, STARTER_LEVEL_MULTIPLIER_BONUS, ACHIEVEMENT_STAR_PRODUCTION_BONUS, DAILY_STREAK_BONUS_PER_DAY, DAILY_CHECKPOINT_BONUS, MONTHLY_SPRINT_SPEED_BONUS, PURCHASE_MILESTONE_MEGA_MULTIPLIER_BASE, PURCHASE_MILESTONE_MULTIPLIER_BASE, SCALE_UP_FINAL_TIER_REQUIREMENT_STEP, SCALE_UP_MULTIPLIER_BASE, TICKSPEED_MULTIPLIER_BASE_EXPONENT, TICKSPEED_PRODUCTION_STEP, TIER_DEFINITIONS, TIER_TICKSPEED_AUTOBUYER_MILESTONE_START, TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP, getStoragePoolMemoryBounds, TIER_BY_ID, TIER_INDEX_BY_ID, COMPUTE_FLOPS_TIER_BY_ID, COMPUTE_FLOPS_TIER_INDEX_BY_ID, AUTOBUYER_BASE_INTERVAL_SECONDS, AUTOMATION_INTERVAL_CONFIG, GLOBAL_AUTOMATION_UNLOCK_PURGES, TIER_TICKSPEED_INTERVAL_CONFIG, AUTOBUYER_INTERVAL_MULTIPLIER, AUTOBUYER_MIN_INTERVAL_SECONDS, AUTOBUYER_BULK_MAX_EXTRA_LEVELS, AUTOBUYER_INTERVAL_UPGRADE_BASE_COST, CHALLENGE_BY_ID, CHALLENGE_DEFINITIONS, CHALLENGE_UNLOCK_PURGE_MULTIPLIER, LIVE_CHALLENGE_IDS, HALF_DUPLEX_PRODUCTION_MULTIPLIER, WRITE_LOCK_HALT_SECONDS, PREMIUM_TIER_COST_MULTIPLIER, HARD_REFRESH_INTERVAL_SECONDS, ADDRESS_SPACE_TIER_COUNT, MEMORY_LEAK_RATE_PER_SECOND, BIT_ROT_GRACE_SECONDS, BIT_ROT_BASE_CORRUPTION, BIT_ROT_DOUBLING_SECONDS, BIT_ROT_CORRUPTION_CAP, BIT_ROT_DISK_RELIEF, HALF_STEP_PRODUCTION_STEP, CLOCK_SKEW_PERIOD_MULTIPLIER, RATE_LIMIT_MAX_LEVELS_ABOVE_BASELINE, CLOCK_DRIFT_INTERVAL_SECONDS, NOISY_NEIGHBOUR_PERIOD_STEP, DUTY_CYCLE_WINDOW_SECONDS, ACHIEVEMENTS_FEATURE, ACHIEVEMENT_DEFINITIONS, ACHIEVEMENT_GROUPS, ACHIEVEMENT_SERIES_BY_MEMBER, RECLAMATION_POOL_THRESHOLDS, RECLAMATION_LEVEL_REWARDS, AUTO_PURGE_MAX_PP_EXPONENT, AUTO_PURGE_MIN_SECONDS_OPTIONS, AUTO_PURGE_BEST_MULTIPLIER_OPTIONS, EON_AMPLIFIER_AWARD_BASE, EON_UPGRADE_BY_ID, AUTO_HYPERSCALER_EON_COST, BUY_MAX_ACHIEVEMENT_ID, BUY_MAX_RUSH_CLICKS, BUY_MAX_RUSH_WINDOW_MS, ACHIEVEMENT_EFFECT_KINDS } from './layers.js'
import { clampNonNegative } from './engine/core.js'
import { formatAmount } from './engine/format.js'
export { formatAmount, formatCurrency, formatBytes, formatMoneyBalance } from './engine/format.js'
import { getActiveChallenge, isChallengeCompleted, mergeRunPeaks, getChallengeProductionMultiplier, getChallengeTier, getEffectiveTierCount, getEffectiveLastTier, getPurgeGoalBits, isChallengeLive, hasChallengeEffect, getChallengeEffectTier, getChallengeLever, getEffectiveTickspeedLevel, isSpeedUpgradeChallengeGated } from './engine/challenges.js'
export { getActiveChallenge, isChallengeCompleted, mergeRunPeaks, getChallengeProductionMultiplier, getChallengeTier, getEffectiveTierCount, getEffectiveLastTier, getPurgeGoalBits, getLiveChallengeForAutomation } from './engine/challenges.js'

// The last tier's own id, read structurally (not hardcoded) so this stays correct if
// TIER_DEFINITIONS ever grows a new final entry — used by the last-tier XP tickspeed mechanic
// (see isLastTierTickspeedXpUnlocked/getEffectiveTierTickSpeedSeconds/buyTickspeedMultiplier/
// consumeXpForLastTierTickspeed below).
const getLastTierId = () => TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id

// Run-scoped state of the active challenge (reset on enter/exit/completion/Reboot): seconds since the cycle
// started (F9), Hard Refreshes survived (F5), remaining Write Lock halt (F2), fractional Memory Leak remainder (F8).
export const createChallengeRun = () => ({ cycleSeconds: 0, refreshes: 0, haltSeconds: 0, leakRemainder: 0 })

// Tolerance nudge for tierProductionAccumulators' tickspeed-crossing check (see tickGame) —
// absorbs floating-point drift from repeatedly summing a fractional elapsedSeconds (e.g. the
// live 10Hz tick loop's 0.1-per-call). Far smaller than any real tick granularity, so it never
// affects actual timing.
const TICK_ACCUMULATION_EPSILON = 1e-9

// Floor for getEffectiveTierTickSpeedSeconds' returned period — a pure numerical-safety guard,
// not a balance constant. A sufficiently large tickspeed multiplier (in practice, only the last
// tier's XP-funded one, which compounds — see getLastTierXpTickspeedMultiplier) can overflow to
// Infinity in double-precision float, which would divide the base period down to exactly 0. That
// 0 then feeds tickGame's `ticksElapsed = accumulated / tickSpeed` as Infinity, and `accumulated -
// ticksElapsed * tickSpeed` collapses to `Infinity * 0 = NaN`, permanently corrupting that tier's
// production accumulator (and, via clampNonNegative treating NaN as "not finite", silently
// zeroing the produced tier's owned/resources every tick from then on — not a one-off glitch,
// since the NaN accumulator never recovers on its own). lastTierXpConsumed/purge.xp reset to 0
// on every Prestige/Scale Up (see purgeGame/scaleUpGame), which makes this overflow far less
// reachable in practice than when this guard was first added, but this floor is kept regardless as
// defense in depth — a single long enough run before the next reset could still in principle drive
// it there. Clamping the period to this floor instead keeps ticksElapsed a large-but-finite
// integer, which is safe.
const MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS = 1e-9

// Collect all unique resource IDs referenced by the tier definitions
const allResourceIds = () => {
  const ids = new Set([MONEY_ID])
  TIER_DEFINITIONS.forEach(t => {
    ids.add(t.costResourceId)
    // BYTES_ID is only the unit tier01 produces in — Bytes and Bits are one pool (MONEY_ID).
    if (t.producesResourceId !== BYTES_ID) ids.add(t.producesResourceId)
  })
  return [...ids]
}

const createEmptyDataLakeTier = () => ({
  // Whole completed lake-disk units currently banked (see getDataLakeDiskCounts/
  // decomposeDataLakeUnits below for the ×1/×10/×100 breakdown this derives) — what a Booster
  // purchase spends against.
  depositedUnits: 0,
  // The lake's permanent 1-unit BUFFER, in bits (0..one unit of its pool): pool input lands here
  // first; once full it is moved into a ×1 disk (or consolidated, with 9 disks of every smaller size,
  // into a larger disk) by a timed lakeTransfer. A capacity upgrade or Flush empties it.
  fillBits: 0,
  // In-flight lake transfer `{ target, movedBits }` (target = destination disk size in units; see
  // tickDataLakeTransfers) or null. Its sources are already removed from depositedUnits/fillBits;
  // the transfer carries exactly `target` units of data until the destination disk lands.
  lakeTransfer: null,
  // True from the moment filling toward the NEXT Booster has started (the one full-pool start gate has
  // been passed) until that Booster is bought: while set, filling never waits for a full pool buffer,
  // only for the pool to have a usable balance and its disks/provisioning to be settled — so acquiring a Booster takes a predictable time.
  acquiring: false,
  purchased: 0,
  // Whether this lake has ever completed its first (smallest, ×1) disk — a permanent latch (see
  // isDataLakeBoosterUnlocked): unlike depositedUnits, which can drop back down once a Booster is
  // bought, Boosters stay unlocked for this lake forever once earned.
  boostersUnlocked: false,
  // One-shot automation flag (see startDataLakeAutoConvert/tickDataLakeAutoConvert): while true,
  // every tick draws from this pool's own buffer toward the next Booster (same mechanism a manual
  // fill always used), buys the instant affordable, then clears back to false — a single
  // fill-then-buy conversion per activation, not a standing auto-buy loop. Meaningless while
  // boostersUnlocked is still false.
  autoConvertActive: false,
  // How many times this lake's own deposit capacity has been advanced — see getDataLakeCapacity
  // below. 0 = the starting 1-unit capacity; DATA_LAKE_CAPACITY_MAX_LEVEL is a permanent hard cap.
  capacityLevel: 0,
  // Permanent (for the era) latch: once this lake's pool has been fully built (9/9/9) its Boosters
  // auto-buy, and that status survives pool resets, Foundry resets and Prestige. Only Era
  // ascension (fresh lakes) clears it.
  boosterAuto: false,
  // Pool-local end-game loop. Resets permanently expand only this lake and temporarily put the
  // matching Storage pool into its free, sequential rebuild mode.
  resetCount: 0,
  rebuilding: false,
  bandwidthSteps: 0,
})

export const createEmptyDataLakes = () => {
  const lakes = {}
  for (let tier = 1; tier <= DATA_LAKE_TIER_COUNT; tier += 1) {
    lakes[tier] = createEmptyDataLakeTier()
  }
  return lakes
}

export const createInitialGameState = () => ({
  resources: allResourceIds().reduce((acc, id) => ({
    ...acc,
    [id]: id === MONEY_ID ? MONEY_STARTING_AMOUNT : 0,
  }), {}),
  owned: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: 0,
  }), {}),
  purchased: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: 0,
  }), {}),
  // Current level per tier (1-indexed) — level 1 is the starting level; completing it (buying
  // getPurchaseBlockSize(state) pieces of it, see below) advances to level 2, and so on. Tracked
  // directly, incremented purchase-by-purchase in buyTier, rather than derived from `purchased` via
  // division — the block size a level requires can change over the course of a run (see
  // getPurchaseBlockSize), so there's no fixed divisor to derive a level from after the fact.
  // Resets to 1 for every tier on Prestige and Scale Up, same as owned/purchased.
  purchaseLevels: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: 1,
  }), {}),
  // How many of the current level's pieces are already bought — 0 up to (but not including)
  // whatever getPurchaseBlockSize(state) currently is; reaching that value completes the level,
  // resetting this back to 0 and advancing purchaseLevels[tier.id] by 1 (see buyTier). Tracked
  // directly alongside purchaseLevels for the same reason — not derived via a modulo. Resets to 0
  // for every tier on Prestige and Scale Up.
  purchaseLevelProgress: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: 0,
  }), {}),
  // null = not yet unlocked (see applyAutobuyerMilestones — a permanent, prestige-count-milestone
  // triggered unlock, no PP cost); once unlocked, `1` (a plain truthy flag — its value no longer means anything beyond "unlocked",
  // see tickspeedLevels below), and the tier's autobuyer buys tier units automatically every
  // tick. Buying/self-upgrading the tier's own tickspeed multiplier is entirely independent of
  // this flag — see tickspeedLevels/buyTickspeedMultiplier and tierTickspeedAutobuyer below.
  autobuyers: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: null,
  }), {}),
  // Permanent per-tier flag, default true: whether this tier's unit-buying autobuyer (once
  // unlocked — see autobuyers above) currently acts — split "unlocked" (autobuyers, permanent,
  // unaffected) from "enabled" (this field, also permanent — pausing is a standing preference, not
  // run-scoped state), same convention as the global automations' own *Enabled fields below (see
  // setAutobuyerEnabled/tickGame). Meaningless (and a no-op to toggle) while autobuyers[tierId] is
  // still null. The manual Buy button is unaffected either way.
  autobuyersEnabled: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: true,
  }), {}),
  // Per-tier level for that tier's own Money-funded tickspeed multiplier (see
  // getTickspeedProductionMultiplier/getEffectiveTierTickSpeedSeconds/buyTickspeedMultiplier) —
  // starts at 1 (baseline, no speed bonus) for every tier and is buyable from the moment the tier
  // itself is unlocked, with no PP prerequisite at all; whether that tier's unit-buying autobuyer
  // has ever been unlocked (see autobuyers above) has no bearing on it. Only the *automatic*
  // self-upgrading of this level is PP-gated — see tierTickspeedAutobuyer below. Resets to 1 for
  // every tier on Prestige and Scale Up, same as owned/purchased. Speeds up this tier's own
  // delivery frequency by 10% per level above baseline — it does not scale the amount delivered.
  tickspeedLevels: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: 1,
  }), {}),
  // Fractional purchase-attempt budget per tier, accumulated each tick at a flat rate of 1 (the
  // tickspeed multiplier level no longer affects this — see "Tickspeed multiplier" in CLAUDE.md)
  // and drained by 1 per successful autobuyer purchase — see tickGame. Only meaningful for
  // unlocked (non-null) autobuyers; stays 0 while locked.
  autobuyerAttemptBudgets: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: 0,
  }), {}),
  // Permanent per-tier level of the PP-funded autobuyer interval upgrade (see
  // getAutobuyerIntervalSeconds/buyAutobuyerIntervalUpgrade) — never reset by prestige.
  autobuyerIntervalLevels: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: 0,
  }), {}),
  // Permanent interval-upgrade levels for the global automations (speedUp/scaleUp/restage/overclock/
  // purge — see AUTOMATION_INTERVAL_CONFIG) and per-tier tickspeed autobuyers; never reset by prestige.
  automationIntervalLevels: { speedUp: 0, scaleUp: 0, restage: 0, overclock: 0, purge: 0 },
  tierTickspeedIntervalLevels: TIER_DEFINITIONS.reduce((acc, tier) => ({ ...acc, [tier.id]: 0 }), {}),
  // Run-scoped attempt budgets for those automations (accrue elapsed / interval; fire at >= 1).
  // Prestige keeps its own autoPurgeAttemptBudget.
  automationAttemptBudgets: { speedUp: 0, scaleUp: 0, restage: 0, overclock: 0 },
  tierTickspeedAttemptBudgets: TIER_DEFINITIONS.reduce((acc, tier) => ({ ...acc, [tier.id]: 0 }), {}),
  // Permanent: Auto Overclock unlocked (Purge-count milestone, GLOBAL_AUTOMATION_UNLOCK_PURGES.overclock) and its pause preference.
  autoOverclock: false,
  autoOverclockEnabled: true,
  // Permanent pause preference for ALL Power Auto-charge boundaries (each boundary's own unlock lives on Power —
  // intro.autoMerge*; this switch lives on Firmware → Automation). Paused: no NEW timed reserve merge starts; an
  // in-flight one finishes and the manual instant merge is unaffected.
  computeAutoChargeEnabled: true,
  // Permanent per-tier flag: whether this tier's own (Money-funded) tickspeed multiplier upgrades
  // itself automatically — see applyAutobuyerMilestones/tickGame; unlocked automatically at a
  // prestige-count milestone, no PP cost. Needs no other prerequisite (the manual purchase itself
  // is unlocked by default — see tickspeedLevels above); independent of
  // whether the tier's own autobuyer has ever been unlocked — never reset by prestige.
  tierTickspeedAutobuyer: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: false,
  }), {}),
  // Permanent per-tier flag, default true: whether this tier's tier tickspeed autobuyer (once
  // bought — see tierTickspeedAutobuyer above) currently acts — split "unlocked" from "enabled" the
  // same way autobuyersEnabled splits from autobuyers above (see
  // setTierTickspeedAutobuyerEnabled/tickGame). Meaningless (and a no-op to toggle) while
  // tierTickspeedAutobuyer[tierId] is still false. The manual tickspeed-multiplier button is
  // unaffected either way.
  tierTickspeedAutobuyerEnabled: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: true,
  }), {}),
  // Fractional seconds accumulated per tier toward its next production batch, since each tier
  // only delivers production once every getTierBaseTickSpeedSeconds(tier.id) seconds rather than
  // continuously every global tick — see tickGame. Each tier's base tickspeed increases down the
  // list (tier01=1s, matching the global tick, up through tier10=10s), banking any remainder below
  // that full period.
  tierProductionAccumulators: TIER_DEFINITIONS.reduce((acc, tier) => ({
    ...acc,
    [tier.id]: 0,
  }), {}),
  // Seconds banked toward the last tier's next level credit (see tickGame).
  lastTierLevelCreditTimer: 0,
  // Cycle-scoped (reset by Purge/Reboot, carried through Scale Up and Overclock): true once any Accelerate level
  // was bought this Purge cycle; retained for save compatibility.
  accelerateBoughtThisCycle: false,
  // Sticky once an Overclock closes a stretch above the achievement cap.
  overclockFastCapExceeded: false,
  // Cycle-scoped (reset by Purge/Reboot, carried through Scale Up and Overclock): true once the player made any manual tier
  // purchase this Purge cycle. Gates 'Look ma, no hands' (a Purge with no manual purchase).
  manualPurchaseThisCycle: false,
  // Permanent global level (not per-tier — there's only one to buy), null = not yet bought: how
  // many times Prestige Points have been spent to make Prestige itself automatic and faster (see
  // applyAutobuyerMilestones/getAutoPurgeAttemptRate) — never reset by prestige.
  autoPurge: null,
  // Permanent GLOBAL flag, default true: whether Auto-Prestige (once bought — see autoPurge
  // above) currently acts, independent of whether it's been bought at all. Split "unlocked" (the
  // autoPurge level above, permanent, unaffected) from "enabled" (this field, also permanent —
  // pausing is a standing preference, not run-scoped state) so a player can temporarily stop
  // Auto-Prestige from firing without losing the level/PP already invested — see
  // setAutoPurgeEnabled/tickGame. Meaningless while autoPurge is null; toggling it then is a
  // no-op (see setAutoPurgeEnabled).
  autoPurgeEnabled: true,
  // Optional extra conditions for when Auto Purge fires (see isAutoPurgeReady): purge only once the pending PP
  // award reaches 10^targetPpExponent, once this cycle has lasted minSeconds, and/or once the award reaches
  // bestMultiplier × purge.highestAward. 0 = off. Permanent, like the other Auto Purge flags.
  autoPurgeSettings: { targetPpExponent: 0, minSeconds: 0, bestMultiplier: 0 },
  // Run-scoped global level (not per-tier — there's only one to buy, mirroring autoPurge
  // above), null = not yet bought: how many times Money has been spent on the global tickspeed
  // multiplier (unlocked once at least 1 of the second tier is owned — see
  // isGlobalTickspeedMultiplierUnlocked), which speeds up *every* tier's delivery frequency by
  // another 1% per level, not the amount delivered (see
  // getGlobalTickspeedProductionMultiplier/getEffectiveTierTickSpeedSeconds/
  // buyGlobalTickspeedMultiplier) — resets to null on both Prestige and Scale Up, same as
  // tickspeedLevels, since it's funded from the same Money balance both wipe.
  globalTickspeedMultiplier: null,
  // Fractional Auto-Prestige attempt budget, accumulated every tick (frozen or not) by
  // getAutoPurgeAttemptRate(autoPurge) once bought — see tickGame. Unlike the per-tier
  // autobuyerAttemptBudgets, this is a single global counter; resets to 0 on every prestige
  // (manual or automatic) same as they do.
  autoPurgeAttemptBudget: 0,
  // Challenge mode (epic #1037). `active` = challenge id or null; `activeSeconds` = elapsed time of the
  // active run (incl. time away). `completed`/`bestSeconds` and the lifetime enteredCount/exitedCount
  // survive Purge/Reboot (cleared only by a full Reset); Reboot clears `active`.
  challenges: { active: null, activeSeconds: 0, completed: {}, bestSeconds: {}, enteredCount: 0, exitedCount: 0, bitRotLosses: 0, run: createChallengeRun(), pausedFactory: null },
  // Achievements (epic #1046): `earned` id → true and lifetime `counters` (Pings). Survive every reset
  // (Purge, Scale Up, Overclock, Reboot, Reformat, Flush); only a full Reset clears them.
  achievements: { earned: {}, counters: { pings: 0 } },
  // Guide screens (epic #1228): save-local acknowledged guide IDs; keep marks across ordinary resets. See guides.js.
  guides: { seen: {}, catalog: 2 },
  // Daily challenges: isolated Factory-only runs per format + settled results per period id (UTC date / ISO week / UTC month) (see dailyChallenges.js).
  // Survives every reset but a full Reset.
  daily: { runs: {}, results: {}, rewarded: {}, rewardTiers: {}, repairs: {}, checkpointReceipts: {}, monthlySpeedWins: 0, streak: 0, checkpoints: 0, streakPaid: 0, rewardChoice: 'ask', autoPause: {} },
  // Hackathon ladder (game/hackathon.js `createInitialHackathonState`; literal here to avoid an import cycle).
  hackathon: { level: 0, joinedWeek: null, joinedAt: null, settledAt: null, problems: {}, practice: { weekId: null, used: 0 }, results: {}, run: null, lastRun: null, seenDay: null, clock: { offsetMs: 0, syncedAt: null } },
  // Permanent count of Double PP upgrades bought (see buyPrestigeDoublePp) — never reset by
  // Prestige or Scale Up. Each level halves powers-per-PP until 1, then doubles PP-per-power.
  prestigeDoublePpLevel: 0,
  // Permanent flag: the one-time PP unlock for the playtime bonus (see buyPlaytimeBonus), and the
  // cumulative ACTIVE play seconds it multiplies by (see addActivePlaySeconds). Both survive
  // Purge, Scale Up, Overclock and Reboot.
  playtimeBonusUnlocked: false,
  // Permanent: the legacy PP-bought Buy max flag (now an achievement unlock; see isBuyMaxUnlocked) and the Sleep mode cap level (buySleepModeCapUpgrade,
  // 0..SLEEP_MODE_CAP_UPGRADE_COSTS.length). Both survive Purge, Scale Up, Overclock and Reboot.
  buyMaxUnlocked: false,
  sleepModeCapLevel: 0,
  // Permanent: the 20 PP Cache Warm unlock (buyCacheWarm; see applyCacheWarm).
  cacheWarmUnlocked: false,
  autobuyerJumpStartUnlocked: false,
  scaleUpHeadStartLevel: 0,
  factoryTuning: { scaleUp: 0, overclock: 0 },
  // Permanent flag: the one-time PP unlock of the Purge-count production speed bonus (buyPrestigeSpeedBonus).
  prestigeSpeedBonusUnlocked: false,
  // Legacy stamp from the removed speed-bonus grandfathering; inert, kept so old/new saves share one shape.
  speedBonusGrandfathered: true,
  activePlaySeconds: 0,
  // RUN-SCOPED total of how many times Scale Up has been triggered (see scaleUpGame); the per-tier
  // counts below, rather than this display/history total, drive production. Never reset by Scale Up
  // itself (it's the thing being incremented), but IS reset to 0 by a real Prestige (see
  // purgeGame) — unlike the automation toggles/levels around it (autoPurge/
  // autoScaleUp), the Scale Up multiplier itself doesn't survive a real
  // Prestige and has to be rebuilt from scratch each Prestige cycle.
  scaleUpCount: 0,
  // Per-tier Scale Up counts let a claim boost its target tier and every earlier tier.
  scaleUpTierCounts: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 0])),
  // RUN-SCOPED index into TIER_DEFINITIONS that Scale Up currently targets (see
  // getScaleUpTargetTier/getScaleUpRequirement/scaleUpGame) — starts at 0 (the first tier) and
  // climbs by exactly 1 on every successful activation. A deferred Scale Up (Auto Scale Up
  // off, or just not clicked) simply becomes available the moment its current target tier's own
  // level — reset to 1 the last time Scale Up fired, or still whatever it organically grew to if
  // Scale Up hasn't fired even once this cycle — climbs past the requirement, so nothing is ever
  // permanently missed by waiting. Deliberately NOT clamped to TIER_DEFINITIONS.length - 1: once it
  // reaches that boundary (the last tier), it keeps climbing past it while getScaleUpTargetTier
  // remains clamped to the final tier and getScaleUpRequirement advances beyond its initial 3
  // completed levels only after every tier has received its first claim.
  // Reset to 0 by
  // a real Prestige/Overclock, same as scaleUpCount and everUnlockedTierIds below — all three
  // relock/re-earn from scratch once every tier needs re-reaching.
  scaleUpTargetTierIndex: 0,
  // The OVERCLOCK LEVEL: the final tier's COMPLETED-level count at the moment the most recent
  // Overclock (overclockGame — a second, steeper Scale-Up-style soft reset) was claimed, or null
  // before the first claim. Nothing accumulates: each claim REPLACES it. It does two things —
  // (1) drives the next claim's requirement (getOverclockRequirement: 5 while null, otherwise this
  // + the Overclock step), so the requirement follows where the player actually claimed;
  // (2) multiplies the (Money-funded) global tickspeed multiplier's per-level step by
  // getOverclockMultiplier(level) = ×1.1 per level (see getGlobalTickspeedProductionMultiplier).
  // Carried through an ordinary Scale Up untouched; reset by a real Prestige. Legacy saves
  // written with the old banked `overclockCount` fall back to it (see getOverclockLevel).
  overclockLastClaimCompletedLevels: null,
  // Permanent GLOBAL flag, false = not yet bought: whether Prestige Points have been spent to
  // make eligible Scale Ups trigger automatically (see applyAutobuyerMilestones/tickGame), including the
  // final tier. Its 3/6/9 cadence leaves Overclock reachable at level 5. Never reset by prestige or by Scale Up itself, like
  // autoPurge above.
  autoScaleUp: false,
  // Permanent GLOBAL flag, false = not yet bought: whether the Auto Restage
  // (Purge-count milestone — see applyAutobuyerMilestones/tickGame) is owned.
  // Never reset by Prestige, Scale Up, Overclock or Era ascension, like autoScaleUp.
  autoXpTickspeed: false,
  // Pause/resume preference for autoXpTickspeed (see setAutoXpTickspeedEnabled), default true.
  autoXpTickspeedEnabled: true,
  // LEGACY (the 30 PP Auto Boost purchase was removed — Auto Boost now runs at login, see
  // applyLoginAutoBoost). Kept only so old saves keep loading.
  computeAutoBoostUnlocked: false,
  // Permanent GLOBAL flag, default true: whether Auto Scale Up (once bought — see autoScaleUp
  // above) currently acts — split from "unlocked" the same way autoPurgeEnabled splits from
  // autoPurge (see its own comment above). Never reset by prestige or Scale Up. Meaningless
  // (and a no-op to toggle, see setAutoScaleUpEnabled) while autoScaleUp is false.
  autoScaleUpEnabled: true,
  // Permanent GLOBAL flag, false = not yet bought: whether Prestige Points have been spent to
  // make the (Money-funded) global tickspeed multiplier upgrade itself automatically every tick
  // (see applyAutobuyerMilestones/tickGame) — no manual click needed. Never reset by prestige or by
  // Scale Up, like autoScaleUp above.
  autoGlobalTickspeed: false,
  // Permanent GLOBAL flag, default true: whether the global Tickspeed Autobuyer (once bought —
  // see autoGlobalTickspeed above) currently acts — split from "unlocked" the same way
  // autoPurgeEnabled/autoScaleUpEnabled split from their own parent flags above. Never reset by
  // prestige or Scale Up. Meaningless (and a no-op to toggle, see
  // setAutoGlobalTickspeedEnabled) while autoGlobalTickspeed is false.
  autoGlobalTickspeedEnabled: true,
  // Run-scoped cumulative total of XP ever spent via consumeXpForLastTierTickspeed — each XP spent
  // compounds another 1% into the last tier's own delivery frequency (see
  // getLastTierXpTickspeedMultiplier), so this counter alone drives that bonus. Reset to 0 by both
  // purgeGame and scaleUpGame (same as purge.xp, the currency that funds it) — never reset by
  // consumeXpForLastTierTickspeed itself, though (it only ever grows within a run).
  lastTierXpConsumed: 0,
  // Run-scoped record of tiers earned through successful Scale Up claims. A recorded tier
  // re-reveals after its predecessor reaches 2 completed levels (raw level 3); tier01 starts
  // recorded because it is
  // always available. Real Prestige and Overclock reset this progression.
  everUnlockedTierIds: TIER_DEFINITIONS.reduce((acc, tier, index) => ({
    ...acc,
    [tier.id]: index === 0,
  }), {}),
  purge: {
    xp: 0,
    // Spendable Prestige Point balance — earned via purgeGame (see getPrestigePointsAwarded),
    // spent on Firmware upgrades (tier autobuyer unlock itself no
    // longer spends PP — see applyAutobuyerMilestones).
    points: 0,
    // Number of times ever purged — drives only the first-run-vs-repeat UI presentation
    // (MainPage), not production or cost. Renamed from the old `level` field now that prestige
    // grants points instead of directly doubling production.
    count: 0,
    highestMilestone: getXpMilestoneExponent(MONEY_STARTING_AMOUNT),
    // Seconds since the last Purge (reset by every Purge/Reboot; only advanced while Auto Purge is acting or production runs).
    cycleSeconds: 0,
    remindMeLaterWait: null,
    // Largest PP award of any Purge since the last Reboot (Auto Purge's "× best" condition).
    highestAward: 0,
    dividend: createPurgeDividend(),
    // Permanent latch: once true (first prestige/Era while Auto-Prestige interval ≤ OVERFLOW_MODE_MAX_INTERVAL_SECONDS, or carried
    // through Era ascension), production never freezes at PURGE_THRESHOLD again — see
    // isOverflowModeUnlocked. Full save Reset only.
    unboundedUnlocked: false,
  },
  // Era ascension count — meta layer above Prestige (#407). Never reset except full save Reset.
  era: {
    count: 0,
  },
  // Eons — meta currency from Era ascension; spent on hyperscalers and Eon upgrades (#407/#414).
  eons: {
    balance: 0,
  },
  // Permanent hyperscaler generators bought with Eons — each adds +0.01%/s (before efficiency).
  hyperscalerCount: 0,
  eonsUpgrades: {
    autoHyperscalerUnlocked: false,
    autoHyperscalerEnabled: true,
    eonAmplifierLevel: 0,
    hyperscalerEfficiencyLevel: 0,
  },
  // Flops autobuyers unlocked free at Era milestones (see getFlopsAutobuyerUnlockEra) — null = locked.
  computeFlopsAutobuyers: COMPUTE_FLOPS_TIER_DEFINITIONS.reduce((acc, tier) => ({ ...acc, [tier.id]: null }), {}),
  computeFlopsAutobuyersEnabled: COMPUTE_FLOPS_TIER_DEFINITIONS.reduce((acc, tier) => ({ ...acc, [tier.id]: true }), {}),
  computeFlopsAutobuyerAttemptBudgets: COMPUTE_FLOPS_TIER_DEFINITIONS.reduce((acc, tier) => ({ ...acc, [tier.id]: 0 }), {}),
  // Prestige museum — permanent per save slot. Every real Prestige appends one history entry
  // (see purgeGame); players may pin a subset for the Supporter museum UI. Meta QoL only —
  // never affects production, costs, or unlocks.
  prestigeMuseum: {
    history: [],
    pinnedIds: [],
  },
  // PP-funded Flops Compute screen (nav "Compute") — owned counts are permanent; cumulativeBoost
  // per main-game tier resets each Prestige cycle. pageUnlocked latches true once PP >= reveal.
  computeFlops: {
    pageUnlocked: false,
    owned: COMPUTE_FLOPS_TIER_DEFINITIONS.reduce((acc, tier) => ({ ...acc, [tier.id]: 0 }), {}),
    cumulativeBoost: TIER_DEFINITIONS.reduce((acc, tier) => ({ ...acc, [tier.id]: 0 }), {}),
  },
  // The Byte Foundry pre-game intro's own state — a currency pool entirely separate from
  // resources.base (see the "Byte Foundry" constants in layers.js) until the manual/auto
  // conversions into owned Kilobytes (see convertIntroBitsToKilobytes/tickIntroAutoInvest below).
  // Field naming ('intro') is deliberately decoupled from the page's own themed name ("Byte
  // Foundry"), same id/name decoupling convention TIER_DEFINITIONS' own `id` vs `name` uses.
  //
  // Three distinct groups, per purgeGame (see there): Data Stream balance (bits)
  // is KEPT through every Factory-cycle reset (Prestige never empties it). mainGameUnlocked itself, despite living in this same object, is a
  // PERMANENT one-time-ever latch (see latchMainGameUnlocked below) — once ever set true by
  // completing the first Storage Pool disk, no real Prestige or Era ascension ever resets it again, so
  // Factory stays permanently reachable from then on. The Byte generator itself and every upgrade
  // to it (byteCreated/capacity) are likewise PERMANENT, carried over unchanged exactly like an
  // unlocked autobuyer. scaleUpGame/overclockGame carry the whole object through untouched either
  // way (see there) — they're intra-cycle soft resets, not new cycles.
  //
  // Naming (#506): the fillable intake is the Data Stream (bits vs Buffer = capacity). Storage
  // pools are derived views with Capacity start/end (getStoragePoolMemoryBounds) and Bandwidth
  // equal to the Data Stream's current production rate for every unlocked pool. Nothing here ever fully "freezes" —
  // Tap/Combine/Speed/Convert keep working indefinitely, every cycle, for as long as the Data
  // Stream Buffer covers the cost.
  intro: {
    bits: 0,                   // Data Stream balance — can be fractional (see
                                // tickIntroProduction/getDataStreamEffectMultiplier). Kept through Prestige (Reboot zeroes it).
    // PERMANENT — Data Stream Buffer / pool Memory Capacity, the Data Stream's ONLY purchased
    // progression variable: starts at INTRO_STARTING_CAPACITY and doubles per "Upgrade Data
    // Stream" purchase (see upgradePoolCapacity — cost = current capacity). Speed is derived
    // from this, never stored (see getIntroProductionRate).
    capacity: INTRO_STARTING_CAPACITY,
    foundrySpeedSelection: null, // null follows the maximum as new pools go live
    poolFoundrySpeedSelections: {}, // absent entries follow the Data Stream
    foundrySpeedSavedAtMs: null,
    foundrySpeedPracticeScope: null, // 0: Data Stream; 1–10: the pool last adjusted
    byteCreated: false,        // PERMANENT — one persistent Byte generator, a flag not a counter
    // Set by resetByteFoundry: high-water marks for Convenience auto-replay (Combine, Provision
    // Disk, Capacity) after a Foundry wipe. null when inactive. Survives Prestige like other
    // permanent intro fields; cleared only by a full save Reset.
    foundryResetCaps: null,
    // Progress (0..1) of the one lower-size disk currently being rebuilt after a Foundry reset (one buffer fill, no provisioning cost)
    // (tickAutoProvisionLowerDiskSizes): { size, progress } or null. Draws one disk's worth from the
    // pool buffer at the pool's BASE Bandwidth × tap bonus, never the fill multiplier. Wiped with the rest of the Foundry.
    lowerRebuild: null,
    // PERMANENT — a one-time-ever latch, never reset by a real Prestige or an Era ascension (see
    // purgeGame/buildEraIntroReset). True the instant Storage's own capacity threshold is
    // crossed (isStorageUnlocked — the same "1 KiB" threshold that reveals pool 1's card and
    // switches the Data Stream tap into fill-multiplier-bonus mode — see latchMainGameUnlocked);
    // drives App.jsx's page-routing gate away from this screen and into MainPage. Once true, the
    // standalone Tap button/mandatory gate never comes back — the main game stays reachable for
    // every future cycle. Not a "frozen" flag at all otherwise — the Foundry's own conversion/
    // production keeps working indefinitely afterward too, with no cap.
    mainGameUnlocked: false,
    // Queue flag for a pending Capacity doubling. Cleared on load/normalize; retained for save
    // compatibility with the historical Sacrifice flow.
    capacityUpgradeQueued: false,
    capacityUpgradeProgress: 0,
    // PERMANENT — the Speed basis: Speed derives from this (not Capacity) and it doubles per
    // "Upgrade Speed" purchase (cost = this value), never exceeding Capacity. Only one Data Stream
    // upgrade (Capacity or Speed) runs at a time; speedUpgradeProgress is the Speed bar's fill.
    // Absent (undefined) until the first Capacity upgrade materializes it; reads fall back to Capacity.
    speedUpgradeQueued: false,
    speedUpgradeProgress: 0,
    // PERMANENT through Prestige and Reset Byte Foundry (reset by Era ascension): highest disk ladder step
    // the player may provision. Step 1 is free; each later step needs a Foundry reset
    // (unlockNextDiskSizeByFoundryReset), which also raises the speed exponent by 0.01.
    unlockedDiskSteps: 1,
    // PERMANENT across Reformat/Purge/Reboot: { poolIndex: 1 or 2 } tracks the first two
    // Compact Pool achievements. It is separate from dataLakes[*].resetCount, which Reformat
    // and Reboot clear. Only full save Reset removes these earned Bitrate upgrades.
    poolExponentBonuses: {},
    // Count of earned Bitrate-gain achievements (0-3), re-synced every detectAchievements pass; Bitrate = Bytes^exp × 2^level bits/s.
    bitrateGainLevel: 0,
    // Keep the credit modes separate so a legacy bit carry cannot fund the first Byte.
    bitsRemainder: 0,
    byteCreditRemainder: 0,
    // PERMANENT — { [capacityBits]: count } of currently-FULL Disks of that size (see
    // tickDiskAutoFill/pullDiskForCurrentLevel below) — "never lost," survives Prestige/Scale
    // Up/Overclock exactly like the Byte generator itself (a full disk's contents ride through a
    // real Prestige untouched (Memory is kept too), since a disk is a separate store,
    // not part of Memory). Empty object, not per-denomination zeros, since the set of
    // denominations ever built is open-ended. The number of currently EMPTY disks of a size is
    // always disksBuiltTotal[size] - disks[size].
    disks: {},
    // PERMANENT — { [capacityBits]: cumulative count } of every disk ever built (constructed) at
    // that size, full or empty, including ones since pulled into a tier level — unlike disks
    // above, pullDiskForCurrentLevel never decrements this. Drives getDiskSize's one-way ladder
    // advance past DISK_ARRAY_LADDER_CAP; see the "Byte Foundry Storage" comment in layers.js.
    disksBuiltTotal: {},
    // PERMANENT — { [capacityBits]: bits currently held } in that size array's own cache. Steady
    // state is FULL (size bits); dips only right after a completed read-cache → disk flush, a
    // level-1 tier's cache pull (see tickDiskLevelOneCachePull), or when a size is newly
    // unlocked/built. Split into DISK_CACHE_BLOCK_COUNT equal blocks (e.g. a 1 MB array → 8 × 1 Mb)
    // for display. When full and no tier claim blocks ladder use, the cache flushes into an empty
    // disk over getDiskReadCacheFlushSeconds (one block at the current production rate) — see
    // tickDiskAutoFill. Rides through Prestige untouched, same as disks/disksBuiltTotal above.
    diskCache: {},
    // PERMANENT — in-flight read-cache → disk flushes: { [sizeBits]: { remainingSeconds,
    // totalSeconds } }. Empty at rest. Duration at start is one cache block at the current Byte
    // Foundry production rate (see getDiskReadCacheFlushSeconds). Rides through a real Prestige
    // untouched, same as diskWriteCache below and disks/disksBuiltTotal above — "Prestige shall
    // not affect Byte Foundry in any way" (see purgeGame, docs/DESIGN_HISTORY.md).
    diskReadCacheFlush: {},
    // PERMANENT — in-flight write caches (every size above its pool's smallest): { [targetSizeBits]:
    // { sourceSize, collectedBits, segmentsCollected (derived), transfers: [{ size, remainingSeconds,
    // totalSeconds }], flushRemainingSeconds, flushTotalSeconds, expedite } }. Empty at rest;
    // collect (from the pool buffer, plus smaller disks when expedited) then flush (solid drain) into
    // one target disk — see tickDiskWriteCache. Rides through a real Prestige untouched (see purgeGame):
    // real banked progress toward a real, permanent disk is never discarded mid-collection.
    diskWriteCache: {},
    // PERMANENT — null whenever no array is mid-build. provisionDisk itself never populates this
    // any more (see its own comment below): a disk completes the instant its final pass lands, with
    // no separate timed countdown afterward. This field, tickProvisionDisk, and every "IO blocked
    // mid-build" guard below all remain purely to finish out a { size, remainingSeconds,
    // totalSeconds } countdown a save from before that change may still be carrying — see
    // docs/DESIGN_HISTORY.md's "Provision Disk's post-funding build timer duplicated the wait
    // already spent funding it" entry. The persisted `diskBuild` key deliberately keeps its
    // historical name while the engine action API uses Provision terminology. Only one size is ever
    // buildable at a time (getDiskSize's own single-size ladder), so a single field suffices rather
    // than a per-size map. While set, every IO operation (auto-fill, auto-redeem, manual cache
    // release, manual redeem) against `size`'s own array is disallowed — "the array rebuild" — until
    // the build completes and disksBuiltTotal[size] increments.
    diskBuild: null,
    // PERMANENT — { [capacityBits]: passes collected so far } toward the CURRENT ladder offer's
    // build cost (see provisionDisk) — funding is paid in getDiskProvisionPassesRequired(state,
    // size) installments of the disk's own face-value size each (N for the array's Nth disk, up to
    // 9 — DISK_ARRAY_LADDER_CAP — in practice; DISK_BUILD_COST_MULTIPLIER's defensive 10 no longer
    // reached), rather than the full cost in one lump sum, so a pool's
    // buffer only ever needs to hold one pass at a time. Keyed by size (not a single scalar) for the
    // same "per-size map" shape disks/disksBuiltTotal/diskCache use, though only ever one size is
    // actively accumulating passes at a time (getDiskSize's single-size ladder). Cleared for that
    // size the instant the final pass lands and the disk completes.
    diskProvisionPasses: {},
    // PERMANENT — true while a Provision Disk build is ARMED (provisionDisk / queueDiskBuild):
    // tickQueuedDiskBuild then draws bits from the pool buffer every tick at the pool's fixed base
    // Bandwidth (no fill multiplier), into fractional diskProvisionPasses, until the disk is fully
    // funded. An empty buffer or a higher-priority action only pauses it. On completion
    // tickQueuedDiskBuild increments disksBuiltTotal, clears the passes and disarms; each disk
    // needs a fresh click (or the replay re-arm). Same shape as disks/disksBuiltTotal/diskBuild above.
    diskBuildQueued: false,
    // True only while diskBuildQueued was armed by normalizePoolMemoryCapacity's own load-time
    // wake-up for a save reloaded mid-Reset-Byte-Foundry-replay (see there) — distinguishes that
    // narrow, still-capped-by-foundryResetCaps case from every other way diskBuildQueued gets armed
    // (a genuine manual provisionDisk click, or the standalone queueDiskBuild), which continue
    // unrestricted regardless of any historical foundryResetCaps entry. tickQueuedDiskBuild is the
    // only reader (see there); every other diskBuildQueued-arming site sets this back to false, and
    // every disarming site clears it too, so it never lingers stale. See docs/DESIGN_HISTORY.md's
    // PR #608 round 5 entry.
    diskBuildQueuedByReplay: false,
    // PERMANENT — { [poolIndex]: bits currently held } in each unlocked pool's own small local
    // buffer (see getPoolBufferCapacity/tickPoolBufferFill). Every bit-costing Storage action for
    // a pool (Provision Disk's build cost, cache fill-from-Memory) spends exclusively from this
    // buffer, never the shared Data Stream Buffer directly — the shared Buffer only ever tops this
    // up, bandwidth-limited, same posture as disks/disksBuiltTotal above.
    poolBuffers: {},
    // PERMANENT — one Data Lake per storage denomination (KB … QB), each holding up to
    // getDataLakeCapacity() units, filled continuously from that denomination's own Storage pool
    // overflow (see tickPoolBufferFill/fillDataLakeBuffer below) rather than from deposited Disks.
    dataLakes: createEmptyDataLakes(),
    poolResetRebuildingCount: 0,
    poolFlushRecovery: null,
    poolResetCount: 0,
    // PERMANENT — like the Byte generator/Disks above, carried over every real Prestige
    // (see purgeGame). Granted by buyBooster (tier 1) below — spending that lake's own banked
    // units — and spent 1 at a time by activateComputeBoost — see the "Byte Foundry Compute Boost"
    // section of layers.js.
    computeCores: 0,
    // PERMANENT — a monotonically-increasing lifetime counter, incremented by
    // latchComputeMergePageIfNeeded (via buyBooster/tickDataLakeAutoConvert) alongside computeCores itself
    // but NEVER decremented by spending (activateComputeBoost) or merging
    // (mergeComputeCoresIntoNode/startComputeCoresMerge) — the actual "CUMULATIVE total of Compute
    // Cores ever earned" computeMergePageUnlocked below needs. computeCores alone can't serve this
    // purpose: a player who spends a Boost before ever holding 8 Cores at once would otherwise
    // never trip the latch, even after having earned well past 8 in total.
    computeCoresEverEarned: 0,
    // PERMANENT — incremented by mergeComputeCoresIntoNode (pre-unlock, instant) or by a completed
    // Core->Node reserve merge (post-unlock — see startComputeCoresMerge/
    // tickAutoMergeCoresIntoNode and issue #321), 8 Cores -> 1 Node either way. Also the input to
    // mergeComputeNodesIntoCluster below.
    computeNodes: 0,
    // PERMANENT, same posture as computeCores/computeNodes above — incremented by
    // mergeComputeNodesIntoCluster (8 Nodes → 1 Cluster), and itself the input to
    // mergeComputeClustersIntoNetwork below. Capped at COMPUTE_ENTITY_CAP like every other
    // compute-ladder entity.
    computeClusters: 0,
    // PERMANENT — incremented by mergeComputeClustersIntoNetwork (8 Clusters → 1 Network), and
    // itself the input to mergeComputeNetworksIntoGrid below.
    computeNetworks: 0,
    // PERMANENT — incremented by mergeComputeNetworksIntoGrid (8 Networks → 1 Grid), and itself the
    // input to mergeComputeGridsIntoFabric below.
    computeGrids: 0,
    // PERMANENT — incremented by mergeComputeGridsIntoFabric (8 Grids → 1 Fabric), and itself the
    // input to mergeComputeFabricsIntoCloud below.
    computeFabrics: 0,
    // PERMANENT — incremented by mergeComputeFabricsIntoCloud (8 Fabrics → 1 Cloud), and itself the
    // input to mergeComputeCloudsIntoDatacenter below.
    computeClouds: 0,
    // PERMANENT — incremented by mergeComputeCloudsIntoDatacenter (8 Clouds → 1 Datacenter), and
    // itself the input to mergeComputeDatacentersIntoSupercomputer below.
    computeDatacenters: 0,
    // PERMANENT — incremented by mergeComputeDatacentersIntoSupercomputer (8 Datacenters → 1
    // Supercomputer), and itself the input to mergeComputeSupercomputersIntoMegacomputer below.
    computeSupercomputers: 0,
    // PERMANENT — incremented by mergeComputeSupercomputersIntoMegacomputer (8 Supercomputers → 1
    // Megacomputer). The top of the merge chain today; nothing consumes a Megacomputer yet (see
    // issue #280's "Out of scope").
    computeMegacomputers: 0,
    // PERMANENT, one-time reveal latch for ComputePage — analogous in spirit to
    // intro.mainGameUnlocked's own "first time" latch, but never re-checked once true (see
    // latchComputeMergePageIfNeeded, the only place this ever flips). Gated on
    // computeCoresEverEarned (above) reaching COMPUTE_CORES_PER_NODE (8), not the current live
    // computeCores balance — merging Nodes back down, or spending Cores on a Boost (even before
    // ever holding 8 at once), must never prevent or re-hide the page once earned.
    computeMergePageUnlocked: false,
    // PERMANENT — each flips true once its boundary's first COMPUTE_ENTITY_CAP (10) manual charges have
    // filled chargerUnlockProgress (see getChargerUnlockProgress), or — legacy route kept for saves
    // already holding them — via enableAutoMergeNodesIntoCluster etc. by sacrificing 10 of the output. Once set, tickGame also
    // auto-fires that specific 8-for-1 merge whenever its input entity is completely full (10, not
    // the manual button's own 8 — automation only ever mops up an entity the player let cap out,
    // never preempting a more efficient manual merge at 8). The manual merge button stays available
    // either way. See tickAutoMerge/enableAutoMerge further down this file.
    chargerUnlockProgress: {},
    autoMergeCoresIntoNode: false,
    autoMergeNodesIntoCluster: false,
    autoMergeClustersIntoNetwork: false,
    autoMergeNetworksIntoGrid: false,
    autoMergeGridsIntoFabric: false,
    autoMergeFabricsIntoCloud: false,
    autoMergeCloudsIntoDatacenter: false,
    autoMergeDatacentersIntoSupercomputer: false,
    autoMergeSupercomputersIntoMegacomputer: false,
    // PERMANENT — one countdown field per tier boundary (Core→Node through
    // Supercomputer→Megacomputer), 0 while idle, counting down from that boundary's duration
    // (snapshotted from getComputeMergeDurationSeconds at merge start — 8 normal-disk fills of the
    // input tier's own pool) while a reserve merge is in flight (see issue #321 /
    // #377 — "Byte Foundry Compute reserve-merge timers" in layers.js). Only ever non-zero once
    // that boundary's own autoMerge* flag above is true — merging stays the old-style instant
    // action until then. Carried through a real Prestige unchanged, same permanence class as the
    // entity counts these merges spend/produce — an in-progress merge simply keeps counting down
    // seamlessly across the cycle boundary rather than losing its already-committed tokens.
    computeCoresMergeRemainingSeconds: 0,
    computeNodesMergeRemainingSeconds: 0,
    computeClustersMergeRemainingSeconds: 0,
    computeNetworksMergeRemainingSeconds: 0,
    computeGridsMergeRemainingSeconds: 0,
    computeFabricsMergeRemainingSeconds: 0,
    computeCloudsMergeRemainingSeconds: 0,
    computeDatacentersMergeRemainingSeconds: 0,
    computeSupercomputersMergeRemainingSeconds: 0,
    // Manual Charge in progress per merge boundary (#1033): { [boundaryIndex]: seconds elapsed }; absent = idle.
    // RUN-scoped: Purge/Reboot/Reformat drop it (nothing is spent until the merge).
    computeChargeSeconds: {},
    // PERMANENT — preset a Sprint reward booster uses when it is spent at once (spendComputeEntity). Auto Boost itself
    // always uses LOGIN_AUTO_BOOST_PRESET (applyLoginAutoBoost). One of COMPUTE_BOOST_PRESETS' keys; defaults to
    // 'standard'. Player-selectable on Firmware; carried through Prestige like other Compute QoL prefs.
    computeAutoBoostType: 'standard',
    // Pause/resume preference for the login Auto Boost (applyLoginAutoBoost); default on. Permanent.
    computeAutoBoostEnabled: true,
    // NOT permanent — resets to {} on every real Prestige (unlike computeCores/computeNodes themselves), but
    // carried through untouched by Scale Up/Overclock. Active Compute Boost lanes, one per COMPUTE_BOOST_PRESETS
    // key: { [boostType]: { queue: [tierIndex, …], remainingSeconds } } — see "Compute Boosts" below.
    computeBoosts: {},
    // NOT permanent — resets to 0 on every real Prestige/Era ascension/Reset Byte Foundry (falls
    // out of the intro object entirely, same posture as computeBoosts), but carried through
    // untouched by Scale Up/Overclock like the rest of intro. The Data Stream's own decaying tap
    // bonus (see FILL_MULTIPLIER_TAP_BONUS_PERCENT/tickFillMultiplierDecay/getDataStreamTapMultiplier
    // in engine.js) — speeds the stream's upgrade drains; added to by tapIntroBit once Storage pools are revealed at 1 KiB, decays back
    // toward 0 at FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND per second.
    dataStreamTapBonusPercent: 0,
    // NOT permanent, same reset posture as dataStreamTapBonusPercent above — { [poolIndex]: decaying
    // tap bonus percent } for each pool (see tapPoolBuffer/getPoolTapMultiplier in engine.js) — speeds
    // that pool's refill and consumers. Missing/zero entries are equivalent to "no bonus."
    poolTapBonusPercents: {},
  },
})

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

// Total cost of a bulk purchase: the fixed per-unit price (see getTierCost, independent of
// blockSize) times however many units the purchase is capped to (see getTierBulkQuantity) — so
// buying an entire level (requestedQuantity >= blockSize) costs per-unit price * blockSize, the
// level's total price at the block size in effect right now.
export const getTierQuantityCost = (tier, level, blockSize, levelProgress, requestedQuantity) =>
  getTierCost(tier, level) * getTierBulkQuantity(blockSize, levelProgress, requestedQuantity)

// How many units are actually affordable: capped by the level boundary (getTierBulkQuantity)
// and further capped by what `spendable` can pay for at the flat per-unit price. This is what
// buyTierQuantity will actually purchase (it stops as soon as a unit becomes unaffordable), so
// UI previews should use this rather than getTierBulkQuantity alone.
export const getTierAffordableQuantity = (tier, level, blockSize, levelProgress, spendable, requestedQuantity) => {
  const blockCapped = getTierBulkQuantity(blockSize, levelProgress, requestedQuantity)
  const unitCost = getTierCost(tier, level)
  if (unitCost <= 0) return blockCapped
  return Math.min(blockCapped, Math.floor(clampNonNegative(spendable) / unitCost))
}

// Per-tier base cost for the tickspeed multiplier ladder (see getTickspeedMultiplierCost below):
// 10^10 for the first tier (index 0), decreasing by a power of ten per subsequent tier — 10^9,
// 10^8, … 10^1 for the 10th/last tier (index 9). An out-of-range index is clamped to the valid
// range rather than throwing.
export const getTickspeedMultiplierBaseCost = tierIndex => {
  const clampedIndex = Math.min(TIER_DEFINITIONS.length - 1, Math.max(0, tierIndex))
  return 10 ** (TICKSPEED_MULTIPLIER_BASE_EXPONENT - clampedIndex)
}

// Resource cost to reach tickspeed multiplier level `targetLevel` on a tier, paid in that tier's
// own resource: the tier's base cost (see getTickspeedMultiplierBaseCost) raised to
// (targetLevel - 1) — level 1 (the free baseline every tier already starts at) costs base^0 = 1,
// never actually charged; the first real purchase (level 1 → 2) costs exactly the base cost
// itself (base^1); each level after that multiplies the cost by another factor of the base
// (base^2, base^3, …) — e.g. the 2nd tier's (index 1, base 10^9) level-4 cost is (10^9)^3 = 10^27.
export const getTickspeedMultiplierCost = (tierId, targetLevel) => {
  const tierIndex = Math.max(0, (TIER_INDEX_BY_ID[tierId] ?? -1))
  return getTickspeedMultiplierBaseCost(tierIndex) ** Math.max(0, clampNonNegative(targetLevel) - 1)
}

// What buyTickspeedMultiplier actually spends to reach `targetLevel`: the full getTickspeedMultiplierCost (every tier).
export const getTickspeedMultiplierSpend = (tierId, targetLevel) => {
  const cost = getTickspeedMultiplierCost(tierId, targetLevel)
  return cost
}

// Owned count buyTickspeedMultiplier requires before buying `targetLevel`: the requirement itself,
// and at least spend + 1 so a purchase never drains the tier to 0 generators — except the last tier (QB), which may
// spend down to exactly 0 (it is bought with Bits and top of the ladder; a manual Restage at 0 QB then earns 'quettaSpent' — see restageManually).
export const getTickspeedMultiplierRequirement = (tierId, targetLevel) =>
  Math.max(getTickspeedMultiplierCost(tierId, targetLevel), getTickspeedMultiplierSpend(tierId, targetLevel) + (tierId === getLastTierId() ? 0 : 1))

// Historical PP-cost formula — a tier's autobuyer no longer costs PP to unlock at all; it unlocks
// automatically at a prestige-count milestone instead (see getAutobuyerUnlockMilestone/
// applyAutobuyerMilestones below and "Autobuyer unlock" in CLAUDE.md). Kept only as the pricing
// price scale of PP purchases: 1 PP-equivalent for the first tier, up through 10 for
// the 10th/last tier.
export const getAutobuyerUnlockCost = tierId => {
  const tierIndex = Math.max(0, (TIER_INDEX_BY_ID[tierId] ?? -1))
  return AUTOBUYER_UNLOCK_BASE_COST * (tierIndex + 1)
}

// Number of purges required before a tier's unit-buying autobuyer unlocks automatically (see
// applyAutobuyerMilestones) — no PP cost at all: the nth tier unlocks after the nth Purge.
export const getAutobuyerUnlockMilestone = tierId => {
  const tierIndex = Math.max(0, (TIER_INDEX_BY_ID[tierId] ?? -1))
  return AUTOBUYER_UNLOCK_MILESTONE_START + tierIndex * AUTOBUYER_UNLOCK_MILESTONE_STEP
}

// Number of purges required before a tier's own tickspeed autobuyer unlocks automatically (see
// applyAutobuyerMilestones) — Purge n + 10 for the nth tier (11 for tier01 … 20 for tier10). Also no PP cost.
export const getTierTickspeedAutobuyerMilestone = tierId => {
  const tierIndex = Math.max(0, (TIER_INDEX_BY_ID[tierId] ?? -1))
  return TIER_TICKSPEED_AUTOBUYER_MILESTONE_START + tierIndex * TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP
}

// Auto-unlocks every tier's autobuyer/tier-tickspeed-autobuyer whose milestone (see
// getAutobuyerUnlockMilestone/getTierTickspeedAutobuyerMilestone) is met by state.purge.count —
// called from purgeGame right after count is incremented. Never revokes an
// already-unlocked tier and returns the same state reference if nothing newly qualifies, matching
// every other engine function's no-op convention — safe to call as often as needed since
// purge.count only ever grows.
export const applyAutobuyerMilestones = state => {
  const count = clampNonNegative(state.purge?.count ?? 0)
  let changed = false
  const nextAutobuyers = { ...state.autobuyers }
  const nextTierTickspeedAutobuyer = { ...state.tierTickspeedAutobuyer }
  TIER_DEFINITIONS.forEach(tier => {
    if ((nextAutobuyers[tier.id] ?? null) === null && count >= getAutobuyerUnlockMilestone(tier.id)) {
      nextAutobuyers[tier.id] = 1
      changed = true
    }
    if (!nextTierTickspeedAutobuyer[tier.id] && count >= getTierTickspeedAutobuyerMilestone(tier.id)) {
      nextTierTickspeedAutobuyer[tier.id] = true
      changed = true
    }
  })
  const globals = {}
  if (!state.autoGlobalTickspeed && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.speedUp) globals.autoGlobalTickspeed = true
  if (!state.autoXpTickspeed && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.restage) globals.autoXpTickspeed = true
  if (!state.autoScaleUp && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.scaleUp) globals.autoScaleUp = true
  if (!state.autoOverclock && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.overclock) globals.autoOverclock = true
  if ((state.autoPurge ?? null) === null && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.purge) globals.autoPurge = 1
  if (!changed && Object.keys(globals).length === 0) return state
  return { ...state, ...globals, autobuyers: nextAutobuyers, tierTickspeedAutobuyer: nextTierTickspeedAutobuyer }
}

// The speed multiplier from a tier's tickspeed multiplier level: level 1 (the free baseline every
// tier starts at) is ×1 — no bonus — and each level after that speeds up this tier's own delivery
// frequency by another TICKSPEED_PRODUCTION_STEP (10%): level 2 = ×1.1, level 3 = ×1.21, … Divided
// into getEffectiveTierTickSpeedSeconds's effective period rather than multiplied into a
// production credit, so it changes how *often* a batch lands, not how big one is (see "Tickspeed
// multiplier" in CLAUDE.md). This is the exact formula that used to drive autobuyer
// purchase-attempt frequency before that effect moved off autobuyers entirely — the tickspeed
// multiplier button has no effect on how often the autobuyer attempts a purchase (see the flat
// rate used in tickGame below). `null` (tier has no autobuyer at all — never unlocked) is treated
// as level 1 (no bonus), same defensive convention used elsewhere in this file.
export const getTickspeedProductionMultiplier = (level, step = TICKSPEED_PRODUCTION_STEP) =>
  (1 + step) ** clampNonNegative((level ?? 1) - 1)

// Keep seeded runs on their existing tuning. Normal Factory uses the 1,000 B ladder
// until the home save earns Megahertz myth, which permanently restores a 10 B start.
const isIsolatedAccelerateRun = state => Boolean(state.runLevers || getActiveChallenge(state))
export const getGlobalTickspeedMultiplierCost = state => {
  const base = isIsolatedAccelerateRun(state) || isAchievementEarned(state, 'megahertzMyth')
    ? ACCELERATE_REWARDED_START_COST_BYTES
    : ACCELERATE_START_COST_BYTES
  return base * 10 ** clampNonNegative(state.globalTickspeedMultiplier)
}
export const getGlobalTickspeedMultiplierCostBits = state => getGlobalTickspeedMultiplierCost(state) * BITS_PER_BYTE

export const isGlobalTickspeedAffordable = state =>
  (state.resources?.[MONEY_ID] ?? 0) >= getGlobalTickspeedMultiplierCostBits(state)

const atAccelerateRevealBalance = state =>
  (state.resources?.[MONEY_ID] ?? 0) >= ACCELERATE_START_COST_BYTES * BITS_PER_BYTE

export const isGlobalTickspeedMultiplierUnlocked = state => {
  if ((state.globalTickspeedMultiplier ?? null) !== null) return true
  if (isIsolatedAccelerateRun(state)) return (state.purchaseLevels?.tier01 ?? 1) >= 2
  return atAccelerateRevealBalance(state) || state.guides?.accelerateRevealed === true ||
    Boolean(state.guides?.seen?.accelerate) || isAchievementEarned(state, 'tickTock') ||
    isAchievementEarned(state, 'megahertzMyth') || getLifetimePurges(state) > 0 || (state.era?.count ?? 0) > 0
}

export const latchAccelerateReveal = state =>
  state.guides?.accelerateRevealed === true || isIsolatedAccelerateRun(state) || !isGlobalTickspeedMultiplierUnlocked(state)
    ? state
    : { ...state, guides: { ...state.guides, accelerateRevealed: true } }

// The speed multiplier every tier gets from Speed Up. Every level compounds the same base
// production step, scaled by the permanent Overclock multiplier.
export const getGlobalTickspeedProductionMultiplier = (level, overclockLevel = 0, tuning = 0) => {
  const lvl = clampNonNegative(level ?? 0)
  const step = GLOBAL_TICKSPEED_PRODUCTION_STEP * getOverclockMultiplier(overclockLevel, tuning)
  return (1 + step) ** lvl
}

// Whether the separate Restage upgrade for the last tier (shown beside Scale Up — see
// getLastTierXpTickspeedMultiplier/consumeXpForLastTierTickspeed) is available — a live
// check for the first Scale Up OF THE FINAL TIER (scaleUpTierCounts[last] >= 1). Simply revealing
// the final tier is not enough. With TIER_DEFINITIONS.length tiers this is exactly the run's
// TIER_DEFINITIONS.length-th (10th) Scale Up (scaleUpCount >= 10) — the intended "first Restage
// after 10 Scale Ups" rule (maintainer-confirmed). Deliberately live, not a permanent latch: Overclock/Prestige reset
// scaleUpTierCounts back to 0 (and also reset lastTierXpConsumed/purge.xp to 0 — see
// overclockGame/purgeGame), hiding the upgrade again — re-Scaling-Up to the final tier re-engages it, from the fresh (0)
// lastTierXpConsumed baseline a Prestige/Overclock left behind.
export const isLastTierTickspeedXpUnlocked = state => (state.scaleUpTierCounts?.[getEffectiveLastTier(state).id] ?? 0) >= 1

export const hasPurchasedRestageTier = state => getTierPurchasedCount(state, getEffectiveLastTier(state).id) > 0

// The last tier's own tickspeed multiplier once XP-funded (see isLastTierTickspeedXpUnlocked) —
// compounds LAST_TIER_XP_TICKSPEED_STEP (1%) per cumulative XP ever consumed via
// consumeXpForLastTierTickspeed, matching the same multiplicative form every other tier's own
// (1 + TICKSPEED_PRODUCTION_STEP)^(level-1) tickspeed multiplier uses — e.g. 37 XP consumed =
// 1.01^37 ≈ ×1.446, not a flat +37%.
export const getLastTierXpTickspeedMultiplier = xpConsumed =>
  (1 + LAST_TIER_XP_TICKSPEED_STEP) ** clampNonNegative(xpConsumed)

// The minimum amount a single consumeXpForLastTierTickspeed call may spend: at least
// LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT (10%) of the XP already consumed this way, so
// each further investment must be a meaningfully larger commitment than the last one — floored at
// LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR (1) since the percentage term alone is 0 before any
// XP has ever been consumed this way.
export const getLastTierXpTickspeedMinConsumption = xpConsumed => Math.max(
  LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR,
  Math.ceil(LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT * clampNonNegative(xpConsumed))
)

// This permanent 1 PP purchase adds 10% of base Factory production per completed Purge.
export const getPrestigeProductionMultiplier = (purgeCount, unlocked = true) =>
  unlocked ? 1 + PRESTIGE_SPEED_BONUS_PER_PURGE * clampNonNegative(purgeCount) : 1

export const isPrestigeSpeedBonusUnlocked = state => Boolean(state.prestigeSpeedBonusUnlocked)

// One-time PP unlock (PRESTIGE_SPEED_BONUS_UNLOCK_COST). Permanent; not blocked by production freeze.
export const buyPrestigeSpeedBonus = state => {
  if (state.prestigeSpeedBonusUnlocked) return state
  if (clampNonNegative(state.purge.points) < PRESTIGE_SPEED_BONUS_UNLOCK_COST) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - PRESTIGE_SPEED_BONUS_UNLOCK_COST },
    prestigeSpeedBonusUnlocked: true,
  }
}

// Playtime bonus: +PLAYTIME_BONUS_PER_HOUR (1%) per hour of active play once unlocked.
export const getPlaytimeProductionMultiplier = state =>
  state.playtimeBonusUnlocked
    ? 1 + PLAYTIME_BONUS_PER_HOUR * (clampNonNegative(state.activePlaySeconds ?? 0) / 3600)
    : 1

// One-time PP unlock (PLAYTIME_BONUS_UNLOCK_COST). Permanent; not blocked by production freeze.
export const buyPlaytimeBonus = state => {
  if (state.playtimeBonusUnlocked) return state
  if (clampNonNegative(state.purge.points) < PLAYTIME_BONUS_UNLOCK_COST) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - PLAYTIME_BONUS_UNLOCK_COST },
    playtimeBonusUnlocked: true,
  }
}

// One-time PP unlock (CACHE_WARM_UNLOCK_COST) of Cache Warm. Permanent; not blocked by production freeze.
export const buyCacheWarm = state => {
  if (state.cacheWarmUnlocked) return state
  if (clampNonNegative(state.purge.points) < CACHE_WARM_UNLOCK_COST) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  return applyCacheWarm({
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - CACHE_WARM_UNLOCK_COST },
    cacheWarmUnlocked: true,
  })
}

const isIsolatedFactoryRun = state => Boolean(getActiveChallenge(state) || state.runLevers || state.runPeaks)

export const canBuyAutobuyerJumpStart = state => state.autobuyerJumpStartUnlocked !== true
  && !isIsolatedFactoryRun(state) && clampNonNegative(state.purge?.points) >= AUTOBUYER_JUMP_START_COST

export const buyAutobuyerJumpStart = state => {
  if (!canBuyAutobuyerJumpStart(state)) return state
  const next = latchComputeFlopsPageUnlocked(state)
  return {
    ...next,
    purge: { ...next.purge, points: next.purge.points - AUTOBUYER_JUMP_START_COST },
    autobuyerJumpStartUnlocked: true,
  }
}

const effectiveFactoryTuning = (state, key) => isIsolatedFactoryRun(state) ? 0 : getFactoryTuningLevel(state, key)

export const canBuyFactoryTuning = (state, key) => {
  const cost = getFactoryTuningCost(state, key)
  return cost !== null && !isIsolatedFactoryRun(state)
    && (clampNonNegative(state.purge?.count) > 0 || clampNonNegative(state.era?.count) > 0)
    && clampNonNegative(state.purge?.points) >= cost
}

export const buyFactoryTuning = key => state => {
  if (!canBuyFactoryTuning(state, key)) return state
  const next = latchComputeFlopsPageUnlocked(state)
  return {
    ...next,
    purge: { ...next.purge, points: next.purge.points - getFactoryTuningCost(state, key) },
    factoryTuning: { ...normalizeFactoryTuning(state), [key]: getFactoryTuningLevel(state, key) + 1 },
  }
}

export const getScaleUpTunedBase = level => SCALE_UP_MULTIPLIER_BASE + 0.5 * normalizeFactoryTuningLevel('scaleUp', level)
// Price steps add 1% to the bonus each time. Integer hundredths keep the purchased cap exact.
export const getOverclockTunedBase = level =>
  (Math.round((1 + OVERCLOCK_MULTIPLIER_STEP) * 100) + normalizeFactoryTuningLevel('overclock', level)) / 100

export const SCALE_UP_HEAD_START_MAX = 10
export const getScaleUpHeadStartLevel = state =>
  Math.min(SCALE_UP_HEAD_START_MAX, Math.floor(clampNonNegative(state?.scaleUpHeadStartLevel ?? 0)))

export const getScaleUpHeadStartCost = state => {
  const level = getScaleUpHeadStartLevel(state)
  return level < SCALE_UP_HEAD_START_MAX ? SCALE_UP_HEAD_START_BASE_COST * 10 ** level : null
}

export const canBuyScaleUpHeadStart = state => {
  const cost = getScaleUpHeadStartCost(state)
  return cost !== null && clampNonNegative(state.purge?.points) >= cost && !isIsolatedFactoryRun(state)
}

export const buyScaleUpHeadStart = state => {
  if (!canBuyScaleUpHeadStart(state)) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - getScaleUpHeadStartCost(state) },
    scaleUpHeadStartLevel: getScaleUpHeadStartLevel(state) + 1,
  }
}

const applyScaleUpHeadStart = state => {
  const level = getScaleUpHeadStartLevel(state)
  if (!level || isIsolatedFactoryRun(state)) return state
  let progress = state
  for (let i = 0; i < level; i++) progress = { ...progress, ...advanceScaleUpProgress(progress) }
  return {
    ...progress,
    guides: { ...progress.guides, scaleUpRevealed: true },
  }
}

// The reset builder can drop event-only markers, so check the pre-reset state too.
const startFactoryLadder = (state, before) =>
  applyCacheWarm(before?.runLevers || before?.runPeaks ? state : applyScaleUpHeadStart(state))

export const isPurgeDividendRevealed = state =>
  (state.purge?.dividend?.level ?? 0) >= 1 || getLifetimePurges(state) >= PURGE_DIVIDEND_UNLOCK_PURGES

export const applyPurgeDividendMilestone = state => {
  if (state.runLevers || state.runPeaks || (state.purge?.dividend?.level ?? 0) >= 1 ||
      getLifetimePurges(state) < PURGE_DIVIDEND_UNLOCK_PURGES) return state
  return { ...state, purge: { ...state.purge, dividend: { ...sanitizePurgeDividend(state.purge?.dividend), level: 1 } } }
}

export const canBuyPurgeDividend = state => {
  const cost = getPurgeDividendNextCost(state.purge?.dividend)
  return cost !== null && (state.purge?.points ?? 0) >= cost && !isIsolatedFactoryRun(state)
}

export const buyPurgeDividend = state => {
  if (!canBuyPurgeDividend(state)) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  const dividend = latched.purge.dividend ?? sanitizePurgeDividend(null)
  return {
    ...latched,
    purge: {
      ...latched.purge,
      points: latched.purge.points - getPurgeDividendNextCost(dividend),
      dividend: { ...dividend, level: dividend.level + 1 },
    },
  }
}

// Cache Warm's target: the tier of the highest Storage pool being filled — the highest pool live by Data
// Stream Capacity (getVisibleStoragePoolCount; its staging buffer fills whether or not it has any disks
// yet), pool N ↔ tier N. Independent of the disk-unlock chain: an earlier pool may still be incomplete.
export const getCacheWarmTier = state =>
  TIER_DEFINITIONS[Math.min(TIER_DEFINITIONS.length, Math.max(1, getVisibleStoragePoolCount(state))) - 1]

// Cache Warm: completes that tier's level 1 for free (no Bits spent) — the remaining units of the
// level are credited as owned/purchased (which also reveals the tier) and it moves to level 2. Runs
// after every reset that wipes owned tiers outside a challenge (purgeGame, exitChallenge, restartPurge, eraGame,
// scaleUpGame, overclockGame) and once on purchase; a no-op without the unlock, inside a challenge, or once the tier is already past level 1.
export const applyCacheWarm = state => {
  if (!state.cacheWarmUnlocked || getActiveChallenge(state)) return state
  const tierId = getCacheWarmTier(state).id
  if ((state.purchaseLevels?.[tierId] ?? 1) > 1) return state
  const remaining = Math.max(0, getPurchaseBlockSize(state) - (state.purchaseLevelProgress?.[tierId] ?? 0))
  const result = {
    ...state,
    resources: { ...state.resources, [tierId]: (state.resources[tierId] ?? 0) + remaining },
    owned: { ...state.owned, [tierId]: (state.owned[tierId] ?? 0) + remaining },
    purchased: { ...state.purchased, [tierId]: getTierPurchasedCount(state, tierId) + remaining },
    purchaseLevels: { ...state.purchaseLevels, [tierId]: 2 },
    purchaseLevelProgress: { ...state.purchaseLevelProgress, [tierId]: 0 },
  }
  return recordTierMissionUse(state, result, tierId)
}

// --- Sleep mode cap --- how much real absence offline progress simulates: SLEEP_MODE_BASE_CAP_SECONDS
// (4h) + SLEEP_MODE_CAP_STEP_SECONDS (4h) per level, reaching MAX_OFFLINE_SECONDS (24h) at the last level.
export const SLEEP_MODE_CAP_MAX_LEVEL = SLEEP_MODE_CAP_UPGRADE_COSTS.length
export const getSleepModeCapLevel = state =>
  Math.min(SLEEP_MODE_CAP_MAX_LEVEL, Math.floor(clampNonNegative(state?.sleepModeCapLevel ?? 0)))
export const getMaxOfflineSeconds = state =>
  Math.min(MAX_OFFLINE_SECONDS, SLEEP_MODE_BASE_CAP_SECONDS + SLEEP_MODE_CAP_STEP_SECONDS * getSleepModeCapLevel(state))
// True when the Sleep mode cap upgrade row is revealed (Firmware gates it behind the first Purge/Reboot)
// and a further level can still be bought — the only case the offline notice may point at it.
export const isSleepModeCapRaisable = state =>
  ((state?.purge?.count ?? 0) >= 1 || (state?.era?.count ?? 0) >= 1)
  && getSleepModeCapLevel(state) < SLEEP_MODE_CAP_MAX_LEVEL
// PP cost of the next level, or null once maxed.
export const getSleepModeCapUpgradeCost = level => SLEEP_MODE_CAP_UPGRADE_COSTS[level] ?? null

// Buys the next Sleep mode cap level. Permanent; not blocked by production freeze.
export const buySleepModeCapUpgrade = state => {
  const level = getSleepModeCapLevel(state)
  const cost = getSleepModeCapUpgradeCost(level)
  if (cost === null || clampNonNegative(state.purge.points) < cost) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - cost },
    sleepModeCapLevel: level + 1,
  }
}

// Called only by the live tick loop while the document is visible — never by offline/background
// catch-up, and never by hidden-tab ticks — so simulated and unattended time don't count as active play.
export const addActivePlaySeconds = seconds => state => ({
  ...state,
  activePlaySeconds: clampNonNegative(state.activePlaySeconds ?? 0) + clampNonNegative(seconds),
})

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

const tickComputeFlopsAutobuyers = elapsedSeconds => state => {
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

const buildEraIntroReset = (state, initial) => {
  const prev = state.intro ?? {}
  const byteCreated = Boolean(prev.byteCreated)
  return {
    ...initial.intro,
    byteCreated,
    foundrySpeedSelection: state.intro?.foundrySpeedSelection ?? null,
    poolFoundrySpeedSelections: state.intro?.poolFoundrySpeedSelections ?? {},
    foundrySpeedSavedAtMs: state.intro?.foundrySpeedSavedAtMs ?? null,
    foundrySpeedPracticeScope: state.intro?.foundrySpeedPracticeScope ?? null,
    bits: 0,
    // PERMANENT, like computeMergePageUnlocked below — once the main game has ever been revealed,
    // Era ascension (a much bigger reset than an ordinary Prestige) still never re-gates it. See
    // latchMainGameUnlocked.
    mainGameUnlocked: state.intro?.mainGameUnlocked ?? initial.intro.mainGameUnlocked,
    // Achieved pool exponent boosts survive the much larger Reboot, like achievements themselves.
    poolExponentBonuses: { ...(state.intro?.poolExponentBonuses ?? {}) },
    // Earned Bitrate gain survives every reset (a missing value keeps meaning full pace).
    bitrateGainLevel: state.intro?.bitrateGainLevel,
    // Like Reformat, remember the unlocked ladder and the best replay targets, even
    // if Reboot interrupts a previous replay. Only targets survive, not live assets.
    unlockedDiskSteps: getUnlockedDiskSteps(prev),
    foundryResetCaps: mergeFoundryUpgradeCaps(prev.foundryResetCaps, captureFoundryUpgradeCaps(prev)),
    chargerUnlockProgress: { ...(state.intro?.chargerUnlockProgress ?? {}) },
    autoMergeCoresIntoNode: state.intro?.autoMergeCoresIntoNode ?? initial.intro.autoMergeCoresIntoNode,
    autoMergeNodesIntoCluster: state.intro?.autoMergeNodesIntoCluster ?? initial.intro.autoMergeNodesIntoCluster,
    autoMergeClustersIntoNetwork: state.intro?.autoMergeClustersIntoNetwork ?? initial.intro.autoMergeClustersIntoNetwork,
    autoMergeNetworksIntoGrid: state.intro?.autoMergeNetworksIntoGrid ?? initial.intro.autoMergeNetworksIntoGrid,
    autoMergeGridsIntoFabric: state.intro?.autoMergeGridsIntoFabric ?? initial.intro.autoMergeGridsIntoFabric,
    autoMergeFabricsIntoCloud: state.intro?.autoMergeFabricsIntoCloud ?? initial.intro.autoMergeFabricsIntoCloud,
    autoMergeCloudsIntoDatacenter: state.intro?.autoMergeCloudsIntoDatacenter ?? initial.intro.autoMergeCloudsIntoDatacenter,
    autoMergeDatacentersIntoSupercomputer: state.intro?.autoMergeDatacentersIntoSupercomputer ?? initial.intro.autoMergeDatacentersIntoSupercomputer,
    autoMergeSupercomputersIntoMegacomputer: state.intro?.autoMergeSupercomputersIntoMegacomputer ?? initial.intro.autoMergeSupercomputersIntoMegacomputer,
    computeMergePageUnlocked: state.intro?.computeMergePageUnlocked ?? initial.intro.computeMergePageUnlocked,
    computeAutoBoostType: state.intro?.computeAutoBoostType ?? initial.intro.computeAutoBoostType,
    computeAutoBoostEnabled: state.intro?.computeAutoBoostEnabled ?? initial.intro.computeAutoBoostEnabled,
  }
}

// --- Achievements (epic #1046) ---------------------------------------------------------------------
// Compute ladder state fields in order (Cell → Fusion).
const COMPUTE_LADDER_FIELDS = ['computeCores', 'computeNodes', 'computeClusters', 'computeNetworks', 'computeGrids', 'computeFabrics', 'computeClouds', 'computeDatacenters', 'computeSupercomputers', 'computeMegacomputers']
// Lifetime Purges: the counter survives Reboot; `purge.count` is per-Reboot, so the larger of the two also seeds saves
// that predate the counter.
export const getLifetimePurges = state => Math.max(state.achievements?.counters?.purges ?? 0, state.purge?.count ?? 0)

// Presentation-only history: credit successful main-game actions, not navigation, guide views,
// challenge play, or Scale Up Head Start. No counter needs to grow beyond the last guided use.
export const MISSION_USE_LIMIT = 10
export const isMissionUseKey = id => id === 'scaleUp' || id === 'overclock'
  || (/^unlock:tier\d{2}$/.test(id) && (TIER_INDEX_BY_ID[id.slice(7)] ?? 0) > 0)
export const getMissionUses = (state, id) => {
  const saved = state.guides?.missionUses?.[id]
  // Legacy shown/done flags don't prove any completed uses.
  return Number.isSafeInteger(saved) ? Math.min(MISSION_USE_LIMIT, Math.max(0, saved)) : 0
}
const recordMissionUse = (state, id) => {
  if (!state.intro?.mainGameUnlocked || getActiveChallenge(state)) return state
  const uses = getMissionUses(state, id)
  if (uses >= MISSION_USE_LIMIT) return state
  return { ...state, guides: { ...state.guides, missionUses: { ...state.guides?.missionUses, [id]: uses + 1 } } }
}
const recordTierVisibilityTransition = (before, after, tierId) => {
  const tier = TIER_BY_ID[tierId]
  if ((TIER_INDEX_BY_ID[tierId] ?? 0) === 0 || isTierUnlocked(before)(tier) || !isTierUnlocked(after)(tier)) return after
  return recordMissionUse(after, `unlock:${tierId}`)
}

const recordTierMissionUse = (before, after, tierId) => {
  const index = TIER_INDEX_BY_ID[tierId]
  if (before === after || index === undefined) return after
  // A disk or level-one cache pull can reveal its own tier on the first unit,
  // even without advancing the full purchase level.
  const next = recordTierVisibilityTransition(before, after, tierId)
  // A completed level can also reveal the successor. Only credit a real
  // visibility transition, not one already opened by that tier's own pull.
  const successor = TIER_DEFINITIONS[index + 1]
  return successor && (before.purchaseLevels?.[tierId] ?? 1) !== (after.purchaseLevels?.[tierId] ?? 1)
    ? recordTierVisibilityTransition(before, next, successor.id) : next
}

export const FIRST_SCALE_UP_REVEAL_LEVELS = 2
export const isScaleUpRevealed = state => state.guides?.scaleUpRevealed === true ||
  Boolean(state.guides?.seen?.scaleUp) ||
  (state.scaleUpCount ?? 0) > 0 || (state.scaleUpTargetTierIndex ?? 0) > 0 ||
  getLifetimePurges(state) > 0 || (state.era?.count ?? 0) > 0 ||
  (state.purchaseLevels?.tier01 ?? 1) > FIRST_SCALE_UP_REVEAL_LEVELS ||
  TIER_DEFINITIONS.some((tier, i) => i > 0 && state.everUnlockedTierIds?.[tier.id] === true)

const latchScaleUpReveal = (state, tierId) => {
  if (tierId !== 'tier01' || state.guides?.scaleUpRevealed === true ||
    (state.purchaseLevels?.tier01 ?? 1) <= FIRST_SCALE_UP_REVEAL_LEVELS) return state
  return { ...state, guides: { ...state.guides, scaleUpRevealed: true } }
}

// Adds `amount` to a lifetime counter (mode 'add'), raises it to at least `amount` ('max') or sets it ('set'), then re-detects. Same state
// reference with the feature off.
const bumpAchievementCounter = (state, key, amount = 1, mode = 'add') => {
  if (!ACHIEVEMENTS_FEATURE.enabled) return state
  const achievements = state.achievements ?? createInitialGameState().achievements
  const current = achievements.counters?.[key] ?? 0
  const value = mode === 'max' ? Math.max(current, amount) : mode === 'set' ? amount : current + amount
  if (value === current && achievements.counters?.[key] !== undefined) return state
  return detectAchievements({ ...state, achievements: { ...achievements, counters: { ...achievements.counters, [key]: value } } })
}
// One bit per Factory tier keeps distinct purchases in the existing lifetime counters.
const getQueueJumpTierMask = state => state.achievements?.counters?.queueJumpTierMask ?? 0
const getQueueJumpTierCount = state => {
  const mask = getQueueJumpTierMask(state)
  return TIER_DEFINITIONS.filter((_, index) => mask & (1 << index)).length
}
const areAllTierAutobuyersUnlocked = state => TIER_DEFINITIONS.every(tier => (state.autobuyers?.[tier.id] ?? null) !== null)
// Distinct Storage pools compacted at least once (permanent `poolExponentBonuses` award map).
export const getCompactedPoolCount = state => getCompactedPoolCountFromIntro(state.intro)
const getCompactedPoolCountFromIntro = intro => {
  // Only real pools count (1..DATA_LAKE_TIER_COUNT) — the award map is persisted JSON a hand edit could pollute.
  let count = 0
  for (let pool = 1; pool <= DATA_LAKE_TIER_COUNT; pool += 1) {
    if (Number(intro?.poolExponentBonuses?.[pool]) >= 1) count += 1
  }
  return count
}
// Reclamation level (0-4) from the same award map the Reclamation achievements read, so its rewards apply immediately
// and work from `intro` alone (the exponent helpers below never see `achievements`).
export const getReclamationLevel = intro => {
  const compacted = getCompactedPoolCountFromIntro(intro)
  return RECLAMATION_POOL_THRESHOLDS.filter(threshold => compacted >= threshold).length
}
// Share of the remaining gap closed by a within-pool step with no Compact Pool upgrade: base 1%, raised by Reclamation I/II.
const getReclamationArrayStepGain = (intro, baseGain) => {
  const earned = RECLAMATION_LEVEL_REWARDS.slice(0, getReclamationLevel(intro)).filter(reward => reward.arrayStepGain)
  return earned.length ? earned.at(-1).arrayStepGain : baseGain
}

// Trials unlock on the first Purge and stay available after a Reboot.
export const isDailyChallengesAvailable = state =>
  DAILY_CHALLENGES_FEATURE.enabled && ((state.purge?.count ?? 0) >= 1 || (state.era?.count ?? 0) >= 1)

// Challenge-group triggers read the persisted challenge record, so a save that already completed challenges earns them on load.
const CHALLENGE_NUMBER = id => Number(String(id).slice(1))
const isChallengeMilestoneMet = (state, condition) => {
  const c = state.challenges ?? {}
  const completed = Object.keys(c.completed ?? {}).filter(id => c.completed[id])
  switch (condition.check) {
    case 'entered': return (c.enteredCount ?? 0) >= 1
    case 'exited': return (c.exitedCount ?? 0) >= 1
    case 'completed': return Boolean(c.completed?.[condition.id])
    case 'completedRange': return Array.from({ length: condition.to - condition.from + 1 }, (_, i) => `F${condition.from + i}`).every(id => c.completed?.[id])
    case 'completedAbove': return completed.some(id => id.startsWith('F') && CHALLENGE_NUMBER(id) > condition.number)
    // Only F5 raises run.refreshes and exit/enter reset it, so the count itself implies the F5 run; earning latches it.
    case 'runRefreshes': return (c.run?.refreshes ?? 0) >= condition.min
    case 'bitRotLoss': return (c.bitRotLosses ?? 0) >= 1
    default: return false
  }
}

export const isAchievementConditionMet = (state, condition) => {
  switch (condition.kind) {
    case 'purgeWait': return (state.purge?.remindMeLaterWait?.seconds ?? 0) > REMIND_ME_LATER_SECONDS
    case 'counter': return (state.achievements?.counters?.[condition.key] ?? 0) >= condition.min
    case 'introCapacity': return (state.intro?.capacity ?? 0) >= condition.minBits
    case 'always': return true
    case 'byteCreated': return Boolean(state.intro?.byteCreated)
    case 'factoryUnlocked': return Boolean(state.intro?.mainGameUnlocked)
    case 'accelerateUnlocked': return isGlobalTickspeedMultiplierUnlocked(state)
    case 'challengesPageUnlocked': return isChallengesPageRevealed(state)
    case 'dailyChallengesUnlocked': return isDailyChallengesAvailable(state)
    case 'buyMaxUnlocked': return isBuyMaxUnlocked(state)
    case 'foundrySpeedUnlocked': return getFoundrySpeedMaximum(state.intro) >= condition.min
    case 'storagePoolMilestone': return Boolean(state.intro?.mainGameUnlocked) || hasStoragePoolCapacity(state)
    case 'tapeDrivesUnlocked': return Object.keys(state.intro?.dataLakes ?? {}).some(tier => (getDataLakeDiskSlotCounts(state, Number(tier))[DATA_LAKE_THOUSAND_SIZE] ?? 0) > 0)
    case 'storageUnlocked': return Boolean(state.intro?.mainGameUnlocked) || isStorageUnlocked(state)
    case 'scaleUpRevealed': return isScaleUpRevealed(state)
    case 'tierPurchased': return (state.purchased?.[condition.tierId] ?? 0) > 0 || (state.purchaseLevels?.[condition.tierId] ?? 1) > 1
    case 'clockSpeedLevel': return (state.globalTickspeedMultiplier ?? 0) >= condition.min
    case 'overclocked': return state.overclockLastClaimCompletedLevels != null
    case 'tierLevel': return (state.purchaseLevels?.[condition.tierId] ?? 1) >= condition.min
    case 'poolsCompacted': return getCompactedPoolCount(state) >= condition.min
    case 'queueJumpTiers': return getQueueJumpTierCount(state) >= condition.min
    case 'lifetimePurges': return getLifetimePurges(state) >= condition.min
    case 'kernelsEarned': return Math.max(state.achievements?.counters?.kernelsEarned ?? 0, state.eons?.balance ?? 0) >= condition.min
    case 'eraCount': return (state.era?.count ?? 0) >= condition.min
    case 'challengeMilestone': return isChallengeMilestoneMet(state, condition)
    case 'doublePpLevel': return (state.prestigeDoublePpLevel ?? 0) >= condition.min
    case 'onePowerPerPp': return getPrestigePowersPerPp(state.prestigeDoublePpLevel ?? 0) <= 1
    case 'googolReached': return (state.resources?.[MONEY_ID] ?? 0) >= PURGE_THRESHOLD || getLifetimePurges(state) > 0 || (state.era?.count ?? 0) > 0
    case 'fastAutoPurge': return (state.autoPurge ?? null) !== null && getAutomationIntervalSeconds(state, 'purge') <= OVERFLOW_MODE_MAX_INTERVAL_SECONDS
    case 'overflowPastGoogol': return (state.achievements?.counters?.overflowPurges ?? 0) >= 1 || (isOverflowModeUnlocked(state) && (state.resources?.[MONEY_ID] ?? 0) >= PURGE_THRESHOLD)
    case 'superCloudOwned': return (state.computeFlops?.owned?.flop10 ?? 0) >= 1
    case 'computeFlopsPageUnlocked': return isComputeFlopsPageRevealed(state)
    // Latches through the permanent Overflow-mode unlock, so spending PP below the Reboot threshold never re-hides it.
    case 'rebootReached': return (state.era?.count ?? 0) > 0 || isEraEligible(state)
    // Display-reveal helpers: earned achievements survive every reset but a full Reset, so they latch progress.
    case 'achievementEarned': return isAchievementEarned(state, condition.id)
    case 'allGlobalAutomations': return Boolean(state.autoGlobalTickspeed && state.autoXpTickspeed && state.autoScaleUp && state.autoOverclock) && (state.autoPurge ?? null) !== null
    case 'secretsEarned': return ACHIEVEMENT_DEFINITIONS.filter(def => def.secret && isAchievementEarned(state, def.id)).length >= condition.min
    // Saves that bought Buy max with PP before it became an achievement are credited with it.
    case 'legacyBuyMax': return Boolean(state.buyMaxUnlocked)
    case 'anyOf': return (condition.conditions ?? []).some(inner => isAchievementConditionMet(state, inner))
    case 'powerPageUnlocked': return isComputeCoreConversionUnlocked(state) || Boolean(state.intro?.computeMergePageUnlocked) || (state.intro?.computeCoresEverEarned ?? 0) > 0 || COMPUTE_LADDER_FIELDS.some(field => (state.intro?.[field] ?? 0) > 0)
    // Entity at ladder index >= fromIndex exists (merges consume the lower entity, so a higher one implies it was built).
    case 'computeEntityBuilt': return COMPUTE_LADDER_FIELDS.slice(condition.fromIndex).some(field => (state.intro?.[field] ?? 0) > 0)
    case 'autobuyers': {
      const unlocked = TIER_DEFINITIONS.map(tier => (state.autobuyers?.[tier.id] ?? null) !== null)
      return condition.mode === 'all' ? unlocked.every(Boolean) : unlocked.some(Boolean)
    }
    default: return false
  }
}

// Current requirement progress for an achievement condition, or null when it is a one-shot event with no
// meaningful partial state (including any threshold of 1). `current` may exceed `target` once met; callers clamp
// for display. Capacity only ever doubles, so its progress counts doublings from the starting Capacity.
export const getAchievementProgress = (state, condition) => {
  // A threshold of 1 is a one-shot event, whatever the condition kind: no partial state to show.
  if (condition.min <= 1) return null
  switch (condition.kind) {
    case 'purgeWait': return { current: state.purge?.remindMeLaterWait?.seconds ?? 0, target: REMIND_ME_LATER_SECONDS }
    case 'counter':
      // maxFirstOverclock is a record of past claims, not live progress (the live level count decides the next claim).
      if (condition.key === 'maxFirstOverclock') return null
      return { current: state.achievements?.counters?.[condition.key] ?? 0, target: condition.min }
    case 'kernelsEarned': return { current: Math.max(state.achievements?.counters?.kernelsEarned ?? 0, state.eons?.balance ?? 0), target: condition.min }
    case 'lifetimePurges': return { current: getLifetimePurges(state), target: condition.min }
    case 'anyOf': {
      for (const inner of condition.conditions ?? []) {
        const progress = getAchievementProgress(state, inner)
        if (progress) return progress
      }
      return null
    }
    case 'clockSpeedLevel': return { current: state.globalTickspeedMultiplier ?? 0, target: condition.min }
    case 'tierLevel': return { current: Math.max(0, (state.purchaseLevels?.[condition.tierId] ?? 1) - 1), target: condition.min - 1 }
    case 'poolsCompacted': return { current: getCompactedPoolCount(state), target: condition.min }
    case 'queueJumpTiers': return { current: getQueueJumpTierCount(state), target: condition.min }
    case 'storageUnlocked':
    case 'storagePoolMilestone': {
      const doublings = capacity => Math.log2(Math.max(capacity, INTRO_STARTING_CAPACITY) / INTRO_STARTING_CAPACITY)
      return { current: Math.floor(doublings(state.intro?.capacity ?? 0)), target: doublings(INTRO_DISK_UNLOCK_CAPACITY) }
    }
    default: return null
  }
}

// The achievement's actual reward (its bonus text), or null when it has none. Stars are score, not a reward.
export const getAchievementReward = def => def.bonus ?? def.shortBonus ?? null
// Very short forms for collapsed rows and toasts (fall back to the long text).
export const getAchievementShortRequirement = def => def.short ?? def.trigger
// The long requirement text is optional; without it the short text is the whole requirement.
export const getAchievementLongRequirement = def => def.trigger ?? def.short
export const getAchievementShortReward = def => def.shortBonus ?? def.bonus ?? null

// Seconds between last-tier credits at `completedLevels`: base period / (1 + log10(levels)), floored at
// LAST_TIER_LEVEL_CREDIT_MIN_PERIOD_SECONDS (10 ms); Infinity with no completed level. Each credit is exactly 1 unit.
export const getLastTierLevelCreditIntervalSeconds = completedLevels =>
  completedLevels >= 1
    ? Math.max(LAST_TIER_LEVEL_CREDIT_MIN_PERIOD_SECONDS, LAST_TIER_LEVEL_CREDIT_BASE_PERIOD_SECONDS / (1 + Math.log10(completedLevels)))
    : Infinity

export const isAchievementEarned = (state, id) => Boolean(state.achievements?.earned?.[id])

// Spoiler gate for the Achievements page: false while a not-yet-earned achievement's requirement and reward
// should stay hidden (its name still shows). Earned → always true. Otherwise its own `reveal` (or, when
// undefined, its group's) must hold, and a later step of an ACHIEVEMENT_SERIES also waits for the previous
// step to be earned. Display-only — detection never reads this.
export const isAchievementRevealed = (state, def) => {
  if (!def || isAchievementEarned(state, def.id)) return true
  const series = ACHIEVEMENT_SERIES_BY_MEMBER[def.id]
  if (series && series.level > 1 && !isAchievementEarned(state, series.members[series.level - 2])) return false
  const reveal = def.reveal !== undefined ? def.reveal : ACHIEVEMENT_GROUPS.find(group => group.id === def.group)?.reveal
  return !reveal || isAchievementConditionMet(state, reveal)
}

// Earns every unearned achievement whose condition now holds. Returns the SAME state when the feature is
// off or nothing new is earned.
export const detectAchievements = state => {
  if (!ACHIEVEMENTS_FEATURE.enabled) return state
  const newly = ACHIEVEMENT_DEFINITIONS.filter(def => !isAchievementEarned(state, def.id) && isAchievementConditionMet(state, def.condition))
  const earned = { ...state.achievements?.earned }
  for (const def of newly) earned[def.id] = true
  const gainLevel = Math.max(Number(state.intro?.bitrateGainLevel) || 0, BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS.filter((_, i) => earned[`bitrateGain${i + 1}`]).length)
  const intro = state.intro && Number.isFinite(state.intro.bitrateGainLevel) && state.intro.bitrateGainLevel !== gainLevel ? { ...state.intro, bitrateGainLevel: gainLevel } : state.intro
  if (newly.length === 0) return intro === state.intro ? state : { ...state, intro }
  return { ...state, intro, achievements: { counters: { pings: 0 }, ...state.achievements, earned } }
}

// Live value of an achievement-reward effect kind (`ACHIEVEMENT_EFFECT_KINDS`): the base, improved by every earned
// definition whose `effect.kind` matches ('min'/'max' keep the best). Derived from `achievements.earned`, never stored.
// Trial runs (`state.runLevers`) and the feature off read the base.
export const getAchievementEffect = (state, kind) => {
  const { base, combine } = ACHIEVEMENT_EFFECT_KINDS[kind]
  if (!ACHIEVEMENTS_FEATURE.enabled || state?.runLevers) return base
  let value = base
  for (const def of ACHIEVEMENT_DEFINITIONS) {
    if (def.effect?.kind !== kind || !isAchievementEarned(state, def.id)) continue
    value = combine === 'min' ? Math.min(value, def.effect.value) : Math.max(value, def.effect.value)
  }
  return value
}

// A group is complete only when every achievement registered in it is earned.
export const getCompletedAchievementGroups = state =>
  ACHIEVEMENT_GROUPS.filter(group => {
    const members = ACHIEVEMENT_DEFINITIONS.filter(def => def.group === group.id)
    return members.length > 0 && members.every(def => isAchievementEarned(state, def.id))
  }).map(group => group.id)

// Stars: 1 per earned achievement (each level of a leveled row counts), plus a completion bonus per fully
// earned group (normally 10% of its stars, rounded up; a group's completionBonusRate can override this). Secret achievements
// earn no stars (fictional reward text only). Derived, never stored.
const ACHIEVEMENT_GROUP_BONUS_RATE = 0.1
export const getAchievementGroupStars = (state, groupId) => {
  const members = ACHIEVEMENT_DEFINITIONS.filter(def => def.group === groupId && !def.platformDependent && !def.secret)
  const earned = members.filter(def => isAchievementEarned(state, def.id)).length
  const complete = members.length > 0 && earned === members.length
  const bonusRate = ACHIEVEMENT_GROUPS.find(group => group.id === groupId)?.completionBonusRate ?? ACHIEVEMENT_GROUP_BONUS_RATE
  const bonusTotal = Math.ceil(members.length * bonusRate)
  return { earned, bonus: complete ? bonusTotal : 0, total: members.length + bonusTotal, complete }
}

export const getAchievementStars = state =>
  ACHIEVEMENT_GROUPS.reduce((sum, group) => {
    const { earned, bonus } = getAchievementGroupStars(state, group.id)
    return sum + earned + bonus
  }, 0)

// Production multiplier from Achievement stars: +ACHIEVEMENT_STAR_PRODUCTION_BONUS (1%) per star, additive (1 + 0.01 × stars).
// ×1 with the feature off.
export const getAchievementProductionMultiplier = state =>
  ACHIEVEMENTS_FEATURE.enabled ? Math.round((1 + ACHIEVEMENT_STAR_PRODUCTION_BONUS * getAchievementStars(state)) * 1e6) / 1e6 : 1

// Main-game speed from the Sprint streak, unspent Checkpoints and Monthly wins (snapshots kept in `state.daily` by dailyChallenges.js).
export const getDailyStreakMultiplier = state =>
  Math.round((1 + DAILY_STREAK_BONUS_PER_DAY * Math.max(0, state.daily?.streak ?? 0) + DAILY_CHECKPOINT_BONUS * Math.max(0, state.daily?.checkpoints ?? 0) + MONTHLY_SPRINT_SPEED_BONUS * Math.max(0, state.daily?.monthlySpeedWins ?? 0)) * 1e6) / 1e6

// Highest Power tier (1-based) whose merge is automated, 0 when none.
export const getHighestAutomatedComputeTier = state => {
  for (let tierIndex = COMPUTE_BOOST_TIER_FIELDS.length; tierIndex >= 1; tierIndex--) {
    if (isComputeEntityAutoMergeUnlocked(state, tierIndex)) return tierIndex
  }
  return 0
}

// Adds one unit of a Power tier (a Trial reward). Same reference when the tier is out of range or has no room.
export const grantComputeEntity = tierIndex => state => {
  const field = COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1]
  if (!field || getComputeEntityFieldRoom(state, tierIndex) < 1) return state
  return { ...state, intro: { ...state.intro, [field]: (state.intro?.[field] ?? 0) + 1 } }
}

// Spends a Trial reward at once instead of storing it: starts (or queues) a boost of the preferred Auto Boost preset funded by
// `tierIndex`. Works even when the tier is full — the unit is never stored. Same reference when the boost can't start.
export const spendComputeEntity = tierIndex => state => {
  const field = COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1]
  if (!field) return state
  const preset = COMPUTE_BOOST_PRESETS[state.intro?.computeAutoBoostType] ? state.intro.computeAutoBoostType : 'standard'
  const loaded = { ...state, intro: { ...state.intro, [field]: (state.intro?.[field] ?? 0) + 1 } }
  const next = activateComputeBoost(preset, tierIndex)(loaded)
  return next === loaded ? state : next
}

const eraGameCore = state => {
  if (!isEraEligible(state)) return state

  const initial = createInitialGameState()
  const eonsAwarded = getEonsAwarded(state)
  const nextEraCount = clampNonNegative(state.era?.count ?? 0) + 1
  const activeSeconds = clampNonNegative(state.activePlaySeconds ?? 0)
  const priorReboot = state.era?.startedAtActiveSeconds ?? state.achievements?.counters?.lastRebootPlaySeconds
  const rebootStart = nextEraCount === 1 ? 0 : priorReboot
  const rebootSeconds = validRunSeconds(rebootStart) && activeSeconds >= rebootStart ? activeSeconds - rebootStart : null
  const unboundedUnlocked = isOverflowModeUnlocked(state)

  const base = {
    ...initial,
    prestigeMuseum: state.prestigeMuseum ?? initial.prestigeMuseum,
    intro: buildEraIntroReset(state, initial),
    autobuyers: state.autobuyers ?? initial.autobuyers,
    autobuyersEnabled: state.autobuyersEnabled ?? initial.autobuyersEnabled,
    autobuyerIntervalLevels: state.autobuyerIntervalLevels ?? initial.autobuyerIntervalLevels,
    automationIntervalLevels: state.automationIntervalLevels ?? initial.automationIntervalLevels,
    tierTickspeedIntervalLevels: state.tierTickspeedIntervalLevels ?? initial.tierTickspeedIntervalLevels,
    tierTickspeedAutobuyer: state.tierTickspeedAutobuyer ?? initial.tierTickspeedAutobuyer,
    tierTickspeedAutobuyerEnabled: state.tierTickspeedAutobuyerEnabled ?? initial.tierTickspeedAutobuyerEnabled,
    autoPurge: state.autoPurge ?? initial.autoPurge,
    autoPurgeEnabled: state.autoPurgeEnabled ?? initial.autoPurgeEnabled,
    autoPurgeSettings: state.autoPurgeSettings ?? initial.autoPurgeSettings,
    autoScaleUp: state.autoScaleUp ?? initial.autoScaleUp,
    autoScaleUpEnabled: state.autoScaleUpEnabled ?? initial.autoScaleUpEnabled,
    autoXpTickspeed: state.autoXpTickspeed ?? initial.autoXpTickspeed,
    autoXpTickspeedEnabled: state.autoXpTickspeedEnabled ?? initial.autoXpTickspeedEnabled,
    autoOverclock: state.autoOverclock ?? initial.autoOverclock,
    autoOverclockEnabled: state.autoOverclockEnabled ?? initial.autoOverclockEnabled,
    computeAutoChargeEnabled: state.computeAutoChargeEnabled ?? initial.computeAutoChargeEnabled,
    computeAutoBoostUnlocked: state.computeAutoBoostUnlocked ?? initial.computeAutoBoostUnlocked,
    playtimeBonusUnlocked: state.playtimeBonusUnlocked ?? initial.playtimeBonusUnlocked,
    buyMaxUnlocked: state.buyMaxUnlocked ?? initial.buyMaxUnlocked,
    sleepModeCapLevel: state.sleepModeCapLevel ?? initial.sleepModeCapLevel,
    cacheWarmUnlocked: state.cacheWarmUnlocked ?? initial.cacheWarmUnlocked,
    autobuyerJumpStartUnlocked: state.autobuyerJumpStartUnlocked === true,
    scaleUpHeadStartLevel: getScaleUpHeadStartLevel(state),
    factoryTuning: normalizeFactoryTuning(state),
    prestigeSpeedBonusUnlocked: state.prestigeSpeedBonusUnlocked ?? initial.prestigeSpeedBonusUnlocked,
    speedBonusGrandfathered: state.speedBonusGrandfathered ?? initial.speedBonusGrandfathered,
    activePlaySeconds: state.activePlaySeconds ?? initial.activePlaySeconds,
    autoGlobalTickspeed: state.autoGlobalTickspeed ?? initial.autoGlobalTickspeed,
    autoGlobalTickspeedEnabled: state.autoGlobalTickspeedEnabled ?? initial.autoGlobalTickspeedEnabled,
    computeFlops: {
      pageUnlocked: Boolean(state.computeFlops?.pageUnlocked),
      owned: initial.computeFlops.owned,
      cumulativeBoost: initial.computeFlops.cumulativeBoost,
    },
    computeFlopsAutobuyers: state.computeFlopsAutobuyers ?? initial.computeFlopsAutobuyers,
    computeFlopsAutobuyersEnabled: state.computeFlopsAutobuyersEnabled ?? initial.computeFlopsAutobuyersEnabled,
    computeFlopsAutobuyerAttemptBudgets: initial.computeFlopsAutobuyerAttemptBudgets,
    // Reboot ends an active challenge without completing it; completions/best times/lifetime counts stay.
    challenges: { ...initial.challenges, ...state.challenges, active: null, activeSeconds: 0, run: createChallengeRun(), pausedFactory: null },
    achievements: state.achievements ?? initial.achievements,
    guides: latchAccelerateReveal(state).guides ?? initial.guides,
    daily: state.daily ?? initial.daily,
    hackathon: state.hackathon ?? initial.hackathon,
    era: {
      count: nextEraCount,
      startedAtActiveSeconds: activeSeconds,
      recentPrestiges: recordPrestige(state, 'reboot', nextEraCount, rebootSeconds),
    },
    eons: { balance: clampNonNegative(state.eons?.balance ?? 0) + eonsAwarded },
    hyperscalerCount: clampNonNegative(state.hyperscalerCount ?? 0),
    eonsUpgrades: state.eonsUpgrades ?? initial.eonsUpgrades,
    purge: {
      ...initial.purge,
      unboundedUnlocked,
      points: 0,
      count: 0,
      dividend: createPurgeDividend(state.purge?.dividend?.level),
    },
    prestigeDoublePpLevel: initial.prestigeDoublePpLevel,
  }

  return startFactoryLadder(applyFlopsAutobuyerMilestones(base), state)
}

// Leveled PP upgrade: each purchase halves powers-per-PP until 1, then doubles PP-per-power
// (see getPrestigePowersPerPp/getPrestigePpPerPower). Cost is 10^(level+1) PP. Not blocked by
// production freeze — buying before an optional Prestige is the point. Permanent once bought.
export const buyPrestigeDoublePp = state => {
  const currentLevel = state.prestigeDoublePpLevel ?? 0
  const cost = getPrestigeDoublePpUpgradeCost(currentLevel)
  if (clampNonNegative(state.purge.points) < cost) return state

  const latched = latchComputeFlopsPageUnlocked(state)
  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - cost },
    prestigeDoublePpLevel: currentLevel + 1,
  }
}

// Production is multiplied by the level multiplier base (getLevelMultiplierBase: 1.0, +0.1 for the first-Kilobytes achievement, +0.05 per Level power achievement) every time a tier
// completes another level — the same boundary where getTierCost's cost-epoch exponent steps up, so
// completing a fresh level always pays off with production alongside the steeper price. But every
// 10th level is a bigger milestone: that one level contributes PURCHASE_MILESTONE_MEGA_MULTIPLIER_BASE
// (10x) instead of the regular `base`x, compounding into every other level's factor —
// levelsCompleted = level - 1; megaBlocks = floor(levelsCompleted/10); multiplier =
// base^(levelsCompleted-megaBlocks) *
// PURCHASE_MILESTONE_MEGA_MULTIPLIER_BASE^megaBlocks. This "every 10th level" mega cadence is
// independent of the (now variable) block size — it stays a fixed 10, regardless of how many
// purchases make up one level. Applies to every tier uniformly, regardless of whether the
// purchases were manual or automatic. Takes the tier's current LEVEL directly (see
// state.purchaseLevels), not a lifetime purchased count.
// Per-level multiplier base: PURCHASE_MILESTONE_MULTIPLIER_BASE, plus STARTER_LEVEL_MULTIPLIER_BONUS once the starter
// achievement is earned, plus LEVEL_POWER_ACHIEVEMENT_BONUS per earned Level power achievement (rounded to avoid float drift).
export const getLevelMultiplierBase = state => {
  const earned = ACHIEVEMENT_DEFINITIONS.filter(def => def.group === 'levelPower' && isAchievementEarned(state, def.id)).length
  const starter = isAchievementEarned(state, STARTER_LEVEL_MULTIPLIER_ACHIEVEMENT_ID) ? STARTER_LEVEL_MULTIPLIER_BONUS : 0
  return Math.round((PURCHASE_MILESTONE_MULTIPLIER_BASE + starter + LEVEL_POWER_ACHIEVEMENT_BONUS * earned) * 1e6) / 1e6
}

export const getPurchaseMilestoneMultiplier = (level, base = PURCHASE_MILESTONE_MULTIPLIER_BASE) => {
  const levelsCompleted = Math.max(0, clampNonNegative(level) - 1)
  const megaBlocks = Math.floor(levelsCompleted / 10)
  const regularBlocks = levelsCompleted - megaBlocks
  return base ** regularBlocks * PURCHASE_MILESTONE_MEGA_MULTIPLIER_BASE ** megaBlocks
}

// The unconditional production-speed multiplier from Scale Up activations (see scaleUpGame):
// SCALE_UP_MULTIPLIER_BASE raised to scaleUpCount, so each activation doubles it (1x, 2x, 4x,
// 8x, …). the separate Purge Speed Bonus grows linearly once bought; this
// applies automatically as soon as scaleUpCount > 0.
export const getScaleUpMultiplier = (scaleUpCount, tuning = 0) =>
  getScaleUpTunedBase(tuning) ** clampNonNegative(scaleUpCount)

export const getTierScaleUpMultiplier = (state, tierId) =>
  hasChallengeEffect(state, 'scaleUpNoDoubling') || getChallengeEffectTier(state, 'singleInstance') === tierId
    ? 1
    : getScaleUpMultiplier(state.scaleUpTierCounts?.[tierId] ?? state.scaleUpCount ?? 0, effectiveFactoryTuning(state, 'scaleUp')) ** getChallengeLever(state, 'scaleUpPower', 1)

// The index (see state.scaleUpTargetTierIndex) clamped into TIER_DEFINITIONS' actual bounds —
// scaleUpTargetTierIndex itself is deliberately allowed to climb past the last tier (see its own
// comment in createInitialGameState), so this is the one place that clamp is applied.
const getClampedScaleUpTargetTierIndex = state =>
  Math.min(clampNonNegative(state.scaleUpTargetTierIndex ?? 0), getEffectiveTierCount(state) - 1)

// The tier Scale Up's own requirement (see getScaleUpRequirement below) is currently measured
// against: state.scaleUpTargetTierIndex directly, clamped to the last tier once reached (there's no
// tier past it to keep targeting). Successful earlier Scale Up claims record each target before it
// becomes current; ordinary predecessor progress alone never records a first-time tier.
export const getScaleUpTargetTier = state => TIER_DEFINITIONS[getClampedScaleUpTargetTierIndex(state)]

// Scale Up's requirement, in COMPLETED levels (purchaseLevels - 1) of the current target tier.
// Each of the first TIER_DEFINITIONS.length claims requires 3 levels, letting every newly unlocked
// tier become the next target on the same cadence. Once all tiers have received a claim, repeated
// final-tier claims advance to 6, 9, 12, … completed levels.
export const getScaleUpRequirement = state =>
  SCALE_UP_FINAL_TIER_REQUIREMENT_STEP * (
    Math.max(0, clampNonNegative(state.scaleUpCount ?? 0) - (getEffectiveTierCount(state) - 1)) + 1
  )

// The first Overclock requires 5 completed last-tier levels — a minimum only, the player may keep
// climbing before claiming. Later claims require four completed levels more (fewer with Overclock step achievements) than the
// completed-level count the previous claim was actually taken at
// (state.overclockLastClaimCompletedLevels + getOverclockRequirementStep) — e.g. available at 5,
// claimed at 7 → next available at 11 at step 4; claimed at 11 → next at 15. Never a predetermined
// ladder. Legacy saves written before overclockLastClaimCompletedLevels existed fall back to
// overclockCount itself (the level recorded by the previous claim under the old semantics).
export const getOverclockRequirement = state => {
  const lastClaim = getOverclockLevel(state)
  if (lastClaim === null) return 5
  return lastClaim + getOverclockRequirementStep(state)
}

// The step added to the previous claim's level: OVERCLOCK_REQUIREMENT_STEP (4), minus 1 per earned Overclock
// step achievement (see layers.js), never below 1.
export const getOverclockRequirementStep = state => {
  const reduced = ACHIEVEMENT_DEFINITIONS.filter(def => def.group === 'overclockStep' && isAchievementEarned(state, def.id)).length
  return Math.max(1, OVERCLOCK_REQUIREMENT_STEP - reduced)
}

// The Overclock level: the last tier's completed-level count at the most recent claim (this run),
// or null before the first claim. It is the ONLY Overclock state — nothing accumulates across
// claims. Legacy saves lacking it fall back to the old banked `overclockCount` field when > 0.
export const getOverclockLevel = state => {
  const level = state.overclockLastClaimCompletedLevels
    ?? (clampNonNegative(state.overclockCount ?? 0) > 0 ? state.overclockCount : null)
  return level === null || level === undefined ? null : clampNonNegative(level)
}

// Overclock's growth factor: compounds OVERCLOCK_MULTIPLIER_STEP (10%, i.e. ×1.1) per Overclock
// level (the completed final-tier level reached at the last claim). Folded directly into
// getGlobalTickspeedProductionMultiplier above — it scales the
// (Money-funded) global tickspeed multiplier's single per-level step, so Overclock
// still has zero effect while that track itself is at level 0/not yet bought (there's no level for
// the boosted step to compound over yet), same as before Overclock existed.
export const getOverclockMultiplier = (overclockLevel, tuning = 0) =>
  getOverclockTunedBase(tuning) ** clampNonNegative(overclockLevel)

// One-time PP unlock cost of a global automation (speedUp / scaleUp / overclock / purge) — the
// same amount as its first interval-upgrade level (AUTOMATION_INTERVAL_CONFIG[key].baseCost).
export const getGlobalAutomationUnlockMilestone = key => GLOBAL_AUTOMATION_UNLOCK_PURGES[key]

// Auto-Prestige attempts per second: 1 / its interval (1024 s base, ×0.9 per speed level — see
// AUTOMATION_INTERVAL_CONFIG), as a per-tick budget increment (tickGame's autoPurgeAttemptBudget)
// so the same "accumulate until it crosses 1" mechanism as tier autobuyers applies.
export const getAutoPurgeSettings = state => ({
  ...createInitialGameState().autoPurgeSettings,
  ...(state.autoPurgeSettings ?? {}),
})

// Whether Auto Purge's optional conditions allow a Purge right now (the caller has already checked that Money
// reached the Purge goal, so "Googol Bytes or the minimum time, whichever is later" is the AND below).
export const isAutoPurgeReady = state => {
  const settings = getAutoPurgeSettings(state)
  if (settings.minSeconds > 0 && clampNonNegative(state.purge?.cycleSeconds ?? 0) < settings.minSeconds - TICK_ACCUMULATION_EPSILON) return false
  if (!isOverflowModeUnlocked(state)) return true
  const pending = getPrestigePointsAwarded(state.resources[MONEY_ID], state.prestigeDoublePpLevel ?? 0, true)
  if (settings.targetPpExponent > 0 && pending < 10 ** settings.targetPpExponent) return false
  const best = clampNonNegative(state.purge?.highestAward ?? 0)
  if (settings.bestMultiplier > 0 && best > 0 && pending < settings.bestMultiplier * best) return false
  return true
}

// key: 'targetPpExponent' (integer 0..AUTO_PURGE_MAX_PP_EXPONENT), 'minSeconds' / 'bestMultiplier' (one of the
// preset option lists). Invalid key/value or no change → same state reference.
export const setAutoPurgeSetting = (key, value) => state => {
  const valid = key === 'targetPpExponent'
    ? Number.isInteger(value) && value >= 0 && value <= AUTO_PURGE_MAX_PP_EXPONENT
    : key === 'minSeconds'
      ? AUTO_PURGE_MIN_SECONDS_OPTIONS.includes(value)
      : key === 'bestMultiplier' && AUTO_PURGE_BEST_MULTIPLIER_OPTIONS.includes(value)
  if (!valid) return state
  const current = getAutoPurgeSettings(state)
  if (current[key] === value) return state
  return { ...state, autoPurgeSettings: { ...current, [key]: value } }
}

export const getAutoPurgeAttemptRate = state => 1 / getAutomationIntervalSeconds(state, 'purge')

// Once Money reaches PURGE_THRESHOLD ("1 Googol Bytes," expressed in Bits — see layers.js), all
// production and purchasing (manual and automatic) freezes — the only action left is to Prestige —
// unless Auto-Prestige has been upgraded to OVERFLOW_MODE_MAX_INTERVAL_SECONDS or faster, in which
// case production continues and Prestige is optional (see isOverflowModeUnlocked). Exported so the
// UI can drive the same gate (disabling every other control) that the engine itself enforces on
// tickGame/buyTier/buyAutobuyer below.
export const isOverflowModeUnlocked = state =>
  Boolean(state.purge?.unboundedUnlocked)
  || ((state.autoPurge ?? null) !== null
    && getAutomationIntervalSeconds(state, 'purge') <= OVERFLOW_MODE_MAX_INTERVAL_SECONDS)

// F9 Bit Rot: corruption (Bits) of the current cycle — 0 through the grace period, then exponential, capped.
export const getBitRotCorruption = state => {
  if (!hasChallengeEffect(state, 'bitRot')) return 0
  const t = clampNonNegative(state.challenges?.run?.cycleSeconds) - BIT_ROT_GRACE_SECONDS
  if (t <= 0) return 0
  const raw = Math.min(BIT_ROT_CORRUPTION_CAP, BIT_ROT_BASE_CORRUPTION * 2 ** (t / BIT_ROT_DOUBLING_SECONDS))
  // Bigger Foundry disks rot less: each Disk ladder size unlocked beyond the first divides corruption by
  // BIT_ROT_DISK_RELIEF (unlockedDiskSteps survives Foundry resets, unlike built-disk counts). Never shown to the
  // player; a small Foundry just keeps losing the cycle until its disks have grown.
  const ladderStep = getUnlockedDiskSteps(state.intro)
  return raw / BIT_ROT_DISK_RELIEF ** (ladderStep - 1)
}

const getChallengeAutomationLevel = (state, { kind, key }) => {
  if (kind === 'tierAutobuyer') return state.autobuyerIntervalLevels?.[key] ?? 0
  if (kind === 'tierTickspeed') return state.tierTickspeedIntervalLevels?.[key] ?? 0
  return state.automationIntervalLevels?.[key] ?? 0
}

// Purge count at which a challenge unlocks: CHALLENGE_UNLOCK_PURGE_MULTIPLIER × its automation's unlock Purge.
export const getChallengeUnlockPurges = def => {
  const { kind, key } = def.automation
  const base = kind === 'tierAutobuyer' ? getAutobuyerUnlockMilestone(key)
    : kind === 'tierTickspeed' ? getTierTickspeedAutobuyerMilestone(key)
      : getGlobalAutomationUnlockMilestone(key)
  return CHALLENGE_UNLOCK_PURGE_MULTIPLIER * base
}

// A challenge is available once its automation is unlocked AND the Purge count reaches
// getChallengeUnlockPurges. A completed or active challenge stays available (Reboot resets purge.count).
export const isChallengeUnlocked = (state, id) => {
  const def = CHALLENGE_BY_ID[id]
  if (!def) return false
  if (state.challenges?.completed?.[id] || state.challenges?.active === id) return true
  const { kind, key } = def.automation
  const automationUnlocked = kind === 'tierAutobuyer' ? state.autobuyers?.[key] != null
    : kind === 'tierTickspeed' ? Boolean(state.tierTickspeedAutobuyer?.[key])
      : isAutomationIntervalChainAvailable(state, key)
  return automationUnlocked && clampNonNegative(state.purge?.count ?? 0) >= getChallengeUnlockPurges(def)
}

// Existing saves: any automation that already holds a speed level has its live challenge marked
// completed (no best time). Idempotent; same reference when nothing changes.
export const autoCompleteChallenges = state => {
  const completed = state.challenges?.completed ?? {}
  const additions = CHALLENGE_DEFINITIONS
    .filter(def => isChallengeLive(def.id) && !completed[def.id] && getChallengeAutomationLevel(state, def.automation) > 0)
    .map(def => def.id)
  if (additions.length === 0) return state
  return {
    ...state,
    challenges: {
      ...createInitialGameState().challenges,
      ...state.challenges,
      completed: { ...completed, ...Object.fromEntries(additions.map(id => [id, true])) },
    },
  }
}

// Elapsed time of the active run (live ticks and offline replay both flow through tickGame); also the
// time since the current cycle started (Bit Rot).
const tickChallengeClock = elapsedSeconds => state => {
  if (!getActiveChallenge(state)) return state
  const run = state.challenges.run ?? createChallengeRun()
  return {
    ...state,
    challenges: {
      ...state.challenges,
      activeSeconds: clampNonNegative(state.challenges.activeSeconds) + elapsedSeconds,
      run: { ...run, cycleSeconds: clampNonNegative(run.cycleSeconds) + elapsedSeconds },
    },
  }
}

const withChallengeRun = (state, patch) => ({ ...state, challenges: { ...state.challenges, run: { ...(state.challenges.run ?? createChallengeRun()), ...patch } } })

// F3 Cascade Delete wipes lower tiers' owned counts; F2 Write Lock (re)starts the production halt.
// Applied after every purchase of the challenged tier, by hand or by autobuyer.
const applyChallengePurchaseEffects = (tierId, before, after) => {
  if (after === before) return after
  let next = after
  if (getChallengeEffectTier(after, 'cascadeDelete') === tierId) {
    const index = TIER_INDEX_BY_ID[tierId]
    const owned = { ...next.owned }
    const resources = { ...next.resources }
    TIER_DEFINITIONS.slice(0, index).forEach(tier => {
      owned[tier.id] = 0
      resources[tier.id] = 0
    })
    next = { ...next, owned, resources }
  }
  if (getChallengeEffectTier(after, 'writeLock') === tierId) next = withChallengeRun(next, { haltSeconds: WRITE_LOCK_HALT_SECONDS })
  return next
}

// Challenge time boundaries a long tick is split at: Hard Refresh (F5), Clock Drift (F15), Duty Cycle (F19).
const CHALLENGE_BOUNDARIES = {
  hardRefresh: {
    interval: HARD_REFRESH_INTERVAL_SECONDS,
    apply: (state, tierId) => withChallengeRun({
      ...state,
      owned: { ...state.owned, [tierId]: 0 },
      resources: { ...state.resources, [tierId]: 0 },
    }, { refreshes: (state.challenges.run?.refreshes ?? 0) + 1 }),
  },
  clockDrift: {
    interval: CLOCK_DRIFT_INTERVAL_SECONDS,
    apply: (state, tierId) => ({ ...state, tickspeedLevels: { ...state.tickspeedLevels, [tierId]: Math.max(1, (state.tickspeedLevels?.[tierId] ?? 1) - 1) } }),
  },
  dutyCycle: { interval: DUTY_CYCLE_WINDOW_SECONDS, apply: state => state },
}

// Per-step effects after the ordinary tick: F8 Memory Leak (exact exponential decay, fractional loss carried in
// run.leakRemainder) and F9 Bit Rot (corruption overtaking Bits restarts the cycle; the challenge stays active).
const applyChallengeStepEffects = (elapsedSeconds, state) => {
  let next = state
  const leakTier = getChallengeEffectTier(next, 'memoryLeak')
  if (leakTier) {
    const owned = next.owned[leakTier] ?? 0
    const exact = owned * (1 - (1 - MEMORY_LEAK_RATE_PER_SECOND) ** elapsedSeconds) + (next.challenges.run?.leakRemainder ?? 0)
    const lost = Math.min(owned, Math.floor(exact))
    next = withChallengeRun({
      ...next,
      owned: { ...next.owned, [leakTier]: owned - lost },
      resources: { ...next.resources, [leakTier]: Math.max(0, (next.resources[leakTier] ?? 0) - lost) },
    }, { leakRemainder: exact - Math.floor(exact) })
  }
  if (hasChallengeEffect(next, 'bitRot') && getBitRotCorruption(next) > clampNonNegative(next.resources[MONEY_ID])) {
    const reset = resetFactoryCycle(next, false)
    next = { ...reset, challenges: { ...reset.challenges, run: { ...createChallengeRun(), refreshes: 0 }, bitRotLosses: (reset.challenges.bitRotLosses ?? 0) + 1 } }
  }
  return next
}

// One tick inside an active challenge: split at challenge-time boundaries (so one long tick matches many short
// ones), and at 1 s for Bit Rot, advancing the clock and applying the rule effects around each ordinary tick.
const tickChallengeRun = (elapsedSeconds, autobuyerBatchSize, state, zeroOwnedAutobuyerPriority, observeFoundryBuffers) => {
  let current = state
  let remaining = elapsedSeconds
  for (let guard = 0; remaining > 1e-12 && guard < 20000; guard++) {
    const challenge = getActiveChallenge(current)
    if (!challenge && state.challenges.pausedFactory) return current
    if (!challenge) return tickGameCore(remaining, autobuyerBatchSize, 0, zeroOwnedAutobuyerPriority, observeFoundryBuffers)(current)
    const boundary = CHALLENGE_BOUNDARIES[challenge.effect]
    const t = clampNonNegative(current.challenges.activeSeconds)
    let step = challenge.effect === 'bitRot' ? Math.min(remaining, 1) : remaining
    let hitsBoundary = false
    if (boundary) {
      const toBoundary = (Math.floor(t / boundary.interval + 1e-9) + 1) * boundary.interval - t
      if (toBoundary <= step + 1e-9) {
        step = Math.max(toBoundary, 1e-9)
        hitsBoundary = true
      }
    }
    // The ordinary tick runs against the segment's STARTING challenge time (so Duty Cycle phase and boundaries
    // are not applied early); the clock advances afterwards. The Write Lock halt counts down first.
    const halt = clampNonNegative(current.challenges.run?.haltSeconds)
    const counted = halt > 0 ? withChallengeRun(current, { haltSeconds: Math.max(0, halt - step) }) : current
    const afterCore = (next => (getActiveChallenge(next) ? tickChallengeClock(step)(next) : next))(tickGameCore(step, autobuyerBatchSize, halt, zeroOwnedAutobuyerPriority, observeFoundryBuffers)(counted))
    // A completion inside the tick (Auto Purge) recorded the segment's START time; the segment itself counts too.
    const completedInStep = !getActiveChallenge(afterCore) && afterCore.challenges.completed?.[challenge.id]
      ? { ...afterCore, challenges: { ...afterCore.challenges, bestSeconds: { ...afterCore.challenges.bestSeconds, [challenge.id]: Math.min(current.challenges.bestSeconds?.[challenge.id] ?? Infinity, t + step) } } }
      : afterCore
    current = getActiveChallenge(completedInStep) ? applyChallengeStepEffects(step, completedInStep) : completedInStep
    if (hitsBoundary && getActiveChallenge(current)) current = boundary.apply(current, challenge.automation.key)
    remaining -= step
  }
  return current
}

export const isProductionFrozen = state =>
  !isOverflowModeUnlocked(state) && clampNonNegative(state.resources[MONEY_ID]) >= getPurgeGoalBits(state)

// The previous tier's LEVEL that "two fully purchased levels" corresponds to: completing level 1
// advances purchaseLevels from 1 to 2, and completing level 2 advances it from 2 to 3 — so a tier
// below at level >= 3 has fully purchased two levels. Expressed as a level target (like
// getScaleUpRequirement/getOverclockRequirement) rather than an owned-count threshold, so it stays
// exact even in the rare case the (state-global) purchase block size grows between the previous
// tier's level 1 and level 2 completions.
export const TIER_UNLOCK_PREV_LEVEL_REQUIREMENT = 3

// First tier is always unlocked. A later tier is first recorded only by a successful Scale Up.
// Within subsequent reset runs, recorded tiers re-reveal after their predecessor reaches raw level
// 2; an owned tier remains visible for old-save compatibility.
export const isTierUnlocked = state => tier => {
  const tierIndex = (TIER_INDEX_BY_ID[tier.id] ?? -1)
  if (tierIndex >= getEffectiveTierCount(state)) return false
  if (tierIndex === 0) return true
  if ((state.owned[tier.id] ?? 0) > 0 || (state.purchaseLevels?.[tier.id] ?? 1) > 1) return true
  if (!state.everUnlockedTierIds?.[tier.id]) return false
  const prevTier = TIER_DEFINITIONS[tierIndex - 1]
  // Re-reveal within the same Overclock: a tier already recorded by a previous Scale Up shows
  // again once its predecessor reaches 2 completed levels (raw purchaseLevels 3).
  return (state.purchaseLevels?.[prevTier.id] ?? 1) >= 3
}

// Money's order of magnitude, floored (money < 1 has no positive exponent, so reads as 0).
// XP milestones count powers of ten of BYTES (the headline unit), not of the Bits the balance is
// stored in: 1 Byte = 8 Bits, so the exponent is that of money / BITS_PER_BYTE.
export const getXpMilestoneExponent = moneyBits => getMoneyExponent(clampNonNegative(moneyBits) / BITS_PER_BYTE)

export const getMoneyExponent = money => {
  const safeMoney = clampNonNegative(money)
  return safeMoney < 1 ? 0 : Math.floor(Math.log10(safeMoney))
}

// How far the current money exponent is toward GOOGOL's exponent (100), as a whole percent.
export const getPurgePercent = (money, goalBits = PURGE_THRESHOLD) => {
  // Exponent of the goal in Bytes (1 Googol → 100; a raised challenge goal → e.g. 110).
  const goalExponent = goalBits === PURGE_THRESHOLD ? Math.floor(Math.log10(GOOGOL)) : Math.round(Math.log10(goalBits / BITS_PER_BYTE))
  const percent = (getMoneyExponent(money) / goalExponent) * 100
  return Math.min(100, Math.max(0, Math.round(percent)))
}

// Progress (0–1) toward the next power-of-ten Bytes threshold, measured in Bits.
// Money is stored in Bits; dividing by BITS_PER_BYTE yields whole Bytes, then the next 10^n
// Bytes ceiling is the target.
export const getNextBytePowerProgressFraction = moneyBits => {
  const safeBits = clampNonNegative(moneyBits)
  if (safeBits <= 0) return 0
  const bytes = safeBits / BITS_PER_BYTE
  const nextPowerBytes = 10 ** (Math.floor(Math.log10(bytes)) + 1)
  if (!Number.isFinite(nextPowerBytes) || nextPowerBytes <= 0) return 0
  return Math.min(1, bytes / nextPowerBytes)
}

// Cost (Bits) the MainPage balance bar scales to: the cheapest next level (per-unit price × full
// block, challenge-priced) over the UNLOCKED tiers. Level costs and block size only rise within a
// run, so it never falls for no reason; a newly unlocked tier that really is cheaper may lower it.
export const getBarScaleCostBits = state => {
  const blockSize = getPurchaseBlockSize(state)
  const lowest = TIER_DEFINITIONS.filter(isTierUnlocked(state)).reduce((min, tier) => {
    const priced = getChallengeTier(state, tier.id) ?? tier
    return Math.min(min, getTierCost(priced, state.purchaseLevels?.[tier.id] ?? 1) * blockSize)
  }, Infinity)
  return Number.isFinite(lowest) ? lowest : 0
}

// Progress (0–1) of the balance toward the next power-of-ten Bytes ceiling at or above `costBits`
// (see getBarScaleCostBits); MainPage's 8-segment bar.
export const getCostScaledBytePowerFraction = (moneyBits, costBits) => {
  const bytes = clampNonNegative(moneyBits) / BITS_PER_BYTE
  const costBytes = clampNonNegative(costBits) / BITS_PER_BYTE
  if (bytes <= 0 || costBytes <= 0) return 0
  const ceiling = 10 ** Math.ceil(Math.log10(costBytes))
  return Math.min(1, bytes / ceiling)
}

// The Accelerate multiplier as it acts on production right now (F21 Base Clock: 1, Overclock has no effect with it;
// `clockSpeedPower` lever: raised to that power). Shared by tier periods and MainPage's Accelerate card.
export const getChallengeClockSpeedMultiplier = state => hasChallengeEffect(state, 'clockSpeedDisabled')
  ? 1
  : getGlobalTickspeedProductionMultiplier(state.globalTickspeedMultiplier ?? null, getOverclockLevel(state) ?? 0, effectiveFactoryTuning(state, 'overclock')) ** getChallengeLever(state, 'clockSpeedPower', 1)

// The Accelerate bonus one level currently adds, as a fraction (0.01 = +1%/level): the base step scaled by the Overclock
// level, then the `clockSpeedPower` lever; 0 under F21 Base Clock. What MainPage's Accelerate card shows.
export const getChallengeClockSpeedStep = state => hasChallengeEffect(state, 'clockSpeedDisabled')
  ? 0
  : (1 + GLOBAL_TICKSPEED_PRODUCTION_STEP * getOverclockMultiplier(getOverclockLevel(state) ?? 0, effectiveFactoryTuning(state, 'overclock'))) ** getChallengeLever(state, 'clockSpeedPower', 1) - 1

// What one Scale Up claim multiplies a tier's production by right now (2 normally; `scaleUpPower` lever: 2^power;
// F22 Scale Out: 1). Used by MainPage's Scale Up card and button; getTierScaleUpMultiplier applies the same power per claim.
export const getScaleUpStepMultiplier = state =>
  hasChallengeEffect(state, 'scaleUpNoDoubling') ? 1 : getScaleUpTunedBase(effectiveFactoryTuning(state, 'scaleUp')) ** getChallengeLever(state, 'scaleUpPower', 1)

// A tier's actual production period after both tickspeed multipliers shrink it (see "Tier
// production tickspeed" in CLAUDE.md) — the per-tier tickspeed level and the global tickspeed
// multiplier both speed up how *often* a tier delivers a batch, not how much lands each time (see
// "Tickspeed multiplier"/"The global tickspeed multiplier" below), so both divide the tier's own
// getTierBaseTickSpeedSeconds instead of multiplying its production. Overclock has no separate
// third factor here — its effect is already folded into globalTickspeedMultiplier itself, via
// getGlobalTickspeedProductionMultiplier's own overclockLevel parameter (see "Overclock" below).
// Always >= 1 in practice (both multipliers here are always >= 1), so this only ever shrinks
// (never grows) the base period.
export const getEffectiveTierTickSpeedSeconds = (state, tierId) => {
  // The last tier's separate XP-funded upgrade (see consumeXpForLastTierTickspeed) composes with
  // its own resource-funded tickspeed level rather than replacing it.
  const tickspeedMultiplier = getTickspeedProductionMultiplier(getEffectiveTickspeedLevel(state, tierId), getChallengeEffectTier(state, 'halfStep') === tierId ? HALF_STEP_PRODUCTION_STEP : TICKSPEED_PRODUCTION_STEP)
    * (tierId === getEffectiveLastTier(state).id ? getLastTierXpTickspeedMultiplier(state.lastTierXpConsumed ?? 0) : 1)
  const globalTickspeedMultiplier = getChallengeClockSpeedMultiplier(state)
  // F13 Clock Skew doubles the tier's base period; F17 Noisy Neighbour lengthens every other tier's period per Zettabytes level.
  const noisyTier = getChallengeEffectTier(state, 'noisyNeighbour')
  const challengePeriodFactor = (getChallengeEffectTier(state, 'clockSkew') === tierId ? CLOCK_SKEW_PERIOD_MULTIPLIER : 1)
    * (noisyTier && noisyTier !== tierId ? (1 + NOISY_NEIGHBOUR_PERIOD_STEP) ** Math.max(0, (state.tickspeedLevels?.[noisyTier] ?? 1) - 1) : 1)
  const period = getTierBaseTickSpeedSeconds(tierId) * challengePeriodFactor / (tickspeedMultiplier * globalTickspeedMultiplier)
  // See MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS above — guards against a multiplier large enough to
  // overflow this division to a non-finite/zero period.
  return Number.isFinite(period) && period > 0 ? period : MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS
}

// How far a tier's production accumulator has filled toward its next delivered batch, as a
// whole percent — 0 right after a batch is delivered, 100 the instant it's about to fire (see
// tickGame's tierProductionAccumulators handling and "Tier production tickspeed" in CLAUDE.md).
// Pass the tier's *previous* banked accumulator (e.g. from a UI-side ref tracking the prior
// render, since state itself only stores the post-delivery wrapped remainder) to instead report
// 100 for the one render where a delivery just happened, rather than the wrapped-down remainder —
// that's previousAccumulator + elapsedSeconds >= this tier's own effective tickspeed, where
// elapsedSeconds defaults to 1 (matching a full real second, e.g. one offline-progress replay
// step) but callers driven by the live tick loop should pass the real per-tick value
// (TICK_RATE_MS / 1000). Not currently called from MainPage — the per-tier tick-progress ring
// that once consumed this was removed (every tier's tickspeed being unified at 1s made all ten
// rings sweep in unison and carry no information); kept here with its own unit tests for a future
// consumer that needs sub-tick production progress.
export const getTierProductionProgressPercent = (state, tierId, previousAccumulator, elapsedSeconds = 1) => {
  const tickSpeed = getEffectiveTierTickSpeedSeconds(state, tierId)
  // Same TICK_ACCUMULATION_EPSILON tolerance tickGame's own crossing check uses (see there):
  // absorbs floating-point drift from repeatedly summing a fractional elapsedSeconds — e.g. ten
  // additions of 0.1 land on 0.9999999999999999 rather than exactly 1 — without this tolerance the
  // "just delivered" 100% flash would be silently skipped.
  if (previousAccumulator != null && previousAccumulator + elapsedSeconds >= tickSpeed - TICK_ACCUMULATION_EPSILON) return 100
  const accumulated = state.tierProductionAccumulators?.[tierId] ?? 0
  return Math.min(100, Math.max(0, Math.round((accumulated / tickSpeed) * 100)))
}

// How many Prestige Points a prestige action awards at the current money balance, given how many
// Double PP upgrades have been bought. Requires at least PURGE_THRESHOLD money (1 Googol
// Bytes) — below that, returns 0. At exactly Googol-scale money the award is always at least 1 PP
// (× getPrestigePpPerPower when past the halving phase). Beyond Googol, each additional block of
// getPrestigePowersPerPp money-exponent "powers" adds another PP unit, scaled by getPrestigePpPerPower.
export const getPrestigeDoublePpHalvingLevels = () => Math.log2(PRESTIGE_POWERS_PER_PP_BASE)

export const getPrestigePowersPerPp = (doublePpLevel = 0) => {
  const level = clampNonNegative(doublePpLevel)
  const halvingLevels = Math.min(level, getPrestigeDoublePpHalvingLevels())
  return PRESTIGE_POWERS_PER_PP_BASE / (2 ** halvingLevels)
}

export const getPrestigePpPerPower = (doublePpLevel = 0) => {
  const level = clampNonNegative(doublePpLevel)
  const halvingCap = getPrestigeDoublePpHalvingLevels()
  return level > halvingCap ? 2 ** (level - halvingCap) : 1
}

export const getPrestigeDoublePpUpgradeCost = (currentLevel = 0) =>
  PRESTIGE_DOUBLE_PP_UPGRADE_COST_BASE ** (clampNonNegative(currentLevel) + 1)

// PP follow the money's ACTUAL powers of ten (Bytes exponent: Bits ÷ 8), not the excess over Googol: floor(powers /
// powers-per-PP) × PP-per-power — 100/64 = 1 PP at Googol, 100/32 = 3 after one Compression. `unbounded` (Overflow
// mode / DeGoogol) lets the exponent keep growing; otherwise it is held at Googol's own 100.
export const getPrestigePointsAwarded = (money, doublePpLevel = 0, unbounded = false) => {
  const safeMoney = clampNonNegative(money)
  if (safeMoney < PURGE_THRESHOLD) return 0

  const googolExponent = Math.floor(Math.log10(GOOGOL))
  const powers = unbounded ? Math.max(googolExponent, getMoneyExponent(safeMoney / BITS_PER_BYTE)) : googolExponent
  const powersPerPp = getPrestigePowersPerPp(doublePpLevel)
  const ppPerPower = getPrestigePpPerPower(doublePpLevel)
  return Math.floor(powers / powersPerPp) * ppPerPower
}

const checkMilestones = (resources, purge) => {
  const money = clampNonNegative(resources[MONEY_ID])
  const currentMilestone = getXpMilestoneExponent(money)
  if (currentMilestone <= 0) return purge

  if (currentMilestone <= purge.highestMilestone) return purge

  return {
    ...purge,
    xp: purge.xp + (currentMilestone - purge.highestMilestone),
    highestMilestone: currentMilestone,
  }
}

// Interval-driven automation: accrues elapsed / intervalSeconds into a budget and fires `attempt`
// once per whole unit. A no-op attempt (same state reference) stops the loop and clamps the banked
// budget to 1, so an automation that was waiting on affordability/eligibility fires the moment it
// can but never bursts. Per-tick attempts are bounded for very short intervals.
const MAX_AUTOMATION_ATTEMPTS_PER_TICK = 200
const runIntervalAutomation = (state, elapsedSeconds, intervalSeconds, startingBudget, attempt) => {
  let result = state
  let budget = startingBudget + elapsedSeconds / intervalSeconds
  let fired = 0
  while (budget >= 1 - TICK_ACCUMULATION_EPSILON && fired < MAX_AUTOMATION_ATTEMPTS_PER_TICK) {
    const next = attempt(result)
    if (next === result) {
      budget = Math.min(budget, 1)
      break
    }
    result = next
    budget -= 1
    fired += 1
  }
  if (fired >= MAX_AUTOMATION_ATTEMPTS_PER_TICK) budget = Math.min(budget, 1)
  return { state: result, budget }
}

const runGlobalIntervalAutomation = (state, elapsedSeconds, key, attempt) => {
  const { state: next, budget } = runIntervalAutomation(
    state, elapsedSeconds, getAutomationIntervalSeconds(state, key), state.automationAttemptBudgets?.[key] ?? 0, attempt,
  )
  return { ...next, automationAttemptBudgets: { ...next.automationAttemptBudgets, [key]: budget } }
}

// autobuyerBatchSize mirrors the manual ×1/×10 toggle, but only governs autobuyer purchases
// (the manual Buy button always buys 1 — see buyTier). At 1 (default), each attempt buys a
// single unit as soon as it's affordable, same as always. Above 1, each attempt only buys once
// the tier can afford the *entire* current cost block up to that size — it holds and waits
// rather than trickling in a partial purchase. Autobuyers ignore this batch size (one unit per attempt, or bulk — see getAutobuyerBulkLevels); it used to be overridden by
// this with an effective batch size of 1 while still on its very first level (tier level === 1) —
// otherwise a tier that's never been manually bought can never afford autobuyerBatchSize's full
// first level (0 owned generators produce $0 income, and the starting balance only ever covers
// 1 unit) and stalls forever — then reverts to the normal autobuyerBatchSize from its second
// level onward.
// Buy mode "Single" (see useIncrementalGame's buyUnitMode): passed as autobuyerBatchSize, each autobuyer attempt buys ONE unit
// instead of finishing a whole level — same interval, so a block of PURCHASE_BLOCK units takes that many times longer.
export const AUTOBUYER_UNIT_BATCH = 'unit'
const tickGameCore = (elapsedSeconds, autobuyerBatchSize, haltSeconds, zeroOwnedAutobuyerPriority, observeFoundryBuffers, productionPause) => state => {
  // The Byte Foundry intro runs first, every tick: passive production, then any in-progress disk
  // array build counts down (tickProvisionDisk — unconditional, bypasses nothing), then Storage's own
  // auto-fill (Memory -> each array's cache -> empty disks) gets first claim on the resulting
  // Memory balance, ahead of tickIntroAutoInvest's own direct bit-to-Kilobyte conversion —
  // otherwise a disk the player has already built and is waiting to fill would be starved by fresh
  // Memory being auto-converted out from under it before it ever reached the disk. Auto-fill
  // doesn't depend on tier01's level at all (unlike auto-redeem below), so running it this early
  // costs nothing.
  //
  // Core -> Node is no longer automatic/unconditional (see issue #321) — it's just the first
  // boundary in AUTO_MERGE_TICKERS below, same as every other tier boundary. Compute Cores
  // themselves are no longer minted from Memory at all — they're bought with that lake's own
  // banked units (see buyBooster/tickDataLakeAutoConvert, run later this same tick, after
  // tickPoolBufferFill), unrelated to Storage or this tick pipeline entirely.
  // tickIntroAutoInvest then converts whatever Memory is left over. tickIntroProduction short-circuits to the
  // same-reference no-op once !byteCreated, and tickIntroAutoInvest once bits can't cover even one
  // more unit (their own first-line guards); none of these ever fully freeze, matching the "return
  // the same reference so React can bail out" convention every other no-op path in this function
  // already follows.
  // Honor legacy latches and also reconcile saves that already contain a finished disk.
  const stateAfterMainGameLatch = latchMainGameUnlocked(state)
  // Decays any live Data Stream/pool tap bonus (see tickFillMultiplierDecay) ahead of production
  // itself, so tickIntroProduction/tickPoolBufferFill below both read this tick's already-decayed
  // multiplier rather than lagging a tick behind.
  const stateAfterFillMultiplierDecay = tickFillMultiplierDecay(elapsedSeconds)(stateAfterMainGameLatch)
  const stateAfterProduction = productionPause === 'compile'
    ? stateAfterFillMultiplierDecay : tickIntroProduction(elapsedSeconds)(stateAfterFillMultiplierDecay)
  const stateAfterProvision = tickPoolResetReprovision(tickProvisionDisk(elapsedSeconds)(tickSpeedUpgradeDrain(elapsedSeconds)(tickCapacityUpgradeDrain(elapsedSeconds)(stateAfterProduction))))
  // First pass advances in-flight read-cache flushes and refills the read cache, so write caches
  // (which draw the pool buffer after the read cache's claim) run second. The last pass uses 0
  // elapsed so flush countdowns are not applied twice per tickGame — it only starts new flushes
  // (the timed refill needs elapsed time), e.g. after an expedited transfer emptied a smaller disk.
  const stateAfterReadCache = tickDiskAutoFill(elapsedSeconds)(stateAfterProvision)
  const stateAfterWriteCache = tickDiskWriteCache(elapsedSeconds)(stateAfterReadCache)
  const stateAfterStorage = tickDiskAutoFill(0)(stateAfterWriteCache)
  // After a Foundry reset, auto-press Combine / Provision Disk / Upgrade Data Stream up to
  // foundryResetCaps.
  const stateAfterFoundryConvenience = tickFoundryResetConvenience(stateAfterStorage)
  // Every tier boundary (Core->Node through Supercomputer->Megacomputer) fires here, lowest tier
  // first so a single tick can cascade upward through every unlocked step in a row — see
  // AUTO_MERGE_TICKERS and issue #321. Each ticker both auto-starts a reserve merge (once that
  // boundary's input is completely full) and counts down any merge already in flight. A Booster
  // bought via tickDataLakeAutoConvert below (after this tick's own tickPoolBufferFill fills the
  // lakes) only cascades through this chain starting NEXT tick — a one-tick lag, imperceptible at
  // TICK_RATE_MS.
  const stateAfterAutoMergeTimers = AUTO_MERGE_TICKERS.reduce((tickState, tick) => tick(elapsedSeconds)(tickState), stateAfterFoundryConvenience)
  // Manual Charge: one unit per second from the top row to the bottom row, then an instant 8→1 merge (#1033).
  const stateAfterAutoMerges = tickComputeCharges(elapsedSeconds)(stateAfterAutoMergeTimers)
  // Counts an active Compute Boost's remaining duration down (Auto Boost itself fires at login, see applyLoginAutoBoost).
  const stateAfterComputeBoost = tickComputeBoost(elapsedSeconds)(stateAfterAutoMerges)
  const factoryWaitingForDisk = !stateAfterComputeBoost.intro.mainGameUnlocked &&
    isStorageUnlocked(stateAfterComputeBoost) && !isIsolatedFactoryRun(stateAfterComputeBoost)
  const factoryPaused = productionPause === 'factory' || factoryWaitingForDisk
  const stateAfterIntro = factoryPaused ? stateAfterComputeBoost : tickIntroAutoInvest(stateAfterComputeBoost)
  // Each unlocked pool's own local buffer (see tickPoolBufferFill) tops up from whatever's left of
  // the shared Data Stream AFTER tier01's own bootstrap conversion (tickIntroAutoInvest) and Queued
  // Capacity above have already had first claim this tick — pools fill from genuine leftover
  // throughput, never competing with the main-game-unlock gate or a Capacity doubling in flight.
  // One tick's lag before a topped-up buffer is visible to that same tick's own cache fill
  // (tickDiskAutoFill, which already ran earlier this tick) is imperceptible at TICK_RATE_MS.
  const stateAfterPoolRefill = tickPoolBufferFill(elapsedSeconds)(stateAfterIntro)
  const stateAfterPoolBufferFill = tickDataLakePoolDrain(elapsedSeconds, stateAfterIntro)(stateAfterPoolRefill)
  // Advances every lake's own one-shot autoConvertActive automation, now that this tick's own
  // overflow fill above has had its chance to fund it — see tickDataLakeAutoConvert/buyBooster.
  const stateAfterDataLakeBuy = tickDataLakeAutoConvert(stateAfterPoolBufferFill)
  // Then every lake's timed buffer → disk / consolidation transfers (#1087): after the buy step, so a
  // full buffer pays for a Booster before it is committed to a transfer.
  const stateAfterDataLakeAutoConvert = tickDataLakeTransfers(elapsedSeconds)(stateAfterDataLakeBuy)
  const stateAfterFlops = tickAutoHyperscaler(tickComputeFlopsAutobuyers(elapsedSeconds)(
    tickComputeFlops(elapsedSeconds)(stateAfterDataLakeAutoConvert),
  ))

  const autoPurgeLevel = stateAfterFlops.autoPurge ?? null
  // Paused (see setAutoPurgeEnabled/CLAUDE.md's "pause/resume" bullet) is treated exactly like
  // "never bought" for every automation purpose below — the level and any PP already spent stay
  // untouched, and the manual Prestige button keeps working regardless, but tickGame itself
  // neither accumulates the attempt budget nor fires purgeGame automatically while paused.
  const autoPurgeActive = autoPurgeLevel !== null && (stateAfterFlops.autoPurgeEnabled ?? true)

  // Storage's own pull-based funding runs last, through every branch below, against this tick's
  // FINAL tier levels (post autobuyer/Scale Up) — isDiskPullEligible depends on them, so a level
  // that only just became pull-eligible once its tier leveled up THIS tick still pulls the same
  // tick. Byte Foundry has no proactive knowledge of Byte Factory state: tickDiskPull only ever
  // fills a fresh, zero-progress level from a full built disk of the matching size — see
  // isDiskPullEligible/pullDiskForCurrentLevel. Auto-fill already ran above (see
  // stateAfterStorage / the storage pipeline), ahead of tickIntroAutoInvest, since it has no such
  // dependency on any tier's level. A same-reference no-op when nothing qualifies, so calling it
  // costs nothing when Storage isn't in play at all.
  // When a pull actually empties a disk, re-run tickDiskAutoFill (0 elapsed) so a newly eligible
  // read-cache flush can start the same tick — scoped to a real pull change. The cache's timed refill
  // from Staging resumes on the next real tick.
  // tickDiskLevelOneCachePull runs after that: every tier still sitting at its own level 1 with no
  // fresh disk pull this tick draws directly from its pool's own local cache instead (see
  // isDiskPullEligible's disk-vs-cache ordering) — the only path any level past 1 ever had into a
  // built disk or cache is via a fresh, zero-progress start; a level with partial progress waits
  // for the tier's next level instead of being topped off.
  const tickStorage = beforeStorage => {
    const afterCache = factoryPaused ? beforeStorage
      : tickDiskLevelOneCachePull(tickDiskPull(beforeStorage))
    // A queued Provision Disk build (see queueDiskBuild) takes its turn here, once this tick's own
    // disk pull/cache pull have had first claim on the forced-priority state.
    const afterQueuedBuild = tickQueuedDiskBuild(elapsedSeconds)(tickAutoProvisionLowerDiskSizes(elapsedSeconds)(afterCache))
    // 0 elapsed: start any newly eligible read-cache flushes after a pull emptied a slot;
    // countdown continues on the next ordinary tickGame pass. A queued build firing this tick
    // doesn't add any newly-fillable slot itself (its size stays IO-locked until the build
    // finishes), but re-running this is harmless and keeps the same "refresh after any Storage
    // change" shape the pull branch already uses.
    const afterStorage = latchMainGameUnlocked(afterQueuedBuild === beforeStorage ? beforeStorage : tickDiskAutoFill(0)(afterQueuedBuild))
    return observeFoundryBuffers
      ? observeFoundryBufferChurn(state, stateAfterProduction, stateAfterIntro, stateAfterPoolRefill, afterStorage)
      : afterStorage
  }

  // Once at/above PURGE_THRESHOLD, everything freezes — no passive production, no autobuyer
  // purchases — until the player purges. Returning the same reference (rather than an
  // equivalent copy) lets React's setState bail out of re-rendering while frozen, same as any
  // other no-op action; that optimization only applies when Auto-Prestige isn't bought (or is
  // currently paused) at all, since its attempt budget (see below) needs to keep accumulating
  // even while otherwise frozen. Storage's own auto-fill/auto-pull still run through every
  // branch here — like tickDiskPull/convertIntroBitsToKilobytes, they pay from a separate currency
  // pool and deliberately bypass this freeze entirely, so a player who's crossed the Prestige
  // threshold hasn't manually purged yet still gets disks pulled into fresh tier levels
  // automatically.
  // The first disk and a manual Purge hold Factory without stopping Foundry/Power/Flops.
  if (factoryPaused) return tickStorage(stateAfterFlops)
  if (isProductionFrozen(stateAfterFlops)) {
    if (!autoPurgeActive) return tickStorage(stateAfterFlops)
    const nextBudget = (stateAfterFlops.autoPurgeAttemptBudget ?? 0) + getAutoPurgeAttemptRate(stateAfterFlops) * elapsedSeconds
    // A completed attempt (budget >= 1, with a small epsilon tolerance for the same repeated-
    // fractional-elapsedSeconds floating-point drift described on TICK_ACCUMULATION_EPSILON)
    // only actually purges once Money has reached PURGE_THRESHOLD — which it already has,
    // here, by definition of this branch — so it always fires as soon as the budget crosses 1.
    // purgeGame's own reset zeroes the budget back out; no need to pass the incremented value
    // in, it would just be discarded.
    if (nextBudget >= 1 - TICK_ACCUMULATION_EPSILON && isAutoPurgeReady(stateAfterFlops)) {
      const purged = purgeGame(stateAfterFlops, elapsedSeconds)
      // Do not add this Challenge tick's storage pull to the just-resumed ordinary run.
      return getActiveChallenge(stateAfterFlops) && stateAfterFlops.challenges.pausedFactory ? purged : tickStorage(purged)
    }
    return tickStorage({ ...stateAfterFlops, autoPurgeAttemptBudget: nextBudget })
  }

  // Passive Purge-count production-speed bonus (1 until the speed bonus is bought — see getPrestigeProductionMultiplier).
  const purgeBonusCount = stateAfterFlops.prestigeSpeedBonusUnlocked ? clampNonNegative(stateAfterFlops.purge.count) : 0
  const multiplier = getPlaytimeProductionMultiplier(stateAfterFlops) * getAchievementProductionMultiplier(stateAfterFlops) * getDailyStreakMultiplier(stateAfterFlops)
  // Scale Up's per-tier multipliers, unlike the Purge-count bonus above, need no unlock
  // threshold — each applies as soon as that tier has a positive scaleUpTierCounts entry
  // (see scaleUpGame).

  // Apply autobuyers: for each unlocked (non-null) tier, accumulate a fractional purchase-attempt
  // budget (see createInitialGameState) at a flat rate of 1 per real second — the tickspeed
  // multiplier level no longer affects this cadence (it drives production instead, see
  // getTickspeedProductionMultiplier below) — scaled by elapsedSeconds so the real-world attempt
  // cadence stays identical regardless of how often tickGame itself is called (see TICK_RATE_MS in
  // layers.js), then fire one purchase attempt per whole unit of budget, carrying any fractional
  // remainder into the next tick. If a batch can't be afforded, the loop stops WITHOUT spending the
  // budget already accumulated for this attempt — it stays banked so a stretch of being broke
  // doesn't cost any attempts, only delays them until funds catch up. buyTierQuantity re-validates
  // internally and returns the state unchanged when a purchase fails. Every tier is costed in the
  // same resource (Money), so autobuyers compete for the same pool — processed lowest tier first
  // (KB → QB). Jump the Queue moves zero-owned tiers first, keeping ladder order in each group.
  const prioritizeEmptyTiers = zeroOwnedAutobuyerPriority
    || (ACHIEVEMENTS_FEATURE.enabled && isAchievementEarned(stateAfterFlops, 'jumpTheQueue'))
  const autobuyerOrder = prioritizeEmptyTiers
    ? [...TIER_DEFINITIONS].sort(
      (a, b) => Number((stateAfterFlops.owned?.[a.id] ?? 0) > 0) - Number((stateAfterFlops.owned?.[b.id] ?? 0) > 0),
    )
    : TIER_DEFINITIONS
  const stateAfterAutobuyers = autobuyerOrder.reduce((s, tier) => {
    const level = s.autobuyers[tier.id] ?? null
    // Paused (see setAutobuyerEnabled) is treated exactly like "never unlocked" here — the
    // attempt-budget accumulation below is skipped entirely too, so a paused stretch banks no
    // attempts, same as tickGame's other paused automations.
    if (level === null || !isTierUnlocked(s)(tier) || !(s.autobuyersEnabled?.[tier.id] ?? true)) return s
    // Jump Start only replaces the wait for a tier's first paid purchase. Buy one
    // generator at its normal price, even in level/bulk mode. The next attempt
    // starts a fresh interval, so a banked budget can't buy a second one now.
    if (s.autobuyerJumpStartUnlocked === true && !isIsolatedFactoryRun(s) && getTierPurchasedCount(s, tier.id) === 0) {
      const first = buyTierQuantity(tier.id, 1)(s)
      if (first !== s) return {
        ...first,
        autobuyerAttemptBudgets: { ...first.autobuyerAttemptBudgets, [tier.id]: 0 },
      }
    }
    let result = s
    let budget = (s.autobuyerAttemptBudgets[tier.id] ?? 0) + elapsedSeconds / getAutobuyerIntervalSeconds(s, tier.id)
    // The epsilon tolerance absorbs the same repeated-fractional-elapsedSeconds floating-point
    // drift as tierProductionAccumulators (see TICK_ACCUMULATION_EPSILON) — without it, ten
    // 0.1-elapsedSeconds calls at the baseline rate sum to 0.9999999999999999, one shy of
    // triggering a purchase that should fire exactly on schedule.
    // ⚡ Bolt Optimization: Replaced O(attempts) state-cloning loop with an O(1) mathematical batch calculation within the current level.
    // Instead of processing the budget one attempt (of size blockMax) at a time, we calculate the max attempts affordable
    // and process them all in a single state update, bounded by the level boundary where the unit cost changes.
    // Expected impact: Speeds up long-running bulk purchases (offline progress) by several orders of magnitude and reduces CPU / memory thrashing.
    while (budget >= 1 - TICK_ACCUMULATION_EPSILON) {
      const attempts = Math.floor(budget + TICK_ACCUMULATION_EPSILON)
      if (attempts <= 0) break

      const levelProgress = result.purchaseLevelProgress?.[tier.id] ?? 0
      // Bulk: speed upgrades past the interval floor double how many whole clean levels one attempt may
      // buy (getAutobuyerBulkLevels) — as many as are affordable up to that limit; with none affordable
      // it falls through to the ordinary single-level path. Buy max never applies here.
      if (autobuyerBatchSize === AUTOBUYER_UNIT_BATCH) {
        const nextUnit = buyTierQuantity(tier.id, 1)(result)
        if (nextUnit === result) break
        result = nextUnit
        budget -= 1
        continue
      }
      const bulkLevels = getAutobuyerBulkLevels(result, tier.id)
      if (bulkLevels > 1 && levelProgress === 0) {
        const bulked = buyTierUpToLevels(tier.id, bulkLevels)(result)
        if (bulked !== result) {
          result = bulked
          budget -= 1
          continue
        }
      }
      // One attempt = one whole level: a fresh level when fully affordable, or the remainder of a
      // partly bought level when that remainder is fully affordable. Never a partial purchase.
      if (!canAffordRestOfTierLevel(result, tier)) break
      const next = buyTierQuantity(tier.id, Number.MAX_SAFE_INTEGER)(result)
      if (next === result) break // safety guard, shouldn't happen unless frozen
      result = next
      budget -= 1
    }
    return {
      ...result,
      autobuyerAttemptBudgets: { ...result.autobuyerAttemptBudgets, [tier.id]: budget },
    }
  }, stateAfterFlops)

  const newResources = { ...stateAfterAutobuyers.resources }
  const newOwned = { ...stateAfterAutobuyers.owned }
  let newlyProducedTierIds
  const newAccumulators = { ...stateAfterAutobuyers.tierProductionAccumulators }
  // F2 Write Lock: Factory tier production is halted while a halt runs — the halt carried into this tick, or one an
  // autobuyer purchase just (re)started this tick.
  const haltNow = Math.max(haltSeconds, clampNonNegative(stateAfterAutobuyers.challenges?.run?.haltSeconds))
  const productiveSeconds = Math.max(0, elapsedSeconds - haltNow)
  // A fully halted tick delivers nothing at all (banked accumulators wait, even if a tickspeed upgrade shortened the period).
  const productionHalted = haltNow > 0 && productiveSeconds <= 0

  TIER_DEFINITIONS.forEach(tier => {
    if (!isTierUnlocked(stateAfterAutobuyers)(tier)) return
    if (productionHalted) return

    // Each tier only delivers production once every getEffectiveTierTickSpeedSeconds(state,
    // tier.id) seconds, as a single batch — and each completed tick period delivers exactly one
    // "tick's worth" (owned × multipliers), not one tick's worth per elapsed second within it.
    // This means a slower tier's actual per-second throughput is reduced (divided by its own
    // effective tickspeed) compared to a tier that ticks every second — a real slowdown, not just
    // a delayed delivery of the same total (see tierProductionAccumulators above). The per-tier
    // tickspeed multiplier and the global tickspeed multiplier both shrink this effective period —
    // they speed up how *often* a batch lands, not how big it is (see "Tickspeed multiplier"/"The
    // global tickspeed multiplier" in CLAUDE.md). Any partial tick below a full period stays
    // banked for the next tick. TICK_ACCUMULATION_EPSILON absorbs the floating-point drift of
    // repeatedly summing a fractional elapsedSeconds (e.g. ten additions of 0.1 land on
    // 0.9999999999999999, not 1) so a delivery isn't delayed by a stray tick.
    const tickSpeed = getEffectiveTierTickSpeedSeconds(stateAfterAutobuyers, tier.id)
    const accumulated = (newAccumulators[tier.id] ?? 0) + productiveSeconds
    const ticksElapsed = Math.floor((accumulated + TICK_ACCUMULATION_EPSILON) / tickSpeed)
    newAccumulators[tier.id] = accumulated - ticksElapsed * tickSpeed
    if (ticksElapsed <= 0) return

    // Floored so owned/resources stay integer-valued: owned and ticksElapsed are integers, but the
    // other factors can be fractional (tierMultiplier once Level power achievements raise the base,
    // the Purge-count production multiplier, e.g. 23 Purges → ×3.3, the Flops boost, a challenge's
    // production lever / Half Duplex, a scaleUpPower lever), so the whole product is floored — and a
    // factor below 1 (challenge production) can floor a small credit to 0. Neither tickspeed multiplier appears in this
    // formula at all anymore — they've already done their work by shrinking tickSpeed above, which
    // is what grew ticksElapsed.
    // F10 Flat Rate: no per-level multiplier for the challenged tier; F1 Half Duplex halves its production.
    const tierMultiplier = getChallengeEffectTier(stateAfterAutobuyers, 'flatRate') === tier.id ? 1 : getPurchaseMilestoneMultiplier(stateAfterAutobuyers.purchaseLevels?.[tier.id] ?? 1, getLevelMultiplierBase(stateAfterAutobuyers))
    const challengeProductionMultiplier = getChallengeProductionMultiplier(stateAfterAutobuyers, tier.id)
    // Compute Boost lanes (see getFactoryTierBoostMultiplier) add up on the Factory tiers they cover —
    // Memory gets them too (see tickIntroProduction); a tier no lane covers stays at 1.
    const computeBoostMultiplier = getFactoryTierBoostMultiplier(stateAfterAutobuyers.intro, TIER_INDEX_BY_ID[tier.id] + 1)
    const flopsBoostMultiplier = getComputeFlopsTierProductionMultiplier(stateAfterAutobuyers, tier.id)
    const scaleUpMultiplier = getTierScaleUpMultiplier(stateAfterAutobuyers, tier.id)
    const baseProduction = (stateAfterAutobuyers.owned[tier.id] ?? 0) * ticksElapsed * multiplier * scaleUpMultiplier * tierMultiplier * challengeProductionMultiplier * computeBoostMultiplier * flopsBoostMultiplier
    // Apply the additive bonus before flooring. Multiplying an integer batch by 1.4
    // directly can produce 62.999… for an exact 63 (45 × 1.4).
    const bonusNumerator = baseProduction * purgeBonusCount
    const purgeExtra = purgeBonusCount === 0 ? 0
      : Number.isFinite(bonusNumerator)
        ? bonusNumerator / (1 / PRESTIGE_SPEED_BONUS_PER_PURGE)
        : baseProduction * (purgeBonusCount * PRESTIGE_SPEED_BONUS_PER_PURGE)
    const production = Math.floor(baseProduction + purgeExtra)

    // Bytes and Bits are ONE pool (MONEY_ID): tier01 produces whole Bytes (the tier row's "+N B"),
    // credited as production × BITS_PER_BYTE Bits. There is no separate Bytes balance.
    if (tier.producesResourceId === BYTES_ID) {
      if (production > 0) {
        newResources[MONEY_ID] = clampNonNegative(
          (newResources[MONEY_ID] ?? 0) + production * BITS_PER_BYTE,
        )
      }
    } else {
      newResources[tier.producesResourceId] = clampNonNegative((newResources[tier.producesResourceId] ?? 0) + production)
    }
    // If the produced resource is also a tier (generator), add to owned count — not for the
    // separate Factory Bytes pool (BYTES_ID) or other non-tier resources.
    const outputTierId = tier.producesResourceId
    if (TIER_BY_ID[outputTierId]) {
      const previousOwned = newOwned[outputTierId] ?? 0
      const nextOwned = clampNonNegative(previousOwned + production)
      newOwned[outputTierId] = nextOwned
      // Production never changes purchase levels. A hidden tier can only
      // become visible here when its first unit arrives. Don't scan all tiers
      // again on ordinary ticks, or re-credit a reveal already made by a buy.
      if (previousOwned === 0 && nextOwned > 0 && TIER_INDEX_BY_ID[outputTierId] > 0) {
        (newlyProducedTierIds ??= []).push(outputTierId)
      }
    }
  })

  // Last-tier level credit (see getLastTierLevelCreditIntervalSeconds): exactly 1 unit each interval, independent of its
  // balance/owned count/production. The timer banks elapsed seconds toward the next credit (not fractional units).
  let levelCreditTimer = stateAfterAutobuyers.lastTierLevelCreditTimer ?? 0
  const creditTier = TIER_BY_ID[getLastTierId()]
  const creditLevels = Math.max(0, (stateAfterAutobuyers.purchaseLevels?.[creditTier.id] ?? 1) - 1)
  if (creditLevels > 0 && isAchievementEarned(stateAfterAutobuyers, 'quettaSpent') && isTierUnlocked(stateAfterAutobuyers)(creditTier) && !productionHalted) {
    const interval = getLastTierLevelCreditIntervalSeconds(creditLevels)
    levelCreditTimer += productiveSeconds
    const credits = Math.floor(levelCreditTimer / interval + TICK_ACCUMULATION_EPSILON)
    if (credits > 0) {
      levelCreditTimer = Math.max(0, levelCreditTimer - credits * interval)
      newResources[creditTier.id] = clampNonNegative((newResources[creditTier.id] ?? 0) + credits)
      newOwned[creditTier.id] = clampNonNegative((newOwned[creditTier.id] ?? 0) + credits)
    }
  }

  let producedState = latchAccelerateReveal({
    ...stateAfterAutobuyers,
    lastTierLevelCreditTimer: levelCreditTimer,
    resources: newResources,
    owned: newOwned,
    tierProductionAccumulators: newAccumulators,
    purge: checkMilestones(newResources, stateAfterAutobuyers.purge),
    // Auto-Prestige's attempt budget keeps accumulating during ordinary (non-frozen) play too —
    // "every 1000 seconds once unlocked" runs continuously in the background, it doesn't only
    // start counting once Money first reaches PURGE_THRESHOLD — but it can only ever actually fire from
    // the frozen branch above once Money has actually gotten there, or from the DeGoogol branch below
    // once DeGoogol is unlocked. Paused (autoPurgeActive
    // false) stops this accumulation too, same as the frozen branch above.
    ...(autoPurgeActive ? {
      autoPurgeAttemptBudget: (stateAfterAutobuyers.autoPurgeAttemptBudget ?? 0) + getAutoPurgeAttemptRate(stateAfterAutobuyers) * elapsedSeconds,
    } : {}),
  })

  if (newlyProducedTierIds) {
    for (const tierId of newlyProducedTierIds) {
      producedState = recordTierVisibilityTransition(stateAfterAutobuyers, producedState, tierId)
    }
  }

  // A Daily challenge run (dailyChallenges.js) carries `runPeaks`: the highest balance, owned units, purchase
  // levels and Accelerate level it has reached. They are sampled from the state just BEFORE the reset
  // automations below run, so a milestone an autobuyer reached in this tick still counts when a reset wipes it in the
  // same tick. The main save never has the field.
  // Resets rebuild the state from scratch and drop the field, so it is re-attached once the resets are done.
  const sampledPeaks = producedState.runPeaks ? mergeRunPeaks(producedState.runPeaks, producedState) : null
  // Overflow achievement: record a past-Googol balance before any automated soft reset (Purge/Overclock/Scale Up) can discard it.
  let tickState = isOverflowModeUnlocked(producedState) && clampNonNegative(producedState.resources[MONEY_ID]) >= PURGE_THRESHOLD
    ? bumpAchievementCounter(producedState, 'overflowPurges', 1, 'max')
    : producedState

  // RESET PRIORITY: every reset automation runs BEFORE any spend, and bigger resets before smaller ones —
  // Purge (DeGoogol) > Overclock > Scale Up > Restage — so two automations never conflict in one tick: the bigger
  // reset wipes the state and the smaller reset / spends then re-validate against (and no-op on) the result.
  // DeGoogol (Auto-Prestige interval ≤ OVERFLOW_MODE_MAX_INTERVAL_SECONDS): Auto-Prestige fires
  // here while production keeps running — the frozen branch above is skipped entirely.
  if (
    isOverflowModeUnlocked(tickState)
    && autoPurgeActive
    && clampNonNegative(tickState.resources[MONEY_ID]) >= getPurgeGoalBits(tickState)
  ) {
    const budget = tickState.autoPurgeAttemptBudget ?? 0
    if (budget >= 1 - TICK_ACCUMULATION_EPSILON && isAutoPurgeReady(tickState)) {
      const resumingFactory = getActiveChallenge(tickState) && tickState.challenges.pausedFactory
      tickState = purgeGame(tickState, elapsedSeconds)
      if (resumingFactory && !getActiveChallenge(tickState)) return tickState
    }
  }

  // Auto Overclock (PP unlock): claims Overclock whenever eligible, at most once per interval.
  // overclockGame re-validates eligibility internally.
  const stateAfterOverclock = tickState.autoOverclock
    && (tickState.autoOverclockEnabled ?? true)
    ? runGlobalIntervalAutomation(tickState, elapsedSeconds, 'overclock', overclockGame)
    : tickState

  // If Auto Scale Up is bought (see applyAutobuyerMilestones), trigger a Scale Up whenever eligible, at most
  // once per 'scaleUp' interval. scaleUpGame re-validates the current target's completed-level
  // requirement (see getScaleUpRequirement) and the production freeze. Gated on autoScaleUpEnabled
  // (see setAutoScaleUpEnabled); the manual Scale Up button is unaffected.
  const stateAfterAutoScaleUp = stateAfterOverclock.autoScaleUp
    && (stateAfterOverclock.autoScaleUpEnabled ?? true)
    ? runGlobalIntervalAutomation(stateAfterOverclock, elapsedSeconds, 'scaleUp', autoScaleUpGame)
    : stateAfterOverclock

  // Auto Restage (PP unlock, needs Auto Speed Up; parallel to Auto Scale Up): spends the whole XP
  // balance on the last tier's XP tickspeed whenever consumeXpForLastTierTickspeed allows (unlocked,
  // last tier owned > 0, XP >= minimum, not frozen), at most once per 'restage' interval — that
  // function re-validates and no-ops otherwise.
  const stateAfterRestage = stateAfterAutoScaleUp.autoXpTickspeed
    && (stateAfterAutoScaleUp.autoXpTickspeedEnabled ?? true)
    ? runGlobalIntervalAutomation(stateAfterAutoScaleUp, elapsedSeconds, 'restage', s => consumeXpForLastTierTickspeed(s.purge.xp)(s))
    : stateAfterAutoScaleUp

  // Spends (tier / global tickspeed autobuyers) come last and act on the post-reset state.
  const stateAfterResets = sampledPeaks ? { ...stateAfterRestage, runPeaks: sampledPeaks } : stateAfterRestage
  // Only a tier whose tierTickspeedAutobuyer is unlocked (see applyAutobuyerMilestones)
  // self-upgrades its own tickspeed multiplier level one step per tick whenever affordable — no
  // manual click needed. buyTickspeedMultiplier re-validates internally (affordability, frozen state, tier
  // itself unlocked) and returns the same state unchanged when a level isn't affordable yet. Unlike the
  // rate-accumulating budgets above, this is edge-triggered on affordability rather than a banked
  // rate, so it needs no elapsedSeconds scaling — calling tickGame more often (see TICK_RATE_MS)
  // only makes it react sooner after becoming affordable, not more often per real second.
  // The last tier's XP-funded upgrade has its own PP-unlocked autobuyer (autoXpTickspeed, the Restage reset above).
  const stateAfterAutomation = TIER_DEFINITIONS.reduce((s, tier) => {
    // Gated on tierTickspeedAutobuyerEnabled (see setTierTickspeedAutobuyerEnabled) — paused
    // behaves exactly as if tierTickspeedAutobuyer were still false, for automation purposes only.
    if (!s.tierTickspeedAutobuyer?.[tier.id] || !(s.tierTickspeedAutobuyerEnabled?.[tier.id] ?? true)) return s
    const attempt = x => buyTickspeedMultiplier(tier.id)(x)
    const { state: next, budget } = runIntervalAutomation(
      s, elapsedSeconds, getTierTickspeedIntervalSeconds(s, tier.id), s.tierTickspeedAttemptBudgets?.[tier.id] ?? 0, attempt,
    )
    return { ...next, tierTickspeedAttemptBudgets: { ...next.tierTickspeedAttemptBudgets, [tier.id]: budget } }
  }, stateAfterResets)

  // If the global tickspeed multiplier's autobuyer is bought (see applyAutobuyerMilestones), upgrade
  // it automatically the instant it's affordable — no manual click needed. buyGlobalTickspeedMultiplier
  // re-validates eligibility internally (isGlobalTickspeedMultiplierUnlocked, enough Money, not
  // frozen), so this is the same plain edge-triggered convention as the per-tier tickspeed
  // self-upgrade loop above, not a rate-accumulating budget. Gated on autoGlobalTickspeedEnabled
  // (see setAutoGlobalTickspeedEnabled) — paused behaves exactly as if autoGlobalTickspeed were
  // still false, for automation purposes only.
  const stateAfterGlobalTickspeedAutobuyer = stateAfterAutomation.autoGlobalTickspeed && (stateAfterAutomation.autoGlobalTickspeedEnabled ?? true)
    ? runGlobalIntervalAutomation(stateAfterAutomation, elapsedSeconds, 'speedUp', buyGlobalTickspeedMultiplier)
    : stateAfterAutomation

  const stateBeforeStorage = stateAfterGlobalTickspeedAutobuyer

  return tickStorage(stateBeforeStorage)
}

// A live hold ends if the player leaves or loses the pending Purge. A paid Purge's payout is
// projected by the same formula used when claiming it. Challenge completions have their own goal.
export const clearPurgeWait = state => state.purge?.remindMeLaterWait
  ? { ...state, purge: { ...state.purge, remindMeLaterWait: null } }
  : state

const trackPurgeWait = (elapsedSeconds, before, after) => {
  if (!ACHIEVEMENTS_FEATURE.enabled || elapsedSeconds <= 0 || isAchievementEarned(after, 'remindMeLater')) return after
  const afterMoney = clampNonNegative(after.resources?.[MONEY_ID])
  if (getActiveChallenge(after) || afterMoney < PURGE_THRESHOLD) return clearPurgeWait(after)

  const beforeMoney = clampNonNegative(before.resources?.[MONEY_ID])
  const overflow = isOverflowModeUnlocked(after)
  const payout = overflow ? getPrestigePointsAwarded(afterMoney, after.prestigeDoublePpLevel, true) : null
  const existing = after.purge.remindMeLaterWait
  const uninterrupted = after.purge.count === before.purge.count && beforeMoney >= PURGE_THRESHOLD
    && !getActiveChallenge(before) && isOverflowModeUnlocked(before) === overflow
    && (!before.purge.remindMeLaterWait || existing)
  let startingPp = payout
  let seconds = 0

  if (uninterrupted) {
    let carriedSeconds = existing && (existing.startingPp !== null) === overflow ? existing.seconds : 0
    if (overflow) {
      const beforePayout = getPrestigePointsAwarded(beforeMoney, before.prestigeDoublePpLevel, true)
      startingPp = existing?.startingPp ?? beforePayout
      // PP upgrades between ticks can change the projection before the next production step.
      if ((beforePayout - startingPp) / startingPp >= REMIND_ME_LATER_PP_GROWTH) {
        startingPp = beforePayout
        carriedSeconds = 0
      }
    }
    if (overflow && (payout - startingPp) / startingPp >= REMIND_ME_LATER_PP_GROWTH) {
      startingPp = payout
    } else {
      // Keep fractional ticks without allowing floating-point drift to award at exactly one hour.
      seconds = Math.round((carriedSeconds + elapsedSeconds) * 1e6) / 1e6
    }
  }

  return { ...after, purge: { ...after.purge, remindMeLaterWait: { startingPp, seconds } } }
}

// Ordinary tick, or — inside a live challenge — the challenge-aware stepper (clock, boundaries, rule effects).
export const tickGame = (elapsedSeconds, autobuyerBatchSize = 1, { zeroOwnedAutobuyerPriority = false, isActivePlay = true, observeFoundryBuffers = false, productionPause: requestedPause = null } = {}) => initialState => {
  const productionPause = isActivePlay ? requestedPause : null
  const uncredited = observeFoundryBuffers ? initialState : clearFoundryBufferObservation(initialState)
  const state = productionPause === 'reboot' || isIsolatedFactoryRun(uncredited)
    ? uncredited : tickPurgeDividend(uncredited, elapsedSeconds)
  // Only live manual presentation can hold production. Sprint and Hackathon
  // wall clocks are reconciled outside this engine step and are never held.
  if (productionPause === 'reboot') return detectAchievements(state)
  const stepped = getActiveChallenge(state) && elapsedSeconds > 0
    ? tickChallengeRun(elapsedSeconds, autobuyerBatchSize, state, zeroOwnedAutobuyerPriority, observeFoundryBuffers)
    : tickGameCore(elapsedSeconds, autobuyerBatchSize, 0, zeroOwnedAutobuyerPriority, observeFoundryBuffers, productionPause)(state)
  // The completion tick was Challenge time, not time spent in the resumed Factory.
  if (state.challenges?.pausedFactory && getActiveChallenge(state) && !getActiveChallenge(stepped)) return detectAchievements(stepped)
  const next = detectAchievements(isActivePlay ? trackPurgeWait(elapsedSeconds, state, stepped) : clearPurgeWait(stepped))
  // Auto-Purge's cycle clock only advances when the game step runs production or automation.
  // Achievement tracking can advance independently while the Factory is frozen.
  if (productionPause === 'factory' || stepped === state || elapsedSeconds <= 0 || next.purge?.count !== state.purge?.count) return next
  return { ...next, purge: { ...next.purge, cycleSeconds: clampNonNegative(next.purge.cycleSeconds ?? 0) + elapsedSeconds } }
}

// Real elapsed seconds away, capped at capSeconds (the save's getMaxOfflineSeconds; MAX_OFFLINE_SECONDS,
// the 24h hard ceiling, when omitted). At or below
// OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS, simulated at 100% speed (no reduction); beyond
// it, the entire (capped) duration is scaled down by OFFLINE_PROGRESS_SPEED_MULTIPLIER instead —
// then floored either way to give the number of 1-second ticks applyOfflineProgress will simulate.
export const getOfflineEffectiveSeconds = (elapsedRealSeconds, capSeconds = MAX_OFFLINE_SECONDS) => {
  const cappedSeconds = Math.min(clampNonNegative(elapsedRealSeconds), capSeconds, MAX_OFFLINE_SECONDS)
  const speedMultiplier = cappedSeconds > OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS
    ? OFFLINE_PROGRESS_SPEED_MULTIPLIER
    : 1
  return Math.floor(cappedSeconds * speedMultiplier)
}

// Catches a save up on the time it was closed/backgrounded by replaying tickGame one simulated
// second at a time (rather than a single call with a large elapsedSeconds) so autobuyers get the
// same one-purchase-attempt-per-second cadence they'd have had if the game had stayed open — at
// full speed for a short absence, 50% speed beyond OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS
// (see getOfflineEffectiveSeconds above), and capped to the save's own Sleep mode cap
// (getMaxOfflineSeconds) of real time either way. tickGame unconditionally drives both the main-game tiers and the Byte Foundry
// (tickIntroProduction/tickIntroAutoInvest/tickStorage*), so this same speed and cadence apply to
// the entire game, not just tiers.
export const applyOfflineProgress = (elapsedRealSeconds, autobuyerBatchSize = 1) => state => {
  const effectiveSeconds = getOfflineEffectiveSeconds(elapsedRealSeconds, getMaxOfflineSeconds(state))
  let result = state
  for (let i = 0; i < effectiveSeconds; i++) {
    result = tickGame(1, autobuyerBatchSize, { isActivePlay: false })(result)
  }
  return recordSleepAbsence(elapsedRealSeconds)(result)
}

// Measure one real-world absence, not the capped/slowed production payout.
export const recordSleepAbsence = elapsedRealSeconds => state => {
  const sleepHours = Math.min(24, Math.floor(clampNonNegative(elapsedRealSeconds) / 3600))
  return sleepHours > 0 ? bumpAchievementCounter(state, 'longestSleepHours', sleepHours, 'max') : state
}

// Rewarded-video top-up for a reduced-speed offline catch-up: the simulated seconds still owed to
// bring an absence from OFFLINE_PROGRESS_SPEED_MULTIPLIER up to 100% speed (the capped real elapsed
// time minus what getOfflineEffectiveSeconds already granted). 0 for a short absence that already
// ran at full speed.
export const getOfflineRewardBonusSeconds = (elapsedRealSeconds, capSeconds = MAX_OFFLINE_SECONDS) =>
  Math.floor(Math.min(clampNonNegative(elapsedRealSeconds), capSeconds, MAX_OFFLINE_SECONDS))
    - getOfflineEffectiveSeconds(elapsedRealSeconds, capSeconds)

// Replays the bonus seconds above with the same one-tick-per-simulated-second cadence as
// applyOfflineProgress, so 50% catch-up + this bonus = the full absence simulated at 100% speed.
// `capSeconds` is the cap the catch-up itself used (the notice summary's), so a Sleep mode upgrade bought
// between catch-up and claim can't enlarge the bonus; defaults to the state's current cap.
export const applyOfflineRewardBonus = (elapsedRealSeconds, autobuyerBatchSize = 1, capSeconds) => state => {
  const bonusSeconds = getOfflineRewardBonusSeconds(elapsedRealSeconds, capSeconds ?? getMaxOfflineSeconds(state))
  let result = state
  for (let i = 0; i < bonusSeconds; i++) {
    result = tickGame(1, autobuyerBatchSize, { isActivePlay: false })(result)
  }
  return result
}

// "1h 15m" / "15m 30s" / "45s" — used only to summarize the elapsed/simulated duration in the
// offline-progress notice; only ever needs to read up to MAX_OFFLINE_SECONDS (24h), so it has no
// need to express days.
export const formatOfflineDuration = totalSeconds => {
  const seconds = Math.max(0, Math.floor(clampNonNegative(totalSeconds)))
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  if (hours > 0) return `${hours}h ${minutes}m`
  if (minutes > 0) return `${minutes}m ${secs}s`
  return `${secs}s`
}

export const getTierSpendableAmount = (state, tier) =>
  state.resources[tier.costResourceId] ?? 0

export const getTierPurchasedCount = (state, tierId) =>
  state.purchased?.[tierId] ?? 0

const buyTierCore = tierId => state => {
  if (isProductionFrozen(state)) return state
  const tier = getChallengeTier(state, tierId)
  if (!tier || !isTierUnlocked(state)(tier)) return state

  const level = state.purchaseLevels?.[tierId] ?? 1
  const blockSize = getPurchaseBlockSize(state)
  const cost = getTierCost(tier, level)

  if (getTierSpendableAmount(state, tier) < cost) return state

  const newPurchased = getTierPurchasedCount(state, tierId) + 1

  // Advance level/progress directly rather than deriving them from newPurchased after the fact —
  // completing the current level (progress reaching the block size in effect right now, computed
  // from the state *before* this purchase) resets progress to 0 and moves to the next level;
  // otherwise this purchase just increments progress.
  const newProgress = (state.purchaseLevelProgress?.[tierId] ?? 0) + 1
  const completesLevel = newProgress >= blockSize

  const nextState = {
    ...latchAccelerateReveal(state),
    resources: {
      ...state.resources,
      [tier.costResourceId]: clampNonNegative((state.resources[tier.costResourceId] ?? 0) - cost),
      [tierId]: (state.resources[tierId] ?? 0) + 1,
    },
    owned: { ...state.owned, [tierId]: (state.owned[tierId] ?? 0) + 1 },
    purchased: {
      ...state.purchased,
      [tierId]: newPurchased,
    },
    purchaseLevels: {
      ...state.purchaseLevels,
      [tierId]: completesLevel ? level + 1 : level,
    },
    purchaseLevelProgress: {
      ...state.purchaseLevelProgress,
      [tierId]: completesLevel ? 0 : newProgress,
    },
  }

  return recordTierMissionUse(state, latchScaleUpReveal(nextState, tierId), tierId)
}

export const buyTier = (tierId) => state => applyChallengePurchaseEffects(tierId, state, buyTierCore(tierId)(state))

// Buys up to `quantity` units of a tier, capped at the current level's boundary so every unit
// purchased is at the same price. Stops early if a purchase becomes unaffordable.
const buyTierQuantityCore = (tierId, quantity) => state => {
  if (isProductionFrozen(state)) return state
  const tier = getChallengeTier(state, tierId)
  if (!tier || !isTierUnlocked(state)(tier)) return state

  const level = state.purchaseLevels?.[tierId] ?? 1
  const levelProgress = state.purchaseLevelProgress?.[tierId] ?? 0
  const blockSize = getPurchaseBlockSize(state)

  const affordable = getTierAffordableQuantity(
    tier,
    level,
    blockSize,
    levelProgress,
    getTierSpendableAmount(state, tier),
    quantity
  )

  if (affordable <= 0) return state

  const cost = getTierCost(tier, level) * affordable
  const newPurchased = getTierPurchasedCount(state, tierId) + affordable
  const newProgress = levelProgress + affordable
  const completesLevel = newProgress >= blockSize

  const nextState = {
    ...latchAccelerateReveal(state),
    resources: {
      ...state.resources,
      [tier.costResourceId]: clampNonNegative((state.resources[tier.costResourceId] ?? 0) - cost),
      [tierId]: (state.resources[tierId] ?? 0) + affordable,
    },
    owned: { ...state.owned, [tierId]: (state.owned[tierId] ?? 0) + affordable },
    purchased: {
      ...state.purchased,
      [tierId]: newPurchased,
    },
    purchaseLevels: {
      ...state.purchaseLevels,
      [tierId]: completesLevel ? level + 1 : level,
    },
    purchaseLevelProgress: {
      ...state.purchaseLevelProgress,
      [tierId]: completesLevel ? 0 : newProgress,
    },
  }

  return recordTierMissionUse(state, latchScaleUpReveal(nextState, tierId), tierId)
}

export const buyTierQuantity = (tierId, quantity) => state => applyChallengePurchaseEffects(tierId, state, buyTierQuantityCore(tierId, quantity)(state))

// --- Buy max mode --- a player-facing toggle (persisted as a UI preference, see storage.js's
// loadBuyMaxPreference) that makes each manual purchase click buy as many levels as are
// affordable instead of one. Autobuyers are unaffected.
// Unlocked by the "Click fast, buy max" achievement (BUY_MAX_ACHIEVEMENT_ID). The legacy `buyMaxUnlocked` flag (bought with PP
// before this became an achievement) still counts, so old saves keep it.
export const isBuyMaxUnlocked = state => Boolean(state.buyMaxUnlocked) || isAchievementEarned(state, BUY_MAX_ACHIEVEMENT_ID)

// Challenges appears on the first Prestige ever — or earlier, as soon as any Power Auto-charge boundary is bought.
export const isChallengesPageRevealed = state =>
  clampNonNegative(state.purge?.count ?? 0) >= 1 || clampNonNegative(state.era?.count ?? 0) >= 1 || COMPUTE_MERGE_BOUNDARIES.some(boundary => Boolean(state.intro?.[boundary.autoFlagField]))
// Firmware appears as soon as it holds anything usable: whatever reveals Challenges (first Prestige, or a Power
// Auto-charge boundary whose switches live only here) or an unlocked Buy max (Prestige → Purchasing). Each tab and
// category inside stays hidden until its own content is reached (PerksPage).
export const isPerksPageRevealed = state => isChallengesPageRevealed(state) || isBuyMaxUnlocked(state)

// Chains a single-level purchase action (state => state, same-reference no-op when it can't buy)
// until it stops buying, capped at BUY_MAX_ITERATION_CAP. Used for every leveled purchase whose
// own action buys exactly one level per call (per-tier tickspeed, Speed Up, Double PP,
// Auto-Prestige, Flops tiers).
export const repeatPurchaseMax = action => state => {
  let current = state
  for (let i = 0; i < BUY_MAX_ITERATION_CAP; i++) {
    const next = action(current)
    if (next === current) break
    current = next
  }
  return current
}

// Whether `state` can afford everything left in the tier's current level (the whole level when
// progress is 0, else just the unbought remainder).
const canAffordRestOfTierLevel = (state, rawTier) => {
  const tier = getChallengeTier(state, rawTier.id) ?? rawTier
  const level = state.purchaseLevels?.[tier.id] ?? 1
  const blockSize = getPurchaseBlockSize(state)
  const progress = state.purchaseLevelProgress?.[tier.id] ?? 0
  return getTierAffordableQuantity(tier, level, blockSize, progress, getTierSpendableAmount(state, tier), blockSize) >= blockSize - progress
}

// Whether `state` can afford the tier's entire current level from scratch (no partial progress).
const canAffordFullTierLevel = (state, rawTier) => {
  const tier = getChallengeTier(state, rawTier.id) ?? rawTier
  if ((state.purchaseLevelProgress?.[tier.id] ?? 0) > 0) return false
  const level = state.purchaseLevels?.[tier.id] ?? 1
  const blockSize = getPurchaseBlockSize(state)
  return getTierAffordableQuantity(tier, level, blockSize, 0, getTierSpendableAmount(state, tier), blockSize) >= blockSize
}

// Buy max for a Factory tier: buys only FULL levels — as many as are affordable, each from a
// clean slate (zero progress), re-reading the block size/price after every level. A partial level
// never mixes into the same click: if the tier has partial progress, or not even one full level is
// affordable, this click falls back to the ordinary single-level Buy (buyTierQuantity), so the
// partial level gets its own independent click.
const buyTierMaxLevelsCore = tierId => state => {
  if (isProductionFrozen(state)) return state
  const tier = getChallengeTier(state, tierId)
  if (!tier || !isTierUnlocked(state)(tier)) return state
  if (!canAffordFullTierLevel(state, tier)) return buyTierQuantity(tierId, Number.MAX_SAFE_INTEGER)(state)
  let current = state
  for (let i = 0; i < BUY_MAX_ITERATION_CAP && canAffordFullTierLevel(current, tier); i++) {
    const next = buyTierQuantity(tierId, Number.MAX_SAFE_INTEGER)(current)
    if (next === current) break
    current = next
  }
  return current
}

export const buyTierMaxLevels = (tierId) => state => applyChallengePurchaseEffects(tierId, state, buyTierMaxLevelsCore(tierId)(state))

// Buys up to `levels` FULL levels from a clean slate (zero progress) — as many as are affordable,
// fewer than `levels` included — or nothing (same state) if not even one is. Used by autobuyer bulk
// mode, where the mode's level count is only an upper limit.
const buyTierUpToLevelsCore = (tierId, levels) => state => {
  if (isProductionFrozen(state)) return state
  const tier = getChallengeTier(state, tierId)
  if (!tier || !isTierUnlocked(state)(tier)) return state
  let current = state
  for (let i = 0; i < Math.min(levels, BUY_MAX_ITERATION_CAP); i++) {
    if (!canAffordFullTierLevel(current, tier)) break
    const next = buyTierQuantity(tierId, Number.MAX_SAFE_INTEGER)(current)
    if (next === current) break
    current = next
  }
  return current
}

const buyTierUpToLevels = (tierId, levels) => state => applyChallengePurchaseEffects(tierId, state, buyTierUpToLevelsCore(tierId, levels)(state))

// Preview of what one Buy-max click on a Factory tier would buy: the number of FULL levels and
// their total cost. `levels` is 0 when the click would fall back to an ordinary partial-level Buy
// (see buyTierMaxLevels), so callers can keep showing the normal single-level preview then.
export const getTierMaxLevelsPreview = (state, tierId) => {
  const tier = getChallengeTier(state, tierId)
  if (isProductionFrozen(state) || !tier || !isTierUnlocked(state)(tier) || !canAffordFullTierLevel(state, tier)) return { levels: 0, cost: 0, lastLevelCost: 0, partialQuantity: 0, partialCost: 0 }
  // Replay Buy max for affordability, but sum the prices directly. Subtracting
  // two nearly equal balances loses precision when a full level is relatively cheap.
  let current = state
  let cost = 0
  let lastLevelCost = 0
  for (let i = 0; i < BUY_MAX_ITERATION_CAP && canAffordFullTierLevel(current, tier); i++) {
    const next = buyTierQuantity(tierId, Number.MAX_SAFE_INTEGER)(current)
    if (next === current) break
    const level = current.purchaseLevels?.[tierId] ?? 1
    const blockSize = getPurchaseBlockSize(current)
    lastLevelCost = getTierQuantityCost(tier, level, blockSize, 0, blockSize)
    cost += lastLevelCost
    current = next
  }
  // Leftover after the full levels: how many blocks of the NEXT level are still affordable (each
  // full buy ends at zero progress), so callers can render "<levels>+<partial>/<blockSize>".
  const blockSize = getPurchaseBlockSize(current)
  const nextLevel = current.purchaseLevels?.[tierId] ?? 1
  const partialQuantity = Math.min(blockSize - 1, getTierAffordableQuantity(tier, nextLevel, blockSize, 0, getTierSpendableAmount(current, tier), blockSize))
  return {
    levels: (current.purchaseLevels?.[tierId] ?? 1) - (state.purchaseLevels?.[tierId] ?? 1),
    cost,
    lastLevelCost,
    partialQuantity,
    partialCost: partialQuantity > 0 ? getTierQuantityCost(tier, nextLevel, blockSize, 0, partialQuantity) : 0,
  }
}

// --- Byte Foundry (pre-game intro) --- state lives in state.intro (see createInitialGameState
// above); INTRO_* constants live in layers.js. A currency pool entirely separate from Money
// (resources.base) until the manual/auto conversions into owned Kilobytes below. Nothing here ever
// fully freezes — Tap/Combine/Speed/Convert all stay live indefinitely, every cycle,
// with no cap or per-cycle budget on converting bits into Kilobytes.

// Grants `quantity` free units of a tier, mirroring buyTier's owned/resources/purchased/
// purchaseLevels/purchaseLevelProgress bookkeeping exactly (so a granted unit advances level/
// block-progress and counts toward getPurchaseMilestoneMultiplier identically to a manual
// purchase) but skips the cost check/deduction entirely — used by convertIntroBitsToKilobytes and
// tickIntroAutoInvest below, both of which pay from the separate intro bit pool, not the tier's
// own costResourceId.
const grantTierUnits = (tierId, quantity) => state => {
  const tier = TIER_BY_ID[tierId]
  if (!tier || quantity <= 0) return state

  const blockSize = getPurchaseBlockSize(state)
  const currentLevel = state.purchaseLevels?.[tierId] ?? 1
  const currentProgress = state.purchaseLevelProgress?.[tierId] ?? 0
  const currentPurchased = getTierPurchasedCount(state, tierId)

  const totalProgress = currentProgress + quantity
  const levelsGained = Math.floor(totalProgress / blockSize)
  const newProgress = totalProgress % blockSize
  const newLevel = currentLevel + levelsGained
  const newPurchased = currentPurchased + quantity

  const result = {
    ...state,
    resources: { ...state.resources, [tierId]: (state.resources[tierId] ?? 0) + quantity },
    owned: { ...state.owned, [tierId]: (state.owned[tierId] ?? 0) + quantity },
    purchased: { ...state.purchased, [tierId]: newPurchased },
    purchaseLevels: { ...state.purchaseLevels, [tierId]: newLevel },
    purchaseLevelProgress: { ...state.purchaseLevelProgress, [tierId]: newProgress },
  }

  return recordTierMissionUse(state, latchScaleUpReveal(result, tierId), tierId)
}

// Disk sizes the player may provision: ladder steps 1..unlockedDiskSteps. Step 1 is free; every later
// step needs a Foundry reset (unlockNextDiskSizeByFoundryReset). Capped at the full ladder length.
export const getUnlockedDiskSteps = intro => {
  const raw = Math.floor(Number(intro?.unlockedDiskSteps))
  return Math.min(DATA_LAKE_TIER_COUNT * DATA_LAKE_SUB_SIZES.length, Number.isFinite(raw) && raw >= 1 ? raw : 1)
}

// Both Data Stream Bitrate and pool Bandwidth use this exponent. Each new pool closes 10%
// of the gap to 1.0 (factor 0.9). Within a pool, a disk-size unlock initially moves 10%
// toward the next pool's exponent, equivalent to gap factor 0.99. The first and second
// successful Compact Pool earn upgrades for that pool's first and second array transition,
// respectively: their gap factor becomes 0.9. Only unlocked transitions contribute.
export const getDataStreamSpeedExponent = intro => {
  const steps = getUnlockedDiskSteps(intro)
  const poolTransitions = Math.floor((steps - 1) / DATA_LAKE_SUB_SIZES.length)
  const arrayTransitions = steps - 1 - poolTransitions
  let earnedArrayTransitions = 0
  for (let pool = 1; pool <= DATA_LAKE_TIER_COUNT; pool += 1) {
    const unlockedInPool = Math.min(DATA_LAKE_SUB_SIZES.length - 1, Math.max(0, steps - 1 - (pool - 1) * DATA_LAKE_SUB_SIZES.length))
    const recorded = Number(intro?.poolExponentBonuses?.[pool])
    const bonuses = Number.isFinite(recorded) ? Math.min(2, Math.max(0, Math.floor(recorded))) : 0
    earnedArrayTransitions += Math.min(unlockedInPool, bonuses)
  }
  const poolGap = DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED
  const arrayGap = 1 - getReclamationArrayStepGain(intro, (1 - poolGap) ** 2)
  return 1 - (1 - DATA_STREAM_SPEED_EXPONENT_BASE) *
    poolGap ** (poolTransitions + earnedArrayTransitions) *
    arrayGap ** (arrayTransitions - earnedArrayTransitions)
}

// The Data Stream's Speed in BYTES per second for a Speed basis (in bits): (basis in Bytes) ^ exponent
// (default: the base exponent). Never purchased directly — see layers.js's "Data Stream Speed" note.
export const getDataStreamSpeedBytesPerSecond = (basisBits, exponent = DATA_STREAM_SPEED_EXPONENT_BASE) => {
  const basisBytes = basisBits / BITS_PER_BYTE
  if (!Number.isFinite(basisBytes) || basisBytes <= 0) return 0
  return basisBytes ** exponent
}

// The Data Stream's production rate in bits/sec — its derived Speed above expressed in bits
// (× BITS_PER_BYTE). Replaces the old independently-upgraded tickSpeedSeconds/productionMultiplier
// pair: capacity itself is the only purchased progression variable now.
// Reclamation V (the grand reward): Bitrate always matches Capacity — no separate Upgrade Bitrate, one Upgrade does both.
export const isBitrateSyncedToCapacity = intro =>
  RECLAMATION_LEVEL_REWARDS.slice(0, getReclamationLevel(intro)).some(reward => reward.syncedBitrate)

// The basis Bitrate derives from: Capacity itself when synced, otherwise the separately upgraded Speed basis.
export const getSpeedBasisBits = intro =>
  isBitrateSyncedToCapacity(intro) ? intro.capacity ?? 0 : intro.speedCapacity ?? intro.capacity ?? 0

// Gain level = the achievement-synced `bitrateGainLevel`, or the thresholds the current Capacity already meets (identical to the
// achievements' own conditions, so it only covers the tick before detectAchievements syncs). A missing level means full pace.
export const getBitrateGainBits = intro => {
  const thresholds = BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS
  const stored = Math.floor(Number(intro?.bitrateGainLevel))
  if (!Number.isFinite(stored)) return 2 ** thresholds.length
  const reached = thresholds.filter(bits => (intro?.capacity ?? 0) >= bits).length
  return 2 ** Math.min(thresholds.length, Math.max(0, stored, reached))
}

export const getIntroProductionRate = intro =>
  getDataStreamSpeedBytesPerSecond(getSpeedBasisBits(intro), getDataStreamSpeedExponent(intro)) * getBitrateGainBits(intro)

// The Data Stream Buffer's own fill fraction (0..1) — intro.bits over intro.capacity.
export const getDataStreamFillFraction = intro =>
  intro.capacity > 0 ? Math.min(1, intro.bits / intro.capacity) : 0

// The Data Stream's fill-based multiplier percent, before any tap bonus.
export const getDataStreamBaseMultiplierPercent = intro =>
  getFillMultiplierPercent(getDataStreamFillFraction(intro), getFoundrySpeed(intro))

// The displayed fill-based value is separate from the decaying Ping bonus.
export const getDataStreamMultiplierPercent = intro =>
  getDataStreamBaseMultiplierPercent(intro)

// The local Ping bonus speeds both production and running Capacity/Bitrate drains.
export const getDataStreamTapMultiplier = intro =>
  1 + (intro?.dataStreamTapBonusPercent ?? 0) / 100

export const getDataStreamEffectMultiplier = intro => getDataStreamMultiplierPercent(intro) / 100

const getDataStreamUncurvedRate = intro =>
  getIntroProductionRate(intro) * getComputeBoostMultiplier(intro) * getDataStreamTapMultiplier(intro)

// Instantaneous delivery. Production integrates the same curve over elapsed time.
export const getDataStreamDeliveredRate = intro =>
  getDataStreamUncurvedRate(intro) * getDataStreamEffectMultiplier(intro)

export const isIntroUpgradePacingActive = intro =>
  intro?.byteCreated && !intro.mainGameUnlocked && intro.capacity < INTRO_DISK_UNLOCK_CAPACITY

export const getTimedCapacityUpgradeCostBits = intro => {
  if (!isIntroUpgradePacingActive(intro)) return intro.capacity
  // Price each rung against the previous rung's Bitrate. Buying Bitrate can beat this baseline.
  const referenceBasis = Math.max(INTRO_STARTING_CAPACITY, intro.capacity / INTRO_CAPACITY_DOUBLING_STEP)
  const steps = Math.log2(referenceBasis / INTRO_STARTING_CAPACITY)
  const seconds = INTRO_CAPACITY_UPGRADE_BASE_SECONDS + steps * INTRO_CAPACITY_UPGRADE_STEP_SECONDS
  return Math.ceil(seconds * getDataStreamSpeedBytesPerSecond(referenceBasis) * getBitrateGainBits(intro))
}

export const getTimedBitrateUpgradeCostBits = intro => isIntroUpgradePacingActive(intro)
  ? Math.ceil(getIntroProductionRate(intro) * INTRO_BITRATE_UPGRADE_SECONDS)
  : getSpeedUpgradeCostBits(intro)

// The running Upgrade Capacity / Upgrade Speed bar's draw (null when none runs), mirroring
// tickCapacityUpgradeDrain/tickSpeedUpgradeDrain: base Speed × the Data Stream tap bonus (the fill
// multiplier does not apply to upgrades). The drains run right after production, so the draw is never supply-limited.
const UPGRADE_DRAW_MULTIPLIER_PERCENT = 100

export const getRunningUpgradeDraw = intro => {
  const speed = Boolean(intro?.speedUpgradeQueued)
  if (!speed && !intro?.capacityUpgradeQueued) return null
  const cost = speed ? getTimedBitrateUpgradeCostBits(intro) : getTimedCapacityUpgradeCostBits(intro)
  const stored = speed ? intro.speedUpgradeProgress : intro.capacityUpgradeProgress
  const progress = Number.isFinite(stored) && stored > 0 ? stored : 0
  const tapMultiplier = getDataStreamTapMultiplier(intro)
  const multiplierPercent = UPGRADE_DRAW_MULTIPLIER_PERCENT * tapMultiplier
  const rate = getIntroProductionRate(intro) * tapMultiplier
  return { kind: speed ? 'speed' : 'capacity', cost, progress, multiplierPercent, rate }
}

const tapIntroBitCore = state => {
  // Fill-multiplier-bonus mode once Storage itself has been revealed — isStorageUnlocked directly
  // (NOT getVisibleStoragePoolCount(state) >= 1, which pool 1's own special-case always satisfies
  // regardless of actual Capacity — see that function's own doc comment).
  if (state.intro.byteCreated && isStorageUnlocked(state)) {
    // The manual tap bonus is its OWN 0..FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT value, clamped
    // independently of the fill-based reading — a tap at the cap has nothing left to add (same
    // "nothing left to gain" reasoning as tapping an already-full Buffer).
    const priorBonus = state.intro.dataStreamTapBonusPercent ?? 0
    if (priorBonus >= FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT) return state
    return {
      ...state,
      intro: {
        ...state.intro,
        dataStreamTapBonusPercent: Math.min(FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT, priorBonus + getAchievementEffect(state, 'pingTap')),
      },
    }
  }
  if (state.intro.bits >= state.intro.capacity) return state
  const tapAmount = state.intro.byteCreated ? Math.max(1, Math.floor(getIntroProductionRate(state.intro))) : 1
  const bits = Math.min(state.intro.capacity, state.intro.bits + tapAmount)
  const bitsRemainder = bits < state.intro.capacity ? state.intro.bitsRemainder ?? 0 : 0
  return { ...state, intro: { ...state.intro, bits, bitsRemainder } }
}

// A Ping also bumps the lifetime Ping counter (achievements) — a no-op with the feature off.
const recordSuccessfulPing = state => {
  if (!ACHIEVEMENTS_FEATURE.enabled) return state
  const achievements = state.achievements ?? createInitialGameState().achievements
  const pinged = detectAchievements({
    ...state,
    achievements: { ...achievements, counters: { ...achievements.counters, pings: (achievements.counters?.pings ?? 0) + 1 } },
  })
  // 'Oh, it's still a clicker game!': a Ping while every tier autobuyer is unlocked.
  return areAllTierAutobuyersUnlocked(pinged) ? bumpAchievementCounter(pinged, 'automatedPings', 1, 'max') : pinged
}

export const tapIntroBit = state => {
  const next = tapIntroBitCore(state)
  // Blocked pings do not count, and preserve the engine's same-reference signal.
  return next === state ? state : recordSuccessfulPing(next)
}

// One-time "combine into a Byte": consumes INTRO_BYTE_COMBINE_COST (8) bits, creates the single
// persistent Byte generator that then passively produces bits every tick (see
// tickIntroProduction below). No-op once already created or below cost.
export const combineIntroByte = state => {
  if (state.intro.byteCreated) return state
  if (state.intro.bits < INTRO_BYTE_COMBINE_COST) return state
  return {
    ...state,
    intro: {
      ...state.intro,
      bits: state.intro.bits - INTRO_BYTE_COMBINE_COST,
      byteCreated: true,
      capacityUpgradeQueued: false,
    },
  }
}

export const getStoragePoolCount = () => DATA_LAKE_TIER_COUNT

export const getPoolIndexForDiskSize = sizeBits => {
  const step = getDiskLadderStep(sizeBits)
  return step ? Math.ceil(step / DATA_LAKE_SUB_SIZES.length) : null
}

// Whether pool `poolIndex` itself has EVERY one of its own three ladder sizes fully built
// (DISK_ARRAY_LADDER_CAP disks each) — "the pool is complete." Answers a question about that pool
// ON ITS OWN, unlike isStoragePoolUnlocked below (which answers "is THIS pool reachable," a
// question about the PRECEDING pool). Reused by isStoragePoolUnlocked (pool N+1 unlocks exactly
// when pool N is complete) and by the Data Lake manual/automatic fill split (see
// isDataLakeManualFillAvailable/tickPoolBufferFill) — a lake fills manually, capped at its next
// Booster's cost, until its own matching pool is complete, then automatically (the pre-existing
// overflow mechanic) from then on.
export const isStoragePoolFullyBuilt = (state, poolIndex) => {
  if (!Number.isInteger(poolIndex) || poolIndex < 1 || poolIndex > getStoragePoolCount()) return false
  const firstStep = (poolIndex - 1) * DATA_LAKE_SUB_SIZES.length + 1
  return DATA_LAKE_SUB_SIZES.every((_, offset) => {
    const size = getDiskLadderSizeBits(firstStep + offset)
    return (state.intro?.disksBuiltTotal?.[size] ?? 0) >= DISK_ARRAY_LADDER_CAP
  })
}

const getStoragePoolSizes = poolIndex => {
  const firstStep = (poolIndex - 1) * DATA_LAKE_SUB_SIZES.length + 1
  return DATA_LAKE_SUB_SIZES.map((_, offset) => getDiskLadderSizeBits(firstStep + offset))
}

// This UI-only high-water mark is independent of the shell-provisioning gate.
const poolFlushEvidence = (intro, sizes) => Object.fromEntries(sizes.map(size => [
  size, Math.max(intro.disks?.[size] ?? 0, (intro.disksBuiltTotal?.[size] ?? 0) - 1),
]))

const recordPoolFlushFill = (recovery, size, full) => {
  if (!recovery) return recovery
  const poolIndex = getPoolIndexForDiskSize(size)
  const observed = recovery[poolIndex]
  if (!observed || full <= (observed[size] ?? 0)) return recovery
  return { ...recovery, [poolIndex]: { ...observed, [size]: Math.min(full, DISK_ARRAY_LADDER_CAP) } }
}

export const getPoolFlushRecovery = (state, poolIndex) => {
  const intro = state.intro
  const tracked = intro.poolFlushRecovery?.[poolIndex]
  if (!tracked && !isStoragePoolRebuilding(state, poolIndex)) return null
  const sizes = getStoragePoolSizes(poolIndex)
  const evidence = tracked ?? poolFlushEvidence(intro, sizes)
  const full = sizes.map(size => Math.min(DISK_ARRAY_LADDER_CAP, Math.max(0, Math.floor(Number(evidence[size]) || 0))))
  const total = sizes.length * DISK_ARRAY_LADDER_CAP
  const restored = full.reduce((sum, count) => sum + count, 0)
  if (restored === total) return null
  return { total, restored, readSize: sizes[0], remainingSizes: sizes.filter((_, index) => full[index] < DISK_ARRAY_LADDER_CAP) }
}

// A rebuilding pool blocks only the START of later-pool provisioning. A legacy timed build that
// was already underway is intentionally left alone and tickProvisionDisk may finish it.
export const isLaterPoolProvisioningLocked = (state, poolIndex) =>
  Object.keys(state.intro?.dataLakes ?? {}).some(key => {
    const earlier = Number(key)
    return earlier < poolIndex && Boolean(getDataLakeTier(state, earlier)?.rebuilding)
  })

export const isStoragePoolRebuilding = (state, poolIndex) =>
  Boolean(getDataLakeTier(state, poolIndex)?.rebuilding)

// Disk PROVISIONING eligibility is pool-to-pool: pool 1 is always reachable, and pool N+1 only
// once pool N is entirely complete (isStoragePoolFullyBuilt) — this stays disk-build-only and
// drives the disk ladder's own progression (getMaxActiveDiskLadderStep — which size Provision Disk
// currently offers), Bandwidth/Capacity, and the Data Lake manual/automatic fill split above.
// Deliberately UNRELATED to pool/cache VISIBILITY (see getCapacityUnlockedStoragePoolCount below,
// which pool cards and the read cache key off instead) — the two were folded into one shared
// primitive once already and reverted; see docs/DESIGN_HISTORY.md.
export const isStoragePoolUnlocked = (state, poolIndex) => {
  if (!Number.isInteger(poolIndex) || poolIndex < 1 || poolIndex > getStoragePoolCount()) return false
  if (poolIndex === 1) return true
  return isStoragePoolFullyBuilt(state, poolIndex - 1)
}

export const getUnlockedStoragePoolCount = state => {
  let count = 0
  for (let poolIndex = 1; poolIndex <= getStoragePoolCount(); poolIndex += 1) {
    if (!isStoragePoolUnlocked(state, poolIndex)) break
    count = poolIndex
  }
  return count
}

// Pool N's own CAPACITY gate: the Data Stream's raw binary capacity (intro.capacity) must have
// reached 1024^N Bytes — 1 KiB for pool 1, 1 MiB for pool 2, 1 GiB for pool 3, and so on. Pool 1's
// own 1 KiB (8,192-bit) threshold here is deliberately equal to isStorageUnlocked's own
// INTRO_DISK_UNLOCK_CAPACITY, so pool 1's card and the whole Storage section reveal at the same
// instant.
export const getPoolCapacityUnlockThresholdBits = poolIndex =>
  BITS_PER_BYTE * (MEMORY_BINARY_UNIT_STEP ** poolIndex)

// The number of pools that are genuinely LIVE right now — visible, with an active buffer/bandwidth
// and a usable read cache — based on the Data Stream's own raw Capacity ALONE
// (getPoolCapacityUnlockThresholdBits), with NO disk-build dependency: reaching a pool's own
// threshold unlocks that pool outright, cache included, regardless of how much has actually been
// built in any earlier pool. Thresholds grow strictly with poolIndex, so the first one
// intro.capacity fails already bounds every pool after it.
//
// Deliberately UNRELATED to isStoragePoolUnlocked/getUnlockedStoragePoolCount (disk-build-only —
// see there): those still gate the disk ladder's own progression (getMaxActiveDiskLadderStep —
// which size Provision Disk currently offers) and Bandwidth/Capacity — "to provision a disk, all
// possible disks of all smaller sizes must already be provisioned; the disk prerequisites are
// pool-to-pool," a SEPARATE, stricter chain from this pool-liveness gate. Folding the two into one
// shared primitive was tried once already and reverted (a much wider blast radius than intended —
// see docs/DESIGN_HISTORY.md); this function and isStoragePoolUnlocked must stay independent.
//
// This is what `tickPoolBufferFill` (which pools' buffers actively fill), `tickDiskAutoFill`'s read
// cache eligibility, and `getPoolCacheReservationBits` all key off — a pool's buffer, and therefore
// its read cache, comes alive purely on reaching this Capacity threshold. Also what `ByteFoundryPage`
// uses to decide how many pool CARDS to render (the historical name of this function, from when it
// only had to answer that one question).
export const getVisibleStoragePoolCount = state => {
  // Pool 1 is always live, same baseline isStoragePoolUnlocked/getUnlockedStoragePoolCount have
  // always used — it has no prerequisite pool of its own to reach a threshold ahead of. This has no
  // real-gameplay effect (isStorageUnlocked's own separate top-level gate already prevents anything
  // pool-buffer-related from mattering below this exact same threshold — see
  // getPoolCapacityUnlockThresholdBits(1)'s own doc comment), but keeps every pool-1-scoped query
  // (Bandwidth, buffer fill fraction, tap bonus, …) answerable at any capacity, matching how pool 1
  // behaved before this function existed.
  return getFoundrySpeedMaximum(state.intro)
}

export const getFoundrySpeedMaximum = intro => {
  let count = 1
  for (let poolIndex = 2; poolIndex <= getStoragePoolCount(); poolIndex += 1) {
    if ((intro?.capacity ?? 0) < getPoolCapacityUnlockThresholdBits(poolIndex)) break
    count = poolIndex
  }
  return count
}

// A saved maximum is represented by null. A concrete selection survives temporary
// capacity loss during Reformat/Reboot and is clamped until its pool comes online again.
export const getFoundrySpeed = (intro, maximum = getFoundrySpeedMaximum(intro)) =>
  Number.isFinite(intro?.foundrySpeedSelection)
    ? Math.min(maximum, Math.max(1, intro.foundrySpeedSelection))
    : maximum

const FOUNDRY_SPEED_COOLDOWNS = [
  ['foundryHandoff', 60],
  ['foundrySlowWins', 600],
  ['foundrySprint', 3600],
]

export const getFoundrySpeedCooldownSeconds = state =>
  FOUNDRY_SPEED_COOLDOWNS.find(([id]) => isAchievementEarned(state, id))?.[1] ?? 36000

export const getFoundrySpeedRemainingSeconds = (state, nowMs) => {
  const saved = state.intro?.foundrySpeedSavedAtMs
  if (!Number.isFinite(saved)) return 0
  const cooldown = getFoundrySpeedCooldownSeconds(state)
  return Math.min(cooldown, Math.max(0, cooldown - (nowMs - saved) / 1000))
}

export const getPoolFoundrySpeedOverride = (intro, poolIndex) => {
  const speed = intro?.poolFoundrySpeedSelections?.[poolIndex]
  return Number.isInteger(speed) && speed >= 1 && speed <= getStoragePoolCount() ? speed : null
}

export const getPoolFoundrySpeed = (intro, poolIndex, maximum = getFoundrySpeedMaximum(intro)) => {
  const override = getPoolFoundrySpeedOverride(intro, poolIndex)
  return override === null ? getFoundrySpeed(intro, maximum) : Math.min(maximum, override)
}

const canSaveFoundrySpeed = (state, nowMs, maximum) =>
  maximum >= 2 && Number.isFinite(nowMs) && getFoundrySpeedRemainingSeconds(state, nowMs) === 0

const isSelectableFoundrySpeed = (speed, maximum) =>
  Number.isInteger(speed) && speed >= 1 && speed <= maximum

const applyFoundrySpeedSelection = (state, intro, nowMs, poolIndex = 0) =>
  ({ ...state, intro: { ...intro, foundrySpeedSavedAtMs: nowMs, foundrySpeedPracticeScope: poolIndex } })

export const saveFoundrySpeed = (speed, nowMs) => state => {
  const maximum = getFoundrySpeedMaximum(state.intro)
  if (!canSaveFoundrySpeed(state, nowMs, maximum) || !isSelectableFoundrySpeed(speed, maximum) ||
    speed === getFoundrySpeed(state.intro, maximum)) return state
  const intro = { ...state.intro, foundrySpeedSelection: speed === maximum ? null : speed }
  return applyFoundrySpeedSelection(state, intro, nowMs)
}

export const savePoolFoundrySpeed = (poolIndex, speed, nowMs) => state => {
  const maximum = getFoundrySpeedMaximum(state.intro)
  if (!canSaveFoundrySpeed(state, nowMs, maximum) ||
    !Number.isInteger(poolIndex) || poolIndex < 1 || poolIndex > maximum ||
    (speed !== null && !isSelectableFoundrySpeed(speed, maximum))) return state

  const override = getPoolFoundrySpeedOverride(state.intro, poolIndex)
  if (speed === override || (speed !== null && speed === getPoolFoundrySpeed(state.intro, poolIndex, maximum))) return state

  const poolFoundrySpeedSelections = { ...state.intro.poolFoundrySpeedSelections }
  if (speed === null) delete poolFoundrySpeedSelections[poolIndex]
  else poolFoundrySpeedSelections[poolIndex] = speed
  return applyFoundrySpeedSelection(state, { ...state.intro, poolFoundrySpeedSelections }, nowMs, poolIndex)
}

// One visible fill milestone, not a stopwatch: at 1× the benefit is a
// complete fill; above 1× it is getting the first quarter of staging sooner.
const rewardFoundrySpeedPractice = (state, poolIndex, from, to, capacity, speed, maximum) => {
  if (!ACHIEVEMENTS_FEATURE.enabled || maximum < 2 || isAchievementEarned(state, 'foundryHandoff')) return state
  const override = getPoolFoundrySpeedOverride(state.intro, poolIndex)
  const scope = state.intro.foundrySpeedPracticeScope
  if (scope !== poolIndex && !(scope === 0 && override === null)) return state
  const mark = speed === 1 ? capacity : capacity / 4
  if (!(mark > 0 && from < mark && to >= mark)) return state

  if (!isAchievementEarned(state, 'foundrySprint')) {
    return speed === 1 ? bumpAchievementCounter(state, 'foundrySprint', 1, 'max') : state
  }
  if (!isAchievementEarned(state, 'foundrySlowWins')) {
    return speed > 1 ? bumpAchievementCounter(state, 'foundrySlowWins', 1, 'max') : state
  }
  if (poolIndex >= 4 && scope === poolIndex && override !== null && speed !== getFoundrySpeed(state.intro, maximum)) {
    return bumpAchievementCounter(state, 'foundryHandoff', 1, 'max')
  }
  return state
}

// Storage pools display Capacity/Bandwidth in SI units (formatDiskSize); intro.capacity itself
// stays a plain binary doubling sequence (see upgradePoolCapacity) since it's ALSO the Data
// Stream tile's own binary balance/capacity figure — see docs/DESIGN_HISTORY.md for earlier
// reverted attempts at this (a shared value that made the SI-clean sequence break the Data
// Stream's binary display, then a plain-binary-only revert that made pool Capacity/Bandwidth lose
// their SI cleanliness). Pools instead derive their OWN SI-clean figures — Capacity from
// intro.capacity's own doubling count, Bandwidth from the raw production rate — via
// getSiCleanEquivalentBits, entirely independent of what intro.capacity itself displays.
//
// getNextSiDoubledValue(bits) — the next term in the sequence 1,2,4,8,...,64,125,250,...: doubles
// normally except once per decade of ten doublings, where a value's mantissa (after stripping
// factors of 1000) lands on exactly 64 — there it goes to 125 instead of 128, landing back on a
// round SI figure a step earlier than a raw ×2 would.
export const getNextSiDoubledValue = bits => {
  const bytes = bits / BITS_PER_BYTE
  let mantissa = bytes
  let power = 1
  while (mantissa >= 1000 && mantissa % 1000 === 0) {
    mantissa /= 1000
    power *= 1000
  }
  const nextBytes = mantissa === 64 ? 125 * power : bytes * 2
  return nextBytes * BITS_PER_BYTE
}

// Finds N = round(log2(rawBits / BITS_PER_BYTE)) — how many doublings-from-1-Byte rawBits sits at —
// then returns the SI-clean switchover sequence's own value at that same step, in CLOSED FORM
// rather than by iterating getNextSiDoubledValue N times: the sequence factors exactly into
// `SI_CLEAN_LOCAL_SEQUENCE[N % 10] * 1000 ** floor(N / 10)`, since every 10 doublings compounds to
// exactly ×1000 and the 64→125 deviation always lands at local position 7 within each decade
// (verify: N=10 → 1000, N=20 → 1,000,000, matching getStoragePoolMemoryBounds' own pool-boundary
// values). Iterating getNextSiDoubledValue instead would compound floating-point imprecision at
// very large N — its own mantissa-stripping `% 1000 === 0` check becomes unreliable well past
// Number.MAX_SAFE_INTEGER (reachable within a single Era: pool 8's own boundary sits at N=90),
// silently picking the wrong decade multiplier and breaking the "no drift at a pool boundary"
// property this whole mechanic depends on. A ROUNDED log2 (not a discrete doubling search) is used
// to find N so that a raw value carrying tiny floating-point drift (from many chained
// multiplications/divisions across purchases, Compute Boosts, prestige bonuses, etc.) still lands
// on the doubling step it was mathematically meant to be. Non-finite input (should never occur via
// any live code path, but cheap to guard) returns 0 rather than propagating NaN/Infinity; values
// below 1 Byte pass through unchanged — Bytes-vs-bits doesn't meaningfully distinguish "SI-clean"
// from "binary" below that scale, and the game's own bit-scale displays never do either.
const SI_CLEAN_LOCAL_SEQUENCE = [1, 2, 4, 8, 16, 32, 64, 125, 250, 500]
const getSiCleanEquivalentBits = rawBits => {
  if (!Number.isFinite(rawBits)) return 0
  if (rawBits < BITS_PER_BYTE) return Math.max(0, rawBits)
  const steps = Math.max(0, Math.round(Math.log2(rawBits / BITS_PER_BYTE)))
  const cleanBytes = SI_CLEAN_LOCAL_SEQUENCE[steps % 10] * (1000 ** Math.floor(steps / 10))
  return cleanBytes * BITS_PER_BYTE
}

// Pool Capacity's own ladder (distinct from Bandwidth's finer SI-clean sequence above): plain
// powers of 10 — 1 KB, 10 KB, 100 KB (pool 1's own ceiling) — jumping the instant intro.capacity's
// own binary doublings cross each threshold, rather than climbing through every intermediate
// SI-clean value (…,64,125,250,500,1000,…) the way it used to. Each step exactly matches the
// FACE VALUE of the disk-build one step behind it (e.g. reaching "10 KB" capacity funds a single
// Provision Disk funding PASS toward a 1 KB disk — see provisionDisk/DISK_BUILD_COST_MULTIPLIER —
// not that disk's own 80,000-bit full build COST), so a pool's buffer is always exactly far enough
// ahead to fund its own next disk's pass once intro.capacity crosses that threshold — see
// docs/DESIGN_HISTORY.md.
//
// Finds the decade exponent via `steps` (the SAME round(log2(...)) doubling count above, reused
// rather than taking log10 of the raw, potentially astronomically large byte value directly) times
// the constant log10(2) — multiplying a modest integer by a precise constant stays far more
// numerically stable at large magnitudes than computing log10 of an already-huge float would.
// log10(2) is irrational, so `steps * LOG10_2` is never exactly an integer for steps > 0 — unlike
// the SI-clean sequence above, this ladder was never deliberately constructed to land exactly on a
// floating-point boundary, so there's no analogous "which side of the boundary" ambiguity to guard
// against with rounding instead of flooring here.
const LOG10_2 = Math.log10(2)
const getDecadePowerEquivalentBits = rawBits => {
  if (!Number.isFinite(rawBits)) return 0
  if (rawBits < BITS_PER_BYTE) return Math.max(0, rawBits)
  const steps = Math.max(0, Math.round(Math.log2(rawBits / BITS_PER_BYTE)))
  const decadeExponent = Math.floor(steps * LOG10_2)
  return (10 ** decadeExponent) * BITS_PER_BYTE
}

export const getStoragePoolBandwidth = (state, poolIndex) => {
  // Locked or invalid pools return 0. Callers must treat that as no available throughput:
  // Math.max(rate, Number.MIN_VALUE) makes timed pacing effectively infinite. Keyed on
  // getVisibleStoragePoolCount (Capacity-only) — a pool's Bandwidth comes alive the instant its own
  // Capacity threshold is reached, independent of disk-build progress; see that function's own doc
  // comment.
  if (!Number.isInteger(poolIndex) || poolIndex < 1 || poolIndex > getVisibleStoragePoolCount(state)) return 0
  // Each unlocked pool's Bandwidth follows the Data Stream's own Speed (the same raw production rate
  // the Data Stream tile itself uses), re-expressed via the SI-clean switchover sequence instead of
  // plain binary (getSiCleanEquivalentBits): it matches the raw rate up to 64 B/s, then diverges to 125
  // instead of 128, and repeats that pattern every decade (e.g. a raw 256 B/s rate reads as a clean
  // 250 B/s). (that pool's own Capacity in Bytes) ^ the current speed exponent (getDataStreamSpeedExponent) — the same exponent that
  // caps the Data Stream's own Speed against its Capacity — is the real throughput ceiling once a
  // pool's own (fixed, maxed-out) Capacity can no longer keep up with an ever-growing rate, but even
  // then the number shown is the SI-clean equivalent of that bound, not a raw power remainder. Without
  // it, a small early pool's Bandwidth (and every rate derived from it: disk/cache fill and build
  // speeds, Booster transfer pacing) could run far ahead of what its own tiny Memory window could ever
  // plausibly move through.
  const capacityBytes = getStoragePoolCapacity(state, poolIndex) / BITS_PER_BYTE
  const capBytes = capacityBytes ** getDataStreamSpeedExponent(state.intro)
  const rawRateBytes = getIntroProductionRate(state.intro ?? {}) / BITS_PER_BYTE
  const boundedBytes = Math.min(rawRateBytes, capBytes)
  const base = getSiCleanEquivalentBits(boundedBytes * BITS_PER_BYTE)
  const steps = Math.max(0, getDataLakeTier(state, poolIndex)?.bandwidthSteps ?? 0)
  if (steps === 0) return base
  let advanced = base
  for (let step = 0; step < steps; step += 1) {
    // The normal Data Stream ladder advances one binary half-step at a time; converting each
    // result through the existing SI-clean mapping preserves its alternating 1.5x/1.33x shape.
    advanced = getSiCleanEquivalentBits(advanced * Math.SQRT2)
  }
  if (poolIndex >= getStoragePoolCount()) return advanced
  const nextBandwidth = getStoragePoolBandwidth(state, poolIndex + 1)
  return Math.max(base, Math.min(advanced, nextBandwidth / 2))
}

// The Bandwidth a pool has now, or — while its pool is not live yet (Capacity still rebuilding after a
// Foundry reset, so getStoragePoolBandwidth is 0) — the Bandwidth it will have once live (Capacity at its unlock threshold; the Data Stream's SI-clean Speed if that is 0) as a stand-in,
// so rebuild time estimates (getLowerRebuildSummary) never read as unknown. The rebuild itself still waits
// for the pool to go live (tickAutoProvisionLowerDiskSizes).
export const getProjectedPoolBandwidth = (state, poolIndex) => {
  const live = getStoragePoolBandwidth(state, poolIndex)
  if (live > 0) return live
  // Bandwidth the pool will have the moment it goes live (Capacity at its unlock threshold) — far closer to
  // the real rebuild pace than the Data Stream's current Speed.
  const capacity = Math.max(state.intro?.capacity ?? 0, getPoolCapacityUnlockThresholdBits(poolIndex))
  // Speed's own basis trails Capacity by at most one doubling, so project it too (a real post-reset save always has speedCapacity set).
  const speedCapacity = Math.max(state.intro?.speedCapacity ?? state.intro?.capacity ?? 0, capacity / INTRO_CAPACITY_DOUBLING_STEP)
  const atThreshold = getStoragePoolBandwidth({ ...state, intro: { ...state.intro, capacity, speedCapacity } }, poolIndex)
  if (atThreshold > 0) return atThreshold
  return getSiCleanEquivalentBits(getIntroProductionRate(state.intro ?? {}))
}

// The raw Capacity derivation for a given raw Data Stream capacity value (in bits), with no
// visibility gate — getStoragePoolCapacity (below) calls this with the LIVE state.intro.capacity
// plus a visibility early-return; getPoolBufferClampCeilingBits (below) calls this with a
// SYNTHETIC capacity value instead (see there for why).
const getStoragePoolCapacityAtRawCapacity = (rawCapacityBits, poolIndex) => {
  // Capacity is the decade-power equivalent (getDecadePowerEquivalentBits) of the shared Memory
  // doubling count, clamped to this pool's own window. It does not scale down when higher pools
  // unlock, so pool 1 stays capped at 100 KB (SI) once maxed — see POOL_CAPACITY_SI_STEP in
  // layers.js.
  const rawCapacity = getDecadePowerEquivalentBits(rawCapacityBits ?? 0)
  const floorBits = poolIndex === 1
    ? getStoragePoolMemoryBounds(1).startBits
    : getStoragePoolMemoryBounds(poolIndex - 1).endBits
  const ceilingBits = getStoragePoolMemoryBounds(poolIndex).endBits
  return Math.min(Math.max(rawCapacity, floorBits), ceilingBits)
}

export const getStoragePoolCapacity = (state, poolIndex) => {
  // Locked or invalid pools return 0 — this is a sentinel rather than a usable Capacity. Keyed on
  // getVisibleStoragePoolCount (Capacity-only), same as getStoragePoolBandwidth above: a pool's own
  // derived Capacity comes alive the instant the SHARED Data Stream Capacity crosses that pool's
  // own threshold, independent of disk-build progress.
  if (!Number.isInteger(poolIndex) || poolIndex < 1 || poolIndex > getVisibleStoragePoolCount(state)) return 0
  return getStoragePoolCapacityAtRawCapacity(state.intro?.capacity ?? 0, poolIndex)
}

// Each pool's own small local buffer (intro.poolBuffers) is sized as a fraction of that pool's
// big Capacity ladder above — but that fraction is 1 (the buffer's ceiling matches Capacity
// exactly), not some smaller slice. This isn't a rounding-down choice: within a single pool, the
// disk-ladder's own three step costs already span roughly a 1%/10%/90% spread of that pool's own
// Capacity ceiling (each DISK_BUILD_COST_MULTIPLIER-scaled step is DISK_LADDER_SIZE_MULTIPLIER
// bigger than the last, while a pool's own Capacity ceiling is only MEMORY_BINARY_UNIT_STEP bigger
// than the previous pool's — the two ratios are close by design, see docs/DESIGN_HISTORY.md, but
// not equal), so a pool's own LARGEST disk always costs roughly 80-95% of that pool's Capacity
// ceiling. Any meaningfully smaller fraction (the original 1/MEMORY_BINARY_UNIT_STEP this started
// as) would leave that top disk permanently unaffordable — the buffer could never hold enough,
// even fully topped up, since it caps out below the cost forever. "Capacity" and the buffer's own
// ceiling therefore match: Capacity is the pool's potential; the buffer is how much of it is
// actually banked and spendable right now, gradually filled at the pool's own Bandwidth rather
// than available all at once.
export const getPoolBufferCapacity = (state, poolIndex) => getStoragePoolCapacity(state, poolIndex)

// A pool's own ENTRY-CAPACITY ceiling, regardless of Capacity-visibility — getPoolBufferCapacity
// (and getStoragePoolCapacity underneath it) return 0 for a pool that isn't yet Capacity-visible,
// which is correct for "how much can this pool's buffer actively grow toward right now" but WRONG
// as a clamp ceiling for a legacy value the pool might already be holding (a save from before
// Capacity-only pool liveness existed could have a disk-build-unlocked pool's buffer/cache sitting
// there under the old getUnlockedStoragePoolCount-based eligibility, well before its own Capacity
// threshold is crossed) — clamping such a value to 0 would needlessly destroy real, permanent
// progress rather than just bounding it until the pool naturally becomes visible.
//
// For a VISIBLE pool this is just its live getPoolBufferCapacity, same as always. For a HIDDEN one,
// clamping against the LIVE state.intro.capacity (via getStoragePoolCapacityAtRawCapacity) would be
// wrong in the other direction: intro.capacity only ever grows in ×2 doublings from a
// power-of-two-bytes starting value (see upgradePoolCapacity), so it always lands exactly on every
// pool's own getPoolCapacityUnlockThresholdBits on the way up — a hidden pool's eventual Capacity
// the MOMENT it first becomes visible is therefore a FIXED value, deterministic from poolIndex
// alone, not a moving target that tracks however far below threshold the current (much lower)
// capacity happens to sit right now. Passing the live capacity through the raw formula while it's
// still far below threshold would floor to that pool's own previous-pool-end floorBits — often
// LOWER than the pool's real entry Capacity — needlessly truncating a legitimate legacy
// buffer/cache refund that would fit fine once the pool is actually revealed. So this instead
// evaluates the same raw formula at the SYNTHETIC capacity value the pool will have at that
// crossing (getPoolCapacityUnlockThresholdBits(poolIndex)), giving the exact number the pool will
// read the instant it's revealed — never below it (nothing to truncate unnecessarily) and never
// above it either (once the pool is actually visible, getPoolBufferCapacity's own live-capacity
// value takes over and can climb higher from there, same as any other pool).
// Used by normalizePoolMemoryCapacity's migration clamp and tickDiskAutoFill's read-cache self-heal
// refund, both of which can touch a not-yet-visible pool's buffer. See docs/DESIGN_HISTORY.md.
const getPoolBufferClampCeilingBits = (state, poolIndex) =>
  poolIndex <= getVisibleStoragePoolCount(state)
    ? getPoolBufferCapacity(state, poolIndex)
    : getStoragePoolCapacityAtRawCapacity(getPoolCapacityUnlockThresholdBits(poolIndex), poolIndex)

export const getPoolBufferBits = (state, poolIndex) =>
  state.intro?.poolBuffers?.[poolIndex] ?? 0

// --- Fill-based Bandwidth multiplier, pool half (see the Data Stream half above
// getDataStreamEffectMultiplier and FILL_MULTIPLIER_* in layers.js) ---
// The pool's own local buffer's fill fraction (0..1).
export const getPoolBufferFillFraction = (state, poolIndex) => {
  const capacity = getPoolBufferCapacity(state, poolIndex)
  return capacity > 0 ? Math.min(1, getPoolBufferBits(state, poolIndex) / capacity) : 0
}

// The pool's fill-based multiplier percent, before any tap bonus.
export const getPoolBaseMultiplierPercent = (state, poolIndex) =>
  getFillMultiplierPercent(getPoolBufferFillFraction(state, poolIndex), getPoolFoundrySpeed(state.intro, poolIndex))

export const getPoolTapBonusPercent = (state, poolIndex) =>
  state.intro?.poolTapBonusPercents?.[poolIndex] ?? 0

// The displayed fill-based value is separate from Compute Boost and the local Ping bonus.
export const getPoolMultiplierPercent = (state, poolIndex) =>
  getPoolBaseMultiplierPercent(state, poolIndex)

// ×(1 + live decaying tap bonus %) on this pool’s refill and its consumers.
export const getPoolTapMultiplier = (state, poolIndex) =>
  1 + getPoolTapBonusPercent(state, poolIndex) / 100

const getPoolRefillMultiplier = (state, poolIndex) =>
  getComputeBoostPoolMultiplier(state.intro, poolIndex) * getPoolTapMultiplier(state, poolIndex)

export const getPoolEffectMultiplier = (state, poolIndex) =>
  (getPoolMultiplierPercent(state, poolIndex) / 100) * getPoolRefillMultiplier(state, poolIndex)

// The raw fill rate (bits/s, before the fill-based multiplier) actually available to one pool's
// buffer: its Bandwidth cap, limited by whatever Data Stream production earlier pools haven't
// already reserved — the same ascending allocation tickPoolBufferFill uses. ByteFoundryPage shows
// this (× multiplier) rather than the theoretical Bandwidth, regardless of any lake drain.
export const getPoolAvailableFillRate = (state, poolIndex) => {
  let remainingRate = getIntroProductionRate(state.intro ?? {})
  for (let index = 1; index < poolIndex; index += 1) {
    remainingRate = Math.max(0, remainingRate - getStoragePoolBandwidth(state, index))
  }
  return Math.min(getStoragePoolBandwidth(state, poolIndex), remainingRate)
}

// Manual tap on one pool's own local Memory buffer — adds FILL_MULTIPLIER_TAP_BONUS_PERCENT to
// that pool's own decaying refill and transfer bonus (poolTapBonusPercents[poolIndex], see getPoolTapMultiplier),
// scoped to this one pool only — never touches the Data Stream's own bonus or any other pool's. No-op
// only for a locked/invalid pool or one whose stored tap bonus is already at
// FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT (100) — a pool tap always grants its bonus, full buffer or not.
export const tapPoolBuffer = poolIndex => state => {
  if (!Number.isInteger(poolIndex) || poolIndex < 1 || poolIndex > getVisibleStoragePoolCount(state)) return state
  // Same independent 0..FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT clamp as tapIntroBit above.
  const priorBonus = getPoolTapBonusPercent(state, poolIndex)
  if (priorBonus >= FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT) return state
  return recordSuccessfulPing({
    ...state,
    intro: {
      ...state.intro,
      poolTapBonusPercents: {
        ...(state.intro.poolTapBonusPercents ?? {}),
        [poolIndex]: Math.min(FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT, priorBonus + getAchievementEffect(state, 'pingTap')),
      },
    },
  })
}

// Decays the Data Stream's own tap bonus and every pool's own tap bonus by
// FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND per elapsed second, floored at 0 — see FILL_MULTIPLIER_* in layers.js. Runs once per tick, ahead of every consumer
// (see tickGame), so they read this tick's already-decayed bonus. The stored bonus is its own value,
// clamped to FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT.
export const tickFillMultiplierDecay = elapsedSeconds => state => {
  const decay = getAchievementEffect(state, 'pingDecay') * elapsedSeconds

  // The stored bonus is its own 0..FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT value — it decays at the
  // flat rate only, never truncated against the combined-total cap's headroom (the combined cap
  // applies to the derived multiplier reading, not to this stored amount).
  const priorDataStreamBonus = state.intro.dataStreamTapBonusPercent ?? 0
  const decayedDataStreamBonus = decay > 0 ? Math.max(0, priorDataStreamBonus - decay) : priorDataStreamBonus
  const dataStreamTapBonusPercent = Math.min(decayedDataStreamBonus, FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT)

  const priorPoolBonuses = state.intro.poolTapBonusPercents ?? {}
  let poolsChanged = false
  const poolTapBonusPercents = {}
  Object.keys(priorPoolBonuses).forEach(poolIndexKey => {
    const priorBonus = priorPoolBonuses[poolIndexKey]
    // A full buffer can still use the bonus for transfers; it decays rather than resetting.
    const decayedBonus = decay > 0 ? Math.max(0, priorBonus - decay) : priorBonus
    const finalBonus = Math.min(decayedBonus, FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT)
    if (finalBonus !== priorBonus) poolsChanged = true
    poolTapBonusPercents[poolIndexKey] = finalBonus
  })

  if (dataStreamTapBonusPercent === priorDataStreamBonus && !poolsChanged) return state

  return {
    ...state,
    intro: { ...state.intro, dataStreamTapBonusPercent, poolTapBonusPercents },
  }
}

// Tops up every unlocked pool's own local buffer from the shared Data Stream, ascending (pool 1
// first): each pool reserves fill-rate up to its own Bandwidth cap (getStoragePoolBandwidth) off
// the top of the Data Stream's raw production rate, and whatever remains — the "leftover speed"
// — is what's left for the next pool. A pool's own reservation counts against the shared rate
// whether or not it currently has room to use all of it (the same "fixed-priority allocation,
// unused share isn't returned mid-chain" shape the forced priority order itself already uses
// elsewhere), so an earlier pool's Bandwidth cap always determines how much throughput a later
// one can ever see, never the other way around. A real bit TRANSFER out of intro.bits into that
// pool's buffer, bounded by elapsedSeconds, the pool's own remaining buffer room, and whatever
// intro.bits actually holds — never instant, matching every other Memory-derived transfer in this
// file. Called from tickGame AFTER tier01's own bootstrap conversion (tickIntroAutoInvest) and
// Queued Capacity have already had first claim on the shared Data Stream this tick — pool buffers
// only ever fill from genuine leftover throughput, so Storage's own background funding can never
// compete with (and delay) unlocking the main game or a Capacity doubling in flight. A buffer
// topped up this tick isn't visible to that same tick's own cache fill (tickDiskAutoFill, which
// runs earlier in the pipeline) until the next tick — imperceptible at TICK_RATE_MS. The
// reservation bookkeeping above (poolRate/fillRate/remainingRate) stays on each pool's RAW
// Bandwidth throughout — the actual bits transferred into a pool's buffer at the end of its own
// iteration integrate that reserved rate × pool Compute Boost × local Ping via getFillCurveDelta.
// The Ping changes transfer pace, not another pool’s reservation. getPoolEffectMultiplier remains the
// instantaneous UI reading. Once a pool's own buffer is completely
// full, its reserved share feeds that pool's own matching Data Lake instead, at a fill-based rate
// (see getDataLakeOverflowRatePercent/fillDataLakeBuffer in the "Data Lakes" section below) rather
// than going to waste.
export const tickPoolBufferFill = elapsedSeconds => state => {
  // Storage itself (and so any pool) isn't a thing yet below this threshold — pool 1 is otherwise
  // always structurally "unlocked" (see isStoragePoolUnlocked), which would silently start
  // siphoning bits into an invisible buffer from the very start of a cycle without this gate.
  if (!isStorageUnlocked(state)) return state
  // Which pools' buffers actively fill — Capacity-only (getVisibleStoragePoolCount), NOT the
  // disk-build-only getUnlockedStoragePoolCount: a pool's buffer (and so its Bandwidth/read cache)
  // comes alive the instant its own Capacity threshold is reached, independent of how much of any
  // earlier pool has actually been built. See getVisibleStoragePoolCount's own doc comment.
  const unlockedCount = getVisibleStoragePoolCount(state)
  if (unlockedCount < 1) return state

  let bits = state.intro.bits
  const poolBuffers = { ...(state.intro.poolBuffers ?? {}) }
  const dataLakes = { ...state.intro.dataLakes }
  let changed = false
  let earned = state

  for (let poolIndex = 1; poolIndex <= unlockedCount; poolIndex += 1) {
    const fillRate = getPoolAvailableFillRate(state, poolIndex)
    if (fillRate <= 0 || bits <= 0) continue

    const speed = getPoolFoundrySpeed(state.intro, poolIndex, unlockedCount)
    const current = poolBuffers[poolIndex] ?? 0
    const bufferCap = getPoolBufferCapacity(state, poolIndex)
    const room = Math.max(0, bufferCap - current)
    const unmultipliedRate = fillRate * getPoolRefillMultiplier(state, poolIndex)

    // How much of this tick's own elapsedSeconds interval is left over for lake overflow, once
    // the buffer-fill above has taken whatever it needed — 0 unless the buffer is (or just
    // became) completely full. If the buffer already had no room at the start of the tick, the
    // ENTIRE interval is available for overflow (the pre-existing behavior); if it just became
    // full PARTWAY through this same tick (a single large elapsedSeconds catch-up tick — offline
    // progress, or simply the tick a Capacity purchase's newly-emptied buffer refills all the way
    // — can easily do this), only the portion of the interval AFTER that point is. Without this,
    // that leftover reserved production neither topped up the buffer (no room) nor fed the lake
    // (the overflow branch below never even ran this tick) — it just silently stayed as ordinary
    // Bits instead, one full tick's worth of intended lake progress quietly missing. See
    // docs/DESIGN_HISTORY.md.
    let overflowSeconds = elapsedSeconds
    if (room > 0) {
      const rawTransfer = getFillCurveDelta(current, bufferCap, unmultipliedRate, elapsedSeconds, speed)
      const transfer = Math.min(rawTransfer, room, bits)
      if (transfer > 0) {
        bits -= transfer
        poolBuffers[poolIndex] = current + transfer
        changed = true
      }
      if (transfer > 0) earned = rewardFoundrySpeedPractice(earned, poolIndex, current, current + transfer, bufferCap, speed, unlockedCount)
      if (transfer < room || bits <= 0) continue
      // Time along the fill curve to actually fill the remaining room, so the overflow formula
      // below — deliberately UNmultiplied, see this function's own doc comment above — applies to
      // the genuinely-leftover portion of the interval.
      const usedSeconds = getFillCurveSeconds(current, bufferCap, bufferCap, unmultipliedRate, speed) ?? elapsedSeconds
      overflowSeconds = Math.max(0, elapsedSeconds - usedSeconds)
    }
    if (overflowSeconds <= 0) continue

    // The lake itself isn't unlocked yet — this pool has never built a real Storage disk (see
    // isDataLakePoolReady) — so there's nowhere for the overflow to go. Leaving `bits` untouched
    // here (rather than crediting/discarding anything) means this pool's reserved share simply
    // isn't spent this tick, staying ordinary Bits for whatever else (Provision Disk, a later
    // pool's own buffer, tier01 auto-invest) can use it once this pool's turn is skipped.
    if (!isDataLakePoolReady(state, poolIndex)) continue
    // AUTOMATIC overflow only feeds a lake once its own matching pool is entirely complete
    // (isStoragePoolFullyBuilt — every one of that pool's three ladder sizes fully built). Before
    // that, the lake fills MANUALLY only, capped at just enough for its next Booster
    // (fillDataLakeManually/isDataLakeManualFillAvailable below) — see docs/DESIGN_HISTORY.md.
    // Same "leave bits untouched" treatment as the not-ready case above.
    if (!isStoragePoolFullyBuilt(state, poolIndex)) continue
    // tickDataLakePoolDrain (run right after this) already feeds this lake from the buffer at the
    // pool's Bandwidth this tick — overflowing here too would credit the same interval twice.
    if (isDataLakePoolDrainAvailable(state, poolIndex)) continue

    // The buffer is completely full — this pool's own reserved share of the rate (for whatever
    // portion of this tick's interval remains) has nowhere left to go. Rather than wasting it, a
    // fill-based percentage of it feeds this pool's own matching Data Lake instead (poolIndex ===
    // tierIndex, one lake per pool — see getDataLakeOverflowRatePercent/fillDataLakeBuffer/
    // applyDataLakeOverflow in the "Data Lakes" section below). applyDataLakeOverflow re-evaluates
    // the rate per disk rather than once for the whole interval, so a large overflow spanning
    // multiple disk completions this same tick isn't stuck using whichever rate applied to the
    // FIRST of them.
    const { lake: lakeAfterOverflow, remainingBits, changed: overflowChanged } =
      applyDataLakeOverflow(state, poolIndex, fillRate * getPoolTapMultiplier(state, poolIndex) * getDataLakeSpeedMultiplier(state, poolIndex), overflowSeconds, bits)
    if (!overflowChanged) continue
    dataLakes[poolIndex] = lakeAfterOverflow
    bits = remainingBits
    changed = true
  }

  if (!changed) return state
  return { ...earned, intro: { ...earned.intro, bits, poolBuffers, dataLakes } }
}

// Clears a queued-Capacity-upgrade flag that can never fire on save load and sanitizes a missing/negative
// intro.capacity back to a sane floor. No longer clamps capacity to any pool boundary here —
// intro.capacity itself isn't bound by a pool's window any more (see upgradePoolCapacity);
// getStoragePoolCapacity derives each pool's own decade-power Capacity from it and clamps THAT to
// the pool's own window instead. Also runs two defensive clamps against stale saves from before a
// capacity-ladder formula narrowed (see the comments further down this function): pool buffers
// above the new Capacity ceiling, and Data Lake capacityLevel values past the new ladder's own
// array bounds.
export const normalizePoolMemoryCapacity = state => {
  if (!state?.intro) return state
  // An armed Upgrade Data Stream (see pickIntroCapacityMilestone) survives a reload; only a run
  // that could never fire (no byte yet, or Capacity already at its cap) is cleared.
  const staleQueue = Boolean(state.intro.capacityUpgradeQueued) &&
    (!state.intro.byteCreated || isMemoryCapacityAtCap(state))
  const staleSpeedQueue = Boolean(state.intro.speedUpgradeQueued) &&
    (!state.intro.byteCreated || state.intro.capacityUpgradeQueued)
  let changed = staleQueue || staleSpeedQueue
  const nextIntro = { ...state.intro }
  if (staleQueue) Object.assign(nextIntro, { capacityUpgradeQueued: false, capacityUpgradeProgress: 0 })
  if (staleSpeedQueue) Object.assign(nextIntro, { speedUpgradeQueued: false, speedUpgradeProgress: 0 })
  const capacity = Math.max(0, nextIntro.capacity ?? INTRO_STARTING_CAPACITY)
  if (capacity !== nextIntro.capacity) {
    changed = true
    nextIntro.capacity = capacity
  }
  // Grandfather saves that built disks before disk sizes needed a Foundry reset: every size already
  // built counts as unlocked, so nobody is locked out of (or loses) progress they already have.
  let highestBuiltStep = 1
  for (const [sizeKey, count] of Object.entries(nextIntro.disksBuiltTotal ?? {})) {
    if (!(count > 0)) continue
    highestBuiltStep = Math.max(highestBuiltStep, getDiskLadderStep(Number(sizeKey)) ?? 1)
  }
  // Paid-for progress toward the next size (partial passes, an in-flight legacy build) counts too.
  for (const [sizeKey, passes] of Object.entries(nextIntro.diskProvisionPasses ?? {})) {
    if (passes > 0) highestBuiltStep = Math.max(highestBuiltStep, getDiskLadderStep(Number(sizeKey)) ?? 1)
  }
  if (nextIntro.diskBuild?.size > 0) {
    highestBuiltStep = Math.max(highestBuiltStep, getDiskLadderStep(nextIntro.diskBuild.size) ?? 1)
  }
  if (highestBuiltStep > getUnlockedDiskSteps(nextIntro)) {
    changed = true
    nextIntro.unlockedDiskSteps = highestBuiltStep
  }
  // Grandfather Compact Pool resets from older saves. Reformat/Reboot historically wiped
  // the lakes' counters, so only surviving per-pool counts can be recovered. Earned upgrades
  // and achievement flags otherwise persist separately across every non-full reset.
  const poolExponentBonuses = { ...(nextIntro.poolExponentBonuses ?? {}) }
  for (let pool = 1; pool <= DATA_LAKE_TIER_COUNT; pool += 1) {
    const savedCount = Number(nextIntro.dataLakes?.[pool]?.resetCount)
    const earned = state.achievements?.earned ?? {}
    const prefix = `pool${String(pool).padStart(2, '0')}Reset`
    // Legacy per-pool Reclamation I/II flags (removed achievements) still count: old saves keep them.
    const badgeCount = earned[`${prefix}II`] ? 2 : earned[`${prefix}I`] ? 1 : 0
    const prior = Number(poolExponentBonuses[pool])
    const current = Number.isFinite(prior) ? Math.min(2, Math.max(0, Math.floor(prior))) : 0
    const recorded = Number.isFinite(savedCount) ? Math.min(2, Math.max(0, Math.floor(savedCount))) : 0
    const awarded = Math.max(current, recorded, badgeCount)
    if (awarded > current) {
      poolExponentBonuses[pool] = awarded
      changed = true
    }
  }
  if (changed) nextIntro.poolExponentBonuses = poolExponentBonuses
  // Clamp EVERY pool's own buffer (not just currently Capacity-visible ones — see
  // getPoolBufferClampCeilingBits) down to its own ceiling. A save written before the pool Capacity
  // formula moved from the finer SI-clean sequence to the coarser decade-power one (see
  // docs/DESIGN_HISTORY.md), OR before pool liveness moved from disk-build-based to Capacity-only,
  // can carry a poolBuffers entry above the new ceiling — tickPoolBufferFill's own room =
  // Math.max(0, capacity - current) only ever stops TOPPING UP an over-capacity buffer, it never
  // brings the excess back down, so without this clamp that excess stays fully spendable on
  // Provision Disk even though the pool card displays a lower cap (or, for a not-yet-visible pool,
  // shows no card at all).
  const stateForBufferClamp = { ...state, intro: nextIntro }
  if (nextIntro.poolBuffers) {
    const poolBuffers = { ...nextIntro.poolBuffers }
    let buffersChanged = false
    for (const poolIndexStr of Object.keys(poolBuffers)) {
      const poolIndex = Number(poolIndexStr)
      if (!Number.isInteger(poolIndex) || poolIndex < 1 || poolIndex > getStoragePoolCount()) continue
      const current = poolBuffers[poolIndex] ?? 0
      const cap = getPoolBufferClampCeilingBits(stateForBufferClamp, poolIndex)
      const floored = Math.max(current, 0)
      const clamped = Math.min(floored, cap)
      if (clamped !== current) {
        poolBuffers[poolIndex] = clamped
        buffersChanged = true
      }
    }
    if (buffersChanged) {
      changed = true
      nextIntro.poolBuffers = poolBuffers
    }
  }
  // A save written before this size's array cap dropped from 10 to 9 disks
  // (DISK_ARRAY_LADDER_CAP — see docs/DESIGN_HISTORY.md) can carry disksBuiltTotal[size] === 9 with
  // diskProvisionPasses[size] > 0: partial funding toward what used to be that size's 10th disk.
  // Under the new cap that array already reads as complete at 9 (getDiskSize/provisionDisk will
  // never look at this size again), so without this those already-spent passes would sit forever as
  // dead state — bits the player genuinely paid, gone with nothing to show for them. Refund their
  // bit-value into the owning pool's own buffer (capped at that pool's ceiling, same as any other
  // over-buffer-capacity source — never manufactured past it) and clear the stale entry. This can
  // only ever fire once per affected save: live play never reaches builtTotal[size] >=
  // DISK_ARRAY_LADDER_CAP with a nonzero diskProvisionPasses[size] at the same time (provisionDisk
  // clears that size's passes the instant its final pass lands).
  if (nextIntro.diskProvisionPasses) {
    const builtTotal = nextIntro.disksBuiltTotal ?? {}
    const diskProvisionPasses = { ...nextIntro.diskProvisionPasses }
    const poolBuffers = { ...(nextIntro.poolBuffers ?? {}) }
    let orphanedPassesChanged = false
    let refundedBuffersChanged = false
    for (const sizeKey of Object.keys(diskProvisionPasses)) {
      const size = Number(sizeKey)
      const passes = diskProvisionPasses[sizeKey] ?? 0
      if (!(passes > 0) || (builtTotal[size] ?? 0) < DISK_ARRAY_LADDER_CAP) continue
      const poolIndex = getPoolIndexForDiskSize(size)
      if (poolIndex) {
        const ceiling = getPoolBufferClampCeilingBits({ ...state, intro: { ...nextIntro, poolBuffers } }, poolIndex)
        const current = poolBuffers[poolIndex] ?? 0
        const refunded = Math.min(ceiling, current + passes * size)
        if (refunded !== current) {
          poolBuffers[poolIndex] = refunded
          refundedBuffersChanged = true
        }
      }
      delete diskProvisionPasses[sizeKey]
      orphanedPassesChanged = true
    }
    if (orphanedPassesChanged) {
      changed = true
      nextIntro.diskProvisionPasses = diskProvisionPasses
    }
    if (refundedBuffersChanged) {
      changed = true
      nextIntro.poolBuffers = poolBuffers
    }
  }
  // Clamp each Data Lake's own capacityLevel into [0, DATA_LAKE_CAPACITY_MAX_LEVEL] and to a whole
  // integer. A save written before that ladder narrowed from 11 SI-clean levels to 4 decade-power
  // ones (see docs/DESIGN_HISTORY.md) could carry a capacityLevel past the new, shorter
  // DATA_LAKE_CAPACITY_BY_LEVEL array's end; a negative or fractional value (only reachable via Dev
  // Mode's Variables-tree free-text number input, which accepts anything `Number()` parses) hits
  // the same class of bug from the other direction — a JS array index that isn't a non-negative
  // integer also reads back `undefined`. Either way, without this clamp `getDataLakeCapacity` would
  // return `undefined`, breaking every downstream comparison against it (deposit eligibility,
  // doubling availability) rather than just displaying a lower cap.
  if (nextIntro.dataLakes) {
    const dataLakes = { ...nextIntro.dataLakes }
    let lakesChanged = false
    for (const tierKey of Object.keys(dataLakes)) {
      const lake = dataLakes[tierKey]
      if (!lake) continue
      const rawLevel = lake.capacityLevel ?? 0
      const level = Math.min(Math.max(Math.trunc(rawLevel) || 0, 0), DATA_LAKE_CAPACITY_MAX_LEVEL)
      const tierIndex = Number(tierKey)
      if (!(tierIndex >= 1 && tierIndex <= DATA_LAKE_TIER_COUNT)) continue
      const unitBits = getDataLakeUnitBits(tierIndex)
      // Re-seat banked data into the buffer + hierarchical disk model (#1087) — idempotent, no value
      // lost or duplicated, so it runs on every load/edit. depositedUnits above what this level's disk
      // slots hold (an older save counted its "virtual last unit" in the total) moves into the 1-unit
      // buffer; legacy partial-slot fill progress (could span up to 100 units) banks whole units into
      // the disks as far as slots allow, and its sub-unit remainder becomes buffer fill.
      // Units beyond the slots (a Flush-expanded capacity on a lake below level 3 — only a corrupt/edited save)
      // are kept as disks rather than dropped: capacity is never below what was banked.
      const resetCount = Math.max(0, Math.trunc(Number(lake.resetCount)) || 0)
      const capacity = DATA_LAKE_CAPACITY_BY_LEVEL[level] + resetCount * DATA_LAKE_THOUSAND_SIZE
      const representable = Math.max(
        getDataLakeSlotRepresentableUnits(getDataLakeSlotCountsFor(level, resetCount), capacity),
        Math.min(Math.max(Math.trunc(Number(lake.depositedUnits)) || 0, 0), capacity - 1),
      )
      let depositedUnits = Math.max(Math.trunc(Number(lake.depositedUnits)) || 0, 0)
      let fillBits = Math.max(Number(lake.fillBits) || 0, 0)
      if (depositedUnits > representable) {
        fillBits += (depositedUnits - representable) * unitBits
        depositedUnits = representable
      }
      if (fillBits > unitBits) {
        const moved = Math.min(Math.floor(fillBits / unitBits + 1e-9), representable - depositedUnits)
        depositedUnits += moved
        fillBits = Math.min(unitBits, fillBits - moved * unitBits)
      }
      let lakeTransfer = lake.lakeTransfer ?? null
      if (lakeTransfer) {
        const target = Number(lakeTransfer.target)
        const movedBits = Number(lakeTransfer.movedBits)
        lakeTransfer = DATA_LAKE_CONSOLIDATION_SIZES.includes(target) && Number.isFinite(movedBits)
          ? { target, movedBits: Math.min(Math.max(movedBits, 0), target * unitBits) }
          : null
      }
      const sameTransfer = JSON.stringify(lakeTransfer) === JSON.stringify(lake.lakeTransfer ?? null)
      if (
        level !== rawLevel || depositedUnits !== (lake.depositedUnits ?? 0) || fillBits !== (lake.fillBits ?? 0) ||
        !sameTransfer
      ) {
        dataLakes[tierKey] = { ...lake, capacityLevel: level, depositedUnits, fillBits, lakeTransfer }
        lakesChanged = true
      }
    }
    if (lakesChanged) {
      changed = true
      nextIntro.dataLakes = dataLakes
    }
  }
  // Auto-arm the disk-build queue for a genuinely partial diskProvisionPasses entry that predates
  // the fixed-speed buffer-funded model (a partially funded disk left disarmed): without this, such a save would sit on a partially funded
  // disk with diskBuildQueued still false, needing one extra manual Provision Disk click to resume
  // auto-continuing. Only ever touches the CURRENTLY offered ladder size — a stale entry for some
  // other, no-longer-current size isn't queueable anyway, since provisionDisk/tickQueuedDiskBuild
  // always act on getDiskSize(state)'s current offer only. Also refuses to arm when
  // getDiskReplayPassAllowance says this exact size is sitting at an active foundryResetCaps
  // ceiling (a save reloaded mid-Reset-Byte-Foundry-replay, exactly caught up and no further passes
  // are owed for free) — otherwise tickQueuedDiskBuild would resume funding past what the replay
  // was ever entitled to hand out, with no manual click (Devin Review finding on PR #608).
  if (!nextIntro.diskBuild && !nextIntro.diskBuildQueued) {
    const stateForDiskCheck = { ...state, intro: nextIntro }
    const size = getDiskSize(stateForDiskCheck)
    const collected = getDiskProvisionPassesCollected(stateForDiskCheck, size)
    const required = getDiskProvisionPassesRequired(stateForDiskCheck, size)
    const replayAllowance = getDiskReplayPassAllowance(stateForDiskCheck, size)
    if (collected > 0 && collected < required && replayAllowance > 0) {
      changed = true
      nextIntro.diskBuildQueued = true
      // Mark this arm as replay-owned only when an active foundryResetCaps entry is actually
      // still restricting this exact size (a finite allowance) — tickQueuedDiskBuild reads this to
      // apply that same restriction on later ticks, rather than letting it fund past what the
      // replay was ever entitled to hand out for free (Devin Review finding on PR #608).
      nextIntro.diskBuildQueuedByReplay = Number.isFinite(replayAllowance)
    }
  }
  // Clamp each tap-bonus value into 0..FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT — a save written when
  // the bonus was stored against the combined-cap headroom (or hand-edited via Dev Mode) could
  // carry a value above the bonus's own cap, which the decay ticker only ever drains at 1%/s.
  const dataStreamBonus = Math.min(
    Math.max(nextIntro.dataStreamTapBonusPercent ?? 0, 0),
    FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT,
  )
  if (dataStreamBonus !== nextIntro.dataStreamTapBonusPercent) {
    changed = true
    nextIntro.dataStreamTapBonusPercent = dataStreamBonus
  }
  if (nextIntro.poolTapBonusPercents) {
    const poolTapBonusPercents = { ...nextIntro.poolTapBonusPercents }
    let bonusesChanged = false
    for (const key of Object.keys(poolTapBonusPercents)) {
      const raw = poolTapBonusPercents[key]
      const clamped = Math.min(Math.max(raw ?? 0, 0), FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT)
      if (clamped !== raw) {
        poolTapBonusPercents[key] = clamped
        bonusesChanged = true
      }
    }
    if (bonusesChanged) {
      changed = true
      nextIntro.poolTapBonusPercents = poolTapBonusPercents
    }
  }
  return changed ? { ...state, intro: nextIntro } : state
}

// Forced priority order for the Byte Foundry's recurring upgrade actions — Disk Fill >
// Provision Disk > Compute (see CLAUDE.md). Combine into a Byte and Upgrade Data Stream both sit
// outside this forced order entirely — Upgrade Data Stream was moved out per explicit request (see
// docs/DESIGN_HISTORY.md): the Data Stream's own growth should never wait on Storage. Each base
// predicate below is that action's own plain availability check; the "turn"-suffixed composites
// fold the ordering in.

// A disk pulls into its own matching tier's CURRENT level only from a clean slate — no partial
// progress already made toward that level, by money or by the level-1 cache pull below. Storage
// never pushes into the Factory; the Factory pulls from Storage whenever it's ready to (see
// docs/DESIGN_HISTORY.md) — this is the base "is there something to pull right now" check both
// isDiskFillAvailable and the actual pull reducer (pullDiskForCurrentLevel below) share. Defined
// ahead of isDiskRedeemable/getMatchingTierForDiskSize (further down this file) — safe, since
// neither is invoked until this function itself is called, well after the whole module has
// finished evaluating (an established pattern elsewhere in this file).
export const isDiskPullEligible = (state, capacityBits) => {
  if ((state.intro?.disks?.[capacityBits] ?? 0) <= 0) return false
  if (state.intro?.diskBuild?.size === capacityBits) return false
  const tier = getMatchingTierForDiskSize(state, capacityBits)
  if (!tier) return false
  // F6 Address Space: tiers that do not exist cannot be funded from Storage.
  if (TIER_INDEX_BY_ID[tier.id] >= getEffectiveTierCount(state)) return false
  return (state.purchaseLevelProgress?.[tier.id] ?? 0) === 0
}

// "Disk Fill" (highest priority) — true whenever ANY built disk, of any size, is ready to be
// pulled right now (see isDiskPullEligible above): a disk sitting full, matching its tier's
// current level, and ready to fund it from a clean slate is value already earned, so nothing else
// is ever offered ahead of it. Deliberately does NOT fire for a disk that's merely redeemable
// (isDiskRedeemable) but blocked by partial level progress — that disk isn't going anywhere this
// tick regardless, so treating it as "available" would permanently starve every lower-ranked
// action for no reason (see docs/DESIGN_HISTORY.md for the pull redesign this predicate is part of).
export const isDiskFillAvailable = state =>
  Object.keys(state.intro?.disks ?? {})
    .map(Number)
    .some(size => isDiskPullEligible(state, size))

// "Provision Disk" — true whenever no array is already mid-build (intro.diskBuild — only one build slot exists at a
// time), no smaller size is still being rebuilt (tickAutoProvisionLowerDiskSizes), the disk ladder isn't exhausted for the active pools, that
// size's pool isn't rebuilding, and the pool is LIVE (getStoragePoolBandwidth > 0) with a buffer whose CAPACITY can hold
// one pass of this size (getPoolBufferCapacity >= size — the old implicit unlock, so the early game before Storage is
// unchanged). It does NOT require bits in hand: provisioning is buffer-funded at a fixed speed (see
// provisionDisk/tickQueuedDiskBuild), so an armed build simply waits for the buffer. Also true — regardless of any of
// that — when the current size already has enough banked passes to finish outright (a stale over-required
// diskProvisionPasses entry): the next tick then completes it without spending. The pool's own read cache (its smallest
// denomination, once unlocked by Capacity — see isDiskReadCacheEligible/getVisibleStoragePoolCount) always gets first
// claim on the pool buffer: however many more bits it needs to reach full are reserved and never drawn by
// provisioning (tickQueuedDiskBuild), so the cache keeps filling while a build runs. Zero once the cache is full (or
// the pool has no cache-eligible size). Keyed on the Capacity-only unlock count, so the reservation always matches
// actual cache eligibility.
export const getPoolCacheReservationBits = (state, poolIndex) => {
  if (!poolIndex || poolIndex > getVisibleStoragePoolCount(state)) return 0
  const cacheSize = getDataLakeUnitBits(poolIndex)
  const cached = state.intro?.diskCache?.[cacheSize] ?? 0
  return Math.max(0, cacheSize - cached)
}

// Provision Disk outranks Compute only while a build is ARMED (running, or waiting for buffer/its turn) — a merely
// startable build, or a part-way one that was disarmed (e.g. stopped at a replay cap), must not starve Compute.
export const isProvisionDiskInProgress = state =>
  isProvisionDiskAvailable(state) && Boolean(state.intro?.diskBuildQueued)

export const isProvisionDiskAvailable = state => {
  if (!isStorageUnlocked(state)) return false
  if (state.intro.diskBuild) return false
  // Smaller sizes below the newest unlocked one are rebuilt automatically instead (one buffer fill per disk, no provisioning cost).
  if (isLowerDiskSizePending(state)) return false
  if (isDiskLadderExhaustedForActivePools(state)) return false
  const size = getDiskSize(state)
  if (getDiskProvisionPassesCollected(state, size) >= getDiskProvisionPassesRequired(state, size)) return true
  const poolIndex = getPoolIndexForDiskSize(size)
  if (isStoragePoolRebuilding(state, poolIndex)) return false
  if (isLaterPoolProvisioningLocked(state, poolIndex)) return false
  // Provisioning draws from the pool buffer at the pool's fixed base Bandwidth (tickQueuedDiskBuild), so it may START
  // with an empty buffer (it waits for bits) but needs a live pool whose buffer could hold one pass of this size (the
  // old implicit unlock), so the early game before Storage is unchanged.
  return getStoragePoolBandwidth(state, poolIndex) > 0 && getPoolBufferCapacity(state, poolIndex) >= size
}

// Free reset recovery provisions one container at a time. The next container appears only after
// every already-provisioned container at the current size is full; sizes therefore retain the
// ordinary smallest-to-largest Storage progression instead of snapping straight back to 9/9/9.
export const tickPoolResetReprovision = state => {
  if (!(state.intro?.poolResetRebuildingCount > 0)) return state
  let nextState = state
  for (let poolIndex = 1; poolIndex <= getStoragePoolCount(); poolIndex += 1) {
    const lake = getDataLakeTier(nextState, poolIndex)
    if (!lake?.rebuilding) continue
    const sizes = getStoragePoolSizes(poolIndex)
    // Old in-flight saves can prove that all but the last shell at each size
    // filled: another shell could not have been added until the previous one did.
    if (!nextState.intro.poolFlushRecovery?.[poolIndex]) {
      const { intro } = nextState
      nextState = {
        ...nextState,
        intro: { ...intro, poolFlushRecovery: { ...intro.poolFlushRecovery, [poolIndex]: poolFlushEvidence(intro, sizes) } },
      }
    }
    const size = sizes.find(candidate => (nextState.intro.disksBuiltTotal?.[candidate] ?? 0) < DISK_ARRAY_LADDER_CAP)
    if (!size) {
      nextState = setDataLakeAutoConvertActive(poolIndex, false)({
        ...nextState,
        intro: {
          ...nextState.intro,
          poolResetRebuildingCount: Math.max(0, (nextState.intro.poolResetRebuildingCount ?? 1) - 1),
          dataLakes: { ...nextState.intro.dataLakes, [poolIndex]: { ...lake, rebuilding: false } },
        },
      })
      continue
    }
    if (getPoolBufferCapacity(nextState, poolIndex) < size) continue
    const built = nextState.intro.disksBuiltTotal?.[size] ?? 0
    const full = nextState.intro.disks?.[size] ?? 0
    if (built > 0 && full < built) continue
    nextState = {
      ...nextState,
      intro: {
        ...nextState.intro,
        disksBuiltTotal: { ...nextState.intro.disksBuiltTotal, [size]: built + 1 },
        poolFlushRecovery: recordPoolFlushFill(nextState.intro.poolFlushRecovery, size, built),
      },
    }
  }
  return nextState
}

// "Compute" — true once Compute Core conversion is unlocked and at least one preset whose lane is not
// yet running is mechanically activatable from some compute-ladder tier (see canActivateComputeBoost,
// defined further down this file). Queuing behind an already-running lane is intentionally NOT counted
// here. Currently unused by any production caller — Data Lake capacity doubling no longer composes
// against it (removed; array completion is its only gate now, see DESIGN_HISTORY.md), and Memory
// ×2 never did — kept as a named export/tested unit for API stability and potential future reuse,
// same posture as this file's other implemented-but-currently-unwired predicates.
export const isComputeUpgradeAvailable = state =>
  isComputeCoreConversionUnlocked(state) &&
  COMPUTE_BOOST_TIER_FIELDS.some((field, index) =>
    Object.keys(COMPUTE_BOOST_PRESETS).some(boostType =>
      !getComputeBoostLane(state.intro, boostType) && canActivateComputeBoost(state, boostType, index + 1))
  )

export const isPoolCapacityUpgradeAvailable = state => {
  if (state.intro.bits < state.intro.capacity) return false
  if (!state.intro.byteCreated && state.intro.bits >= INTRO_BYTE_COMBINE_COST) return false
  return !isMemoryCapacityAtCap(state)
}

// The true ceiling is the FINAL pool's own end bound — not the highest DISK-BUILD-unlocked pool's
// (a disk-build-based ceiling here would silently re-couple Capacity growth to disk-build progress,
// defeating the whole point of pool liveness being Capacity-only: capacity could then never actually
// outrun disk-build, since a pool's own ceiling always sits below the NEXT pool's own visibility
// threshold — see docs/DESIGN_HISTORY.md for the incident this fixes). `getStoragePoolCapacity`
// already returns 0 for a pool whose own Capacity threshold (getVisibleStoragePoolCount) hasn't been
// reached yet, so comparing against the FINAL pool unconditionally is safe: the check simply reads
// false (not yet at cap) for every pool short of the last, then compares the final pool's own
// derived SI-clean Capacity against its own end bound once Capacity has grown enough to reach it.
// Raw intro.capacity keeps doubling past any one pool's own ceiling (see upgradePoolCapacity) all
// the way to the very last pool's — nothing about disk-build progress anywhere factors in.
export const isMemoryCapacityAtCap = state => {
  const finalPoolIndex = getStoragePoolCount()
  const { endBits } = getStoragePoolMemoryBounds(finalPoolIndex)
  return getStoragePoolCapacity(state, finalPoolIndex) >= endBits
}

// Upgrade Data Stream is NOT part of the forced priority order at all — unlike every other
// recurring Byte Foundry action, it's never disabled just because Disk Fill or Provision Disk
// currently outrank it; the only gate is its own affordability (isPoolCapacityUpgradeAvailable).
// This was a deliberate reversal of an earlier version that DID rank it below Disk Fill/Provision
// Disk (see docs/DESIGN_HISTORY.md) — per explicit request, the Data Stream's own growth should
// never wait on Storage.
export const isMemoryCapacityUpgradeAvailable = state => isPoolCapacityUpgradeAvailable(state)

// "Upgrade Data Stream" — the single consolidated Data Stream upgrade (Speed + Capacity merged):
// costs the current capacity (drains the full Data Stream balance) and doubles intro.capacity
// with a plain binary
// ×2 (INTRO_CAPACITY_DOUBLING_STEP) — unclamped to any pool boundary, since this same
// `intro.capacity` value is also the Data Stream tile's own balance/capacity figure, which stays
// binary-denominated (see "Economy model" in CLAUDE.md). Speed follows automatically, derived from
// the new capacity (see getIntroProductionRate). Each storage pool derives its OWN
// SI-clean Capacity from this raw doubling count instead (getStoragePoolCapacity/
// getSiCleanEquivalentBits), clamped to that pool's own window there — so the true ceiling (the
// FINAL pool's own end bound — see isMemoryCapacityAtCap) is enforced by gating availability (via
// the pool's derived value), not by clamping this raw value directly. See docs/DESIGN_HISTORY.md for
// two earlier, reverted attempts at this mechanic.
// (Test-only since the Foundry-reset replay moved to the progress-bar upgrades.)
export const upgradePoolCapacity = state => {
  if (!isMemoryCapacityUpgradeAvailable(state) || state.intro.speedUpgradeQueued) return state
  return doubleIntroCapacity({ ...state, intro: { ...state.intro, bits: 0 } })
}

// Shared capacity doubling (plus its compute wipe and Storage badge) for both the instant
// full-Buffer upgrade above and the progress-bar upgrade fired from tickCapacityUpgradeDrain.
const doubleIntroCapacity = state => {
  const capacity = state.intro.capacity
  // A doubling that restores pre-Reformat Capacity is not a new expansion. In particular,
  // the automatic rebuild must not erase the Power progress the Reformat preserved.
  // A legacy off-ladder high is restored by the first doubling that reaches or passes it.
  const isRestoringCapacity = capacity < (state.intro.foundryResetCaps?.capacity ?? 0)
  const afterWipe = capacity >= INTRO_COMPUTE_CORE_UNLOCK_CAPACITY && !isRestoringCapacity
    ? eraseAllComputeTokens(state)
    : state
  const newCapacity = afterWipe.intro.capacity * INTRO_CAPACITY_DOUBLING_STEP
  // Reclamation V: Bitrate is synced to Capacity, so the stored basis simply follows it; otherwise it stays where it was.
  const speedBasis = isBitrateSyncedToCapacity(afterWipe.intro)
    ? newCapacity
    : afterWipe.intro.speedCapacity ?? afterWipe.intro.capacity
  // Storage and its achievement reveal at the Capacity change, before Factory.
  return awardStoragePoolMilestone({
    ...afterWipe,
    intro: {
      ...afterWipe.intro,
      speedCapacity: speedBasis,
      capacity: newCapacity,
      ...(capacity < INTRO_DISK_UNLOCK_CAPACITY && newCapacity >= INTRO_DISK_UNLOCK_CAPACITY
        ? { bitsRemainder: 0, byteCreditRemainder: 0 } : {}),
      capacityUpgradeQueued: false,
      capacityUpgradeProgress: 0,
    },
  })
}

// Whether Upgrade Data Stream can be started: the byte has been combined, Capacity isn't at its
// cap, and no upgrade is already running.
export const isMemoryCapacityUpgradeArmable = state => {
  const intro = state.intro ?? {}
  if (intro.capacityUpgradeQueued || intro.speedUpgradeQueued) return false
  if (!intro.byteCreated) return false
  return !isMemoryCapacityAtCap(state)
}

// Upgrade Speed costs the current Speed basis (bits): exactly the Capacity at which this Speed would
// be the cap (Speed = Capacity^exponent), so it matches the Capacity upgrade's cost
// when Speed is at its cap.
export const getSpeedUpgradeCostBits = intro => getSpeedBasisBits(intro)

// Base Speed can never exceed Capacity^exponent, i.e. the doubled basis must still
// fit within Capacity.
export const isSpeedUpgradeArmable = state => {
  const intro = state.intro ?? {}
  if (intro.capacityUpgradeQueued || intro.speedUpgradeQueued) return false
  if (!intro.byteCreated || isBitrateSyncedToCapacity(intro)) return false
  return getSpeedUpgradeCostBits(intro) * INTRO_CAPACITY_DOUBLING_STEP <= intro.capacity
}

export const queueIntroSpeedUpgrade = state => {
  if (!isSpeedUpgradeArmable(state)) return state
  return { ...state, intro: { ...state.intro, speedUpgradeQueued: true, speedUpgradeProgress: 0 } }
}

// Instant full-Buffer variant (no longer used by the Foundry-reset replay, which uses the progress-bar upgrades).
export const upgradePoolSpeed = state => {
  const cost = getSpeedUpgradeCostBits(state.intro)
  if (!isSpeedUpgradeArmable(state) || state.intro.bits < cost) return state
  return { ...state, intro: { ...state.intro, bits: state.intro.bits - cost, speedCapacity: (state.intro.speedCapacity ?? state.intro.capacity) * INTRO_CAPACITY_DOUBLING_STEP } }
}

// Reclamation V arrived while a Bitrate upgrade was running: the upgrade is moot, so return the bar's bits to the Buffer
// (what fits within Capacity — like any other overflow, the rest is lost). Runs from tickSpeedUpgradeDrain, after production: that
// is never worse for the player than refunding first (a fuller Buffer slows the fill curve, and a Buffer that ends full is full either way).
export const settleObsoleteSpeedUpgrade = state => {
  if (!state.intro?.speedUpgradeQueued || !isBitrateSyncedToCapacity(state.intro)) return state
  const refund = Math.max(0, Number(state.intro.speedUpgradeProgress) || 0)
  return { ...state, intro: { ...state.intro, bits: Math.min(state.intro.capacity, state.intro.bits + refund), speedUpgradeQueued: false, speedUpgradeProgress: 0 } }
}

const advanceTimedIntroUpgrade = (state, draw, fundedBits, bufferBitsSpent) => {
  const progress = Math.min(draw.cost, draw.progress + fundedBits)
  const intro = { ...state.intro, bits: state.intro.bits - bufferBitsSpent }
  const complete = draw.cost - progress <= TICK_ACCUMULATION_EPSILON
  if (draw.kind === 'speed') {
    if (!complete) return { ...state, intro: { ...intro, speedUpgradeProgress: progress } }
    return {
      ...state,
      intro: {
        ...intro,
        speedCapacity: getSpeedBasisBits(intro) * INTRO_CAPACITY_DOUBLING_STEP,
        speedUpgradeQueued: false,
        speedUpgradeProgress: 0,
      },
    }
  }
  const next = { ...state, intro: { ...intro, capacityUpgradeProgress: progress } }
  return complete ? doubleIntroCapacity(next) : next
}

const pullBitsIntoTimedIntroUpgrade = (state, draw, elapsedSeconds) => {
  const pull = Math.max(0, Math.min(state.intro.bits, draw.rate * elapsedSeconds, draw.cost - draw.progress))
  return advanceTimedIntroUpgrade(state, draw, pull, pull)
}

export const tickSpeedUpgradeDrain = elapsedSeconds => state => {
  if (!state.intro?.speedUpgradeQueued) return state
  if (isBitrateSyncedToCapacity(state.intro)) return settleObsoleteSpeedUpgrade(state)
  return pullBitsIntoTimedIntroUpgrade(state, getRunningUpgradeDraw(state.intro), elapsedSeconds)
}

// Upgrade Data Stream click: starts the upgrade. From then on tickCapacityUpgradeDrain pulls from the
// Data Stream Buffer at the base Speed (constant 1x) into
// intro.capacityUpgradeProgress, ahead of every other consumer; Capacity doubles when the bar fills.
export const pickIntroCapacityMilestone = state => queueIntroCapacityUpgrade(state)

export const queueIntroCapacityUpgrade = state => {
  if (!isMemoryCapacityUpgradeArmable(state)) return state
  return { ...state, intro: { ...state.intro, capacityUpgradeQueued: true, capacityUpgradeProgress: 0 } }
}

// Runs right after production, before any other Data Stream consumer.
export const tickCapacityUpgradeDrain = elapsedSeconds => state => {
  if (!state.intro?.capacityUpgradeQueued) return state
  if (isMemoryCapacityAtCap(state)) return clearIntroCapacityUpgradeQueue(state)
  return pullBitsIntoTimedIntroUpgrade(state, getRunningUpgradeDraw(state.intro), elapsedSeconds)
}

// Cancelling returns the bits already put into the bar to the Buffer (clamped to Capacity).
export const clearIntroCapacityUpgradeQueue = state => {
  if (!(state.intro?.capacityUpgradeQueued ?? false)) return state
  return {
    ...state,
    intro: {
      ...state.intro,
      bits: Math.min(state.intro.capacity, state.intro.bits + (state.intro.capacityUpgradeProgress ?? 0)),
      capacityUpgradeQueued: false,
      capacityUpgradeProgress: 0,
    },
  }
}

const COMPUTE_MERGE_TIMER_FIELDS = [
  'computeCoresMergeRemainingSeconds',
  'computeNodesMergeRemainingSeconds',
  'computeClustersMergeRemainingSeconds',
  'computeNetworksMergeRemainingSeconds',
  'computeGridsMergeRemainingSeconds',
  'computeFabricsMergeRemainingSeconds',
  'computeCloudsMergeRemainingSeconds',
  'computeDatacentersMergeRemainingSeconds',
  'computeSupercomputersMergeRemainingSeconds',
]

// Wipes every held Compute ladder token, any active Boost, and any in-flight reserve-merge timers.
// Does NOT touch permanent unlock flags (autoMerge*) or lifetime counters
// (computeCoresEverEarned / computeMergePageUnlocked). Same-reference no-op when nothing to wipe.
export const eraseAllComputeTokens = state => {
  const intro = state.intro ?? {}
  let changed = false
  const next = { ...intro }
  for (const field of COMPUTE_BOOST_TIER_FIELDS) {
    if ((next[field] ?? 0) !== 0) {
      next[field] = 0
      changed = true
    }
  }
  for (const field of COMPUTE_MERGE_TIMER_FIELDS) {
    if ((next[field] ?? 0) !== 0) {
      next[field] = 0
      changed = true
    }
  }
  if (Object.keys(next.computeChargeSeconds ?? {}).length > 0) {
    next.computeChargeSeconds = {}
    changed = true
  }
  const hadLegacyBoost = (next.computeBoostType ?? null) !== null || (next.computeBoostStacks ?? 0) !== 0 ||
    (next.computeBoostRemainingSeconds ?? 0) !== 0 || next.computeBoostTierIndex != null
  if (Object.keys(next.computeBoosts ?? {}).length > 0 || hadLegacyBoost) {
    next.computeBoosts = {}
    delete next.computeBoostType
    delete next.computeBoostTierIndex
    delete next.computeBoostStacks
    delete next.computeBoostRemainingSeconds
    changed = true
  }
  if (!changed) return state
  return { ...state, intro: next }
}

// Predicate, not a reducer: whether the manual "convert bits to a Kilobyte" action and the "next
// phase" reveal indicator should be shown — true once capacity has grown enough to ever hold
// INTRO_CONVERSION_UNLOCK_CAPACITY (1000) bits at once.
export const isIntroConversionUnlocked = state => (state.intro?.capacity ?? 0) >= INTRO_CONVERSION_UNLOCK_CAPACITY

// Predicate, not a reducer: whether ByteFoundryPage's whole Storage section (Provision Disk button, disk
// squares rows) should be shown at all — true once capacity has grown enough to ever hold
// INTRO_DISK_UNLOCK_CAPACITY (8,192 bits, "1 KiB" in Memory's own binary display scale — deliberately
// equal to pool 1's own getPoolCapacityUnlockThresholdBits(1), so Storage and its first pool card
// reveal at the same instant) at once. A later, more deliberate reveal than
// isIntroConversionUnlocked's own 1000-bit gate above — see layers.js.
const hasStoragePoolCapacity = state => (state.intro?.capacity ?? 0) >= INTRO_DISK_UNLOCK_CAPACITY

export const isStorageUnlocked = state => hasStoragePoolCapacity(state)
  && (!ACHIEVEMENTS_FEATURE.enabled || isAchievementEarned(state, STORAGE_POOLS_ACHIEVEMENT_ID)
    // A legacy or imported snapshot may reach the milestone before its earned map is reconciled.
    || isAchievementConditionMet(state, ACHIEVEMENT_BY_ID[STORAGE_POOLS_ACHIEVEMENT_ID].condition))

// Byte-scale (SI) unit ladder — B/KB/MB/… scaling by 1000 each step, reusing TIER_DEFINITIONS' own
// tier symbols. Storage (Disk sizes — see formatDiskSize below) stays on this SI scale; Memory
// Capacity/balance itself moved to the binary ladder further down (see getMemoryUnit) — see
// CLAUDE.md's "Economy model".
const SI_BYTE_UNIT_SYMBOLS = ['B', ...TIER_DEFINITIONS.map(tier => tier.symbol)]
const SI_BYTE_UNIT_SCALE = 1000

// A parallel, BIT-scale unit ladder for Disk Cache blocks specifically — lowercase 'b'/'Kb'/'Mb'/…
// (vs. Disks' own uppercase 'B'/'KB'/'MB'/… above), scaling by SI_BYTE_UNIT_SCALE directly off the
// raw bit count with no BITS_PER_BYTE divisor (unlike getSiByteUnit) — a cache block's own bit
// count already IS the value to denominate, e.g. a 1 KB (8000-bit) disk's cache block is 1000
// bits = "1 Kb", not "125 B". See formatCacheSize below. Cache stays SI, same as Disks.
const BIT_UNIT_SYMBOLS = ['b', ...SI_BYTE_UNIT_SYMBOLS.slice(1).map(symbol => symbol.replace(/B$/, 'b'))]

const getBitUnit = bits => {
  let divisor = 1
  let unitIndex = 0
  while (bits / divisor >= SI_BYTE_UNIT_SCALE && unitIndex < BIT_UNIT_SYMBOLS.length - 1) {
    divisor *= SI_BYTE_UNIT_SCALE
    unitIndex += 1
  }
  return { symbol: BIT_UNIT_SYMBOLS[unitIndex], divisor }
}

// SI unit picker — used only by formatDiskSize below (Storage/Disk sizes stay SI-denominated; see
// getMemoryUnit further down for Memory Capacity's own, now-binary, unit picker).
const getSiByteUnit = bits => {
  let divisor = BITS_PER_BYTE
  let unitIndex = 0
  while (bits / divisor >= SI_BYTE_UNIT_SCALE && unitIndex < SI_BYTE_UNIT_SYMBOLS.length - 1) {
    divisor *= SI_BYTE_UNIT_SCALE
    unitIndex += 1
  }
  return { symbol: SI_BYTE_UNIT_SYMBOLS[unitIndex], divisor }
}

// Memory Capacity's own binary (IEC-style) unit ladder — B/KiB/MiB/… scaling by
// MEMORY_BINARY_UNIT_STEP (1024) each step, extending TIER_DEFINITIONS' own tier symbols the same
// "i" way IEC extends SI (KB -> KiB, MB -> MiB, …). 1 KiB = 1024 Bytes = 1.024 KB — distinct from,
// and deliberately NOT interchangeable with, SI_BYTE_UNIT_SYMBOLS/getSiByteUnit above, which Disk
// sizes/Data Lake/caches keep using unchanged. See docs/DESIGN_HISTORY.md.
const MEMORY_BINARY_UNIT_SYMBOLS = ['B', ...TIER_DEFINITIONS.map(tier => tier.symbol.replace(/B$/, 'iB'))]

// The single unit a bits/capacity pair should both render in, sized off `capacityBits` (always the
// larger of the two, when comparing a balance against its own capacity) so a balance never shows
// in a coarser unit than its own capacity — e.g. never "512 B / 1 KiB". `byteCreated` gates whether
// there's anything to denominate in yet at all: before the Byte generator exists, Buffer is
// always exactly INTRO_STARTING_CAPACITY (8 bits = 1 Byte), so a
// capacity-magnitude check alone can never catch
// this phase. Without this gate, tapping through that very first 0-8 bit range would render as
// fractional Bytes ("0.125 B", "0.25 B", …) — a less readable unit than the raw bit count for a
// range this small.
export const getMemoryUnit = (capacityBits, byteCreated) => {
  if (!byteCreated) return null // nothing to denominate in yet — render as raw bits
  let divisor = BITS_PER_BYTE
  let unitIndex = 0
  while (capacityBits / divisor >= MEMORY_BINARY_UNIT_STEP && unitIndex < MEMORY_BINARY_UNIT_SYMBOLS.length - 1) {
    divisor *= MEMORY_BINARY_UNIT_STEP
    unitIndex += 1
  }
  return { symbol: MEMORY_BINARY_UNIT_SYMBOLS[unitIndex], divisor }
}

// Floors rather than rounds, same "never overstate" rationale as formatCurrency in engine/format.js — an
// Intl-rounded 999.9/1000 bits would otherwise read as "1 KB / 1 KB" one tick before it's actually
// full.
const floorToDecimals = (value, decimals) => Math.floor(value * 10 ** decimals) / 10 ** decimals

// Bits are this game's atomic, indivisible unit — a raw bit count should never itself show a
// fraction. `bits` isn't always already a whole number by the time it reaches here: mid-tick
// accumulators (e.g. tickPoolBufferFill's transfer, cache-fill transfers) advance in unflored
// fractional steps, so a caller can pass e.g. 0.3 while a buffer is still filling up from near
// zero. Flooring here (not rounding — same "never overstate" rule every other amount in this file
// follows) keeps every "N bit(s)" string clean, whether reached directly (no `unit`) or via the
// below-1-in-its-unit fallback.
const flooredBitsLabel = bits => {
  const flooredBits = Math.floor(bits)
  return `${formatAmount(flooredBits)} bit${flooredBits === 1 ? '' : 's'}`
}

// This app's guiding precision principle for any unit-scaled memory/disk/cache amount: floor to
// MEMORY_AMOUNT_DECIMAL_PLACES (3) decimal places within whatever unit was picked — enough to stay
// meaningful across an entire unit's own range (1 up to just under the next unit's threshold)
// without being excessive. Shared by formatMemoryAmount (below) and formatMemoryAmountStable
// (further below) so the two only ever differ in whether a trailing zero gets trimmed, never in
// how many decimal places are computed in the first place.
const MEMORY_AMOUNT_DECIMAL_PLACES = 3
// Hard cap on significant digits in any unit-scaled memory amount: decimals shrink as the integer
// part grows, so "1,011.147 MiB" renders "1,011.1 MiB". Never exceeds MEMORY_AMOUNT_DECIMAL_PLACES.
const MEMORY_AMOUNT_MAX_SIGNIFICANT_DIGITS = 5
// Fixed significant digits by range: 4 below 1,000 (1.234 / 12.34 / 123.4), 5 from 1,000 up.
const getMemoryAmountSignificantDigits = integerDigits =>
  integerDigits >= 4 ? MEMORY_AMOUNT_MAX_SIGNIFICANT_DIGITS : 4
const getMemoryAmountDecimals = value => {
  const integerDigits = value >= 1 ? Math.floor(Math.log10(value)) + 1 : 1
  return Math.min(
    MEMORY_AMOUNT_DECIMAL_PLACES,
    Math.max(0, getMemoryAmountSignificantDigits(integerDigits) - integerDigits),
  )
}

export const formatMemoryAmount = (bits, unit) => {
  if (unit) {
    const raw = bits / unit.divisor
    const scaled = floorToDecimals(raw, getMemoryAmountDecimals(raw))
    // Never show a "0.xyz <unit>" fraction — no significant digit before the decimal. Falls back
    // to the raw bit count instead, the one unit finer than anything either unit ladder offers
    // (both bottom out at whole Bytes, B, with no smaller SI/binary unit defined below it) — see
    // docs/DESIGN_HISTORY.md. A true zero (`scaled === 0`) is unaffected: "0 <unit>" already has no
    // decimal to violate the rule.
    if (scaled > 0 && scaled < 1) return flooredBitsLabel(bits)
    return `${formatAmount(scaled)} ${unit.symbol}`
  }
  return flooredBitsLabel(bits)
}

// Fixed-decimal counterpart of formatMemoryAmount, for a BALANCE reading specifically (one that
// changes nearly every tick) rather than a size/cost/capacity figure (mostly round, slow-changing,
// or exact by design — "1 KB", "100 KB" — where a forced ".000" would be noise, not a fix).
// formatMemoryAmount's own formatAmount(scaled) call trims a trailing zero via Intl.NumberFormat's
// default fraction-digit handling, so two balance readings at the identical MEMORY_AMOUNT_DECIMAL_PLACES
// precision can render at different widths purely because one happens to end in a zero — e.g.
// "3.578" one tick, "5.6" the next — which reads as a bigger jump than actually happened. This
// keeps the decimal digit count STABLE (always exactly MEMORY_AMOUNT_DECIMAL_PLACES once ≥ 1 in its
// unit) so "5.6" renders as "5.600" instead. A true zero still renders bare ("0 <unit>", not
// "0.000 <unit>"), matching formatMemoryAmount's own zero handling above.
const fixedMemoryAmountFormatters = Array.from({ length: MEMORY_AMOUNT_DECIMAL_PLACES + 1 }, (_, digits) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }))
export const formatMemoryAmountStable = (bits, unit) => {
  if (!unit) return flooredBitsLabel(bits)
  const raw = bits / unit.divisor
  const decimals = getMemoryAmountDecimals(raw)
  const scaled = floorToDecimals(raw, decimals)
  if (scaled > 0 && scaled < 1) return flooredBitsLabel(bits)
  if (scaled === 0) return `${formatAmount(scaled)} ${unit.symbol}`
  return `${fixedMemoryAmountFormatters[decimals].format(scaled)} ${unit.symbol}`
}

// Floors to at most 3 significant digits (never overstates), no unit. Integer digits are never
// dropped (1,024 stays 1,024, not 1,020); only decimals are trimmed.
export const formatThreeSignificant = value => {
  if (!(value > 0)) return '0'
  const scale = Math.min(1, 10 ** (Math.floor(Math.log10(value)) - 2))
  const floored = Number((Math.floor(value / scale + 1e-9) * scale).toPrecision(12))
  return floored.toLocaleString('en-US', { maximumFractionDigits: 2 })
}

// Truncates (never overstates) the leading number of an already-unit-formatted amount to 3
// significant digits, e.g. "1.2345 KB" -> "1.23 KB".
export const formatSpeedText = formatted =>
  formatted.replace(/^[\d,]*\.?\d+/, match => formatThreeSignificant(Number(match.replace(/,/g, ''))))

// Any Memory-denominated amount (capacity, balance, Upgrade Data Stream cost, transfer-block cost, the
// Sacrifice confirm line — NOT Disk build cost, which renders via formatDiskSize/SI instead, since
// it's a fixed multiple of the Disk's own SI-scaled size) reads in whatever binary B/KiB/MiB/…
// unit best fits that specific amount. `getMemoryUnit(bits, true)` picks the unit that fits `bits`
// itself when called this way; the `true` is always safe here since every caller of this helper
// only renders once `byteCreated`.
export const formatBitsInNearestUnit = bits => formatMemoryAmount(bits, getMemoryUnit(bits, true))

// SI counterpart of formatBitsInNearestUnit above, used only by formatDiskSize below — Disk sizes
// stay SI-denominated (KB/MB/…) even though Memory Capacity itself now reads in binary units.
const formatBitsInNearestSiUnit = bits => formatMemoryAmount(bits, getSiByteUnit(bits))

// The cost, in bits, of converting Memory into 1 Kilobyte unit right now — tier01's own CURRENT
// per-unit level cost (see the Storage section below for how a disk's SIZE maps to a fixed tier and
// level instead — a positional match, not a price one) — not a fixed rate. At a fresh cycle's starting level this is
// exactly INTRO_BITS_PER_KILOBYTE_CONVERSION (8000 bits, BITS_PER_BYTE × tier01's own baseCost), but it grows in
// lockstep with tier01's own price from then on (10,000 once tier01 reaches level 2, and so on), so
// a transfer block's real value never falls behind what tier01 itself currently costs. An earlier
// version stayed flat at INTRO_BITS_PER_KILOBYTE_CONVERSION forever, which undervalued a transfer
// once tier01's price grew past it — see docs/DESIGN_HISTORY.md.
export const getIntroKilobyteConversionCost = state =>
  getTierCost(TIER_DEFINITIONS[0], state.purchaseLevels?.[TIER_DEFINITIONS[0].id] ?? 1) * BITS_PER_BYTE

// Manual "convert Memory into 1 Kilobyte": spends getIntroKilobyteConversionCost(state) bits from
// the intro's own pool and grants 1 free unit of the main game's first tier via grantTierUnits —
// bypasses isTierUnlocked/isProductionFrozen entirely, since this pays from a separate currency
// pool, not resources.base. No-op below cost — otherwise always available, every cycle, with no
// separate budget or cap of its own (tier01's own purchaseLevelProgress/getPurchaseBlockSize is
// what the transfer-block row on screen actually tracks, and that already rolls over into the
// next level's blocks on its own once one completes — see ByteFoundryPage). Does NOT itself touch
// mainGameUnlocked any more — see latchMainGameUnlocked below for what does.
export const convertIntroBitsToKilobytes = state => {
  const cost = getIntroKilobyteConversionCost(state)
  if (state.intro.bits < cost) return state
  const firstTierId = TIER_DEFINITIONS[0].id
  return grantTierUnits(firstTierId, 1)({
    ...state,
    intro: {
      ...state.intro,
      bits: state.intro.bits - cost,
    },
  })
}

// Award the Storage reward synchronously even for a direct Capacity claim.
const awardStoragePoolMilestone = state => {
  if (!hasStoragePoolCapacity(state) || !ACHIEVEMENTS_FEATURE.enabled || isAchievementEarned(state, STORAGE_POOLS_ACHIEVEMENT_ID)) return state
  const achievements = state.achievements ?? { counters: { pings: 0 } }
  return { ...state, achievements: { ...achievements, earned: { ...achievements.earned, [STORAGE_POOLS_ACHIEVEMENT_ID]: true } } }
}

// A completed (even empty) Storage Pool disk opens Factory once per save. Queued
// builds and partial passes don't count. Legacy saves that unlocked at 1 KiB
// keep their existing latch, as do already-unlocked saves after any prestige.
export const latchMainGameUnlocked = state => {
  if (state.intro?.mainGameUnlocked || !isStorageUnlocked(state)) return state
  const { disksBuiltTotal, disks } = state.intro
  if (![disksBuiltTotal, disks].some(counts => Object.values(counts ?? {}).some(count => count > 0))) return state
  return { ...state, intro: { ...state.intro, mainGameUnlocked: true } }
}

// The Byte generator accrues continuously, but only whole bits are spendable below
// 1 KiB Capacity and only whole Bytes are delivered from 1 KiB on. Partial credit
// participates in the fill curve, never in spending, so live and offline slices
// integrate the same curve without each slice wasting newly produced bits.
export const tickIntroProduction = elapsedSeconds => state => {
  const intro = state.intro
  if (!intro.byteCreated || elapsedSeconds <= 0) return state
  const { bits, capacity } = intro
  const quantum = capacity >= INTRO_DISK_UNLOCK_CAPACITY ? BITS_PER_BYTE : 1
  const remainderKey = quantum === 1 ? 'bitsRemainder' : 'byteCreditRemainder'
  const pending = intro[remainderKey] ?? 0
  if (bits >= capacity) return pending === 0 ? state : { ...state, intro: { ...intro, [remainderKey]: 0 } }
  const rate = getDataStreamUncurvedRate(intro)
  if (!(rate > 0)) return state
  const speed = getFoundrySpeed(intro)
  const accrued = Math.min(capacity, bits + pending)
  const room = capacity - accrued
  let produced = getFillCurveDelta(accrued, capacity, rate, elapsedSeconds, speed)
  // Fractional debits can leave less than one whole quantum's headroom. Wait
  // until a full quantum has been earned at the full-buffer rate, then accept
  // only what fits. Without this tail, a partial final credit would never settle.
  if (produced >= room && (pending + room) % quantum > TICK_ACCUMULATION_EPSILON) {
    const toFull = room > 0 ? getFillCurveSeconds(accrued, capacity, capacity, rate, speed) : 0
    produced += Math.max(0, elapsedSeconds - toFull) * rate / speed
  }
  const total = pending + produced
  const credit = Math.floor((total + TICK_ACCUMULATION_EPSILON) / quantum) * quantum
  const balance = Math.min(capacity, bits + credit)
  const remainder = balance < capacity ? Math.max(0, total - credit) : 0
  if (balance === bits && remainder === pending) return state
  return { ...state, intro: { ...intro, bits: balance, [remainderKey]: remainder } }
}

// Auto-convert convenience — fires every tick, converting one unit at a time (at
// getIntroKilobyteConversionCost(state), tier01's own current per-unit cost — not a fixed rate),
// for as long as bits still affords another unit. Used to wait for
// a whole getPurchaseBlockSize(state)-sized batch before firing even once — which meant the
// transfer-block row's active block visually sat pinned at 100% (bits clamped past the per-unit
// cost) for the entire time bits climbed toward that full batch, looking frozen, with
// blocks 2+ never activating until the batch completed and the whole level reset in the same tick
// (see docs/DESIGN_HISTORY.md). Converting one unit at a time instead makes the row advance live,
// block by block, exactly like a manual click would. Capped at getTierBulkQuantity's own "at most
// one level's worth per call" bound — the same safety cap buyTierQuantity's own autobuyer path
// uses — so an enormous bits balance (e.g. after a long-Sacrificed capacity) can't loop this an
// unbounded number of times in a single tick; a jump spanning more than one level's worth of units
// completes the rest on the following ticks instead, same as any other autobuyer catching up.
export const tickIntroAutoInvest = state => {
  const firstTierId = TIER_DEFINITIONS[0].id
  const levelProgress = state.purchaseLevelProgress?.[firstTierId] ?? 0
  const blockSize = getPurchaseBlockSize(state)
  const maxUnitsThisCall = getTierBulkQuantity(blockSize, levelProgress, Number.MAX_SAFE_INTEGER)

  const unitCost = getIntroKilobyteConversionCost(state)
  const affordableUnits = unitCost > 0 ? Math.floor(state.intro.bits / unitCost) : maxUnitsThisCall
  const unitsToBuy = Math.min(maxUnitsThisCall, affordableUnits)

  if (unitsToBuy > 0) {
    const totalCost = unitsToBuy * unitCost
    return grantTierUnits(firstTierId, unitsToBuy)({
      ...state,
      intro: {
        ...state.intro,
        bits: state.intro.bits - totalCost,
      },
    })
  }

  return state
}

// --- Byte Foundry Storage (Disks) --- see the "Byte Foundry Storage" comment in layers.js and
// intro.disks/disksBuiltTotal/diskCache/diskBuild in createInitialGameState above. Disks are a
// genuine storage MEDIUM, not a one-shot pre-paid item: building one (provisionDisk) takes real
// TIME — the time its own funding passes naturally take to bank at the pool's current production
// rate — and, once complete, only constructs a permanent, EMPTY container of a given size —
// Memory (intro.bits) then keeps each array's Cache
// full (a timed 5× transfer) and flushes a full read cache into an empty disk over one
// cache-block production duration when no tier claim blocks that size (see tickDiskAutoFill),
// smallest size first. `intro.disks[size]` counts how many disks of that size
// are currently FULL (this is
// what pullDiskForCurrentLevel spends); `intro.disksBuiltTotal[size]` is the permanent,
// never-decremented total ever built — the number of currently EMPTY disks of a size is always
// `disksBuiltTotal[size] - disks[size]`. Consuming (pulling) a full disk empties it again,
// returning it to the fillable pool — disks are reusable, not single-use.

// Disk ladder step `n` (1-indexed): DISK_LADDER_BASE_SIZE_BITS × DISK_LADDER_SIZE_MULTIPLIER^(n-1)
// — 1 KB, 10 KB, 100 KB, 1 MB, 10 MB, … with no gaps (issue #368). Exported for tests/docs.
export const getDiskLadderSizeBits = step => {
  const safeStep = Math.max(1, Number.isFinite(step) ? Math.floor(step) : 1)
  return DISK_LADDER_BASE_SIZE_BITS * (DISK_LADDER_SIZE_MULTIPLIER ** (safeStep - 1))
}

// Number of disk-ladder steps reachable from unlocked storage pools (ignoring the Foundry-reset gate).
export const getPoolReachableDiskLadderStep = state =>
  getUnlockedStoragePoolCount(state) * DATA_LAKE_SUB_SIZES.length

// Highest ladder step Provision Disk may currently offer: pool-reachable AND unlocked by a Foundry reset.
export const getMaxActiveDiskLadderStep = state =>
  Math.min(getPoolReachableDiskLadderStep(state), getUnlockedDiskSteps(state.intro))

// The size Provision Disk PRESENTS to the player: always the newest unlocked size. Smaller sizes that are
// still incomplete (e.g. right after a Foundry reset) are provisioned automatically — see
// tickAutoProvisionLowerDiskSizes — so the player only ever acts on the last unlocked size.
export const getPresentedDiskSize = state => getDiskLadderSizeBits(getUnlockedDiskSteps(state.intro))

// Whether a smaller-than-presented size still has to be (re)built before the presented one can be.
// Not pending while that size's own pool is rebuilding after a pool-local reset: that rebuild has its own free
// loop (tickPoolResetReprovision) and the Provision Disk button must stay visible and queueable then.
export const isLowerDiskSizePending = state => {
  const size = getDiskSize(state)
  return size < getPresentedDiskSize(state) && !isStoragePoolRebuilding(state, getPoolIndexForDiskSize(size))
}

// Whether a Foundry reset can now unlock the next disk size: the current gated array is full and the
// next step is already reachable from the unlocked pools (so it is only the reset that is missing).
export const isDiskSizeUnlockAvailable = state => {
  if (state.intro?.diskBuild) return false
  if (!isDiskLadderExhaustedForActivePools(state)) return false
  return getUnlockedDiskSteps(state.intro) < getPoolReachableDiskLadderStep(state)
}

// The Foundry reset that unlocks the next disk size: a Reset Byte Foundry (Capacity, Disks, Lakes
// wipe; Combine / Upgrade Capacity / Upgrade Speed convenience-replay up to prior highs; every smaller Disk size
// re-provisions itself via tickAutoProvisionLowerDiskSizes — one buffer fill per disk, no provisioning cost)
// plus one more unlocked disk step, which closes 10% of the exponent's remaining gap to 1.0.
export const unlockNextDiskSizeByFoundryReset = state => {
  if (!isDiskSizeUnlockAvailable(state)) return state
  const next = getUnlockedDiskSteps(state.intro) + 1
  const reset = resetByteFoundry(state)
  return { ...reset, intro: { ...reset.intro, unlockedDiskSteps: next } }
}

// Whether every disk size belonging to the currently unlocked pools has been fully built.
export const isDiskLadderExhaustedForActivePools = state => {
  const builtTotal = state.intro?.disksBuiltTotal ?? {}
  const lastActiveSize = getDiskLadderSizeBits(getMaxActiveDiskLadderStep(state))
  return (builtTotal[lastActiveSize] ?? 0) >= DISK_ARRAY_LADDER_CAP
}

// The size (in bits) provisionDisk currently builds: walks the gapless Byte power-of-ten ladder
// (see getDiskLadderSizeBits), advancing once DISK_ARRAY_LADDER_CAP disks have ever been built at
// the current size (disksBuiltTotal — cumulative, never decremented by redeeming). Deliberately
// decoupled from any tier's CURRENT purchase level — see layers.js / docs/DESIGN_HISTORY.md. A
// freshly offered size isn't necessarily redeemable yet — isDiskRedeemable is the separate gate.
// Never advances past getMaxActiveDiskLadderStep(state) — once that size's array is fully built, this
// keeps returning it rather than reaching a size no currently-unlocked pool could ever afford (see
// isDiskLadderExhaustedForActivePools, the actual "nothing left to build" gate for provisionDisk).
// Replaced an earlier ladder that walked tier01's level-cost sequence and skipped sizes whenever
// cost-epoch exponents jumped (100 KB → 10 MB, never 1 MB — issue #368).
export const getDiskSize = state => {
  const builtTotal = state.intro?.disksBuiltTotal ?? {}
  const maxStep = getMaxActiveDiskLadderStep(state)
  let step = 1
  let size = getDiskLadderSizeBits(step)
  while (step < maxStep && (builtTotal[size] ?? 0) >= DISK_ARRAY_LADDER_CAP) {
    step += 1
    size = getDiskLadderSizeBits(step)
  }
  return size
}

// Passes required to fund the CURRENT disk being built at `size` — N for the array's Nth disk (1
// for its very first, 2 for its second, …), read from disksBuiltTotal at the moment this is called
// — the more passes a disk needs, the longer funding it naturally takes at a given production rate,
// which is now the ONLY time cost a disk's build imposes (see provisionDisk). Capped at
// DISK_BUILD_COST_MULTIPLIER (10) as a defensive guard, though DISK_ARRAY_LADDER_CAP (9) means the
// ordinal itself never actually reaches it any more — the array's own always-full cache
// economically substitutes for what would have been the 10th (and most expensive) disk, so the
// array's last real disk now costs only 9x its face value, not the full 10x every disk used to cost
// flat before passes were scaled by ordinal at all (see docs/DESIGN_HISTORY.md).
export const getDiskProvisionPassesRequired = (state, size) =>
  Math.min(DISK_BUILD_COST_MULTIPLIER, (state.intro?.disksBuiltTotal?.[size] ?? 0) + 1)

// A disk's one-time build (construction) cost — getDiskProvisionPassesRequired(state, capacityBits)
// passes of its own face value each: the array's first disk costs just 1x, its last (9th,
// DISK_ARRAY_LADDER_CAP) costs 9x — not DISK_BUILD_COST_MULTIPLIER's defensive 10x, and not the
// flat figure every disk used to cost regardless of ordinal either (see
// docs/DESIGN_HISTORY.md). No further BITS_PER_BYTE conversion is needed here — capacityBits (from
// getDiskSize) is already Byte-accurate. This cost only ever pays for the empty container itself —
// it is NOT what fills it (see tickDiskAutoFill).
export const getDiskCost = (state, capacityBits) =>
  capacityBits * getDiskProvisionPassesRequired(state, capacityBits)

// Passes already collected toward the CURRENT ladder offer's build cost (see provisionDisk) — one
// pass = the disk's own face-value size, getDiskProvisionPassesRequired(state, size) passes fund
// the full getDiskCost total. Always 0 once a size's funding completes and diskBuild's own timed
// countdown takes over (the per-size counter is cleared at that point).
export const getDiskProvisionPassesCollected = (state, size) => state.intro?.diskProvisionPasses?.[size] ?? 0

// Disk sizes are real, Byte-accurate bit counts (see getDiskSize above), rendered in the SI B/KB/
// MB/… scale — Storage stays SI even though Memory Capacity's own balance/capacity display moved
// to binary units (see formatBitsInNearestSiUnit/formatBitsInNearestUnit above, and
// docs/DESIGN_HISTORY.md for the pre-binary-split history, including the "kilobit" formatting bug
// this same SI scale originally fixed). A thin, semantically-named alias, kept so call sites read
// "format this disk's size" rather than reaching for the SI helper directly.
export const formatDiskSize = formatBitsInNearestSiUnit

// formatDiskSize's fixed-decimal counterpart (see formatMemoryAmountStable above) — used ONLY for
// a pool's own Memory buffer BALANCE (ByteFoundryPage's BalanceText), which changes nearly every
// tick; every other SI-scaled Disk reading (Bandwidth, build cost, the disk's own size label) stays
// on the ordinary trimmed formatDiskSize, since those are mostly round/exact/slow-changing figures.
export const formatDiskSizeStable = bits => formatMemoryAmountStable(bits, getSiByteUnit(bits))

// Formats `bits` in poolIndex's own FIXED SI unit (KB for pool 1, MB for pool 2, … — the same
// mapping SI_BYTE_UNIT_SYMBOLS/TIER_DEFINITIONS already use), rather than formatDiskSize's own
// auto-nearest-unit pick — never converting up to the next unit even once the value reaches 1000x
// this one. A pool's own Storage buffer stays safely below that (see getStoragePoolMemoryBounds),
// but a Data Lake's own balance/capacity legitimately reaches it (a maxed KB Data Lake's own
// capacity is exactly 1000 KB — DATA_LAKE_CAPACITY_BY_LEVEL's own top level) — without this fix,
// that would misleadingly auto-convert to "1 MB" instead of staying "1000 KB". See
// docs/DESIGN_HISTORY.md.
const getPoolFixedUnit = poolIndex => ({
  symbol: SI_BYTE_UNIT_SYMBOLS[poolIndex] ?? SI_BYTE_UNIT_SYMBOLS[SI_BYTE_UNIT_SYMBOLS.length - 1],
  divisor: BITS_PER_BYTE * (SI_BYTE_UNIT_SCALE ** poolIndex),
})
export const formatDiskSizeInPoolUnit = (bits, poolIndex) => formatMemoryAmount(bits, getPoolFixedUnit(poolIndex))

// Only live ticks annotate the display. A symbol keeps this observation out of saves and exports.
const foundryBufferObservation = Symbol('foundry buffer observation')

const clearFoundryBufferObservation = state => {
  if (!(foundryBufferObservation in state)) return state
  const { [foundryBufferObservation]: observation, ...rest } = state
  return rest
}

const readFoundryBuffer = (state, poolIndex) => poolIndex
  ? { bits: getPoolBufferBits(state, poolIndex), capacity: getPoolBufferCapacity(state, poolIndex) }
  : { bits: state.intro.bits, capacity: state.intro.capacity }

const observeFoundryBufferChurn = (start, produced, beforePoolRefill, afterPoolRefill, end) => {
  const observations = {}
  const poolCount = isStorageUnlocked(end) ? getVisibleStoragePoolCount(end) : 0
  for (let poolIndex = 0; poolIndex <= poolCount; poolIndex += 1) {
    const before = readFoundryBuffer(start, poolIndex)
    const after = readFoundryBuffer(end, poolIndex)
    const { bits, capacity } = after
    const empty = capacity - bits
    if (before.capacity !== capacity || !(empty > 0)) continue

    const refill = poolIndex
      ? readFoundryBuffer(afterPoolRefill, poolIndex).bits - readFoundryBuffer(beforePoolRefill, poolIndex).bits
      : produced.intro.bits - before.bits
    const outflow = before.bits - bits + refill
    if (!(refill > 0 && outflow > 0)) continue
    const steady = Math.abs(bits - before.bits) <= Math.max(1, capacity * Number.EPSILON)
    if (!steady && empty > Math.min(refill, outflow)) continue

    // Measure the gap in the last displayed place just below capacity. The raw balance can
    // use a different unit at a boundary, such as 999.9 B immediately below 1 KB.
    const unit = poolIndex ? getPoolFixedUnit(poolIndex) : getMemoryUnit(capacity, end.intro.byteCreated)
    const place = unit ? unit.divisor / 10 ** getMemoryAmountDecimals((capacity / unit.divisor) * (1 - Number.EPSILON)) : 1
    if (empty <= place) observations[poolIndex] = after
  }

  if (Object.keys(observations).length === 0) return clearFoundryBufferObservation(end)
  return { ...end, [foundryBufferObservation]: observations }
}

export const isFoundryBufferChurningAtCapacity = (state, poolIndex = 0) => {
  const observation = state[foundryBufferObservation]?.[poolIndex]
  if (!observation) return false
  const { bits, capacity } = readFoundryBuffer(state, poolIndex)
  return bits === observation.bits && capacity === observation.capacity
}

// A pool's own buffer BALANCE spends most of its life below that pool's fixed unit (e.g. a MB
// Pool buffer still filling toward its 1 MB capacity) — reusing formatDiskSizeInPoolUnit's fixed
// unit directly for the balance would floor it below 1 there and trip formatMemoryAmount's own
// "genuinely sub-unit" raw-bits fallback (e.g. "3.187e6 bits" instead of "398.375 KB"), even though
// a finer named SI unit (KB) exists and fits it fine. Same self-size-below-capacity fix
// formatMemoryBalanceValue (ByteFoundryPage) already applies to the binary Memory ladder — see
// docs/DESIGN_HISTORY.md.
const getPoolBalanceUnit = (bits, poolIndex) => {
  const capacityUnit = getPoolFixedUnit(poolIndex)
  return bits > 0 && bits < capacityUnit.divisor ? getSiByteUnit(bits) : capacityUnit
}
export const formatPoolBalance = (bits, poolIndex) => formatMemoryAmount(bits, getPoolBalanceUnit(bits, poolIndex))
export const formatPoolBalanceStable = (bits, poolIndex) => formatMemoryAmountStable(bits, getPoolBalanceUnit(bits, poolIndex))

// Formats a raw bit count (a Disk Cache block, or a whole cache) in its own dedicated bit-scale
// unit (Kb/Mb/Gb/… — see BIT_UNIT_SYMBOLS/getBitUnit above) rather than formatDiskSize's
// Byte-scale one — StoragePage uses this for cache amounts specifically, keeping formatDiskSize
// for the disks themselves.
export const formatCacheSize = bits => formatMemoryAmount(bits, getBitUnit(bits))

// Every Disk size worth showing (ByteFoundryPage's own brief per-size summary, StoragePage's full
// per-size squares rows): every size ever built, any size still held (a save/seed could hold disks
// without a matching disksBuiltTotal entry — e.g. a migrated pre-ladder save), whatever's
// currently offered (even at 0 built, so its row/goal is visible before the first one is built),
// PLUS each capacity-visible pool's own smallest (read-cache-eligible) size — a pool can go
// Capacity-live well ahead of the disk-provisioning chain reaching it (see "Pool liveness is
// Capacity-only"), and `tickDiskAutoFill` already pre-fills/consumes that pool's own read cache the
// instant it's visible, regardless of disk-build progress; without this, that cache activity (a
// buffer visibly draining, a tier level advancing via `tickDiskLevelOneCachePull`) would have no
// row to render against — see docs/DESIGN_HISTORY.md. Ascending, so rows read smallest-to-largest.
export const getDiskSizesToShow = state => {
  const disksBuiltTotal = state.intro?.disksBuiltTotal ?? {}
  const disks = state.intro?.disks ?? {}
  const currentSize = getDiskSize(state)
  const visiblePoolSmallestSizes = []
  for (let poolIndex = 1; poolIndex <= getVisibleStoragePoolCount(state); poolIndex += 1) {
    visiblePoolSmallestSizes.push(getDataLakeUnitBits(poolIndex))
  }
  return [
    ...new Set([
      ...Object.keys(disksBuiltTotal).map(Number),
      ...Object.keys(disks).map(Number),
      currentSize,
      ...visiblePoolSmallestSizes,
    ]),
  ]
    .filter(size => (disksBuiltTotal[size] ?? 0) > 0 || (disks[size] ?? 0) > 0 || size === currentSize || visiblePoolSmallestSizes.includes(size))
    .sort((a, b) => a - b)
}

// "Provision Disk"'s own forced-priority turn: available AND nothing ranked above it (Disk Fill)
// currently is. Used by provisionDisk's own guard below and directly by
// ByteFoundryPage/StoragePage to disable the button the same way.
export const isProvisionDiskTurnAvailable = state =>
  isProvisionDiskAvailable(state) && !isDiskFillAvailable(state)

// Starts (arms) the next Provision Disk build. Provisioning is BUFFER-FUNDED at a FIXED speed: the disk's cost is
// getDiskProvisionPassesRequired(size) passes of `size` bits each, drawn from the pool buffer at the pool's BASE
// Bandwidth (getStoragePoolBandwidth — never the fill multiplier; see tickQueuedDiskBuild). Progress lives in
// diskProvisionPasses[size] (fractional passes) and is never lost — a pause (Disk Fill outranks it, empty buffer,
// offline pool) just holds it. Arming is idempotent. No-op unless it is
// Provision Disk's turn (isProvisionDiskTurnAvailable). Only ever one build at a time — only one size is ever
// offered on the ladder. See docs/DESIGN_HISTORY.md ("Provision Disk: buffer-funded at a fixed speed, never fill-multiplied").
export const provisionDisk = state => {
  if (!isProvisionDiskTurnAvailable(state)) return state
  if (state.intro.diskBuildQueued) return state
  return { ...state, intro: { ...state.intro, diskBuildQueued: true, diskBuildQueuedByReplay: false } }
}

// Arms the NEXT Provision Disk build directly — for when provisionDisk can't start it yet (Disk Fill outranks it, the
// offer's pool is rebuilding/offline). ByteFoundryPage's Provision Disk click calls it whenever provisionDisk isn't
// turn-available; the armed build then draws from the pool buffer at the fixed base Bandwidth as soon as it can
// (tickQueuedDiskBuild). Same-reference no-op once armed, during a legacy diskBuild, a lower-size rebuild, or an
// exhausted ladder.
export const queueDiskBuild = state => {
  if (!isStorageUnlocked(state)) return state
  if (state.intro?.diskBuildQueued) return state
  if (isLowerDiskSizePending(state)) return state
  if (state.intro.diskBuild) return state
  if (isDiskLadderExhaustedForActivePools(state)) return state
  // Allowed while the offer's pool is rebuilding: provisionDisk stays gated on rebuild (isProvisionDiskAvailable), so the queue just waits.
  // A standalone/manual arm, never replay-owned — see diskBuildQueuedByReplay's own comment in
  // createInitialGameState.
  return { ...state, intro: { ...state.intro, diskBuildQueued: true, diskBuildQueuedByReplay: false } }
}

export const clearDiskBuildQueue = state => {
  if (!(state.intro?.diskBuildQueued ?? false)) return state
  return { ...state, intro: { ...state.intro, diskBuildQueued: false, diskBuildQueuedByReplay: false } }
}

// Advances an armed Provision Disk build. It is BUFFER-FUNDED at a FIXED speed: each tick it draws up to
// elapsed × the pool's BASE Bandwidth × its tap bonus (getStoragePoolBandwidth × getPoolTapMultiplier — re-read
// every tick, so a mid-build Speed/Capacity upgrade raises the pace immediately; never the fill multiplier) out of the pool buffer (minus the read cache's
// own claim, getPoolCacheReservationBits) and banks those bits as fractional passes in diskProvisionPasses[size].
// The buffer itself still refills at the fill-multiplier pace, so an empty buffer stalls the build (nothing is
// lost — progress is stored in bits) while a full one never makes it faster than the fixed speed. It only runs on
// Provision Disk's turn (isProvisionDiskTurnAvailable; Disk Fill outranks it and merely pauses it). Completes one
// disk per call (disksBuiltTotal[size] +1, passes cleared, queue disarmed — the next disk needs a fresh click).
// A replay-owned arm (diskBuildQueuedByReplay, set by tickFoundryResetConvenience) is capped at what the
// foundryResetCaps replay is entitled to (getDiskReplayPassAllowance) and disarms there. Same-reference no-op
// when nothing changed.
export const tickQueuedDiskBuild = (elapsedSeconds = 0) => state => {
  if (!(state.intro?.diskBuildQueued ?? false)) return state
  if (!isProvisionDiskTurnAvailable(state)) return state
  const size = getDiskSize(state)
  const poolIndex = getPoolIndexForDiskSize(size)
  const collected = getDiskProvisionPassesCollected(state, size)
  const required = getDiskProvisionPassesRequired(state, size)
  const replayOwned = Boolean(state.intro?.diskBuildQueuedByReplay)
  const allowance = replayOwned ? getDiskReplayPassAllowance(state, size) : Infinity
  if (allowance <= 0) return { ...state, intro: { ...state.intro, diskBuildQueued: false, diskBuildQueuedByReplay: false } }
  const stale = collected >= required
  const bufferBits = getPoolBufferBits(state, poolIndex)
  const spendable = Math.max(0, bufferBits - getPoolCacheReservationBits(state, poolIndex))
  const bandwidth = getStoragePoolBandwidth(state, poolIndex) * getPoolTapMultiplier(state, poolIndex)
  const headroomPasses = Math.max(0, Math.min(required - collected, allowance))
  const drawBits = stale ? 0 : Math.min(Math.max(0, elapsedSeconds) * bandwidth, spendable, headroomPasses * size)
  if (!stale && !(drawBits > 0)) return state
  const next = collected + drawBits / size
  const poolBuffers = { ...state.intro.poolBuffers, [poolIndex]: bufferBits - drawBits }
  if (stale || next >= required - TICK_ACCUMULATION_EPSILON) {
    const { [size]: _cleared, ...diskProvisionPasses } = state.intro.diskProvisionPasses ?? {}
    return {
      ...state,
      intro: {
        ...state.intro,
        poolBuffers: stale ? state.intro.poolBuffers : poolBuffers,
        diskProvisionPasses,
        disksBuiltTotal: { ...state.intro.disksBuiltTotal, [size]: (state.intro.disksBuiltTotal?.[size] ?? 0) + 1 },
        diskBuildQueued: false,
        diskBuildQueuedByReplay: false,
      },
    }
  }
  const hitReplayCap = replayOwned && Number.isFinite(allowance) && next - collected >= allowance - TICK_ACCUMULATION_EPSILON
  return {
    ...state,
    intro: {
      ...state.intro,
      poolBuffers,
      diskProvisionPasses: { ...state.intro.diskProvisionPasses, [size]: next },
      ...(hitReplayCap ? { diskBuildQueued: false, diskBuildQueuedByReplay: false } : null),
    },
  }
}

// Sizes below the newest unlocked one (rebuilt after a Foundry reset) provision themselves automatically,
// one disk at a time, smallest size first. "Free" means no provisioning cost: each disk costs exactly ONE
// fill — `size` bits drawn from its pool's buffer (minus the read cache's claim, getPoolCacheReservationBits)
// at the pool's BASE Bandwidth × its tap bonus (getStoragePoolBandwidth × getPoolTapMultiplier, never the
// fill multiplier) — and lands full. An empty buffer stalls it (progress is kept). getLowerRebuildSummary's
// time ignores buffer stalls. Progress lives in intro.lowerRebuild ({ size, progress 0..1 }); a drained
// built disk is refilled before a new one is built.
// A size counts as done once DISK_ARRAY_LADDER_CAP disks are built (getDiskSize advances). `elapsedSeconds`
// may span many disks (offline gaps). Same-reference no-op when nothing changed.
const LOWER_REBUILD_MAX_STEPS = 200
export const getLowerRebuildDiskSeconds = (state, size) => {
  const poolIndex = getPoolIndexForDiskSize(size)
  return size / Math.max(getStoragePoolBandwidth(state, poolIndex) * getPoolTapMultiplier(state, poolIndex), Number.MIN_VALUE)
}
const getLowerRebuildProjectedDiskSeconds = (state, size) => {
  const poolIndex = getPoolIndexForDiskSize(size)
  return size / Math.max(getProjectedPoolBandwidth(state, poolIndex) * getPoolTapMultiplier(state, poolIndex), Number.MIN_VALUE)
}

export const tickAutoProvisionLowerDiskSizes = (elapsedSeconds = 0) => state => {
  if (!state.intro?.byteCreated) return state
  if (!isLowerDiskSizePending(state)) {
    return state.intro.lowerRebuild ? { ...state, intro: { ...state.intro, lowerRebuild: null } } : state
  }
  let intro = state.intro
  let left = Math.max(0, elapsedSeconds)
  let changed = false
  for (let step = 0; step < LOWER_REBUILD_MAX_STEPS; step += 1) {
    const current = { ...state, intro }
    if (!isLowerDiskSizePending(current)) break
    const size = getDiskSize(current)
    const poolIndex = getPoolIndexForDiskSize(size)
    if (isStoragePoolRebuilding(current, poolIndex) || isLaterPoolProvisioningLocked(current, poolIndex)) break
    // A rebuild waits until its own pool's Capacity can hold one disk of this size (same gate as Provision Disk).
    if (getPoolBufferCapacity(current, poolIndex) < size) break
    if (intro.diskBuild) break
    const built = intro.disksBuiltTotal?.[size] ?? 0
    const full = intro.disks?.[size] ?? 0
    if (built >= DISK_ARRAY_LADDER_CAP && full >= built) break
    const rate = getStoragePoolBandwidth(current, poolIndex) * getPoolTapMultiplier(current, poolIndex)
    if (!(rate > 0) || !Number.isFinite(rate)) break
    const progress = intro.lowerRebuild?.size === size ? intro.lowerRebuild.progress : 0
    const buffer = intro.poolBuffers?.[poolIndex] ?? 0
    const spendable = Math.max(0, buffer - getPoolCacheReservationBits(current, poolIndex))
    const drawBits = Math.min(left * rate, spendable, Math.max(0, 1 - progress) * size)
    if (!(drawBits > 0)) break
    const nextProgress = progress + drawBits / size
    const poolBuffers = { ...intro.poolBuffers, [poolIndex]: buffer - drawBits }
    left = Math.max(0, left - drawBits / rate)
    if (nextProgress < 1 - TICK_ACCUMULATION_EPSILON) {
      intro = { ...intro, poolBuffers, lowerRebuild: { size, progress: nextProgress } }
      changed = true
      break
    }
    intro = {
      ...intro,
      poolBuffers,
      disks: { ...intro.disks, [size]: full + 1 },
      disksBuiltTotal: { ...intro.disksBuiltTotal, [size]: Math.max(built, full + 1) },
      lowerRebuild: null,
    }
    changed = true
  }
  return changed ? { ...state, intro } : state
}

// Time and progress of the whole post-Foundry-reset rebuild: every size below the presented one still short
// of a full array, each remaining disk at size / (its pool's base Bandwidth × tap bonus), assuming the
// buffer keeps up (the in-flight disk's progress
// already deducted). For a pool not live yet the Bandwidth is projected (getProjectedPoolBandwidth), so `seconds` is only Infinity if the Data Stream Speed is 0. `disksDone`/`disksTotal` count disks
// (the in-flight one fractionally); `projected` is true when any remaining size's pool is not live yet (its part of `seconds` is an estimate). Zeros when nothing is pending.
export const getLowerRebuildSummary = state => {
  const summary = { seconds: 0, disksDone: 0, disksTotal: 0, projected: false }
  if (!isLowerDiskSizePending(state)) return summary
  const unlocked = getUnlockedDiskSteps(state.intro)
  for (let step = 1; step < unlocked; step += 1) {
    const size = getDiskLadderSizeBits(step)
    const built = state.intro.disksBuiltTotal?.[size] ?? 0
    const full = Math.min(DISK_ARRAY_LADDER_CAP, state.intro.disks?.[size] ?? 0)
    summary.disksTotal += DISK_ARRAY_LADDER_CAP
    if (built >= DISK_ARRAY_LADDER_CAP) {
      summary.disksDone += DISK_ARRAY_LADDER_CAP
      continue
    }
    const partial = state.intro.lowerRebuild?.size === size ? state.intro.lowerRebuild.progress : 0
    summary.disksDone += full + partial
    if (getStoragePoolBandwidth(state, getPoolIndexForDiskSize(size)) <= 0) summary.projected = true
    const diskSeconds = getLowerRebuildProjectedDiskSeconds(state, size)
    summary.seconds += (DISK_ARRAY_LADDER_CAP - full - partial) * diskSeconds
  }
  return summary
}

// Counts down intro.diskBuild's remainingSeconds every tick — a no-op when no build is in
// progress, which is always the case for a disk provisionDisk itself started (it never creates a
// diskBuild any more — see there): this only ever has real work to do for a countdown a save from
// before that change is still carrying. Once the countdown reaches (or crosses) zero, the array's
// rebuild is complete: disksBuiltTotal[size] increments (the container itself now exists, empty,
// ready for read-cache / write-cache fill) and diskBuild clears, re-enabling every IO operation
// against that size's array.
export const tickProvisionDisk = elapsedSeconds => state => {
  const build = state.intro.diskBuild
  if (!build) return state

  const remainingSeconds = build.remainingSeconds - elapsedSeconds
  if (remainingSeconds > TICK_ACCUMULATION_EPSILON) {
    return { ...state, intro: { ...state.intro, diskBuild: { ...build, remainingSeconds } } }
  }

  return {
    ...state,
    intro: {
      ...state.intro,
      diskBuild: null,
      disksBuiltTotal: {
        ...state.intro.disksBuiltTotal,
        [build.size]: (state.intro.disksBuiltTotal?.[build.size] ?? 0) + 1,
      },
    },
  }
}

// Resolved through the ladder step rather than multiplying, so the result is the canonical
// getDiskLadderSizeBits value: past step 22 the two expressions disagree in the last IEEE-754 bit
// (8e25 vs 7.999999999999999e25), which would key disksBuiltTotal / diskWriteCache off a size the
// rest of the ladder never produces.
export const getNextDiskLadderSize = sourceSize => {
  const step = getDiskLadderStep(sourceSize)
  if (!step) return sourceSize * DISK_LADDER_SIZE_MULTIPLIER
  return getDiskLadderSizeBits(step + 1)
}

// Whether `size` has a next size up in its OWN pool to feed via the write cache — false for each
// pool's largest size (pool isolation: merges never cross a pool boundary).
export const canDiskSizeFeedWriteCache = size => {
  const poolIndex = getPoolIndexForDiskSize(size)
  return Boolean(poolIndex) && getPoolIndexForDiskSize(getNextDiskLadderSize(size)) === poolIndex
}

export const getDiskWriteCacheMerge = (state, targetSize) =>
  state.intro?.diskWriteCache?.[targetSize] ?? null

// Bits a merge has banked toward its target (pool-buffer draws plus smaller disks it consumed). A
// legacy save's merge only carries `segmentsCollected` (whole source disks), so that converts 1:1.
export const getDiskWriteCacheCollectedBits = merge => {
  if (!merge) return 0
  if (Number.isFinite(merge.collectedBits)) return Math.max(0, merge.collectedBits)
  return Math.max(0, merge.segmentsCollected ?? 0) * (merge.sourceSize ?? 0)
}

// An expedited merge's in-flight smaller-disk transfers ([{ size, remainingSeconds, totalSeconds }]),
// all running in parallel. A save from before parallel transfers carries one `transferSize` instead.
export const getDiskWriteCacheTransfers = merge => {
  if (!merge) return []
  if (Array.isArray(merge.transfers)) return merge.transfers
  return merge.transferSize
    ? [{ size: merge.transferSize, remainingSeconds: merge.segmentRemainingSeconds ?? 0, totalSeconds: merge.segmentTotalSeconds ?? 0 }]
    : []
}

const getTransferProgressBits = transfer =>
  transfer.totalSeconds > 0 ? transfer.size * (1 - transfer.remainingSeconds / transfer.totalSeconds) : 0

// Progress (0..1) toward the NEXT segment: the partial bits past the last whole segment plus the
// in-flight smaller-disk transfers' progress (expedited merges only) — 0 once collection is done.
export const getDiskWriteCacheSegmentFill = merge => {
  if (!merge || merge.segmentsCollected >= DISK_LADDER_SIZE_MULTIPLIER) return 0
  const sourceSize = merge.sourceSize ?? 0
  if (!(sourceSize > 0)) return 0
  const partialBits = Math.max(0, getDiskWriteCacheCollectedBits(merge) - (merge.segmentsCollected ?? 0) * sourceSize)
  const transferBits = getDiskWriteCacheTransfers(merge).reduce((sum, transfer) => sum + getTransferProgressBits(transfer), 0)
  return Math.min(1, Math.max(0, (partialBits + transferBits) / sourceSize))
}

export const getDiskWriteCacheFlushFill = merge => {
  if (!merge || merge.segmentsCollected < DISK_LADDER_SIZE_MULTIPLIER) return 0
  if (merge.flushTotalSeconds <= 0) return 0
  return 1 - merge.flushRemainingSeconds / merge.flushTotalSeconds
}

// The only pause: an EXPEDITED merge whose every in-flight smaller-disk transfer waits on an active tier
// claim of that disk's size (isDiskRedeemable — the Factory gets first crack at a disk it could pull this
// tick). Stranded status never pauses anything (see docs/DESIGN_HISTORY.md). A merge filling from the
// pool buffer is never "paused" — an empty buffer simply means it waits for bits.
export const isDiskWriteCacheCollectPaused = (state, targetSize) => {
  const merge = getDiskWriteCacheMerge(state, targetSize)
  if (!merge || merge.segmentsCollected >= DISK_LADDER_SIZE_MULTIPLIER) return false
  const transfers = getDiskWriteCacheTransfers(merge)
  return transfers.length > 0 && transfers.every(transfer => isDiskRedeemable(state, transfer.size))
}

// The size one ladder step below `size` when it is in the SAME pool (the write cache's segment unit),
// else null — each pool's smallest size has no write cache and fills via its own read cache.
const getDiskWriteCacheSourceSize = size => {
  const step = getDiskLadderStep(size)
  if (!step || step <= 1) return null
  const sourceSize = getDiskLadderSizeBits(step - 1)
  const poolIndex = getPoolIndexForDiskSize(size)
  return poolIndex && getPoolIndexForDiskSize(sourceSize) === poolIndex ? sourceSize : null
}

// Every size above its pool's smallest fills through its own write cache, FROM THE POOL BUFFER by
// default: a merge starts whenever the array has a built-but-empty disk (no source-array condition).
// Lower disks are only consumed when the player expedites a disk (expediteDiskFill). Pool isolation
// holds by construction — a pool's smallest size has no write cache, so no merge ever crosses a pool.
const canStartDiskWriteCacheMerge = (state, targetSize) => {
  if (!getDiskWriteCacheSourceSize(targetSize)) return false
  if (state.intro.diskBuild?.size === targetSize) return false
  if (state.intro.diskWriteCache?.[targetSize]) return false
  return (state.intro.disksBuiltTotal?.[targetSize] ?? 0) > (state.intro.disks?.[targetSize] ?? 0)
}

const createDiskWriteCacheMerge = (state, targetSize, expedite = false) => {
  // New fills have no flush stage: the disk lands directly when funded (see tickDiskWriteCache).
  const flushTotalSeconds = 0
  return {
    sourceSize: getDiskWriteCacheSourceSize(targetSize),
    segmentsCollected: 0,
    collectedBits: 0,
    transfers: [],
    flushRemainingSeconds: flushTotalSeconds,
    flushTotalSeconds,
    expedite,
  }
}

// Clicking an EMPTY disk of a write-cache size expedites it, three ways at once:
//   1. it takes every full smaller disk of the same pool it still needs IN PARALLEL (largest first,
//      each a timed transfer at CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER), alongside the pool buffer;
//   2. it draws the pool buffer AHEAD of every non-expedited write cache (the read cache keeps first claim);
//   3. (no flush stage exists any more: every fill lands the instant it is funded, #1087).
// Outside the forced priority order (it is a preference flag, not a spend).
export const isDiskFillExpediteAvailable = (state, size) => {
  if (!getDiskWriteCacheSourceSize(size)) return false
  if (state.intro?.diskBuild?.size === size) return false
  if ((state.intro?.disksBuiltTotal?.[size] ?? 0) <= (state.intro?.disks?.[size] ?? 0)) return false
  const merge = getDiskWriteCacheMerge(state, size)
  return !merge || (!merge.expedite && merge.segmentsCollected < DISK_LADDER_SIZE_MULTIPLIER)
}

export const isDiskFillExpedited = (state, size) => Boolean(getDiskWriteCacheMerge(state, size)?.expedite)

export const expediteDiskFill = size => state => {
  if (!isDiskFillExpediteAvailable(state, size)) return state
  const merge = getDiskWriteCacheMerge(state, size)
  return {
    ...state,
    intro: {
      ...state.intro,
      diskWriteCache: {
        ...(state.intro.diskWriteCache ?? {}),
        [size]: merge
          ? { ...merge, expedite: true }
          : createDiskWriteCacheMerge(state, size, true),
      },
    },
  }
}

const decrementFullDiskCount = (disks, size) => {
  const full = disks[size] ?? 0
  if (full <= 1) {
    const { [size]: _removed, ...rest } = disks
    return rest
  }
  return { ...disks, [size]: full - 1 }
}

// An expedited merge's transfer of one smaller full disk into the write cache — a CACHE filling FROM
// Disks, at CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER (5) times the pool's Bandwidth.
const getDiskWriteCacheSegmentSeconds = (state, sourceSize) => {
  const poolIndex = getPoolIndexForDiskSize(sourceSize)
  const rate = getStoragePoolBandwidth(state, poolIndex)
    * CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER
  return sourceSize / Math.max(rate, Number.MIN_VALUE)
}

// Every full smaller disk (same pool) an expedited merge should start transferring now, largest first,
// until the transfers cover `needBits`: skips disks claimed by their tier this tick, a legacy mid-build
// size, and disks already being transferred by ANY merge (including this merge's own running transfers).
const pickDiskWriteCacheTransferSizes = (state, targetSize, needBits, ownTransfers) => {
  const poolIndex = getPoolIndexForDiskSize(targetSize)
  const claimed = {}
  for (const [key, merge] of Object.entries(state.intro.diskWriteCache ?? {})) {
    if (Number(key) === targetSize) continue
    for (const transfer of getDiskWriteCacheTransfers(merge)) claimed[transfer.size] = (claimed[transfer.size] ?? 0) + 1
  }
  for (const transfer of ownTransfers) claimed[transfer.size] = (claimed[transfer.size] ?? 0) + 1
  const picked = []
  let remaining = needBits
  const candidates = getStoragePoolSizes(poolIndex).filter(size => size < targetSize).sort((a, b) => b - a)
  for (const size of candidates) {
    if (state.intro.diskBuild?.size === size || isDiskRedeemable(state, size)) continue
    let available = (state.intro.disks?.[size] ?? 0) - (claimed[size] ?? 0)
    while (available > 0 && size <= remaining * (1 + TICK_ACCUMULATION_EPSILON)) {
      picked.push(size)
      remaining -= size
      available -= 1
    }
  }
  return picked
}

const WRITE_CACHE_COMPLETE_RATIO = 1 - 1e-9

const sameTransfers = (a, b) =>
  a.length === b.length && a.every((transfer, index) =>
    transfer.size === b[index].size && transfer.remainingSeconds === b[index].remainingSeconds)

// Write caches for every size above its pool's smallest. Collect: draw from the pool buffer after the read
// cache's reservation — expedited targets first, then the rest, each group smallest size first; an
// EXPEDITED merge additionally consumes smaller full disks of the same pool, all needed transfers in
// parallel. Collect and flush only advance while the target array has a built-but-empty disk, so nothing
// banked is ever lost; only a legacy merge already flushing still runs its timed flush.
export const tickDiskWriteCache = elapsedSeconds => state => {
  let intro = state.intro
  let disks = intro.disks ?? {}
  let poolFlushRecovery = intro.poolFlushRecovery
  let diskWriteCache = { ...(intro.diskWriteCache ?? {}) }
  let changed = false
  let poolBuffers = null

  // A cross-pool merge can only come from a save predating pool isolation. One already in its flush
  // phase has finished taking from the lower pool, so it simply completes (nothing more is consumed
  // and nothing is lost). One still collecting is cancelled BEFORE any new merge starts: its collected
  // disks return to the source array up to what was ever built there; any excess becomes bits in that
  // pool's own buffer, clamped to its ceiling like every other buffer value.
  for (const targetSize of Object.keys(diskWriteCache).map(Number)) {
    const merge = diskWriteCache[targetSize]
    if (!merge) continue
    const sourcePool = getPoolIndexForDiskSize(merge.sourceSize)
    if (sourcePool === getPoolIndexForDiskSize(targetSize)) continue
    if ((merge.segmentsCollected ?? 0) >= DISK_LADDER_SIZE_MULTIPLIER) continue
    const collected = Math.max(0, merge.segmentsCollected ?? 0)
    const full = disks[merge.sourceSize] ?? 0
    const room = Math.max(0, (intro.disksBuiltTotal?.[merge.sourceSize] ?? 0) - full)
    const restoredDisks = Math.min(room, collected)
    if (restoredDisks > 0) disks = { ...disks, [merge.sourceSize]: full + restoredDisks }
    const excessBits = (collected - restoredDisks) * merge.sourceSize
    if (excessBits > 0 && sourcePool) {
      poolBuffers = poolBuffers ?? { ...(intro.poolBuffers ?? {}) }
      poolBuffers[sourcePool] = Math.min(
        (poolBuffers[sourcePool] ?? 0) + excessBits,
        getPoolBufferClampCeilingBits(state, sourcePool),
      )
    }
    const { [targetSize]: _cancelled, ...rest } = diskWriteCache
    diskWriteCache = rest
    changed = true
  }

  // ⚡ Bolt Optimization: Define state snapshot OUTSIDE the hot loop using getters to avoid O(N) allocations.
  // The local maps (poolBuffers, disks, diskWriteCache) are modified by reference
  // so snapshot automatically reflects changes within this loop as it iterates.
  const snapshot = { ...state, intro: { ...intro } }
  Object.defineProperties(snapshot.intro, {
    disks: { get: () => disks, enumerable: true },
    diskWriteCache: { get: () => diskWriteCache, enumerable: true },
    poolBuffers: { get: () => poolBuffers ?? intro.poolBuffers, enumerable: true },
  })

  const builtSizes = Object.keys(intro.disksBuiltTotal ?? {}).map(Number).sort((a, b) => a - b)
  for (const targetSize of builtSizes) {
    const current = snapshot
    if (!canStartDiskWriteCacheMerge(current, targetSize)) continue
    diskWriteCache[targetSize] = createDiskWriteCacheMerge(current, targetSize)
    changed = true
  }

  // Expedited targets jump the pool queue (after the read cache, which already claimed its share).
  const order = Object.keys(diskWriteCache).map(Number).sort((a, b) =>
    (diskWriteCache[b]?.expedite ? 1 : 0) - (diskWriteCache[a]?.expedite ? 1 : 0) || a - b)

  for (const targetSize of order) {
    const merge = diskWriteCache[targetSize]
    if (!merge) continue
    const poolIndex = getPoolIndexForDiskSize(targetSize)
    const tap = getPoolTapMultiplier(state, poolIndex)
    const hasEmptyContainer = (intro.disksBuiltTotal?.[targetSize] ?? 0) > (disks[targetSize] ?? 0)

    if ((merge.segmentsCollected ?? 0) >= DISK_LADDER_SIZE_MULTIPLIER) {
      if (!hasEmptyContainer) continue // holds its full contents until a disk empties — nothing lost
      const flushRemainingSeconds = merge.flushRemainingSeconds - elapsedSeconds * tap
      if (flushRemainingSeconds > TICK_ACCUMULATION_EPSILON) {
        if (flushRemainingSeconds !== merge.flushRemainingSeconds) {
          diskWriteCache[targetSize] = { ...merge, flushRemainingSeconds }
          changed = true
        }
        continue
      }
      disks = { ...disks, [targetSize]: (disks[targetSize] ?? 0) + 1 }
      poolFlushRecovery = recordPoolFlushFill(poolFlushRecovery, targetSize, disks[targetSize])
      const { [targetSize]: _removed, ...remainingWriteCache } = diskWriteCache
      diskWriteCache = remainingWriteCache
      changed = true
      continue
    }

    if (!hasEmptyContainer) continue
    const sourceSize = merge.sourceSize ?? getDiskWriteCacheSourceSize(targetSize)
    if (!(sourceSize > 0)) continue
    const previousTransfers = getDiskWriteCacheTransfers(merge)
    let collected = getDiskWriteCacheCollectedBits(merge)
    let transfers = []

    // 1. Advance every in-flight smaller-disk transfer (each pauses only on its own size's tier claim).
    for (const transfer of previousTransfers) {
      if (isDiskRedeemable(snapshot, transfer.size)) {
        transfers.push(transfer)
        continue
      }
      const remainingSeconds = transfer.remainingSeconds - elapsedSeconds * tap
      if (remainingSeconds > TICK_ACCUMULATION_EPSILON) {
        transfers.push({ ...transfer, remainingSeconds })
      } else if ((disks[transfer.size] ?? 0) > 0) {
        disks = decrementFullDiskCount(disks, transfer.size)
        collected += transfer.size
      }
    }

    // 2. The pool buffer funds the cache (after the read cache's own claim). In-flight transfers keep
    // their sizes reserved so the sources together never overshoot — unless the buffer can now cover the
    // whole remaining need, in which case they are dropped (their disks were never taken), so expediting
    // is never slower than the default fill.
    if (poolIndex) {
      const buffer = (poolBuffers ?? intro.poolBuffers ?? {})[poolIndex] ?? 0
      const spendable = Math.max(0, buffer - getPoolCacheReservationBits(snapshot, poolIndex))
      const need = Math.max(0, targetSize - collected)
      if (transfers.length > 0 && spendable >= need) transfers = []
      const reserved = transfers.reduce((sum, transfer) => sum + transfer.size, 0)
      const drawBits = Math.min(spendable, Math.max(0, need - reserved))
      if (drawBits > 0) {
        poolBuffers = poolBuffers ?? { ...(intro.poolBuffers ?? {}) }
        poolBuffers[poolIndex] = buffer - drawBits
        collected += drawBits
      }
    }

    // 3. An expedited merge covers whatever the buffer could not, simultaneously, with every smaller full
    // disk that still fits — all transferring in parallel — so only as many as needed are consumed.
    if (merge.expedite && collected < targetSize * WRITE_CACHE_COMPLETE_RATIO) {
      const reserved = transfers.reduce((sum, transfer) => sum + transfer.size, 0)
      for (const size of pickDiskWriteCacheTransferSizes(snapshot, targetSize, targetSize - collected - reserved, transfers)) {
        const totalSeconds = getDiskWriteCacheSegmentSeconds(state, size)
        transfers.push({ size, remainingSeconds: totalSeconds, totalSeconds })
      }
    }

    const { transferSize: _legacyTransfer, segmentRemainingSeconds: _legacyRemaining, segmentTotalSeconds: _legacyTotal, ...rest } = merge
    let next = { ...rest, sourceSize, transfers }
    if (collected >= targetSize * WRITE_CACHE_COMPLETE_RATIO) {
      // Every fill draws straight from the pool buffer (and, expedited, smaller disks) into the disk
      // (#1087): the disk lands the instant its last bit arrives — no write-cache flush stage, so
      // expediting is never slower than the default fill. Only a LEGACY merge already flushing (above)
      // finishes its timed flush.
      disks = { ...disks, [targetSize]: (disks[targetSize] ?? 0) + 1 }
      poolFlushRecovery = recordPoolFlushFill(poolFlushRecovery, targetSize, disks[targetSize])
      const { [targetSize]: _landed, ...remainingFills } = diskWriteCache
      diskWriteCache = remainingFills
      changed = true
      continue
    }
    next.collectedBits = collected
    next.segmentsCollected = Math.min(DISK_LADDER_SIZE_MULTIPLIER - 1, Math.floor(collected / sourceSize + 1e-9))
    if (
      next.collectedBits !== merge.collectedBits ||
      next.segmentsCollected !== merge.segmentsCollected ||
      !Array.isArray(merge.transfers) ||
      !sameTransfers(next.transfers, merge.transfers) ||
      next.flushRemainingSeconds !== merge.flushRemainingSeconds ||
      next.sourceSize !== merge.sourceSize
    ) {
      diskWriteCache[targetSize] = next
      changed = true
    }
  }

  if (!changed) return state
  return { ...state, intro: { ...intro, disks, diskWriteCache, poolFlushRecovery, ...(poolBuffers ? { poolBuffers } : null) } }
}

// Memory claim for read caches, then timed read-cache → disk flush when no tier claim blocks
// ladder use (tier match keeps first claim on disks/cache for Factory funding). Flush duration is
// the time to fill one read-cache block — a DISK filling FROM a cache — at
// DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER times the current Byte Foundry production rate (see
// getDiskReadCacheFlushSeconds). Disks above the smallest ladder size fill via their own write
// cache (pool buffer) — see tickDiskWriteCache. Unconditional, bypasses isProductionFrozen.
// Same-reference no-op when nothing changed. `elapsedSeconds` advances in-flight flushes (0 is
// valid — start newly eligible flushes without counting time down).
export const getDiskReadCacheFlush = (state, size) =>
  state.intro?.diskReadCacheFlush?.[size] ?? null

export const getDiskReadCacheFlushSeconds = (state, size) => {
  const blockBits = size / DISK_CACHE_BLOCK_COUNT
  const poolIndex = getPoolIndexForDiskSize(size)
  const rate = getStoragePoolBandwidth(state, poolIndex)
    * DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER
  // Rate is >= 1 by construction once intro fields are valid; guard corrupted/partial saves.
  return blockBits / Math.max(rate, Number.MIN_VALUE)
}

export const getDiskReadCacheFlushFill = flush => {
  if (!flush || flush.totalSeconds <= 0) return 0
  return 1 - flush.remainingSeconds / flush.totalSeconds
}

export const isDiskReadCacheFlushPaused = (state, size) => {
  const flush = getDiskReadCacheFlush(state, size)
  if (!flush) return false
  return isDiskRedeemable(state, size)
}

// Only the pool's own smallest disk size — the one whose sub-slot is DATA_LAKE_SUB_SIZES[0] — ever
// keeps a read cache drawing straight from Memory; every larger size in the same pool fills
// via its own write cache (see tickDiskWriteCache, which never
// touches diskCache/diskReadCacheFlush at all). Running both fill paths on every size was pure
// redundancy — two mechanisms pouring into the same container. A size with no Data Lake tier
// mapping at all (getDataLakeSubSize returns null — no pool exists yet past DATA_LAKE_MAX_DISK_LADDER_STEP)
// is excluded by construction, same as everything else keyed off that helper.
export const isDiskReadCacheEligible = size => getDataLakeSubSize(size) === DATA_LAKE_SUB_SIZES[0]

export const tickDiskAutoFill = (elapsedSeconds = 0) => state => {
  const builtTotal = state.intro?.disksBuiltTotal ?? {}
  const buildingSize = state.intro.diskBuild?.size
  const poolBuffers = { ...(state.intro.poolBuffers ?? {}) }
  const getPoolBufferBitsLocal = poolIndex => poolBuffers[poolIndex] ?? 0
  const disks = { ...(state.intro.disks ?? {}) }
  // ⚡ Bolt Optimization: Replace O(N) object spreading with local mutations to avoid garbage collection overhead in hot loop
  const diskCache = { ...(state.intro.diskCache ?? {}) }
  const diskReadCacheFlush = { ...(state.intro.diskReadCacheFlush ?? {}) }
  let poolFlushRecovery = state.intro.poolFlushRecovery
  let changed = false

  // Computed up front so the self-heal pass below can use the SAME "currently unlocked" test the
  // active readCacheEligibleSizes list further down is scoped to — a size can be structurally
  // read-cache-eligible (isDiskReadCacheEligible, the pool's own smallest denomination) while its
  // pool ISN'T currently unlocked, and such an entry must still be refunded, not treated as live,
  // or it would sit excluded from every fill/flush pass yet never self-heal either — permanently
  // stranded. Not reachable via ordinary play today (pool-unlock count never decreases without
  // buildEraIntroReset also wiping diskCache to `{}` outright), but cheap to close outright rather
  // than leave as a latent trap for a future change to either invariant. Keyed on
  // getVisibleStoragePoolCount (Capacity-only pool liveness), NOT the disk-build-only
  // getUnlockedStoragePoolCount — the read cache is unlocked and usable the instant its pool's own
  // Capacity threshold is reached, independent of disk-build progress (see
  // getVisibleStoragePoolCount's own doc comment).
  const capacityUnlockedPoolCount = getVisibleStoragePoolCount(state)
  const isCacheStillEligible = size => {
    if (!isDiskReadCacheEligible(size)) return false
    const poolIndex = getPoolIndexForDiskSize(size)
    return Boolean(poolIndex) && poolIndex <= capacityUnlockedPoolCount
  }

  // Self-heal a save carrying leftover diskCache/diskReadCacheFlush for a size that's no longer
  // cache-eligible (never was the pool's own smallest denomination, or that pool isn't currently
  // unlocked — see isCacheStillEligible above), refunding whatever's cached back into ITS OWN
  // pool's buffer (that's what funded it — see Pass 1 below) rather than stranding it where
  // nothing will ever fill or flush it again. A same-reference no-op (aside from the loop itself)
  // once nothing is stranded.
  for (const sizeStr in diskCache) {
    const size = Number(sizeStr)
    if (isCacheStillEligible(size)) continue
    const poolIndex = getPoolIndexForDiskSize(size)
    // Clamped against the pool's own ceiling (getPoolBufferClampCeilingBits, visibility-aware) so
    // this refund can never push a buffer past what it could ever validly hold — see
    // docs/DESIGN_HISTORY.md for the over-cap migration bug this guards against.
    if (poolIndex) {
      poolBuffers[poolIndex] = Math.min(
        getPoolBufferBitsLocal(poolIndex) + diskCache[size],
        getPoolBufferClampCeilingBits(state, poolIndex),
      )
    }
    delete diskCache[size]
    changed = true
  }
  for (const sizeStr in diskReadCacheFlush) {
    const size = Number(sizeStr)
    if (isCacheStillEligible(size)) continue
    delete diskReadCacheFlush[size]
    changed = true
  }

  // Read cache eligibility keys off pool unlock alone — every currently unlocked pool's own
  // smallest (read-cache-eligible) size — NOT whether a disk of that size has ever been built.
  // Cache pre-fills the instant its pool unlocks, ready to flush the moment the player's first
  // disk of that size exists, rather than sitting empty until then. An earlier version required
  // `disksBuiltTotal[unitBits] > 0` first, specifically to avoid this eager pre-fill competing
  // with Provision Disk for the same pool buffer — reverted per explicit request; see
  // `docs/DESIGN_HISTORY.md`'s "Read cache pre-fills on pool unlock, reinstated" entry for why this
  // is safe under the current installment-funded Provision Disk (unlike the flat lump-sum cost
  // model the original stall was diagnosed against). Passes 2/3 below already guard on
  // `hasEmptyContainer = builtTotal[size] > disks[size]` before flushing into an actual disk, so a
  // size with zero disks built simply accumulates cache and waits — no double-spend risk.
  // (capacityUnlockedPoolCount itself is computed above, alongside the self-heal pass it's shared with.)
  const readCacheEligibleSizes = []
  for (let poolIndex = 1; poolIndex <= capacityUnlockedPoolCount; poolIndex += 1) {
    readCacheEligibleSizes.push(getDataLakeUnitBits(poolIndex))
  }
  const sizes = readCacheEligibleSizes
    .filter(size => size !== buildingSize) // that array's IO is disallowed while it rebuilds
    .sort((a, b) => a - b)

  // Drop flushes for sizes that can no longer complete (mid-build, or no empty container left).
  for (const sizeStr in diskReadCacheFlush) {
    const size = Number(sizeStr)
    if (size === buildingSize || (builtTotal[size] ?? 0) <= (disks[size] ?? 0)) {
      delete diskReadCacheFlush[size]
      changed = true
    }
  }

  // Pass 1 — refill caches toward full from their pool's buffer as a TIMED transfer: at most
  // elapsedSeconds × Bandwidth × CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER (5) × the pool tap bonus bits
  // per call (a 0-elapsed call refills nothing), limited by what the buffer holds. The cache fills
  // continuously (diskCache may hold a partial block); the pool buffer's own fill is NOT throttled by it.
  // Skip sizes mid-flush: their cache is locked full until the pour completes or cancels.
  for (const size of sizes) {
    if (diskReadCacheFlush[size]) continue
    const poolIndex = getPoolIndexForDiskSize(size)
    const cached = diskCache[size] ?? 0
    const available = getPoolBufferBitsLocal(poolIndex)
    if (cached < size && available > 0 && elapsedSeconds > 0) {
      const budget = elapsedSeconds * getStoragePoolBandwidth(state, poolIndex)
        * CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER * getPoolTapMultiplier(state, poolIndex)
      const transferAmount = Math.min(size - cached, available, budget)
      if (transferAmount > 0) {
        poolBuffers[poolIndex] = available - transferAmount
        const next = cached + transferAmount
        diskCache[size] = size - next <= size * TICK_ACCUMULATION_EPSILON ? size : next
        changed = true
      }
    }
  }

  // Pass 2 — start timed read-cache → empty disk flushes when tier isn't reserving this size for
  // Factory funding. Skip sizes with an active write-cache merge so read-cache flush cannot race
  // write-cache flush. Duration = time to fill one read-cache block at current production rate.
  for (const size of sizes) {
    if (diskReadCacheFlush[size]) continue
    if (getDiskWriteCacheMerge(state, size)) continue
    const hasEmptyContainer = (builtTotal[size] ?? 0) > (disks[size] ?? 0)
    const cached = diskCache[size] ?? 0
    if (!hasEmptyContainer || cached < size) continue
    if (isDiskRedeemable(state, size)) continue
    const totalSeconds = getDiskReadCacheFlushSeconds(state, size)
    diskReadCacheFlush[size] = { remainingSeconds: totalSeconds, totalSeconds }
    changed = true
  }

  // Pass 3 — count down in-flight flushes; pause while tier match claims this size. Completing
  // empties the full read cache into one disk (same net effect as the former instant pour).
  const flushSizes = []
  for (const sizeStr in diskReadCacheFlush) {
    flushSizes.push(Number(sizeStr))
  }
  flushSizes.sort((a, b) => a - b)

  // ⚡ Bolt Optimization: Define state snapshot OUTSIDE the hot loop to avoid O(N) allocations.
  // The local maps (poolBuffers, disks, diskCache, diskReadCacheFlush) are modified by reference
  // so checkState automatically reflects changes within this loop as it iterates.
  const checkState = {
    ...state,
    intro: {
      ...state.intro,
    },
  }
  Object.defineProperties(checkState.intro, {
    poolBuffers: { get: () => poolBuffers, enumerable: true },
    disks: { get: () => disks, enumerable: true },
    diskCache: { get: () => diskCache, enumerable: true },
    diskReadCacheFlush: { get: () => diskReadCacheFlush, enumerable: true },
  })

  for (const size of flushSizes) {
    const flush = diskReadCacheFlush[size]
    if (!flush) continue
    if (isDiskRedeemable(checkState, size)) {
      continue
    }

    // The pool's tap bonus speeds this consumer: the countdown advances ×getPoolTapMultiplier.
    let remainingSeconds = flush.remainingSeconds - elapsedSeconds * getPoolTapMultiplier(state, getPoolIndexForDiskSize(size))
    if (remainingSeconds > TICK_ACCUMULATION_EPSILON) {
      if (remainingSeconds !== flush.remainingSeconds) {
        diskReadCacheFlush[size] = { ...flush, remainingSeconds }
        changed = true
      }
      continue
    }

    const hasEmptyContainer = (builtTotal[size] ?? 0) > (disks[size] ?? 0)
    const cached = diskCache[size] ?? 0
    if (hasEmptyContainer && cached >= size) {
      diskCache[size] = cached - size
      disks[size] = (disks[size] ?? 0) + 1
      poolFlushRecovery = recordPoolFlushFill(poolFlushRecovery, size, disks[size])
    }
    delete diskReadCacheFlush[size]
    changed = true
  }

  if (!changed) return state
  return { ...state, intro: { ...state.intro, poolBuffers, disks, diskCache, diskReadCacheFlush, poolFlushRecovery } }
}

// A Disk's size fixes, once and for all, exactly ONE (tier, level) pair it can ever redeem into —
// a permanent "nice one to one mapping" rather than a dynamic price coincidence. The tier is
// whichever main-game tier shares this size's Data Lake grouping (getDataLakeTierIndex — disk
// steps 1-3/1 KB-100 KB → tier01/Kilobytes, steps 4-6/1 MB-100 MB → tier02/Megabytes, and so on,
// the same KB/MB/GB/… naming both TIER_DEFINITIONS and DATA_LAKE_TIER_LABELS already share); the
// level is this size's own POSITION within that tier's 3-step group (getDataLakeSubSize's
// position — 1st/2nd/3rd, i.e. level 1/2/3) — so every tier's own first three levels each get
// exactly one corresponding disk size, permanently, regardless of how that tier's price ever
// moves. This replaced an earlier design where a disk redeemed into "whichever tier's CURRENT
// per-unit cost happens to exactly match its size right now" — a coincidence that could
// permanently strand a disk if a tier's autobuyer jumped its price straight past that exact value
// in one tick (a banked attempt budget catching up after a broke/paused stretch), needed a
// tie-break rule for when more than one tier's price coincided, and made "is this disk useful
// right now" unpredictable from the player's own perspective. See docs/DESIGN_HISTORY.md.
const getDiskRequiredTierLevel = capacityBits => {
  const subSize = getDataLakeSubSize(capacityBits)
  if (!subSize) return null
  return DATA_LAKE_SUB_SIZES.indexOf(subSize) + 1
}

// Which tier, if any, a Disk of `capacityBits` can redeem into RIGHT NOW — its one fixed
// corresponding tier (see getDiskRequiredTierLevel above), but only while that tier is CURRENTLY
// sitting at EXACTLY its required level (not yet there, or already past it, both mean this size is
// not redeemable this cycle — a disk whose tier has already moved past it just sits full and idle
// until the next real Prestige resets purchase levels and reopens the window; see
// docs/DESIGN_HISTORY.md). undefined when no corresponding tier exists (a size beyond
// DATA_LAKE_MAX_DISK_LADDER_STEP) or the current level doesn't match.
const getMatchingTierForDiskSize = (state, capacityBits) => {
  const tierIndex = getDataLakeTierIndex(capacityBits)
  const requiredLevel = getDiskRequiredTierLevel(capacityBits)
  if (!tierIndex || !requiredLevel) return undefined
  const tier = TIER_DEFINITIONS[tierIndex - 1]
  if (!tier) return undefined
  return (state.purchaseLevels?.[tier.id] ?? 1) === requiredLevel ? tier : undefined
}

export const isDiskRedeemable = (state, capacityBits) =>
  getMatchingTierForDiskSize(state, capacityBits) !== undefined

// True only for the "already past it" half of getMatchingTierForDiskSize's two non-redeemable
// cases — this size's own corresponding tier has moved on to a LATER level than this size
// requires, so a disk of this size can never be redeemed again this cycle. False both when the
// tier is exactly at the required level (isDiskRedeemable already covers that) and when the tier
// hasn't reached the required level YET ("too early" — a disk built ahead of the tier's own
// progress, which still has real future redemption use and must stay eligible for everything a
// normal disk is). NOT used by tickDiskWriteCache/canStartDiskWriteCacheMerge any more — neither a
// stranded source nor a stranded target blocks write-cache (see canStartDiskWriteCacheMerge's own
// doc comment for why two earlier attempts to gate on this got it wrong). Exported so the UI
// (`DiskArrayRow`) can render a size's disks as genuinely stranded rather than merely "too early" —
// its only remaining caller.
export const isDiskStrandedByAdvancedTier = (state, capacityBits) => {
  const tierIndex = getDataLakeTierIndex(capacityBits)
  const requiredLevel = getDiskRequiredTierLevel(capacityBits)
  if (!tierIndex || !requiredLevel) return false
  const tier = TIER_DEFINITIONS[tierIndex - 1]
  if (!tier) return false
  return (state.purchaseLevels?.[tier.id] ?? 1) > requiredLevel
}

// Byte Foundry pages call this directly (rather than getMatchingTierForDiskSize, kept internal) to
// name which tier a disk would actually redeem into right now, or null if none currently matches —
// e.g. "Redeems 1 10 KB disk for 1 free Megabyte."
export const getDiskRedeemTierName = (state, capacityBits) =>
  getMatchingTierForDiskSize(state, capacityBits)?.name ?? null

// Pulls one currently-FULL, clean-slate disk of `capacityBits` into its own matching tier's
// CURRENT level in one shot — grants exactly enough free units to finish out the level's own
// purchase block (getPurchaseBlockSize; always the FULL block, since isDiskPullEligible already
// requires zero progress), rolling that tier straight into its next level, via grantTierUnits —
// same "pays from a separate currency pool, bypasses isProductionFrozen/isTierUnlocked/cost
// entirely" rationale as convertIntroBitsToKilobytes — a disk's contents came from Memory via
// tickDiskAutoFill already, not from a further transfer. "Fills one level" is deliberately a full
// level-completion, not a single unit like a manual/autobuyer purchase — a disk's fixed
// one-to-one level correspondence (see getMatchingTierForDiskSize) would otherwise take many
// pulls of a size the ladder has already moved past to finish that one level. The disk itself is
// NOT lost — it becomes empty again (disksBuiltTotal is untouched), re-entering the fillable pool
// for tickDiskAutoFill to fill again later. Fully automatic — Storage never waits on a click; see
// isDiskPullEligible above for the complete eligibility rule (full, not mid-build, matching tier
// currently at exactly this size's required level, AND that level has zero progress already).
const pullDiskForCurrentLevel = capacityBits => state => {
  if (!isDiskPullEligible(state, capacityBits)) return state
  const tier = getMatchingTierForDiskSize(state, capacityBits)
  const full = state.intro.disks[capacityBits]
  const { [capacityBits]: _removed, ...remainingDisks } = state.intro.disks
  const nextDisks = full > 1 ? { ...state.intro.disks, [capacityBits]: full - 1 } : remainingDisks

  return grantTierUnits(tier.id, getPurchaseBlockSize(state))({
    ...state,
    intro: { ...state.intro, disks: nextDisks },
  })
}

// Every Disk size currently "relevant" for a matching-tier Foundry subset: any size from
// getDiskSizesToShow whose own fixed corresponding tier is currently at that size's required level
// right now (cache releasable / disk redeemable toward that tier), PLUS always the highest size in
// that list — even when it does not currently match (usually the ladder's current / incomplete
// array). Ascending. The live Foundry UI lists every getDiskSizesToShow size as continuous sections instead; this helper remains for
// the narrower matching subset (issue #389).
export const getRelevantDiskSizesForFoundry = state => {
  const shown = getDiskSizesToShow(state)
  if (shown.length === 0) return []
  const matching = shown.filter(size => getDiskRedeemTierName(state, size) !== null)
  const highest = shown[shown.length - 1]
  if (matching.includes(highest)) return matching
  return [...matching, highest]
}

// Pull convenience — "Byte Foundry does not know about Byte Factory at all; it simply supplies if
// asked" (see docs/DESIGN_HISTORY.md): fully automatic, unconditional on any autobuyer being
// unlocked, no per-cycle throttle. Pulls only the smallest eligible size per call — a pull can
// itself grant a whole level's worth of units and advance that tier's level (via grantTierUnits),
// which can in turn change whether OTHER sizes' own fixed tier is now sitting at ITS required
// level with zero progress, so pulling more than one size correctly needs everything recomputed in
// between; rather than looping that here, this piggybacks on tickGame's own ~10Hz cadence (see
// TICK_RATE_MS) to work through multiple eligible disks over the next several ticks —
// imperceptibly fast in practice. Called from every branch of tickGame, frozen or not (see there),
// so it always reacts to every tier's truly final level for the tick, not a stale mid-tick one.
// tickGame re-runs tickDiskAutoFill only when this actually changes state, so the emptied
// container's cache can top up ASAP the same tick when Memory allows — without a trailing fill on
// every no-op pass.
export const tickDiskPull = state => {
  const eligibleSize = Object.keys(state.intro.disks ?? {})
    .map(Number)
    .filter(size => isDiskPullEligible(state, size))
    .sort((a, b) => a - b)[0]
  if (eligibleSize === undefined) return state
  return pullDiskForCurrentLevel(eligibleSize)(state)
}

// The forward inverse of getDiskRequiredTierLevel/getDataLakeTierIndex above (size → tier+level):
// given a main-game tier's own 1-based Data Lake tierIndex and one of its three levels (1/2/3),
// the disk-ladder size that tier+level pair fixes to, or null when no such size exists (tierIndex
// beyond DATA_LAKE_TIER_COUNT, or a level beyond the 3-step group every tier gets). Used below to
// find "my own level 1's disk size" without scanning every built disk size the way
// getMatchingTierForDiskSize's own reverse direction does.
const getDiskSizeForTierLevel = (tierIndex, level) => {
  if (tierIndex < 1 || tierIndex > DATA_LAKE_TIER_COUNT) return null
  const subSize = DATA_LAKE_SUB_SIZES[level - 1]
  if (subSize === undefined) return null
  return getDiskLadderSizeBits(getDataLakeSubSizeStep(tierIndex, subSize))
}

// Generalizes tier01's own pre-Storage-unlock bootstrap (convertIntroBitsToKilobytes — untouched;
// it draws from intro.bits, before any pool/cache exists at all) to every tier's own level 1, once
// its matching pool exists: whenever a tier sits at level 1 with no fresh disk ready to pull this
// tick (isDiskPullEligible already covers both "no disk built yet" and "a disk exists but this
// level already has progress from money or an earlier cache pull") pulls whole units straight from
// that tier's own pool's smallest-size disk cache — the same diskCache a read-cache flush draws
// into a disk from — at the tier's current per-unit cost, same "pays from an already-earned pool,
// bypasses isProductionFrozen/isTierUnlocked/cost entirely" rationale as pullDiskForCurrentLevel/
// convertIntroBitsToKilobytes. Never applies past level 1 — a tier's own 2nd/3rd disk-funded
// levels only ever pull from a whole disk, never cache; cache is a fallback for the tier's own
// entry point only, not an ongoing substitute for a disk (see docs/DESIGN_HISTORY.md). Pulls as
// many whole units as the cache currently affords, capped at the level's own remaining
// requirement, in one shot per tier per call — cache accumulates gradually on its own (see
// tickDiskAutoFill), so there's no reason to throttle the spend side to one unit per tick the way
// tickDiskPull throttles to one SIZE per tick (there's no cross-tier recomputation hazard here:
// every tier's own level-1 cache is independent, unlike the shared money pool autobuyers compete
// for). Called from every branch of tickGame, frozen or not, same as the disk pull above.
export const tickDiskLevelOneCachePull = state => {
  let result = state
  let changed = false
  for (const tier of TIER_DEFINITIONS) {
    if (TIER_INDEX_BY_ID[tier.id] >= getEffectiveTierCount(result)) continue
    const level = result.purchaseLevels?.[tier.id] ?? 1
    if (level !== 1) continue
    const size = getDiskSizeForTierLevel(TIER_INDEX_BY_ID[tier.id] + 1, 1)
    if (size === null || isDiskPullEligible(result, size)) continue
    // isDiskPullEligible above already returns false while this size's own array is mid-build, but
    // that's indistinguishable there from "no disk available" — without this explicit check, a
    // rebuild would incorrectly still let the cache fallback spend from that same size's IO-locked
    // array. Same per-size lockout every other Storage action respects (see tickDiskAutoFill,
    // tickDiskPull, tickProvisionDisk's own "array rebuild" comment).
    if (result.intro.diskBuild?.size === size) continue
    const cacheBits = result.intro.diskCache?.[size] ?? 0
    const unitCost = getTierCost(tier, level)
    if (!(unitCost > 0) || cacheBits < unitCost) continue
    const progress = result.purchaseLevelProgress?.[tier.id] ?? 0
    const remainingInLevel = getPurchaseBlockSize(result) - progress
    const affordableUnits = Math.min(remainingInLevel, Math.floor(cacheBits / unitCost))
    if (affordableUnits <= 0) continue
    const spend = affordableUnits * unitCost
    // Spending straight from this size's cache invalidates any read-cache flush already in flight
    // for it (Devin Review finding) — a flush only ever completes into a disk once its cache holds
    // a FULL `size` (see tickDiskAutoFill's Pass 2/3), and any spend here always leaves it below
    // that (diskCache is capped at `size`, and affordableUnits > 0 requires spend > 0). Left alone,
    // the stale flush would keep blocking this size's cache refill (Pass 1 skips any size with an
    // active flush) for its own remaining duration, then finish with too little cache to produce a
    // disk after all — cache spent for nothing and refill blocked the whole time. Canceling it here
    // frees the cache to start refilling again on the very next tick instead.
    const { [size]: _removedFlush, ...restFlush } = result.intro.diskReadCacheFlush ?? {}
    result = grantTierUnits(tier.id, affordableUnits)({
      ...result,
      intro: {
        ...result.intro,
        diskCache: { ...result.intro.diskCache, [size]: cacheBits - spend },
        diskReadCacheFlush: restFlush,
      },
    })
    changed = true
  }
  return changed ? result : state
}

// --- Data Lakes --- see DATA_LAKE_* constants in layers.js. Each pool's overflow feeds its own
// matching lake (see tickPoolBufferFill/fillDataLakeBuffer below); Booster purchases at the
// matching compute tier spend that lake's own banked units.

export const getDiskLadderStep = sizeBits => {
  if (!(sizeBits > 0) || !Number.isFinite(sizeBits)) return null
  const ratio = sizeBits / DISK_LADDER_BASE_SIZE_BITS
  if (ratio < 1) return null
  const step = Math.round(Math.log10(ratio)) + 1
  if (step < 1 || getDiskLadderSizeBits(step) !== sizeBits) return null
  return step
}

export const getDataLakeTierIndex = sizeBits => {
  const step = getDiskLadderStep(sizeBits)
  if (!step || step > DATA_LAKE_MAX_DISK_LADDER_STEP) return null
  return Math.floor((step - 1) / DATA_LAKE_SUB_SIZES.length) + 1
}

export const getDataLakeSubSize = sizeBits => {
  const step = getDiskLadderStep(sizeBits)
  if (!step || step > DATA_LAKE_MAX_DISK_LADDER_STEP) return null
  return DATA_LAKE_SUB_SIZES[(step - 1) % DATA_LAKE_SUB_SIZES.length]
}

export const getDataLakeTierLabel = tierIndex =>
  DATA_LAKE_TIER_LABELS[tierIndex - 1] ?? null

export const getDataLakeTier = (state, tierIndex) => {
  if (tierIndex < 1 || tierIndex > DATA_LAKE_TIER_COUNT) return null
  return state.intro?.dataLakes?.[tierIndex] ?? createEmptyDataLakeTier()
}

export const getDataLakeDepositedUnits = tierIndex => state =>
  getDataLakeTier(state, tierIndex)?.depositedUnits ?? 0

// A lake's own deposit capacity is THE explicit, purchasable ladder a player actually interacts
// with: starts at 1 unit (level 0), climbs via DATA_LAKE_CAPACITY_BY_LEVEL (a plain
// decade-power-of-10 ladder — 1, 10, 100, 1,000, see layers.js), permanently hard-capped at
// DATA_LAKE_CAPACITY_MAX_LEVEL (1,000 units at level 3).
export const getDataLakeCapacityLevel = (state, tierIndex) =>
  getDataLakeTier(state, tierIndex)?.capacityLevel ?? 0

export const isDataLakeCapacityMaxed = (state, tierIndex) =>
  getDataLakeCapacityLevel(state, tierIndex) >= DATA_LAKE_CAPACITY_MAX_LEVEL

export const getDataLakeCapacity = (state, tierIndex) =>
  DATA_LAKE_CAPACITY_BY_LEVEL[Math.min(getDataLakeCapacityLevel(state, tierIndex), DATA_LAKE_CAPACITY_MAX_LEVEL)] +
  Math.max(0, getDataLakeTier(state, tierIndex)?.resetCount ?? 0) * DATA_LAKE_THOUSAND_SIZE

// A lake has a one-unit buffer, disk sizes ×1/×10/×100, and Tape Drives ×1,000/×10,000/×100,000.
// Consolidation moves nine full media of every smaller size plus the full buffer into one larger
// medium. Only the target travels in lakeTransfer; it is not spendable until it lands.
const getDataLakeSlotCountsFor = (level, resetCount) => {
  const counts = {}
  DATA_LAKE_SUB_SIZES.forEach((subSize, index) => {
    counts[subSize] = index < level ? DATA_LAKE_SUB_SIZE_DISK_CAPS[index] : 0
  })
  const flushes = level >= DATA_LAKE_CAPACITY_MAX_LEVEL ? Math.max(0, Math.trunc(Number(resetCount)) || 0) : 0
  DATA_LAKE_TAPE_DRIVE_SIZES.forEach((size, index) => {
    const unlocked = Math.floor(flushes / (size / DATA_LAKE_THOUSAND_SIZE))
    // Keep nine staging slots below each larger drive instead of reallocating them at the
    // Flush boundary. The independent lake capacity still caps the amount actually banked.
    counts[size] = index === DATA_LAKE_TAPE_DRIVE_SIZES.length - 1 ? unlocked : Math.min(9, unlocked)
  })
  return counts
}

const getDataLakeSlotRepresentableUnits = (slotCounts, capacity) => Math.min(
  capacity - 1,
  DATA_LAKE_CONSOLIDATION_SIZES.reduce((sum, size) => sum + size * (slotCounts[size] ?? 0), 0),
)

// As before, counts are derived from the saved banked units, not extra saved inventory.
// An older save with ten or more completed ×1,000 drives reads as the equivalent larger drives.
const decomposeDataLakeUnits = total => {
  const units = Math.max(0, Math.trunc(total) || 0)
  return Object.fromEntries(DATA_LAKE_CONSOLIDATION_SIZES.map((size, index) => {
    const count = Math.floor(units / size)
    return [size, index === DATA_LAKE_CONSOLIDATION_SIZES.length - 1 ? count : count % 10]
  }))
}

export const getDataLakeDiskSlotCounts = (state, tierIndex) =>
  getDataLakeSlotCountsFor(
    getDataLakeCapacityLevel(state, tierIndex),
    getDataLakeTier(state, tierIndex)?.resetCount ?? 0,
  )

// Most completed-disk units this lake's disk slots can ever hold — always exactly 1 below its
// capacity at the max level (the last unit is the permanent buffer).
export const getDataLakeRepresentableUnits = (state, tierIndex) =>
  getDataLakeSlotRepresentableUnits(getDataLakeDiskSlotCounts(state, tierIndex), getDataLakeCapacity(state, tierIndex))

// Units a lake can actually ever hold: its disks plus its 1-unit buffer, never above `capacity`.
export const getDataLakeReachableUnits = (state, tierIndex) =>
  Math.min(getDataLakeCapacity(state, tierIndex), getDataLakeRepresentableUnits(state, tierIndex) + 1)

// Full completed disks and Tape Drives per size, derived from depositedUnits.
export const getDataLakeDiskCounts = (state, tierIndex) => {
  const deposited = getDataLakeTier(state, tierIndex)?.depositedUnits ?? 0
  return decomposeDataLakeUnits(deposited)
}

// The lake's permanent 1-unit buffer, in bits (0..getDataLakeUnitBits).
export const getDataLakeFillBits = (state, tierIndex) =>
  getDataLakeTier(state, tierIndex)?.fillBits ?? 0

export const isDataLakeBufferFull = (state, tierIndex) => {
  const unitBits = getDataLakeUnitBits(tierIndex)
  return unitBits > 0 && getDataLakeFillBits(state, tierIndex) >= unitBits
}

export const getDataLakeBufferFillFraction = (state, tierIndex) => {
  const unitBits = getDataLakeUnitBits(tierIndex)
  if (!(unitBits > 0)) return 0
  return Math.min(1, Math.max(0, getDataLakeFillBits(state, tierIndex) / unitBits))
}
export const getDataLakeCurrentDiskFillFraction = getDataLakeBufferFillFraction

// The lake's in-flight transfer `{ target, movedBits }` (target = destination size in units) or null.
export const getDataLakeTransfer = (state, tierIndex) =>
  getDataLakeTier(state, tierIndex)?.lakeTransfer ?? null

export const getDataLakeTransferFraction = (state, tierIndex) => {
  const transfer = getDataLakeTransfer(state, tierIndex)
  if (!transfer) return 0
  const total = transfer.target * getDataLakeUnitBits(tierIndex)
  return total > 0 ? Math.min(1, Math.max(0, transfer.movedBits / total)) : 0
}

// Units a Booster purchase can spend RIGHT NOW: completed disks plus the buffer once it is full.
// Data inside an in-flight transfer is not spendable until its destination lands.
export const getDataLakeSpendableUnits = (state, tierIndex) =>
  (getDataLakeTier(state, tierIndex)?.depositedUnits ?? 0) + (isDataLakeBufferFull(state, tierIndex) ? 1 : 0)

// EVERYTHING the lake holds, in (fractional) units: disks + buffer fill + the full size of any
// in-flight transfer (sources + destination are conserved at exactly the destination's size).
export const getDataLakeBalanceUnits = (state, tierIndex) => {
  const lake = getDataLakeTier(state, tierIndex)
  const unitBits = getDataLakeUnitBits(tierIndex)
  if (!lake || !(unitBits > 0)) return 0
  return (lake.depositedUnits ?? 0) + (lake.fillBits ?? 0) / unitBits + (lake.lakeTransfer?.target ?? 0)
}

// Collapsed-lake readout (#1087): min(100, everything the lake holds ÷ the next Booster's cost × 100),
// floored so it only reads 100 once the cost is actually covered (balance counts in-flight transfer
// data, so it never dips while data moves). A zero/invalid cost reads 100; a cost the lake can never
// hold (isDataLakeBoosterCostReachable false) simply stays under 100.
export const getDataLakeBoosterProgressPercent = (state, tierIndex) => {
  const cost = getBoosterPurchaseCost(tierIndex)(state)
  if (!(cost > 0) || !Number.isFinite(cost)) return 100
  const balance = getDataLakeBalanceUnits(state, tierIndex)
  if (balance >= cost * (1 - 1e-9) && findDataLakeExactPayment(state, tierIndex, cost) !== null) return 100
  return Math.max(0, Math.min(99, Math.floor((balance / cost) * 100)))
}

export const isDataLakeBoosterCostReachable = (state, tierIndex) =>
  getBoosterPurchaseCost(tierIndex)(state) <= getDataLakeReachableUnits(state, tierIndex)

// Whether the buffer can still take bits from its pool (not already holding its one full unit).
export const isDataLakeBufferAccepting = (state, tierIndex) => !isDataLakeBufferFull(state, tierIndex)

// The next transfer a lake would start right now (its buffer is full, nothing is in flight): the
// LARGEST size whose slot is free and whose lower ladder is exactly full (units ≡ size−1 mod size),
// else the plain buffer → ×1 move; null when the lake is full or not ready to move anything.
export const getDataLakeNextTransferTarget = (state, tierIndex) => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake || lake.lakeTransfer || !isDataLakeBufferFull(state, tierIndex)) return null
  const slots = getDataLakeDiskSlotCounts(state, tierIndex)
  const units = lake.depositedUnits ?? 0
  // Hold the final unit in the buffer so a full lake can spend exactly its capacity or Flush.
  if (units + 1 >= getDataLakeCapacity(state, tierIndex)) return null
  const counts = decomposeDataLakeUnits(units)
  for (let index = DATA_LAKE_CONSOLIDATION_SIZES.length - 1; index >= 0; index -= 1) {
    const size = DATA_LAKE_CONSOLIDATION_SIZES[index]
    if ((slots[size] ?? 0) <= (counts[size] ?? 0)) continue
    if (units % size !== size - 1) continue
    return size
  }
  return null
}

// Transfer speed: the established Storage transfer rates — a disk filling FROM the buffer/cache at
// DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER (buffer → ×1), a bulk disk-to-disk move at
// CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER (consolidation) — of the pool's Bandwidth × its tap bonus.
export const getDataLakeTransferRate = (state, tierIndex, target) =>
  getStoragePoolBandwidth(state, tierIndex) * getPoolTapMultiplier(state, tierIndex) *
  (target === 1 ? DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER : CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER)

// A lake buffer fill is "under way" once any bits have gone in and it is not yet full.
export const isDataLakeDiskFillInProgress = (state, tierIndex) => {
  const bits = getDataLakeFillBits(state, tierIndex)
  return bits > 0 && bits < getDataLakeUnitBits(tierIndex)
}

// The pool's own buffer (Staging) is completely full.
export const isStoragePoolBufferFull = (state, poolIndex) => {
  const capacity = getPoolBufferCapacity(state, poolIndex)
  return capacity > 0 && getPoolBufferBits(state, poolIndex) >= capacity
}

// A lake buffer fill's FIRST start of an acquisition needs its pool full (later starts: see isDataLakeDiskFillStartAllowed): a fill
// already under way is never interrupted and keeps filling whatever the pool's state (#1047).
export const isDataLakeAcquiring = (state, tierIndex) => Boolean(getDataLakeTier(state, tierIndex)?.acquiring)

// Only the FIRST start of an acquisition waits for a full pool buffer. Once acquiring (until the Booster
// is bought) a start no longer waits for pool fullness but still yields to disk filling and provisioning
// and leaves the read cache's reservation alone — the same gates for every fill path (drain and manual).
export const isDataLakeDiskFillStartAllowed = (state, tierIndex) => {
  if (isDataLakeDiskFillInProgress(state, tierIndex)) return true
  if (!isDataLakeAcquiring(state, tierIndex)) return isStoragePoolBufferFull(state, tierIndex)
  return areStoragePoolDisksFull(state, tierIndex) &&
    !isStoragePoolProvisioningInProgress(state, tierIndex, true) &&
    getPoolBufferBits(state, tierIndex) > getPoolCacheReservationBits(state, tierIndex)
}

// A plain binary "receiving / not receiving" reading for ByteFoundryPage's own `mode="lake"` bar —
// DATA_LAKE_OVERFLOW_MAX_PERCENT while this lake has anything left to fill at its current capacity
// level (a real disk slot or, at the max level, the final unit — see getDataLakeNextTransferTarget
// above), DATA_LAKE_OVERFLOW_MIN_PERCENT once fully maxed. An earlier version tapered this down as
// the currently-filling disk approached completion; removed along with the rate taper itself (see
// docs/DESIGN_HISTORY.md) now that overflow fills at the plain available rate, same as Storage's
// own disk provisioning.
// Lake speed = 10% of its pool's base Bandwidth, +10% (additive) per pool flush (70% after 6).
// Reclamation levels III/IV (permanent, global) add a flat bonus to every lake on top of the lake's own flush count.
export const getReclamationLakeSpeedBonus = state =>
  RECLAMATION_LEVEL_REWARDS.slice(0, getReclamationLevel(state.intro)).reduce((sum, reward) => sum + (reward.lakeSpeed ?? 0), 0)

export const getDataLakeSpeedMultiplier = (state, tierIndex) =>
  Math.round((0.1 + 0.1 * Math.max(0, getDataLakeTier(state, tierIndex)?.resetCount ?? 0) + getReclamationLakeSpeedBonus(state)) * 1e6) / 1e6

export const getDataLakeOverflowRatePercent = (state, tierIndex) =>
  Math.round(getDataLakeSpeedMultiplier(state, tierIndex) * 1000) / 10

// Whether this lake's own matching Storage pool has built at least one real disk (the pool's own
// smallest, ×1 size) — the gate for the lake itself being "unlocked" at all: both feeding overflow
// into it (see tickPoolBufferFill) and Boosters becoming purchasable (below) wait on this, rather
// than either running purely off the lake's own fill progress. disksBuiltTotal is permanent and
// only ever grows, so this predicate is naturally monotonic — no separate latch/state field needed.
export const isDataLakePoolReady = (state, tierIndex) =>
  (state.intro?.disksBuiltTotal?.[getDataLakeUnitBits(tierIndex)] ?? 0) > 0

// Boosters become purchasable once this lake is unlocked (isDataLakePoolReady — a real disk built
// for the matching Storage pool), OR once the legacy per-lake `boostersUnlocked` latch is already
// true (an older save, or fillDataLakeBuffer's own redundant latch on that lake's first completed
// disk — harmless to keep: under the new pool-readiness gate above, overflow can never even reach
// the lake before a disk exists, so that latch can only ever fire after this predicate is already
// true anyway). getDataLakeDepositedUnits, in contrast, can drop back down once a Booster is bought.
export const isDataLakeBoosterUnlocked = (state, tierIndex) =>
  (getDataLakeTier(state, tierIndex)?.boostersUnlocked ?? false) || isDataLakePoolReady(state, tierIndex)

// The nth Booster ever bought at a tier costs n units. Costs deliberately continue beyond the
// current capacity: that unreachable next cost is the pool-local reset wall.
export const getBoosterPurchaseCost = tierIndex => state => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake) return 0
  return (lake.purchased ?? 0) + 1
}

// Whether tierIndex's own OUTBOUND merge boundary (tierIndex 1..9, Cores..Supercomputers — tier 10
// Megacomputer has none) has auto-merge unlocked — the gate for whether this tier's own effective
// cap is COMPUTE_ENTITY_CAP (10) or the extended COMPUTE_ENTITY_AUTO_MERGE_CAP (18, 10 primary + 8
// gradually-filled reserve — see layers.js).
export const isComputeEntityAutoMergeUnlocked = (state, tierIndex) => {
  const boundary = COMPUTE_MERGE_BOUNDARIES[tierIndex - 1]
  return Boolean(boundary) && (state.intro?.[boundary.autoFlagField] ?? false)
}

const getComputeEntityEffectiveCap = (state, tierIndex) =>
  isComputeEntityAutoMergeUnlocked(state, tierIndex) ? COMPUTE_ENTITY_AUTO_MERGE_CAP : COMPUTE_ENTITY_CAP

// Same effective cap, keyed by the entity's intro field (e.g. 'computeNodes') — what every merge's
// OUTPUT is capped at, so a lower-tier merge can fill the output tier's own reserve (10→18) once
// that output tier's outbound auto-merge is unlocked, instead of stalling the chain at 10.
export const getComputeFieldEffectiveCap = (state, field) =>
  getComputeEntityEffectiveCap(state, COMPUTE_BOOST_TIER_FIELDS.indexOf(field) + 1)

// Boosters pause once their own compute-ladder entity is already at its effective cap — COMPUTE_ENTITY_CAP
// (10) normally, or the extended COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once that tier's own outbound
// merge boundary has auto-merge unlocked, since the "extra" 8 held past 10 there are the boundary's
// own gradually-filling reserve (see layers.js) — freeing back up only once the entity is spent
// back down (a merge, a Compute Boost activation or stack — forfeit/reclaim don't; forfeit never
// touches the field and reclaim refunds a token back onto it). An earlier version let buyBooster
// mint past this cap entirely, uncapped by anything but the lake's own escalating cost — see
// docs/DESIGN_HISTORY.md. Returns 0 for an out-of-range tierIndex (no matching field), same as "no room."
export const getComputeEntityFieldRoom = (state, tierIndex) => {
  const field = COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1]
  if (!field) return 0
  return Math.max(0, getComputeEntityEffectiveCap(state, tierIndex) - (state.intro?.[field] ?? 0))
}

// How much of tierIndex's own held count sits in its outbound boundary's gradually-filling reserve
// (0..COMPUTE_MERGE_RESERVE_CAP) — everything past the primary COMPUTE_ENTITY_CAP (10) slots, i.e.
// `held - COMPUTE_ENTITY_CAP` clamped to the reserve's own width. While a merge is actively in
// flight (that boundary's own timer > 0), the reserve reads as fully committed (COMPUTE_MERGE_RESERVE_CAP)
// regardless of the live held count, which by then has already dropped back toward 10 and may be
// accumulating the NEXT batch — the in-flight reserve and "next batch already forming" are
// different things, and only the timer distinguishes them (ComputePage's own countdown display).
// Returns 0 wherever auto-merge isn't unlocked for this tier (no reserve concept applies yet).
export const getComputeReserveHeld = (state, tierIndex) => {
  if (!isComputeEntityAutoMergeUnlocked(state, tierIndex)) return 0
  const boundary = COMPUTE_MERGE_BOUNDARIES[tierIndex - 1]
  if ((state.intro?.[boundary.timerField] ?? 0) > 0) return COMPUTE_MERGE_RESERVE_CAP
  const field = COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1]
  const held = state.intro?.[field] ?? 0
  // The bottom row = units held past the primary 10, plus any moved down so far by a manual Charge.
  return Math.min(COMPUTE_MERGE_RESERVE_CAP, Math.max(0, held - COMPUTE_ENTITY_CAP) + getComputeChargeTransfers(state, tierIndex - 1))
}

// --- Manual Charge (#1033) ---------------------------------------------------------------
// seconds elapsed on a boundary's Charge, or null when idle.
export const getComputeChargeSeconds = (state, boundaryIndex) => {
  const seconds = state.intro?.computeChargeSeconds?.[boundaryIndex]
  return Number.isFinite(seconds) && seconds >= 0 ? seconds : null
}
export const isComputeCharging = (state, boundaryIndex) => getComputeChargeSeconds(state, boundaryIndex) !== null
// Units already moved from the top row to the bottom row by this boundary's Charge (one per COMPUTE_CHARGE_TRANSFER_SECONDS).
export const getComputeChargeTransfers = (state, boundaryIndex) => {
  const seconds = getComputeChargeSeconds(state, boundaryIndex)
  return seconds === null ? 0 : Math.floor(seconds / COMPUTE_CHARGE_TRANSFER_SECONDS + TICK_ACCUMULATION_EPSILON)
}
// Legacy post-unlock manual action entry points: Auto-charge owns the boundary entirely now,
// regardless of the global pause switch. Pre-unlock Charger construction still uses mergeComputeEntities.
export const isComputeChargeAvailable = () => false
export const startComputeCharge = () => state => state

// Finish a manual Charge already in flight in an older save rather than discarding it. No new
// manual Charges can start. Since inputs aren't committed until completion, cancel if input is
// insufficient or output has filled meanwhile.
export const tickComputeCharges = elapsedSeconds => state => {
  const charges = state.intro?.computeChargeSeconds
  const keys = charges ? Object.keys(charges) : []
  if (keys.length === 0) return state
  const nextCharges = { ...charges }
  let intro = { ...state.intro }
  for (const key of keys) {
    const boundaryIndex = Number(key)
    const boundary = COMPUTE_MERGE_BOUNDARIES[boundaryIndex]
    const seconds = getComputeChargeSeconds(state, boundaryIndex)
    const input = boundary ? (intro[boundary.inputField] ?? 0) : 0
    if (!boundary || seconds === null || input < COMPUTE_MERGE_RATIO) { delete nextCharges[key]; continue }
    // An output that filled up mid-charge cancels it right away (units untouched).
    if ((intro[boundary.outputField] ?? 0) >= getComputeFieldEffectiveCap({ ...state, intro }, boundary.outputField)) { delete nextCharges[key]; continue }
    const nextSeconds = seconds + elapsedSeconds
    const natural = Math.max(0, input - COMPUTE_ENTITY_CAP)
    if (natural + Math.floor(nextSeconds / COMPUTE_CHARGE_TRANSFER_SECONDS + TICK_ACCUMULATION_EPSILON) < COMPUTE_MERGE_RESERVE_CAP) {
      nextCharges[key] = nextSeconds
      continue
    }
    delete nextCharges[key]
    const output = intro[boundary.outputField] ?? 0
    const cap = getComputeFieldEffectiveCap({ ...state, intro }, boundary.outputField)
    if (output >= cap) continue
    intro = { ...intro, [boundary.inputField]: input - COMPUTE_MERGE_RATIO, [boundary.outputField]: Math.max(output, Math.min(output + 1, cap)) }
  }
  return { ...state, intro: { ...intro, computeChargeSeconds: nextCharges } }
}

// Tape Drives themselves are never broken. Before tapes unlock, the smaller disks also must
// make exact change. Once tapes unlock, the displayed staging row combines those smaller
// denominations into one spendable amount. Returns the exact split, or null if unaffordable.
const findDataLakeExactPayment = (state, tierIndex, cost) => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake || !(cost > 0)) return null
  const disks = getDataLakeDiskCounts(state, tierIndex)
  const available = DATA_LAKE_CONSOLIDATION_SIZES.map(size => disks[size] ?? 0)
  if (isDataLakeBufferFull(state, tierIndex)) available[0] += 1
  // remaining is expressed in units of size 10^index.
  const payable = (index, remaining) => {
    if (remaining === 0) return true
    if (index === available.length - 1) return remaining <= available[index]
    for (let used = remaining % 10; used <= Math.min(available[index], remaining); used += 10) {
      if (payable(index + 1, (remaining - used) / 10)) return true
    }
    return false
  }
  if ((getDataLakeDiskSlotCounts(state, tierIndex)[DATA_LAKE_THOUSAND_SIZE] ?? 0) > 0) {
    const stagedDisks = (lake.depositedUnits ?? 0) % DATA_LAKE_THOUSAND_SIZE
    const staged = stagedDisks + (isDataLakeBufferFull(state, tierIndex) ? 1 : 0)
    // Staging can pay any integer amount. Larger costs may add whole Tape Drives, left unchanged
    // whenever staging alone can pay. Prefer staging when it can pay a full 1,000-unit portion.
    const remainder = cost % DATA_LAKE_THOUSAND_SIZE
    const maximum = Math.min(staged, cost)
    for (let fromStaging = maximum - (maximum - remainder + DATA_LAKE_THOUSAND_SIZE) % DATA_LAKE_THOUSAND_SIZE;
      fromStaging >= remainder; fromStaging -= DATA_LAKE_THOUSAND_SIZE) {
      const tapeUnits = (cost - fromStaging) / DATA_LAKE_THOUSAND_SIZE
      if (payable(DATA_LAKE_SUB_SIZES.length, tapeUnits)) {
        const bufferUnits = Math.max(0, fromStaging - stagedDisks)
        return { depositedUnits: cost - bufferUnits, bufferUnits }
      }
    }
    return null
  }
  for (let ones = cost % 10; ones <= Math.min(available[0], cost); ones += 10) {
    if (payable(1, (cost - ones) / 10)) {
      const bufferUnits = Math.max(0, ones - (disks[1] ?? 0))
      return { depositedUnits: cost - bufferUnits, bufferUnits }
    }
  }
  return null
}

export const isBoosterPurchaseAvailable = (state, tierIndex) =>
  isDataLakeBoosterUnlocked(state, tierIndex) &&
  getComputeEntityFieldRoom(state, tierIndex) > 0 &&
  findDataLakeExactPayment(state, tierIndex, getBoosterPurchaseCost(tierIndex)(state)) !== null

// UI-facing mirror of getComputeEntityFieldRoom's own gate, so a disabled Buy button can tell
// "entity full, spend it down first" apart from "not enough banked yet" (DataLakePanel).
export const isBoosterEntityAtCap = (state, tierIndex) => getComputeEntityFieldRoom(state, tierIndex) <= 0

// Buys up to `quantity` Boosters instantly, funded ONLY from this lake's own spendable units
// (completed disks + a full buffer, getDataLakeSpendableUnits) — no other resource involved, so
// (unlike Disk Fill/Speed/Provision Disk/Compute Boost) this isn't part of the forced priority order
// at all; it's always available the instant it's affordable.
//
// Spending rule: before Tape Drives, disks pay in exact denominations. Once Tape Drives unlock,
// smaller denominations act as one spendable staging balance while Tape Drives remain indivisible.
// The buffer's partial fill and in-flight data never pay; a full buffer can contribute the last unit.
export const buyBooster = (tierIndex, quantity = 1) => state => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake || !isDataLakeBoosterUnlocked(state, tierIndex)) return state

  const field = COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1]
  if (!field) return state
  // Never mint past COMPUTE_ENTITY_CAP (10) — see getComputeEntityFieldRoom's own doc comment —
  // so a purchase pauses at the limit instead of growing the entity unbounded.
  const roomUnderEntityCap = getComputeEntityFieldRoom(state, tierIndex)
  if (roomUnderEntityCap <= 0) return state

  // One Booster at a time, each paid at its exact cost (see
  // findDataLakeExactPayment); stops at the first that has no exact payment yet.
  let working = lake
  let bought = 0
  let workingState = state
  const target = Math.min(quantity, roomUnderEntityCap)
  while (bought < target) {
    const cost = (working.purchased ?? 0) + 1
    const payment = findDataLakeExactPayment(workingState, tierIndex, cost)
    if (payment === null) break
    working = {
      ...working,
      depositedUnits: (working.depositedUnits ?? 0) - payment.depositedUnits,
      fillBits: payment.bufferUnits > 0 ? 0 : (working.fillBits ?? 0),
      acquiring: false,
      purchased: (working.purchased ?? 0) + 1,
    }
    workingState = { ...workingState, intro: { ...workingState.intro, dataLakes: { ...workingState.intro.dataLakes, [tierIndex]: working } } }
    bought += 1
  }
  if (bought <= 0) return state

  const boosterUpdates = latchComputeMergePageIfNeeded(state.intro, tierIndex, field, bought)
  const nextLake = working

  return {
    ...state,
    intro: {
      ...state.intro,
      ...boosterUpdates,
      dataLakes: { ...state.intro.dataLakes, [tierIndex]: nextLake },
    },
  }
}

// Bits the lake still has to receive (from its pool) before its everything-banked balance reaches the
// next Booster's cost — in-flight transfer data and a partly filled buffer count as already banked.
const getDataLakeManualFillBitsNeeded = (state, tierIndex) => {
  const cost = getBoosterPurchaseCost(tierIndex)(state)
  if (findDataLakeExactPayment(state, tierIndex, cost) !== null) return 0
  // Enough in total but no exact change yet: keep filling (at least one more unit).
  const unitBits = getDataLakeUnitBits(tierIndex)
  return Math.max(unitBits, (cost - getDataLakeBalanceUnits(state, tierIndex)) * unitBits)
}

// A lake fills MANUALLY, capped at just enough for its own next Booster, until its matching
// Storage pool is entirely complete (isStoragePoolFullyBuilt — every one of that pool's three
// ladder sizes fully built); tickPoolBufferFill's own automatic overflow only starts feeding it
// once that's true (see there). Before completion, this is the ONLY way units reach the lake at
// all. Same funding source overflow itself would have used — this pool's own buffer
// (poolIndex === tierIndex, one lake per pool) — never the shared Data Stream directly, so a
// manual fill never competes with Provision Disk for anything beyond what that pool's own buffer
// already holds.
export const isDataLakeManualFillAvailable = (state, tierIndex) => {
  if (isStoragePoolFullyBuilt(state, tierIndex)) return false
  if (!isDataLakePoolReady(state, tierIndex)) return false
  const unitBits = getDataLakeUnitBits(tierIndex)
  if (getDataLakeManualFillBitsNeeded(state, tierIndex) <= unitBits * 1e-9) return false // enough banked or in transit
  // A cost the lake can never hold at its current capacity level would be a dead spend until the
  // matching Storage array unlocks the next level — tell tickDataLakeAutoConvert not to spin on it.
  if (getBoosterPurchaseCost(tierIndex)(state) > getDataLakeReachableUnits(state, tierIndex)) return false
  if (!isDataLakeBufferAccepting(state, tierIndex)) return false
  // A lake buffer fill's first start needs a full pool, later ones the acquiring gates; one already under way keeps drawing whatever
  // the pool buffer holds (isDataLakeDiskFillStartAllowed).
  return getPoolBufferBits(state, tierIndex) > 0 && isDataLakeDiskFillStartAllowed(state, tierIndex)
}

// Moves at most what completes the lake's 1-unit buffer (the next unit needs the buffer emptied again —
// isDataLakeDiskFillStartAllowed), and within that never more than the next Booster needs, capped at
// whatever the pool buffer holds (a partial spend stays banked in the buffer; nothing is ever lost).
// Outside the forced priority order entirely, same as buyBooster. tickDataLakeAutoConvert is its
// only caller, driving it one step per tick while a lake's own autoConvertActive flag is set.
export const fillDataLakeManually = tierIndex => state => {
  if (!isDataLakeManualFillAvailable(state, tierIndex)) return state
  const bitsNeeded = getDataLakeManualFillBitsNeeded(state, tierIndex)
  const bufferBits = getPoolBufferBits(state, tierIndex)
  const room = getDataLakeUnitBits(tierIndex) - getDataLakeFillBits(state, tierIndex)
  // A fresh start while acquiring leaves the read cache's reservation alone; a fill under way may use it all.
  const usable = isDataLakeAcquiring(state, tierIndex) && !isDataLakeDiskFillInProgress(state, tierIndex)
    ? Math.max(0, bufferBits - getPoolCacheReservationBits(state, tierIndex))
    : bufferBits
  const spendBits = Math.min(bitsNeeded, usable, room)
  if (!(spendBits > 0)) return state
  const filled = fillDataLakeBuffer(state, state.intro.dataLakes, tierIndex, spendBits)
  const { unconsumedBits, ...lakeUpdate } = filled
  const actuallySpent = spendBits - unconsumedBits
  return {
    ...state,
    intro: {
      ...state.intro,
      poolBuffers: { ...state.intro.poolBuffers, [tierIndex]: bufferBits - actuallySpent },
      dataLakes: { ...state.intro.dataLakes, [tierIndex]: lakeUpdate },
    },
  }
}

// Sets (or clears) a lake's one-shot autoConvertActive flag directly — shared by
// startDataLakeAutoConvert (turns it on) and tickDataLakeAutoConvert (turns it back off once that
// one conversion completes or can no longer proceed). Same-reference no-op for an out-of-range
// tierIndex.
const setDataLakeAutoConvertActive = (tierIndex, active) => state => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake) return state
  return {
    ...state,
    intro: {
      ...state.intro,
      dataLakes: { ...state.intro.dataLakes, [tierIndex]: { ...lake, autoConvertActive: active } },
    },
  }
}

export const isDataLakeAutoConvertActive = (state, tierIndex) =>
  getDataLakeTier(state, tierIndex)?.autoConvertActive ?? false

// Whether this lake's Boosters auto-buy: the latched per-era boosterAuto flag, or its pool being
// fully built right now (the latch is set on the next tick).
export const isDataLakeBoosterAuto = (state, tierIndex) =>
  Boolean(getDataLakeTier(state, tierIndex)?.boosterAuto) || isStoragePoolFullyBuilt(state, tierIndex)

// Whether clicking this lake's own conversion control right now would do anything: unlocked, not
// already mid-conversion, its matching Storage pool can actually feed it, and the matching
// compute-ladder entity has room (see getComputeEntityFieldRoom) — a manual conversion is never
// allowed to start once that entity is already at its own cap, since there would be nothing left
// to convert the result into. The isDataLakePoolReady check (not just isDataLakeBoosterUnlocked,
// which also passes under the legacy boostersUnlocked latch — see that predicate's own doc
// comment) matters specifically for an old save carrying that legacy latch with no real disk yet
// built this era: without it, starting a conversion would arm autoConvertActive with
// fillDataLakeManually permanently unable to ever bank anything (isDataLakeManualFillAvailable
// gates on isDataLakePoolReady too), leaving the control stuck showing "converting" forever with
// no way to cancel — see docs/DESIGN_HISTORY.md.
export const isDataLakeAutoConvertStartAvailable = (state, tierIndex) => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake || (lake.autoConvertActive ?? false)) return false
  if (lake.boosterAuto) return false
  if (!isDataLakeBoosterUnlocked(state, tierIndex)) return false
  if (!isDataLakePoolReady(state, tierIndex)) return false
  return getComputeEntityFieldRoom(state, tierIndex) > 0
}

export const isStoragePoolFlushAvailable = (state, tierIndex) => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake || lake.rebuilding || !isStoragePoolFullyBuilt(state, tierIndex)) return false
  // Full = every disk slot full AND the 1-unit buffer full, with nothing in flight.
  return !lake.lakeTransfer &&
    getDataLakeSpendableUnits(state, tierIndex) >= getDataLakeCapacity(state, tierIndex) &&
    getBoosterPurchaseCost(tierIndex)(state) > getDataLakeCapacity(state, tierIndex)
}

// Consumes only this pool's Storage and lake. Compute/Booster state is deliberately retained, as
// are this lake's prior reset rewards; no neighbouring pool can contribute resources to the reset.
export const flushStoragePool = tierIndex => state => {
  if (!isStoragePoolFlushAvailable(state, tierIndex)) return state
  const lake = getDataLakeTier(state, tierIndex)
  const sizes = getStoragePoolSizes(tierIndex)
  const withoutSizes = source => Object.fromEntries(
    Object.entries(source ?? {}).filter(([key]) => !sizes.includes(Number(key))),
  )
  const resetCount = (lake.resetCount ?? 0) + 1
  // First and second Compact Pool award permanent exponent boosts. They apply immediately
  // to all unlocked disk sizes and survive future pool/lake wipes, including Reboot.
  const priorBonus = Math.min(2, Math.max(0, Number(state.intro.poolExponentBonuses?.[tierIndex]) || 0))
  // Count achievements cumulatively even when Reformat/Reboot has wiped the local resetCount.
  // The live lake count also catches older saves that already had resets before this feature.
  const bonusLevel = Math.min(2, Math.max(priorBonus + 1, resetCount))
  const diskBuildBelongsToPool = getPoolIndexForDiskSize(state.intro.diskBuild?.size) === tierIndex
  const diskWriteCache = Object.fromEntries(Object.entries(state.intro.diskWriteCache ?? {}).filter(
    ([targetSize, merge]) => !sizes.includes(Number(targetSize)) && !sizes.includes(Number(merge?.sourceSize)),
  ))
  return detectAchievements({
    ...state,
    intro: {
      ...state.intro,
      poolExponentBonuses: { ...state.intro.poolExponentBonuses, [tierIndex]: bonusLevel },
      disks: withoutSizes(state.intro.disks),
      disksBuiltTotal: withoutSizes(state.intro.disksBuiltTotal),
      diskCache: withoutSizes(state.intro.diskCache),
      diskReadCacheFlush: withoutSizes(state.intro.diskReadCacheFlush),
      diskWriteCache,
      diskProvisionPasses: withoutSizes(state.intro.diskProvisionPasses),
      diskBuild: diskBuildBelongsToPool ? null : state.intro.diskBuild,
      diskBuildQueued: diskBuildBelongsToPool ? false : state.intro.diskBuildQueued,
      diskBuildQueuedByReplay: diskBuildBelongsToPool ? false : state.intro.diskBuildQueuedByReplay,
      poolBuffers: { ...state.intro.poolBuffers, [tierIndex]: 0 },
      dataLakes: {
        ...state.intro.dataLakes,
        [tierIndex]: {
          ...lake,
          depositedUnits: 0,
          fillBits: 0,
          lakeTransfer: null,
          acquiring: false,
          autoConvertActive: false,
          resetCount,
          rebuilding: true,
        },
      },
      poolFlushRecovery: { ...state.intro.poolFlushRecovery, [tierIndex]: {} },
      poolResetRebuildingCount: (state.intro.poolResetRebuildingCount ?? 0) + 1,
      poolResetCount: (state.intro.poolResetCount ?? 0) + 1,
    },
  })
}

// A single click "fully automates the sequence to fill up and then convert it into a Booster, then
// stop" (replacing the old persistent Auto/Manual toggle — see docs/DESIGN_HISTORY.md): if this
// lake is already banked enough (isBoosterPurchaseAvailable), buys immediately rather than making
// the player wait a tick for tickDataLakeAutoConvert to notice; otherwise arms autoConvertActive,
// and tickDataLakeAutoConvert (called every tick from tickGame) keeps drawing from this pool's own
// buffer (the same source a manual 💧 Fill click always used) until enough is banked, buys exactly
// 1, then clears the flag — a single conversion per click, never a standing auto-buy loop. Same-
// reference no-op below isDataLakeAutoConvertStartAvailable's own gate.
// An already-affordable purchase buys immediately even without isDataLakePoolReady (a legacy
// `boostersUnlocked` latch with no built disk, #1002): buying only spends banked units and arms
// nothing, so the stuck-conversion hazard that gate guards against can't arise — the panel shows
// an enabled Buy button in exactly that state, which must not be a dead click.
export const startDataLakeAutoConvert = tierIndex => state => {
  const lake = getDataLakeTier(state, tierIndex)
  if (lake && !lake.autoConvertActive && !lake.boosterAuto && isBoosterPurchaseAvailable(state, tierIndex)) {
    return buyBooster(tierIndex, 1)(state)
  }
  if (!isDataLakeAutoConvertStartAvailable(state, tierIndex)) return state
  return setDataLakeAutoConvertActive(tierIndex, true)(state)
}

// Drives every lake's own one-shot autoConvertActive flag one step per tick — called from tickGame
// right after tickPoolBufferFill, so a fill that same tick's overflow just completed is visible
// immediately. Per active lake: if the matching compute-ladder entity filled up some other way
// (e.g. a merge from the tier below) while this was running, there is nothing left to convert
// toward — clear the flag and stop, rather than spin forever. Otherwise, buy the instant affordable
// (clearing the flag — the one conversion is done) or, while not yet affordable, draw one more
// step from this pool's own buffer via fillDataLakeManually (a same-reference no-op on its own
// terms whenever there's nothing to draw yet, e.g. the buffer hasn't refilled this tick) — the
// exact same source and mechanism a manual 💧 Fill click always used, just fired automatically
// every tick instead of needing a click each time.
export const tickDataLakeAutoConvert = state => {
  let nextState = state
  for (let tierIndex = 1; tierIndex <= DATA_LAKE_TIER_COUNT; tierIndex += 1) {
    // A completed 9/9/9 pool permanently automates every reachable Booster. Before completion,
    // the lake retains its explicit one-shot conversion control; once complete there is no
    // conversion button to press and each affordable Booster is obtained automatically.
    if (isStoragePoolFullyBuilt(nextState, tierIndex) && !getDataLakeTier(nextState, tierIndex)?.boosterAuto) {
      const lake = getDataLakeTier(nextState, tierIndex)
      nextState = {
        ...nextState,
        intro: {
          ...nextState.intro,
          dataLakes: { ...nextState.intro.dataLakes, [tierIndex]: { ...lake, boosterAuto: true } },
        },
      }
    }
    if (getDataLakeTier(nextState, tierIndex)?.boosterAuto &&
        getBoosterPurchaseCost(tierIndex)(nextState) <= getDataLakeCapacity(nextState, tierIndex) &&
        isBoosterPurchaseAvailable(nextState, tierIndex)) {
      nextState = buyBooster(tierIndex, 1)(nextState)
    }
    if (!isDataLakeAutoConvertActive(nextState, tierIndex)) continue
    if (getComputeEntityFieldRoom(nextState, tierIndex) <= 0) {
      nextState = setDataLakeAutoConvertActive(tierIndex, false)(nextState)
      continue
    }
    // Defense in depth alongside isDataLakeAutoConvertStartAvailable's own isDataLakePoolReady
    // gate above: a state that somehow already carries autoConvertActive true while its pool
    // isn't ready (a save from before this check existed, or a raw Dev Mode state edit) would
    // otherwise spin forever here, since fillDataLakeManually can never bank anything in that
    // state either. Clear and stop rather than get stuck.
    if (!isDataLakePoolReady(nextState, tierIndex)) {
      nextState = setDataLakeAutoConvertActive(tierIndex, false)(nextState)
      continue
    }
    if (isBoosterPurchaseAvailable(nextState, tierIndex)) {
      nextState = buyBooster(tierIndex, 1)(nextState)
      nextState = setDataLakeAutoConvertActive(tierIndex, false)(nextState)
      continue
    }
    nextState = fillDataLakeManually(tierIndex)(nextState)
  }
  return nextState
}

// computeCoresEverEarned is a lifetime EARNED counter, deliberately separate from the live
// computeCores balance a Boost/merge can spend back down — it must only ever go up. Incrementing
// it by 1 per successful tier-1 Booster (rather than tracking `max(previous, live balance)`, an
// earlier version's bug — see docs/DESIGN_HISTORY.md) is what makes that true: earning 3, spending
// all 3, then earning 5 more now correctly reads 8 lifetime-earned, not 5 (the old `max()` approach
// re-derived "lifetime" from the CURRENT balance, which drops right back down every time Cores get
// spent, silently forgetting everything earned before the most recent spend and potentially
const latchComputeMergePageIfNeeded = (intro, tierIndex, field, quantity = 1) => {
  const nextCount = (intro[field] ?? 0) + quantity
  const updates = { [field]: nextCount }
  if (tierIndex === 1) {
    updates.computeCoresEverEarned = (intro.computeCoresEverEarned ?? 0) + quantity
    updates.computeMergePageUnlocked =
      (intro.computeMergePageUnlocked ?? false) || updates.computeCoresEverEarned >= COMPUTE_CORES_PER_NODE
  }
  return updates
}

// The disk-ladder step (see getDiskLadderSizeBits) for lake `tierIndex`'s own `subSize` (1/10/100)
// sub-size — the inverse of getDataLakeTierIndex/getDataLakeSubSize above.
const getDataLakeSubSizeStep = (tierIndex, subSize) =>
  (tierIndex - 1) * DATA_LAKE_SUB_SIZES.length + DATA_LAKE_SUB_SIZES.indexOf(subSize) + 1

// The bit size of ONE deposit-unit for lake `tierIndex` — exactly its own ×1 sub-size Disk's real
// face value (getDiskLadderSizeBits at that tier's first step). Since sub-sizes 1/10/100 scale
// linearly with disk-ladder steps, `unitCount * getDataLakeUnitBits(tierIndex)` always equals the
// real bit total those units represent, regardless of which sub-sizes they came from — used to
// display deposited/capacity/cost figures in the same Byte-scale currency Disks themselves use
// (formatDiskSize) rather than a bare unitless number.
export const getDataLakeUnitBits = tierIndex =>
  getDiskLadderSizeBits(getDataLakeSubSizeStep(tierIndex, DATA_LAKE_SUB_SIZES[0]))

// Feeds `bits` into lake `tierIndex`'s permanent 1-unit buffer (never above one unit). `dataLakes` is
// the caller's own in-progress accumulator (each pool only ever touches its own matching lake).
// Returns `{ ...updated lake fields, unconsumedBits }` — whatever the buffer had no room for; the
// caller must subtract only `bits - unconsumedBits` from its own balance.
const fillDataLakeBuffer = (state, dataLakes, tierIndex, bits) => {
  const lake = dataLakes[tierIndex] ?? getDataLakeTier(state, tierIndex)
  const unitBits = getDataLakeUnitBits(tierIndex)
  const current = Math.min(unitBits, Math.max(0, lake.fillBits ?? 0))
  const room = Math.max(0, unitBits - current)
  const consumed = Math.min(room, Math.max(0, bits))
  // Float residue must not leave a buffer a hair short of "full", nor read as a started next fill.
  const raw = current + consumed
  const fillBits = raw >= unitBits * (1 - 1e-12) ? unitBits : raw
  return {
    ...lake,
    fillBits,
    boostersUnlocked: (lake.boostersUnlocked ?? false) || fillBits >= unitBits,
    acquiring: (lake.acquiring ?? false) || consumed > 0,
    unconsumedBits: Math.max(0, bits - consumed),
  }
}

// Applies at most `availableSeconds`/`availableBits` worth of pool input to lake `tierIndex`'s buffer
// at the plain `fillRate`. Returns `{ lake, remainingBits, changed }` — the caller's own `bits`
// should be SET to `remainingBits`.
const applyDataLakeOverflow = (state, tierIndex, fillRate, availableSeconds, availableBits) => {
  const lake = getDataLakeTier(state, tierIndex)
  const room = Math.max(0, getDataLakeUnitBits(tierIndex) - (lake.fillBits ?? 0))
  const spend = Math.min(availableBits, Math.max(0, fillRate * availableSeconds), room)
  if (!(spend > 0)) return { lake, remainingBits: availableBits, changed: false }
  const { unconsumedBits, ...lakeUpdate } = fillDataLakeBuffer(state, { [tierIndex]: lake }, tierIndex, spend)
  return { lake: lakeUpdate, remainingBits: availableBits - (spend - unconsumedBits), changed: true }
}

// Advances one lake's timed transfers by `elapsedSeconds`: finishes an in-flight transfer (its
// destination disk lands) and starts the next one the instant the buffer is full and a slot is free.
// Starting consumes the sources at once (buffer emptied, lower disks removed from the counts) into the
// transfer, which then carries exactly the destination's size — conservation by construction.
const advanceDataLakeTransfers = (state, tierIndex, elapsedSeconds) => {
  const original = getDataLakeTier(state, tierIndex)
  if (!original || !isDataLakePoolReady(state, tierIndex)) return original
  const unitBits = getDataLakeUnitBits(tierIndex)
  let lake = original
  let timeLeft = Math.max(0, elapsedSeconds)
  for (let step = 0; step < 8; step += 1) {
    const view = { ...state, intro: { ...state.intro, dataLakes: { ...state.intro.dataLakes, [tierIndex]: lake } } }
    if (!lake.lakeTransfer) {
      const target = getDataLakeNextTransferTarget(view, tierIndex)
      if (target === null) break
      lake = {
        ...lake,
        depositedUnits: (lake.depositedUnits ?? 0) - (target - 1),
        fillBits: 0,
        lakeTransfer: { target, movedBits: 0 },
      }
      continue
    }
    const { target, movedBits } = lake.lakeTransfer
    const rate = getDataLakeTransferRate(view, tierIndex, target)
    if (!(rate > 0)) break
    const remainingBits = Math.max(0, target * unitBits - movedBits)
    const secondsNeeded = remainingBits / rate
    if (secondsNeeded <= timeLeft * (1 + TICK_ACCUMULATION_EPSILON)) {
      timeLeft = Math.max(0, timeLeft - secondsNeeded)
      lake = {
        ...lake,
        depositedUnits: (lake.depositedUnits ?? 0) + target, // never clamped: a lake never loses banked units
        lakeTransfer: null,
        boostersUnlocked: true,
      }
      continue
    }
    lake = { ...lake, lakeTransfer: { target, movedBits: movedBits + rate * timeLeft } }
    break
  }
  return lake
}

export const tickDataLakeTransfers = elapsedSeconds => state => {
  let dataLakes = null
  for (let tierIndex = 1; tierIndex <= DATA_LAKE_TIER_COUNT; tierIndex += 1) {
    const before = getDataLakeTier(state, tierIndex)
    const after = advanceDataLakeTransfers(state, tierIndex, elapsedSeconds)
    if (after === before || !state.intro?.dataLakes?.[tierIndex]) continue
    dataLakes = dataLakes ?? { ...state.intro.dataLakes }
    dataLakes[tierIndex] = after
  }
  if (!dataLakes) return state
  return { ...state, intro: { ...state.intro, dataLakes } }
}

// Every disk pool `poolIndex` has BUILT is currently full (unprovisioned slots don't count). A disk
// pulled into a Factory tier level leaves an empty slot, so this drops back to false until it
// refills.
export const areStoragePoolDisksFull = (state, poolIndex) =>
  getStoragePoolSizes(poolIndex).every(size =>
    (state.intro?.disks?.[size] ?? 0) >= (state.intro?.disksBuiltTotal?.[size] ?? 0))

// Whether a disk build in pool `poolIndex` has been STARTED and not finished: a queued/partially
// funded Provision Disk on one of its sizes, a legacy timed build, a pool-local reset rebuild, or the
// automatic post-Foundry-reset lower-size rebuild (buffer-funded — the lake drain must not starve it).
// Merely being able to provision another disk doesn't count.
// `armedOnly`: ignore part-funded passes of a DISARMED build (a Reformat replay that hit its pass cap) — such a build is
// not actually running, so it must not block a lake mid-acquisition forever (#1087).
export const isStoragePoolProvisioningInProgress = (state, poolIndex, armedOnly = false) => {
  const intro = state.intro ?? {}
  if (isStoragePoolRebuilding(state, poolIndex)) return true
  // A lower-size rebuild only claims the pool buffer once its own pool's Capacity can hold one disk of that size; until then
  // the lake keeps filling (and scaling out) from the disk sizes already completed.
  if (isLowerDiskSizePending(state)) {
    const pendingSize = getDiskSize(state)
    if (getPoolIndexForDiskSize(pendingSize) === poolIndex && getPoolBufferCapacity(state, poolIndex) >= pendingSize) return true
  }
  if (intro.diskBuild && getPoolIndexForDiskSize(intro.diskBuild.size) === poolIndex) return true
  const sizes = getStoragePoolSizes(poolIndex)
  if (!armedOnly && sizes.some(size => getDiskProvisionPassesCollected(state, size) > 0)) return true
  return Boolean(intro.diskBuildQueued) && sizes.includes(getDiskSize(state))
}

// Pool buffer priority: disk filling > provisioning in progress > Data Lake filling — checked only
// when a lake buffer fill STARTS (the full-pool gate applies only to the first start of an acquisition): every built disk full, no build in progress there, the pool buffer
// completely full (isDataLakeDiskFillStartAllowed) and holding more than the read cache's own
// reservation. A lake disk already under way is never interrupted: it keeps draining whatever the
// buffer holds until it completes.
export const isDataLakePoolDrainAvailable = (state, poolIndex) => {
  if (!isDataLakePoolReady(state, poolIndex)) return false
  if (!isDataLakeBufferAccepting(state, poolIndex)) return false
  if (isDataLakeDiskFillInProgress(state, poolIndex)) return getPoolBufferBits(state, poolIndex) > 0
  // Only the START of an acquisition needs a FULL pool buffer; once acquiring, the lake still yields to
  // disk filling and provisioning and leaves the read cache's reservation alone — it just stops waiting
  // for the pool to refill to full between buffer units.
  return (isDataLakeAcquiring(state, poolIndex) || isStoragePoolBufferFull(state, poolIndex)) &&
    areStoragePoolDisksFull(state, poolIndex) &&
    !isStoragePoolProvisioningInProgress(state, poolIndex, isDataLakeAcquiring(state, poolIndex)) &&
    getPoolBufferBits(state, poolIndex) > getPoolCacheReservationBits(state, poolIndex)
}

// A Data Lake draws directly from its pool's OWN buffer (isDataLakePoolDrainAvailable), one lake disk per
// call at most (one buffer unit), at the pool's raw
// Bandwidth × its tap bonus (getPoolTapMultiplier), every tick — independent of the Data Stream. This keeps lakes filling while a running
// Upgrade Data Stream diverts the Data Stream's output, and generally lets a finished pool keep converting its
// throughput into lake units rather than only via tickPoolBufferFill's full-buffer overflow. The
// read cache's own refill claim (getPoolCacheReservationBits) is left untouched when a disk starts, and a
// start waits while the buffer isn't full, any built disk is empty or a build is in progress in that pool.
// `preFillState` (optional): the state this tick's tickPoolBufferFill ran on — a lake its overflow
// branch already fed this tick is skipped, so the tick a disk starts isn't credited twice.
export const tickDataLakePoolDrain = (elapsedSeconds, preFillState = null) => state => {
  if (!(elapsedSeconds > 0)) return state
  const visible = getVisibleStoragePoolCount(state)
  let poolBuffers = null
  let dataLakes = null
  for (let poolIndex = 1; poolIndex <= visible; poolIndex += 1) {
    if (preFillState && preFillState.intro?.dataLakes?.[poolIndex] !== state.intro?.dataLakes?.[poolIndex]) continue
    if (!isDataLakePoolDrainAvailable(state, poolIndex)) continue
    const buffer = getPoolBufferBits(state, poolIndex)
    // A disk already under way may use the whole buffer (never interrupted); a fresh start leaves
    // the read cache's reservation alone.
    const spendable = isDataLakeDiskFillInProgress(state, poolIndex)
      ? buffer
      : Math.max(0, buffer - getPoolCacheReservationBits(state, poolIndex))
    if (spendable <= 0) continue
    const rate = getStoragePoolBandwidth(state, poolIndex) * getPoolTapMultiplier(state, poolIndex) *
      getDataLakeSpeedMultiplier(state, poolIndex)
    const { lake, remainingBits, changed } = applyDataLakeOverflow(state, poolIndex, rate, elapsedSeconds, spendable)
    if (!changed) continue
    poolBuffers = poolBuffers ?? { ...(state.intro.poolBuffers ?? {}) }
    dataLakes = dataLakes ?? { ...state.intro.dataLakes }
    poolBuffers[poolIndex] = buffer - (spendable - remainingBits)
    dataLakes[poolIndex] = lake
  }
  if (!poolBuffers) return state
  return { ...state, intro: { ...state.intro, poolBuffers, dataLakes } }
}

// Display-only: the real amount (in bits) upgrading will actually drain right now — whatever this
// lake currently has deposited, not the level's own full capacity (upgrading no longer requires
// the lake to be full first — see isDataLakeCapacityDoublingAvailable below).
export const getDataLakeCapacityDoublingCost = (state, tierIndex) =>
  getDataLakeBalanceUnits(state, tierIndex) * getDataLakeUnitBits(tierIndex)

// Available once the CORRESPONDING Storage disk array for this lake's current capacity level is
// completely built (see getDataLakeCapacityUnlockArraySize below) — tying capacity growth directly
// to real Storage progress rather than to the lake's own escalating Booster cost (an earlier
// condition — "the next Booster's own cost would exceed this lake's current capacity" — superseded
// because it let a lake demand an upgrade purely from its own internal economy, disconnected from
// whether the player had actually built anything in Storage yet; before that, an even earlier
// version used "the lake is full" — see docs/DESIGN_HISTORY.md for both). Advancing still drains
// whatever the lake currently holds, the same "requires a full Buffer, drains it" shape Memory's
// own Capacity ×2 ladder uses, just paid in the lake's own banked units instead of Data Stream
// Buffer bits (the function/predicate names below still say "doubling" even though the ladder
// itself climbs by a decade-power-of-10 step per level, not a literal ×2 — renaming every call site
// was judged not worth the extra diff for a value-only change).
// The Storage disk size, within this lake's own tier group, whose COMPLETED array (all
// DISK_ARRAY_LADDER_CAP built) unlocks capacity level `level + 1` — level 0's array is the pool's
// smallest (×1) disk size, level 1's is ×10, level 2's is ×100 (DATA_LAKE_SUB_SIZES, in order). The
// 3 arrays per tier group map one-for-one onto the 3 capacity steps above the starting level
// (DATA_LAKE_CAPACITY_MAX_LEVEL), so `level` is always a valid DATA_LAKE_SUB_SIZES index here —
// isDataLakeCapacityDoublingAvailable's own maxed check below guards level < 3 before ever calling
// this.
const getDataLakeCapacityUnlockArraySize = (tierIndex, level) =>
  getDiskLadderSizeBits(getDataLakeSubSizeStep(tierIndex, DATA_LAKE_SUB_SIZES[level]))

export const isDataLakeCapacityDoublingAvailable = (state, tierIndex) => {
  if (tierIndex < 1 || tierIndex > DATA_LAKE_TIER_COUNT) return false
  if (isDataLakeCapacityMaxed(state, tierIndex)) return false
  const level = getDataLakeCapacityLevel(state, tierIndex)
  const arraySize = getDataLakeCapacityUnlockArraySize(tierIndex, level)
  return (state.intro?.disksBuiltTotal?.[arraySize] ?? 0) >= DISK_ARRAY_LADDER_CAP
}

// No longer part of the forced priority order — availability is exactly
// isDataLakeCapacityDoublingAvailable's own array-completion check, nothing else. This used to also
// require Disk Fill/Speed/Provision Disk/Compute to all be currently unavailable, the same forced
// order every other Byte Foundry milestone action follows; removed per the maintainer's explicit
// request (see docs/DESIGN_HISTORY.md) so a lake's capacity upgrade is available strictly whenever
// its own corresponding Storage array is fully built — the same "always available the instant
// affordable" posture `isBoosterPurchaseAvailable` already has, and for the same reason: since
// isDataLakeCapacityDoublingAvailable tracks real Storage array completion rather than the lake's
// own escalating Booster cost, Upgrade and Buy were never actually mutually exclusive by
// construction, so there was no real contention with any OTHER Foundry action left to arbitrate.
// Kept as its own named export (rather than inlining isDataLakeCapacityDoublingAvailable at every
// call site) purely for API stability — every existing caller (DataLakePanel, doubleDataLakeCapacity,
// tests) keeps calling this "turn" name unchanged.
export const isDataLakeCapacityDoublingTurnAvailable = (state, tierIndex) =>
  isDataLakeCapacityDoublingAvailable(state, tierIndex)

export const doubleDataLakeCapacity = tierIndex => state => {
  if (!isDataLakeCapacityDoublingTurnAvailable(state, tierIndex)) return state
  const lake = getDataLakeTier(state, tierIndex)
  return {
    ...state,
    intro: {
      ...state.intro,
      dataLakes: {
        ...state.intro.dataLakes,
        [tierIndex]: {
          ...lake,
          depositedUnits: 0,
          fillBits: 0,
          lakeTransfer: null,
          acquiring: false,
          capacityLevel: getDataLakeCapacityLevel(state, tierIndex) + 1,
        },
      },
    },
  }
}

// A disk whose corresponding tier has already moved PAST the level it requires (see
// getMatchingTierForDiskSize/isDiskRedeemable above) is simply left alone: it isn't redeemable
// again this cycle, but it stays exactly as built — a full disk of a size no longer redeemable
// just sits there inert until either its tier's level drops back to the required one (never
// happens mid-cycle) or the next real Prestige resets purchase levels and reopens the window.
// Earlier versions liquidated such "stranded" output straight into Bits instead (see
// docs/DESIGN_HISTORY.md) — removed because destroying a disk the player actually built, just
// because an unrelated tier's autobuyer happened to outrun Storage's own pace (very easy to
// trigger from a long offline catch-up), was surprising and unwanted; see the maintainer's
// explicit "no disks are ever supposed to be liquidated to Bits" instruction recorded there.

// --- Byte Foundry Compute Cores/Nodes --- see intro.computeCores/computeNodes in
// createInitialGameState and INTRO_COMPUTE_CORE_UNLOCK_CAPACITY/COMPUTE_CORES_PER_NODE in
// layers.js. Earlier versions minted a Compute Core either at a fixed 10 MB of Memory (gated on
// every Disk size being built and full) or automatically/manually from a full Memory balance once
// capacity reached this threshold (the "Claim Core" mechanic) — both superseded (see
// docs/DESIGN_HISTORY.md) in favor of buyBooster above, which spends the matching Data Lake's own
// banked units instead and is unrelated to Memory/capacity entirely.

// Predicate, not a reducer: whether Boosters / ComputePage should be active at all. True once
// Buffer / pool Memory Capacity reaches INTRO_COMPUTE_CORE_UNLOCK_CAPACITY (400,000 bits, "50 KB"
// SI — half of INTRO_CAPACITY_CAP_BITS/pool 1's own end bound). Capacity reaches this threshold
// through its doubling ladder, so this unlocks once the Data Stream has grown sufficiently. Same
// capacity-magnitude reveal convention as isIntroConversionUnlocked / isStorageUnlocked;
// historically one Sacrifice stage later than Storage.
// A Reformat retains the reveal while Capacity rebuilds. New purchases still use their lake's own gates.
export const isComputeCoreConversionUnlocked = state =>
  Math.max(state.intro?.capacity ?? 0, state.intro?.foundryResetCaps?.capacity ?? 0) >= INTRO_COMPUTE_CORE_UNLOCK_CAPACITY

// Shared shape for the 9-boundary Core → Node → Cluster → Network → Grid → Fabric → Cloud →
// Datacenter → Supercomputer → Megacomputer merge chain below (see ComputePage and issues
// #280/#321) — before that boundary's own auto-merge is unlocked (autoFlagField below), this is
// the ONLY way that boundary's tokens ever move: an explicit player click, converting every
// complete group of COMPUTE_MERGE_RATIO (8) of the input entity into 1 of the output entity in a
// single, instant call, capped at whatever room remains under the output's effective cap
// (getComputeFieldEffectiveCap — 18 once the output's own auto-merge is unlocked) —
// the same "batch, but cap-bounded, surplus left unconverted" shape every tick-based conversion in
// this file uses. A same-reference no-op below one full group of 8 of the input, once the output
// is already at cap, OR — the key change from issue #321 — once autoFlagField has ever flipped
// true: merging that boundary then moves to the auto-merge slots below (timed automatic merge via
// startComputeMergeReserve/tickComputeMergeReserveTimer), and this pre-unlock path retires
// permanently for it (an engine-level guard, not just a UI one — see "Security notes" in
// CLAUDE.md).
// Charges made at a boundary toward its Charger (Auto-charge), 0..COMPUTE_ENTITY_CAP (#1141 follow-up):
// before a boundary is automated, its first COMPUTE_ENTITY_CAP manual 8→1 charges build the Charger
// instead of producing an output unit; at COMPUTE_ENTITY_CAP the Charger unlocks automatically, with no
// sacrifice. Stored per auto flag in intro.chargerUnlockProgress; permanent like the flags themselves.
export const getChargerUnlockProgress = (state, autoFlagField) => {
  const raw = Number(state.intro?.chargerUnlockProgress?.[autoFlagField] ?? 0)
  return Number.isFinite(raw) ? Math.max(0, Math.min(COMPUTE_ENTITY_CAP, Math.floor(raw))) : 0
}

const mergeComputeEntities = (inputField, outputField, autoFlagField) => state => {
  if (state.intro?.[autoFlagField]) return state
  const input = state.intro?.[inputField] ?? 0
  // Charges go into the Charger first: no output room needed, and the merge stops at the unlock.
  const progress = getChargerUnlockProgress(state, autoFlagField)
  const chargerMerges = Math.min(COMPUTE_ENTITY_CAP - progress, Math.floor(input / COMPUTE_MERGE_RATIO))
  if (chargerMerges > 0) {
    const nextProgress = progress + chargerMerges
    return {
      ...state,
      intro: {
        ...state.intro,
        [inputField]: input - chargerMerges * COMPUTE_MERGE_RATIO,
        chargerUnlockProgress: { ...(state.intro?.chargerUnlockProgress ?? {}), [autoFlagField]: nextProgress },
        ...(nextProgress >= COMPUTE_ENTITY_CAP ? { [autoFlagField]: true } : {}),
      },
    }
  }
  const output = state.intro?.[outputField] ?? 0
  const roomForOutput = Math.max(0, getComputeFieldEffectiveCap(state, outputField) - output)
  const outputGained = Math.min(roomForOutput, Math.floor(input / COMPUTE_MERGE_RATIO))
  if (outputGained <= 0) return state

  return {
    ...state,
    intro: {
      ...state.intro,
      [inputField]: input - outputGained * COMPUTE_MERGE_RATIO,
      [outputField]: output + outputGained,
    },
  }
}

// 8 Compute Cores → 1 Compute Node. Player-triggered (ComputePage's own merge button) while
// auto-merge for this boundary isn't yet unlocked — the player decides whether to merge Cores
// upward or keep spending/holding them (see activateComputeBoost). Formerly always-automatic
// every tick (tickComputeNodeConversion, since removed — see issue #321); Core → Node is now just
// the first of the 9 uniformly-shaped merge boundaries below.
export const mergeComputeCoresIntoNode = mergeComputeEntities('computeCores', 'computeNodes', 'autoMergeCoresIntoNode')
// 8 Compute Nodes → 1 Compute Cluster. Same posture as mergeComputeCoresIntoNode above.
export const mergeComputeNodesIntoCluster = mergeComputeEntities('computeNodes', 'computeClusters', 'autoMergeNodesIntoCluster')
// 8 Compute Clusters → 1 Compute Network. Same posture as the merges above.
export const mergeComputeClustersIntoNetwork = mergeComputeEntities('computeClusters', 'computeNetworks', 'autoMergeClustersIntoNetwork')
// 8 Compute Networks → 1 Compute Grid. Same posture as the merges above.
export const mergeComputeNetworksIntoGrid = mergeComputeEntities('computeNetworks', 'computeGrids', 'autoMergeNetworksIntoGrid')
// 8 Compute Grids → 1 Compute Fabric. Same posture as the merges above.
export const mergeComputeGridsIntoFabric = mergeComputeEntities('computeGrids', 'computeFabrics', 'autoMergeGridsIntoFabric')
// 8 Compute Fabrics → 1 Compute Cloud. Same posture as the merges above.
export const mergeComputeFabricsIntoCloud = mergeComputeEntities('computeFabrics', 'computeClouds', 'autoMergeFabricsIntoCloud')
// 8 Compute Clouds → 1 Compute Datacenter. Same posture as the merges above.
export const mergeComputeCloudsIntoDatacenter = mergeComputeEntities('computeClouds', 'computeDatacenters', 'autoMergeCloudsIntoDatacenter')
// 8 Compute Datacenters → 1 Compute Supercomputer. Same posture as the merges above.
export const mergeComputeDatacentersIntoSupercomputer = mergeComputeEntities('computeDatacenters', 'computeSupercomputers', 'autoMergeDatacentersIntoSupercomputer')
// 8 Compute Supercomputers → 1 Compute Megacomputer — the top of the merge chain today (see issue
// #280's "Out of scope": nothing spends a Megacomputer yet). Same posture as the merges above.
export const mergeComputeSupercomputersIntoMegacomputer = mergeComputeEntities('computeSupercomputers', 'computeMegacomputers', 'autoMergeSupercomputersIntoMegacomputer')

// --- Compute auto-merge automation & reserve-merge timers --- see issues #316/#321/#377. Each of
// the 9 manual merges above can be permanently automated, one tier boundary at a time: its first
// COMPUTE_ENTITY_CAP (10) manual charges build the Charger (getChargerUnlockProgress / mergeComputeEntities)
// and the 10th flips the flag; the legacy route sacrifices exactly 10 of the OUTPUT entity instead — e.g.
// enableAutoMergeNodesIntoCluster spends 10 Clusters to flip autoMergeNodesIntoCluster on.
// Once enabled, the INPUT entity's own effective cap rises from COMPUTE_ENTITY_CAP to
// COMPUTE_ENTITY_AUTO_MERGE_CAP (18 — see getComputeEntityEffectiveCap/isComputeEntityAutoMergeUnlocked
// above and layers.js), and the AUTOMATIC merge at that boundary uses a timed RESERVE pool (see
// COMPUTE_MERGE_RESERVE_CAP / getComputeMergeDurationSeconds in layers.js / below).
// An automatic start moves COMPUTE_MERGE_RATIO (8) tokens out of the input
// entity, then counts down that boundary's duration (8 normal-disk fills of the input tier's own
// pool — snapshotted at start, then clamped down (never up) to the live duration each tick) before
// granting 1 of the output entity (cap-checked) and clearing the timer — at most one merge in
// flight per boundary at a time. Auto-triggers only once the input reaches the FULL extended cap
// (18, not just the primary 10), so automation only ever mops up an entity the player has let
// fill all the way past its primary slots.

// The auto-trigger (threshold COMPUTE_ENTITY_AUTO_MERGE_CAP, 18) — a same-reference no-op while
// auto-merge isn't unlocked for this boundary, a merge is already in flight (timerField > 0), input
// is below `threshold`, or output is already at its effective cap. Otherwise moves exactly
// COMPUTE_MERGE_RATIO out of the input entity and starts the timer at `durationSeconds`.
const startComputeMergeReserve = (inputField, outputField, autoFlagField, timerField, durationSeconds, threshold) => state => {
  if (!(state.intro?.[autoFlagField] ?? false)) return state
  if ((state.intro?.[timerField] ?? 0) > 0) return state
  if ((state.intro?.[inputField] ?? 0) < threshold) return state
  if ((state.intro?.[outputField] ?? 0) >= getComputeFieldEffectiveCap(state, outputField)) return state
  if (!(durationSeconds > 0)) return state
  return {
    ...state,
    intro: {
      ...state.intro,
      [inputField]: (state.intro?.[inputField] ?? 0) - COMPUTE_MERGE_RATIO,
      [timerField]: durationSeconds,
    },
  }
}

// Counts an in-flight reserve merge's remaining duration down by `elapsedSeconds`, frozen or not
// (same posture as every other Byte Foundry mechanic) — a same-reference no-op while no merge is
// in flight (timerField === 0). On completion (remaining <= 0), grants 1 of the output entity
// (capped at its effective cap, but never LOWERING a count that grew past that cap some other way
// in the meantime) and clears the timer back to 0, freeing the reserve for the next merge.
const tickComputeMergeReserveTimer = (elapsedSeconds, timerField, outputField) => state => {
  const remaining = state.intro?.[timerField] ?? 0
  if (remaining <= 0) return state

  const nextRemaining = remaining - elapsedSeconds
  if (nextRemaining > 0) {
    return { ...state, intro: { ...state.intro, [timerField]: nextRemaining } }
  }

  return {
    ...state,
    intro: {
      ...state.intro,
      [timerField]: 0,
      // Capped at the output's effective cap, but never LOWERED: the output may have grown past
      // its primary 10 into its own reserve (Boosters) while this merge was in flight.
      [outputField]: Math.max(
        state.intro?.[outputField] ?? 0,
        Math.min(getComputeFieldEffectiveCap(state, outputField), (state.intro?.[outputField] ?? 0) + 1),
      ),
    },
  }
}

// Combines one boundary's auto-trigger (threshold COMPUTE_ENTITY_AUTO_MERGE_CAP, 18 — the input
// entity's own extended cap once this boundary's auto-merge is unlocked, not just the primary 10)
// with its timer countdown — the single per-boundary function tickGame's own AUTO_MERGE_TICKERS
// pipeline calls every tick (see further down this file). Duration is read live from state at
// auto-start. An in-flight timer keeps its snapshot but is never allowed to exceed the current live
// duration: if the pool's Bandwidth grows mid-merge the remaining time shrinks to match, and a
// timer snapshotted under the old, much longer Core-earn ×10 chain (#755) is brought down on the
// first tick its pool has Bandwidth. It never lengthens. Applied every tick (not just on load) so a
// reload can't shorten a merge any more than simply waiting would.
const tickComputeMergeBoundary = (elapsedSeconds, inputField, outputField, autoFlagField, timerField, boundaryIndex) => state => {
  const remaining = state.intro?.[timerField] ?? 0
  // Only compute the (Bandwidth-derived) duration when this boundary needs it — a timer to clamp or
  // an auto-start to evaluate — so idle boundaries stay cheap in long offline replays.
  const mayAutoStart = Boolean(state.intro?.[autoFlagField]) &&
    (state.computeAutoChargeEnabled ?? true) &&
    !isComputeCharging(state, boundaryIndex) &&
    (state.intro?.[inputField] ?? 0) >= COMPUTE_ENTITY_AUTO_MERGE_CAP
  if (!(remaining > 0) && !mayAutoStart) return state
  const durationSeconds = getComputeMergeDurationSeconds(state, boundaryIndex)
  const clamped = durationSeconds > 0 && remaining > durationSeconds
    ? { ...state, intro: { ...state.intro, [timerField]: durationSeconds } }
    : state
  const afterAutoStart = mayAutoStart
    ? startComputeMergeReserve(inputField, outputField, autoFlagField, timerField, durationSeconds, COMPUTE_ENTITY_AUTO_MERGE_CAP)(clamped)
    : clamped
  return tickComputeMergeReserveTimer(elapsedSeconds, timerField, outputField)(afterAutoStart)
}

// Effective timed-merge duration for boundaryIndex (0 = Core→Node, …): the time COMPUTE_MERGE_RATIO
// (8) of the input tier's own pool's smallest ("normal") disks take to fill. Cores map to pool 1,
// Nodes to pool 2, … (the same tier ↔ pool pairing Data Lakes/Boosters use). One disk fills in one
// read-cache flush (getDiskReadCacheFlushSeconds — a flush pours the whole cache into the disk), so
// this tracks the pool's live Bandwidth. Deliberately uses only
// the pool's smallest size, never its ×10/×100 disks: the timer does not escalate within a pool,
// and there is no longer a boundary-to-boundary ×10 chain (see docs/DESIGN_HISTORY.md). Returns 0
// (merge unavailable — startComputeMergeReserve no-ops) for an invalid boundary or while that pool
// has no Bandwidth yet (not visible).
export const getComputeMergeDurationSeconds = (state, boundaryIndex) => {
  if (!Number.isInteger(boundaryIndex) || boundaryIndex < 0 || boundaryIndex >= COMPUTE_MERGE_BOUNDARIES.length) return 0
  const poolIndex = boundaryIndex + 1
  const bandwidth = getStoragePoolBandwidth(state, poolIndex)
  if (!(bandwidth > 0) || !Number.isFinite(bandwidth)) return 0
  const normalDiskBits = getDiskLadderSizeBits((poolIndex - 1) * DATA_LAKE_SUB_SIZES.length + 1)
  return COMPUTE_MERGE_RATIO * getDiskReadCacheFlushSeconds(state, normalDiskBits)
}

// UI mirror of enableAutoMerge's own gate — whether sacrificing the output entity right now would
// actually unlock automation for this tier boundary.
const isAutoMergeUnlockAvailable = (state, outputField, autoFlagField) =>
  !(state.intro?.[autoFlagField] ?? false) && (state.intro?.[outputField] ?? 0) >= COMPUTE_ENTITY_CAP

// A same-reference no-op below isAutoMergeUnlockAvailable's own gate (already enabled, or fewer
// than COMPUTE_ENTITY_CAP of the output entity currently held). Sacrifices exactly
// COMPUTE_ENTITY_CAP (10) of the output entity — NOT the field's entire live count. The output
// entity can independently hold up to COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once ITS OWN outbound
// boundary already has auto-merge unlocked (its gradually-filling reserve, see
// getComputeReserveHeld); zeroing the whole field here would silently destroy that reserve
// progress the instant a player unlocks the boundary BELOW it. Subtracting only the flat 10-unit
// cost leaves any such excess intact.
const enableAutoMerge = (outputField, autoFlagField) => state => {
  if (!isAutoMergeUnlockAvailable(state, outputField, autoFlagField)) return state
  return {
    ...state,
    intro: {
      ...state.intro,
      [outputField]: (state.intro?.[outputField] ?? 0) - COMPUTE_ENTITY_CAP,
      [autoFlagField]: true,
    },
  }
}

// Legacy post-unlock instant-merge entry points also retire. Keep them inert so stale controls
// cannot spend Cells, including while Auto-charge is paused.
const startRetiredManualMerge = state => state
export const isComputeMergeStartAvailableAtBoundary = () => false

// One block per tier boundary, lowest first — every export below (tickAutoMerge*/enableAutoMerge*/
// isAutoMerge*UnlockAvailable/startCompute*Merge/isCompute*MergeStartAvailable) follows the exact
// same 5-export shape, differing only in which intro fields/boundary index it closes over, so the
// 9 boundaries stay uniform even though ES module exports must be individually named.

export const tickAutoMergeCoresIntoNode = elapsedSeconds => tickComputeMergeBoundary(elapsedSeconds, 'computeCores', 'computeNodes', 'autoMergeCoresIntoNode', 'computeCoresMergeRemainingSeconds', 0)
export const enableAutoMergeCoresIntoNode = enableAutoMerge('computeNodes', 'autoMergeCoresIntoNode')
export const isAutoMergeCoresIntoNodeUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeNodes', 'autoMergeCoresIntoNode')
export const startComputeCoresMerge = startRetiredManualMerge
export const isComputeCoresMergeStartAvailable = isComputeMergeStartAvailableAtBoundary

export const tickAutoMergeNodesIntoCluster = elapsedSeconds => tickComputeMergeBoundary(elapsedSeconds, 'computeNodes', 'computeClusters', 'autoMergeNodesIntoCluster', 'computeNodesMergeRemainingSeconds', 1)
export const enableAutoMergeNodesIntoCluster = enableAutoMerge('computeClusters', 'autoMergeNodesIntoCluster')
export const isAutoMergeNodesIntoClusterUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeClusters', 'autoMergeNodesIntoCluster')
export const startComputeNodesMerge = startRetiredManualMerge
export const isComputeNodesMergeStartAvailable = isComputeMergeStartAvailableAtBoundary

export const tickAutoMergeClustersIntoNetwork = elapsedSeconds => tickComputeMergeBoundary(elapsedSeconds, 'computeClusters', 'computeNetworks', 'autoMergeClustersIntoNetwork', 'computeClustersMergeRemainingSeconds', 2)
export const enableAutoMergeClustersIntoNetwork = enableAutoMerge('computeNetworks', 'autoMergeClustersIntoNetwork')
export const isAutoMergeClustersIntoNetworkUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeNetworks', 'autoMergeClustersIntoNetwork')
export const startComputeClustersMerge = startRetiredManualMerge
export const isComputeClustersMergeStartAvailable = isComputeMergeStartAvailableAtBoundary

export const tickAutoMergeNetworksIntoGrid = elapsedSeconds => tickComputeMergeBoundary(elapsedSeconds, 'computeNetworks', 'computeGrids', 'autoMergeNetworksIntoGrid', 'computeNetworksMergeRemainingSeconds', 3)
export const enableAutoMergeNetworksIntoGrid = enableAutoMerge('computeGrids', 'autoMergeNetworksIntoGrid')
export const isAutoMergeNetworksIntoGridUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeGrids', 'autoMergeNetworksIntoGrid')
export const startComputeNetworksMerge = startRetiredManualMerge
export const isComputeNetworksMergeStartAvailable = isComputeMergeStartAvailableAtBoundary

export const tickAutoMergeGridsIntoFabric = elapsedSeconds => tickComputeMergeBoundary(elapsedSeconds, 'computeGrids', 'computeFabrics', 'autoMergeGridsIntoFabric', 'computeGridsMergeRemainingSeconds', 4)
export const enableAutoMergeGridsIntoFabric = enableAutoMerge('computeFabrics', 'autoMergeGridsIntoFabric')
export const isAutoMergeGridsIntoFabricUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeFabrics', 'autoMergeGridsIntoFabric')
export const startComputeGridsMerge = startRetiredManualMerge
export const isComputeGridsMergeStartAvailable = isComputeMergeStartAvailableAtBoundary

export const tickAutoMergeFabricsIntoCloud = elapsedSeconds => tickComputeMergeBoundary(elapsedSeconds, 'computeFabrics', 'computeClouds', 'autoMergeFabricsIntoCloud', 'computeFabricsMergeRemainingSeconds', 5)
export const enableAutoMergeFabricsIntoCloud = enableAutoMerge('computeClouds', 'autoMergeFabricsIntoCloud')
export const isAutoMergeFabricsIntoCloudUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeClouds', 'autoMergeFabricsIntoCloud')
export const startComputeFabricsMerge = startRetiredManualMerge
export const isComputeFabricsMergeStartAvailable = isComputeMergeStartAvailableAtBoundary

export const tickAutoMergeCloudsIntoDatacenter = elapsedSeconds => tickComputeMergeBoundary(elapsedSeconds, 'computeClouds', 'computeDatacenters', 'autoMergeCloudsIntoDatacenter', 'computeCloudsMergeRemainingSeconds', 6)
export const enableAutoMergeCloudsIntoDatacenter = enableAutoMerge('computeDatacenters', 'autoMergeCloudsIntoDatacenter')
export const isAutoMergeCloudsIntoDatacenterUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeDatacenters', 'autoMergeCloudsIntoDatacenter')
export const startComputeCloudsMerge = startRetiredManualMerge
export const isComputeCloudsMergeStartAvailable = isComputeMergeStartAvailableAtBoundary

export const tickAutoMergeDatacentersIntoSupercomputer = elapsedSeconds => tickComputeMergeBoundary(elapsedSeconds, 'computeDatacenters', 'computeSupercomputers', 'autoMergeDatacentersIntoSupercomputer', 'computeDatacentersMergeRemainingSeconds', 7)
export const enableAutoMergeDatacentersIntoSupercomputer = enableAutoMerge('computeSupercomputers', 'autoMergeDatacentersIntoSupercomputer')
export const isAutoMergeDatacentersIntoSupercomputerUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeSupercomputers', 'autoMergeDatacentersIntoSupercomputer')
export const startComputeDatacentersMerge = startRetiredManualMerge
export const isComputeDatacentersMergeStartAvailable = isComputeMergeStartAvailableAtBoundary

export const tickAutoMergeSupercomputersIntoMegacomputer = elapsedSeconds => tickComputeMergeBoundary(elapsedSeconds, 'computeSupercomputers', 'computeMegacomputers', 'autoMergeSupercomputersIntoMegacomputer', 'computeSupercomputersMergeRemainingSeconds', 8)
export const enableAutoMergeSupercomputersIntoMegacomputer = enableAutoMerge('computeMegacomputers', 'autoMergeSupercomputersIntoMegacomputer')
export const isAutoMergeSupercomputersIntoMegacomputerUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeMegacomputers', 'autoMergeSupercomputersIntoMegacomputer')
export const startComputeSupercomputersMerge = startRetiredManualMerge
export const isComputeSupercomputersMergeStartAvailable = isComputeMergeStartAvailableAtBoundary

// Every tickAutoMerge* above, lowest tier first — tickGame reduces state through this array,
// each called with the tick's own elapsedSeconds, in order so a single tick can cascade both
// auto-triggering AND completion all the way up the chain (e.g. Cores capping out and starting a
// merge into a Node, whose own reserve might simultaneously complete and immediately auto-trigger
// the next boundary, and so on) whenever the player has unlocked auto-merge at every step in a row.
const AUTO_MERGE_TICKERS = [
  tickAutoMergeCoresIntoNode,
  tickAutoMergeNodesIntoCluster,
  tickAutoMergeClustersIntoNetwork,
  tickAutoMergeNetworksIntoGrid,
  tickAutoMergeGridsIntoFabric,
  tickAutoMergeFabricsIntoCloud,
  tickAutoMergeCloudsIntoDatacenter,
  tickAutoMergeDatacentersIntoSupercomputer,
  tickAutoMergeSupercomputersIntoMegacomputer,
]

// --- Compute Boosts --- each preset (Turbo ×20 / Balanced ×5 / Eco ×2) is its own multiplier LANE.
// Lanes of DIFFERENT multipliers run in PARALLEL and their multipliers ADD UP on whatever they cover.
// Boosts of the SAME multiplier QUEUE inside their lane: the running head (queue[0]) finishes first and
// is never preempted; the waiting ones run afterwards in descending strength (funding tier = how many
// Factory tiers it covers), each for its full duration. A boost's multiplier and duration are the
// preset's own whichever compute-ladder tier (1 = Core … 10 = Megacomputer) funds it; the funding
// tier only sets BREADTH (the first `tierIndex` Factory tiers / Storage pools).
// State: intro.computeBoosts = { [boostType]: { queue: [tierIndex, …], remainingSeconds } } —
// remainingSeconds is the running head's countdown; an absent lane is inactive. Saves from before
// lanes carried computeBoostType/TierIndex/Stacks/RemainingSeconds; getComputeBoostLanes reads those
// as one lane and the next write replaces them.
const isValidComputeBoostTier = tierIndex => Number.isInteger(tierIndex) && tierIndex >= 1 && tierIndex <= COMPUTE_BOOST_TIER_FIELDS.length

export const getComputeBoostTierField = tierIndex =>
  isValidComputeBoostTier(tierIndex) ? COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1] : null

export const getComputeBoostTierMultiplier = (boostType, tierIndex) => {
  const preset = COMPUTE_BOOST_PRESETS[boostType]
  if (!preset || !isValidComputeBoostTier(tierIndex)) return 0
  return preset.multiplier
}

export const getComputeBoostTierDurationSeconds = (boostType, tierIndex) => {
  const preset = COMPUTE_BOOST_PRESETS[boostType]
  if (!preset || !isValidComputeBoostTier(tierIndex)) return 0
  return preset.durationSeconds
}

const getLegacyComputeBoostLane = intro => {
  const type = intro?.computeBoostType ?? null
  if (!type || !COMPUTE_BOOST_PRESETS[type]) return null
  const rawTier = intro.computeBoostTierIndex ?? 1
  const tierIndex = isValidComputeBoostTier(rawTier) ? rawTier : 1
  const duration = COMPUTE_BOOST_PRESETS[type].durationSeconds
  const remaining = intro.computeBoostRemainingSeconds ?? 0
  // The old pooled timer held every stack's duration at once.
  const stacks = Math.max(1, Math.min(intro.computeBoostStacks ?? 1, Math.ceil(remaining / duration)))
  return { type, queue: Array(stacks).fill(tierIndex), remainingSeconds: remaining - (stacks - 1) * duration }
}

// Active lanes in COMPUTE_BOOST_PRESETS order: [{ type, queue, remainingSeconds }].
export const getComputeBoostLanes = intro => {
  const stored = intro?.computeBoosts ?? {}
  const legacy = getLegacyComputeBoostLane(intro)
  const lanes = []
  for (const type of Object.keys(COMPUTE_BOOST_PRESETS)) {
    const lane = stored[type]
    if (Array.isArray(lane?.queue) && lane.queue.length > 0) {
      lanes.push({ type, queue: lane.queue, remainingSeconds: lane.remainingSeconds ?? 0 })
    } else if (legacy?.type === type) {
      lanes.push(legacy)
    }
  }
  return lanes
}

export const getComputeBoostLane = (intro, boostType) =>
  getComputeBoostLanes(intro).find(lane => lane.type === boostType) ?? null

const writeComputeBoostLanes = (state, lanes) => {
  const computeBoosts = {}
  for (const lane of lanes) {
    if (lane.queue.length > 0) computeBoosts[lane.type] = { queue: lane.queue, remainingSeconds: lane.remainingSeconds }
  }
  // eslint-disable-next-line no-unused-vars
  const { computeBoostType, computeBoostTierIndex, computeBoostStacks, computeBoostRemainingSeconds, ...introRest } = state.intro
  return { ...state, intro: { ...introRest, computeBoosts } }
}

// Production multiplier for Memory / the Data Stream: every running lane's multiplier summed, 1 while none runs.
export const getComputeBoostMultiplier = intro =>
  getComputeBoostLanes(intro).reduce((sum, lane) => sum + COMPUTE_BOOST_PRESETS[lane.type].multiplier, 0) || 1

// Production multiplier for Factory tier `tierNumber` (1-based): the multipliers of every running lane
// whose head covers it, summed; 1 when none does.
export const getFactoryTierBoostMultiplier = (intro, tierNumber) =>
  getComputeBoostLanes(intro).reduce(
    (sum, lane) => sum + (lane.queue[0] >= tierNumber ? COMPUTE_BOOST_PRESETS[lane.type].multiplier : 0),
    0,
  ) || 1

// Broadest running boost's coverage (Factory tiers / pools 1..N), 0 while none runs.
export const getComputeBoostCoveredTierCount = intro =>
  getComputeBoostLanes(intro).reduce((max, lane) => Math.max(max, lane.queue[0]), 0)

// Fill-speed multiplier for one Storage pool's buffer (pool N ↔ Factory tier N): 1 + the summed
// `poolBonusPercent` (+200% / +50% / +10%) of every running lane covering it.
export const getComputeBoostPoolMultiplier = (intro, poolIndex) =>
  1 + getComputeBoostLanes(intro).reduce(
    (sum, lane) => sum + (lane.queue[0] >= poolIndex ? (COMPUTE_BOOST_PRESETS[lane.type].poolBonusPercent ?? 0) : 0),
    0,
  ) / 100

// Spend 1 token of tier `tierIndex` to start/queue a `boostType` boost: a valid preset+tier, a token
// held, and room in the lane (COMPUTE_BOOST_MAX_STACKS). Enforced by activateComputeBoost itself.
export const canActivateComputeBoost = (state, boostType, tierIndex) => {
  if (!COMPUTE_BOOST_PRESETS[boostType]) return false
  const field = getComputeBoostTierField(tierIndex)
  if (!field) return false
  if ((getComputeBoostLane(state.intro, boostType)?.queue.length ?? 0) >= COMPUTE_BOOST_MAX_STACKS) return false
  return (state.intro[field] ?? 0) >= 1
}

// Boosts are no longer arbitrated against Disk Fill / Provision Disk: they live on their own Power screen,
// where a Foundry-side blocker is invisible, so a held token always activates.
export const isComputeBoostTurnAvailable = (state, boostType, tierIndex) =>
  canActivateComputeBoost(state, boostType, tierIndex)

// Stack = queue one more boost of the lane's running head tier.
export const canStackComputeBoost = (state, boostType) => {
  const lane = getComputeBoostLane(state.intro, boostType)
  return Boolean(lane) && canActivateComputeBoost(state, boostType, lane.queue[0])
}

export const isStackComputeBoostTurnAvailable = (state, boostType) =>
  canStackComputeBoost(state, boostType)

// Whether any Compute Boost action currently has its turn.
export const isComputeUpgradeTurnAvailable = state =>
  COMPUTE_BOOST_TIER_FIELDS.some((field, index) =>
    Object.keys(COMPUTE_BOOST_PRESETS).some(boostType => isComputeBoostTurnAvailable(state, boostType, index + 1))
  )

// Queued (not yet started) boosts in a lane — Pop refunds them; 0 for an inactive lane.
export const getUnusedComputeBoostStacks = (state, boostType) =>
  Math.max(0, (getComputeBoostLane(state.intro, boostType)?.queue.length ?? 0) - 1)

export const canReclaimComputeBoost = (state, boostType) => getUnusedComputeBoostStacks(state, boostType) > 0

// Pop: refunds the weakest queued boost of the lane (uncapped — the token was the player's before it
// was spent). Same-reference no-op when nothing is queued.
export const reclaimComputeBoost = boostType => state => {
  if (!canReclaimComputeBoost(state, boostType)) return state
  const lanes = getComputeBoostLanes(state.intro)
  const lane = lanes.find(l => l.type === boostType)
  const tierIndex = lane.queue[lane.queue.length - 1]
  const field = getComputeBoostTierField(tierIndex)
  const next = writeComputeBoostLanes(state, lanes.map(l => (l === lane ? { ...l, queue: l.queue.slice(0, -1) } : l)))
  return { ...next, intro: { ...next.intro, [field]: (state.intro[field] ?? 0) + 1 } }
}

// Forfeit cancels a lane's RUNNING boost with no refund; only once nothing is queued behind it
// (Pop first), so it can never discard tokens outright. UI must confirm.
export const canForfeitComputeBoost = (state, boostType) => {
  const lane = getComputeBoostLane(state.intro, boostType)
  return Boolean(lane) && lane.queue.length === 1
}

export const forfeitComputeBoost = boostType => state => {
  if (!canForfeitComputeBoost(state, boostType)) return state
  return writeComputeBoostLanes(state, getComputeBoostLanes(state.intro).filter(l => l.type !== boostType))
}

// Starts a `boostType` boost funded by `tierIndex` — or queues it behind that lane's running one, in
// descending strength order after the head. A running head is never preempted. Same-reference no-op
// without its turn.
const activateComputeBoostCore = (boostType, tierIndex) => state => {
  if (!isComputeBoostTurnAvailable(state, boostType, tierIndex)) return state

  const field = getComputeBoostTierField(tierIndex)
  const lanes = getComputeBoostLanes(state.intro)
  const lane = lanes.find(l => l.type === boostType)
  let nextLane
  if (lane) {
    const queue = lane.queue.slice()
    let at = queue.length
    while (at > 1 && queue[at - 1] < tierIndex) at -= 1
    queue.splice(at, 0, tierIndex)
    nextLane = { ...lane, queue }
  } else {
    nextLane = { type: boostType, queue: [tierIndex], remainingSeconds: getComputeBoostTierDurationSeconds(boostType, tierIndex) }
  }
  const next = writeComputeBoostLanes(state, [...lanes.filter(l => l !== lane), nextLane])
  return { ...next, intro: { ...next.intro, [field]: (state.intro[field] ?? 0) - 1 } }
}

export const stackComputeBoost = boostType => state => {
  if (!isStackComputeBoostTurnAvailable(state, boostType)) return state
  return activateComputeBoost(boostType, getComputeBoostLane(state.intro, boostType).queue[0])(state)
}

// Counts every lane's running head down each tick (frozen or not); a finished head hands over to the
// next queued boost (carrying any overshoot), and an empty lane clears. Same-reference no-op while idle.
export const tickComputeBoost = elapsedSeconds => state => {
  const lanes = getComputeBoostLanes(state.intro)
  if (lanes.length === 0) return state

  const nextLanes = []
  for (const lane of lanes) {
    let queue = lane.queue
    let remaining = lane.remainingSeconds - elapsedSeconds
    while (remaining <= 0 && queue.length > 0) {
      queue = queue.slice(1)
      if (queue.length === 0) break
      remaining += getComputeBoostTierDurationSeconds(lane.type, queue[0])
    }
    if (queue.length > 0) nextLanes.push({ type: lane.type, queue, remainingSeconds: remaining })
  }
  return writeComputeBoostLanes(state, nextLanes)
}

// True while any reserve-merge countdown is still running (Core→Node … Supercomputer→Megacomputer).
export const isAnyComputeMergeInFlight = state =>
  COMPUTE_MERGE_BOUNDARIES.some(boundary => (state.intro?.[boundary.timerField] ?? 0) > 0)

// Toggles the login Auto Boost on/off (a plain preference, always allowed). Same-reference no-op if unchanged.
export const setComputeAutoBoostEnabled = enabled => state => {
  if ((state.intro?.computeAutoBoostEnabled ?? true) === !!enabled) return state
  return { ...state, intro: { ...state.intro, computeAutoBoostEnabled: !!enabled } }
}

// Preset for Sprint reward boosters spent at once (spendComputeEntity) — one of COMPUTE_BOOST_PRESETS' keys.
// Same-reference no-op for an unknown key. Permanent across Prestige (see purgeGame).
export const setComputeAutoBoostType = boostType => state => {
  if (!COMPUTE_BOOST_PRESETS[boostType]) return state
  if ((state.intro?.computeAutoBoostType ?? 'standard') === boostType) return state
  return { ...state, intro: { ...state.intro, computeAutoBoostType: boostType } }
}

// Auto Boost runs at login (applyLoginAutoBoost): every time the game is opened or brought back from the
// background, if no Boost lane is running, one token of the highest automated Power tier that holds one
// starts a LOGIN_AUTO_BOOST_PRESET boost (Eco: 10 hours). Manual Boosts are unaffected. Same-reference no-op
// when Auto Boost is paused, any Boost is already running, or no automated tier has a token.
export const getLoginAutoBoostTier = state => {
  for (let tierIndex = getHighestAutomatedComputeTier(state); tierIndex >= 1; tierIndex--) {
    if (isComputeEntityAutoMergeUnlocked(state, tierIndex) &&
      isComputeBoostTurnAvailable(state, LOGIN_AUTO_BOOST_PRESET, tierIndex)) return tierIndex
  }
  return 0
}

export const applyLoginAutoBoost = state => {
  if (!(state.intro?.computeAutoBoostEnabled ?? true)) return state
  if (getComputeBoostLanes(state.intro).length > 0) return state
  const tierIndex = getLoginAutoBoostTier(state)
  return tierIndex ? activateComputeBoost(LOGIN_AUTO_BOOST_PRESET, tierIndex)(state) : state
}

// Toggles whether a tier's unit-buying autobuyer currently acts (see autobuyersEnabled/tickGame) —
// a plain preference, not a purchase: unconditional, not gated by isProductionFrozen (pausing
// should always be possible), and independently permanent from the autobuyer's own unlock (never
// reset by Prestige/Scale Up — see purgeGame/scaleUpGame). A no-op if this tier's autobuyer
// hasn't been unlocked at all yet (autobuyers[tierId] is still null) — nothing to enable/disable
// before that. The player can always still manually Buy regardless of this flag.
export const setAutobuyerEnabled = (tierId, enabled) => state => {
  if ((state.autobuyers[tierId] ?? null) === null) return state
  return { ...state, autobuyersEnabled: { ...state.autobuyersEnabled, [tierId]: !!enabled } }
}

// Upgrades a tier's own tickspeed multiplier from level N to N+1, spending the tier's own
// resource — enabled by default (needs no PP prerequisite and no autobuyer unlock at all, see
// tickspeedLevels in createInitialGameState); only the *automatic* self-upgrading of this level
// is gated behind its own prestige-count milestone (see applyAutobuyerMilestones/tickGame). Cost is
// getTickspeedMultiplierCost(tierId, currentLevel + 1); each level speeds up that tier's own
// delivery frequency by another 10% (see getTickspeedProductionMultiplier/
// getEffectiveTierTickSpeedSeconds), without changing the amount delivered per batch or how
// often the autobuyer attempts a purchase (see the flat rate in tickGame). resources[tier.id] and
// owned[tier.id] move together, so requiring only `available >= cost` could drain a non-last tier to
// exactly 0 generators — production for that tier (and everything cascading from it) would stop
// even though the purchase "succeeded". Require at least 1 generator left over instead, except the
// last tier (QB), which may spend to 0 (a manual Restage at 0 QB then earns Quetta broke — see restageManually).
// Challenge-aware tickspeed charge for reaching `targetLevel`: F16 Egress Fees charges the next level's cost; F20 Burn Rate
// spends the full requirement (now the baseline spend for every tier, so F20 is a no-op on spend).
const getTickspeedChargeLevel = (state, tierId, targetLevel) =>
  targetLevel + (getChallengeEffectTier(state, 'egressFees') === tierId ? 1 : 0)
export const getTierTickspeedSpend = (state, tierId, targetLevel) => {
  const level = getTickspeedChargeLevel(state, tierId, targetLevel)
  return getChallengeEffectTier(state, 'burnRate') === tierId
    ? getTickspeedMultiplierCost(tierId, level)
    : getTickspeedMultiplierSpend(tierId, level)
}
export const getTierTickspeedRequirement = (state, tierId, targetLevel) =>
  Math.max(getTickspeedMultiplierCost(tierId, getTickspeedChargeLevel(state, tierId, targetLevel)), getTierTickspeedSpend(state, tierId, targetLevel) + (tierId === getLastTierId() ? 0 : 1))

// Tier tickspeed challenge rules that forbid the next upgrade outright: F11 gated, F14 capped, F18 chained to the tier below.
export const isTierTickspeedBlockedByChallenge = (state, tierId) => {
  const currentLevel = state.tickspeedLevels?.[tierId] ?? 1
  if (getChallengeEffectTier(state, 'clockGated') === tierId) return true
  if (getChallengeEffectTier(state, 'rateLimit') === tierId && currentLevel + 1 > 1 + RATE_LIMIT_MAX_LEVELS_ABOVE_BASELINE) return true
  if (getChallengeEffectTier(state, 'daisyChain') === tierId) {
    const predecessor = TIER_DEFINITIONS[(TIER_INDEX_BY_ID[tierId] ?? 1) - 1]
    if (currentLevel + 1 > (state.tickspeedLevels?.[predecessor.id] ?? 1)) return true
  }
  return false
}

export const buyTickspeedMultiplier = tierId => state => {
  if (isProductionFrozen(state)) return state
  const tier = TIER_BY_ID[tierId]
  if (!tier || !isTierUnlocked(state)(tier)) return state
  const currentLevel = state.tickspeedLevels?.[tierId] ?? 1

  if (isTierTickspeedBlockedByChallenge(state, tierId)) return state

  const cost = getTierTickspeedSpend(state, tierId, currentLevel + 1)
  const available = state.resources[tier.id] ?? 0
  if (available < getTierTickspeedRequirement(state, tierId, currentLevel + 1)) return state

  return detectAchievements({
    ...state,
    resources: {
      ...state.resources,
      [tier.id]: clampNonNegative(available - cost),
    },
    owned: {
      ...state.owned,
      [tier.id]: clampNonNegative(available - cost),
    },
    tickspeedLevels: {
      ...state.tickspeedLevels,
      [tierId]: currentLevel + 1,
    },
  })
}

// Autobuyer interval: tier N's autobuyer attempts a purchase every N seconds (1 s … 10 s) until
// upgraded; each upgrade level multiplies it by AUTOBUYER_INTERVAL_MULTIPLIER (0.9), floored at
// AUTOBUYER_MIN_INTERVAL_SECONDS (10 ms). Autobuyer-only — unrelated to tier tickspeed (production)
// and to manual buying.
export const getAutobuyerBaseIntervalSeconds = tierId =>
  AUTOBUYER_BASE_INTERVAL_SECONDS * ((TIER_INDEX_BY_ID[tierId] ?? 0) + 1)

export const getAutobuyerIntervalMaxLevel = tierId =>
  Math.max(0, Math.ceil(Math.log(AUTOBUYER_MIN_INTERVAL_SECONDS / getAutobuyerBaseIntervalSeconds(tierId)) / Math.log(AUTOBUYER_INTERVAL_MULTIPLIER)))

export const getAutobuyerIntervalSecondsAtLevel = (tierId, level) =>
  Math.max(AUTOBUYER_MIN_INTERVAL_SECONDS, getAutobuyerBaseIntervalSeconds(tierId) * AUTOBUYER_INTERVAL_MULTIPLIER ** level)

export const getAutobuyerIntervalSeconds = (state, tierId) =>
  getAutobuyerIntervalSecondsAtLevel(tierId, state.autobuyerIntervalLevels?.[tierId] ?? 0)

// Speed upgrades continue past the interval floor (getAutobuyerIntervalMaxLevel): each extra level doubles
// the whole levels one autobuyer attempt may buy — 1 at/below the floor, then 2, 4, 8, … (see
// AUTOBUYER_BULK_MAX_EXTRA_LEVELS). Only an upper limit: an attempt buys as many as are affordable.
export const getAutobuyerBulkExtraLevels = (state, tierId) =>
  Math.min(
    AUTOBUYER_BULK_MAX_EXTRA_LEVELS,
    Math.max(0, (state.autobuyerIntervalLevels?.[tierId] ?? 0) - getAutobuyerIntervalMaxLevel(tierId)),
  )
export const getAutobuyerBulkLevels = (state, tierId) => 2 ** getAutobuyerBulkExtraLevels(state, tierId)

// Highest speed-upgrade level for a tier autobuyer: the interval floor plus the bulk-doubling levels.
export const getAutobuyerSpeedUpgradeMaxLevel = tierId => getAutobuyerIntervalMaxLevel(tierId) + AUTOBUYER_BULK_MAX_EXTRA_LEVELS

// Shared PP-chain multiplier: 1, doubling per level on the SI-clean ladder (…64 → 125 instead of
// 128, ×1000 per ten levels). Each chain scales it by its own base cost.
export const getSiCleanDoublingFactor = level =>
  SI_CLEAN_LOCAL_SEQUENCE[level % 10] * (1000 ** Math.floor(level / 10))

// Cost on the clean 1,2,4,8,16,32,64,125,250,500 series (×1000 per ten). `base` is a series rung times a
// power of ten (8, 16 … 64; 10 → 10,20,…,640,1250; 100 → 100,200,…,6400,12500), so the changeover to
// 125 happens at 1250 / 12500 for the 10× / 100× variants and every cost stays clean.
const siCleanSeriesCost = (base, level) => {
  let scale = 1
  let start = SI_CLEAN_LOCAL_SEQUENCE.indexOf(base)
  while (start === -1 && scale < base) {
    scale *= 10
    start = SI_CLEAN_LOCAL_SEQUENCE.indexOf(base / scale)
  }
  if (start === -1) throw new Error(`siCleanSeriesCost: base ${base} is not a series rung × 10^k`)
  return scale * getSiCleanDoublingFactor(start + level)
}

// Tier autobuyer speed: tier number × AUTOBUYER_INTERVAL_UPGRADE_BASE_COST (10, 20, 30 … PP) × the doubling ladder.
export const getAutobuyerIntervalUpgradeCost = (level, tierId = TIER_DEFINITIONS[0].id) =>
  ((TIER_INDEX_BY_ID[tierId] ?? 0) + 1) * siCleanSeriesCost(AUTOBUYER_INTERVAL_UPGRADE_BASE_COST, level)

// Require an actual interval reduction. Bulk-only purchases past the floor, reloads, and toggles do not count.
const markFastAutobuyerUpgrade = (state, previousInterval, nextInterval) =>
  nextInterval <= 0.1 && nextInterval < previousInterval
    ? bumpAchievementCounter(state, 'fastAutobuyerUpgrade', 1, 'max')
    : state

export const buyAutobuyerIntervalUpgrade = tierId => state => {
  if (isProductionFrozen(state)) return state
  if (isSpeedUpgradeChallengeGated(state, 'tierAutobuyer', tierId)) return state
  if (!TIER_BY_ID[tierId]) return state
  if (state.autobuyers[tierId] == null) return state
  const level = state.autobuyerIntervalLevels?.[tierId] ?? 0
  if (level >= getAutobuyerSpeedUpgradeMaxLevel(tierId)) return state
  const cost = getAutobuyerIntervalUpgradeCost(level, tierId)
  if (clampNonNegative(state.purge.points) < cost) return state

  const latched = latchComputeFlopsPageUnlocked(state)
  const next = {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - cost },
    autobuyerIntervalLevels: { ...latched.autobuyerIntervalLevels, [tierId]: level + 1 },
  }
  return markFastAutobuyerUpgrade(next, getAutobuyerIntervalSeconds(state, tierId), getAutobuyerIntervalSeconds(next, tierId))
}

const getIntervalMaxLevelForBase = baseSeconds =>
  Math.max(0, Math.ceil(Math.log(AUTOBUYER_MIN_INTERVAL_SECONDS / baseSeconds) / Math.log(AUTOBUYER_INTERVAL_MULTIPLIER)))

// Global automation interval chains (speedUp / scaleUp / restage / overclock / purge): AUTOMATION_INTERVAL_CONFIG.
export const getAutomationIntervalMaxLevel = key => getIntervalMaxLevelForBase(AUTOMATION_INTERVAL_CONFIG[key].baseSeconds)
export const getAutomationIntervalSeconds = (state, key) =>
  Math.max(
    AUTOBUYER_MIN_INTERVAL_SECONDS,
    AUTOMATION_INTERVAL_CONFIG[key].baseSeconds * AUTOBUYER_INTERVAL_MULTIPLIER ** (state.automationIntervalLevels?.[key] ?? 0),
  )
export const getAutomationIntervalUpgradeCost = (key, level) =>
  siCleanSeriesCost(AUTOMATION_INTERVAL_CONFIG[key].baseCost, level)

// The automation each chain speeds up must already be unlocked.
const isAutomationIntervalChainAvailable = (state, key) => {
  if (key === 'speedUp') return Boolean(state.autoGlobalTickspeed)
  if (key === 'scaleUp') return Boolean(state.autoScaleUp)
  if (key === 'restage') return Boolean(state.autoXpTickspeed)
  if (key === 'overclock') return Boolean(state.autoOverclock)
  if (key === 'purge') return (state.autoPurge ?? null) !== null
  return false
}
export const isAutomationIntervalChainUnlocked = isAutomationIntervalChainAvailable

export const buyAutomationIntervalUpgrade = key => state => {
  if (!AUTOMATION_INTERVAL_CONFIG[key]) return state
  if (isProductionFrozen(state)) return state
  if (isSpeedUpgradeChallengeGated(state, 'global', key)) return state
  if (!isAutomationIntervalChainAvailable(state, key)) return state
  const level = state.automationIntervalLevels?.[key] ?? 0
  if (level >= getAutomationIntervalMaxLevel(key)) return state
  const cost = getAutomationIntervalUpgradeCost(key, level)
  if (clampNonNegative(state.purge.points) < cost) return state

  const latched = latchComputeFlopsPageUnlocked(state)
  const next = {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - cost },
    automationIntervalLevels: { ...latched.automationIntervalLevels, [key]: level + 1 },
  }
  if (key !== 'speedUp') return next // Reset automations are not autobuyers.
  return markFastAutobuyerUpgrade(next, getAutomationIntervalSeconds(state, key), getAutomationIntervalSeconds(next, key))
}

// Per-tier tickspeed autobuyer chain: TIER_TICKSPEED_INTERVAL_CONFIG.
export const getTierTickspeedIntervalMaxLevel = () => getIntervalMaxLevelForBase(TIER_TICKSPEED_INTERVAL_CONFIG.baseSeconds)
export const getTierTickspeedIntervalSeconds = (state, tierId) =>
  Math.max(
    AUTOBUYER_MIN_INTERVAL_SECONDS,
    TIER_TICKSPEED_INTERVAL_CONFIG.baseSeconds * AUTOBUYER_INTERVAL_MULTIPLIER ** (state.tierTickspeedIntervalLevels?.[tierId] ?? 0),
  )
export const getTierTickspeedIntervalUpgradeCost = (level, tierId = TIER_DEFINITIONS[0].id) =>
  ((TIER_INDEX_BY_ID[tierId] ?? 0) + 1) * siCleanSeriesCost(TIER_TICKSPEED_INTERVAL_CONFIG.baseCost, level)

export const buyTierTickspeedIntervalUpgrade = tierId => state => {
  if (isProductionFrozen(state)) return state
  if (isSpeedUpgradeChallengeGated(state, 'tierTickspeed', tierId)) return state
  if (!TIER_BY_ID[tierId]) return state
  if (!state.tierTickspeedAutobuyer?.[tierId]) return state
  const level = state.tierTickspeedIntervalLevels?.[tierId] ?? 0
  if (level >= getTierTickspeedIntervalMaxLevel()) return state
  const cost = getTierTickspeedIntervalUpgradeCost(level, tierId)
  if (clampNonNegative(state.purge.points) < cost) return state

  const latched = latchComputeFlopsPageUnlocked(state)
  const next = {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - cost },
    tierTickspeedIntervalLevels: { ...latched.tierTickspeedIntervalLevels, [tierId]: level + 1 },
  }
  return markFastAutobuyerUpgrade(next, getTierTickspeedIntervalSeconds(state, tierId), getTierTickspeedIntervalSeconds(next, tierId))
}

// Auto-charge pause preference (permanent, one switch for every Power boundary) — see computeAutoChargeEnabled.
export const setComputeAutoChargeEnabled = enabled => state => ({ ...state, computeAutoChargeEnabled: !!enabled })

// Auto Overclock pause preference (permanent), meaningless until it is unlocked.
export const setAutoOverclockEnabled = enabled => state => {
  if (!state.autoOverclock) return state
  return { ...state, autoOverclockEnabled: !!enabled }
}

// Toggles whether a tier's own tickspeed multiplier currently self-upgrades automatically (see
// tierTickspeedAutobuyerEnabled/tickGame) — same unconditional, permanent-preference convention as
// setAutobuyerEnabled above. A no-op if this tier's tier tickspeed autobuyer hasn't been bought at
// all yet. The manual tickspeed-multiplier button is unaffected either way.
export const setTierTickspeedAutobuyerEnabled = (tierId, enabled) => state => {
  if (!state.tierTickspeedAutobuyer?.[tierId]) return state
  return { ...state, tierTickspeedAutobuyerEnabled: { ...state.tierTickspeedAutobuyerEnabled, [tierId]: !!enabled } }
}

// Toggles whether Auto-Prestige currently acts (see autoPurgeEnabled/tickGame) — a plain
// preference, not a purchase: unconditional, not gated by isProductionFrozen (pausing should
// always be possible), and independently permanent from autoPurge itself (never reset by
// Prestige/Scale Up — see purgeGame/scaleUpGame). A no-op if Auto-Prestige hasn't been bought
// at all yet (autoPurge is null) — nothing to enable/disable before that.
export const setAutoPurgeEnabled = enabled => state => {
  if ((state.autoPurge ?? null) === null) return state
  return { ...state, autoPurgeEnabled: !!enabled }
}

// Accelerate is Bytes-priced and debits the shared Bits balance. Recheck the gate and
// price for manual, Buy max and automation; award the discount as level 10 is bought.
export const buyGlobalTickspeedMultiplier = state => {
  if (isProductionFrozen(state)) return state
  if (hasChallengeEffect(state, 'clockSpeedDisabled')) return state
  if (!isGlobalTickspeedMultiplierUnlocked(state)) return state

  const cost = getGlobalTickspeedMultiplierCostBits(state)
  const available = state.resources[MONEY_ID] ?? 0
  if (available < cost) return state

  const nextLevel = (state.globalTickspeedMultiplier ?? 0) + 1
  const next = {
    ...latchAccelerateReveal(state),
    resources: { ...state.resources, [MONEY_ID]: available - cost },
    globalTickspeedMultiplier: nextLevel,
    accelerateBoughtThisCycle: true,
  }
  return nextLevel === 10 && !isIsolatedAccelerateRun(state) ? detectAchievements(next) : next
}

// Reaching PURGE_THRESHOLD money awards Prestige Points (see getPrestigePointsAwarded) and resets all
// progress. XP (purge.xp) and lastTierXpConsumed — the cumulative counter the last tier's
// XP-funded tickspeed multiplier is funded from (see "The last tier's XP-funded tickspeed" in
// CLAUDE.md) — both reset to 0 on prestige, same as resources/owned/purchased: XP is a run-scoped
// currency, not a permanent one like Prestige Points, and nothing invested via
// consumeXpForLastTierTickspeed survives either. highestMilestone (the money-exponent watermark
// checkMilestones grants further XP against) also resets to the fresh initial value here — as it
// already did before this change, unrelated to it — consistent with Money itself resetting to the
// starting amount. Newly-awarded points add on top of
// any already-unspent balance (PP is a permanent, cumulative currency, unlike resources/owned/
// purchased/XP). Autobuyer unlock is a permanent flag, carried over unchanged across prestige (and
// this same call is what applies applyAutobuyerMilestones — see below — auto-unlocking the next
// tier(s) whose milestone this prestige's incremented count now meets), while
// the run-funded tickspeed levels (now tracked independently of it — see tickspeedLevels) reset to
// their level-1 baseline along with everything else, same as owned/purchased — as do every tier's
// own purchaseLevels/purchaseLevelProgress (see createInitialGameState), which also resets
// getPurchaseBlockSize back down to DEFAULT_PURCHASE_BLOCK_SIZE for every tier, undoing any in-run
// growth —
// tierTickspeedAutobuyer, by contrast, are permanent and carry over unchanged. globalTickspeedMultiplier
// (the Money-funded global tickspeed level) resets to not-yet-bought here too, same as scaleUpGame —
// neither reset preserves it, since it's funded from the same Money balance prestige/Scale Up
// already wipe, same as tickspeedLevels. scaleUpCount (the aggregate activation counter) and
// scaleUpTierCounts (the per-tier counters that drive production multipliers) ALSO reset here —
// unlike every other automation flag/level in this function, neither survives a real Prestige, so
// a fresh post-Prestige run has to rebuild its Scale Up multipliers from scratch; autoScaleUp (the
// automation toggle) is unaffected and still carries over permanently, so it simply starts
// re-accumulating scaleUpCount on its own. everUnlockedTierIds, by contrast, is
// NOT carried over — it resets to the fresh initial default same as owned/purchased, so a real
// Prestige still relocks every
// tier beyond the first exactly as it always has (see isTierUnlocked) —
// this flag exists only to stop consumeXpForLastTierTickspeed's narrower reset from relocking
// tiers, not to change what Prestige/Scale Up themselves do.

// Snapshot of Foundry upgrade progress used as a high-water cap after Reformat or Reboot
// (see tickFoundryResetConvenience) — Upgrade Data Stream + Provision Disk + Combine.
export const captureFoundryUpgradeCaps = intro => {
  const disksBuiltTotal = intro?.disksBuiltTotal ?? {}
  const diskCaps = {}
  for (const [sizeKey, count] of Object.entries(disksBuiltTotal)) {
    const n = Math.max(0, Math.floor(clampNonNegative(count)))
    if (n > 0) diskCaps[sizeKey] = n
  }
  // A disk that's already fully funded and mid-timed-build at snapshot time has already had every
  // pass paid — provisionDisk clears diskProvisionPasses[size] the instant the final pass lands and
  // the timer starts — but disksBuiltTotal hasn't incremented yet either (only tickProvisionDisk,
  // once the timer finishes, does that). Without this, that whole already-paid disk would vanish
  // from the cap entirely, not just lose partial progress (Devin Review finding on PR #597).
  const buildInFlightSize = intro?.diskBuild?.size
  if (buildInFlightSize != null) {
    const sizeKey = String(buildInFlightSize)
    diskCaps[sizeKey] = (diskCaps[sizeKey] ?? 0) + 1
  }
  // Passes already paid toward the CURRENTLY in-progress (not yet complete, not yet fully funded)
  // disk — without this, the replay below would stop the instant it matched the pre-reset
  // disksBuiltTotal count, losing any partial funding progress toward the next disk the player had
  // already banked (Devin Review finding on PR #597).
  const diskProvisionPasses = intro?.diskProvisionPasses ?? {}
  const diskProvisionPassCaps = {}
  for (const [sizeKey, passes] of Object.entries(diskProvisionPasses)) {
    const n = Math.max(0, Math.floor(clampNonNegative(passes)))
    if (n > 0) diskProvisionPassCaps[sizeKey] = n
  }
  const lakes = {}
  for (const [tierKey, lake] of Object.entries(intro?.dataLakes ?? {})) {
    const capacityLevel = Math.max(0, Math.floor(clampNonNegative(lake?.capacityLevel ?? 0)))
    const purchased = Math.max(0, Math.floor(clampNonNegative(lake?.purchased ?? 0)))
    if (capacityLevel > 0 || purchased > 0) lakes[tierKey] = { capacityLevel, purchased }
  }
  return {
    lakes,
    byteCreated: intro?.byteCreated === true,
    disksBuiltTotal: diskCaps,
    diskProvisionPasses: diskProvisionPassCaps,
    capacity: Math.max(INTRO_STARTING_CAPACITY, clampNonNegative(intro?.capacity ?? INTRO_STARTING_CAPACITY)),
    speedCapacity: Math.max(INTRO_STARTING_CAPACITY, clampNonNegative(intro?.speedCapacity ?? intro?.capacity ?? INTRO_STARTING_CAPACITY)),
  }
}

// Merge two cap snapshots, taking the max progress on each axis (per-size
// disk build+pass count lexicographic, see below; Capacity itself). null/undefined sides are
// treated as empty.
export const mergeFoundryUpgradeCaps = (a, b) => {
  const left = a ?? captureFoundryUpgradeCaps(null)
  const right = b ?? captureFoundryUpgradeCaps(null)
  // disksBuiltTotal[size] and diskProvisionPasses[size] are ONE combined progress position per
  // size, not two independent axes — maximizing them separately (as an earlier version of this fix
  // did) could combine a LATER reset's higher disk count with an EARLIER reset's higher pass count
  // toward a disk that no longer exists at that count, granting unpaid passes toward whatever disk
  // the replay reaches next (Devin Review finding on PR #597). Take one side's whole (built, passes) pair per size,
  // preferring more completed disks, then more passes as the tie-breaker.
  const diskCaps = {}
  const diskProvisionPassCaps = {}
  const sizeKeys = new Set([
    ...Object.keys(left.disksBuiltTotal ?? {}),
    ...Object.keys(right.disksBuiltTotal ?? {}),
    ...Object.keys(left.diskProvisionPasses ?? {}),
    ...Object.keys(right.diskProvisionPasses ?? {}),
  ])
  for (const sizeKey of sizeKeys) {
    const leftBuilt = left.disksBuiltTotal?.[sizeKey] ?? 0
    const rightBuilt = right.disksBuiltTotal?.[sizeKey] ?? 0
    const leftPasses = left.diskProvisionPasses?.[sizeKey] ?? 0
    const rightPasses = right.diskProvisionPasses?.[sizeKey] ?? 0
    const leftAheadForSize = leftBuilt > rightBuilt || (leftBuilt === rightBuilt && leftPasses >= rightPasses)
    const built = leftAheadForSize ? leftBuilt : rightBuilt
    const passes = leftAheadForSize ? leftPasses : rightPasses
    if (built > 0) diskCaps[sizeKey] = built
    if (passes > 0) diskProvisionPassCaps[sizeKey] = passes
  }
  const lakes = {}
  for (const tierKey of new Set([...Object.keys(left.lakes ?? {}), ...Object.keys(right.lakes ?? {})])) {
    lakes[tierKey] = {
      capacityLevel: Math.max(left.lakes?.[tierKey]?.capacityLevel ?? 0, right.lakes?.[tierKey]?.capacityLevel ?? 0),
      purchased: Math.max(left.lakes?.[tierKey]?.purchased ?? 0, right.lakes?.[tierKey]?.purchased ?? 0),
    }
  }
  return {
    lakes,
    byteCreated: left.byteCreated || right.byteCreated,
    disksBuiltTotal: diskCaps,
    diskProvisionPasses: diskProvisionPassCaps,
    capacity: Math.max(left.capacity ?? INTRO_STARTING_CAPACITY, right.capacity ?? INTRO_STARTING_CAPACITY),
    // Before the split, one capacity cap covered both Capacity and Bitrate.
    speedCapacity: Math.max(left.speedCapacity ?? left.capacity ?? INTRO_STARTING_CAPACITY, right.speedCapacity ?? right.capacity ?? INTRO_STARTING_CAPACITY),
  }
}

const isDiskBuildBelowCap = (state, caps) => {
  const size = getDiskSize(state)
  const built = state.intro?.disksBuiltTotal?.[size] ?? 0
  const cap = caps.disksBuiltTotal?.[String(size)] ?? caps.disksBuiltTotal?.[size] ?? 0
  if (built < cap) return true
  if (built > cap) return false
  // Matched the pre-reset completed-disk count exactly — also replay any passes already paid
  // toward the NEXT (not yet complete) disk of this same size before the reset, so the convenience
  // auto-clicker doesn't stop short of exactly where the player left off.
  const passesCollected = getDiskProvisionPassesCollected(state, size)
  const passesCap = caps.diskProvisionPasses?.[String(size)] ?? caps.diskProvisionPasses?.[size] ?? 0
  return passesCollected < passesCap
}

// Pending Reformat replay is not a player action. Retain the high-water
// marks after restoration, but stop masking actions as each mark is met.
export const getFoundryReplayActions = state => {
  const intro = state.intro
  const caps = intro?.foundryResetCaps
  if (!caps) return { compile: false, capacity: false, bitrate: false, provision: false }
  return {
    compile: Boolean(caps.byteCreated && !intro.byteCreated),
    capacity: (caps.capacity ?? 0) > (intro.capacity ?? 0),
    bitrate: !isBitrateSyncedToCapacity(intro) && (caps.speedCapacity ?? caps.capacity ?? 0) > (intro.speedCapacity ?? intro.capacity ?? 0),
    provision: !isLowerDiskSizePending(state) && isDiskBuildBelowCap(state, caps),
  }
}

// How many more (fractional) passes toward `size`'s CURRENTLY in-progress disk an active
// foundryResetCaps replay is still entitled to fund — Infinity (unrestricted) unless this exact
// size is at the boundary between a fully pre-earned run of completed disks and a NEXT disk that
// was only partially paid before the reset (the same "matched exactly" case isDiskBuildBelowCap
// treats specially above). A whole earlier disk still owed (built < cap) is unrestricted. Consumed
// by tickQueuedDiskBuild (caps the draw) and normalizePoolMemoryCapacity (load-time re-arm).
const getDiskReplayPassAllowance = (state, size) => {
  const caps = state.intro?.foundryResetCaps
  if (!caps) return Infinity
  const built = state.intro?.disksBuiltTotal?.[size] ?? 0
  const diskCap = caps.disksBuiltTotal?.[String(size)] ?? caps.disksBuiltTotal?.[size] ?? 0
  if (built !== diskCap) return Infinity
  const passesCollected = getDiskProvisionPassesCollected(state, size)
  const passesCap = caps.diskProvisionPasses?.[String(size)] ?? caps.diskProvisionPasses?.[size] ?? 0
  return Math.max(0, passesCap - passesCollected)
}

// Convenience auto-clicker after Reformat or Reboot: while foundryResetCaps is set, press Combine,
// Provision Disk, and Upgrade Data Stream whenever their normal turn gates allow — capped at the
// pre-reset highs. Same-reference no-op when
// caps are inactive or nothing is eligible. Called from tickGame after Disk auto-fill.
export const tickFoundryResetConvenience = state => {
  const caps = state.intro?.foundryResetCaps
  if (!caps) return state

  let next = state
  let changed = false

  if (caps.byteCreated && !next.intro.byteCreated) {
    const combined = combineIntroByte(next)
    if (combined !== next) {
      next = combined
      changed = true
    }
  }

  // Sizes below the newest unlocked one are re-provisioned (one buffer fill per disk, no provisioning cost) by tickAutoProvisionLowerDiskSizes —
  // the paid replay must not also fund them (it would bank passes the free loop then ignores).
  if (!isLowerDiskSizePending(next) && isDiskBuildBelowCap(next, caps)) {
    // The replay just arms the ordinary timed build, marked replay-owned so tickQueuedDiskBuild stops at the
    // pre-reset high-water mark (getDiskReplayPassAllowance) instead of running past it.
    const armed = provisionDisk(next)
    if (armed !== next) {
      next = armed.intro?.diskBuildQueued ? { ...armed, intro: { ...armed.intro, diskBuildQueuedByReplay: true } } : armed
      changed = true
    }
  }

  // Capacity and Speed upgrades replay up to their prior highs through the ordinary progress-bar mechanism
  // (queueIntroCapacityUpgrade / queueIntroSpeedUpgrade), one at a time, so tickCapacityUpgradeDrain /
  // tickSpeedUpgradeDrain pay for them from the Data Stream exactly like a manual click. Speed is
  // PRIORITISED: while a pending Speed upgrade is armable (the doubled basis still fits within Capacity — which
  // also makes it the cheaper of the two, its cost being the basis) it goes first; Capacity is only chosen once
  // Speed has reached the "needs Capacity" state (or has nothing pending), so increasing-cost order holds.
  if (!next.intro?.capacityUpgradeQueued && !next.intro?.speedUpgradeQueued) {
    const speedPending = !isBitrateSyncedToCapacity(next.intro) &&
      (caps.speedCapacity ?? caps.capacity ?? 0) > (next.intro?.speedCapacity ?? next.intro?.capacity ?? 0)
    const capacityPending = (caps.capacity ?? 0) > (next.intro?.capacity ?? 0)
    let queued = next
    if (speedPending) queued = queueIntroSpeedUpgrade(next)
    if (queued === next && capacityPending) queued = queueIntroCapacityUpgrade(next)
    if (queued !== next) {
      next = queued
      changed = true
    }
  }

  // Lake Capacity and any reset Booster purchases replay up to their prior highs. Boosters
  // are bought before a capacity upgrade, since the upgrade empties the lake.
  for (const [tierKey, lakeCaps] of Object.entries(caps.lakes ?? {})) {
    const tierIndex = Number(tierKey)
    if ((getDataLakeTier(next, tierIndex)?.purchased ?? 0) < (lakeCaps.purchased ?? 0) &&
        isBoosterPurchaseAvailable(next, tierIndex)) {
      const bought = buyBooster(tierIndex, (lakeCaps.purchased ?? 0) - (getDataLakeTier(next, tierIndex)?.purchased ?? 0))(next)
      if (bought !== next) {
        next = bought
        changed = true
      }
    }
    // The upgrade empties the lake, so it waits until the Booster target is met, the entity is at its cap
    // (no more Boosters can be bought), or until the next Booster costs more than the lake can hold (so the upgrade is what unblocks it).
    const boostersDone = (getDataLakeTier(next, tierIndex)?.purchased ?? 0) >= (lakeCaps.purchased ?? 0) ||
      isBoosterEntityAtCap(next, tierIndex) ||
      getBoosterPurchaseCost(tierIndex)(next) > getDataLakeCapacity(next, tierIndex)
    if (boostersDone && getDataLakeCapacityLevel(next, tierIndex) < (lakeCaps.capacityLevel ?? 0)) {
      const doubled = doubleDataLakeCapacity(tierIndex)(next)
      if (doubled !== next) {
        next = doubled
        changed = true
      }
    }
  }

  return changed ? next : state
}

// Reformat resets and replays the Foundry and Auto-charge-enabled Power tiers. Manual tiers
// keep their held units and purchase counters, so their lakes must fund the actual next Cell.
const resetByteFoundryCore = state => {
  const initialIntro = createInitialGameState().intro
  const prev = state.intro ?? {}
  const foundryResetCaps = mergeFoundryUpgradeCaps(prev.foundryResetCaps, captureFoundryUpgradeCaps(prev))
  const dataLakes = { ...initialIntro.dataLakes }
  const resetsTier = tierIndex => isComputeEntityAutoMergeUnlocked(state, tierIndex)
  for (const [tierKey, lake] of Object.entries(dataLakes)) {
    const prior = prev.dataLakes?.[tierKey]
    const resets = resetsTier(Number(tierKey))
    const purchased = resets ? 0 : (prior?.purchased ?? 0)
    dataLakes[tierKey] = { ...lake, boosterAuto: prior?.boosterAuto ?? false, purchased }
    // A manual Power tier keeps its cost and never replays cheaper Cells, including when
    // the lake itself has auto-buy or a legacy Reformat recorded an older purchase target.
    if (!resets && foundryResetCaps.lakes[tierKey]) foundryResetCaps.lakes[tierKey].purchased = purchased
  }
  const powerFields = [
    ...COMPUTE_BOOST_TIER_FIELDS.filter((_, index) => !resetsTier(index + 1)),
    ...COMPUTE_MERGE_BOUNDARIES.map(({ autoFlagField }) => autoFlagField),
    'computeCoresEverEarned', 'computeMergePageUnlocked', 'chargerUnlockProgress',
    'computeAutoBoostType', 'computeAutoBoostEnabled',
  ]
  const power = Object.fromEntries(powerFields.map(field => [field, prev[field] ?? initialIntro[field]]))
  // Also canonicalizes any legacy, single-lane boost before the old intro is discarded.
  const computeBoosts = Object.fromEntries(
    getComputeBoostLanes(prev).map(({ type, queue, remainingSeconds }) => [type, { queue, remainingSeconds }]),
  )

  return {
    ...state,
    intro: {
      ...initialIntro,
      ...power,
      computeBoosts,
      dataLakes,
      mainGameUnlocked: prev.mainGameUnlocked === true,
      foundryResetCaps,
      foundrySpeedSelection: prev.foundrySpeedSelection ?? null,
      poolFoundrySpeedSelections: prev.poolFoundrySpeedSelections ?? {},
      foundrySpeedSavedAtMs: prev.foundrySpeedSavedAtMs ?? null,
      foundrySpeedPracticeScope: prev.foundrySpeedPracticeScope ?? null,
      // Unlocked disk sizes (and so the speed exponent) survive a Foundry reset.
      unlockedDiskSteps: getUnlockedDiskSteps(prev),
      poolExponentBonuses: { ...(prev.poolExponentBonuses ?? {}) },
      bitrateGainLevel: prev.bitrateGainLevel,
    },
  }
}

// Only cycle-local state is paused. Career rewards, settings and shared Foundry
// inventory stay live, so restoring cannot undo a purchase or a Challenge win.
const PAUSED_FACTORY_FIELDS = [
  'resources', 'owned', 'purchased', 'purchaseLevels', 'purchaseLevelProgress',
  'tickspeedLevels', 'tierProductionAccumulators', 'autobuyerAttemptBudgets',
  'automationAttemptBudgets', 'tierTickspeedAttemptBudgets', 'autoPurgeAttemptBudget', 'computeFlopsAutobuyerAttemptBudgets',
  'lastTierLevelCreditTimer', 'accelerateBoughtThisCycle', 'overclockFastCapExceeded',
  'manualPurchaseThisCycle', 'globalTickspeedMultiplier', 'scaleUpCount', 'scaleUpTierCounts',
  'scaleUpTargetTierIndex', 'overclockLastClaimCompletedLevels', 'lastTierXpConsumed', 'everUnlockedTierIds',
]
const PAUSED_PURGE_FIELDS = ['xp', 'highestMilestone', 'cycleSeconds', 'remindMeLaterWait']
const pickFactoryFields = (source, fields) => Object.fromEntries(fields
  .filter(key => Object.hasOwn(source ?? {}, key)).map(key => [key, source[key]]))
const snapshotComputeBoosts = intro => Object.fromEntries(getComputeBoostLanes(intro)
  .map(({ type, queue, remainingSeconds }) => [type, { queue, remainingSeconds }]))
const capturePausedFactory = (state, challengeId) => ({
  challengeId,
  factory: pickFactoryFields(state, PAUSED_FACTORY_FIELDS),
  purge: pickFactoryFields(state.purge, PAUSED_PURGE_FIELDS),
  dividendCycleSeconds: state.purge.dividend?.cycleSeconds ?? null,
  cumulativeBoost: state.computeFlops?.cumulativeBoost ?? {},
  computeBoosts: snapshotComputeBoosts(state.intro),
})

export const normalizePausedFactory = (paused, challengeId) => {
  const isRecord = value => value && typeof value === 'object' && !Array.isArray(value)
  const validNumber = value => Number.isFinite(value) && value >= 0
  if (!isChallengeLive(challengeId) || paused?.challengeId !== challengeId ||
      !isRecord(paused.factory?.resources) || !validNumber(paused.factory.resources[MONEY_ID]) ||
      !isRecord(paused.factory.owned) || !isRecord(paused.purge)) return null
  const defaults = createInitialGameState()
  defaults.overclockFastCapExceeded = normalizeOverclockFastCap(paused.factory)
  const readField = (value, fallback) => {
    if (typeof fallback === 'boolean') return typeof value === 'boolean' ? value : fallback
    if (fallback === null) return validNumber(value) ? value : null
    if (typeof fallback === 'number') return validNumber(value) ? value : fallback
    return Object.fromEntries(Object.entries(fallback).map(([key, item]) => [key, readField(value?.[key], item)]))
  }
  return {
    challengeId,
    factory: Object.fromEntries(PAUSED_FACTORY_FIELDS.map(key => [key, readField(paused.factory[key], defaults[key])])),
    purge: {
      xp: readField(paused.purge.xp, defaults.purge.xp),
      highestMilestone: readField(paused.purge.highestMilestone, defaults.purge.highestMilestone),
      cycleSeconds: readField(paused.purge.cycleSeconds, defaults.purge.cycleSeconds),
      remindMeLaterWait: null, // A continuous wait never resumes across app launches.
    },
    dividendCycleSeconds: readField(paused.dividendCycleSeconds, null),
    cumulativeBoost: readField(paused.cumulativeBoost, defaults.computeFlops.cumulativeBoost),
    computeBoosts: Object.fromEntries(getComputeBoostLanes({ computeBoosts: paused.computeBoosts })
      .filter(({ queue, remainingSeconds }) => queue.length <= COMPUTE_BOOST_MAX_STACKS
        && queue.every(isValidComputeBoostTier) && validNumber(remainingSeconds))
      .map(({ type, queue, remainingSeconds }) => [type, { queue, remainingSeconds }])),
  }
}

const resumePausedFactory = (state, result) => {
  const paused = state.challenges.pausedFactory
  // An earlier release could have entered a Challenge before checkpoints existed.
  if (!paused) return startFactoryLadder(result, state)
  return {
    ...result,
    ...paused.factory,
    purge: {
      ...result.purge, ...paused.purge,
      dividend: { ...result.purge.dividend, cycleSeconds: paused.dividendCycleSeconds },
    },
    computeFlops: { ...result.computeFlops, cumulativeBoost: paused.cumulativeBoost },
    intro: {
      ...result.intro,
      computeBoosts: paused.computeBoosts,
    },
  }
}

// Purge goal reached: an ordinary Purge, except that a challenge run (epic #1037) records its completion
// and best time and clears the active challenge — and a REPEAT completion resets the Factory cycle
// without awarding PP or counting as a Purge.
const purgeGameCore = state => {
  if (clampNonNegative(state.resources[MONEY_ID]) < getPurgeGoalBits(state)) return state

  const challenge = getActiveChallenge(state)
  if (!challenge) return startFactoryLadder(resetFactoryCycle(state, true), state)

  const alreadyCompleted = isChallengeCompleted(state, challenge.id)
  const elapsed = clampNonNegative(state.challenges.activeSeconds)
  const previousBest = state.challenges.bestSeconds?.[challenge.id]
  const reset = resetFactoryCycle(state, !alreadyCompleted)
  return resumePausedFactory(state, {
    ...reset,
    challenges: {
      ...state.challenges,
      active: null,
      pausedFactory: null,
      activeSeconds: 0,
      run: createChallengeRun(),
      completed: { ...state.challenges.completed, [challenge.id]: true },
      bestSeconds: {
        ...state.challenges.bestSeconds,
        [challenge.id]: previousBest === undefined ? elapsed : Math.min(previousBest, elapsed),
      },
    },
  })
}

// Start an independent Factory cycle while freezing the interrupted Purge.
export const enterChallenge = id => state => {
  if (!isChallengeLive(id) || getActiveChallenge(state) || !isChallengeUnlocked(state, id)) return state
  const challenges = { ...createInitialGameState().challenges, ...state.challenges }
  return detectAchievements({
    ...resetFactoryCycle(state, false),
    challenges: { ...challenges, active: id, activeSeconds: 0, enteredCount: challenges.enteredCount + 1, run: createChallengeRun(), pausedFactory: capturePausedFactory(state, id) },
  })
}

// Leaving discards only the Challenge cycle; the ordinary Factory resumes without a reward.
export const exitChallenge = state => {
  if (!getActiveChallenge(state)) return state
  return detectAchievements(resumePausedFactory(state, {
    ...resetFactoryCycle(state, false),
    challenges: { ...state.challenges, active: null, activeSeconds: 0, exitedCount: state.challenges.exitedCount + 1, run: createChallengeRun(), pausedFactory: null },
  }))
}

// Settings → Danger zone: restart the current Purge from scratch — the Factory-cycle reset with no PP, no Purge
// count and no System-log entry. An active challenge stays active with its run and timer restarted. Same state
// reference before the main game is unlocked or while production is frozen (Purge instead).
export const restartPurge = state => {
  if (!state.intro?.mainGameUnlocked || isProductionFrozen(state)) return state
  const reset = clearPurgeWait(startFactoryLadder(resetFactoryCycle(state, false), state))
  if (!getActiveChallenge(state)) return reset
  return { ...reset, challenges: { ...state.challenges, activeSeconds: 0, run: createChallengeRun() } }
}

// The Factory-cycle reset shared by Purge and challenge enter/exit/repeat completion. `awardPurge`
// false = no PP, no Purge count, no System-log entry.
const resetFactoryCycle = (state, awardPurge) => {
  const doublePpLevel = state.prestigeDoublePpLevel ?? 0
  const unboundedUnlocked = isOverflowModeUnlocked(state)
  const pointsAwarded = awardPurge ? getPrestigePointsAwarded(state.resources[MONEY_ID], doublePpLevel, unboundedUnlocked) : 0
  const initial = createInitialGameState()
  const nextPurgeNumber = state.purge.count + (awardPurge ? 1 : 0)
  const museumEntry = {
    id: `p${nextPurgeNumber}-${Date.now()}`,
    at: Date.now(),
    purgeNumber: nextPurgeNumber,
    pointsAwarded,
    moneyBits: clampNonNegative(state.resources[MONEY_ID]),
  }
  const previousMuseum = state.prestigeMuseum ?? initial.prestigeMuseum
  const nextHistory = (awardPurge ? [museumEntry, ...(previousMuseum.history ?? [])] : (previousMuseum.history ?? [])).slice(0, MUSEUM_HISTORY_CAP)
  const nextHistoryIds = new Set(nextHistory.map(entry => entry.id))
  const nextPinnedIds = (previousMuseum.pinnedIds ?? []).filter(id => nextHistoryIds.has(id))
  // applyAutobuyerMilestones runs last, against the freshly-incremented purge.count below —
  // it's what actually unlocks the next tier's autobuyer/tier-tickspeed-autobuyer the instant this
  // prestige crosses their milestone (see getAutobuyerUnlockMilestone/
  // getTierTickspeedAutobuyerMilestone), on top of whatever autobuyers/tierTickspeedAutobuyer were
  // already carried over unchanged below.
  return applyAutobuyerMilestones({
    ...initial,
    challenges: state.challenges ?? initial.challenges,
    achievements: state.achievements ?? initial.achievements,
    guides: isScaleUpRevealed(state)
      ? { ...(latchAccelerateReveal(state).guides ?? initial.guides), scaleUpRevealed: true }
      : latchAccelerateReveal(state).guides ?? initial.guides,
    daily: state.daily ?? initial.daily,
    hackathon: state.hackathon ?? initial.hackathon,
    prestigeMuseum: {
      history: nextHistory,
      pinnedIds: nextPinnedIds,
    },
    // The Data Stream balance (bits) is KEPT through every real Prestige (see below). mainGameUnlocked is now PERMANENT (see latchMainGameUnlocked) — once the main game has
    // ever been revealed, a real Prestige never re-gates it: Factory stays reachable from the
    // instant this prestige resolves, with no mandatory Byte Foundry replay. The Byte generator
    // itself and every upgrade to it — capacity/byteCreated — are likewise
    // PERMANENT and carried over from state, exactly like an unlocked autobuyer, so a cycle that
    // still needs the gate (the very first one, before mainGameUnlocked has ever latched) reopens
    // with whatever production strength was already built rather than from scratch.
    // scaleUpGame/overclockGame (below) are intra-cycle soft resets, not new cycles, and still
    // carry the whole intro object through untouched either way.
    intro: {
      ...initial.intro,
      // Falls back to initial.intro's own fresh values (rather than throwing) for a state that
      // predates the intro field entirely — same defensive posture as autobuyers/etc. below.
      mainGameUnlocked: state.intro?.mainGameUnlocked ?? initial.intro.mainGameUnlocked,
      capacity: state.intro?.capacity ?? initial.intro.capacity,
      byteCreated: state.intro?.byteCreated ?? initial.intro.byteCreated,
      // Factory resets preserve Staging and the last speed adjustment.
      foundrySpeedSelection: state.intro?.foundrySpeedSelection ?? null,
      poolFoundrySpeedSelections: state.intro?.poolFoundrySpeedSelections ?? {},
      foundrySpeedSavedAtMs: state.intro?.foundrySpeedSavedAtMs ?? null,
      foundrySpeedPracticeScope: state.intro?.foundrySpeedPracticeScope ?? null,
      // The Data Stream balance survives a Factory-cycle reset (Purge / challenge enter/exit) — Prestige never empties it.
      bits: state.intro?.bits ?? initial.intro.bits,
      bitsRemainder: state.intro?.bitsRemainder ?? 0,
      byteCreditRemainder: state.intro?.byteCreditRemainder ?? 0,
      // Convenience caps from resetByteFoundry — permanent across Prestige so auto-replay keeps
      // working after a real Prestige cycle; cleared only by a full save Reset.
      foundryResetCaps: state.intro?.foundryResetCaps ?? initial.intro.foundryResetCaps,
      // The two earned Compact Pool exponent upgrades per pool persist through Purge and
      // every Factory-cycle reset, just like the earned achievement badges.
      poolExponentBonuses: { ...(state.intro?.poolExponentBonuses ?? {}) },
      bitrateGainLevel: state.intro ? state.intro.bitrateGainLevel : initial.intro.bitrateGainLevel,
      // Disks (full or empty), each array's own cache, any in-progress build, and the cumulative
      // build ladder are just as permanent as the Byte generator itself above — "never lost," not
      // part of this cycle's reset. A disk already FULL when Prestige fires stays full, its
      // contents intact and the Data Stream balance is kept too — this is what lets banked-up
      // Storage give a new cycle a head start: the smallest size's own fixed corresponding tier is
      // tier01, whose fresh post-Prestige level 1 is exactly that size's required level, so it's
      // immediately pull-eligible again (see tickDiskPull).
      disks: state.intro?.disks ?? initial.intro.disks,
      disksBuiltTotal: state.intro?.disksBuiltTotal ?? initial.intro.disksBuiltTotal,
      diskCache: state.intro?.diskCache ?? initial.intro.diskCache,
      diskBuild: state.intro?.diskBuild ?? initial.intro.diskBuild,
      // Passes already paid toward the current ladder offer (see provisionDisk) are just as
      // permanent as diskBuild itself above — a partially-funded disk keeps its progress through a
      // real Prestige rather than losing paid-in installments.
      diskProvisionPasses: state.intro?.diskProvisionPasses ?? initial.intro.diskProvisionPasses,
      // An armed "queue next build" (see queueDiskBuild) survives a real Prestige too — same
      // permanence as the disk state it's arming.
      diskBuildQueued: state.intro?.diskBuildQueued ?? initial.intro.diskBuildQueued,
      diskBuildQueuedByReplay: state.intro?.diskBuildQueuedByReplay ?? initial.intro.diskBuildQueuedByReplay,
      // An armed Upgrade Data Stream is the player's explicit intent — it carries through, like
      // diskBuildQueued, and keeps filling its bar.
      capacityUpgradeQueued: state.intro?.capacityUpgradeQueued ?? initial.intro.capacityUpgradeQueued,
      capacityUpgradeProgress: state.intro?.capacityUpgradeProgress ?? initial.intro.capacityUpgradeProgress,
      speedCapacity: state.intro?.speedCapacity,
      unlockedDiskSteps: getUnlockedDiskSteps(state.intro),
      speedUpgradeQueued: state.intro?.speedUpgradeQueued ?? initial.intro.speedUpgradeQueued,
      speedUpgradeProgress: state.intro?.speedUpgradeProgress ?? initial.intro.speedUpgradeProgress,
      poolBuffers: state.intro?.poolBuffers ?? initial.intro.poolBuffers,
      // Lower-size disk reprovisioning has already spent these bits from Staging.
      lowerRebuild: state.intro?.lowerRebuild ?? initial.intro.lowerRebuild,
      // In-flight cache transfers are just as permanent as the Disks/build state they operate on
      // above (diskBuild already was) — a real Prestige must never affect the Byte Foundry beyond
      // resetting tier01 progress themselves (see docs/DESIGN_HISTORY.md). These two used to
      // reset unconditionally here, which — combined with the write-cache stranding-pause logic
      // freezing a merge whose source becomes stranded — meant any segments already collected into
      // a frozen merge were silently destroyed the next time this fired, with no way back: not
      // liquidated to Bits, not completed into a target disk, just gone. Carrying them over lets a
      // frozen merge's already-collected segments survive indefinitely, and lets a stranded, frozen
      // merge naturally resume once purchase levels reset low enough to un-strand its source again.
      diskReadCacheFlush: state.intro?.diskReadCacheFlush ?? initial.intro.diskReadCacheFlush,
      diskWriteCache: state.intro?.diskWriteCache ?? initial.intro.diskWriteCache,
      // Data Lakes (deposits / purchased Boosters / in-flight transfers / capacityLevel) are just
      // as permanent as Disks above — prepaid lake stock and capacity doublings survive a real
      // Prestige so a new cycle keeps its Booster funding path. Era ascension still resets them
      // with the rest of the Foundry (see buildEraIntroReset).
      dataLakes: state.intro?.dataLakes ?? initial.intro.dataLakes,
      poolResetCount: state.intro?.poolResetCount ?? initial.intro.poolResetCount,
      poolResetRebuildingCount: state.intro?.poolResetRebuildingCount ?? initial.intro.poolResetRebuildingCount,
      poolFlushRecovery: state.intro?.poolFlushRecovery ?? initial.intro.poolFlushRecovery,
      // Every compute-ladder entity (Core through Megacomputer), and the ComputePage reveal latch,
      // are just as permanent as the Byte generator/Storage above — carried over unchanged, never
      // wiped by a real Prestige.
      computeCores: state.intro?.computeCores ?? initial.intro.computeCores,
      computeCoresEverEarned: state.intro?.computeCoresEverEarned ?? initial.intro.computeCoresEverEarned,
      computeNodes: state.intro?.computeNodes ?? initial.intro.computeNodes,
      computeClusters: state.intro?.computeClusters ?? initial.intro.computeClusters,
      computeNetworks: state.intro?.computeNetworks ?? initial.intro.computeNetworks,
      computeGrids: state.intro?.computeGrids ?? initial.intro.computeGrids,
      computeFabrics: state.intro?.computeFabrics ?? initial.intro.computeFabrics,
      computeClouds: state.intro?.computeClouds ?? initial.intro.computeClouds,
      computeDatacenters: state.intro?.computeDatacenters ?? initial.intro.computeDatacenters,
      computeSupercomputers: state.intro?.computeSupercomputers ?? initial.intro.computeSupercomputers,
      computeMegacomputers: state.intro?.computeMegacomputers ?? initial.intro.computeMegacomputers,
      computeMergePageUnlocked: state.intro?.computeMergePageUnlocked ?? initial.intro.computeMergePageUnlocked,
      // The auto-merge unlock flags (see issue #316) are one-time, irreversible purchases just
      // like the compute-ladder entities and reveal latch above — carried through a real Prestige
      // unchanged, never re-locked.
      chargerUnlockProgress: { ...(state.intro?.chargerUnlockProgress ?? {}) },
      autoMergeCoresIntoNode: state.intro?.autoMergeCoresIntoNode ?? initial.intro.autoMergeCoresIntoNode,
      autoMergeNodesIntoCluster: state.intro?.autoMergeNodesIntoCluster ?? initial.intro.autoMergeNodesIntoCluster,
      autoMergeClustersIntoNetwork: state.intro?.autoMergeClustersIntoNetwork ?? initial.intro.autoMergeClustersIntoNetwork,
      autoMergeNetworksIntoGrid: state.intro?.autoMergeNetworksIntoGrid ?? initial.intro.autoMergeNetworksIntoGrid,
      autoMergeGridsIntoFabric: state.intro?.autoMergeGridsIntoFabric ?? initial.intro.autoMergeGridsIntoFabric,
      autoMergeFabricsIntoCloud: state.intro?.autoMergeFabricsIntoCloud ?? initial.intro.autoMergeFabricsIntoCloud,
      autoMergeCloudsIntoDatacenter: state.intro?.autoMergeCloudsIntoDatacenter ?? initial.intro.autoMergeCloudsIntoDatacenter,
      autoMergeDatacentersIntoSupercomputer: state.intro?.autoMergeDatacentersIntoSupercomputer ?? initial.intro.autoMergeDatacentersIntoSupercomputer,
      autoMergeSupercomputersIntoMegacomputer: state.intro?.autoMergeSupercomputersIntoMegacomputer ?? initial.intro.autoMergeSupercomputersIntoMegacomputer,
      // Spend-reward preset and the Auto Boost switch are permanent Compute QoL (see applyLoginAutoBoost) — carried
      // through Prestige unchanged. Active boost fields below still reset every cycle.
      computeAutoBoostType: state.intro?.computeAutoBoostType ?? initial.intro.computeAutoBoostType,
      computeAutoBoostEnabled: state.intro?.computeAutoBoostEnabled ?? initial.intro.computeAutoBoostEnabled,
      // Any reserve merge already in flight when Prestige fires (see issue #321) represents tokens
      // already committed/spent out of the normal slots — carried through PERMANENT, same as the
      // compute-ladder entities/auto-merge flags above, so it keeps counting down across the
      // cycle boundary instead of losing the committed tokens.
      computeCoresMergeRemainingSeconds: state.intro?.computeCoresMergeRemainingSeconds ?? initial.intro.computeCoresMergeRemainingSeconds,
      computeNodesMergeRemainingSeconds: state.intro?.computeNodesMergeRemainingSeconds ?? initial.intro.computeNodesMergeRemainingSeconds,
      computeClustersMergeRemainingSeconds: state.intro?.computeClustersMergeRemainingSeconds ?? initial.intro.computeClustersMergeRemainingSeconds,
      computeNetworksMergeRemainingSeconds: state.intro?.computeNetworksMergeRemainingSeconds ?? initial.intro.computeNetworksMergeRemainingSeconds,
      computeGridsMergeRemainingSeconds: state.intro?.computeGridsMergeRemainingSeconds ?? initial.intro.computeGridsMergeRemainingSeconds,
      computeFabricsMergeRemainingSeconds: state.intro?.computeFabricsMergeRemainingSeconds ?? initial.intro.computeFabricsMergeRemainingSeconds,
      computeCloudsMergeRemainingSeconds: state.intro?.computeCloudsMergeRemainingSeconds ?? initial.intro.computeCloudsMergeRemainingSeconds,
      computeDatacentersMergeRemainingSeconds: state.intro?.computeDatacentersMergeRemainingSeconds ?? initial.intro.computeDatacentersMergeRemainingSeconds,
      computeSupercomputersMergeRemainingSeconds: state.intro?.computeSupercomputersMergeRemainingSeconds ?? initial.intro.computeSupercomputersMergeRemainingSeconds,
      // Paid lanes and queued entries continue through ordinary manual or automatic Purges.
      // A Challenge uses its own lanes and cannot overwrite the paused Factory queue.
      computeBoosts: awardPurge && !isIsolatedFactoryRun(state) ? snapshotComputeBoosts(state.intro) : {},
    },
    autobuyers: state.autobuyers ?? initial.autobuyers,
    // Same permanence as the four global automations' own "enabled" flags below — a paused
    // preference should survive a Prestige exactly like the autobuyer unlock itself does (see
    // setAutobuyerEnabled/setTierTickspeedAutobuyerEnabled).
    autobuyersEnabled: state.autobuyersEnabled ?? initial.autobuyersEnabled,
    autobuyerIntervalLevels: state.autobuyerIntervalLevels ?? initial.autobuyerIntervalLevels,
    automationIntervalLevels: state.automationIntervalLevels ?? initial.automationIntervalLevels,
    tierTickspeedIntervalLevels: state.tierTickspeedIntervalLevels ?? initial.tierTickspeedIntervalLevels,
    tierTickspeedAutobuyer: state.tierTickspeedAutobuyer ?? initial.tierTickspeedAutobuyer,
    tierTickspeedAutobuyerEnabled: state.tierTickspeedAutobuyerEnabled ?? initial.tierTickspeedAutobuyerEnabled,
    autoPurge: state.autoPurge ?? initial.autoPurge,
    // The four automations' "enabled" (pause/resume) flags are just as permanent as their parent
    // "unlocked" flags above — a paused preference should survive a Prestige exactly like the
    // purchase itself does (see setAutoPurgeEnabled/setAutoScaleUpEnabled/
    // setAutoGlobalTickspeedEnabled).
    autoPurgeEnabled: state.autoPurgeEnabled ?? initial.autoPurgeEnabled,
    autoPurgeSettings: state.autoPurgeSettings ?? initial.autoPurgeSettings,
    prestigeDoublePpLevel: state.prestigeDoublePpLevel ?? initial.prestigeDoublePpLevel,
    autoScaleUp: state.autoScaleUp ?? initial.autoScaleUp,
    autoScaleUpEnabled: state.autoScaleUpEnabled ?? initial.autoScaleUpEnabled,
    autoXpTickspeed: state.autoXpTickspeed ?? initial.autoXpTickspeed,
    autoXpTickspeedEnabled: state.autoXpTickspeedEnabled ?? initial.autoXpTickspeedEnabled,
    autoOverclock: state.autoOverclock ?? initial.autoOverclock,
    autoOverclockEnabled: state.autoOverclockEnabled ?? initial.autoOverclockEnabled,
    computeAutoChargeEnabled: state.computeAutoChargeEnabled ?? initial.computeAutoChargeEnabled,
    computeAutoBoostUnlocked: state.computeAutoBoostUnlocked ?? initial.computeAutoBoostUnlocked,
    playtimeBonusUnlocked: state.playtimeBonusUnlocked ?? initial.playtimeBonusUnlocked,
    buyMaxUnlocked: state.buyMaxUnlocked ?? initial.buyMaxUnlocked,
    sleepModeCapLevel: state.sleepModeCapLevel ?? initial.sleepModeCapLevel,
    cacheWarmUnlocked: state.cacheWarmUnlocked ?? initial.cacheWarmUnlocked,
    autobuyerJumpStartUnlocked: state.autobuyerJumpStartUnlocked === true,
    scaleUpHeadStartLevel: getScaleUpHeadStartLevel(state),
    factoryTuning: normalizeFactoryTuning(state),
    prestigeSpeedBonusUnlocked: state.prestigeSpeedBonusUnlocked ?? initial.prestigeSpeedBonusUnlocked,
    speedBonusGrandfathered: state.speedBonusGrandfathered ?? initial.speedBonusGrandfathered,
    activePlaySeconds: state.activePlaySeconds ?? initial.activePlaySeconds,
    autoGlobalTickspeed: state.autoGlobalTickspeed ?? initial.autoGlobalTickspeed,
    autoGlobalTickspeedEnabled: state.autoGlobalTickspeedEnabled ?? initial.autoGlobalTickspeedEnabled,
    // scaleUpCount/scaleUpTierCounts are NOT carried over here — both reset through ...initial, so
    // The next run separately starts at the purchased head-start level, if any. autoScaleUp is unaffected — it
    // still carries over permanently above, so it can pick up from the new starting point.
    // overclockLastClaimCompletedLevels (the Overclock level) is likewise NOT carried over — same
    // reasoning as scaleUpCount above, one reset tier higher: a real Prestige is bigger than
    // Overclock too, so it is rebuilt from scratch each Prestige cycle.
    // lastTierXpConsumed is NOT carried over — it resets to 0 (initial.lastTierXpConsumed) along
    // with purge.xp below, since it's funded by spending XP, a run-scoped currency now.
    // everUnlockedTierIds is deliberately NOT carried over here either — unlike every permanent
    // flag above, it resets to the fresh initial default (only the first tier true) same as
    // owned/purchased, so a real Prestige/Scale Up still relocks every tier beyond the first
    // exactly like before this flag existed (see isTierUnlocked) — this flag only exists to stop
    // consumeXpForLastTierTickspeed's narrower owned-only reset from relocking tiers, not to
    // change what a full Prestige/Scale Up reset does.
    // Era ascension progress (era count, banked Eons, purchased hyperscalers, Eon upgrade levels)
    // is permanent meta-progression above even a real Prestige (see eraGame) — an ordinary Prestige
    // must not wipe it either, same as scaleUpGame/overclockGame already carry it (see #626).
    era: state.era ?? initial.era,
    eons: state.eons ?? initial.eons,
    hyperscalerCount: state.hyperscalerCount ?? initial.hyperscalerCount,
    eonsUpgrades: state.eonsUpgrades ?? initial.eonsUpgrades,
    // Flops autobuyer unlock flags + pause preference are one-time Era-milestone unlocks, just as
    // permanent as the Era fields above (see eraGame's own identical treatment) — only the
    // in-flight attempt budget below is run-scoped and resets.
    computeFlopsAutobuyers: state.computeFlopsAutobuyers ?? initial.computeFlopsAutobuyers,
    computeFlopsAutobuyersEnabled: state.computeFlopsAutobuyersEnabled ?? initial.computeFlopsAutobuyersEnabled,
    computeFlops: {
      pageUnlocked: Boolean(state.computeFlops?.pageUnlocked)
        || clampNonNegative(state.purge.points) + pointsAwarded >= COMPUTE_FLOPS_REVEAL_PP,
      owned: state.computeFlops?.owned ?? initial.computeFlops.owned,
      cumulativeBoost: initial.computeFlops.cumulativeBoost,
    },
    purge: {
      ...initial.purge,
      points: clampNonNegative(state.purge.points) + pointsAwarded,
      count: nextPurgeNumber,
      unboundedUnlocked,
      highestAward: Math.max(clampNonNegative(state.purge.highestAward ?? 0), pointsAwarded),
      dividend: { ...(state.purge.dividend ?? initial.purge.dividend), cycleSeconds: 0 },
    },
  })
}

// Pin a Prestige museum history entry (Supporter UI). No-op if missing, already pinned, or at cap.
export const pinMuseumEntry = entryId => state => {
  const museum = state.prestigeMuseum ?? { history: [], pinnedIds: [] }
  if (!(museum.history ?? []).some(entry => entry.id === entryId)) return state
  if ((museum.pinnedIds ?? []).includes(entryId)) return state
  if ((museum.pinnedIds ?? []).length >= MUSEUM_PIN_CAP) return state
  return {
    ...state,
    prestigeMuseum: {
      history: museum.history ?? [],
      pinnedIds: [...(museum.pinnedIds ?? []), entryId],
    },
  }
}

export const unpinMuseumEntry = entryId => state => {
  const museum = state.prestigeMuseum ?? { history: [], pinnedIds: [] }
  if (!(museum.pinnedIds ?? []).includes(entryId)) return state
  return {
    ...state,
    prestigeMuseum: {
      history: museum.history ?? [],
      pinnedIds: (museum.pinnedIds ?? []).filter(id => id !== entryId),
    },
  }
}

// A more frequent soft-reset than real Prestige, available well before Money reaches PURGE_THRESHOLD:
// once the current scale-up target tier (see getScaleUpTargetTier) reaches getScaleUpRequirement(state)'s
// target level — level 3 before the final tier, then 3/6/9/… there — resets
// resources/owned/purchased (and every other per-run
// field, including every tier's own tickspeed level, purchase level/progress, and the global
// tickspeed multiplier, both back to not-yet-bought — same reset purgeGame now does) back to a
// fresh game exactly like createInitialGameState, but permanently doubles the current target and
// every earlier tier (see getTierScaleUpMultiplier). The successful claim records its successor in
// `everUnlockedTierIds`; reaching the predecessor threshold alone never records a tier. Autobuyer unlock/
// tierTickspeedAutobuyer/autoPurge/autoScaleUp/autoGlobalTickspeed
// (the *automation toggles*, as opposed to the global tickspeed multiplier's own level) carry over
// unchanged — so if the global tickspeed Autobuyer was already bought, tickGame simply starts
// re-buying the multiplier back up from scratch once Money allows. lastTierXpConsumed resets to 0
// here too, same as purgeGame — the last tier's own owned/purchased count also resets to 0 like
// every other tier's, so the XP-funded mechanic (see isLastTierTickspeedXpUnlocked's live
// owned-vs-block-size check) is doubly disengaged: not just inactive until owned is bought back up
// to a full level, but with nothing banked to re-engage with even then, since Scale Up wipes the XP
// investment along with everything else XP-funded. Resetting every tier's level back to 1 also
// resets getPurchaseBlockSize back down to DEFAULT_PURCHASE_BLOCK_SIZE for every tier, undoing any
// in-run growth.
// Existing `everUnlockedTierIds` records are preserved and the successful claim records its target
// plus successor (when one exists). Prestige/Overclock still reset this progression. `scaleUpTargetTierIndex`
// simply increments by 1 unconditionally (see its own comment in createInitialGameState) — no
// separate phase check needed, since getScaleUpRequirement already reads however far past the last
// tier it's climbed directly. Unlike purgeGame, `purge.points`/`count` are passed through
// completely untouched — Scale Up is unrelated to real Prestige or Prestige Points, and doesn't
// award or spend any — but `purge.xp` resets to 0, same as lastTierXpConsumed, since XP is a
// run-scoped currency now. `purge.highestMilestone` (the money-exponent watermark checkMilestones
// grants further XP against) resets to the fresh initial value here too, same as purgeGame
// already did — it must track the reset resources, not the previous run's peak, or a fresh run would
// earn no XP at all until money climbs back past wherever the last run left off (previously an
// asymmetry between the two reset paths — see docs/DESIGN_HISTORY.md). A no-op (returns the same
// state) while frozen (a frozen state is waiting on a real Prestige, not a Scale Up) or before the
// scale-up target tier has reached that cycle's requirement.
// F9 Bit Rot: a soft reset starts a new cycle (Bits fall back to the start amount), so it also restarts the grace period —
// otherwise any Scale Up/Overclock after the grace would hand corruption an instant win.
const restartBitRotGrace = (before, after) =>
  after !== before && hasChallengeEffect(after, 'bitRot') ? withChallengeRun(after, { cycleSeconds: 0 }) : after
// Cache Warm re-applies after every reset that wipes owned tiers (only when the reset actually fired,
// so a refused Scale Up/Overclock still returns the same state reference).
const withCacheWarm = (state, next) => (next === state ? next : applyCacheWarm(next))
const reachedOverclockThisPurge = state => !hasChallengeEffect(state, 'overclockDisabled') && (
  getOverclockLevel(state) !== null ||
  (state.purchaseLevels?.[getEffectiveLastTier(state).id] ?? 1) - 1 >= getOverclockRequirement(state)
)
// A legacy save cannot prove the counts from completed Overclock stretches.
export const normalizeOverclockFastCap = state => typeof state.overclockFastCapExceeded === 'boolean'
  ? state.overclockFastCapExceeded
  : getOverclockLevel(state) !== null
const withinOverclockFastCap = state => !normalizeOverclockFastCap(state)
  && (state.scaleUpCount ?? 0) <= OVERCLOCK_FAST_SCALE_UP_CAP

const scaleUpAndRecord = (state, recordQuick) => {
  const next = restartBitRotGrace(state, withCacheWarm(state, scaleUpGameCore(state)))
  if (next === state) return state
  const used = recordMissionUse(next, 'scaleUp')
  return recordQuick ? recordQuickScaleUp(state, used) : used
}
export const scaleUpGame = state => scaleUpAndRecord(state, true)
// Auto Scale Up: only manual Scale Ups count toward 'Moore's Law' (an unattended tick has no active-play time between them).
const autoScaleUpGame = state => scaleUpAndRecord(state, false)
// Records when a Scale Up happened (active play seconds, which survive every reset); two within
// MOORES_LAW_WINDOW_SECONDS bump the 'Moore's Law' counter.
const recordQuickScaleUp = (before, after) => {
  if (!ACHIEVEMENTS_FEATURE.enabled) return after
  const now = clampNonNegative(after.activePlaySeconds ?? 0)
  const last = before.achievements?.counters?.lastScaleUpPlaySeconds
  const quick = last != null && now - last <= MOORES_LAW_WINDOW_SECONDS
  const marked = quick ? bumpAchievementCounter(after, 'quickScaleUps', 1, 'max') : after
  return bumpAchievementCounter(marked, 'lastScaleUpPlaySeconds', now, 'set')
}
export const overclockGame = state => {
  const core = overclockGameCore(state)
  if (core === state) return restartBitRotGrace(state, withCacheWarm(state, core))
  const next = { ...restartBitRotGrace(state, startFactoryLadder(core, state)),
    overclockFastCapExceeded: !withinOverclockFastCap(state),
  }
  return detectAchievements(recordOverclockAchievementCounters(state, recordMissionUse(next, 'overclock')))
}

// Shared by actual claims and the paid head start. Only advance ladder progress:
// the head start must not simulate purchases, trigger resets or earn achievements.
const advanceScaleUpProgress = state => {
  const targetTierIndex = getClampedScaleUpTargetTierIndex(state)
  const targetTier = TIER_DEFINITIONS[targetTierIndex]
  const successor = TIER_DEFINITIONS[targetTierIndex + 1]
  return {
    scaleUpCount: (state.scaleUpCount ?? 0) + 1,
    scaleUpTargetTierIndex: clampNonNegative(state.scaleUpTargetTierIndex ?? 0) + 1,
    scaleUpTierCounts: Object.fromEntries(TIER_DEFINITIONS.map((tier, index) => [
      tier.id, (state.scaleUpTierCounts?.[tier.id] ?? 0) + (index <= targetTierIndex ? 1 : 0),
    ])),
    everUnlockedTierIds: {
      [TIER_DEFINITIONS[0].id]: true,
      ...state.everUnlockedTierIds,
      [targetTier.id]: true,
      ...(successor && targetTierIndex + 1 < getEffectiveTierCount(state) ? { [successor.id]: true } : {}),
    },
  }
}

const scaleUpGameCore = state => {
  if (isProductionFrozen(state)) return state
  const targetTier = getScaleUpTargetTier(state)
  const targetTierCompletedLevels = Math.max(0, (state.purchaseLevels?.[targetTier.id] ?? 1) - 1)
  if (targetTierCompletedLevels < getScaleUpRequirement(state)) return state

  const initial = createInitialGameState()
  return {
    ...initial,
    // Unlike purgeGame (which keeps the Data Stream balance and the
    // generator itself and the mainGameUnlocked latch permanent — see there), this is an
    // intra-cycle soft reset and carries the whole intro object through completely untouched,
    // Memory included.
    intro: state.intro ?? initial.intro,
    autobuyers: state.autobuyers ?? initial.autobuyers,
    // Same permanence as purgeGame gives these two "enabled" flags — see there.
    autobuyersEnabled: state.autobuyersEnabled ?? initial.autobuyersEnabled,
    autobuyerIntervalLevels: state.autobuyerIntervalLevels ?? initial.autobuyerIntervalLevels,
    automationIntervalLevels: state.automationIntervalLevels ?? initial.automationIntervalLevels,
    tierTickspeedIntervalLevels: state.tierTickspeedIntervalLevels ?? initial.tierTickspeedIntervalLevels,
    tierTickspeedAutobuyer: state.tierTickspeedAutobuyer ?? initial.tierTickspeedAutobuyer,
    tierTickspeedAutobuyerEnabled: state.tierTickspeedAutobuyerEnabled ?? initial.tierTickspeedAutobuyerEnabled,
    autoPurge: state.autoPurge ?? initial.autoPurge,
    // Same permanence as purgeGame gives these four "enabled" flags above — see there.
    autoPurgeEnabled: state.autoPurgeEnabled ?? initial.autoPurgeEnabled,
    autoPurgeSettings: state.autoPurgeSettings ?? initial.autoPurgeSettings,
    prestigeDoublePpLevel: state.prestigeDoublePpLevel ?? initial.prestigeDoublePpLevel,
    autoScaleUp: state.autoScaleUp ?? initial.autoScaleUp,
    autoScaleUpEnabled: state.autoScaleUpEnabled ?? initial.autoScaleUpEnabled,
    autoXpTickspeed: state.autoXpTickspeed ?? initial.autoXpTickspeed,
    autoXpTickspeedEnabled: state.autoXpTickspeedEnabled ?? initial.autoXpTickspeedEnabled,
    autoOverclock: state.autoOverclock ?? initial.autoOverclock,
    autoOverclockEnabled: state.autoOverclockEnabled ?? initial.autoOverclockEnabled,
    computeAutoChargeEnabled: state.computeAutoChargeEnabled ?? initial.computeAutoChargeEnabled,
    computeAutoBoostUnlocked: state.computeAutoBoostUnlocked ?? initial.computeAutoBoostUnlocked,
    playtimeBonusUnlocked: state.playtimeBonusUnlocked ?? initial.playtimeBonusUnlocked,
    buyMaxUnlocked: state.buyMaxUnlocked ?? initial.buyMaxUnlocked,
    sleepModeCapLevel: state.sleepModeCapLevel ?? initial.sleepModeCapLevel,
    cacheWarmUnlocked: state.cacheWarmUnlocked ?? initial.cacheWarmUnlocked,
    autobuyerJumpStartUnlocked: state.autobuyerJumpStartUnlocked === true,
    scaleUpHeadStartLevel: getScaleUpHeadStartLevel(state),
    factoryTuning: normalizeFactoryTuning(state),
    prestigeSpeedBonusUnlocked: state.prestigeSpeedBonusUnlocked ?? initial.prestigeSpeedBonusUnlocked,
    speedBonusGrandfathered: state.speedBonusGrandfathered ?? initial.speedBonusGrandfathered,
    activePlaySeconds: state.activePlaySeconds ?? initial.activePlaySeconds,
    autoGlobalTickspeed: state.autoGlobalTickspeed ?? initial.autoGlobalTickspeed,
    autoGlobalTickspeedEnabled: state.autoGlobalTickspeedEnabled ?? initial.autoGlobalTickspeedEnabled,
    // lastTierXpConsumed is NOT carried over — it resets to 0 (initial.lastTierXpConsumed) along
    // with purge.xp below.
    ...advanceScaleUpProgress(state),
    overclockFastCapExceeded: normalizeOverclockFastCap(state),
    // Museum is permanent per save — Scale Up must not wipe prestige history/pins.
    prestigeMuseum: state.prestigeMuseum ?? initial.prestigeMuseum,
    // Era ascension progress (era count, banked Eons, purchased hyperscalers, Eon upgrade levels)
    // is permanent meta-progression above even a real Prestige (see eraGame) — an intra-cycle Scale
    // Up must not wipe it either. See issue #626 for the same fields' missing carry-over in
    // purgeGame itself (a separate, pre-existing bug, out of scope here).
    era: state.era ?? initial.era,
    eons: state.eons ?? initial.eons,
    hyperscalerCount: state.hyperscalerCount ?? initial.hyperscalerCount,
    eonsUpgrades: state.eonsUpgrades ?? initial.eonsUpgrades,
    // Flops autobuyer unlock flags + pause preference are one-time Era-milestone unlocks, just as
    // permanent as the Era fields above (see eraGame's own identical treatment) — only the
    // in-flight attempt budget below is run-scoped and resets.
    computeFlopsAutobuyers: state.computeFlopsAutobuyers ?? initial.computeFlopsAutobuyers,
    computeFlopsAutobuyersEnabled: state.computeFlopsAutobuyersEnabled ?? initial.computeFlopsAutobuyersEnabled,
    // Flops Compute owned counts + page unlock are permanent; per-cycle boost resets like Prestige.
    computeFlops: {
      pageUnlocked: Boolean(state.computeFlops?.pageUnlocked),
      owned: state.computeFlops?.owned ?? initial.computeFlops.owned,
      cumulativeBoost: initial.computeFlops.cumulativeBoost,
    },
    challenges: state.challenges ?? initial.challenges,
    achievements: state.achievements ?? initial.achievements,
    guides: latchAccelerateReveal(state).guides ?? initial.guides,
    accelerateBoughtThisCycle: Boolean(state.accelerateBoughtThisCycle),
    manualPurchaseThisCycle: Boolean(state.manualPurchaseThisCycle),
    daily: state.daily ?? initial.daily,
    hackathon: state.hackathon ?? initial.hackathon,
    purge: { ...state.purge, xp: initial.purge.xp, highestMilestone: initial.purge.highestMilestone, remindMeLaterWait: null },
    // overclockLastClaimCompletedLevels (the Overclock level: the completed-level count the previous
    // Overclock was taken at) is carried over unchanged — an ordinary Scale Up is a smaller reset
    // than Overclock and must not touch its bonus or where the next Overclock gate stands; only
    // overclockGame sets it and only a real Prestige resets it.
    // getOverclockLevel also resolves a legacy save's old `overclockCount` so a Scale Up never drops it.
    overclockLastClaimCompletedLevels: getOverclockLevel(state) ?? initial.overclockLastClaimCompletedLevels,
  }
}

// Counters behind the three Overclock step achievements, recorded on each successful claim (`before` is the
// state the claim was made from): the deepest FIRST claim of a Purge cycle, and a claim at
// OVERFLOW_OVERCLOCK_ACHIEVEMENT_LEVEL+ completed
// last-tier levels after DeGoogol.
const recordOverclockAchievementCounters = (before, after) => {
  // Deliberately NO challenge exclusion: using a challenge's modified rules (F6 caps the tier ladder, F21 disables
  // Accelerate, ...) to earn these is a valid strategy — and nothing player-facing may mention or hint at it.
  const completed = Math.max(0, (before.purchaseLevels?.[getEffectiveLastTier(before).id] ?? 1) - 1)
  const counters = { pings: 0, ...after.achievements?.counters }
  const firstOfCycle = getOverclockLevel(before) === null
  const next = { ...counters }
  // Each achievement only counts once the previous one is earned, so a later one is never held without the earlier.
  if (firstOfCycle) next.maxFirstOverclock = Math.max(counters.maxFirstOverclock ?? 0, completed)
  if (isOverflowModeUnlocked(before) && completed >= OVERFLOW_OVERCLOCK_ACHIEVEMENT_LEVEL && isAchievementEarned(before, 'overclockStep2')) next.overflowDeepOverclock = 1
  return { ...after, achievements: { earned: {}, ...after.achievements, counters: next } }
}

// A second, steeper soft-reset than Scale Up (see scaleUpGame above), gated behind the last tier's
// LEVEL reaching getOverclockRequirement(state) — level 5 initially, then getOverclockRequirementStep
// (4, fewer with Overclock step achievements) more than the last claimed level.
// Resets everything scaleUpGame does (every per-run field back to a fresh game, permanent
// automation toggles/flags carried over unchanged) — but where scaleUpGame increments scaleUpCount
// and eligible scaleUpTierCounts entries, overclockGame resets both through the fresh initial state,
// wiping Scale Up's per-tier production multipliers. The Overclock level is set directly to the
// last tier's *current* completed-level count (not accumulated — nothing is banked), so a
// player who claims late (last claimed at 5, last tier now at 8) simply gets level 8. This is
// always at least the current Overclock step (1–4) over the previous level, since the eligibility check above guarantees it.
// Overclock's reward (getOverclockMultiplier — folded into getGlobalTickspeedProductionMultiplier's
// single uniform per-level step, see getEffectiveTierTickSpeedSeconds) is keyed off getOverclockLevel.
// `autoScaleUp` (the automation toggle deciding whether Scale Up
// fires automatically) is unaffected by wiping scaleUpCount — it's still carried over permanently
// below, so it simply starts re-accumulating scaleUpCount from 0 on the next cycle, same as after a
// real Prestige. A no-op (returns the same state) while frozen or before the last tier has reached
// that cycle's requirement — same guards as scaleUpGame.
const overclockGameCore = state => {
  if (isProductionFrozen(state)) return state
  if (hasChallengeEffect(state, 'overclockDisabled')) return state
  const lastTier = getEffectiveLastTier(state)
  const lastTierCompletedLevels = Math.max(0, (state.purchaseLevels?.[lastTier.id] ?? 1) - 1)
  if (lastTierCompletedLevels < getOverclockRequirement(state)) return state

  const initial = createInitialGameState()
  return {
    ...initial,
    // Unlike purgeGame (which keeps the Data Stream balance and the
    // generator itself and the mainGameUnlocked latch permanent — see there), this is an
    // intra-cycle soft reset and carries the whole intro object through completely untouched,
    // same as scaleUpGame.
    intro: state.intro ?? initial.intro,
    autobuyers: state.autobuyers ?? initial.autobuyers,
    // Same permanence as scaleUpGame/purgeGame give these two "enabled" flags — see there.
    autobuyersEnabled: state.autobuyersEnabled ?? initial.autobuyersEnabled,
    autobuyerIntervalLevels: state.autobuyerIntervalLevels ?? initial.autobuyerIntervalLevels,
    automationIntervalLevels: state.automationIntervalLevels ?? initial.automationIntervalLevels,
    tierTickspeedIntervalLevels: state.tierTickspeedIntervalLevels ?? initial.tierTickspeedIntervalLevels,
    tierTickspeedAutobuyer: state.tierTickspeedAutobuyer ?? initial.tierTickspeedAutobuyer,
    tierTickspeedAutobuyerEnabled: state.tierTickspeedAutobuyerEnabled ?? initial.tierTickspeedAutobuyerEnabled,
    autoPurge: state.autoPurge ?? initial.autoPurge,
    // Same permanence as scaleUpGame/purgeGame give these four "enabled" flags above — see there.
    autoPurgeEnabled: state.autoPurgeEnabled ?? initial.autoPurgeEnabled,
    autoPurgeSettings: state.autoPurgeSettings ?? initial.autoPurgeSettings,
    prestigeDoublePpLevel: state.prestigeDoublePpLevel ?? initial.prestigeDoublePpLevel,
    autoScaleUp: state.autoScaleUp ?? initial.autoScaleUp,
    autoScaleUpEnabled: state.autoScaleUpEnabled ?? initial.autoScaleUpEnabled,
    autoXpTickspeed: state.autoXpTickspeed ?? initial.autoXpTickspeed,
    autoXpTickspeedEnabled: state.autoXpTickspeedEnabled ?? initial.autoXpTickspeedEnabled,
    autoOverclock: state.autoOverclock ?? initial.autoOverclock,
    autoOverclockEnabled: state.autoOverclockEnabled ?? initial.autoOverclockEnabled,
    computeAutoChargeEnabled: state.computeAutoChargeEnabled ?? initial.computeAutoChargeEnabled,
    computeAutoBoostUnlocked: state.computeAutoBoostUnlocked ?? initial.computeAutoBoostUnlocked,
    playtimeBonusUnlocked: state.playtimeBonusUnlocked ?? initial.playtimeBonusUnlocked,
    buyMaxUnlocked: state.buyMaxUnlocked ?? initial.buyMaxUnlocked,
    sleepModeCapLevel: state.sleepModeCapLevel ?? initial.sleepModeCapLevel,
    cacheWarmUnlocked: state.cacheWarmUnlocked ?? initial.cacheWarmUnlocked,
    autobuyerJumpStartUnlocked: state.autobuyerJumpStartUnlocked === true,
    scaleUpHeadStartLevel: getScaleUpHeadStartLevel(state),
    factoryTuning: normalizeFactoryTuning(state),
    prestigeSpeedBonusUnlocked: state.prestigeSpeedBonusUnlocked ?? initial.prestigeSpeedBonusUnlocked,
    speedBonusGrandfathered: state.speedBonusGrandfathered ?? initial.speedBonusGrandfathered,
    activePlaySeconds: state.activePlaySeconds ?? initial.activePlaySeconds,
    autoGlobalTickspeed: state.autoGlobalTickspeed ?? initial.autoGlobalTickspeed,
    autoGlobalTickspeedEnabled: state.autoGlobalTickspeedEnabled ?? initial.autoGlobalTickspeedEnabled,
    // lastTierXpConsumed/everUnlockedTierIds are NOT carried over — same reasoning as scaleUpGame,
    // see there.
    // Museum is permanent per save — Overclock must not wipe prestige history/pins.
    prestigeMuseum: state.prestigeMuseum ?? initial.prestigeMuseum,
    // Era ascension progress is permanent above even a real Prestige — see scaleUpGame's own
    // comment above (and issue #626) for why this is carried over the same way here.
    era: state.era ?? initial.era,
    eons: state.eons ?? initial.eons,
    hyperscalerCount: state.hyperscalerCount ?? initial.hyperscalerCount,
    eonsUpgrades: state.eonsUpgrades ?? initial.eonsUpgrades,
    computeFlopsAutobuyers: state.computeFlopsAutobuyers ?? initial.computeFlopsAutobuyers,
    computeFlopsAutobuyersEnabled: state.computeFlopsAutobuyersEnabled ?? initial.computeFlopsAutobuyersEnabled,
    // Flops Compute owned counts + page unlock are permanent; per-cycle boost resets like Prestige.
    computeFlops: {
      pageUnlocked: Boolean(state.computeFlops?.pageUnlocked),
      owned: state.computeFlops?.owned ?? initial.computeFlops.owned,
      cumulativeBoost: initial.computeFlops.cumulativeBoost,
    },
    challenges: state.challenges ?? initial.challenges,
    achievements: state.achievements ?? initial.achievements,
    guides: latchAccelerateReveal(state).guides ?? initial.guides,
    accelerateBoughtThisCycle: Boolean(state.accelerateBoughtThisCycle),
    manualPurchaseThisCycle: Boolean(state.manualPurchaseThisCycle),
    daily: state.daily ?? initial.daily,
    hackathon: state.hackathon ?? initial.hackathon,
    purge: { ...state.purge, xp: initial.purge.xp, highestMilestone: initial.purge.highestMilestone, remindMeLaterWait: null },
    // scaleUpCount/scaleUpTierCounts are deliberately NOT carried over (unlike scaleUpGame's own
    // increments) — both reset through ...initial, wiping Scale Up's per-tier bonuses. This is Overclock's
    // defining trade: a steeper reset, in exchange for a permanent, much smaller, but
    // never-touched-by-an-ordinary-Scale-Up global tickspeed bonus instead.
    scaleUpCount: initial.scaleUpCount,
    // The Overclock level is simply the last tier's completed-level count at this claim — it
    // REPLACES any earlier value (nothing accumulates). It is also the base the next requirement
    // grows from (+ the Overclock step — see getOverclockRequirement).
    overclockLastClaimCompletedLevels: lastTierCompletedLevels,
  }
}

// Toggles whether the Auto Restage currently acts. A no-op until it's bought.
export const setAutoXpTickspeedEnabled = enabled => state => {
  if (!state.autoXpTickspeed) return state
  return { ...state, autoXpTickspeedEnabled: !!enabled }
}

// Toggles whether Auto Scale Up currently acts (see autoScaleUpEnabled/tickGame) — same
// unconditional, permanent-preference convention as setAutoPurgeEnabled above. A no-op if
// Auto Scale Up hasn't been bought yet.
export const setAutoScaleUpEnabled = enabled => state => {
  if (!state.autoScaleUp) return state
  return { ...state, autoScaleUpEnabled: !!enabled }
}

// Toggles whether the global Tickspeed Autobuyer currently acts (see
// autoGlobalTickspeedEnabled/tickGame) — same unconditional, permanent-preference convention as
// setAutoPurgeEnabled/setAutoScaleUpEnabled above. A no-op if it hasn't been bought yet.
export const setAutoGlobalTickspeedEnabled = enabled => state => {
  if (!state.autoGlobalTickspeed) return state
  return { ...state, autoGlobalTickspeedEnabled: !!enabled }
}

// Spends XP to compound another LAST_TIER_XP_TICKSPEED_STEP (1%) into the last tier's own
// tickspeed multiplier per XP consumed (see getLastTierXpTickspeedMultiplier) — durable within the
// current run (never decays or reverts on its own), but reset to 0 by purgeGame/scaleUpGame
// along with purge.xp itself, same as every other run-scoped field. Only available while
// isLastTierTickspeedXpUnlocked (a scaleUpTierCounts-based latch — the last tier has EVER been
// the target of a successful Scale Up this cycle, NOT a live owned check), which is when it's
// a separate upgrade shown beside Scale Up, composing with that tier's own tickspeed level —
// AND while the last tier's own current `owned` is > 0 (see the guard below; with nothing owned
// there, there's nothing left to speed up). Every successful consumption, no
// matter how small, resets tier 1 through the second-to-last tier's `owned` (and, to keep them in
// sync, `resources`) counts back to 0 — the current *quantity* of each of those tiers, not their
// `purchased` lifetime count or their purchaseLevels/purchaseLevelProgress (cost/level progress is
// left completely untouched everywhere), plus the
// Money balance (`resources[MONEY_ID]`) back to 0. The last tier's own `owned`/`resources`/
// `purchased` are all left untouched. This is the price of investing further into the last tier's
// own delivery frequency. A single consumption must be at least
// getLastTierXpTickspeedMinConsumption(xpConsumed so far) — see LAST_TIER_XP_TICKSPEED_MIN_
// CONSUMPTION_PERCENT in layers.js — so it can't trickle in one XP at a time forever. A no-op if
// not yet unlocked, if the last tier's own owned count is 0, if amount isn't a positive integer,
// if amount is below that minimum, if there isn't enough unspent XP, or while production is
// frozen.
export const consumeXpForLastTierTickspeed = amount => state => consumeXpForLastTierTickspeedCore(amount, false)(state)

// A player-clicked Restage (Factory or Daily run) requires a last-tier purchase since the last reset.
// Spending the balance down to 0 still allows manual Restage, wiping every tier and Bits. Doing so counts the lifetime
// `emptyRestages` achievement counter, which earns Quetta broke (whose regardless-of-balance credit is the way out).
export const restageManually = amount => state => {
  if (!hasPurchasedRestageTier(state)) return state
  const emptyLastTier = clampNonNegative(state.owned?.[getEffectiveLastTier(state).id]) <= 0
  const next = consumeXpForLastTierTickspeedCore(amount, true)(state)
  if (!emptyLastTier || next === state || !ACHIEVEMENTS_FEATURE.enabled) return next
  const achievements = next.achievements ?? createInitialGameState().achievements
  return detectAchievements({
    ...next,
    achievements: { ...achievements, counters: { ...achievements.counters, emptyRestages: (achievements.counters?.emptyRestages ?? 0) + 1 } },
  })
}

const consumeXpForLastTierTickspeedCore = (amount, allowEmptyLastTier) => state => {
  if (isProductionFrozen(state)) return state
  if (hasChallengeEffect(state, 'restageDisabled')) return state
  if (!isLastTierTickspeedXpUnlocked(state)) return state

  const lastTierId = getEffectiveLastTier(state).id
  // isLastTierTickspeedXpUnlocked is a one-time-per-cycle latch (scaleUpTierCounts), not a live
  // read of the last tier's current owned count — it stays true for the rest of the cycle even
  // after the last tier's own owned count later drops to 0 (e.g. a Prestige/Scale Up on an
  // EARLIER tier doesn't touch it, but nothing replenishes it either once spent). Without this
  // guard, consuming XP while the last tier owns nothing would still wipe every other tier's
  // owned/resources and the Bits balance for a tickspeed bonus with nothing left to apply it
  // to — a pure, irreversible-feeling loss with no offsetting benefit. See docs/DESIGN_HISTORY.md.
  // (restageManually opts out: a deliberate click at 0 QB is the Quetta broke stall.)
  if (!allowEmptyLastTier && clampNonNegative(state.owned?.[lastTierId]) <= 0) return state

  const safeAmount = Math.floor(clampNonNegative(amount))
  if (safeAmount <= 0) return state

  const xpConsumedSoFar = state.lastTierXpConsumed ?? 0
  if (safeAmount < getLastTierXpTickspeedMinConsumption(xpConsumedSoFar)) return state

  const availableXp = clampNonNegative(state.purge.xp)
  if (safeAmount > availableXp) return state

  const resetTierIds = TIER_DEFINITIONS
    .filter(tier => tier.id !== lastTierId)
    .map(tier => tier.id)

  return {
    ...state,
    purge: { ...state.purge, xp: availableXp - safeAmount, remindMeLaterWait: null },
    lastTierXpConsumed: xpConsumedSoFar + safeAmount,
    owned: {
      ...state.owned,
      ...resetTierIds.reduce((acc, tierId) => ({ ...acc, [tierId]: 0 }), {}),
    },
    resources: {
      ...state.resources,
      [MONEY_ID]: 0,
      ...resetTierIds.reduce((acc, tierId) => ({ ...acc, [tierId]: 0 }), {}),
    },
  }
}

// --- Achievement event wrappers (epic #1046, #1051) -------------------------------------------------
// Each wraps the pure action above and records the lifetime counters its achievements read. They return the
// SAME state when the action was a no-op, and add nothing observable with the feature off.

// A Purge that awarded a Purge (not a repeat challenge completion) bumps the lifetime Purge count, which survives
// Reboot; a Purge in a cycle with no manual tier purchase earns 'Look ma, no hands'.
export const purgeGame = (state, finalTickSeconds = 0) => {
  let next = purgeGameCore(state)
  if (next !== state && next.purge.count > state.purge.count) {
    // The regular cycle clock increments after a tick. Auto-Purge completes inside
    // that tick and resets the clock, so include the finishing segment in history only.
    // Challenge time also includes earlier segments when a tick crosses a rule boundary.
    const cycle = getActiveChallenge(state) ? state.challenges.activeSeconds : state.purge?.cycleSeconds
    next = {
      ...next,
      era: {
        ...next.era,
        recentPrestiges: recordPrestige(state, 'purge', getLifetimePurges(state) + 1,
          validRunSeconds(cycle) ? cycle + finalTickSeconds : null),
      },
    }
  }
  if (next !== state && next.purge.count > state.purge.count && !isIsolatedFactoryRun(state)) {
    const seconds = state.purge.dividend?.cycleSeconds
    const award = getPrestigePointsAwarded(state.resources[MONEY_ID], state.prestigeDoublePpLevel, isOverflowModeUnlocked(state))
    next = {
      ...next,
      purge: { ...next.purge, dividend: recordPurgeDividendRun(next.purge.dividend, award, seconds) },
    }
  }
  if (next === state || !ACHIEVEMENTS_FEATURE.enabled) return next
  // Record Overflow past a Googol from the pre-Purge balance (the Purge resets it, e.g. Auto-Purge firing mid-tick),
  // including repeat challenge completions, which reset the balance without awarding a Purge.
  const overflowed = isOverflowModeUnlocked(state) && clampNonNegative(state.resources?.[MONEY_ID]) >= PURGE_THRESHOLD
    ? bumpAchievementCounter(next, 'overflowPurges', 1, 'max')
    : next
  if (next.purge.count <= state.purge.count) {
    const challenge = getActiveChallenge(state)
    // A recorded time means the player actually beat it before; legacy auto-completions have no time.
    return challenge?.layer === 'F' && Number.isFinite(state.challenges.bestSeconds?.[challenge.id])
      ? bumpAchievementCounter(overflowed, 'factoryChallengeRepeatWin', 1, 'max')
      : overflowed
  }
  let counted = bumpAchievementCounter(overflowed, 'purges', getLifetimePurges(state) + 1, 'max')
  if (isAchievementEarned(state, 'overclockStep1') && reachedOverclockThisPurge(state) && withinOverclockFastCap(state)) {
    // Keep the legacy saved counter key so existing Overclock Fast stars never disappear.
    counted = bumpAchievementCounter(counted, 'acceleratelessOverclocks', 1, 'max')
  }
  const rewarded = state.runLevers || state.runPeaks ? counted : applyPurgeDividendMilestone(counted)
  return state.manualPurchaseThisCycle ? rewarded : bumpAchievementCounter(rewarded, 'handsFreePurges', 1, 'max')
}

// A Reboot adds the Kernels it awarded to the lifetime total, and records when (in active play seconds, which
// survive Reboot) it happened so two Reboots within KERNEL_PANIC_WINDOW_SECONDS earn 'Kernel panic'.
export const eraGame = state => {
  const next = eraGameCore(state)
  if (next === state || !ACHIEVEMENTS_FEATURE.enabled) return next
  const kernels = getEonsAwarded(state)
  const now = clampNonNegative(next.activePlaySeconds ?? 0)
  const last = next.achievements?.counters?.lastRebootPlaySeconds
  // Seed lifetime counters from pre-Reboot state first: Reboot resets `purge.count`, and saves from before the counters
  // existed only have the Kernel balance (a lower bound) to go on.
  let result = bumpAchievementCounter(next, 'purges', getLifetimePurges(state), 'max')
  result = bumpAchievementCounter(result, 'kernelsEarned', Math.max(result.achievements.counters.kernelsEarned ?? 0, clampNonNegative(state.eons?.balance ?? 0)) + kernels, 'max')
  if (last != null && now - last <= KERNEL_PANIC_WINDOW_SECONDS) result = bumpAchievementCounter(result, 'quickReboots', 1, 'max')
  return applyPurgeDividendMilestone(bumpAchievementCounter(result, 'lastRebootPlaySeconds', now, 'set'))
}

export const resetByteFoundry = state => {
  const next = resetByteFoundryCore(state)
  return next === state ? next : bumpAchievementCounter(next, 'reformats', 1)
}

// Turbo (preset 'burst') activations, and a lane reaching COMPUTE_BOOST_MAX_STACKS queued boosts.
export const activateComputeBoost = (boostType, tierIndex) => state => {
  const next = activateComputeBoostCore(boostType, tierIndex)(state)
  if (next === state || !ACHIEVEMENTS_FEATURE.enabled) return next
  const withTurbo = boostType === 'burst' ? bumpAchievementCounter(next, 'turboBoosts', 1, 'max') : next
  return (getComputeBoostLane(withTurbo.intro, boostType)?.queue.length ?? 0) >= COMPUTE_BOOST_MAX_STACKS
    ? bumpAchievementCounter(withTurbo, 'maxBoostStack', 1, 'max')
    : withTurbo
}

// Pure tracker for the click-fast achievement: `rush` = { key, times } of the current run of clicks on one button. A click
// on a different button (`key`) restarts the run; a click older than BUY_MAX_RUSH_WINDOW_MS drops off. `hit` once the run
// holds BUY_MAX_RUSH_CLICKS clicks inside the window. App.jsx feeds it every real button click on any screen.
export const recordRapidClick = (rush, key, nowMs) => {
  const sameButton = rush?.key === key
  const times = [...(sameButton ? rush.times : []), nowMs].filter(t => nowMs - t <= BUY_MAX_RUSH_WINDOW_MS)
  const hit = times.length >= BUY_MAX_RUSH_CLICKS
  return { rush: { key, times: hit ? [] : times }, hit, count: times.length }
}
// Fresh tracker (no run in progress).
export const resetRapidClicks = () => ({ key: null, times: [] })
// Records the longest same-button run inside the window (the achievement's "best"); reaching BUY_MAX_RUSH_CLICKS earns it.
export const withRapidClickBest = count => state => bumpAchievementCounter(state, 'maxRapidClicks', count, 'max')
// RTFM (secret): an achievement's ⓘ opened its Manual entry.
export const withManualLinkOpened = state => bumpAchievementCounter(state, 'manualLinks', 1, 'max')
// Secret achievements fed from the UI shell (theme switches / unaffordable Buy taps this session, night-time play, every
// page visited, Task Manager opened, Cheat Codes tapped, Terms skimmed, a confirmation cancelled):
// raises a lifetime counter to at least `value`.
export const withEasterEggCounter = (key, value = 1) => state => bumpAchievementCounter(state, key, value, 'max')

// Manual tier Buys mark the cycle and may credit Jump the Queue. Automation uses the raw purchases.
export const withManualPurchaseMark = (action, tierId, autobuyerBatchSize) => state => {
  const next = action(state)
  if (next === state) return state
  const marked = next.manualPurchaseThisCycle ? next : { ...next, manualPurchaseThisCycle: true }
  if (!ACHIEVEMENTS_FEATURE.enabled || isAchievementEarned(state, 'jumpTheQueue')) return marked

  const tierIndex = TIER_INDEX_BY_ID[tierId]
  if (!(tierIndex > 0) || (state.autobuyers?.[tierId] ?? null) === null
    || (state.owned[tierId] ?? 0) !== 0 || (next.owned[tierId] ?? 0) <= 0) return marked
  const mask = getQueueJumpTierMask(state)
  const tierBit = 1 << tierIndex
  if (mask & tierBit) return marked

  // Check affordability before the manual purchase takes Bits from the shared balance.
  const hasCompetition = TIER_DEFINITIONS.slice(0, tierIndex).some(tier => {
    if ((state.owned[tier.id] ?? 0) <= 0 || (state.autobuyers?.[tier.id] ?? null) === null
      || !(state.autobuyersEnabled?.[tier.id] ?? true) || !isTierUnlocked(state)(tier)) return false
    if (autobuyerBatchSize !== AUTOBUYER_UNIT_BATCH) return canAffordRestOfTierLevel(state, tier)
    const pricedTier = getChallengeTier(state, tier.id)
    return getTierSpendableAmount(state, pricedTier) >= getTierCost(pricedTier, state.purchaseLevels?.[tier.id] ?? 1)
  })
  return hasCompetition ? bumpAchievementCounter(marked, 'queueJumpTierMask', mask | tierBit, 'set') : marked
}
