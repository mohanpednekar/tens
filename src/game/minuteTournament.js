// A shared, isolated Factory problem. Bump the version when the seeds or the
// tournament's simulated rules change; native board series must change with it.
import {
  buyGlobalTickspeedMultiplier, buyTierQuantity, buyTickspeedMultiplier, createInitialGameState,
  getBarScaleCostBits, getCostScaledBytePowerFraction, getGlobalTickspeedMultiplierCostBits, getPurchaseBlockSize, getTierQuantityCost,
  isGlobalTickspeedMultiplierUnlocked, isTierUnlocked, getTierTickspeedRequirement,
  tickGame,
} from './engine.js'
import { getChallengeTier } from './engine/challenges.js'
import { BITS_PER_BYTE, MONEY_ID, TIER_DEFINITIONS } from './layers.js'

export const MINUTE_TOURNAMENT_VERSION = 5
const MINUTE_SEED_VERSION = 1
export const MINUTE_COUNTDOWN_MS = 10_000
export const MINUTE_LENGTH_MS = 60_000
export const MINUTE_TAPS = 10

// The running round opens with a start buzz, gives a quiet tick each second, then a
// stronger alternating pair in the final ten seconds. Callers gate prep, visibility and
// player settings. The phone (MinuteTournament.jsx) and the Apple Watch app both play it.
export const getMinuteClockPulse = seconds => {
  if (!Number.isInteger(seconds) || seconds < 1 || seconds > 60) return null
  if (seconds === 60) return 'start'
  if (seconds > 10) return 'tap'
  return seconds % 2 === 0 ? 'light' : 'medium'
}

// The buzz when a round ends. A solo round has no opponent, so it ends on the win buzz.
export const getMinuteResultPulse = outcome => outcome === 'loss' || outcome === 'tie' ? outcome : 'win'

export const MINUTE_STEP_MS = 250
const DAY_MS = 86_400_000
const RESET_OFFSET_MS = 7 * 3_600_000
const TIERS = TIER_DEFINITIONS.slice(0, 5)
const accelerate = { id: 'accelerate', label: 'Accelerate', description: 'Make every generator deliver faster.', type: 'clock' }
const palette = problem => {
  const tiers = TIERS.slice(0, problem.profile.units.length)
  const buy = tiers.map(tier => ({ id: tier.id, tier, type: 'block', label: `Buy ${tier.symbol}`, description: 'Buy the rest of this level.' }))
  const speed = tiers.map(tier => ({ id: `speed:${tier.id}`, tier, type: 'speed', label: `${tier.symbol} speed`, description: 'Spend generators to speed up this tier.' }))
  const single = tiers.map(tier => ({ id: `one:${tier.id}`, tier, type: 'single', label: `+1 ${tier.symbol}`, description: 'Buy one generator instead of a full level.' }))
  return [...buy, accelerate, ...speed, ...single].slice(0, MINUTE_TAPS)
}
// Strong production on every seed; balance, cascade head starts, speed and
// prices trade off. The three-tier ladder keeps the peak accurately rankable.
export const MINUTE_PROFILES = [
  { name: 'Chain reaction', production: 48, clockSpeedPower: 1, costMultiplier: 1, startBytes: 2_200_000, units: [28, 14, 1], levels: [2, 1, 0], progress: [4, 2, 1], resets: 2, clock: 2 },
  { name: 'Clock rush', production: 32, clockSpeedPower: 4, costMultiplier: 1, startBytes: 650_000, units: [48, 15, 0], levels: [2, 1, 0], progress: [3, 5, 0], resets: 1, clock: 3, overclock: 5 },
  { name: 'Bulk order', production: 56, clockSpeedPower: 2, costMultiplier: 0.125, startBytes: 120_000_000, units: [40, 16, 6, 0], levels: [3, 1, 0, 0], progress: [4, 5, 6, 0], resets: 3, clock: 3 },
  { name: 'Heavy output', production: 96, clockSpeedPower: 1.5, costMultiplier: 1, startBytes: 3_500_000_000, units: [80, 38, 20, 1, 0], levels: [4, 3, 2, 0, 0], progress: [2, 2, 3, 1, 0], resets: 4, clock: 4, overclock: 5 },
]

const hash = text => {
  let h = 2166136261
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b)
  return (h ^ (h >>> 13)) >>> 0
}

export const getMinutePeriod = wallMs => {
  const startAt = Math.floor((wallMs - RESET_OFFSET_MS) / DAY_MS) * DAY_MS + RESET_OFFSET_MS
  return { day: new Date(startAt).toISOString().slice(0, 10), startAt, endAt: startAt + DAY_MS }
}

