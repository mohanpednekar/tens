// Every tier is bought directly with the base currency (Bits); production cascades down
// through `producesResourceId` into the tier below's owned/resource count.
// `id` is a naming-agnostic key (tier01…tier10), decoupled from `name`/`symbol`
// so a future re-theme never has to touch state keys, tests, or save data.
// 'tier01' is bought with Bits but produces Bytes (see BYTES_ID below) — the Factory's
// byte-scale output currency for Speed Up. `tickGame` also mirrors each Byte into Bits at
// `BITS_PER_BYTE` so MoneyHero / Prestige / Buys (still Bits-denominated) keep moving. Bytes
// themselves are still not a purchasable tier here; the Byte Foundry pre-game screen (see the
// "Byte Foundry" constants section and `intro` state below) hands the player their first
// Kilobytes directly once its own bit economy crosses a threshold, replacing the old cheap
// self-producing tier01 as the game's actual bootstrap. See docs/DESIGN_HISTORY.md for why
// Bytes was pulled out of this ladder.
// `baseTickSpeedSeconds` is each tier's own independent base production cadence, in seconds (see
// getTierBaseTickSpeedSeconds/tickGame in engine.js) — a plain per-tier field, not derived from
// tier order, so any single tier's cadence can be tuned or upgraded directly without touching a
// shared formula or any other tier. Each tier's cadence increases by 1s down the list — tier01=1s
// up through tier10=10s — since a slower cadence divides that tier's real throughput (see
// getTierBaseTickSpeedSeconds below) by up to 10x for the last tier, on top of the already-steep
// cost curve (see getTierCost/getTierCostExponent in engine.js). This ladder was tried once before
// the tickspeed-multiplier system existed and reverted to a uniform 1s because nothing could offset
// the slowdown; now that both the per-tier (tickspeedLevels) and global (globalTickspeedMultiplier)
// tickspeed multipliers exist to shrink getEffectiveTierTickSpeedSeconds back down, later tiers are
// meant to be sped back up by investing in those rather than being structurally unable to keep pace
// — see docs/DESIGN_HISTORY.md for both the original revert and this reintroduction.
export const TIER_DEFINITIONS = [
  { id: 'tier01', name: 'Kilobytes',   symbol: 'KB', baseCost: 1E3,  costResourceId: 'base', producesResourceId: 'bytes', baseTickSpeedSeconds: 1  },
  { id: 'tier02', name: 'Megabytes',   symbol: 'MB', baseCost: 1E6,  costResourceId: 'base', producesResourceId: 'tier01', baseTickSpeedSeconds: 2  },
  { id: 'tier03', name: 'Gigabytes',   symbol: 'GB', baseCost: 1E9,  costResourceId: 'base', producesResourceId: 'tier02', baseTickSpeedSeconds: 3  },
  { id: 'tier04', name: 'Terabytes',   symbol: 'TB', baseCost: 1E12, costResourceId: 'base', producesResourceId: 'tier03', baseTickSpeedSeconds: 4  },
  { id: 'tier05', name: 'Petabytes',   symbol: 'PB', baseCost: 1E15, costResourceId: 'base', producesResourceId: 'tier04', baseTickSpeedSeconds: 5  },
  { id: 'tier06', name: 'Exabytes',    symbol: 'EB', baseCost: 1E18, costResourceId: 'base', producesResourceId: 'tier05', baseTickSpeedSeconds: 6  },
  { id: 'tier07', name: 'Zettabytes',  symbol: 'ZB', baseCost: 1E21, costResourceId: 'base', producesResourceId: 'tier06', baseTickSpeedSeconds: 7  },
  { id: 'tier08', name: 'Yottabytes',  symbol: 'YB', baseCost: 1E24, costResourceId: 'base', producesResourceId: 'tier07', baseTickSpeedSeconds: 8  },
  { id: 'tier09', name: 'Ronnabytes',  symbol: 'RB', baseCost: 1E27, costResourceId: 'base', producesResourceId: 'tier08', baseTickSpeedSeconds: 9  },
  { id: 'tier10', name: 'Quettabytes', symbol: 'QB', baseCost: 1E30, costResourceId: 'base', producesResourceId: 'tier09', baseTickSpeedSeconds: 10 },
]


// Precompute dictionaries for O(1) lookups rather than O(N) Array.find calls.
// Keys are tier ids ('tier01', etc).
// Null-prototype so ids that collide with Object.prototype members ('toString', 'constructor')
// miss instead of resolving to an inherited value.
export const TIER_BY_ID = Object.assign(Object.create(null), Object.fromEntries(
  TIER_DEFINITIONS.map(t => [t.id, t])
))
export const TIER_INDEX_BY_ID = Object.assign(Object.create(null), Object.fromEntries(
  TIER_DEFINITIONS.map((t, index) => [t.id, index])
))

const TIER_SYMBOLS = Object.fromEntries(
  TIER_DEFINITIONS.map(t => [t.id, t.symbol])
)
const TIER_TICK_SPEEDS = Object.fromEntries(
  TIER_DEFINITIONS.map(t => [t.id, t.baseTickSpeedSeconds])
)

// Falls back to 'b' (lowercase — a bit) for MONEY_ID/an unrecognized resource id.
export const BYTES_ID = 'bytes'
export const RESOURCE_SYMBOL = resourceId => {
  if (resourceId === BYTES_ID) return 'B'
  return TIER_SYMBOLS[resourceId] || 'b'
}

// How often (in seconds) a tier's production is delivered as a single batch rather than
// continuously every global tick (see engine.js's tickGame / tierProductionAccumulators) —
// simply reads that tier's own independent baseTickSpeedSeconds field above. Not balance-neutral:
// a tier's real per-second throughput is divided by its own tickspeed (see tickGame in
// engine.js), which is why later tiers' 1s-10s ladder above leans on the tickspeed-multiplier
// system (getEffectiveTierTickSpeedSeconds) to be offset back down. An unrecognized tier id falls
// back to 1s rather than throwing.
export const getTierBaseTickSpeedSeconds = tierId =>
  TIER_TICK_SPEEDS[tierId] ?? 1

// A naming-agnostic key, fully decoupled from the "Bits" display name/symbol — same rationale as
// each tier's own `id` above.
export const MONEY_ID = 'base'
export const MONEY_STARTING_AMOUNT = 1
export const GOOGOL = 1e100
// A Byte is 8 bits — the Byte Foundry intro's own currency-conversion rate (see the "Byte Foundry"
// constants below and convertIntroBitsToKilobytes/tickIntroAutoInvest in engine.js).
export const BITS_PER_BYTE = 8
// Money (Bits) balance required to Prestige — "1 Googol Bytes," expressed in Bits since
// resources[MONEY_ID] is Bits-denominated, not Bytes (Bytes aren't even a purchasable tier any
// more — see TIER_DEFINITIONS above). This is the threshold isProductionFrozen/purgeGame
// actually gate on. GOOGOL itself stays unchanged/exported — the exponent-based formulas
// (getPrestigePointsAwarded/getMoneyExponent/getPurgePercent in engine.js) deliberately
// keep keying off GOOGOL's own clean 10^100 rather than this messier ~10^100.9 value, since an 8x
// constant factor is negligible at that scale — see docs/DESIGN_HISTORY.md.
export const PURGE_THRESHOLD = GOOGOL * BITS_PER_BYTE
// DeGoogol: once Auto-Prestige's interval is upgraded to this many seconds or less, Money may
// exceed PURGE_THRESHOLD without freezing production — the player keeps earning and may Prestige
// voluntarily to claim accumulated PP. Permanent once reached (purge.unboundedUnlocked latch).
export const OVERFLOW_MODE_MAX_INTERVAL_SECONDS = 1

// ── Challenge mode (epic #1037) ───────────────────────────────────────────────────────────────────
// F25 "Scope Creep" raises the Purge goal to this many Bytes (retuned by #1043), expressed
// in Bits like PURGE_THRESHOLD.
export const SCOPE_CREEP_GOAL_BYTES_EXPONENT = 120
export const SCOPE_CREEP_PURGE_GOAL = 10 ** SCOPE_CREEP_GOAL_BYTES_EXPONENT * BITS_PER_BYTE
export const CHALLENGE_LAYER_FACTORY = 'F'
// Automation kinds a challenge can target (which interval-level map gates its speed upgrades):
// 'tierAutobuyer' → autobuyerIntervalLevels[tierId], 'tierTickspeed' → tierTickspeedIntervalLevels[tierId],
// 'global' → automationIntervalLevels[key] (key in AUTOMATION_INTERVAL_CONFIG).
// `effect` names the one run rule the engine applies while the challenge is active.
// `levers` (optional) are run-wide nerfs on top of the named `effect`, all active only during the challenge:
// `production` × every tier's output, `clockSpeedPower` / `scaleUpPower` raise the Accelerate / per-tier Scale Up
// multiplier to that power (<1 weakens it; 0 removes it), `costMultiplier` × every tier's purchase cost (Factory purchases only; the Foundry's automatic Kilobytes conversion is not repriced).
const tierChallenge = (index, code, kind, codename, effect, rule, levers = {}) => ({
  id: code, layer: CHALLENGE_LAYER_FACTORY,
  target: `${kind === 'tierTickspeed' ? '⚙ ' : ''}${TIER_DEFINITIONS[index].name}`,
  codename, automation: { kind, key: TIER_DEFINITIONS[index].id }, effect, rule, goal: PURGE_THRESHOLD, levers,
})
const RAW_CHALLENGE_DEFINITIONS = [
  tierChallenge(0, 'F1', 'tierAutobuyer', 'Half Duplex', 'halfDuplex', 'Kilobytes produce at half speed.', { clockSpeedPower: 0.85 }),
  tierChallenge(1, 'F2', 'tierAutobuyer', 'Write Lock', 'writeLock', 'Buying Megabytes pauses production briefly.', { scaleUpPower: 0.9 }),
  tierChallenge(2, 'F3', 'tierAutobuyer', 'Cascade Delete', 'cascadeDelete', 'Buying Gigabytes resets lower tiers\' owned counts.', { costMultiplier: 3 }),
  tierChallenge(3, 'F4', 'tierAutobuyer', 'Premium Tier', 'premiumTier', 'Terabytes cost ×1000.', { clockSpeedPower: 0.85 }),
  tierChallenge(4, 'F5', 'tierAutobuyer', 'Hard Refresh', 'hardRefresh', 'Petabytes owned resets every 10s.'),
  tierChallenge(5, 'F6', 'tierAutobuyer', 'Address Space', 'addressSpace', 'Exabytes is the top tier.', { scaleUpPower: 2, clockSpeedPower: 1.5 }),
  tierChallenge(6, 'F7', 'tierAutobuyer', 'Single Instance', 'singleInstance', 'Scale Up never doubles Zettabytes.', { costMultiplier: 3 }),
  tierChallenge(7, 'F8', 'tierAutobuyer', 'Memory Leak', 'memoryLeak', 'Yottabytes lose 1% owned per second.'),
  tierChallenge(8, 'F9', 'tierAutobuyer', 'Bit Rot', 'bitRot', 'Corruption grows exponentially; if it passes your Bits, the cycle restarts.', { scaleUpPower: 0.85 }),
  tierChallenge(9, 'F10', 'tierAutobuyer', 'Flat Rate', 'flatRate', 'Quettabytes get no level multiplier.'),
  tierChallenge(0, 'F11', 'tierTickspeed', 'Clock Gated', 'clockGated', 'Kilobytes tickspeed disabled.', { clockSpeedPower: 0.4 }),
  tierChallenge(1, 'F12', 'tierTickspeed', 'Half Step', 'halfStep', 'Megabytes tickspeed gives 5% per level, not 10%.', { scaleUpPower: 0.75 }),
  tierChallenge(2, 'F13', 'tierTickspeed', 'Clock Skew', 'clockSkew', 'Gigabytes delivery period ×2.', { costMultiplier: 10 }),
  tierChallenge(3, 'F14', 'tierTickspeed', 'Rate Limit', 'rateLimit', 'Terabytes tickspeed capped at +3 levels.', { scaleUpPower: 0.65, costMultiplier: 3 }),
  tierChallenge(4, 'F15', 'tierTickspeed', 'Clock Drift', 'clockDrift', 'Petabytes tickspeed loses a level every 10 min.', { clockSpeedPower: 0.75, costMultiplier: 10 }),
  tierChallenge(5, 'F16', 'tierTickspeed', 'Egress Fees', 'egressFees', 'Exabytes tickspeed levels cost one level more.', { costMultiplier: 20 }),
  tierChallenge(6, 'F17', 'tierTickspeed', 'Noisy Neighbour', 'noisyNeighbour', 'Each Zettabytes tickspeed level slows other tiers 2%.', { production: 0.5, clockSpeedPower: 0.75 }),
  tierChallenge(7, 'F18', 'tierTickspeed', 'Daisy Chain', 'daisyChain', 'Yottabytes tickspeed capped at Zettabytes\' level.', { scaleUpPower: 0.6 }),
  tierChallenge(8, 'F19', 'tierTickspeed', 'Duty Cycle', 'dutyCycle', 'Ronnabytes tickspeed alternates 30 s on, 30 s off.', { clockSpeedPower: 0.25 }),
  tierChallenge(9, 'F20', 'tierTickspeed', 'Burn Rate', 'burnRate', 'Quettabytes tickspeed spends its full requirement.', { production: 0.5, scaleUpPower: 0.75, costMultiplier: 3 }),

  { id: 'F21', layer: CHALLENGE_LAYER_FACTORY, target: 'Accelerate', codename: 'Base Clock', automation: { kind: 'global', key: 'speedUp' }, effect: 'clockSpeedDisabled', rule: 'Accelerate is disabled.', goal: PURGE_THRESHOLD, levers: { costMultiplier: 30 } },
  { id: 'F22', layer: CHALLENGE_LAYER_FACTORY, target: 'Scale Up', codename: 'Scale Out', automation: { kind: 'global', key: 'scaleUp' }, effect: 'scaleUpNoDoubling', rule: 'Scale Up doubles nothing.', goal: PURGE_THRESHOLD },
  { id: 'F23', layer: CHALLENGE_LAYER_FACTORY, target: 'Restage', codename: 'Code Freeze', automation: { kind: 'global', key: 'restage' }, effect: 'restageDisabled', rule: 'Restage disabled.', goal: PURGE_THRESHOLD, levers: { costMultiplier: 250 } },
  { id: 'F24', layer: CHALLENGE_LAYER_FACTORY, target: 'Overclock', codename: 'Stock Cooling', automation: { kind: 'global', key: 'overclock' }, effect: 'overclockDisabled', rule: 'Overclock is disabled.', goal: PURGE_THRESHOLD, levers: { scaleUpPower: 0.5, clockSpeedPower: 0.5, costMultiplier: 40 } },
  { id: 'F25', layer: CHALLENGE_LAYER_FACTORY, target: 'Purge', codename: 'Scope Creep', automation: { kind: 'global', key: 'purge' }, effect: 'raisedGoal', rule: 'Higher Purge goal; no freeze at 1 Googol.', goal: SCOPE_CREEP_PURGE_GOAL, levers: { clockSpeedPower: 0.5, costMultiplier: 30 } },
]
// Player-facing text for a challenge's run-wide levers, appended to its rule.
const describeLevers = ({ production, clockSpeedPower, scaleUpPower, costMultiplier } = {}) => [
  production != null && `Production ×${production}.`,
  clockSpeedPower != null && `Accelerate ^${clockSpeedPower}.`,
  scaleUpPower != null && `Scale Up ^${scaleUpPower}.`,
  costMultiplier != null && `Costs ×${costMultiplier}.`,
].filter(Boolean)
export const CHALLENGE_DEFINITIONS = RAW_CHALLENGE_DEFINITIONS.map(def => {
  const rules = [def.rule, ...describeLevers(def.levers)]
  return { ...def, rules, rule: rules.join(' ') }
})
// Challenge numbers (retuned by #1043 against the maintainer's bands: F1–F10 1–2×, F11–F20 2–10×, F21–F25 10–100×). All rules apply only while their challenge is active.
export const HALF_DUPLEX_PRODUCTION_MULTIPLIER = 0.5 // F1
export const WRITE_LOCK_HALT_SECONDS = 10 // F2
export const PREMIUM_TIER_COST_MULTIPLIER = 1000 // F4
export const HARD_REFRESH_INTERVAL_SECONDS = 10 // F5
export const ADDRESS_SPACE_TIER_COUNT = 6 // F6
export const MEMORY_LEAK_RATE_PER_SECOND = 0.01 // F8
export const BIT_ROT_GRACE_SECONDS = 120 // F9: no corruption for this long after a cycle starts
export const BIT_ROT_BASE_CORRUPTION = 1000 // F9: corruption (Bits) when the grace period ends
export const BIT_ROT_DOUBLING_SECONDS = 30 // F9: corruption doubles this often
export const BIT_ROT_CORRUPTION_CAP = 1e6 // F9: cap, so the threat belongs to the early part of a run
export const BIT_ROT_DISK_RELIEF = 10 // F9: corruption ÷ this per Foundry Disk ladder size beyond the first
export const HALF_STEP_PRODUCTION_STEP = 0.05 // F12 (normally TICKSPEED_PRODUCTION_STEP = 0.1)
export const CLOCK_SKEW_PERIOD_MULTIPLIER = 2 // F13
export const RATE_LIMIT_MAX_LEVELS_ABOVE_BASELINE = 3 // F14
export const CLOCK_DRIFT_INTERVAL_SECONDS = 600 // F15
export const NOISY_NEIGHBOUR_PERIOD_STEP = 0.02 // F17
export const DUTY_CYCLE_WINDOW_SECONDS = 30 // F19
export const CHALLENGE_BY_ID = Object.fromEntries(CHALLENGE_DEFINITIONS.map(def => [def.id, def]))
// The only rollout switch: a challenge gates upgrades and can be entered only while its id is in this
// set. Each slice of epic #1037 adds its challenges here when it merges; tests add/remove ids.
export const LIVE_CHALLENGE_IDS = new Set(CHALLENGE_DEFINITIONS.map(def => def.id))

