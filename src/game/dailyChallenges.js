// Daily challenges (epic #1062). Pure state functions over `state.daily`
// (`{ runs: { [formatId]: run | null }, results: { [dateId]: { [formatId]: result } } }`).
//
// Each run is an isolated Factory-only game (`run.game`) with its own tier ladder, Accelerate, Scale Up and
// Overclock — nothing leaks to or from the main save. A definition is derived on the device from (period, format)
// with a seeded PRNG and has these seeded parts:
//   1. modified conditions — run-wide levers (`DAILY_MODIFIER_POOL`), carried on the run's game as `runLevers`;
//   2. seeded progress — the reference bot plays a seeded warm-up and the run starts right after its last
//      Scale Up / Overclock: the multipliers it built are kept, the ladder is fresh, nothing produces yet;
//   3. a seeded objective with a calculated target — what to do (reach a balance, own a tier's units, complete levels
//      of a tier, reach an Accelerate level, Overclock at a final-tier level: `DAILY_OBJECTIVE_KINDS`) is drawn
//      from the objectives the reference bot makes progress on, and how much is what the bot had reached at a
//      seeded moment inside the calibration band (after half the time limit, no later than the format's bot
//      ceiling), rounded down to a clean number.
//   4. automations — real engine automations inside the run, by format (`automations` in DAILY_FORMATS): a seeded
//      mix in the 10-minute run, buying only in the 1-hour run, everything in the 10-hour run. The run offers a
//      switch for each one it has.
// The reference bot plays every step in the 10-minute and 1-hour runs; in the 10-hour run it only acts at
// check-ins `checkInSeconds` apart, where it holds or releases the Scale Up / Overclock automations.
// It always wins in [limit / 2, botCeilingSeconds] — a candidate outside that band is discarded and regenerated —
// and a run nobody touches does not reach the target.
// Nothing here reads the player's main save: a definition and its starting state depend only on (period, format,
// version), so every player gets the same challenge.
// Server time, fetched definitions, rewards, weekly/monthly milestones and streaks are later slices. Every
// function takes `nowMs` as an argument.
import {
  buyGlobalTickspeedMultiplier,
  buyTickspeedMultiplier,
  buyTierQuantity,
  restageManually,
  isDailyChallengesAvailable,
  isComputeCoreConversionUnlocked,
  createInitialGameState,
  formatAmount,
  getHighestAutomatedComputeTier,
  getOverclockLevel,
  getComputeEntityFieldRoom,
  grantComputeEntity,
  spendComputeEntity,
  mergeRunPeaks,
  overclockGame,
  scaleUpGame,
  setAutoGlobalTickspeedEnabled,
  setAutoOverclockEnabled,
  setAutoScaleUpEnabled,
  setAutoXpTickspeedEnabled,
  setAutobuyerEnabled,
  setTierTickspeedAutobuyerEnabled,
  tickGame,
} from './engine.js'
import { BITS_PER_BYTE, COMPUTE_BOOST_TIER_FIELDS, DAILY_STREAK_FORFEIT_DAYS, DAILY_STREAK_MISS_PENALTY, DAILY_STREAK_CHECKPOINT_RUN, MONEY_ID, TIER_DEFINITIONS } from './layers'

// Bump whenever generator data, the reference bot, or the engine behavior the generator simulates (e.g. the order
// automations run in within a tick) changes; a run on another version is dropped.
export const DAILY_GENERATOR_VERSION = 11
// Candidates per (date, format) before the fixed known-good fallback (no modifiers, no head start) is used.
export const DAILY_MAX_GENERATION_ATTEMPTS = 8
// Candidates whose bot's balance reaches past this are rejected: a run must stay well clear of the 1 Googol Bytes freeze.
export const DAILY_MAX_TARGET_BYTES = 1e80
const WARMUP_STEP_SECONDS = 30
const BOT_MAX_PASSES = 20
const BUY_ALL = Number.MAX_SAFE_INTEGER

// `cadence`: how often a fresh definition is issued (daily = per UTC date, weekly = per ISO week, monthly = per UTC
// month; `dateId` on a definition/result holds that period id). Wins pay the rewards in `DAILY_REWARDS` (no points). `stepSeconds`: a run advances in whole steps of this size, live and in the reference simulation alike, so the
// calibration is exact. `botCeilingSeconds` (internal, never shown to players): the reference bot must win by
// then, and no sooner than half the limit. `warmupSeconds`: seeded head-start range. `startExponent`: range of the
// power of ten in the seeded starting balance (DAILY_START_MANTISSAS value × 10^n Bytes, re-granted by every
// soft reset). `automations`: 'mix' = a seeded subset (never all, Kilobytes autobuyer always on), 'buying' = tier
// autobuyers + Auto Accelerate, 'all' = every automation. `checkInSeconds`: when set, the reference bot only acts
// at the start and every that many seconds (otherwise it acts every step). `startPaused`: automations the run
// has but that start switched off — releasing them is the player's decision.
export const DAILY_FORMATS = [
  { id: '10m', cadence: 'daily', cadenceLabel: 'Daily', label: '10 minutes', seconds: 600, stepSeconds: 1, botCeilingSeconds: 540, style: 'Hands-on: every second counts', warmupSeconds: [14400, 21600], startExponent: [3, 9], modifierCount: [1, 2], automations: 'mix', checkInSeconds: null },
  { id: '1h', cadence: 'weekly', cadenceLabel: 'Weekly', label: '1 hour', seconds: 3600, stepSeconds: 5, botCeilingSeconds: 3000, style: 'Steady: check in now and then', warmupSeconds: [7200, 14400], startExponent: [3, 9], modifierCount: [1, 2], automations: 'buying', checkInSeconds: null },
  { id: '10h', cadence: 'monthly', cadenceLabel: 'Monthly', label: '10 hours', seconds: 36000, stepSeconds: 120, botCeilingSeconds: 28800, style: 'Passive: a few well-timed decisions', warmupSeconds: [0, 3600], startExponent: [3, 8], modifierCount: [1, 2], automations: 'all', startPaused: ['scaleUp', 'restage', 'overclock'], checkInSeconds: 12600 },
]
export const DAILY_START_MANTISSAS = [1, 2, 5]
export const DAILY_FORMAT_BY_ID = Object.fromEntries(DAILY_FORMATS.map(format => [format.id, format]))

// Modified conditions: each challenge draws `modifierCount` distinct levers and one value for each. The levers are
// the engine's run-wide challenge levers (`getChallengeLever`).
export const DAILY_MODIFIER_POOL = [
  { lever: 'production', values: [0.25, 0.5, 2, 4], describe: value => `Production ×${value}` },
  { lever: 'clockSpeedPower', values: [0.5, 0.75, 1.5, 2], describe: value => `Accelerate ^${value}` },
  { lever: 'scaleUpPower', values: [0.5, 0.75, 1.5, 2], describe: value => `Scale Up ^${value}` },
  { lever: 'costMultiplier', values: [0.1, 0.5, 5, 25], describe: value => `Costs ×${value}` },
]