const getSeedSetup = seedKey => {
  const seed = hash(`minute-to-win-it:v${MINUTE_SEED_VERSION}:${seedKey}`)
  const profile = MINUTE_PROFILES[seed % MINUTE_PROFILES.length]
  const fundingPercent = 90 + (seed >>> 9) % 21
  // A generator goal can grow between taps only if the seed already has
  // a producer in the next tier. An unlocked but empty tier does not count.
  const producedTiers = TIERS.filter((_, index) => profile.units[index + 1] > 0)
  const target = producedTiers[(seed >>> 3) % producedTiers.length]
  const objectives = [
    { kind: 'balance', label: 'Peak balance', measure: 'bytes' },
    { kind: 'production', label: 'Most Bytes produced', measure: 'bytes' },
  ]
  if (target) objectives.push({ kind: 'tier', label: `Most ${target.symbol} generators`, measure: 'count', tierId: target.id })
  return {
    profile: {
      ...profile,
      startBytes: Math.round(profile.startBytes * fundingPercent / 100),
      // Keep each profile's unlocked frontier while varying the earlier
      // stocks and partial levels independently of the starting balance.
      units: profile.units.map((n, i) => n + (i < profile.units.length - 1 ? (seed >>> (i * 4 + 5)) % Math.max(1, Math.ceil(n / 7)) : 0)),
      progress: profile.progress.map((n, i) => i < profile.progress.length - 1 ? (n + (seed >>> (i * 4 + 2)) % 3) % 8 : n),
    },
    objective: objectives[(seed >>> 16) % objectives.length],
  }
}

export const getMinuteProblem = wallMs => {
  const period = getMinutePeriod(wallMs)
  return { ...period, id: `practice-${period.day}`, ...getSeedSetup(period.day) }
}

export const getMinuteMatchProblem = seed => ({
  id: `match-v${MINUTE_TOURNAMENT_VERSION}-${seed}`, ...getSeedSetup(seed),
})

const getBits = game => game.resources[MONEY_ID]
const buildGame = ({ profile }) => {
  const game = createInitialGameState()
  // No main-save bonuses or automations. Use the same Factory engine/pricing;
  // production is seeded, purchases/Accelerate only occur through playMinute.
  game.runLevers = {
    production: profile.production,
    costMultiplier: profile.costMultiplier,
    clockSpeedPower: profile.clockSpeedPower,
  }
  game.resources[MONEY_ID] = profile.startBytes * BITS_PER_BYTE
  game.globalTickspeedMultiplier = profile.clock
  game.scaleUpCount = profile.resets
  game.scaleUpTargetTierIndex = Math.min(profile.resets, profile.units.length - 1)
  if (profile.overclock) {
    game.overclockCount = 1
    game.overclockLastClaimCompletedLevels = profile.overclock
  }
  for (const [index, tier] of TIERS.slice(0, profile.units.length).entries()) {
    const block = getPurchaseBlockSize(game)
    game.purchased[tier.id] = profile.levels[index] * block + profile.progress[index]
    game.owned[tier.id] = Math.max(profile.units[index], game.purchased[tier.id])
    game.resources[tier.id] = game.owned[tier.id]
    game.purchaseLevels[tier.id] = profile.levels[index] + 1
    game.purchaseLevelProgress[tier.id] = profile.progress[index]
    game.scaleUpTierCounts[tier.id] = Math.max(0, profile.resets - index)
    game.everUnlockedTierIds[tier.id] = true
  }
  // The top recorded tier may be at raw level one without an initial producer.
  // Give the previous tier two completed levels to make that revealed frontier visible.
  if (profile.units.at(-1) === 0 && profile.levels.at(-1) === 0) {
    const prior = TIERS[profile.units.length - 2]
    if (game.purchaseLevels[prior.id] < 3) {
      game.purchaseLevels[prior.id] = 3
      game.purchased[prior.id] = 2 * getPurchaseBlockSize(game) + game.purchaseLevelProgress[prior.id]
      game.owned[prior.id] = Math.max(game.owned[prior.id], game.purchased[prior.id])
      game.resources[prior.id] = game.owned[prior.id]
    }
  }
  return game
}

const metric = (objective, game, production) => {
  switch (objective.kind) {
    case 'tier': return game.owned[objective.tierId] ?? 0
    case 'production': return production
    default: return getBits(game)
  }
}