// Achievements (epic #1046). One rollout switch, on everywhere (a mutable object so tests can flip it).
// With it off nothing is detected and the page/entry are hidden.
export const ACHIEVEMENTS_FEATURE = { enabled: true }
// Daily challenges (epic #1062, basic slice): live in every build (maintainer request); mutable so tests can flip it.
export const DAILY_CHALLENGES_FEATURE = { enabled: true }
// Hackathon (epic #1374): weekly ladder, levels 0–HACKATHON_LEVELS from 0 (a week with no score → 0; a score lifts 0 → 1
// and keeps 1+ at ≥ 1); seeded rivals behind HACKATHON_RIVALS, off. Off until its problems and UI ship; mutable so
// tests can flip it. A group is the player plus HACKATHON_GROUP_SIZE - 1 rivals; at level n the top (100 - 10n)% move
// up, the bottom 10(n - 1)% move down, the middle 10% stay. One problem per UTC day (HACKATHON_PROBLEMS_PER_WEEK), only on its day,
// HACKATHON_LEVELS + 1 − level attempts each, best attempt counts; an attempt scores HACKATHON_POINTS_AT_REFERENCE ×
// reference-bot time / your time, and the week ranks on the sum. Rival times = reference ×
// 10^(HACKATHON_SKILL_SPAN_DECADES × (½ − skill quantile)) × a seeded 10^(±HACKATHON_RIVAL_JITTER) (provisional balance).
export const HACKATHON_FEATURE = { enabled: false }
// Computer-generated rivals (maintainer, 2026-12-05: switched off, kept for later — epic #1374). Off: the rivals score
// nothing, so a scoring week at level 1+ ranks 1st and moves up a level; results show on the native game-center boards. A mutable
// object so tests can flip it.
export const HACKATHON_RIVALS = { enabled: false }
export const HACKATHON_LEVELS = 10
export const HACKATHON_GROUP_SIZE = 100
export const HACKATHON_PROBLEMS_PER_WEEK = 7
export const HACKATHON_POINTS_AT_REFERENCE = 100
// Practice (no progress, ever) unlocks at this level: this many runs per ISO week; unused ones lapse at the weekly reset.
export const HACKATHON_PRACTICE_MIN_LEVEL = 8
export const HACKATHON_PRACTICE_PER_WEEK = 5
// 0.4 decades: rivals take 10^±0.2 ≈ 0.63×–1.58× the reference bot's time (maintainer, 2026-12-05).
export const HACKATHON_SKILL_SPAN_DECADES = 0.4
export const HACKATHON_RIVAL_JITTER = 0.02
export const HACKATHON_RESULT_HISTORY_WEEKS = 10
// Every problem uses this Sprint format (10 minutes, 1 s steps), seeded in its own namespace; the same problem at every level.
export const HACKATHON_PROBLEM_FORMAT_ID = '10m'
// Every run (attempt or Practice) starts only within this long of a successful time sync with the game's host, and
// each start consumes the sync (maintainer, 2026-12-05).
export const HACKATHON_TIME_SYNC_MAX_AGE_MS = 60000
// A tier's production is multiplied by this at every completed level (see engine.js's
// getPurchaseMilestoneMultiplier/getLevelMultiplierBase), compounding per completed level. It starts at 1.0; the
// first-Kilobytes achievement (STARTER_LEVEL_MULTIPLIER_ACHIEVEMENT_ID) adds 0.1 and Level power achievements add 0.05
// each, up to 1.6 (maintainer, 2026-12-12). Earlier: 1.1, then 1.25 to shorten a fresh-save run to first Prestige,
// then 1.0 with Level power achievements, then briefly a flat 1.1 — see docs/DESIGN_HISTORY.md.
// Overclock's claim shape stays gated on the last tier's completed levels (getOverclockRequirement), not this multiplier.
export const PURCHASE_MILESTONE_MULTIPLIER_BASE = 1.0
// The very-early achievement (Kilo-what?: buy your first Kilobytes) that raises the per-level multiplier by this much.
export const STARTER_LEVEL_MULTIPLIER_ACHIEVEMENT_ID = 'tier01Bought'
export const STARTER_LEVEL_MULTIPLIER_BONUS = 0.1
// Level power achievements (one per tier): each raises the per-level production multiplier by this much; with the
// starter achievement, all ten reach 1.6.
export const LEVEL_POWER_ACHIEVEMENT_BONUS = 0.05
// Each Achievement star adds this much to the production multiplier, additively (1 + stars × 0.01, not compounding).
export const PURGE_DIVIDEND_UNLOCK_PURGES = 16
export const ACHIEVEMENT_STAR_PRODUCTION_BONUS = 0.01

// Trial streak (epic #1062): +1 per Daily Trial won, -DAILY_STREAK_MISS_PENALTY per missed Daily (floored at 0); a Streak
// Checkpoint pays to repair a whole run of missed days at once (1 + 2 + … + n), only until the next Daily is won; DAILY_STREAK_FORFEIT_DAYS
// missed in a row forfeit the streak. Main-game speed = 1 + per-day x streak + per-checkpoint x unspent checkpoints.
export const DAILY_STREAK_BONUS_PER_DAY = 0.01
export const DAILY_CHECKPOINT_BONUS = 0.02
export const MONTHLY_SPRINT_SPEED_BONUS = 0.10
export const DAILY_STREAK_MISS_PENALTY = 10
export const DAILY_STREAK_FORFEIT_DAYS = 10 // missed Dailies in a row that forfeit the streak for good
export const DAILY_STREAK_CHECKPOINT_RUN = 10 // unbroken Dailies won for one Checkpoint
// 'Remind me later': Purge available and left unclaimed for this many continuous seconds of play.
export const REMIND_ME_LATER_SECONDS = 3600
export const REMIND_ME_LATER_PP_GROWTH = 0.1
// 'Kernel panic': two Reboots within this many seconds of ACTIVE play (activePlaySeconds survives Reboot).
// Feasibility is settled by the balance sub-issue (#1055); the window is a named constant until then.
export const KERNEL_PANIC_WINDOW_SECONDS = 3600
// Two Scale Ups this close together (active play seconds) earn 'Moore's Law'.
export const MOORES_LAW_WINDOW_SECONDS = 18
// Compression and Kernel thresholds.
export const MIDDLE_OUT_COMPRESSION_LEVEL = 5
export const POPCORN_KERNELS = 100
// Level each tier must reach for its Level power achievement: tiers 1–5 need level 5, then the tier number (6, 7, 8, 9, 10).
export const LEVEL_POWER_ACHIEVEMENT_MIN_LEVEL = 5
export const getLevelPowerAchievementLevel = tierNumber => Math.max(LEVEL_POWER_ACHIEVEMENT_MIN_LEVEL, tierNumber)
// Overclock step achievements: first Overclock of a Purge claimed at this many completed last-tier levels (min is 5),
// and the post-DeGoogol claim depth.
export const PATIENT_OVERCLOCK_ACHIEVEMENT_LEVEL = 6
export const OVERCLOCK_FAST_SCALE_UP_CAP = 10
export const OVERFLOW_OVERCLOCK_ACHIEVEMENT_LEVEL = 12
export const LEVEL_POWER_ACHIEVEMENT_TIER_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// The per-level multiplier with the starter and every Level power achievement earned (rounded to avoid float drift).
export const LEVEL_POWER_MAX_MULTIPLIER = Math.round((PURCHASE_MILESTONE_MULTIPLIER_BASE + STARTER_LEVEL_MULTIPLIER_BONUS + LEVEL_POWER_ACHIEVEMENT_BONUS * LEVEL_POWER_ACHIEVEMENT_TIER_NUMBERS.length) * 1e6) / 1e6
export const STORAGE_POOLS_ACHIEVEMENT_ID = 'kibiNotKilo'

