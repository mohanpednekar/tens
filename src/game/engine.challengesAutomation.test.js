import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createInitialGameState, enterChallenge, tickGame } from './engine'
import { LIVE_CHALLENGE_IDS, MONEY_ID, PREMIUM_TIER_COST_MULTIPLIER, TIER_DEFINITIONS } from './layers'

// #1044: the targeted automation keeps running inside its challenge and obeys the active rule.
const T = index => TIER_DEFINITIONS[index].id

let shippedLive
beforeEach(() => { shippedLive = [...LIVE_CHALLENGE_IDS] })
afterEach(() => { LIVE_CHALLENGE_IDS.clear(); shippedLive.forEach(id => LIVE_CHALLENGE_IDS.add(id)) })

// Past Purge 1000 with all tier autobuyers + tier tickspeed autobuyers unlocked, entered into `id`.
// Autobuyers start off; `patch` switches on just the one under test.
const runOf = (id, patch = () => ({})) => {
  const base = createInitialGameState()
  const unlocked = {
    ...base,
    purge: { ...base.purge, count: 1000 },
    autobuyers: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 1])),
    tierTickspeedAutobuyer: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, true])),
  }
  const entered = enterChallenge(id)(unlocked)
  const quiet = { ...entered, autobuyers: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, null])) }
  return { ...quiet, ...patch(quiet) }
}

const tickspeedAutobuyerLevels = (id, tierIndex, startLevel = 1) => {
  const tier = T(tierIndex)
  const start = runOf(id, state => ({
    owned: { ...state.owned, [tier]: 1e40 },
    resources: { ...state.resources, [MONEY_ID]: 1e60, [tier]: 1e40 },
    tickspeedLevels: { ...state.tickspeedLevels, [tier]: startLevel },
    tierTickspeedAutobuyerEnabled: { ...state.tierTickspeedAutobuyerEnabled, [tier]: true },
    tierTickspeedAttemptBudgets: { ...state.tierTickspeedAttemptBudgets, [tier]: 1 },
  }))
  let s = start
  for (let i = 0; i < 40; i++) s = tickGame(1)(s)
  return s.tickspeedLevels[tier] - startLevel
}

describe('tier tickspeed autobuyers inside their challenge', () => {
  it('F2 control: the autobuyer raises tickspeed levels when no rule blocks it', () => {
    expect(tickspeedAutobuyerLevels('F2', 1)).toBeGreaterThan(0)
  })

  it('F11 Clock Gated: the Kilobytes tickspeed autobuyer never gains a level', () => {
    expect(tickspeedAutobuyerLevels('F11', 0)).toBe(0)
  })

  it('F14 Rate Limit: the Terabytes tickspeed autobuyer stops at the capped level', () => {
    const gained = tickspeedAutobuyerLevels('F14', 3)
    expect(gained).toBeGreaterThan(0)
    expect(gained).toBeLessThanOrEqual(3)
    expect(tickspeedAutobuyerLevels('F14', 3, gained + 1)).toBe(0)
  })
})

describe('tier autobuyers inside their challenge', () => {
  const bought = (id, tierIndex, money) => {
    const tier = T(tierIndex)
    const start = runOf(id, state => ({
      resources: { ...state.resources, [MONEY_ID]: money },
      purchaseLevels: { ...state.purchaseLevels, [tier]: 2 },
      autobuyers: { ...state.autobuyers, [tier]: 1 },
      autobuyerAttemptBudgets: { ...state.autobuyerAttemptBudgets, [tier]: 1 },
    }))
    let s = start
    for (let i = 0; i < 5; i++) s = tickGame(1)(s)
    return s.owned[tier] ?? 0
  }

  it('F4 Premium Tier: the Terabytes autobuyer pays the ×1000 price', () => {
    expect(PREMIUM_TIER_COST_MULTIPLIER).toBe(1000)
    // The smallest power-of-ten balance at which the ordinary price is paid.
    const affordable = Array.from({ length: 120 }, (_, i) => 10 ** i).find(money => bought('F2', 3, money) > 0)
    expect(affordable).toBeDefined()
    expect(bought('F4', 3, affordable)).toBe(0)
    expect(bought('F4', 3, affordable * PREMIUM_TIER_COST_MULTIPLIER * 10)).toBeGreaterThan(0)
  })
})
