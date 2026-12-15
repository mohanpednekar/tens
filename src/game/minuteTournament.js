// A shared, isolated Factory problem. Bump the version when the seeds or the
// tournament's simulated rules change; native board series must change with it.
import {
  buyGlobalTickspeedMultiplier, buyTierQuantity, createInitialGameState,
  getGlobalTickspeedMultiplierCostBits, getPurchaseBlockSize, getTierQuantityCost,
  isGlobalTickspeedMultiplierUnlocked, isTierUnlocked,
  tickGame,
} from './engine.js'
import { getChallengeTier } from './engine/challenges.js'
import { BITS_PER_BYTE, MONEY_ID, TIER_DEFINITIONS } from './layers.js'

export const MINUTE_TOURNAMENT_VERSION = 1
export const MINUTE_LENGTH_MS = 60_000
export const MINUTE_TAPS = 10
export const MINUTE_STEP_MS = 250
const DAY_MS = 86_400_000
const RESET_OFFSET_MS = 7 * 3_600_000
const TIERS = TIER_DEFINITIONS.slice(0, 3)
const CHOICES = [
  ...TIERS.map(tier => ({ id: tier.id, label: `Buy ${tier.symbol}`, description: `Add generators that produce ${tier.id === 'tier01' ? 'Bytes' : tier.id === 'tier02' ? 'KB' : 'MB'}.` })),
  { id: 'accelerate', label: 'Accelerate', description: 'Make every generator deliver faster.' },
]
// Strong production on every seed; balance, cascade head starts, speed and
// prices trade off. The three-tier ladder keeps the peak accurately rankable.
export const MINUTE_PROFILES = [
  { name: 'Chain reaction', production: 48, clockSpeedPower: 1, costMultiplier: 1, startBytes: 2_200_000, units: [24, 8, 1] },
  { name: 'Clock rush', production: 32, clockSpeedPower: 4, costMultiplier: 1, startBytes: 650_000, units: [48, 12, 0] },
  { name: 'Bulk order', production: 56, clockSpeedPower: 2, costMultiplier: 0.125, startBytes: 15_000_000, units: [12, 2, 0] },
  { name: 'Heavy output', production: 96, clockSpeedPower: 1.5, costMultiplier: 1, startBytes: 1_500_000, units: [32, 16, 0] },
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

const getSeedProfile = seedKey => {
  const seed = hash(`minute-to-win-it:v${MINUTE_TOURNAMENT_VERSION}:${seedKey}`)
  const profile = MINUTE_PROFILES[seed % MINUTE_PROFILES.length]
  const fundingPercent = 90 + (seed >>> 9) % 21
  return { ...profile, startBytes: Math.round(profile.startBytes * fundingPercent / 100) }
}

export const getMinuteProblem = wallMs => {
  const period = getMinutePeriod(wallMs)
  return { ...period, id: `practice-${period.day}`, profile: getSeedProfile(period.day) }
}

export const getMinuteMatchProblem = seed => ({
  id: `match-v${MINUTE_TOURNAMENT_VERSION}-${seed}`, profile: getSeedProfile(seed),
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
  game.globalTickspeedMultiplier = 0
  for (const [index, tier] of TIERS.entries()) {
    game.owned[tier.id] = profile.units[index]
    game.resources[tier.id] = profile.units[index]
    // Set only the ladder visibility, not purchased units or auto-buyers.
    if (index < TIERS.length - 1) game.purchaseLevels[tier.id] = 3
    game.everUnlockedTierIds[tier.id] = true
  }
  return game
}

export const startMinute = (problem, elapsedClockMs) => {
  const game = buildGame(problem)
  return { problem, game, startedAt: elapsedClockMs, step: 0, remaining: MINUTE_TAPS, peak: getBits(game), finished: false }
}

export const getMinuteTimeLeft = (run, elapsedClockMs) =>
  Math.max(0, Math.min(MINUTE_LENGTH_MS, MINUTE_LENGTH_MS - (elapsedClockMs - run.startedAt)))

export const advanceMinute = (run, elapsedClockMs) => {
  if (run.finished) return run
  const target = Math.floor((MINUTE_LENGTH_MS - getMinuteTimeLeft(run, elapsedClockMs)) / MINUTE_STEP_MS)
  if (target <= run.step) return run
  let { game, peak, step } = run
  while (step < target) {
    game = tickGame(MINUTE_STEP_MS / 1000)(game)
    peak = Math.max(peak, getBits(game))
    step++
  }
  return { ...run, game, peak, step, finished: step === MINUTE_LENGTH_MS / MINUTE_STEP_MS }
}

const getActionCost = (game, id) => id === 'accelerate'
  ? getGlobalTickspeedMultiplierCostBits(game)
  : getTierQuantityCost(getChallengeTier(game, id), game.purchaseLevels[id], getPurchaseBlockSize(game), game.purchaseLevelProgress[id], Number.MAX_SAFE_INTEGER)

const applyAction = (game, id) => id === 'accelerate' ? buyGlobalTickspeedMultiplier(game) : buyTierQuantity(id, Number.MAX_SAFE_INTEGER)(game)
const isUnlocked = (game, id) => id === 'accelerate'
  ? isGlobalTickspeedMultiplierUnlocked(game)
  : isTierUnlocked(game)(TIERS.find(tier => tier.id === id))
const canBuy = (game, id) => isUnlocked(game, id) && getBits(game) >= getActionCost(game, id)

export const getMinuteChoices = run => CHOICES.map(choice => ({
  ...choice,
  cost: getActionCost(run.game, choice.id),
  enabled: !run.finished && run.remaining > 0 && canBuy(run.game, choice.id),
}))

export const playMinute = (run, id, elapsedClockMs) => {
  const advanced = advanceMinute(run, elapsedClockMs)
  if (elapsedClockMs < run.startedAt || advanced.finished || advanced.remaining <= 0 || !CHOICES.some(choice => choice.id === id)) return advanced
  const before = advanced.game
  if (!canBuy(before, id)) return advanced
  const game = applyAction(before, id)
  if (game === before) return advanced
  return { ...advanced, game, remaining: advanced.remaining - 1, peak: Math.max(advanced.peak, getBits(before), getBits(game)) }
}

// The referee compares the exact integer Bits, never the rounded display Bytes.
// Fail closed if a later ruleset permits values beyond the exact integer range.
export const getMinuteScoreBits = run =>
  run.finished && Number.isSafeInteger(run.peak) && run.peak > 0 ? run.peak : null