// Groups in display order; `boostArea` is unused until the bonus slice (#1052).
// Reveals must LATCH (never flip back after a Purge/Reformat): per-cycle facts are OR-ed with the earned achievement
// that records them (`anyOf` + `achievementEarned`).
// `reveal` (a condition in the same grammar as an achievement's `condition`; null = from the start) gates when
// a group's requirements/rewards stop being spoilers: before it, rows show only the name with "???" details
// (engine.js `isAchievementRevealed`). A definition's own `reveal` overrides its group's.
export const ACHIEVEMENT_GROUPS = [
  { id: 'firstSession', name: 'First session', boostArea: 'foundry', reveal: null },
  { id: 'foundry', name: 'Foundry', boostArea: 'foundry', reveal: { kind: 'storageUnlocked' } },
  { id: 'foundrySpeed', name: 'Foundry speed', boostArea: 'foundry', reveal: { kind: 'foundrySpeedUnlocked', min: 2 } },
  { id: 'power', name: 'Power', boostArea: 'power', reveal: { kind: 'anyOf', conditions: [{ kind: 'powerPageUnlocked' }, { kind: 'achievementEarned', id: 'powerUser' }] } },
  { id: 'tierLadder', name: 'Tier ladder', boostArea: 'factory', reveal: { kind: 'storageUnlocked' } },
  { id: 'earlyFactory', name: 'Early Factory', boostArea: 'factory', reveal: { kind: 'factoryUnlocked' } },
  { id: 'levelPower', name: 'Level power', boostArea: 'factory', reveal: { kind: 'storageUnlocked' } },
  { id: 'overclockStep', name: 'Overclock step', boostArea: 'factory', reveal: { kind: 'anyOf', conditions: [{ kind: 'tierPurchased', tierId: 'tier10' }, { kind: 'achievementEarned', id: 'tier10Bought' }] } },
  { id: 'firstPurge', name: 'First Purge and after', boostArea: 'purgePoints', reveal: { kind: 'googolReached' } },
  { id: 'latePurge', name: 'Late Purge layer', boostArea: 'purgePoints', reveal: { kind: 'lifetimePurges', min: 1 } },
  { id: 'factoryChallenges', name: 'Factory Challenges', boostArea: 'factory', completionBonusRate: 0, reveal: { kind: 'challengesPageUnlocked' } },
  { id: 'reboot', name: 'Reboot', boostArea: 'kernels', reveal: { kind: 'rebootReached' } },
  // Secrets: listed only once one is earned.
  { id: 'secrets', name: 'Dark web', boostArea: null, reveal: { kind: 'secretsEarned', min: 1 } },
]
// `condition` is evaluated by engine.js `isAchievementConditionMet` against CURRENT state ("at least"
// thresholds, so a save past a trigger earns it on load). Mandatory per definition (test-enforced): `group`, the witty
// `name`, `short` (requirement) and `shortBonus` (reward; `bonus` adds the full text). `trigger` (long requirement) is optional.
const TIER_ACHIEVEMENT_NAMES = ['Kilo-what?', 'Mega bite', 'Giga-what now', 'Tera-fying', 'Peta-fied', 'Exa-ggerated', 'Zetta slow', 'Yotta be kidding me', 'Ronna-way process', 'Quetta while']
// Distinct pools that must have been compacted for each Reclamation level (the last is every pool).
export const RECLAMATION_POOL_THRESHOLDS = [1, 3, 6, 8, TIER_DEFINITIONS.length] // last = every pool (one Data Lake / Storage pool per tier)
// Per-level rewards, derived from the number of distinct pools compacted (engine.js getReclamationLevel), so they apply
// the moment a pool is compacted. `arrayStepGain`: the share of the remaining gap to 1.0 that each within-pool disk-size
// step closes when that step has no Compact Pool upgrade (base 1%; the level's value replaces it, not stacks).
// `lakeSpeed`: added to every Data Lake's speed multiplier (a fraction of its pool's Bandwidth, like the +0.1 per flush).
// `syncedBitrate` (the grand reward): Bitrate always matches Capacity — the separate Upgrade Bitrate disappears and one Upgrade does both.
export const RECLAMATION_LEVEL_REWARDS = [{ arrayStepGain: 0.02 }, { arrayStepGain: 0.03 }, { lakeSpeed: 0.05 }, { lakeSpeed: 0.05 }, { syncedBitrate: true }]
const formatReclamationPercent = fraction => `${Math.round(fraction * 1000) / 10}%`
// Short + full player text for one level's reward (a level may carry several rewards).
const describeReclamationReward = ({ arrayStepGain, lakeSpeed, syncedBitrate }) => {
  const shorts = []
  const fulls = []
  if (arrayStepGain) {
    shorts.push(`Disk step ${formatReclamationPercent(arrayStepGain)}`)
    fulls.push(`Disk steps close ${formatReclamationPercent(arrayStepGain)} of the gap (was 1%)`)
  }
  if (lakeSpeed) {
    shorts.push(`Lake speed +${formatReclamationPercent(lakeSpeed)}`)
    fulls.push(`Every Data Lake +${formatReclamationPercent(lakeSpeed)} of pool Bandwidth`)
  }
  if (syncedBitrate) {
    shorts.push('One Upgrade does both')
    fulls.push('Bitrate always matches Capacity')
  }
  // Disk step replaces the previous level's value (it does not stack), so a later Disk step level supersedes it on the page.
  return {
    shortBonus: shorts.join(', '),
    bonus: fulls.join('. '),
    rewardReplaces: arrayStepGain ? 'diskStep' : null,
    details: [
      arrayStepGain && 'Disk steps are the size steps inside a pool that have no Flush Pool upgrade yet; each closes part of its gap to 1.0.',
      syncedBitrate && 'There is no separate Upgrade Bitrate; every Upgrade raises both.',
    ].filter(Boolean).join(' ') || null,
  }
}
// Buy max mode is unlocked by an achievement: BUY_MAX_RUSH_CLICKS clicks on the same button (any screen) within
// BUY_MAX_RUSH_WINDOW_MS, nothing else clicked between (see engine.js's isBuyMaxUnlocked/recordRapidClick).
export const BUY_MAX_ACHIEVEMENT_ID = 'buyMaxRush'
export const BUY_MAX_RUSH_CLICKS = 10
export const BUY_MAX_RUSH_WINDOW_MS = 1000
// Bitrate scale: Speed = (basis in Bytes) ^ exponent × 2^gainLevel bits/s. A fresh save starts at gain level 0 — 1 bit/s for the
// first combined Byte — and each Bitrate-gain achievement (Capacity crossing 10 / 100 / 1000 B — the doublings at 16 B, 128 B and 1 KiB) doubles it, reaching the
// full 8 bits (1 Byte) per root-Byte by 1 KiB, i.e. the sqrt(Bytes) B/s pacing the rest of the game is built on.
export const BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS = [10, 100, 1000].map(bytes => bytes * BITS_PER_BYTE)
// Base Ping values that achievement rewards change (read the live value through getAchievementEffect in engine.js):
// the Storage consumer bonus one Ping adds and its fade per second.
export const FILL_MULTIPLIER_TAP_BONUS_PERCENT = 5
export const FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND = 1
// Achievement rewards (#1349 PR 1). Hello, World → Ping of Death replace the fade rate;
// Press any key (Ping ×PRESS_ANY_KEY_PINGS) raises the per-Ping bonus.
export const PING_OF_DEATH_DECAY_RATE = 0.5
export const PING_ACHIEVEMENT_TAP_BONUS_PERCENT = 10
export const PRESS_ANY_KEY_PINGS = 1024
// Broadband: lifetime Foundry Reformats (its reward lands with #1349 PR 5).
export const BROADBAND_REFORMATS = 5
// Each effect kind: its base value and how earned values combine ('min' / 'max' keep the best; replacing series
// use 'min' or 'max' in the improving direction). Trial runs (state.runLevers) and the feature off read the base.
export const ACHIEVEMENT_EFFECT_KINDS = {
  pingDecay: { base: FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND, combine: 'min' },
  pingTap: { base: FILL_MULTIPLIER_TAP_BONUS_PERCENT, combine: 'max' },
}
// Secret achievement thresholds: theme switches in one session, the local-time hour window [from, to) (secrets
// carry no reward, so Night owl may read the device clock — epic #1046),
// the Terms round trip, unaffordable Buy taps in one session, and how many other secrets Onion routing needs.
export const SECRET_THEME_SWITCHES = 10
export const SECRET_NIGHT_OWL_HOURS = [2, 4]
// Flashbang: switching to the light theme between 22:00 and 06:00 local time.
export const SECRET_FLASHBANG_HOURS = [22, 6]
export const SECRET_TERMS_SKIM_MS = 3000
export const SECRET_PAYMENT_REQUIRED_TAPS = 10
export const SECRET_ONION_LAYERS = 10
export const SECRET_TEAR_ONE_LEAKS = 3
export const ACHIEVEMENT_DEFINITIONS = [
  { id: 'helloWorld', name: 'Hello, World', group: 'firstSession', trigger: 'Ping for the first time', short: 'Ping', shortBonus: 'Byte Generator unlocked.', condition: { kind: 'counter', key: 'pings', min: 1 } },
  { id: 'itCompiles', name: 'It compiles, ship it', group: 'firstSession', trigger: 'Compile for the first time', short: 'Compile', shortBonus: 'Starts automatic bit production', condition: { kind: 'byteCreated' } },
  { id: 'pingOfDeath', details: 'Counts every Ping you have ever made, across Purges and Reboots.', name: 'Ping of Death', group: 'firstSession', trigger: 'Ping 256 times', short: 'Ping ×256', shortBonus: 'Ping bonus lasts 2× as long', bonus: `Ping bonus fades ${PING_OF_DEATH_DECAY_RATE}%/s (was ${FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND}%/s)`, effect: { kind: 'pingDecay', value: PING_OF_DEATH_DECAY_RATE }, condition: { kind: 'counter', key: 'pings', min: 256 } },
  { id: 'pressAnyKey', name: 'Press any key', group: 'firstSession', trigger: `Ping ${PRESS_ANY_KEY_PINGS} times`, short: `Ping ×${PRESS_ANY_KEY_PINGS}`, shortBonus: `Each Ping +${PING_ACHIEVEMENT_TAP_BONUS_PERCENT}%`, bonus: `Each Ping adds ${PING_ACHIEVEMENT_TAP_BONUS_PERCENT}% bonus (was ${FILL_MULTIPLIER_TAP_BONUS_PERCENT}%)`, effect: { kind: 'pingTap', value: PING_ACHIEVEMENT_TAP_BONUS_PERCENT }, condition: { kind: 'counter', key: 'pings', min: PRESS_ANY_KEY_PINGS } },
  ...BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS.map((bits, i) => ({
    id: `bitrateGain${i + 1}`,
    name: ['Baud to the bone', 'Bit by bit', 'Full throttle'][i],
    group: 'firstSession',
    trigger: `Reach ${bits / BITS_PER_BYTE} B Capacity`,
    short: `${bits / BITS_PER_BYTE} B Capacity`,
    shortBonus: 'Bitrate ×2',
    bonus: i === 2 ? 'Bitrate ×2 (full pace)' : 'Bitrate ×2',
    ...(i === 2 ? { details: 'Full pace: Bitrate = √Capacity in B/s.' } : {}),
    condition: { kind: 'introCapacity', minBits: bits },
  })),
  { id: STORAGE_POOLS_ACHIEVEMENT_ID, name: 'Kibi, not Kilo', group: 'firstSession', trigger: 'Reach 1 KiB Data Stream capacity', short: '1 KiB Capacity', shortBonus: 'Unlocks Storage Pools', condition: { kind: 'storagePoolMilestone' } },
  ...[
    ['foundrySprint', 'Steady Does It', 'Apply 1× and let a Storage Pool fill', 'Fill Staging at 1×', '1 hour',
      'Apply 1× on a pool or the Data Stream and wait for an affected pool’s Staging to fill. No benchmark needed.'],
    ['foundrySlowWins', 'Quick Start', 'Apply a faster speed and reach 25% Staging', 'Reach 25% at a faster speed', '10 minutes',
      'After Steady Does It, apply a speed above 1× while Staging is below a quarter. Let an affected pool reach 25%.'],
    ['foundryHandoff', 'Local Control', 'Try a different speed in a TB+ pool', 'Use a different speed in a TB+ pool', '1 minute',
      'After Quick Start, apply a speed different from the Data Stream in a TB or larger pool. Let it reach full at 1× or 25% at a faster speed.'],
  ].map(([id, name, trigger, short, duration, details]) => ({
    id, name, trigger, short, details, group: 'foundrySpeed', shortBonus: `Speed cooldown ${duration}`, bonus: `Foundry speed cooldown: ${duration}`,
    condition: { kind: 'counter', key: id, min: 1 },
    ...(id === 'foundryHandoff' ? { reveal: { kind: 'foundrySpeedUnlocked', min: 4 } } : {}),
  })),
  // Reclamation: a short series by how many different Storage pools have been compacted at least once.
  // Levels 1-2 raise the within-pool disk-size step, levels 3-4 speed every Data Lake; level 5 (the grand reward) syncs Bitrate to Capacity (one Upgrade does both). The per-pool Bitrate exponent upgrades are separate: they come
  // directly from Compact Pool (`intro.poolExponentBonuses`), not from these achievements.
  ...RECLAMATION_POOL_THRESHOLDS.map((pools, i) => ({
    id: `reclaim${i + 1}`,
    name: ['Flush with success', 'Garbage, collected', "Marie Kondo'd", 'Swamp drained', 'The Great Flushening'][i],
    group: 'foundry',
    trigger: pools === 1 ? 'Flush a Storage pool for the first time' : i === RECLAMATION_POOL_THRESHOLDS.length - 1 ? 'Flush every Storage pool at least once' : `Flush ${pools} different Storage pools`,
    short: pools === 1 ? 'Flush a pool' : i === RECLAMATION_POOL_THRESHOLDS.length - 1 ? 'Flush every pool' : `Flush ${pools} pools`,
    ...describeReclamationReward(RECLAMATION_LEVEL_REWARDS[i]),
    condition: { kind: 'poolsCompacted', min: pools },
  })),
  ...TIER_DEFINITIONS.map((tier, index) => ({
    id: `tier${String(index + 1).padStart(2, '0')}Bought`,
    name: TIER_ACHIEVEMENT_NAMES[index],
    group: 'tierLadder',
    trigger: `Buy your first ${tier.name}`,
    short: `Buy ${tier.symbol}`,
    ...(index === 0 && {
      shortBonus: `+${STARTER_LEVEL_MULTIPLIER_BONUS} per-level multiplier`,
      bonus: `Per-level multiplier ×${PURCHASE_MILESTONE_MULTIPLIER_BASE.toFixed(1)} → ×${(PURCHASE_MILESTONE_MULTIPLIER_BASE + STARTER_LEVEL_MULTIPLIER_BONUS).toFixed(1)}`,
    }),
    condition: { kind: 'tierPurchased', tierId: tier.id },
  })),
  { id: 'quettaSpent', details: 'You must click Restage yourself; Auto Restage does not count. Afterwards Quettabytes arrive 1 every 10 s at 1 completed level, every 5 s at 10, every 3.33 s at 100.', name: 'Quetta broke', group: 'tierLadder', trigger: 'Restage while holding 0 Quettabytes', short: 'Restage at 0 QB', reveal: { kind: 'anyOf', conditions: [{ kind: 'tierPurchased', tierId: 'tier10' }, { kind: 'achievementEarned', id: 'tier10Bought' }] }, shortBonus: 'QB credited without balance', bonus: 'Quettabytes credited regardless of balance', condition: { kind: 'counter', key: 'emptyRestages', min: 1 } },
  { id: 'mooresLaw', name: "Moore's Law", group: 'earlyFactory', trigger: `Scale Up twice within ${MOORES_LAW_WINDOW_SECONDS} seconds of play`, short: `Scale Up ×2 in ${MOORES_LAW_WINDOW_SECONDS} s`, reveal: { kind: 'anyOf', conditions: [{ kind: 'scaleUpRevealed' }, { kind: 'achievementEarned', id: 'mooresLaw' }] }, condition: { kind: 'counter', key: 'quickScaleUps', min: 1 } },
  { id: 'tickTock', name: 'Tick tock', group: 'earlyFactory', trigger: 'Buy your first Accelerate level', short: 'Accelerate 1', condition: { kind: 'clockSpeedLevel', min: 1 } },
  { id: 'megahertzMyth', name: 'Megahertz myth', group: 'earlyFactory', trigger: 'Reach Accelerate level 10', short: 'Accelerate 10', shortBonus: 'Accelerate starts at 10 B', bonus: 'Accelerate starts at 10 B instead of 1,000 B.', condition: { kind: 'clockSpeedLevel', min: 10 } },
  { id: 'warrantyVoid', name: 'Warranty void', group: 'earlyFactory', trigger: 'Overclock for the first time', short: 'Overclock', reveal: { kind: 'anyOf', conditions: [{ kind: 'tierPurchased', tierId: 'tier10' }, { kind: 'achievementEarned', id: 'tier10Bought' }] }, condition: { kind: 'overclocked' } },
  { id: BUY_MAX_ACHIEVEMENT_ID, details: 'Any button on any screen works, as long as all ten clicks are on the same one. Automation does not count, and clicking a different button in between starts the count over. Buy max makes each purchase buy every affordable level.', name: 'Click fast, buy max', group: 'earlyFactory', trigger: `Click one button ${BUY_MAX_RUSH_CLICKS}× within 1 second`, short: `Click ×${BUY_MAX_RUSH_CLICKS} in 1 s`, shortBonus: 'Unlocks Buy max', bonus: 'Unlocks Buy max (Firmware → Prestige)', progressLabel: 'Best', condition: { kind: 'anyOf', conditions: [{ kind: 'counter', key: 'maxRapidClicks', min: BUY_MAX_RUSH_CLICKS }, { kind: 'legacyBuyMax' }] } },
  ...LEVEL_POWER_ACHIEVEMENT_TIER_NUMBERS.map((tierNumber, i) => ({
    id: `levelPower${i + 1}`,
    name: ['High five', 'Five alive', 'Take five', 'The Fifth Element', 'Jackson 5', 'Six pack', 'Lucky seven', 'Eight is enough', 'Cloud nine', 'Perfect ten'][i],
    group: 'levelPower',
    trigger: `Complete ${getLevelPowerAchievementLevel(tierNumber)} levels on ${TIER_DEFINITIONS[tierNumber - 1].name}`,
    short: `${TIER_DEFINITIONS[tierNumber - 1].symbol} level ${getLevelPowerAchievementLevel(tierNumber)}`,
    shortBonus: `+${LEVEL_POWER_ACHIEVEMENT_BONUS} per-level multiplier`,
    bonus: `Per-level multiplier +${LEVEL_POWER_ACHIEVEMENT_BONUS} (×${LEVEL_POWER_MAX_MULTIPLIER} with all ten)`,
    condition: { kind: 'tierLevel', tierId: TIER_DEFINITIONS[tierNumber - 1].id, min: getLevelPowerAchievementLevel(tierNumber) + 1 },
  })),
  { id: 'overclockStep1', name: 'Patient Overclock', group: 'overclockStep', short: `First Overclock at ${PATIENT_OVERCLOCK_ACHIEVEMENT_LEVEL}+`, shortBonus: 'Overclock step −1', trigger: `First Overclock of a Purge at ${PATIENT_OVERCLOCK_ACHIEVEMENT_LEVEL}+ levels`, bonus: 'Overclock step +4 → +3', details: 'Levels are completed last-tier levels. The Overclock step is how many more completed levels each later Overclock needs than the one before.', condition: { kind: 'counter', key: 'maxFirstOverclock', min: PATIENT_OVERCLOCK_ACHIEVEMENT_LEVEL } },
  { id: 'overclockStep2', name: 'Overclock fast', group: 'overclockStep', short: `Purge with ≤${OVERCLOCK_FAST_SCALE_UP_CAP} Scale Ups per Overclock`, shortBonus: 'Overclock step −1', trigger: `Purge with ≤${OVERCLOCK_FAST_SCALE_UP_CAP} Scale Ups per Overclock`, bonus: 'Overclock step +3 → +2', details: `After earning Patient Overclock, reach Overclock readiness and Purge. The Scale Up counter must stay at ${OVERCLOCK_FAST_SCALE_UP_CAP} or less in each stretch, including the stretch before Purge. Each Overclock starts a new count. Scale Up Head Start counts; Accelerate is allowed.`, condition: { kind: 'counter', key: 'acceleratelessOverclocks', min: 1 } },
  { id: 'overclockStep3', name: 'Beyond Googol', group: 'overclockStep', short: `DeGoogol, Overclock at ${OVERFLOW_OVERCLOCK_ACHIEVEMENT_LEVEL}+`, shortBonus: 'Overclock step −1', trigger: `After DeGoogol, Overclock at ${OVERFLOW_OVERCLOCK_ACHIEVEMENT_LEVEL}+ levels`, bonus: 'Overclock step +2 → +1', details: 'Counts only after Overclock fast. Levels are completed last-tier levels.', condition: { kind: 'counter', key: 'overflowDeepOverclock', min: 1 } },
  // Power group (#1051). Stack Overflow / Turbo button are recorded by activateComputeBoost.
  { id: 'powerUser', name: 'Power user', group: 'power', trigger: 'Unlock Power (find it under the Data tab)', short: 'Unlock Power', condition: { kind: 'powerPageUnlocked' } },
  { id: 'batteriesIncluded', name: 'Batteries included', group: 'power', trigger: 'Build your first Battery', short: 'First Battery', condition: { kind: 'computeEntityBuilt', fromIndex: 1 } },
  { id: 'turboButton', name: 'Turbo button', group: 'power', trigger: 'Activate your first Turbo Boost', short: 'First Turbo', condition: { kind: 'counter', key: 'turboBoosts', min: 1 } },
  { id: 'stackOverflow', name: 'Stack Overflow', group: 'power', trigger: 'Stack a Boost to its maximum', short: 'Max Boost stack', condition: { kind: 'counter', key: 'maxBoostStack', min: 1 } },
  { id: 'coldFusion', name: 'Cold fusion', group: 'power', trigger: 'Build your first Fusion', short: 'First Fusion', condition: { kind: 'computeEntityBuilt', fromIndex: 9 } },
  // First Purge and after (#1051). Lifetime Purge counts survive Reboot (`purge.count` does not).
  { id: 'justGoogolIt', name: 'Just Googol it', group: 'firstPurge', trigger: 'Reach 1 Googol Bytes', short: '1 Googol Bytes', reveal: { kind: 'storageUnlocked' }, condition: { kind: 'googolReached' } },
  // Remind me later, Look ma, no hands, Oh, it's still a clicker game! and Kernel panic are secrets (Dark web); the
  // rewards planned for them moved to Hibernate, DevOps, Press any key and Broadband (#1349).
  { id: 'remindMeLater', name: 'Remind me later', group: 'secrets', secret: true, trigger: 'Leave a Purge pending for over 1 hour of play', short: 'Purge pending >1 h', shortBonus: "A snooze button for your snooze button", condition: { kind: 'purgeWait' } },
  { id: 'nap', name: 'Nap', group: 'firstPurge', trigger: 'Stay away for 4 hours in one go', short: '4 h away', progressLabel: 'Best (h)', condition: { kind: 'counter', key: 'longestSleepHours', min: 4 } },
  { id: 'siesta', name: 'Siesta', group: 'firstPurge', trigger: 'Stay away for 8 hours in one go', short: '8 h away', progressLabel: 'Best (h)', condition: { kind: 'counter', key: 'longestSleepHours', min: 8 } },
  { id: 'sweetDreams', name: 'Sweet Dreams', group: 'firstPurge', trigger: 'Stay away for 16 hours in one go', short: '16 h away', progressLabel: 'Best (h)', condition: { kind: 'counter', key: 'longestSleepHours', min: 16 } },
  { id: 'hibernate', name: 'Hibernate', group: 'firstPurge', trigger: 'Stay away for 24 hours in one go', short: '24 h away', progressLabel: 'Best (h)', condition: { kind: 'counter', key: 'longestSleepHours', min: 24 } },
  { id: 'startAllOver', name: 'Wait, do I start all over?', group: 'firstPurge', trigger: 'Purge for the first time', short: 'Purge', condition: { kind: 'lifetimePurges', min: 1 } },
  { id: 'tenTypes', name: 'There are 10 types of people', group: 'firstPurge', trigger: 'Purge at least 2 times', short: 'Purge ×2', condition: { kind: 'lifetimePurges', min: 2 } },
  { id: 'scriptKiddie', name: 'Script kiddie', group: 'firstPurge', trigger: 'Unlock your first autobuyer', short: 'First autobuyer', condition: { kind: 'autobuyers', mode: 'any' } },
  {
    id: 'jumpTheQueue', name: 'Jump the Queue', group: 'firstPurge',
    reveal: { kind: 'autobuyers', mode: 'any' },
    short: 'Start 3 tiers ahead of autobuyers',
    trigger: 'Start 3 tiers ahead of a lower autobuyer',
    details: 'Your chosen tier must have zero owned units and an unlocked autobuyer. A lower tier must own units and have an enabled autobuyer that can afford its next purchase from the same Bits balance before you buy. The current Buy mode decides whether it needs one unit or the rest of a level. Each tier counts once, across resets. Afterwards tier autobuyers prioritize tiers with zero owned units, in KB → QB order within each group.',
    shortBonus: 'Autobuyers start empty tiers first',
    bonus: 'Autobuyers fill empty tiers first',
    condition: { kind: 'queueJumpTiers', min: 3 },
  },
  { id: 'hex10', name: '0x10', group: 'firstPurge', trigger: 'Purge at least 16 times', short: 'Purge ×16',
    shortBonus: 'Purge Dividend level 1, free', bonus: 'Unlocks a 10% Purge Dividend',
    condition: { kind: 'lifetimePurges', min: PURGE_DIVIDEND_UNLOCK_PURGES } },
  { id: 'cronJob', name: 'Cron job', group: 'firstPurge', trigger: 'Unlock every tier autobuyer', short: 'All autobuyers', condition: { kind: 'autobuyers', mode: 'all' } },
  { id: 'noHands', name: 'Look ma, no hands', group: 'secrets', secret: true, trigger: 'Purge with no manual tier purchase', short: 'Hands-free Purge', shortBonus: "A round of applause. No hands involved.", condition: { kind: 'counter', key: 'handsFreePurges', min: 1 } },
  { id: 'stillClicker', name: "Oh, it's still a clicker game!", group: 'secrets', secret: true, trigger: 'Ping while every tier autobuyer is unlocked', short: 'Ping, all automated', shortBonus: "A mouse click, signed by the mouse", condition: { kind: 'counter', key: 'automatedPings', min: 1 } },
  // Late Purge layer (#1051).
  { id: 'lossless', name: 'Lossless', group: 'latePurge', trigger: 'Buy your first Compression level', short: 'Compression 1', condition: { kind: 'doublePpLevel', min: 1 } },
  { id: 'middleOut', name: 'Middle-out', group: 'latePurge', trigger: `Reach Compression level ${MIDDLE_OUT_COMPRESSION_LEVEL}`, short: `Compression ${MIDDLE_OUT_COMPRESSION_LEVEL}`, condition: { kind: 'doublePpLevel', min: MIDDLE_OUT_COMPRESSION_LEVEL } },
  { id: 'zipBomb', name: 'Zip bomb', group: 'latePurge', trigger: 'Compress until 1 power earns 1 PP', short: '1 power per PP', condition: { kind: 'onePowerPerPp' } },
  { id: 'howHardCanItBe', name: 'How hard can it be?', group: 'factoryChallenges', trigger: 'Enter your first challenge', short: 'Enter a challenge', shortBonus: 'No points. Still worth a star.', condition: { kind: 'challengeMilestone', check: 'entered' } },
  { id: 'altF4', name: 'Alt+F4', group: 'factoryChallenges', trigger: 'Exit a challenge', short: 'Exit a challenge', shortBonus: 'No points. Still worth a star.', condition: { kind: 'challengeMilestone', check: 'exited' } },
  { id: 'f1ForHelp', name: 'F1 for help', group: 'factoryChallenges', trigger: 'Complete F1', short: 'Complete F1', condition: { kind: 'challengeMilestone', check: 'completed', id: 'F1' } },
  { id: 'f5f5f5', name: 'F5 F5 F5', group: 'factoryChallenges', trigger: 'Survive three refreshes in one F5 run', short: '3 refreshes in F5', condition: { kind: 'challengeMilestone', check: 'runRefreshes', min: 3 } },
  { id: 'outOfMemory', name: 'Out of memory', group: 'factoryChallenges', trigger: 'Complete F8', short: 'Complete F8', condition: { kind: 'challengeMilestone', check: 'completed', id: 'F8' } },
  { id: 'blueScreen', name: 'Blue Screen', group: 'factoryChallenges', trigger: 'Lose a cycle to Bit Rot in F9', short: 'Bit Rot restart', shortBonus: 'No points. Still worth a star.', condition: { kind: 'challengeMilestone', check: 'bitRotLoss' } },
  { id: 'functionRow', name: 'Function row', group: 'factoryChallenges', trigger: 'Complete F1–F12', short: 'Complete F1–F12', shortBonus: 'No points. Still worth a star.', condition: { kind: 'challengeMilestone', check: 'completedRange', from: 1, to: 12 } },
  { id: 'f13Exists', name: 'F13 exists, apparently', group: 'factoryChallenges', trigger: 'Complete any challenge past F12', short: 'Complete F13+', shortBonus: 'No points. Still worth a star.', condition: { kind: 'challengeMilestone', check: 'completedAbove', number: 12 } },
  { id: 'brokenPencil', name: 'Broken Pencil', group: 'factoryChallenges', trigger: 'Win a Factory challenge you have already beaten', short: 'Win a repeated Factory challenge', shortBonus: 'No points. Still worth a star.', condition: { kind: 'counter', key: 'factoryChallengeRepeatWin', min: 1 } },
  { id: 'whileTrue', name: 'while (true)', group: 'latePurge', trigger: 'Run Auto-Purge at a 1 second interval', short: 'Auto-Purge 1 s', condition: { kind: 'fastAutoPurge' } },
  { id: 'notABug', name: "It's not a bug, it's a feature", group: 'latePurge', trigger: 'Pass 1 Googol Bytes in Overflow mode', short: 'Googol in Overflow', reveal: { kind: 'fastAutoPurge' }, condition: { kind: 'overflowPastGoogol' } },
  { id: 'bit64', name: '64-bit upgrade', group: 'latePurge', trigger: 'Purge at least 64 times', short: 'Purge ×64', condition: { kind: 'lifetimePurges', min: 64 } },
  { id: 'devOps', name: 'DevOps', group: 'latePurge', trigger: 'Unlock every global automation', short: 'Unlock every automation', condition: { kind: 'allGlobalAutomations' } },
  { id: 'someoneElsesComputer', name: "The cloud is just someone else's computer", group: 'latePurge', trigger: 'Buy your first Supercloud', short: 'First Supercloud', reveal: { kind: 'computeFlopsPageUnlocked' }, condition: { kind: 'superCloudOwned' } },
  // Reboot (#1051).
  { id: 'offAndOn', name: 'Have you tried turning it off and on again?', group: 'reboot', trigger: 'Reboot for the first time', short: 'Reboot', condition: { kind: 'eraCount', min: 1 } },
  { id: 'rmRf', name: 'rm -rf', group: 'reboot', trigger: 'Reformat the Byte Foundry', short: 'Reformat Foundry', condition: { kind: 'counter', key: 'reformats', min: 1 } },
  { id: 'broadband', name: 'Broadband', group: 'reboot', trigger: `Reformat the Byte Foundry ${BROADBAND_REFORMATS} times`, short: `Reformat Foundry ×${BROADBAND_REFORMATS}`, condition: { kind: 'counter', key: 'reformats', min: BROADBAND_REFORMATS } },
  { id: 'kernelPanic', name: 'Kernel panic', group: 'secrets', secret: true, trigger: 'Reboot twice within an hour of play', short: 'Reboot ×2 in 1 h', shortBonus: "A rubber duck in crisis counselling", condition: { kind: 'counter', key: 'quickReboots', min: 1 } },
  // Secrets: earned by curiosity; shown as ??? until earned; their reward text is fictional, with no gameplay effects. RTFM: an achievement's ⓘ opened the Manual (`manualLinks`).
  { id: 'blinkOfAnEye', name: 'Blink of an eye', group: 'secrets', secret: true, short: 'Upgrade any autobuyer to 100 ms or less', shortBonus: "A photo of your eyelids, from the inside", condition: { kind: 'counter', key: 'fastAutobuyerUpgrade', min: 1 } },
  { id: 'selfDestructMessage', name: 'This message will self-destruct in 5 seconds', group: 'secrets', secret: true, short: 'Set achievement notifications to 5 seconds', shortBonus: "A receipt that’s already ash", condition: { kind: 'counter', key: 'selfDestructMessage', min: 1 } },
  { id: 'titleDeed', name: 'Title Deed', group: 'secrets', secret: true, short: 'Expand a title to read its description', shortBonus: 'A deed to one square pixel', condition: { kind: 'counter', key: 'titleDescriptionOpened', min: 1 } },
  { id: 'feelingWacky', name: 'Im feeling wacky', group: 'secrets', secret: true, short: 'Jump to the first Manual search result', shortBonus: 'A search engine with no brakes', condition: { kind: 'counter', key: 'manualLuckySearch', min: 1 } },
  { id: 'bitsOrBytes', name: '2B || ~2b?', group: 'secrets', secret: true, short: 'Select both Buy modes', shortBonus: 'A bit part in Hamlet.', unlockFlavor: 'That’s the question.', condition: { kind: 'counter', key: 'buyModesTried', min: 3 } },
  { id: 'loremIpsum', name: 'Lorem Ipsum', group: 'secrets', secret: true, short: 'Find the filler text in the Manual', shortBonus: 'Placeholder reward goes here', condition: { kind: 'counter', key: 'manualPlaceholderOpened', min: 1 } },
  { id: 'writeThatDown', name: 'Write that down!', group: 'secrets', secret: true, short: 'Make a local backup of your progress', shortBonus: 'A pen with unlimited undo', condition: { kind: 'counter', key: 'manualBackupMade', min: 1 } },
  { id: 'rtfm', name: 'RTFM', group: 'secrets', secret: true, trigger: 'Open the Manual from an achievement', short: 'Tap an achievement ⓘ', shortBonus: "A bookmark for the page you won’t read", condition: { kind: 'counter', key: 'manualLinks', min: 1 } },
  { id: 'darkModeEnjoyer', name: 'Dark mode enjoyer', group: 'secrets', secret: true, trigger: `Switch the theme ${SECRET_THEME_SWITCHES} times in one session`, short: `Switch theme ${SECRET_THEME_SWITCHES}× in a session`, shortBonus: "Sunglasses for your monitor", condition: { kind: 'counter', key: 'themeSwitches', min: SECRET_THEME_SWITCHES } },
  { id: 'notFound', name: '404 Not Found', group: 'secrets', secret: true, short: 'Open the onion address on the Dark Web', shortBonus: 'An onion with no forwarding address', condition: { kind: 'counter', key: 'darkWebAddressTapped', min: 1 } },
  { id: 'theCodeIsALie', name: 'The Code Is a Lie', group: 'secrets', secret: true, short: 'Tap Cheat Codes in the Manual', shortBonus: 'A slice of cake that isn’t there', condition: { kind: 'counter', key: 'manualCheatCodesOpened', min: 1 } },
  { id: 'ctrlAltDel', name: 'Ctrl+Alt+Del', group: 'secrets', secret: true, short: 'Open the Task Manager', shortBonus: "One spare Ctrl key. Still no Esc.", condition: { kind: 'counter', key: 'taskManagerOpened', min: 1 } },
  { id: 'agreeToTerms', name: 'I have read and agree to the Terms', group: 'secrets', secret: true, trigger: `Open the Terms and return within ${SECRET_TERMS_SKIM_MS / 1000} s`, short: `Skim the Terms in ${SECRET_TERMS_SKIM_MS / 1000} s`, shortBonus: "A diploma in not reading the fine print", condition: { kind: 'counter', key: 'termsSkimmed', min: 1 } },
  { id: 'areYouSure', name: 'Are you sure? [y/N]', group: 'secrets', secret: true, short: 'Cancel a confirmation', shortBonus: "A trophy for almost doing something", condition: { kind: 'counter', key: 'confirmCancels', min: 1 } },
  { id: 'paymentRequired', name: '402 Payment Required', group: 'secrets', secret: true, trigger: `Tap an unaffordable Buy ${SECRET_PAYMENT_REQUIRED_TAPS} times in a session`, short: `Tap ${SECRET_PAYMENT_REQUIRED_TAPS}× on a Buy you can't afford`, shortBonus: "A coupon for one free declined payment", condition: { kind: 'counter', key: 'unaffordableTaps', min: SECRET_PAYMENT_REQUIRED_TAPS } },
  { id: 'nightOwl', name: 'Night owl', group: 'secrets', secret: true, trigger: `Play between ${SECRET_NIGHT_OWL_HOURS[0]} and ${SECRET_NIGHT_OWL_HOURS[1]} AM`, short: `Play at ${SECRET_NIGHT_OWL_HOURS[0]}–${SECRET_NIGHT_OWL_HOURS[1]} AM`, shortBonus: "A mug of imaginary coffee", condition: { kind: 'counter', key: 'nightOwl', min: 1 } },
  { id: 'flashbang', name: 'Flashbang', group: 'secrets', secret: true, trigger: `Switch to the light theme between ${SECRET_FLASHBANG_HOURS[0]}:00 and ${SECRET_FLASHBANG_HOURS[1]}:00`, short: 'Go light theme at night', shortBonus: "An apology from the colour white", condition: { kind: 'counter', key: 'flashbang', min: 1 } },
  { id: 'webCrawler', name: 'Web crawler', group: 'secrets', secret: true, trigger: 'Visit every page in the menu in one session', short: 'Visit every page in a session', shortBonus: "A tiny pair of shoes. You need four.", condition: { kind: 'counter', key: 'webCrawler', min: 1 } },
  // Onion routing: earned from the other secrets (detected the pass after the 10th lands).
  { id: 'onionRouting', name: 'Onion routing', group: 'secrets', secret: true, trigger: `Earn ${SECRET_ONION_LAYERS} other secret achievements`, short: `Peel ${SECRET_ONION_LAYERS} secret layers`, shortBonus: "An onion that refuses to identify itself", condition: { kind: 'secretsEarned', min: SECRET_ONION_LAYERS } },
  { id: 'upsideDownMonitor', name: 'Why is my monitor upside down?', group: 'secrets', secret: true, short: 'Keep the Factory upside down for 10 seconds', shortBonus: 'A gravity-defying warranty.', unlockFlavor: 'Nothing wrong with the hardware. It’s the software that flipped.', invertToast: true, condition: { kind: 'counter', key: 'factoryUpsideDown', min: 1 } },
  { id: 'pandorasBox', name: 'Pandora’s Box', group: 'secrets', secret: true, short: 'Open your first Dark Web leak', shortBonus: 'A box with no undo button.', unlockFlavor: 'The FBI would like to know your location.', condition: { kind: 'counter', key: 'firstDarkWebLeakOpened', min: 1 } },
  { id: 'tearOne', name: 'Tear One', group: 'secrets', secret: true, trigger: `Open ${SECRET_TEAR_ONE_LEAKS} different leak details in one visit`, short: 'Read three discovered leaks in one visit', shortBonus: 'One tissue, end-to-end encrypted.', unlockFlavor: 'Peel back enough layers and even incognito can’t hide the tears.', condition: { kind: 'counter', key: 'darkWebLeaksRead', min: SECRET_TEAR_ONE_LEAKS } },
  { id: 'popcorn', name: 'Popcorn', group: 'reboot', trigger: `Earn ${POPCORN_KERNELS} Kernels in total`, short: `${POPCORN_KERNELS} Kernels`, condition: { kind: 'kernelsEarned', min: POPCORN_KERNELS } },
].map(def => ({ secret: false, platformDependent: false, progressLabel: null, details: null, trigger: null, bonus: null, rewardReplaces: null, effect: null, short: null, shortBonus: null, reveal: undefined, ...def }))
// Achievements that are ordered steps of one entity render as ONE row with levels on the page. Display-only:
// each step keeps its own id (earned state, toasts, bonuses and saves are unchanged). Steps list in level order.
export const ACHIEVEMENT_SERIES = [
  { id: 'ping', name: 'Ping', members: ['helloWorld', 'pingOfDeath', 'pressAnyKey'] },
  { id: 'bitrateGain', name: 'Bitrate gain', members: BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS.map((_, i) => `bitrateGain${i + 1}`) },
  { id: 'poolReset', name: 'Reclamation', members: RECLAMATION_POOL_THRESHOLDS.map((_, i) => `reclaim${i + 1}`) },
  { id: 'tierBought', name: 'First purchase', members: TIER_DEFINITIONS.map((_, i) => `tier${String(i + 1).padStart(2, '0')}Bought`) },
  { id: 'accelerate', name: 'Accelerate', members: ['tickTock', 'megahertzMyth'] },
  { id: 'levelPower', name: 'Level power', members: LEVEL_POWER_ACHIEVEMENT_TIER_NUMBERS.map((_, i) => `levelPower${i + 1}`) },
  { id: 'overclockStep', name: 'Overclock step', members: ['overclockStep1', 'overclockStep2', 'overclockStep3'] },
]
export const ACHIEVEMENT_SERIES_BY_MEMBER = Object.fromEntries(
  ACHIEVEMENT_SERIES.flatMap(series => series.members.map((id, i) => [id, { ...series, level: i + 1 }])),
)
export const ACHIEVEMENT_BY_ID = Object.fromEntries(ACHIEVEMENT_DEFINITIONS.map(def => [def.id, def]))
// Base PP earning rate beyond Googol: 1 PP per this many additional money-exponent "powers"
// (orders of magnitude above GOOGOL's own 10^100 exponent). Each Compression upgrade halves this
// until 1 power per PP, then doubles PP per power instead (see getPrestigePowersPerPp/
// getPrestigePpPerPower in engine.js).
export const PRESTIGE_POWERS_PER_PP_BASE = 64
// Each Compression upgrade costs 10^(level+1) PP — 10, 100, 1_000, …
export const PRESTIGE_DOUBLE_PP_UPGRADE_COST_BASE = 10
// The global tick fires 10x a second (a sub-second granularity, not "one tick = one real
// second") — engine.js's tickGame receives elapsedSeconds = TICK_RATE_MS / 1000 = 0.1 per call,
// and every real-world-time-based rate (autobuyer/Auto-Prestige attempt budgets) is explicitly
// scaled by elapsedSeconds so real-world cadence stays identical to a slower tick rate; only the
// update granularity (and animation smoothness) increases.
export const TICK_RATE_MS = 100