// Every automation a run can carry — the engine's own (unlock flag + pause preference), so they behave exactly as
// in the main game. `group`: 'buy' (a tier's autobuyer), 'tickspeed' (a tier's tickspeed autobuyer), 'global'.
export const DAILY_AUTOMATIONS = [
  ...TIER_DEFINITIONS.map(tier => ({
    key: `buy:${tier.id}`, group: 'buy', label: tier.symbol,
    unlock: game => ({ ...game, autobuyers: { ...game.autobuyers, [tier.id]: 1 } }),
    set: enabled => setAutobuyerEnabled(tier.id, enabled),
    isOn: game => game.autobuyersEnabled?.[tier.id] ?? true,
  })),
  ...TIER_DEFINITIONS.map(tier => ({
    key: `tickspeed:${tier.id}`, group: 'tickspeed', label: tier.symbol,
    unlock: game => ({ ...game, tierTickspeedAutobuyer: { ...game.tierTickspeedAutobuyer, [tier.id]: true } }),
    set: enabled => setTierTickspeedAutobuyerEnabled(tier.id, enabled),
    isOn: game => game.tierTickspeedAutobuyerEnabled?.[tier.id] ?? true,
  })),
  { key: 'speedUp', group: 'global', label: 'Accelerate', unlock: game => ({ ...game, autoGlobalTickspeed: true }), set: setAutoGlobalTickspeedEnabled, isOn: game => game.autoGlobalTickspeedEnabled ?? true },
  { key: 'scaleUp', group: 'global', label: 'Scale Up', unlock: game => ({ ...game, autoScaleUp: true }), set: setAutoScaleUpEnabled, isOn: game => game.autoScaleUpEnabled ?? true },
  { key: 'restage', group: 'global', label: 'Restage', unlock: game => ({ ...game, autoXpTickspeed: true }), set: setAutoXpTickspeedEnabled, isOn: game => game.autoXpTickspeedEnabled ?? true },
  { key: 'overclock', group: 'global', label: 'Overclock', unlock: game => ({ ...game, autoOverclock: true }), set: setAutoOverclockEnabled, isOn: game => game.autoOverclockEnabled ?? true },
]
const AUTOMATION_BY_KEY = Object.fromEntries(DAILY_AUTOMATIONS.map(automation => [automation.key, automation]))
export const isDailyAutomationOn = (game, key) => Boolean(AUTOMATION_BY_KEY[key]?.isOn(game))

export const getUtcDateId = nowMs => new Date(nowMs).toISOString().slice(0, 10)

// Milliseconds until the next UTC midnight.
export const getMsUntilNextUtcDay = nowMs => {
  const date = new Date(nowMs)
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 1) - nowMs
}

// Period id of the cadence a format is issued on: 'YYYY-MM-DD' (daily), 'YYYY-Www' ISO week, Monday start
// (weekly), 'YYYY-MM' (monthly) — all UTC; the three shapes never collide, so results keyed by them can share a map.
export const getPeriodId = (formatId, nowMs) => {
  const cadence = DAILY_FORMAT_BY_ID[formatId]?.cadence ?? 'daily'
  if (cadence === 'monthly') return new Date(nowMs).toISOString().slice(0, 7)
  if (cadence === 'weekly') {
    const date = new Date(nowMs)
    const day = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
    day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7)) // the Thursday of this ISO week
    const week = Math.ceil(((day - Date.UTC(day.getUTCFullYear(), 0, 1)) / 86400000 + 1) / 7)
    return `${day.getUTCFullYear()}-W${String(week).padStart(2, '0')}`
  }
  return getUtcDateId(nowMs)
}

// Milliseconds until a format's next period begins (next UTC midnight, next Monday, or the 1st of next month).
export const getMsUntilNextPeriod = (formatId, nowMs) => {
  const cadence = DAILY_FORMAT_BY_ID[formatId]?.cadence ?? 'daily'
  const date = new Date(nowMs)
  const y = date.getUTCFullYear()
  const m = date.getUTCMonth()
  const d = date.getUTCDate()
  if (cadence === 'monthly') return Date.UTC(y, m + 1, 1) - nowMs
  if (cadence === 'weekly') return Date.UTC(y, m, d + (8 - (date.getUTCDay() || 7))) - nowMs
  return Date.UTC(y, m, d + 1) - nowMs
}