export const startMinute = (problem, elapsedClockMs) => {
  const game = buildGame(problem)
  return { problem, game, production: 0, score: metric(problem.objective, game, 0),
    startedAt: elapsedClockMs, step: 0, remaining: MINUTE_TAPS, peak: getBits(game), finished: false }
}

export const getMinuteTimeLeft = (run, elapsedClockMs) =>
  Math.max(0, Math.min(MINUTE_LENGTH_MS, MINUTE_LENGTH_MS - (elapsedClockMs - run.startedAt)))

export const advanceMinute = (run, elapsedClockMs) => {
  if (run.finished) return run
  const target = Math.floor((MINUTE_LENGTH_MS - getMinuteTimeLeft(run, elapsedClockMs)) / MINUTE_STEP_MS)
  if (target <= run.step) return run
  let { game, peak, step, score, production } = run
  while (step < target) {
    const before = getBits(game)
    game = tickGame(MINUTE_STEP_MS / 1000)(game)
    production += Math.max(0, getBits(game) - before)
    score = Math.max(score, metric(run.problem.objective, game, production))
    peak = Math.max(peak, getBits(game))
    step++
  }
  return { ...run, game, peak, score, production, step, finished: step === MINUTE_LENGTH_MS / MINUTE_STEP_MS }
}

// Send just the Factory display fields, never the player's save or mutable engine state.
export const getMinuteFactory = run => ({
  accelerateLevel: run.game.globalTickspeedMultiplier,
  balanceProgress: getCostScaledBytePowerFraction(getBits(run.game), getBarScaleCostBits(run.game)),
  tiers: TIERS.slice(0, run.problem.profile.units.length).map(tier => ({
    id: tier.id,
    owned: run.game.owned[tier.id],
    levels: run.game.purchaseLevels[tier.id] - 1,
    progress: run.game.purchaseLevelProgress[tier.id] / getPurchaseBlockSize(run.game) * 100,
  })),
})

const getActionCost = (game, choice) => {
  if (choice.type === 'clock') return getGlobalTickspeedMultiplierCostBits(game)
  const id = choice.tier.id
  if (choice.type === 'speed') return getTierTickspeedRequirement(game, id, (game.tickspeedLevels[id] ?? 1) + 1)
  return getTierQuantityCost(getChallengeTier(game, id), game.purchaseLevels[id], getPurchaseBlockSize(game),
    game.purchaseLevelProgress[id], choice.type === 'single' ? 1 : Number.MAX_SAFE_INTEGER)
}

const canBuy = (game, choice) => {
  const unlocked = choice.type === 'clock' ? isGlobalTickspeedMultiplierUnlocked(game) : isTierUnlocked(game)(choice.tier)
  return unlocked && (choice.type === 'speed' ? game.owned[choice.tier.id] : getBits(game)) >= getActionCost(game, choice)
}
const applyAction = (game, choice) => choice.type === 'clock' ? buyGlobalTickspeedMultiplier(game)
  : choice.type === 'speed' ? buyTickspeedMultiplier(choice.tier.id)(game)
    : buyTierQuantity(choice.tier.id, choice.type === 'single' ? 1 : Number.MAX_SAFE_INTEGER)(game)

export const getMinuteChoices = run => palette(run.problem).map(choice => ({
  id: choice.id, label: choice.label, description: choice.description,
  cost: getActionCost(run.game, choice),
  costUnit: choice.type === 'speed' ? choice.tier.symbol : null,
  affordable: canBuy(run.game, choice),
  enabled: !run.finished && run.remaining > 0,
}))

export const playMinute = (run, id, elapsedClockMs) => {
  const advanced = advanceMinute(run, elapsedClockMs)
  const choice = palette(advanced.problem).find(option => option.id === id)
  if (elapsedClockMs < run.startedAt || advanced.finished || advanced.remaining <= 0 || !choice) return advanced
  const before = advanced.game
  // Only a purchase that the engine actually applies spends a tap.
  if (!canBuy(before, choice)) return advanced
  const game = applyAction(before, choice)
  if (game === before) return advanced
  return { ...advanced, game, remaining: advanced.remaining - 1,
    score: Math.max(advanced.score, metric(advanced.problem.objective, game, advanced.production)),
    peak: Math.max(advanced.peak, getBits(before), getBits(game)) }
}

// Compare the game engine's full numeric score, never rounded display text.
export const getMinuteScore = run =>
  run.finished && Number.isFinite(run.score) && run.score >= 0 ? run.score : null