// --- Byte Foundry (pre-game intro) --- see docs/ECONOMY_REFERENCE.md's "Byte Foundry" section and
// createInitialGameState's `intro` field in engine.js. Its bit balance/capacity/production
// multiplier are a currency pool entirely separate from Money (resources.base) until the
// manual/auto conversions into owned Kilobytes described below.
// Starting/current cap on the intro's bit balance — both tapping and passive production stop
// crediting bits once the balance reaches this (see tapIntroBit/tickIntroProduction in engine.js).
export const INTRO_STARTING_CAPACITY = 8
export const INTRO_CAPACITY_UPGRADE_BASE_SECONDS = 10
export const INTRO_CAPACITY_UPGRADE_STEP_SECONDS = 3.5
export const INTRO_BITRATE_UPGRADE_SECONDS = 6
// Step between adjacent levels on the shared binary Capacity ladder (1 Byte → 2 → 4 → …). Used to
// describe the common level table pools draw start/end bounds from — not a player-facing Sacrifice
// multiplier anymore (#506 / Revision 2 of #456). Kept so docs/tests can name the ladder spacing.
export const INTRO_CAPACITY_DOUBLING_STEP = 2
// Upgrade Capacity below the 1 KiB Storage unlock multiplies by this instead (1 B → 10 B → 100 B → 1 KiB),
// so the opening is three jumps rather than ten doublings. See getNextIntroCapacity in engine.js.
export const INTRO_OPENING_CAPACITY_STEP = 10
// Kilobytes output multiplier for the first Factory run only: it ends at the first Scale Up (see isFirstFactoryRun).
export const FIRST_RUN_PRODUCTION_MULTIPLIER = 10
// Shared binary-unit ladder step for Data Stream Buffer display ONLY — 1 KiB = 1024 Bytes (vs. a
// Disk's own SI 1 KB = 1000 Bytes; see MEMORY_BINARY_UNIT_SYMBOLS/getMemoryUnit in engine.js). The
// Data Stream card's own balance/Buffer figure stays binary-denominated — this step governs that
// display rounding only. It no longer governs where a pool's own Capacity end bound actually
// lands (see POOL_CAPACITY_SI_STEP below) — Storage pools use SI units for all purposes.
export const MEMORY_BINARY_UNIT_STEP = 1024
// Per-pool Memory Capacity end bounds land on clean SI powers of 1000 Bytes (100 KB, 100 MB,
// 100 GB, …), not the binary powers of 1024 a raw Capacity-×2 doubling ladder would naturally produce (1 MiB,
// 1 GiB, …) — Storage pools use SI units for all purposes, including their own Capacity ceiling,
// so the underlying value itself must land on an SI-round number, not merely its display. A pure
// binary doubling sequence (1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, …) can be corrected onto
// an SI-round endpoint with a single deviation per decade of 10 doublings: instead of doubling from
// 64 to 128, the 10th doubling of a decade steps from 64 to 125 (×1.953125, not ×2) and then
// resumes ordinary doubling (125 → 250 → 500 → 1000) — landing exactly on 1000 (not 1024) after
// every 10 doublings, and on 1000^d after every 10d doublings. Every pool boundary below sits at a
// whole multiple of 10 doublings from the 1-Byte floor, so this reduces to a plain power of this
// constant rather than needing the full per-step mantissa sequence — see
// docs/DESIGN_HISTORY.md for the derivation and the reasoning for exactly this switchover point.
export const POOL_CAPACITY_SI_STEP = 1000
// Pool 1 (Kilobyte pool) Memory Capacity end bound, in bits — exactly 100 KB (SI, 100,000 Bytes),
// which happens to exactly equal the pool's largest Disk's own FACE VALUE (100 KB) — the buffer,
// once completely full, funds exactly one Provision Disk funding PASS of that last disk (see
// DISK_BUILD_COST_MULTIPLIER/provisionDisk in engine.js), not its whole build cost. Reduced 10x
// from an earlier 1 MB bound (which matched the last disk's full 10x build cost, back when
// Provision Disk was paid in one lump sum) once that payment split into
// DISK_BUILD_COST_MULTIPLIER (10) passes of the disk's own face value each — a pool's buffer only
// ever needs to hold one pass at a time now, so its ceiling only needs to reach that one pass, not
// the full cost. See getStoragePoolMemoryBounds / docs/DESIGN_HISTORY.md. Alias of pool 1's
// endBits so existing call sites stay stable. The divisor below is a literal 10 (not a reference to
// DISK_BUILD_COST_MULTIPLIER, which is declared later in this file) — both are the same value by
// design, see the "Byte Foundry Storage (Disks)" section further down.
export const INTRO_CAPACITY_CAP_BITS = (BITS_PER_BYTE * POOL_CAPACITY_SI_STEP ** 2) / 10
// Per-pool Memory Capacity window (#506, corrected to SI — see POOL_CAPACITY_SI_STEP above).
// startBits is always the common 1-Byte floor; endBits is exactly 100 × 1000^poolIndex Bytes (pool
// 1 → 100 KB, pool 2 → 100 MB, pool 3 → 100 GB, …) — 10x smaller than an earlier
// 1000^(poolIndex+1)-Byte bound now that a pool's buffer only ever needs to hold ONE Provision Disk
// funding pass (the disk's own face value) at a time, not its whole DISK_BUILD_COST_MULTIPLIER-times
// cost (see INTRO_CAPACITY_CAP_BITS above). Pools do not use Sacrifice doubling — Capacity is
// delimited by these bounds directly. poolIndex is 1-based.
export const getStoragePoolMemoryBounds = (poolIndex = 1) => {
  const index = Math.max(1, Math.floor(Number(poolIndex) || 1))
  return {
    startBits: INTRO_STARTING_CAPACITY,
    // Divide BITS_PER_BYTE by DISK_BUILD_COST_MULTIPLIER FIRST, then multiply by the SI_STEP power
    // — not the other way around. At pool 10 (the last pool), multiplying first and dividing after
    // loses the last IEEE-754 bit (8e32 computed as 7.999999999999999e32), landing the ceiling
    // JUST below getDiskLadderSizeBits(30) — its own largest disk's face value — so
    // Math.floor(bufferBits / size) in provisionDisk would permanently read 0 for a completely full
    // buffer, blocking that pool's final disk array from ever collecting even one funding pass.
    // This ordering is exact (to within a few ULPs, well inside toBeCloseTo(1, 9)) for every pool
    // 1-10 — see the "each pool's Capacity end bound exactly equals its own largest disk's FACE
    // VALUE" test in engine.test.js, now covering the full range.
    endBits: (BITS_PER_BYTE / DISK_BUILD_COST_MULTIPLIER) * (POOL_CAPACITY_SI_STEP ** (index + 1)),
  }
}
// Data Stream Speed is DERIVED from the Speed basis (see getIntroProductionRate in engine.js), not
// independently priced: Speed = (basis in Bytes) ^ exponent B/s, and the basis can never exceed
// Capacity, so base Speed <= Capacity ^ exponent. The exponent (getDataStreamSpeedExponent in engine.js)
// starts at DATA_STREAM_SPEED_EXPONENT_BASE. Every new Storage pool closes 10% of the remaining
// gap to 1.0. Within each pool, disk sizes initially close 10% of the gap to the *next pool's*
// exponent (equivalent to retaining 99% of the gap to 1.0 per array step). The first two
// successful Compact Pool resets permanently upgrade that pool's respective array steps to
// close 10% of the gap to 1.0 instead. See getDataStreamSpeedExponent in engine.js.
// Pool Bandwidth is capped by Capacity ^ the same exponent. At the starting Capacity (1 Byte) Speed is exactly 1 Byte/sec
// (8 bits/sec), matching a manual tap's own base amount (see tapIntroBit/getIntroProductionRate).
export const DATA_STREAM_SPEED_EXPONENT_BASE = 0.5
export const DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED = 0.9
// One-time cost, in bits, to combine your first 8 tapped bits into the Byte generator (see
// combineIntroByte in engine.js) — equal to the starting capacity, since that's exactly how many
// bits tapping alone can hold before the Byte exists to start producing more.
export const INTRO_BYTE_COMBINE_COST = INTRO_STARTING_CAPACITY
// Manual conversion rate: this many intro bits become 1 Kilobyte unit in the main game (see
// convertIntroBitsToKilobytes in engine.js) — equal to BITS_PER_BYTE (8) × Kilobytes' own real
// baseCost (1E3 Bits) in TIER_DEFINITIONS above (see getIntroKilobyteConversionCost's own
// BITS_PER_BYTE multiplication in engine.js), so this starting rate lines up with tier01's actual
// starting per-unit cost once expressed in bits.
export const INTRO_BITS_PER_KILOBYTE_CONVERSION = 8000
// Buffer / pool Memory Capacity threshold at which the manual "convert bits to a Kilobyte" action
// becomes available (see isIntroConversionUnlocked in engine.js). Capacity reaches this threshold
// through the full-Buffer Capacity ×2 ladder rather than snapping on Combine / normalize /
// Era-with-byteCreated. Historically also equal to the first
// conversion's starting balance cost at INTRO_BITS_PER_KILOBYTE_CONVERSION.
export const INTRO_CONVERSION_UNLOCK_CAPACITY = INTRO_BITS_PER_KILOBYTE_CONVERSION