const hashString = text => {
  let hash = 2166136261
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

// mulberry32: tiny deterministic PRNG.
const createRng = seed => {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6D2B79F5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const pickInt = (rng, [min, max]) => min + Math.floor(rng() * (max - min + 1))

const pickAutomations = (rng, mode) => {
  const keys = DAILY_AUTOMATIONS.map(automation => automation.key)
  if (mode === 'all') return keys
  if (mode === 'buying') return keys.filter(key => key.startsWith('buy:') || key === 'speedUp')
  // 'mix': tier autobuyers one by one (Kilobytes always), the tickspeed autobuyers as a block, each global one.
  const tickspeed = rng() < 0.5
  const picked = keys.filter(key => {
    if (key === `buy:${TIER_DEFINITIONS[0].id}`) return true
    if (key.startsWith('buy:')) return rng() < 0.65
    if (key.startsWith('tickspeed:')) return tickspeed
    return rng() < 0.5
  })
  return picked.length === keys.length ? picked.filter(key => key !== 'scaleUp') : picked
}

// --- Run game primitives (shared by live play and the reference simulation) ---

const withLevers = (game, levers) => (game.runLevers === levers ? game : { ...game, runLevers: levers })
const getStartBits = def => def.startBytes * BITS_PER_BYTE
// Changes whenever a soft reset (Scale Up, Overclock, Restage) happened, claimed by hand or by an automation.
const getResetSignature = game => `${game.scaleUpCount ?? 0}|${game.overclockLastClaimCompletedLevels ?? ''}|${game.lastTierXpConsumed ?? 0}`

// Finishes any change to a run's game: keeps the levers attached and, after a soft reset, grants the starting
// balance again (a run has no Foundry to refill the wiped balance — the multipliers the reset earns are the point).
const settleGame = (before, after, def) => {
  const game = withLevers(after, def.levers)
  return getResetSignature(before) === getResetSignature(game)
    ? game
    : { ...game, resources: { ...game.resources, [MONEY_ID]: getStartBits(def) } }
}

// Every Factory action a run accepts (the ones the Factory page offers, plus the automation switches):
// `make(arg)` builds the engine action.
const RUN_ACTIONS = {
  buyTier: { make: tierId => buyTierQuantity(tierId, BUY_ALL) },
  tierTickspeed: { make: tierId => buyTickspeedMultiplier(tierId) },
  clockSpeed: { make: () => buyGlobalTickspeedMultiplier },
  scaleUp: { make: () => scaleUpGame },
  overclock: { make: () => overclockGame },
  restage: { make: amount => restageManually(amount) },
  // arg: { key, enabled } — pause or resume one of the run's automations.
  automation: { make: arg => (Object.hasOwn(AUTOMATION_BY_KEY, arg?.key ?? '') ? AUTOMATION_BY_KEY[arg.key].set(Boolean(arg.enabled)) : game => game) },
}

// --- Objectives ---

// Everything a run can be asked to do. A run tracks one number per objective key (`run.metrics`), each the peak
// this run: the balance in Bytes (not Bytes produced — autobuyers spend inside a step, so production is not
// observable from outside the engine), each tier's owned units, each tier's completed levels, the Accelerate level, and the
// final-tier completed level an Overclock was claimed at. `amount` kinds grow by orders of magnitude (targets are
// rounded to few significant digits, progress is in powers of ten); the others are whole levels.
const LAST_TIER = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]
export const DAILY_OBJECTIVE_KINDS = {
  balance: { weight: 2, amount: true, describe: target => `Reach a balance of ${formatAmount(target)} B` },
  own: { weight: 1, amount: true, wholeUnits: true, perTier: true, describe: (target, tier) => `Own ${formatAmount(target)} ${tier.name}` },
  levels: { weight: 1, perTier: true, describe: (target, tier) => `Complete ${target} level${target === 1 ? '' : 's'} of ${tier.name}` },
  clock: { weight: 2, describe: target => `Reach Accelerate level ${target}` },
  overclock: { weight: 3, describe: target => `Overclock at ${target} ${LAST_TIER.symbol} levels` },
}
const OBJECTIVES = Object.entries(DAILY_OBJECTIVE_KINDS).flatMap(([kind, entry]) => (entry.perTier
  ? TIER_DEFINITIONS.map(tier => ({ key: `${kind}:${tier.id}`, kind, tier, ...entry }))
  : [{ key: kind, kind, ...entry }]))
const OBJECTIVE_BY_KEY = Object.fromEntries(OBJECTIVES.map(objective => [objective.key, objective]))
const ZERO_METRICS = Object.fromEntries(OBJECTIVES.map(objective => [objective.key, 0]))

// A run's game carries `runPeaks` (engine.js `mergeRunPeaks`): the highest balance, owned units, purchase levels
// and Accelerate level it has held — raised inside the engine's tick just before its reset automations, and
// here after every step and action, with the re-granted balance left out (see settleGame).
const EMPTY_PEAKS = { balance: 0, clock: 0, owned: {}, purchaseLevels: {} }
const withPeaks = (game, source = game) => ({ ...game, runPeaks: mergeRunPeaks(game.runPeaks ?? EMPTY_PEAKS, source) })

// The metrics of a game whose `runPeaks` are up to date. `before` is the game it came from: an Overclock claimed
// in between (by hand or by Auto Overclock) counts.
const readMetrics = (before, game, previous) => {
  const peaks = game.runPeaks
  const next = { ...previous, balance: Math.max(previous.balance, peaks.balance / BITS_PER_BYTE), clock: Math.max(previous.clock, peaks.clock) }
  for (const tier of TIER_DEFINITIONS) {
    next[`own:${tier.id}`] = Math.max(previous[`own:${tier.id}`], peaks.owned[tier.id] ?? 0)
    next[`levels:${tier.id}`] = Math.max(previous[`levels:${tier.id}`], (peaks.purchaseLevels[tier.id] ?? 1) - 1)
  }
  const overclock = getOverclockLevel(game) ?? 0
  if (overclock !== (getOverclockLevel(before) ?? 0)) next.overclock = Math.max(previous.overclock, overclock)
  return next
}

// --- Tracked play: `{ game, metrics }`, advanced the same way live and in the simulation ---

// One step of production and automation. `onReset(game)` hears about a soft reset.
const trackStep = (tracked, def, stepSeconds, onReset) => {
  const before = tracked.game
  // Peaks are taken from the ticked game (and, inside the tick, from just before any automatic reset) — before
  // settleGame re-grants a balance, so a granted balance is never mistaken for one the run built up.
  // Fixed Daily rules preserve generated targets and active runs independently of Factory achievements.
  const ticked = withPeaks(tickGame(stepSeconds, BUY_ALL, { zeroOwnedAutobuyerPriority: true })(before))
  const game = settleGame(before, ticked, def)
  if (onReset && getResetSignature(before) !== getResetSignature(game)) onReset(game)
  return { game, metrics: readMetrics(before, game, tracked.metrics) }
}

// One `RUN_ACTIONS` action; the same reference comes back when it does nothing.
const trackAction = (tracked, def, actionName, arg, onReset) => {
  const before = tracked.game
  const acted = RUN_ACTIONS[actionName].make(arg)(before)
  if (acted === before) return tracked
  // A soft reset rebuilds the game and drops the peaks: carry them over, then raise them to the acted state.
  const game = settleGame(before, withPeaks({ ...acted, runPeaks: before.runPeaks }, acted), def)
  if (onReset && getResetSignature(before) !== getResetSignature(game)) onReset(game)
  return { game, metrics: readMetrics(before, game, tracked.metrics) }
}

// --- Reference bot ---

// The sweep: everything on offer — Accelerate, tiers top-down, Scale Up, Overclock — until nothing changes
// (per-tier tickspeed and Restage are left alone: taking tickspeed greedily made no measurable difference in the
// sweep). `[actionName, arg]` pairs, exported so tests can replay it through the public run action.
const TIER_IDS_TOP_DOWN = TIER_DEFINITIONS.map(tier => tier.id).reverse()
export const DAILY_BOT_ACTION_ORDER = [
  ['clockSpeed'],
  ...TIER_IDS_TOP_DOWN.map(tierId => ['buyTier', tierId]),
  ['scaleUp'],
  ['overclock'],
]
const sweep = (tracked, def, onReset) => {
  let current = tracked
  for (let pass = 0; pass < BOT_MAX_PASSES; pass++) {
    let next = current
    for (const [actionName, arg] of DAILY_BOT_ACTION_ORDER) next = trackAction(next, def, actionName, arg, onReset)
    if (next === current) break
    current = next
  }
  return current
}

// A run opens with fresh peaks taken from its starting state, so its starting balance is never progress and
// nothing reached before the run (the warm-up) counts.
const startPeaks = game => ({ ...game, runPeaks: mergeRunPeaks(EMPTY_PEAKS, game) })
const START = game => ({ game, metrics: readMetrics(game, game, ZERO_METRICS) })

// The sweeping bot from `game`. `series[i]` = the metrics at time i steps, after the bot has acted there (index 0 =
// its opening moves) — the moment a live player who acts right after each step would be measured.
const simulateSweeping = (game, def, stepSeconds, steps, onReset) => {
  let tracked = sweep(START(game), def, onReset)
  const series = [tracked.metrics]
  for (let i = 0; i < steps; i++) {
    tracked = sweep(trackStep(tracked, def, stepSeconds, onReset), def, onReset)
    series.push(tracked.metrics)
  }
  return series
}

// Check-in bot (the passive format). The run's reset automations start paused (`startPaused`); the bot touches
// the run only at check-ins, and only to release (switch on) or hold (switch off) them. Each plan below is one
// whole-run schedule, as `[checkInIndex, key, enabled]` moves; every plan is simulated once and the best one per
// objective is used.
const RELEASE = (keys, at = 0) => keys.map(key => [at, key, true])
export const DAILY_CHECK_IN_PLANS = [
  RELEASE(['scaleUp', 'restage', 'overclock']),
  RELEASE(['scaleUp', 'restage']),
  [...RELEASE(['scaleUp', 'restage']), ...RELEASE(['overclock'], 1)],
  [...RELEASE(['scaleUp', 'restage']), ...RELEASE(['overclock'], 2)],
  [...RELEASE(['scaleUp', 'restage', 'overclock']), [1, 'overclock', false]],
  [...RELEASE(['scaleUp', 'restage', 'overclock']), [2, 'scaleUp', false], [2, 'overclock', false]],
  RELEASE(['overclock', 'restage']),
]
// A plan as the bot's whole interaction with a run: `[{ step, actions: [[actionName, arg]] }]`.
const schedulePlan = (plan, checkInSteps) => {
  const byStep = new Map()
  for (const [checkIn, key, enabled] of plan) {
    const step = checkIn * checkInSteps
    byStep.set(step, [...(byStep.get(step) ?? []), ['automation', { key, enabled }]])
  }
  return [...byStep].map(([step, actions]) => ({ step, actions })).sort((a, b) => a.step - b.step)
}
const simulateSchedule = (game, def, stepSeconds, steps, schedule) => {
  let tracked = START(game)
  const series = []
  for (let step = 0; step <= steps; step++) {
    if (step > 0) tracked = trackStep(tracked, def, stepSeconds)
    const due = schedule.find(entry => entry.step === step)
    if (due) for (const [actionName, arg] of due.actions) tracked = trackAction(tracked, def, actionName, arg)
    series.push(tracked.metrics)
  }
  return series
}

// Largest number with `digits` significant digits that is ≤ value.
const floorToSignificant = (value, digits) => {
  if (!(value > 0)) return 0
  const unit = 10 ** (Math.floor(Math.log10(value)) - digits + 1)
  let rounded = Math.floor(value / unit) * unit
  while (rounded > value) rounded -= unit
  return rounded
}

const describeHeadStart = game => ({
  scaleUps: Math.max(0, ...Object.values(game.scaleUpTierCounts ?? {})),
  overclock: getOverclockLevel(game) ?? 0,
})

// The target for one objective from the bot's play: what it had reached at `targetStep`, rounded down for the amount
// kinds, provided that is more than it had at half the limit and more than an untouched run reaches by the limit.
// Null when the bot made no such progress.
const calculateTarget = (objective, atHalf, atTarget, untouched) => {
  const floor = Math.max(atHalf, untouched)
  if (!objective.amount) return atTarget > floor ? atTarget : null
  for (let digits = 1; digits <= 4; digits++) {
    const rounded = floorToSignificant(atTarget, digits)
    if (rounded > floor) return rounded
  }
  return null
}

// Objectives in a seeded weighted order (each drawn without replacement, by weight).
const drawObjectiveOrder = (rng, objectives) => {
  const left = [...objectives]
  const order = []
  while (left.length > 0) {
    let pick = rng() * left.reduce((sum, objective) => sum + objective.weight, 0)
    let index = left.findIndex(objective => (pick -= objective.weight) < 0)
    if (index < 0) index = left.length - 1
    order.push(...left.splice(index, 1))
  }
  return order
}

// One candidate (`attempt`: retry index, or 'fallback' for the fixed known-good definition). Returns
// `{ def, startGame, validation }`, or null when no objective is viable or the bot overshoots the cap. Exported
// for tests and scripts/simulate-daily-challenges.mjs.
// `namespace` (optional) seeds an independent definition stream from the same format, e.g. Hackathon problems.
export const buildDailyCandidate = (dateId, formatId, attempt, namespace = '') => {
  const format = DAILY_FORMAT_BY_ID[formatId]
  const fallback = attempt === 'fallback'
  const seed = hashString(`${namespace ? `${namespace}|` : ''}${dateId}|${formatId}|v${DAILY_GENERATOR_VERSION}|${attempt}`)
  const rng = createRng(seed)

  // Seeded starting balance: 1, 2 or 5 × a seeded power of ten (the fallback uses a plain 1,000,000 B).
  const startBytes = fallback ? 1e6 : DAILY_START_MANTISSAS[Math.floor(rng() * DAILY_START_MANTISSAS.length)] * 10 ** pickInt(rng, format.startExponent)
  const modifiers = []
  if (!fallback) {
    const pool = [...DAILY_MODIFIER_POOL]
    const count = pickInt(rng, format.modifierCount)
    for (let i = 0; i < count; i++) {
      const [entry] = pool.splice(Math.floor(rng() * pool.length), 1)
      modifiers.push({ lever: entry.lever, value: entry.values[Math.floor(rng() * entry.values.length)] })
    }
  }
  const levers = Object.fromEntries(modifiers.map(modifier => [modifier.lever, modifier.value]))
  // The fallback has no automations at all (an untouched run then achieves nothing) and a sweeping bot.
  const automations = fallback ? [] : pickAutomations(rng, format.automations)
  const checkIn = Boolean(format.checkInSeconds) && !fallback
  const warmupSeconds = fallback ? 0 : pickInt(rng, format.warmupSeconds.map(seconds => seconds / WARMUP_STEP_SECONDS)) * WARMUP_STEP_SECONDS
  const stepsLimit = format.seconds / format.stepSeconds
  const stepsHalf = stepsLimit / 2
  const stepsCeiling = format.botCeilingSeconds / format.stepSeconds
  // The moment the bot's progress is read for the target: after half the limit, up to the ceiling.
  const targetStep = fallback ? stepsCeiling : stepsHalf + 1 + Math.floor(rng() * (stepsCeiling - stepsHalf))

  const def = {
    dateId,
    formatId,
    seed,
    generatorVersion: DAILY_GENERATOR_VERSION,
    limitSeconds: format.seconds,
    stepSeconds: format.stepSeconds,
    startBytes, // starting balance in Bytes, granted again by every soft reset
    levers,
    conditions: modifiers.map(modifier => DAILY_MODIFIER_POOL.find(entry => entry.lever === modifier.lever).describe(modifier.value)),
    automations, // DAILY_AUTOMATIONS keys this run has
  }
  let fresh = createInitialGameState()
  fresh.resources = { ...fresh.resources, [MONEY_ID]: getStartBits(def) }
  for (const key of automations) fresh = AUTOMATION_BY_KEY[key].unlock(fresh)
  fresh = startPeaks(withLevers(fresh, levers))
  // Head start: the state right after the warm-up's last soft reset (the fresh state when it never reset).
  let startGame = fresh
  simulateSweeping(fresh, def, WARMUP_STEP_SECONDS, warmupSeconds / WARMUP_STEP_SECONDS, game => { startGame = game })
  for (const key of (fallback ? [] : format.startPaused ?? [])) startGame = settleGame(startGame, AUTOMATION_BY_KEY[key].set(false)(startGame), def)
  startGame = startPeaks(startGame)

  // A run nobody touches (automations only, as they start): the target must lie beyond what
  // it reaches by the limit, and it must stay clear of the Purge freeze.
  const untouchedSeries = [START(startGame).metrics]
  for (let tracked = START(startGame), step = 0; step < stepsLimit; step++) {
    tracked = trackStep(tracked, def, format.stepSeconds)
    untouchedSeries.push(tracked.metrics)
  }
  if (untouchedSeries[stepsLimit].balance > DAILY_MAX_TARGET_BYTES) return null
  const untouched = untouchedSeries[stepsLimit]
  // The fallback takes the first viable objective in the fixed list order (no seed involved).
  const options = fallback ? OBJECTIVES : drawObjectiveOrder(rng, OBJECTIVES)
  // `{ objective, target, botSeconds }` when the objective is viable on this play of the bot and the
  // bot's winning time is inside the calibration band; otherwise null (the caller moves on, or discards).
  const assess = (objective, series) => {
    const target = calculateTarget(objective, series[stepsHalf][objective.key], series[targetStep][objective.key], untouched[objective.key])
    if (target === null) return null
    const botSeconds = series.findIndex(metrics => metrics[objective.key] >= target) * format.stepSeconds
    return botSeconds >= format.seconds / 2 && botSeconds <= format.botCeilingSeconds ? { objective, target, botSeconds } : null
  }
  let chosen = null
  if (checkIn) {
    // Every plan is played once (all metrics are tracked together); an objective takes the plan that leaves it
    // highest, and the first objective in the seeded order with a viable target is the day's.
    const plays = DAILY_CHECK_IN_PLANS
      .map(plan => schedulePlan(plan, format.checkInSeconds / format.stepSeconds))
      .map(plan => ({ plan, series: simulateSchedule(startGame, def, format.stepSeconds, targetStep, plan) }))
      .filter(play => play.series[targetStep].balance <= DAILY_MAX_TARGET_BYTES)
    for (const objective of options) {
      const best = plays.reduce((top, play) => (!top || play.series[targetStep][objective.key] > top.series[targetStep][objective.key] ? play : top), null)
      const assessed = best && assess(objective, best.series)
      if (assessed) { chosen = { ...assessed, plan: best.plan }; break }
    }
  } else {
    const series = simulateSweeping(startGame, def, format.stepSeconds, targetStep)
    // Rejected: the run would brush the Purge freeze.
    if (series[targetStep].balance > DAILY_MAX_TARGET_BYTES) return null
    // The first objective, in the seeded order, that the bot advanced inside the band.
    for (const objective of options) {
      chosen = assess(objective, series)
      if (chosen) { chosen = { ...chosen, plan: null }; break }
    }
  }
  if (!chosen) return null
  const { objective, target, botSeconds, plan } = chosen

  return {
    def: {
      ...def,
      objective: {
        key: objective.key,
        kind: objective.kind,
        target,
        label: objective.describe(target, objective.tier),
      },
      headStart: describeHeadStart(startGame),
    },
    startGame,
    validation: {
      attempt,
      warmupSeconds,
      botSeconds,
      plan, // check-in format: the bot's whole interaction, `[{ step, actions }]`; null when it sweeps every step
    },
  }
}

const generated = new Map()
const generate = (dateId, formatId, namespace = '') => {
  const key = `${namespace}|${dateId}|${formatId}`
  let entry = generated.get(key)
  if (!entry) {
    for (let attempt = 0; attempt < DAILY_MAX_GENERATION_ATTEMPTS && !entry; attempt++) entry = buildDailyCandidate(dateId, formatId, attempt, namespace)
    // The fallback draws nothing from the seed, so it is the same definition for every date — and known good
    // (asserted for every format in dailyChallenges.test.js).
    entry ??= buildDailyCandidate(dateId, formatId, 'fallback')
    if (generated.size > 64) generated.clear()
    generated.set(key, entry)
  }
  return entry
}

// Same (dateId, formatId, version) → deeply equal definition. No Math.random, no Date. Memoised (it simulates).
export const generateDailyChallenge = (dateId, formatId) => generate(dateId, formatId).def
// Read the real starting switches, including automations held during the seeded warm-up.
export const getSprintStartingAutomation = (dateId, formatId) => {
  const { def, startGame } = generate(dateId, formatId)
  return Object.fromEntries(def.automations.map(key => [key, isDailyAutomationOn(startGame, key)]))
}

const SPRINT_TEASERS = {
  balance: ['Byte Me', 'An eye on the balance. A finger off the Buy button.'],
  own: ['Tier Pressure', 'One tier takes the spotlight. How many can you put to work?'],
  levels: ['Going Up', 'The units are only the beginning. Take one tier to the next level.'],
  clock: ['Local Motion', 'Make the clock work for you.'],
  overclock: ['Second Wind', 'Starting over is the plan. The trick is when.'],
}
export const getSprintTeaser = def => {
  const kind = def?.objective?.kind
  const variations = def?.formatId === '1h'
    ? { own: ['Unit Economics', 'The whole Factory can work toward one tier. Where will you invest?'] }
    : def?.formatId === '10h'
      ? { own: ['Stock Option', 'Build up one tier without losing sight of the rest of the Factory.'],
        levels: ['Release Management', 'One tier has a long runway. How far can you level it up?'] }
      : {}
  const [title, hook] = variations[kind] ?? SPRINT_TEASERS[kind] ?? ['Factory Sprint', 'See what this run has in store.']
  return { title, hook }
}

// The overview uses the same seeded definition as Open without running the
// calibration bot on the UI thread. No seeds or game rules are changed here.
if (typeof DedicatedWorkerGlobalScope !== 'undefined' && globalThis instanceof DedicatedWorkerGlobalScope) {
  globalThis.addEventListener('message', ({ data: entries }) => {
    for (const { period, id } of entries) {
      globalThis.postMessage([period, id, getSprintTeaser(generateDailyChallenge(period, id))])
    }
  })
}

// Developer-only record of how a definition was validated (retry index, warm-up, the bot's winning time and plan).
export const getDailyChallengeValidation = (dateId, formatId) => generate(dateId, formatId).validation
// Same generator in another seed namespace: `{ def, startGame, validation }` (the reference bot's time is
// `validation.botSeconds`). Used by the Hackathon for its daily problems.
export const generateNamespacedChallenge = (dateId, formatId, namespace) => generate(dateId, formatId, namespace)

export { isDailyChallengesAvailable }

export const getRunValue = run => run.metrics?.[run.def.objective?.key] ?? 0
export const isRunWon = run => getRunValue(run) >= run.def.objective?.target

// Share of the way to the target: in powers of ten for the amount objectives, in levels for the others. `fromValue`
// (optional) measures from that starting value instead of from zero (one), so a run's head start is not progress.
export const getRunProgress = (run, fromValue = null) => {
  const objective = run.def.objective
  if (!objective) return 0
  const value = getRunValue(run)
  if (value >= objective.target) return 1
  const amount = OBJECTIVE_BY_KEY[objective.key]?.amount
  const scale = amount ? x => Math.log10(Math.max(1, x)) : x => x
  const low = Number.isFinite(fromValue) ? scale(fromValue) : scale(0)
  const span = scale(objective.target) - low
  return span > 0 ? Math.min(1, Math.max(0, (scale(value) - low) / span)) : 0
}

const DATE_ID_PATTERN = /^\d{4}-\d{2}-\d{2}$/

const setRun = (state, formatId, run) => ({
  ...state,
  daily: { ...state.daily, runs: { ...state.daily.runs, [formatId]: run } },
})

// Settles a run when its target is reached (won) or its limit passed (expired).
const settleRun = (state, formatId, finishedMs) => {
  const run = state.daily.runs[formatId]
  if (!run) return state
  const won = isRunWon(run)
  const timedOut = run.simSeconds >= run.def.limitSeconds
  if (!won && !timedOut) return state

  // A weekly/monthly run begun before the cadence change carries a plain date id: file it under the period it started in.
  const periodId = DATE_ID_PATTERN.test(run.def.dateId) && DAILY_FORMAT_BY_ID[formatId].cadence !== 'daily'
    ? getPeriodId(formatId, run.startedAt)
    : run.def.dateId
  const previous = state.daily.results[periodId]?.[formatId] ?? { won: false, bestSeconds: null, attempts: 0 }
  const bestSeconds = won
    ? (previous.bestSeconds === null ? run.simSeconds : Math.min(previous.bestSeconds, run.simSeconds))
    : previous.bestSeconds
  const result = {
    won: previous.won || won,
    bestSeconds,
    attempts: previous.attempts + 1,
    lastOutcome: won ? 'won' : 'expired',
    lastFinishedAt: finishedMs,
  }
  const next = setRun(state, formatId, null)
  return {
    ...next,
    daily: {
      ...next.daily,
      results: { ...next.daily.results, [periodId]: { ...next.daily.results[periodId], [formatId]: result } },
    },
  }
}

// --- Tracked runs (shared with the Hackathon) ----------------------------------------------------------------------
// A run is `{ def, game, startedAt, lastTickAt, simSeconds, metrics }`: an isolated Factory game advanced in whole
// steps of `def.stepSeconds` of real time.

export const createTrackedRun = (def, startGame, nowMs) => ({
  def,
  game: startGame,
  startedAt: nowMs,
  lastTickAt: nowMs,
  simSeconds: 0,
  metrics: START(startGame).metrics,
})

// Advances a run by the whole steps of real time since its last tick, never past its limit, stopping at the step that
// meets its objective (so the recorded time doesn't depend on when the player returns). Time short of a whole step
// carries over; a device clock that went backwards restarts the wait from now. Same reference when nothing changes.
export const advanceTrackedRun = (run, nowMs) => {
  const { stepSeconds, limitSeconds } = run.def
  const stepsLeft = Math.max(0, Math.round((limitSeconds - run.simSeconds) / stepSeconds))
  const stepsDue = Math.min(stepsLeft, Math.max(0, Math.floor((nowMs - run.lastTickAt) / 1000 / stepSeconds)))
  const lastTickAt = nowMs < run.lastTickAt ? nowMs : run.lastTickAt + stepsDue * stepSeconds * 1000
  if (stepsDue === 0 && lastTickAt === run.lastTickAt) return run
  let tracked = { game: run.game, metrics: run.metrics }
  let stepsDone = 0
  while (stepsDone < stepsDue) {
    tracked = trackStep(tracked, run.def, stepSeconds)
    stepsDone++
    if (tracked.metrics[run.def.objective.key] >= run.def.objective.target) break
  }
  return { ...run, ...tracked, lastTickAt, simSeconds: run.simSeconds + stepsDone * stepSeconds }
}

export const isTrackedRunOver = run => isRunWon(run) || run.simSeconds >= run.def.limitSeconds

// Applies one Factory action (`RUN_ACTIONS` name + argument) to a run's own game. Same reference when it does nothing.
export const playTrackedRun = (run, actionName, arg) => {
  if (!Object.hasOwn(RUN_ACTIONS, actionName)) return run
  const before = { game: run.game, metrics: run.metrics }
  const tracked = trackAction(before, run.def, actionName, arg)
  return tracked === before ? run : { ...run, ...tracked }
}

// A run of this format may only start for the current period and when none of that format is active.
export const startDailyRun = (formatId, nowMs, setup) => state => {
  if (!isDailyChallengesAvailable(state) || !DAILY_FORMAT_BY_ID[formatId] || state.daily.runs[formatId]) return state
  const period = getPeriodId(formatId, nowMs)
  if (setup && setup.period !== period) return state
  const { def, startGame } = generate(period, formatId)
  let game = startGame
  for (const key of def.automations ?? []) {
    const enabled = setup?.automations?.[key]
    if (typeof enabled === 'boolean') game = AUTOMATION_BY_KEY[key].set(enabled)(game)
  }
  return setRun(state, formatId, createTrackedRun(def, game, nowMs))
}

export const forfeitDailyRun = formatId => state =>
  state.daily.runs[formatId] ? setRun(state, formatId, null) : state

// The originating UTC reset does not move when the player pauses or reopens the run.
const getRunResetAt = (run, formatId) => Number.isFinite(run.startedAt)
  ? run.startedAt + getMsUntilNextPeriod(formatId, run.startedAt)
  : Infinity

// Auto-pause is chosen per Trial (format): `daily.autoPause` maps a format id to true.
export const isTrialAutoPauseOn = (state, formatId) => state.daily?.autoPause?.[formatId] === true
export const isAnyTrialAutoPauseOn = state => DAILY_FORMATS.some(({ id }) => isTrialAutoPauseOn(state, id))

export const isDailyRunPaused = (run, formatId, nowMs) =>
  !!run && Number.isFinite(run.pausedAt) && !run.pauseLocked && nowMs < getRunResetAt(run, formatId)

const resumeRunClock = (run, resumeAt) => ({
  ...run,
  // Move the clock origin by the length of the pause, not to resumeAt: an unfinished
  // simulation step (up to two minutes in Monthly) must survive a pause intact.
  lastTickAt: run.lastTickAt + Math.max(0, resumeAt - run.pausedAt),
  pausedAt: null,
})

// Restart is allowed only while the run's originating period is still current (checked at commit time);
// otherwise the same state reference comes back and the run is untouched.
export const canRestartDailyRun = (state, formatId, nowMs) => {
  const run = state.daily.runs[formatId]
  return Boolean(run) && !run.pauseLocked && run.def.dateId === getPeriodId(formatId, nowMs)
}

export const restartDailyRun = (formatId, nowMs) => state => {
  if (!canRestartDailyRun(state, formatId, nowMs)) return state
  const wasPaused = isTrialAutoPauseOn(state, formatId) && isDailyRunPaused(state.daily.runs[formatId], formatId, nowMs)
  const next = startDailyRun(formatId, nowMs)(forfeitDailyRun(formatId)(state))
  const fresh = next.daily.runs[formatId]
  // Restart from the list does not enter the run: a paused run restarts already paused.
  return wasPaused && fresh ? setRun(next, formatId, { ...fresh, pausedAt: nowMs }) : next
}

// Advances every active run by the whole steps of real time since its last tick (never past its limit), then
// settles it. Time short of a whole step is carried over to the next call.
export const tickDailyRuns = nowMs => state => reconcileDaily(nowMs)(advanceDailyRuns(nowMs)(state))

const advanceDailyRuns = nowMs => state => {
  let next = state
  for (const format of DAILY_FORMATS) {
    const original = next.daily?.runs?.[format.id]
    if (!original) continue
    let run = original
    if (run.def.generatorVersion !== DAILY_GENERATOR_VERSION) {
      next = setRun(next, format.id, null) // a run from another generator can't be played by this one
      continue
    }
    const resetAt = getRunResetAt(run, format.id)
    if (Number.isFinite(run.pausedAt)) {
      if (isTrialAutoPauseOn(next, format.id) && isDailyRunPaused(run, format.id, nowMs)) continue
      run = resumeRunClock(run, Math.min(nowMs, resetAt))
    }
    if (nowMs >= resetAt && !run.pauseLocked) run = { ...run, pauseLocked: true }

    const advanced = advanceTrackedRun(run, nowMs)
    if (advanced === run && run.simSeconds < run.def.limitSeconds) {
      if (run !== original) next = setRun(next, format.id, run)
      continue
    }
    next = settleRun(setRun(next, format.id, advanced), format.id, nowMs)
  }
  return next
}

// A mounted, visible Factory run is the only one the player is inside. For an explicit
// navigation/visibility event, finish the elapsed time up to the event before changing presence.
// On load or after a suspended interval, absence starts at the last saved tick instead.
export const syncDailyViewing = (viewedFormatId, nowMs, { fromLastTick = false } = {}) => state => {
  if (!isAnyTrialAutoPauseOn(state)) return tickDailyRuns(nowMs)(state)
  let next = fromLastTick ? state : tickDailyRuns(nowMs)(state)
  for (const { id } of DAILY_FORMATS) {
    const run = next.daily.runs[id]
    if (!run) continue
    const resetAt = getRunResetAt(run, id)
    if (id === viewedFormatId && Number.isFinite(run.pausedAt)) {
      next = setRun(next, id, resumeRunClock(run, Math.min(nowMs, resetAt)))
    } else if (id !== viewedFormatId && isTrialAutoPauseOn(next, id) && !run.pauseLocked && !Number.isFinite(run.pausedAt)) {
      const pauseAt = fromLastTick ? Math.min(run.lastTickAt, nowMs) : nowMs
      if (pauseAt < resetAt) next = setRun(next, id, { ...run, pausedAt: pauseAt })
    }
  }
  return tickDailyRuns(nowMs)(next)
}

export const setDailyAutoPause = (formatId, enabled, viewedFormatId, nowMs) => state => {
  if (!DAILY_FORMATS.some(({ id }) => id === formatId) || isTrialAutoPauseOn(state, formatId) === enabled) return state
  const current = tickDailyRuns(nowMs)(state)
  const autoPause = { ...(current.daily.autoPause ?? {}) }
  if (enabled) autoPause[formatId] = true
  else delete autoPause[formatId]
  return syncDailyViewing(viewedFormatId, nowMs)({
    ...current,
    daily: { ...current.daily, autoPause },
  })
}

// Applies one Factory action (`RUN_ACTIONS` name + argument) to a run's own game, then settles the run if that
// action met its objective (a level bought, an Overclock claimed).
export const playDailyRun = (formatId, actionName, arg, nowMs) => state => {
  if (!Object.hasOwn(RUN_ACTIONS, actionName)) return state
  // Catch the run up (and settle it) through the action's timestamp first, so a purchase can't retroactively
  // speed up a gap that already ended the run.
  const caught = tickDailyRuns(nowMs)(state)
  const run = caught.daily.runs[formatId]
  if (!run) return caught
  if (isDailyRunPaused(run, formatId, nowMs)) {
    // A preference is not a Factory action: keep both the timer and metrics
    // frozen while changing the settings from Details on the overview.
    const key = arg?.key
    if (actionName !== 'automation' || !Object.hasOwn(AUTOMATION_BY_KEY, key) ||
        !run.def.automations?.includes(key) || typeof arg.enabled !== 'boolean') return caught
    const game = AUTOMATION_BY_KEY[key].set(arg.enabled)(run.game)
    return game === run.game ? caught : setRun(caught, formatId, { ...run, game })
  }
  const played = playTrackedRun(run, actionName, arg)
  return played === run ? caught : reconcileDaily(nowMs)(settleRun(setRun(caught, formatId, played), formatId, nowMs))
}

// --- Rewards, streak and Checkpoints -------------------------------------------------------------------------------
// A win pays once per (period, format): Daily → one unit of the highest automated Power tier, Weekly → one unit of the
// next tier up, Monthly → permanent Factory speed. Everything but the Power units is derived from `daily.results`; the paid
// set lives in `daily.rewarded` so a spent unit is never granted again.
export const DAILY_REWARDS = { '10m': 'booster', '1h': 'nextBooster', '10h': 'monthlySpeed' }

const DAY_MS = 86400000
const dayIdToMs = dayId => Date.parse(`${dayId}T00:00:00Z`)
const msToDayId = ms => new Date(ms).toISOString().slice(0, 10)

// Power tier (1-based) a booster reward pays: the highest automated tier (tier 1 when none yet), the Weekly one tier higher.
export const getRewardTier = (state, formatId) => {
  const top = Math.max(1, getHighestAutomatedComputeTier(state))
  return formatId === '1h' ? Math.min(COMPUTE_BOOST_TIER_FIELDS.length, top + 1) : top
}

const rewardKey = (periodId, formatId) => `${periodId}|${formatId}`

// Streak snapshot for `nowMs`: +1 per Daily won, -DAILY_STREAK_MISS_PENALTY per ended, unwon, unrepaired Daily (floor 0),
// counted from the first Daily won. A date still holding a run in progress is pending, never missed. `run` counts the
// unbroken Dailies won toward the next Checkpoint: DAILY_STREAK_CHECKPOINT_RUN in a row earns one (`milestones` counts
// them) and restarts the count, as does ANY missed date, repaired or not.
// `repair` is the offer open right now, or null: the run of consecutive missed days since the last Daily won, repairable
// only all at once (`dates`, oldest first) for the triangular price 1 + 2 + … + n Checkpoints (`cost`), and only while no
// Daily has been won since; misses more than ten UTC days old are never eligible.
// DAILY_STREAK_FORFEIT_DAYS missed days in a row forfeit the streak for good: no repair, and
// the next win starts a new streak (`forfeited`).
export const getDailyStreak = (state, nowMs) => {
  const results = state.daily?.results ?? {}
  const repairs = state.daily?.repairs ?? {}
  const wonDates = Object.keys(results).filter(id => DATE_ID_PATTERN.test(id) && results[id]?.['10m']?.won).sort()
  if (wonDates.length === 0) return { streak: 0, repair: null, forfeited: false, run: 0, milestones: 0, milestoneDates: [] }
  const today = getPeriodId('10m', nowMs)
  const pendingDate = state.daily?.runs?.['10m']?.def?.dateId
  const firstMs = dayIdToMs(wonDates[0])
  const todayMs = dayIdToMs(today)
  let streak = 0
  let run = 0
  const milestoneDates = []
  let gap = [] // the current run of unrepaired missed days
  let forfeited = false
  for (let ms = firstMs; ms <= todayMs; ms += DAY_MS) {
    const id = msToDayId(ms)
    if (results[id]?.['10m']?.won) {
      streak += 1
      run += 1
      gap = []
      forfeited = false
      if (run >= DAILY_STREAK_CHECKPOINT_RUN) { milestoneDates.push(id); run = 0 }
    } else if (id === today || id === pendingDate) {
      if (id !== today) run = 0
      continue
    } else {
      run = 0
      if (repairs[id]) { gap = []; continue }
      if (forfeited) continue
      gap.push(id)
      streak = Math.max(0, streak - DAILY_STREAK_MISS_PENALTY)
      if (gap.length >= DAILY_STREAK_FORFEIT_DAYS) { forfeited = true; streak = 0; gap = [] }
    }
  }
  const windowStart = msToDayId(todayMs - DAILY_STREAK_FORFEIT_DAYS * DAY_MS)
  const dates = gap.filter(date => date >= windowStart)
  const repair = dates.length > 0 ? { dates, cost: (dates.length * (dates.length + 1)) / 2 } : null
  return { streak, repair, forfeited, run, milestones: milestoneDates.length, milestoneDates }
}

// A compact Daily calendar, oldest to newest, matching the ten closed UTC
// days eligible for repair. After today's win, show it immediately instead
// of the oldest date (there is no open repair gap after a win).
export const getDailyStreakDays = (state, nowMs, snapshot = getDailyStreak(state, nowMs)) => {
  const today = getUtcDateId(nowMs)
  const todayMs = dayIdToMs(today)
  const daily = state.daily ?? {}
  const results = daily.results ?? {}
  const pendingDate = daily.runs?.['10m']?.def?.dateId
  const repairable = new Set(snapshot.repair?.dates ?? [])
  const count = DAILY_STREAK_FORFEIT_DAYS
  const receipts = daily.checkpointReceipts ?? {}
  const end = results[today]?.['10m']?.won ? todayMs : todayMs - DAY_MS
  const earliest = msToDayId(end - (count - 1) * DAY_MS)
  let started = Object.keys(results).some(id => DATE_ID_PATTERN.test(id) && id < earliest && results[id]?.['10m']?.won)
  return Array.from({ length: count }, (_, index) => {
    const date = msToDayId(end - (count - index - 1) * DAY_MS)
    let status
    if (results[date]?.['10m']?.won) {
      status = 'won'
      started = true
    } else if (daily.repairs?.[date]) status = 'repaired'
    else if (date === pendingDate) status = 'pending'
    else if (repairable.has(date)) status = 'repairable'
    else status = started ? 'missed' : 'empty'
    return { date, status, checkpoints: receipts[date] ?? 0 }
  })
}

// Preserve legacy Monthly Checkpoints (true). New Monthly wins pay speed instead.
// Held Checkpoints = legacy rewards + paid streak blocks - what repairs consumed.
export const getCheckpoints = state => {
  const monthly = Object.entries(state.daily?.rewarded ?? {}).filter(([key, reward]) => key.endsWith('|10h') && reward === true).length
  const spent = Object.values(state.daily?.repairs ?? {}).reduce((sum, cost) => sum + (Number.isFinite(cost) ? cost : 1), 0)
  return Math.max(0, monthly + (state.daily?.streakPaid ?? 0) - spent)
}

export const REWARD_CHOICES = ['ask', 'save', 'spend']
export const getRewardChoice = state => (REWARD_CHOICES.includes(state.daily?.rewardChoice) ? state.daily.rewardChoice : 'ask')
// Firmware preference for a booster reward whose tier has room: ask each time, always save it, or always spend it.
export const setRewardChoice = choice => state =>
  !REWARD_CHOICES.includes(choice) || !state.daily || getRewardChoice(state) === choice ? state : { ...state, daily: { ...state.daily, rewardChoice: choice } }

// Won booster rewards not yet paid: `{ key, periodId, formatId, tier, full }`. A reward is only left waiting while it asks
// (Firmware preference 'ask' with room), or while a boost can't start for it.
export const getPendingRewards = state => {
  const pending = []
  for (const [periodId, byFormat] of Object.entries(state.daily?.results ?? {})) {
    for (const format of DAILY_FORMATS) {
      const key = rewardKey(periodId, format.id)
      if (DAILY_REWARDS[format.id] === 'monthlySpeed' || !byFormat?.[format.id]?.won || state.daily?.rewarded?.[key]) continue
      const tier = state.daily?.rewardTiers?.[key] ?? getRewardTier(state, format.id)
      pending.push({ key, periodId, formatId: format.id, tier, full: getComputeEntityFieldRoom(state, tier) < 1 })
    }
  }
  return pending
}

const payBoosterReward = (state, tier, mode) => {
  return mode === 'spend' ? spendComputeEntity(tier)(state) : grantComputeEntity(tier)(state)
}

// Pays every unpaid win and refreshes the streak/checkpoint snapshots the main game's speed bonus reads. Returns the same
// reference when nothing changed. A booster reward whose tier is full is spent on the spot; with room it follows the
// Firmware choice (ask = it stays pending until `claimDailyReward`). A reward that can't be paid yet pays on a later tick.
// Each non-overlapping block of ten clean Daily wins pays one Checkpoint immediately.
const reconcileDaily = nowMs => state => {
  if (!state.daily) return state
  const choice = getRewardChoice(state)
  let next = state
  let rewarded = state.daily.rewarded ?? {}
  const initialTiers = state.daily.rewardTiers ?? {}
  let rewardTiers = initialTiers
  let monthlyPaid = 0
  for (const [periodId, byFormat] of Object.entries(state.daily.results ?? {})) {
    for (const format of DAILY_FORMATS) {
      const key = rewardKey(periodId, format.id)
      if (!byFormat?.[format.id]?.won || rewarded[key]) continue
      if (DAILY_REWARDS[format.id] === 'monthlySpeed') {
        monthlyPaid += 1
        rewarded = { ...rewarded, [key]: 'monthlySpeed' }
        continue
      } else {
        // The tier is fixed the first time a win is seen, so a reward left waiting never pays a later, higher tier.
        const tier = rewardTiers[key] ?? getRewardTier(next, format.id)
        if (rewardTiers[key] === undefined) rewardTiers = { ...rewardTiers, [key]: tier }
        const full = getComputeEntityFieldRoom(next, tier) < 1
        const mode = full ? 'spend' : choice === 'ask' ? null : choice
        if (!mode) continue
        const paid = payBoosterReward(next, tier, mode)
        if (paid === next) continue
        next = paid
      }
      rewarded = { ...rewarded, [key]: true }
    }
  }
  const paid = rewarded === state.daily.rewarded && rewardTiers === initialTiers
    ? next : { ...next, daily: { ...next.daily, rewarded, rewardTiers } }
  const { streak, milestones, milestoneDates } = getDailyStreak(paid, nowMs)
  const previousStreakPaid = paid.daily.streakPaid ?? 0
  const streakPaid = Math.max(previousStreakPaid, milestones)
  const checkpoints = getCheckpoints({ daily: { ...paid.daily, streakPaid } })
  const monthlySpeedWins = (paid.daily.monthlySpeedWins ?? 0) + monthlyPaid
  if (paid === state && streak === state.daily.streak && checkpoints === state.daily.checkpoints && streakPaid === previousStreakPaid) return state
  let checkpointReceipts = paid.daily.checkpointReceipts ?? {}
  if (streakPaid > previousStreakPaid) {
    const date = getUtcDateId(nowMs)
    const oldest = msToDayId(dayIdToMs(date) - DAILY_STREAK_FORFEIT_DAYS * DAY_MS)
    checkpointReceipts = Object.fromEntries(Object.entries(checkpointReceipts).filter(([day]) => day >= oldest))
    for (const earnedDate of milestoneDates.slice(previousStreakPaid)) {
      if (earnedDate >= oldest) checkpointReceipts[earnedDate] = (checkpointReceipts[earnedDate] ?? 0) + 1
    }
  }
  return { ...paid, daily: { ...paid.daily, streak, checkpoints, streakPaid, checkpointReceipts, monthlySpeedWins } }
}

// Settles one pending booster reward by the player's choice: 'save' stores the unit (needs room), 'spend' uses it now.
export const claimDailyReward = (key, mode, nowMs) => state => {
  const entry = getPendingRewards(state).find(item => item.key === key)
  if (!entry || !['save', 'spend'].includes(mode)) return state
  const paid = payBoosterReward(state, entry.tier, mode)
  if (paid === state) return state
  return reconcileDaily(nowMs)({ ...paid, daily: { ...paid.daily, rewarded: { ...(paid.daily.rewarded ?? {}), [key]: true } } })
}

// Repairs the whole open gap (`getDailyStreak` `repair`) at its full price, or does nothing: never part of a gap. The
// dates then count as neutral for the streak.
export const repairDailyStreak = nowMs => state => {
  const { repair } = getDailyStreak(state, nowMs)
  if (!repair || getCheckpoints(state) < repair.cost) return state
  const repairs = { ...(state.daily.repairs ?? {}) }
  repair.dates.forEach((dateId, index) => { repairs[dateId] = index + 1 })
  return reconcileDaily(nowMs)({ ...state, daily: { ...state.daily, repairs } })
}

// One cue per genuinely new Sprint or unattended reward choice. Failed or
// completed attempts can be replayed, but an optional replay is not a new task.
export const getDailyAttentionCount = (state, nowMs) => {
  if (!isDailyChallengesAvailable(state)) return 0
  const starts = DAILY_FORMATS.filter(({ id }) =>
    !state.daily?.runs?.[id] && !state.daily?.results?.[getPeriodId(id, nowMs)]?.[id],
  ).length
  if (!isComputeCoreConversionUnlocked(state) || getRewardChoice(state) !== 'ask') return starts
  // A full tier auto-spends; automatic rewards waiting for a lane or a tick
  // do not ask the player to make a choice. With room, Save always works.
  return starts + getPendingRewards(state).filter(reward => !reward.full).length
}

export const getDailyAttention = (state, nowMs) => getDailyAttentionCount(state, nowMs) > 0 ? 'normal' : false