// --- Byte Foundry fill-based Speed/Bandwidth multiplier --- see getDataStreamEffectMultiplier/
// getPoolEffectMultiplier/tickFillMultiplierDecay in engine.js. The Data Stream's displayed Speed
// (getIntroProductionRate) and each Storage pool's displayed Bandwidth (getStoragePoolBandwidth)
// never change — both are always exactly what applies at 100% of this multiplier ("primary fill
// only": the multiplier scales just the actual bits that land in intro.bits each tick
// (tickIntroProduction) and the actual bits that land in a pool's own local buffer each tick
// (tickPoolBufferFill) — every other consumer of these two rate functions, e.g. disk build time,
// cache fill/flush, Data Lake transfer pacing, and Compute merge/boost pacing, keeps reading the
// raw, un-multiplied rate exactly as before this mechanic existed). The
// multiplier is fill-dependent (see foundryFillCurve.js); the player selects its reciprocal
// endpoints once the second pool is live. Pings grant a separate bonus, added by tapIntroBit
// after the KB pool is live or by tapPoolBuffer. The bonus speeds both the buffer's refill and its consumers:
// Data Stream upgrades or pool provisioning, disk/cache work, merges and the lake.
// FILL_MULTIPLIER_TAP_BONUS_PERCENT / FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND are defined with the achievement
// reward constants, which change them (getAchievementEffect).
// Hard ceiling on the manual tap bonus ITSELF (stored separately from the fill-based value — see
// dataStreamTapBonusPercent/poolTapBonusPercents in engine.js and the dedicated bonus bar on
// ByteFoundryPage). Clamped to 0..this; a tap at the cap is a no-op.
export const FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT = 100

// --- Byte Foundry Storage (Disks) --- see provisionDisk/tickProvisionDisk/tickDiskAutoFill/
// tickDiskPull/getDiskSize in engine.js and intro.disks/disksBuiltTotal/diskCache/diskBuild/
// diskProvisionPasses in createInitialGameState. Disks are a genuine storage MEDIUM, not a one-shot
// pre-paid item: building one only constructs a permanent, EMPTY container (after its own build
// cost is paid in installments, then a real build TIME — see below); Data Stream (intro.bits) then
// keeps each array's Cache full (a timed 5× transfer —
// see the cache comment / tickDiskAutoFill) and flushes a full read cache into an empty disk over
// one cache-block production duration when no tier claim blocks that size — leftover Data Stream
// stays as its own balance. Pulling a FULL disk grants 1 free tier01 unit once tier01's own
// current per-unit level cost actually reaches that size AND that level has zero progress
// already, and empties the disk again — reusable, not single-use; this happens fully
// automatically, every tick (see tickDiskPull) — Byte Foundry has no manual redemption control.
// Distinct from ordinary bit-to-Kilobyte conversion (see
// convertIntroBitsToKilobytes/tickIntroAutoInvest in engine.js): a disk's contents came from Data
// Stream via the read-cache flush, not a further transfer out of it at pull time.
// Disks (and their arrays' cache) are themselves PERMANENT, like the Byte generator itself (see
// purgeGame) — "never lost," and a full disk's contents ride through a real Prestige untouched
// and the Data Stream balance is kept too, letting banked-up Storage give a fresh cycle a head start.
// The whole Storage section stays hidden on ByteFoundryPage (see isStorageUnlocked in engine.js)
// until Buffer / pool Memory Capacity reaches this many bits — deliberately set to EQUAL pool 1's
// own display-capacity-threshold gate (getPoolCapacityUnlockThresholdBits(1) in engine.js — 1024
// Bytes, "1 KiB" in binary display scale, getMemoryUnit) — NOT the same scale Disk sizes render in
// (getDiskSize/formatDiskSize stay SI; see the "Byte-denominated display units" section further
// down). Well under pool 1's INTRO_CAPACITY_CAP_BITS end bound. Storage reveals once the Capacity ×2
// ladder reaches this threshold; it is not forced to the pool end on Combine. At exactly this
// threshold, pool 1's own decade-power Capacity (getDecadePowerEquivalentBits) is already a clean
// "1 KB" (1,000 Bytes) — so Storage reveals with its first pool already showing a round number, not
// mid-decade. An earlier version gated this much later (80,000 bits, by which point pool 1's own
// Capacity had already advanced past "1 KB" to "10 KB") — see docs/DESIGN_HISTORY.md.
export const INTRO_DISK_UNLOCK_CAPACITY = BITS_PER_BYTE * MEMORY_BINARY_UNIT_STEP
// A disk of `capacity` bits costs `capacity * getDiskProvisionPassesRequired(state, capacity)` bits
// to build — N passes for the array's Nth disk (1 for its first, 2 for its second, …), CAPPED at
// this constant for the 10th and every later disk in the array; see getDiskCost/
// getDiskProvisionPassesRequired in engine.js. A real 1 KB (8000-bit) array's first disk costs just
// 8,000 bits, its 10th (and every later) disk costs the flat 80,000 bits ("10 KB") every disk used
// to cost regardless of ordinal — see docs/DESIGN_HISTORY.md for why passes were scaled by ordinal
// instead of staying flat. This cost only ever pays for the empty container — it is NOT what fills
// it. `capacity` here is already Byte-accurate (see getDiskSize's own BITS_PER_BYTE factor in
// engine.js — a past version of this ladder priced Disks in "kilobits" instead of real Kilobytes;
// see docs/DESIGN_HISTORY.md for that bug and its fix), so no further unit conversion is needed
// here the way an older version of this constant once required.
// Also doubles as the CAP on the number of funding PASSES provisionDisk splits that cost into — see
// getDiskProvisionPassesCollected/provisionDisk in engine.js: each pass costs exactly one disk's
// own face-value size (capacity), so getDiskProvisionPassesRequired(state, capacity) passes always
// sum to the full cost above. Paying in passes rather than the full lump sum means a pool's buffer
// only ever needs to hold one pass at a time, not the whole build cost at once.
export const DISK_BUILD_COST_MULTIPLIER = 10
// Smallest buildable Disk size, in bits — 1 KB Byte-accurate (same face value tier01's own level-1
// unit cost × BITS_PER_BYTE). See getDiskLadderSizeBits / getDiskSize in engine.js.
export const DISK_LADDER_BASE_SIZE_BITS = BITS_PER_BYTE * 1000
// Each ladder step multiplies the previous size by this — the pure formula covers every
// Byte-scale power-of-ten size with no gaps (1 KB → 10 KB → 100 KB → 1 MB → 10 MB → …, issue #368,
// fixing an earlier ladder that walked tier01's level-cost sequence instead and skipped sizes
// whenever cost-epoch exponents jumped — 100 KB → 10 MB, never 1 MB). `getDiskSize` (engine.js)
// only actually WALKS this formula up to getMaxActiveDiskLadderStep(state) in engine.js — three
// sizes per currently-unlocked storage pool, with each newly unlocked pool extending the active
// ladder by another 1/10/100 × tier of disk sizes.
export const DISK_LADDER_SIZE_MULTIPLIER = 10
// How many disks must ever be built at the current ladder size before getDiskSize advances to the
// next (×DISK_LADDER_SIZE_MULTIPLIER) size. Driven by intro.disksBuiltTotal — cumulative, never
// decremented by redeeming — so the ladder only ever advances. Deliberately decoupled from any
// tier's CURRENT purchase level (a player can build ahead of or fall behind redeemability;
// isDiskRedeemable is the only gate on whether a built disk is spendable yet). 9, not the array's
// full 10x face-value total each size otherwise sums to — the array's own always-full cache (see
// DISK_CACHE_BLOCK_COUNT below) economically substitutes for the 10th disk, so only 9 need to be
// actually built and paid for. See docs/DESIGN_HISTORY.md.
export const DISK_ARRAY_LADDER_CAP = 9
// A disk array's cache — a permanent always-full reserve Memory tops up as a timed 5× transfer
// (see tickDiskAutoFill in engine.js). Split into this many equal blocks, each holding
// `size / DISK_CACHE_BLOCK_COUNT` bits (a real 1 KB/8000-bit array → 8 × 1000 bits/"1 Kb"; a 1 MB
// array → 8 × 1 Mb — lowercase 'b' bit-scale via formatCacheSize, distinct from Disks' uppercase
// Byte-scale). The pool's smallest size's cache also funds its own tier's level 1 automatically
// (tickDiskLevelOneCachePull in engine.js), spending whole units in bulk rather than by these
// display blocks — only while that tier still sits at level 1 with no fresh disk pull-eligible
// this tick. When full, the cache also flushes into an empty disk over one block's production
// duration (getDiskReadCacheFlushSeconds). Steady state is full; gaps only right after a
// level-1 cache pull, a completed flush, or when a size is newly unlocked/built.
export const DISK_CACHE_BLOCK_COUNT = 8

// --- Disk/Cache fill bandwidth --- every timed Byte Foundry storage transfer (disk build,
// read-cache refill/flush, write-cache collect/flush) is paced as a multiple of the Byte Foundry's
// own current production rate (getIntroProductionRate in engine.js — "Memory bandwidth"), not a
// flat/hardcoded rate, so it always tracks the derived Data Stream rate/Compute Boost like every other timed mechanic
// here. Building a fresh disk (an empty container, not yet fed by any cache) takes exactly the
// time to fill it at 1x Memory bandwidth — no multiplier constant of its own, since 1x is bandwidth
// itself.
//
// A DISK filling FROM a cache (read-cache → disk, write-cache → disk) moves faster than Memory's
// own live production, since the cache itself is a pre-staged buffer, not a live trickle.
export const DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER = 2
// An array's read cache (its disk buffer) filling FROM its pool's Staging buffer: a timed transfer at
// this multiple of the pool's Bandwidth (tickDiskAutoFill Pass 1), 5x rather than the old 10x.
export const CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER = 5
// A CACHE filling FROM Disks (write-cache collecting from the source size's full disks) — faster
// than a disk filling FROM a cache (DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER above): moving an
// already-built Disk's contents into the write cache is a bulk transfer, not bandwidth-limited the
// way live production or a disk build is.
export const CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER = 5

// --- Byte Foundry Compute Cores/Nodes --- see isComputeCoreConversionUnlocked in engine.js and
// intro.computeCores/computeNodes in createInitialGameState. Earlier versions of this mechanic
// costed a Compute Core at a fixed 10 MB of Memory (gated on every Disk size being built and full),
// then at a dynamic, capacity-tied Memory flush ("Claim Core"), then a Data-Lake-Booster mechanic
// funded by depositing completed Storage Disks and, for any cost beyond what was deposited, a live
// timed transfer off the raw Disk inventory (startBoosterTransfer) — all three superseded by
// buyBooster in engine.js, which instead spends a lake's OWN banked units (filled by that pool's
// own Memory overflow, not Storage Disk deposits — see "Data Lakes" in CLAUDE.md) instantly, with
// no live transfer step and no relationship to Storage Disks at all; see docs/DESIGN_HISTORY.md
// for why.
//
// Capacity threshold at which Boosters / ComputePage reveal — historically a later gate than
// Storage's own reveal (INTRO_DISK_UNLOCK_CAPACITY, now 8,192 bits), matching the same
// "capacity-magnitude reveal" convention every other Byte Foundry section uses. Was a flat
// 8,000,000 bits (~1 MB) under the old ×10-forever capacity ladder; retuned to half of pool 1's
// Memory Capacity end bound (INTRO_CAPACITY_CAP_BITS, now a clean SI 100 KB — see
// POOL_CAPACITY_SI_STEP) — i.e. 400,000 bits (50 KB); one Capacity doubling-step short of that
// hard cap. This unlocks when the Capacity doubling ladder reaches the threshold, not by snapping
// on Combine. Preserves the original's "last/highest of the two
// capacity-gated reveals" relative ordering of the threshold constants themselves (conversion <
// storage < compute); see
// docs/DESIGN_HISTORY.md.
export const INTRO_COMPUTE_CORE_UNLOCK_CAPACITY = INTRO_CAPACITY_CAP_BITS / INTRO_CAPACITY_DOUBLING_STEP
// How many Compute Cores the separate, unrelated lifetime-counter latch
// (computeCoresEverEarned/computeMergePageUnlocked — see latchComputeMergePageIfNeeded in
// engine.js) uses as its own threshold — NOT the Core -> Node merge boundary itself, which reuses
// the same ratio via COMPUTE_MERGE_RATIO below instead (see issue #321). Both intro.computeCores
// and intro.computeNodes are permanent counters, carried over every real
// Prestige exactly like the Byte generator/Disks themselves — see purgeGame.
export const COMPUTE_CORES_PER_NODE = 8
// Maximum permanent balance of ANY compute-ladder entity a player can hold at once — Core, Node,
// Cluster, Network, Grid, Fabric, Cloud, Datacenter, Supercomputer, Megacomputer alike. Once an
// entity is at this cap, further production into it pauses entirely (see every mergeCompute*Into*/
// the reserve-timer system below) rather than overflowing past it or silently discarding progress —
// the input entity itself (for every manual merge) simply stays put, waiting for the player to
// spend the capped entity down via a future spending mechanic, the same "waits, doesn't lose
// progress" posture Disks already have when nothing can consume them yet.
// Once a tier's own outbound merge boundary has auto-merge unlocked (see COMPUTE_ENTITY_AUTO_MERGE_CAP
// below), this is only the PRIMARY-slot cap — the entity can keep growing past it, into the reserve,
// up to COMPUTE_ENTITY_AUTO_MERGE_CAP.
export const COMPUTE_ENTITY_CAP = 10
// 8 of one compute-ladder entity merges into 1 of the next tier up — the full ten-tier progression
// is Core → Node → Cluster → Network → Grid → Fabric → Cloud → Datacenter → Supercomputer →
// Megacomputer, ALL nine boundaries (Core → Node included, as an ordinary boundary of its own —
// see issue #321) merged the same way: see mergeComputeCoresIntoNode/mergeComputeNodesIntoCluster/
// mergeComputeClustersIntoNetwork/mergeComputeNetworksIntoGrid/mergeComputeGridsIntoFabric/
// mergeComputeFabricsIntoCloud/mergeComputeCloudsIntoDatacenter/mergeComputeDatacentersIntoSupercomputer/
// mergeComputeSupercomputersIntoMegacomputer in engine.js — each player-triggered (a button click),
// never automatic on tick UNLESS that boundary's auto-merge has been unlocked (below). Nothing
// spends a Megacomputer yet — it's the top of the chain today (see issue #280's "Out of scope").
// Each of the 9 manual merges above can also be permanently automated (see issues #316/#321): a
// boundary's first COMPUTE_ENTITY_CAP (10) manual charges build its Charger (getChargerUnlockProgress in
// engine.js) and the 10th unlocks it; saves already holding 10 of the output may instead sacrifice exactly
// 10 of them (enableAutoMerge* — legacy route) — once
// unlocked, that boundary's merging (both manual and automatic) fully transitions to a timed
// RESERVE-POOL system instead of firing instantly (see COMPUTE_MERGE_RESERVE_CAP /
// getComputeMergeDurationSeconds below).
export const COMPUTE_MERGE_RATIO = 8

// --- Byte Foundry Compute reserve-merge timers --- see issue #321 / #377. Every one of the 9 tier
// boundaries (Core→Node through Supercomputer→Megacomputer) now merges through a timed RESERVE
// pool once that boundary's auto-merge is unlocked (see intro.autoMergeCoresIntoNode/
// autoMergeNodesIntoCluster/… below) — a same-sized second pool of COMPUTE_MERGE_RESERVE_CAP (8,
// same value as COMPUTE_MERGE_RATIO — a merge always consumes exactly one full group) slots
// alongside the entity's own COMPUTE_ENTITY_CAP (10) normal slots, "18 slots" total
// (COMPUTE_ENTITY_AUTO_MERGE_CAP below). Unlike before, the reserve now fills GRADUALLY: once
// auto-merge is unlocked for a boundary, the entity's own effective cap for further Booster
// purchases (buyBooster) or lower-tier merges rises from COMPUTE_ENTITY_CAP to
// COMPUTE_ENTITY_AUTO_MERGE_CAP — the "extra" 8 units held past the primary 10 slots ARE the
// reserve, derived straight from the live entity count rather than tracked in a separate field
// (see getComputeReserveHeld in engine.js). The moment the entity reaches
// COMPUTE_ENTITY_AUTO_MERGE_CAP (18), the auto-trigger fires (`tickComputeMergeBoundary`'s own
// threshold — moves COMPUTE_MERGE_RATIO, 8, back out, leaving the primary 10 intact) and starts the
// timer, exactly like a manual click always could (still COMPUTE_MERGE_RATIO, 8, as its own lower
// threshold — see startComputeCoresMerge/startComputeNodesMerge/… in engine.js) — this part is
// unchanged. At most one merge is ever in flight per boundary at a time (`timerField > 0` blocks a
// second auto-start); while one is in flight, further purchases can still accumulate the NEXT
// batch from 10 back up toward 18. Before a boundary's auto-merge is unlocked, merging that tier is
// still the old-style instant, untimed action (see mergeComputeCoresIntoNode/
// mergeComputeNodesIntoCluster/… — each becomes a same-reference no-op once its own auto-merge flag
// flips true, since merging then moves to the reserve system: the automatic merge is timed, a manual
// tap on the auto-merge slots stays instant). An earlier
// version filled the reserve in one atomic, all-8-at-once instant pull rather than gradually via
// continued purchases — reversed; see docs/DESIGN_HISTORY.md.
export const COMPUTE_MERGE_RESERVE_CAP = 8
// The effective per-entity cap once that tier's own outbound merge boundary has auto-merge
// unlocked — COMPUTE_ENTITY_CAP (10 primary slots) + COMPUTE_MERGE_RESERVE_CAP (8 reserve slots
// gradually filled by continued Booster purchases/lower-tier merges) = 18 "slots" total. Before
// auto-merge is unlocked for that boundary, COMPUTE_ENTITY_CAP alone is still the cap — see
// getComputeEntityFieldRoom in engine.js.
// Manual Charge (Power): seconds per unit moved from a tier's top row into its bottom (auto-charge) row before the instant 8→1 merge (#1033).
export const COMPUTE_CHARGE_TRANSFER_SECONDS = 1
export const COMPUTE_ENTITY_AUTO_MERGE_CAP = COMPUTE_ENTITY_CAP + COMPUTE_MERGE_RESERVE_CAP
// Timed reserve-merge durations are NOT a fixed table — each is COMPUTE_MERGE_RATIO (8) fills of the
// input tier's own pool's smallest disk at that pool's live Bandwidth (see
// getComputeMergeDurationSeconds in engine.js). No boundary-to-boundary multiplier.
// Metadata per merge boundary (lowest first) — boundary i's input tier maps to Storage pool i+1.
export const COMPUTE_MERGE_BOUNDARIES = [
  { inputField: 'computeCores', outputField: 'computeNodes', autoFlagField: 'autoMergeCoresIntoNode', timerField: 'computeCoresMergeRemainingSeconds', label: 'Cells→Batteries' },
  { inputField: 'computeNodes', outputField: 'computeClusters', autoFlagField: 'autoMergeNodesIntoCluster', timerField: 'computeNodesMergeRemainingSeconds', label: 'Batteries→Packs' },
  { inputField: 'computeClusters', outputField: 'computeNetworks', autoFlagField: 'autoMergeClustersIntoNetwork', timerField: 'computeClustersMergeRemainingSeconds', label: 'Packs→Banks' },
  { inputField: 'computeNetworks', outputField: 'computeGrids', autoFlagField: 'autoMergeNetworksIntoGrid', timerField: 'computeNetworksMergeRemainingSeconds', label: 'Banks→Generators' },
  { inputField: 'computeGrids', outputField: 'computeFabrics', autoFlagField: 'autoMergeGridsIntoFabric', timerField: 'computeGridsMergeRemainingSeconds', label: 'Generators→Turbines' },
  { inputField: 'computeFabrics', outputField: 'computeClouds', autoFlagField: 'autoMergeFabricsIntoCloud', timerField: 'computeFabricsMergeRemainingSeconds', label: 'Turbines→Plants' },
  { inputField: 'computeClouds', outputField: 'computeDatacenters', autoFlagField: 'autoMergeCloudsIntoDatacenter', timerField: 'computeCloudsMergeRemainingSeconds', label: 'Plants→Grids' },
  { inputField: 'computeDatacenters', outputField: 'computeSupercomputers', autoFlagField: 'autoMergeDatacentersIntoSupercomputer', timerField: 'computeDatacentersMergeRemainingSeconds', label: 'Grids→Reactors' },
  { inputField: 'computeSupercomputers', outputField: 'computeMegacomputers', autoFlagField: 'autoMergeSupercomputersIntoMegacomputer', timerField: 'computeSupercomputersMergeRemainingSeconds', label: 'Reactors→Fusions' },
]

// --- Byte Foundry Compute Boost --- see getComputeBoostMultiplier/activateComputeBoost/
// tickComputeBoost in engine.js and intro.computeBoosts in createInitialGameState. Activating a boost now spends exactly 1
// token of whichever compute-ladder tier the player selects (see issue #326) — Core through
// Megacomputer — rather than always a Compute Core: the values below are the BASE (tier 1 = Core)
// preset strength/duration, identical whichever tier funds it (a higher tier broadens which Factory
// tiers it covers instead; see docs/DESIGN_HISTORY.md).
// Grants a temporary production-speed multiplier applied to Memory's own passive production (Byte
// Foundry) and tier01's/Kilobytes' production (the main game) simultaneously — "the base
// production tier of each screen." Keyed by preset name; `multiplier` compounds nothing else in
// (applied as a flat extra factor), `durationSeconds` is how long one activation lasts before
// decaying back to inactive (see tickComputeBoost).
// Total extra production (multiplier - 1) × durationSeconds increases Burst → Standard → Sustain
// by design (190 / 240 / 600 at tier 1) — the earlier 32×/60s, 8×/600s, 2×/3600s values violated
// this (70 for Standard vs. only 60 for Sustain, i.e. Sustain gave LESS extra output than
// Standard despite its longer commitment); see docs/DESIGN_HISTORY.md.
// `poolBonusPercent` is the preset's separate, smaller bonus to the pool buffer-fill speed of the
// pools it covers (pool N ↔ Factory tier N; see getComputeBoostPoolMultiplier in engine.js): +200% /
// +50% / +10%, i.e. ×3 / ×1.5 / ×1.1, instead of the production multiplier above.
export const COMPUTE_BOOST_PRESETS = {
  burst: { multiplier: 20, durationSeconds: 600, poolBonusPercent: 200 },
  standard: { multiplier: 5, durationSeconds: 3600, poolBonusPercent: 50 },
  sustain: { multiplier: 2, durationSeconds: 36000, poolBonusPercent: 10 },
}
// Fallback for the shared Default Boost (Eco, 10 hours). Login Auto Boost and Sprint
// overflow use the player's explicit preference when available — see getDefaultComputeBoostType.
export const DEFAULT_COMPUTE_BOOST_PRESET = 'sustain'
// A boost's multiplier and duration are the preset's own values whichever compute-ladder tier funds
// it; the funding tier's index instead sets how many Factory tiers it applies to (engine.js's
// getComputeBoostCoveredTierCount).
// Plural labels for COMPUTE_BOOST_TIER_FIELDS (same order), for Foundry Bandwidth-via-compute copy.
export const COMPUTE_TIER_SINGULAR_LABELS = [
  'Cell', 'Battery', 'Pack', 'Bank', 'Generator', 'Turbine', 'Plant', 'Grid', 'Reactor', 'Fusion',
]
export const COMPUTE_TIER_LABELS = [
  'Cells', 'Batteries', 'Packs', 'Banks', 'Generators',
  'Turbines', 'Plants', 'Grids', 'Reactors', 'Fusions',
]
// State field -> player-visible label (singular): computeCores=Cell, computeNodes=Battery,
// computeClusters=Pack, computeNetworks=Bank, computeGrids=Generator, computeFabrics=Turbine,
// computeClouds=Plant, computeDatacenters=Grid, computeSupercomputers=Reactor,
// computeMegacomputers=Fusion. (Code identifiers keep the old names.)
// One entry per compute-ladder entity a Compute Boost can be funded from, lowest tier first (index
// 0 = Core / tier 1, … index 9 = Megacomputer / tier 10) — the intro state field a Boost
// activation/stack at that tier spends, and reclaimComputeBoost refunds into. The only place
// Megacomputers (otherwise the unspent top of the merge chain — see issue #280's "Out of scope")
// have any use at all.
export const COMPUTE_BOOST_TIER_FIELDS = [
  'computeCores', 'computeNodes', 'computeClusters', 'computeNetworks', 'computeGrids',
  'computeFabrics', 'computeClouds', 'computeDatacenters', 'computeSupercomputers', 'computeMegacomputers',
]
// Max boosts per multiplier lane (running + queued); see "Compute Boosts" in engine.js.
export const COMPUTE_BOOST_MAX_STACKS = 10

// --- Data Lakes (Foundry pool overflow ↔ Booster funding) --- see tickDataLakeOverflowFill/
// buyBooster in engine.js. Each of the 10 storage denominations (KB … QB) has a Data Lake, fed
// directly by its OWN matching Storage pool's overflow (production beyond that pool's Memory
// buffer once that buffer is completely full — see FILL_MULTIPLIER-adjacent
// DATA_LAKE_OVERFLOW_*_PERCENT below) rather than by depositing completed physical Storage Disks —
// Storage Disks and Data Lakes are fully decoupled mechanics now (see docs/DESIGN_HISTORY.md for
// the earlier deposit-based design this replaced). A lake fills its own disk ladder — the same
// ×1/×10/×100 sub-size shape Storage Disks use, continuously (bit-by-bit, like a Memory buffer),
// smallest denomination first — and each completed disk counts toward that lake's own deposited
// total, which is what a Booster purchase spends against. The nth Booster ever bought at a tier
// costs n units — see getBoosterPurchaseCost in engine.js.
//
// A lake's own actual capacity is a purchasable ladder (see getDataLakeCapacity/
// doubleDataLakeCapacity in engine.js): starting at 1 unit (level 0, "1 KB" for the KB lake),
// climbing a plain DECADE-POWER-OF-10 ladder per purchase — 1, 10, 100, 1,000 — the same coarse
// shape pool Capacity itself uses (getDecadePowerEquivalentBits). Advancing a level
// (isDataLakeCapacityDoublingAvailable) is available once the CORRESPONDING Storage disk array —
// the pool's smallest ×1 array for level 0→1, the middle ×10 array for 1→2, the largest ×100 array
// for 2→3 — is fully built (rather than requiring the lake itself to be completely full first, as
// an earlier version did — see docs/DESIGN_HISTORY.md), independent of every other action's own
// availability — no longer arbitrated against the forced priority order at all (see
// docs/DESIGN_HISTORY.md's "Data Lake capacity Upgrade removed from the forced priority order"
// entry) — and — like before — is funded by draining whatever the lake currently holds. Values are
// read from DATA_LAKE_CAPACITY_BY_LEVEL directly (an explicit, already-integer level index, so this
// needs no float-precision handling).
//
// At each capacity level, that level's own total is represented as up to DATA_LAKE_SUB_SIZE_DISK_
// CAPS disks per sub-size (9 × ×1, 9 × ×10, 9 × ×100 — 9 + 90 + 900 = 999, one short of the maxed
// level's own 1,000 capacity) rather than a flat 10-per-size physical ceiling — mirroring Storage's
// own DISK_ARRAY_LADDER_CAP (9, not 10) above: the lake's own fill buffer supplies that last unit
// directly once every representable disk slot is full, the same way a Storage array's cache
// supplies its own 10th unit, rather than needing a 10th disk square of its own — see
// getDataLakeRepresentableUnits in engine.js and
// docs/DESIGN_HISTORY.md. A lake's disks always fill smallest denomination first — every ×1 slot
// before any ×10 slot, every ×10 slot before any ×100 slot — so "how many of each size are
// currently full" is a pure function of the lake's own deposited total (see getDataLakeDiskCounts
// in engine.js), the same way DiskArrayRow's own built/full counts are a pure function of state.
export const DATA_LAKE_TIER_COUNT = 10
export const DATA_LAKE_SUB_SIZES = [1, 10, 100]
export const DATA_LAKE_SUB_SIZE_DISK_CAPS = [9, 9, 9]
// Lakes alone have Tape Drives. Each Flush still adds the first drive's worth of capacity.
export const DATA_LAKE_THOUSAND_SIZE = 1000
export const DATA_LAKE_TAPE_DRIVE_SIZES = [DATA_LAKE_THOUSAND_SIZE, 10_000, 100_000]
export const DATA_LAKE_CONSOLIDATION_SIZES = [...DATA_LAKE_SUB_SIZES, ...DATA_LAKE_TAPE_DRIVE_SIZES]
export const DATA_LAKE_TIER_LABELS = ['KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB', 'RB', 'QB']
export const DATA_LAKE_MAX_DISK_LADDER_STEP = DATA_LAKE_TIER_COUNT * DATA_LAKE_SUB_SIZES.length
export const DATA_LAKE_CAPACITY_MAX_LEVEL = 3
// Index i = capacity at capacityLevel i. Plain decade-power-of-10 ladder — see the comment above.
export const DATA_LAKE_CAPACITY_BY_LEVEL = [1, 10, 100, 1000]

// --- Data Lake overflow feed --- see tickDataLakeOverflowFill in engine.js, folded into
// tickPoolBufferFill. Once a pool's own local Memory buffer is completely full, its reserved
// share of the Data Stream's production rate has nowhere left to go — rather than that share
// going to waste, it feeds that pool's own matching Data Lake instead, at the plain available rate
// (no artificial slowdown) — the same "no taper" posture Storage's own disk provisioning already
// uses. An earlier version tapered this rate down as the currently-filling disk approached
// completion (DATA_LAKE_OVERFLOW_MAX_PERCENT when empty, down toward DATA_LAKE_OVERFLOW_MIN_PERCENT
// near completion) via a closed-form exponential-decay ODE; removed in favor of the simpler flat
// rate — see docs/DESIGN_HISTORY.md. These two constants remain only as the fixed values
// getDataLakeOverflowRatePercent (engine.js) now reports as a plain binary "receiving/not
// receiving" indicator for ByteFoundryPage's own (removed) `mode="lake"` bar. They no longer
// need to match the Foundry fill curve’s final rate.
export const DATA_LAKE_OVERFLOW_MAX_PERCENT = 50
export const DATA_LAKE_OVERFLOW_MIN_PERCENT = 0

// Progress accrued while the game wasn't open (see engine.js's applyOfflineProgress) is
// simulated at 50% of normal speed, for the entire game (main game tiers and the Byte Foundry
// alike — tickGame unconditionally drives both, see applyOfflineProgress) — a courtesy for short
// absences, not a way to make the autobuyer loop outrun active play. This multiplier only kicks in
// once the absence exceeds OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS below — a shorter absence
// is simulated at 100% speed instead, as if the screen had been on the whole time.
export const OFFLINE_PROGRESS_SPEED_MULTIPLIER = 0.5
// Real-world elapsed time at or below this threshold is simulated at 100% speed (no reduction)
// and never surfaces the offline-progress notice — short enough that the player wouldn't notice
// the absence anyway. Only once elapsed time exceeds this does OFFLINE_PROGRESS_SPEED_MULTIPLIER
// apply (to the entire elapsed duration, not just the portion past the threshold) and the notice
// appear. See getOfflineEffectiveSeconds in engine.js.
export const OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS = 10 * 60
// Real-world elapsed time is capped at 24 hours before the speed multiplier is applied, so a
// very long absence can't turn into an unbounded simulation loop on load.
export const MAX_OFFLINE_SECONDS = 24 * 60 * 60
// Sleep mode cap (Firmware → Prestige): a save starts at SLEEP_MODE_BASE_CAP_SECONDS (4h) of simulated
// absence; each PP level adds SLEEP_MODE_CAP_STEP_SECONDS (4h), up to MAX_OFFLINE_SECONDS (24h) at the
// last level. Costs are per level (4, 40, 400, 4,000, 40,000 PP). See engine.js's getMaxOfflineSeconds.
export const SLEEP_MODE_BASE_CAP_SECONDS = 4 * 60 * 60
export const SLEEP_MODE_CAP_STEP_SECONDS = 4 * 60 * 60
export const SLEEP_MODE_CAP_UPGRADE_COSTS = [4, 40, 400, 4000, 40000]

// Supporter Prestige museum (meta QoL — no economy effect). Every prestige appends one history
// entry; pinned entries are a player-curated subset. Caps keep localStorage bounded.
export const MUSEUM_HISTORY_CAP = 20
export const MUSEUM_PIN_CAP = 10
// Ops dashboard in-session sparkline sample cap (hook-owned ring buffer, not persisted).
export const OPS_SAMPLE_CAP = 60
export const OPS_SAMPLE_INTERVAL_MS = 2000

// The purchase block size a tier's level 1 (the very start of a run) requires to complete: buying
// this many pieces of it advances a tier from level 1 to level 2. This is only the *default/
// starting* value, not a fixed constant used throughout the game — the effective, current block
// size is computed at runtime by engine.js's getPurchaseBlockSize(state) and can grow over the
// course of a run (see PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS/PURCHASE_BLOCK_SIZE_GROWTH_STEP
// below), so nothing in the game should treat this value as fixed forever. A tier's current level
// and its progress toward completing that level are tracked directly in state
// (purchaseLevels/purchaseLevelProgress, see engine.js's createInitialGameState) rather than
// derived by dividing a lifetime purchase count by a block size — see docs/DESIGN_HISTORY.md for
// why (the block size isn't fixed, so there's no single divisor to derive a level from after the
// fact).
export const DEFAULT_PURCHASE_BLOCK_SIZE = 8

// Every this many levels the LAST tier completes, the (global, shared-by-every-tier) purchase
// block size grows by PURCHASE_BLOCK_SIZE_GROWTH_STEP (see engine.js's getPurchaseBlockSize) — ties
// growth to the same "flagship" progress marker getScaleUpRequirement/isLastTierTickspeedXpUnlocked/
// purgeCardEverRevealed already key off, rather than any other tier or a global total.
export const PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS = 100
// Factory tier cost spacing (powers of ten between consecutive levels, after the first three) starts at
// the tier number and grows by 1 after every this-many levels at the same spacing (getTierCostExponent).
export const TIER_COST_SPACING_GROWTH_LEVELS = 10
// The amount the block size grows by every PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS.
export const PURCHASE_BLOCK_SIZE_GROWTH_STEP = 1

// Buy max mode (see isBuyMaxUnlocked/buyTierMaxLevels/repeatPurchaseMax in engine.js): a safety cap
// on how many purchases one Buy-max click can chain. Every ladder it repeats has exponentially
// rising costs, so a real click stops long before this — it only guards against an Infinity balance.
// A power of two so the autobuyer bulk doubling (below) lands exactly on it.
export const BUY_MAX_ITERATION_CAP = 1024

// PURCHASE_MILESTONE_MULTIPLIER_BASE (the regular per-completed-level production multiplier) is declared next to
// LEVEL_POWER_ACHIEVEMENT_BONUS above, so the Level power achievement text can show the full range.
// Every 10th level uses this larger multiplier instead of PURCHASE_MILESTONE_MULTIPLIER_BASE for
// that one level — a bigger milestone every 10 levels on top of the regular one every level (see
// engine.js's getPurchaseMilestoneMultiplier). This "every 10th level" cadence is independent of
// the (now variable) purchase block size — it stays a fixed 10, regardless of how many purchases
// make up one level.
export const PURCHASE_MILESTONE_MEGA_MULTIPLIER_BASE = 10

// Permanent Speed Bonus in Firmware → Prestige, applied uniformly to Factory tiers.
export const AUTOBUYER_JUMP_START_COST = 20
export const SCALE_UP_HEAD_START_BASE_COST = 30
export const PRESTIGE_SPEED_BONUS_UNLOCK_COST = 1
export const PRESTIGE_SPEED_BONUS_PER_PURGE = 0.1
// One-time PP unlock for the playtime bonus: +1% production per hour of ACTIVE play (visible live
// ticks only — simulated offline/background catch-up and hidden-tab ticks never count). See
// engine.js's getPlaytimeProductionMultiplier/buyPlaytimeBonus.
export const PLAYTIME_BONUS_UNLOCK_COST = 100
// One-time PP unlock for Cache Warm: every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 of
// the tier of the highest Storage pool being filled (highest pool live by Capacity) already complete, free. See engine.js's
// getCacheWarmTier/applyCacheWarm/buyCacheWarm.
export const CACHE_WARM_UNLOCK_COST = 20
export const PURGE_DIVIDEND_COST_BASE = 100
export const PURGE_DIVIDEND_MAX_LEVEL = 10
export const PLAYTIME_BONUS_PER_HOUR = 0.01
// Per-tier base cost for the tickspeed multiplier ladder (see engine.js's
// getTickspeedMultiplierBaseCost/getTickspeedMultiplierCost) — 10^10 for the first tier (index 0),
// decreasing by a power of ten per subsequent tier (10^9, 10^8, … 10^1 for the 10th/last tier).
// Reaching level L on a tier costs this base raised to L. This ladder is Money-funded only (see
// buyTickspeedMultiplier) — the separate PP-funded autobuyer unlock (see
// AUTOBUYER_UNLOCK_BASE_COST below) no longer reuses it.
export const TICKSPEED_MULTIPLIER_BASE_EXPONENT = 10
// Each tickspeed multiplier level compounds a tier's
// production by another 10% (see engine.js's getTickspeedProductionMultiplier).
export const TICKSPEED_PRODUCTION_STEP = 0.1
// Historical per-tier PP-cost formula (see engine.js's getAutobuyerUnlockCost) — no longer an
// actual purchase (a tier's autobuyer now unlocks automatically at a prestige-count milestone
// instead, see AUTOBUYER_UNLOCK_MILESTONE_START below), kept only as the pricing benchmark
// the per-tier price scale of the PP-funded upgrades: 1 "PP-equivalent" for the first tier, up
// through 10 for the 10th/last tier.
export const AUTOBUYER_UNLOCK_BASE_COST = 1
// Autobuyer bulk: a tier autobuyer's speed upgrades continue past the interval floor
// (AUTOBUYER_MIN_INTERVAL_SECONDS); each such extra level doubles how many whole levels one attempt may buy
// (2, 4, 8, … — an upper limit, fewer when fewer are affordable; see engine.js's getAutobuyerBulkLevels).
// Capped at BUY_MAX_ITERATION_CAP, the most levels one attempt can buy: 2^10 = 1024.
export const AUTOBUYER_BULK_MAX_EXTRA_LEVELS = Math.floor(Math.log2(BUY_MAX_ITERATION_CAP))
// Tier autobuyer interval upgrade (PP-funded, per tier, permanent): each level multiplies the
// autobuyer's purchase-attempt interval by AUTOBUYER_INTERVAL_MULTIPLIER, from the tier's base (tier N =
// N × AUTOBUYER_BASE_INTERVAL_SECONDS, i.e. 1 s … 10 s) down to
// the AUTOBUYER_MIN_INTERVAL_SECONDS floor (see engine.js's getAutobuyerIntervalSeconds /
// getAutobuyerIntervalMaxLevel). Cost: AUTOBUYER_INTERVAL_UPGRADE_BASE_COST (10 PP × tier number: 10, 20, 30 …),
// doubling per level on the SI-clean 1,2,4,…,64,125,250,500 ladder (×1000 every ten levels) —
// see engine.js's getAutobuyerIntervalUpgradeCost.
export const AUTOBUYER_INTERVAL_UPGRADE_BASE_COST = 10
export const AUTOBUYER_BASE_INTERVAL_SECONDS = 1
export const AUTOBUYER_INTERVAL_MULTIPLIER = 0.9
export const AUTOBUYER_MIN_INTERVAL_SECONDS = 0.01
// Interval upgrade chains for the global/per-tier automations (engine.js's
// buyAutomationIntervalUpgrade / buyTierTickspeedIntervalUpgrade): cost = baseCost's rung of the same
// 1,2,4,…,64,125,… series, advanced per level (siCleanSeriesCost; per-tier chains × tier number); interval = baseSeconds × 0.9^level, 10 ms floor.
// baseCost is the first interval-upgrade level's cost; every automation itself unlocks by Purge
// count (GLOBAL_AUTOMATION_UNLOCK_PURGES, tier milestones) with no unlock cost — only the upgrades.
// Purge count at which each global automation unlocks automatically (no PP cost; see engine.js's
// applyAutobuyerMilestones). The interval-upgrade ladders below are PP-funded and unchanged.
export const GLOBAL_AUTOMATION_UNLOCK_PURGES = { speedUp: 8, scaleUp: 16, restage: 32, overclock: 64, purge: 128 }
export const AUTOMATION_INTERVAL_CONFIG = {
  speedUp: { baseCost: 8, baseSeconds: 1 },
  scaleUp: { baseCost: 16, baseSeconds: 64 },
  restage: { baseCost: 32, baseSeconds: 128 },
  overclock: { baseCost: 32, baseSeconds: 256 },
  purge: { baseCost: 64, baseSeconds: 1024 },
}
// Per-tier tickspeed autobuyer: 100 PP first upgrade, 16 s base.
export const TIER_TICKSPEED_INTERVAL_CONFIG = { baseCost: 100, baseSeconds: 16 }
// How many times the player must have purged before a tier's unit-buying autobuyer unlocks
// automatically (see engine.js's getAutobuyerUnlockMilestone/applyAutobuyerMilestones) — replaces
// the old PP-cost-funded unlock entirely: no purchase, no PP spent, just a milestone reached by
// prestige count. The nth tier unlocks after the nth Purge (tier01 at 1 … tier10 at 10;
// AUTOBUYER_UNLOCK_MILESTONE_START + tierIndex * AUTOBUYER_UNLOCK_MILESTONE_STEP).
export const AUTOBUYER_UNLOCK_MILESTONE_START = 1
export const AUTOBUYER_UNLOCK_MILESTONE_STEP = 1
// Same milestone-based automatic-unlock mechanism as the autobuyer unlock above, but for a tier's
// own tickspeed-multiplier autobuyer (see engine.js's getTierTickspeedAutobuyerMilestone) — starts
// 10 Purges after the tier's autobuyer (Purge n + 10: 11 for tier01 … 20 for tier10),
// reflecting that it's a later-game convenience layered on top of the (now free)
// unit-buying autobuyer above. Also no longer PP-funded.
export const TIER_TICKSPEED_AUTOBUYER_MILESTONE_START = 11
export const TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP = 1
// A challenge unlocks at this multiple of its target automation's unlock Purge count (engine.js's
// getChallengeUnlockPurges): tier01's F1 at Purge 5, F21 (Accelerate, automation at 8) at 40.
export const CHALLENGE_UNLOCK_PURGE_MULTIPLIER = 5
// Speed Up (the global tickspeed multiplier — see engine.js's
// getGlobalTickspeedProductionMultiplier/buyGlobalTickspeedMultiplier) speeds up *every* tier's
// production at once. Every level compounds by the same rate.
export const GLOBAL_TICKSPEED_PRODUCTION_STEP = 0.01
export const ACCELERATE_START_COST_BYTES = 1_000
export const ACCELERATE_REWARDED_START_COST_BYTES = 10
// Per-activation production-speed multiplier base for Scale Up (see engine.js's
// getTierScaleUpMultiplier/scaleUpGame) — production is multiplied by SCALE_UP_MULTIPLIER_BASE raised
// to each included tier’s Scale Up count, so a claim doubles only tiers already unlocked.
// Point speed bonus above, this needs no PP-spent unlock step.
export const SCALE_UP_MULTIPLIER_BASE = 2
// Each tier's first Scale Up requires 3 completed levels. After all ten tiers have received their
// first claim, repeated final-tier requirements advance by 3 (see getScaleUpRequirement/scaleUpGame).
export const SCALE_UP_FINAL_TIER_REQUIREMENT_STEP = 3
// Per-level growth factor for Overclock's own reward — see engine.js's
// getOverclockMultiplier/getGlobalTickspeedProductionMultiplier/overclockGame — a second, steeper
// Scale-Up-style soft reset. Each claimed Overclock level multiplies BOTH the (Money-funded) global
// tickspeed multiplier's regular and milestone per-level steps by a further (1 +
// OVERCLOCK_MULTIPLIER_STEP) factor (×1.1 per level) — folded directly into that existing track's
// own step rather than a separate multiplier stacked alongside it (see docs/DESIGN_HISTORY.md for
// the history of this mechanic moving between a standalone factor and a folded-in step). A direct
// consequence: Overclock has no effect at all while the global tickspeed multiplier is still at
// level 0/not yet bought, same as before Overclock existed. state.overclockLastClaimCompletedLevels (the Overclock level) is never reset by
// an ordinary Scale Up, unlike globalTickspeedMultiplier itself — see scaleUpGame.
export const OVERCLOCK_MULTIPLIER_STEP = 0.1
// Minimum last-tier completed-level growth required between Overclock uses: the first Overclock
// is available at 5 completed final-tier levels; each later claim requires the completed-level
// count the previous claim was taken at, plus this step (see getOverclockRequirement/
// overclockGame in engine.js).
export const OVERCLOCK_REQUIREMENT_STEP = 4
// The last tier (QB) is credited exactly 1 unit every interval of LAST_TIER_LEVEL_CREDIT_BASE_PERIOD_SECONDS / (1 + log10(levels))
// seconds at `levels` COMPLETED purchase levels (purchaseLevels - 1): every 10 s at 1, 5 s at 10, 3.33 s at 100, never faster
// than LAST_TIER_LEVEL_CREDIT_MIN_PERIOD_SECONDS; independent of its balance/owned count (engine.js's tickGame).
export const LAST_TIER_LEVEL_CREDIT_BASE_PERIOD_SECONDS = 10
export const LAST_TIER_LEVEL_CREDIT_MIN_PERIOD_SECONDS = 0.01
// Once the last tier has ever been the target of a successful Scale Up this cycle (see engine.js's
// isLastTierTickspeedXpUnlocked — a scaleUpTierCounts-based latch, NOT a live owned check), a
// separate XP-funded upgrade (shown beside Scale Up) becomes available — see engine.js's
// getLastTierXpTickspeedMultiplier/consumeXpForLastTierTickspeed. Each XP consumed compounds another
// LAST_TIER_XP_TICKSPEED_STEP (1%) into the last tier's delivery frequency, on top of (not instead
// of) its own resource-funded tickspeed level. "Last tier" (not a hardcoded tier id) so this stays
// correct if TIER_DEFINITIONS ever grows a new final entry.
export const LAST_TIER_XP_TICKSPEED_STEP = 0.01
// Each single XP-consumption action must be at least this fraction of the cumulative XP already
// consumed this way (see engine.js's getLastTierXpTickspeedMinConsumption) — so repeat
// consumptions can't trickle in one XP at a time forever; the required minimum grows alongside
// however much has already been invested, mirroring the game's other escalating-cost patterns
// (getTierCost's epoch multiplier, getScaleUpRequirement).
export const LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT = 0.1
// The very first consumption has cumulative XP consumed = 0, so
// LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT alone would compute a minimum of 0 — this floor
// gives that first action (and any other case the percentage still rounds to 0) a real minimum of
// 1 XP instead.
export const LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR = 1

// --- PP Compute (Flops) screen — see docs/ECONOMY_REFERENCE.md "PP Compute (Flops)" ---
// Revealed once spendable PP balance first reaches COMPUTE_FLOPS_REVEAL_PP; first tier costs
// COMPUTE_FLOPS_FIRST_TIER_COST_PP so the screen is visible but unusable until then.
export const COMPUTE_FLOPS_REVEAL_PP = 100
export const COMPUTE_FLOPS_FIRST_TIER_COST_PP = 1E3
export const COMPUTE_FLOPS_LAST_TIER_COST_PP = 1E30
// Each owned unit of a Flops tier adds this fraction per real second to that tier's cumulative
// boost on the matching main-game tier (0.01% = 0.0001). Production uses (1 + cumulativeBoost).
// The hero total E = k + 10M + 100G + … + 10^9Q weights each tier's cumulativeBoost by 10^index.
export const COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC = 0.0001
// Ten Flops tiers (KFlops → QFlops), 1:1 with main-game tiers. Each tier's base PP cost matches
// TIER_DEFINITIONS' baseCost ladder (1000 PP … 10^30 PP); per-unit price then scales on every
// purchase via the shared linear-increment 10-power epoch (getCostEpochExponent — Factory tiers now use
// the per-tier getTierCostExponent instead), not Factory's 8-purchase level blocks.
export const COMPUTE_FLOPS_TIER_DEFINITIONS = [
  { id: 'flop01', name: 'Cores', outputLabel: 'KFlops', symbol: 'KF', baseCostPP: 1E3,  boostsTierId: 'tier01' },
  { id: 'flop02', name: 'Chips', outputLabel: 'MFlops', symbol: 'MF', baseCostPP: 1E6,  boostsTierId: 'tier02' },
  { id: 'flop03', name: 'Servers', outputLabel: 'GFlops', symbol: 'GF', baseCostPP: 1E9,  boostsTierId: 'tier03' },
  { id: 'flop04', name: 'Racks', outputLabel: 'TFlops', symbol: 'TF', baseCostPP: 1E12, boostsTierId: 'tier04' },
  { id: 'flop05', name: 'Pods', outputLabel: 'PFlops', symbol: 'PF', baseCostPP: 1E15, boostsTierId: 'tier05' },
  { id: 'flop06', name: 'Clusters', outputLabel: 'EFlops', symbol: 'EF', baseCostPP: 1E18, boostsTierId: 'tier06' },
  { id: 'flop07', name: 'Datacenters', outputLabel: 'ZFlops', symbol: 'ZF', baseCostPP: 1E21, boostsTierId: 'tier07' },
  { id: 'flop08', name: 'Regions', outputLabel: 'YFlops', symbol: 'YF', baseCostPP: 1E24, boostsTierId: 'tier08' },
  { id: 'flop09', name: 'Clouds', outputLabel: 'RFlops', symbol: 'RF', baseCostPP: 1E27, boostsTierId: 'tier09' },
  { id: 'flop10', name: 'Superclouds', outputLabel: 'QFlops', symbol: 'QF', baseCostPP: 1E30, boostsTierId: 'tier10' },
]
export const COMPUTE_FLOPS_TIER_BY_ID = Object.assign(Object.create(null), Object.fromEntries(
  COMPUTE_FLOPS_TIER_DEFINITIONS.map(t => [t.id, t])
))
export const COMPUTE_FLOPS_TIER_INDEX_BY_ID = Object.assign(Object.create(null), Object.fromEntries(
  COMPUTE_FLOPS_TIER_DEFINITIONS.map((t, index) => [t.id, index])
))

// --- Era / Eons meta layer (#407) — see docs/ECONOMY_REFERENCE.md "Reboot and Kernels" ---
// Reboot (`eraGame`) requires this many unspent Prestige Points (1 Googol PP).
export const ERA_ELIGIBILITY_PP = GOOGOL
// Flops autobuyer milestone: Era N unlocks the Nth Flops tier's autobuyer (KFlops at Era 1, …).
export const FLOPS_AUTOBUYER_ERA_START = 1
export const FLOPS_AUTOBUYER_ERA_STEP = 1
// Auto Purge conditions (all optional; Off = 0). They narrow WHEN Auto Purge fires once Money has reached
// the Purge goal: the time floor always applies, the two PP conditions only in Overflow mode (while frozen
// the pending award can't grow).
export const AUTO_PURGE_MAX_PP_EXPONENT = 100
export const AUTO_PURGE_MIN_SECONDS_OPTIONS = [0, 10, 60, 600, 3600, 21600, 86400]
export const AUTO_PURGE_BEST_MULTIPLIER_OPTIONS = [0, 1.5, 2, 5, 10, 100]
// Hyperscaler generator costs in Eons: 1, 10, 100, … (×10 per purchase).
export const HYPERSCALER_EON_COST_BASE = 1
export const HYPERSCALER_EON_COST_MULTIPLIER = 10
// Each Hyperscaler Efficiency level adds this much extra rate per hyperscaler (+0.001%/s at 0.00001).
export const HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL = 0.00001
// Kernels awarded per Reboot = EON_AMPLIFIER_AWARD_BASE ** eonAmplifierLevel (1, 10, 100, …).
export const EON_AMPLIFIER_AWARD_BASE = 10
// Kernel shop (#414). Cost of the next level = costBase × costGrowth ** currentLevel Kernels; maxLevel null = uncapped.
// `hyperscaler` keeps its own HYPERSCALER_EON_* constants above.
export const EON_UPGRADE_DEFINITIONS = [
  { id: 'hyperscalerEfficiency', levelField: 'hyperscalerEfficiencyLevel', costBase: 1, costGrowth: 10, maxLevel: 10 },
  { id: 'eonAmplifier', levelField: 'eonAmplifierLevel', costBase: 10, costGrowth: 10, maxLevel: 9 },
]
export const EON_UPGRADE_BY_ID = Object.assign(Object.create(null), Object.fromEntries(
  EON_UPGRADE_DEFINITIONS.map(def => [def.id, def])
))
// One-time Kernel price of the Auto Hyperscaler unlock.
export const AUTO_HYPERSCALER_EON_COST = 100
