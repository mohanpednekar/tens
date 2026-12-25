import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  buyTickspeedMultiplier, buyTierQuantity, getChallengeClockSpeedMultiplier, getChallengeClockSpeedStep, getChallengeProductionMultiplier, getScaleUpStepMultiplier, overclockGame, getChallengeTier, isTierTickspeedBlockedByChallenge, createInitialGameState, enterChallenge, getBitRotCorruption, getEffectiveTierCount,
  getEffectiveTierTickSpeedSeconds, getTickspeedMultiplierCost, getTickspeedMultiplierSpend, getTierCost, getTierTickspeedRequirement, getTierTickspeedSpend, getTierScaleUpMultiplier,
  applyOfflineProgress, detectAchievements, isTierUnlocked, scaleUpGame, tickDiskLevelOneCachePull, tickDiskPull, tickGame,
} from './engine'
import { ADDRESS_SPACE_TIER_COUNT, HALF_DUPLEX_PRODUCTION_MULTIPLIER, BIT_ROT_DISK_RELIEF, BIT_ROT_GRACE_SECONDS, DISK_LADDER_BASE_SIZE_BITS, CHALLENGE_DEFINITIONS, LIVE_CHALLENGE_IDS, MONEY_ID, TIER_DEFINITIONS, PREMIUM_TIER_COST_MULTIPLIER, WRITE_LOCK_HALT_SECONDS } from './layers'

const T = index => TIER_DEFINITIONS[index].id

// A state past Purge 20 with every tier autobuyer and tier tickspeed autobuyer unlocked, but not running any
// (autobuyers off so each test isolates its rule), entered into challenge `id`.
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
const withChallenge = (state, patch) => ({ ...state, challenges: { ...state.challenges, ...patch } })
const withRun = (state, patch) => withChallenge(state, { run: { ...state.challenges.run, ...patch } })
const setMap = (state, field, tierId, value) => ({ ...state, [field]: { ...state[field], [tierId]: value } })

let shippedLive
beforeEach(() => { shippedLive = [...LIVE_CHALLENGE_IDS] })
afterEach(() => { LIVE_CHALLENGE_IDS.clear(); shippedLive.forEach(id => LIVE_CHALLENGE_IDS.add(id)) })

describe('F1–F20 are enterable once their automation is unlocked', () => {
  it.each(CHALLENGE_DEFINITIONS.filter(def => Number(def.id.slice(1)) <= 20).map(def => [def.id, def]))('%s', (id, def) => {
    const run = runOf(id)
    expect(run.challenges.active).toBe(id)
    expect(def.automation.key).toMatch(/^tier/)
    const locked = createInitialGameState()
    expect(enterChallenge(id)(locked)).toBe(locked)
  })
})

describe('tier autobuyer challenges', () => {
  it('F1 Half Duplex halves Kilobytes production, and is inert under another challenge', () => {
    const seed = state => ({ owned: { ...state.owned, [T(0)]: 1000 } })
    const gain = id => {
      const start = runOf(id, seed)
      return tickGame(1)(start).resources[MONEY_ID] - start.resources[MONEY_ID]
    }
    expect(gain('F2')).toBeGreaterThan(0)
    expect(gain('F1') / gain('F2')).toBeCloseTo(0.5, 1)
  })

  it('F2 Write Lock: a Megabytes purchase halts production (restarting, not stacking) and the halt counts down', () => {
    const start = runOf('F2', state => ({ resources: { ...state.resources, [MONEY_ID]: 1e12 }, owned: { ...state.owned, [T(0)]: 1000, [T(1)]: 1 } }))
    const bought = buyTierQuantity(T(1), 1)(start)
    expect(bought.challenges.run.haltSeconds).toBe(WRITE_LOCK_HALT_SECONDS)
    const halted = tickGame(1)(withRun(bought, { haltSeconds: 5 }))
    expect(halted.challenges.run.haltSeconds).toBe(4)
    expect(halted.resources[MONEY_ID]).toBe(bought.resources[MONEY_ID])
    const resumed = tickGame(1)(withRun(bought, { haltSeconds: 0 }))
    expect(resumed.resources[MONEY_ID]).toBeGreaterThan(bought.resources[MONEY_ID])
    const other = runOf('F1', state => ({ resources: { ...state.resources, [MONEY_ID]: 1e12 }, owned: { ...state.owned, [T(1)]: 1 } }))
    expect(buyTierQuantity(T(1), 1)(other).challenges.run.haltSeconds).toBe(0)
  })

  it('F3 Cascade Delete wipes lower tiers on a Gigabytes purchase but keeps levels', () => {
    const start = runOf('F3', state => ({
      resources: { ...state.resources, [MONEY_ID]: 1e15, [T(0)]: 50, [T(1)]: 50 },
      owned: { ...state.owned, [T(0)]: 50, [T(1)]: 50, [T(2)]: 1 },
      purchaseLevels: { ...state.purchaseLevels, [T(0)]: 4 },
    }))
    const bought = buyTierQuantity(T(2), 1)(start)
    expect(bought.owned[T(2)]).toBeGreaterThan(1)
    expect(bought.owned[T(0)]).toBe(0)
    expect(bought.owned[T(1)]).toBe(0)
    expect(bought.purchaseLevels[T(0)]).toBe(4)
    expect(buyTierQuantity(T(1), 1)(start).owned[T(0)]).toBe(50) // buying a different tier is fine
  })

  it('F4 Premium Tier makes Terabytes cost ×1000', () => {
    const unit = getTierCost(TIER_DEFINITIONS[3], 1)
    const seed = money => state => ({ resources: { ...state.resources, [MONEY_ID]: money }, owned: { ...state.owned, [T(3)]: 1 } })
    expect(buyTierQuantity(T(3), 1)(runOf('F4', seed(unit * 2))).owned[T(3)]).toBe(1)
    expect(buyTierQuantity(T(3), 1)(runOf('F4', seed(unit * 2000))).owned[T(3)]).toBeGreaterThan(1)
    expect(buyTierQuantity(T(3), 1)(runOf('F1', seed(unit * 2))).owned[T(3)]).toBeGreaterThan(1)
  })

  it('F5 Hard Refresh resets Petabytes every 10 seconds, one long tick equal to many', () => {
    const seed = state => ({ owned: { ...state.owned, [T(4)]: 50 }, resources: { ...state.resources, [T(4)]: 50 } })
    const near = withChallenge(runOf('F5', seed), { activeSeconds: 9.5 })
    const before = tickGame(0.25)(near)
    expect(before.owned[T(4)]).toBe(50)
    expect(before.challenges.run.refreshes).toBe(0)
    const after = tickGame(0.25)(before)
    expect(after.owned[T(4)]).toBe(0)
    expect(after.challenges.run.refreshes).toBe(1)
    const long = tickGame(23)(withChallenge(runOf('F5', seed), { activeSeconds: 0 }))
    expect(long.challenges.run.refreshes).toBe(2)
    let stepped = withChallenge(runOf('F5', seed), { activeSeconds: 0 })
    for (let i = 0; i < 230; i++) stepped = tickGame(0.1)(stepped)
    expect(stepped.challenges.run.refreshes).toBe(2)
    expect(tickGame(1)(withChallenge(runOf('F1', seed), { activeSeconds: 9.5 })).owned[T(4)]).toBe(50)
  })

  it('F6 Address Space leaves six tiers, with Exabytes as the final tier for Scale Up', () => {
    const run = runOf('F6', state => ({ everUnlockedTierIds: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, true])), owned: { ...state.owned, [T(4)]: 1, [T(5)]: 1, [T(6)]: 5 } }))
    expect(getEffectiveTierCount(run)).toBe(ADDRESS_SPACE_TIER_COUNT)
    expect(isTierUnlocked(run)(TIER_DEFINITIONS[5])).toBe(true)
    expect(isTierUnlocked(run)(TIER_DEFINITIONS[6])).toBe(false)
    expect(TIER_DEFINITIONS).toHaveLength(10)
    expect(getEffectiveTierCount(runOf('F1'))).toBe(10)
  })

  it('F7 Single Instance: Zettabytes never double, other tiers do', () => {
    const counts = Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 2]))
    const run = runOf('F7', () => ({ scaleUpTierCounts: counts }))
    expect(getTierScaleUpMultiplier(run, T(6))).toBe(1)
    expect(getTierScaleUpMultiplier(run, T(5))).toBe(4)
    expect(getTierScaleUpMultiplier(runOf('F1', () => ({ scaleUpTierCounts: counts })), T(6))).toBe(4)
  })

  it('F8 Memory Leak decays Yottabytes 1% per second, a long tick matching many short ones', () => {
    const seed = state => ({ owned: { ...state.owned, [T(7)]: 100000 }, resources: { ...state.resources, [T(7)]: 100000 } })
    const long = tickGame(10)(runOf('F8', seed))
    let stepped = runOf('F8', seed)
    for (let i = 0; i < 100; i++) stepped = tickGame(0.1)(stepped)
    expect(long.owned[T(7)]).toBeGreaterThan(89000)
    expect(long.owned[T(7)]).toBeLessThan(91000)
    expect(Math.abs(long.owned[T(7)] - stepped.owned[T(7)])).toBeLessThan(5)
    expect(tickGame(10)(runOf('F1', seed)).owned[T(7)]).toBe(100000)
  })

  it('F9 Bit Rot restarts the cycle when corruption overtakes Bits, keeps the challenge active, and counts the loss', () => {
    const run = runOf('F9')
    expect(getBitRotCorruption(run)).toBe(0)
    const rotting = withRun(withChallenge(run, { activeSeconds: 1000 }), { cycleSeconds: BIT_ROT_GRACE_SECONDS + 200 })
    expect(getBitRotCorruption(rotting)).toBeGreaterThan(rotting.resources[MONEY_ID])
    const after = tickGame(1)({ ...rotting, resources: { ...rotting.resources, [MONEY_ID]: 5 } })
    expect(after.challenges.active).toBe('F9')
    expect(after.challenges.bitRotLosses).toBe(1)
    expect(after.challenges.run.cycleSeconds).toBe(0)
    expect(after.challenges.activeSeconds).toBeGreaterThan(1000)
    expect(getBitRotCorruption(after)).toBe(0)
    const safe = tickGame(1)({ ...rotting, resources: { ...rotting.resources, [MONEY_ID]: 1e12 } })
    expect(safe.challenges.bitRotLosses).toBe(0)
    expect(after.achievements.earned.blueScreen).toBeTruthy()
    expect(safe.achievements.earned.blueScreen).toBeFalsy()
    expect(getBitRotCorruption(withRun(runOf('F1'), { cycleSeconds: 1e6 }))).toBe(0)
  })

  it('F9 Bit Rot: a Scale Up restarts the grace period (Bits fall back to the start amount)', () => {
    const rotting = withRun(runOf('F9', state => ({ purchaseLevels: { ...state.purchaseLevels, [T(0)]: 4 }, scaleUpTargetTierIndex: 0 })), { cycleSeconds: BIT_ROT_GRACE_SECONDS + 200 })
    const after = scaleUpGame(rotting)
    expect(after).not.toBe(rotting)
    expect(after.challenges.run.cycleSeconds).toBe(0)
    expect(after.challenges.active).toBe('F9')
    expect(scaleUpGame(withRun(runOf('F1', state => ({ purchaseLevels: { ...state.purchaseLevels, [T(0)]: 4 }, scaleUpTargetTierIndex: 0 })), { cycleSeconds: 999 })).challenges.run.cycleSeconds).toBe(999)
  })

  it('F9 Bit Rot: corruption falls by BIT_ROT_DISK_RELIEF per Foundry Disk ladder size beyond the first', () => {
    const rotting = withRun(runOf('F9'), { cycleSeconds: BIT_ROT_GRACE_SECONDS + 200 })
    const grown = {
      ...rotting,
      intro: { ...rotting.intro, capacity: 1e15, unlockedDiskSteps: 2, disksBuiltTotal: { [DISK_LADDER_BASE_SIZE_BITS]: 9 } },
    }
    expect(getBitRotCorruption(grown)).toBeCloseTo(getBitRotCorruption(rotting) / BIT_ROT_DISK_RELIEF)
  })

  it('F9 over one long gap equals the same gap in ticks', () => {
    const start = withRun(runOf('F9'), { cycleSeconds: BIT_ROT_GRACE_SECONDS - 1 })
    let stepped = start
    for (let i = 0; i < 600; i++) stepped = tickGame(1)(stepped)
    const long = tickGame(600)(start)
    expect(long.challenges.bitRotLosses).toBe(stepped.challenges.bitRotLosses)
    expect(long.challenges.activeSeconds).toBeCloseTo(stepped.challenges.activeSeconds)
  })

  it('F10 Flat Rate removes the per-level multiplier on Quettabytes only', () => {
    const production = (id, level) => {
      const start = runOf(id, state => ({
        owned: { ...state.owned, [T(9)]: 10 },
        purchaseLevels: { ...state.purchaseLevels, [T(9)]: level },
      }))
      return tickGame(10)(start).owned[T(8)]
    }
    expect(production('F10', 12)).toBe(production('F10', 1))
    expect(production('F1', 12)).toBeGreaterThan(production('F1', 1))
  })
})

describe('review regressions', () => {
  it('F19: a segment is produced at its starting phase, so tick size does not change the result', () => {
    const seed = state => ({ owned: { ...state.owned, [T(8)]: 100 }, tickspeedLevels: { ...state.tickspeedLevels, [T(8)]: 20 } })
    // Achievements earned up front: a 0.1 s stepper would otherwise get their stars from its first tick.
    const start = detectAchievements(runOf('F19', seed))
    const one = tickGame(30)(start)
    let stepped = start
    for (let i = 0; i < 300; i++) stepped = tickGame(0.1)(stepped)
    expect(Math.abs(one.owned[T(7)] - stepped.owned[T(7)]) / stepped.owned[T(7)]).toBeLessThan(0.1)
  })

  it('F2: a purchase by the autobuyer during a tick halts that tick\'s production', () => {
    const start = runOf('F2', state => ({
      resources: { ...state.resources, [MONEY_ID]: 1e12 },
      owned: { ...state.owned, [T(0)]: 1000, [T(1)]: 1 },
      autobuyers: { ...state.autobuyers, [T(1)]: 1 },
      autobuyerAttemptBudgets: { ...state.autobuyerAttemptBudgets, [T(1)]: 1 },
    }))
    const after = tickGame(2)(start)
    expect(after.challenges.run.haltSeconds).toBeGreaterThan(0)
    expect(after.owned[T(0)]).toBe(1000)
  })

  it('F2: a tickspeed upgrade during a halt cannot release banked production', () => {
    const start = runOf('F2', state => ({
      owned: { ...state.owned, [T(0)]: 1000 },
      tierProductionAccumulators: { ...state.tierProductionAccumulators, [T(0)]: 0.95 },
    }))
    const halted = withRun(setMap(start, 'tickspeedLevels', T(0), 2), { haltSeconds: 10 })
    expect(tickGame(0.1)(halted).resources[MONEY_ID]).toBe(halted.resources[MONEY_ID])
  })

  it('F4: the priced tier used for the purchase preview carries the ×1000 cost', () => {
    const run = runOf('F4')
    expect(getChallengeTier(run, T(3)).baseCost).toBe(TIER_DEFINITIONS[3].baseCost * 1000)
    expect(getChallengeTier(runOf('F2'), T(3)).baseCost).toBe(TIER_DEFINITIONS[3].baseCost)
  })

  it('prohibited tickspeed upgrades are reported as blocked for the UI (F11, F14 cap, F18 catch-up)', () => {
    expect(isTierTickspeedBlockedByChallenge(runOf('F11'), T(0))).toBe(true)
    expect(isTierTickspeedBlockedByChallenge(runOf('F14', state => ({ tickspeedLevels: { ...state.tickspeedLevels, [T(3)]: 4 } })), T(3))).toBe(true)
    expect(isTierTickspeedBlockedByChallenge(runOf('F14'), T(3))).toBe(false)
    expect(isTierTickspeedBlockedByChallenge(runOf('F18', state => ({ tickspeedLevels: { ...state.tickspeedLevels, [T(6)]: 2, [T(7)]: 2 } })), T(7))).toBe(true)
    expect(isTierTickspeedBlockedByChallenge(runOf('F2'), T(0))).toBe(false)
  })

  it('F20: the displayed spend/requirement selectors match what the purchase charges', () => {
    const start = runOf('F20', state => ({ resources: { ...state.resources, [T(9)]: 50 }, owned: { ...state.owned, [T(9)]: 50 } }))
    const spend = getTierTickspeedSpend(start, T(9), 2)
    expect(spend).toBe(getTickspeedMultiplierCost(T(9), 2))
    expect(getTierTickspeedRequirement(start, T(9), 2)).toBe(spend) // last tier may spend to 0
    expect(getTierTickspeedSpend(runOf('F2'), T(9), 2)).toBe(spend)
  })

  it('an Auto Purge completion records the whole segment in the best time', () => {
    const base = runOf('F2')
    const goal = { ...base, resources: { ...base.resources, [MONEY_ID]: 1e300 }, autoPurge: 1, autoPurgeAttemptBudget: 5, purge: { ...base.purge, unboundedUnlocked: true } }
    const done = tickGame(0.1)(goal)
    expect(done.challenges.active).toBeNull()
    expect(done.challenges.bestSeconds.F2).toBeCloseTo(0.1)
  })

  it('F6: Storage never funds tiers that do not exist', () => {
    const run = runOf('F6')
    expect(tickDiskPull(run)).toBe(run)
    expect(tickDiskLevelOneCachePull(run)).toBe(run)
  })
})

describe('tier tickspeed challenges', () => {
  const secondsAt = (id, tierIndex, level, patch = () => ({})) =>
    getEffectiveTierTickSpeedSeconds(runOf(id, state => {
      const patched = patch(state)
      return { ...patched, tickspeedLevels: { ...state.tickspeedLevels, ...patched.tickspeedLevels, [T(tierIndex)]: level } }
    }), T(tierIndex))

  it('F11 Clock Gated: Kilobytes tickspeed cannot be bought and does not act', () => {
    const rich = state => ({ resources: { ...state.resources, [T(0)]: 1e30 }, owned: { ...state.owned, [T(0)]: 1e30 } })
    const run = runOf('F11', rich)
    expect(buyTickspeedMultiplier(T(0))(run)).toBe(run)
    expect(secondsAt('F11', 0, 6)).toBe(secondsAt('F11', 0, 1))
    const other = runOf('F2', rich)
    expect(buyTickspeedMultiplier(T(0))(other)).not.toBe(other)
  })

  it('F12 Half Step: each Megabytes level gives 5%', () => {
    expect(secondsAt('F12', 1, 3)).toBeCloseTo(secondsAt('F12', 1, 1) / 1.05 ** 2)
    expect(secondsAt('F2', 1, 3)).toBeCloseTo(secondsAt('F2', 1, 1) / 1.1 ** 2)
  })

  it('F13 Clock Skew doubles Gigabytes\' base period', () => {
    expect(secondsAt('F13', 2, 1)).toBeCloseTo(2 * secondsAt('F2', 2, 1))
    expect(secondsAt('F13', 3, 1)).toBeCloseTo(secondsAt('F2', 3, 1))
  })

  it('F14 Rate Limit: Terabytes tickspeed stops three levels above baseline', () => {
    const rich = level => state => ({ resources: { ...state.resources, [T(3)]: 1e300 }, owned: { ...state.owned, [T(3)]: 1e300 }, tickspeedLevels: { ...state.tickspeedLevels, [T(3)]: level } })
    expect(buyTickspeedMultiplier(T(3))(runOf('F14', rich(3))).tickspeedLevels[T(3)]).toBe(4)
    const capped = runOf('F14', rich(4))
    expect(buyTickspeedMultiplier(T(3))(capped)).toBe(capped)
    expect(buyTickspeedMultiplier(T(3))(runOf('F2', rich(4))).tickspeedLevels[T(3)]).toBe(5)
  })

  it('F15 Clock Drift loses a Petabytes level at each 10-minute mark, never below baseline', () => {
    const seed = level => state => ({ tickspeedLevels: { ...state.tickspeedLevels, [T(4)]: level } })
    expect(tickGame(1)(withChallenge(runOf('F15', seed(5)), { activeSeconds: 599.5 })).tickspeedLevels[T(4)]).toBe(4)
    expect(tickGame(1300)(runOf('F15', seed(5))).tickspeedLevels[T(4)]).toBe(3)
    expect(tickGame(3000)(runOf('F15', seed(2))).tickspeedLevels[T(4)]).toBe(1)
    expect(tickGame(1)(withChallenge(runOf('F1', seed(5)), { activeSeconds: 599.5 })).tickspeedLevels[T(4)]).toBe(5)
  })

  it('F16 Egress Fees: level L costs what level L+1 normally costs', () => {
    const normal = getTickspeedMultiplierSpend(T(5), 2)
    const seed = amount => state => ({ resources: { ...state.resources, [T(5)]: amount }, owned: { ...state.owned, [T(5)]: amount } })
    const poor = runOf('F16', seed(normal * 2))
    expect(buyTickspeedMultiplier(T(5))(poor)).toBe(poor)
    expect(buyTickspeedMultiplier(T(5))(runOf('F16', seed(getTickspeedMultiplierCost(T(5), 3) * 2))).tickspeedLevels[T(5)]).toBe(2)
    expect(buyTickspeedMultiplier(T(5))(runOf('F2', seed(normal * 2))).tickspeedLevels[T(5)]).toBe(2)
  })

  it('F17 Noisy Neighbour lengthens other tiers\' periods per Zettabytes level, not Zettabytes\' own', () => {
    const base = secondsAt('F2', 0, 1, state => ({ tickspeedLevels: { ...state.tickspeedLevels, [T(6)]: 3 } }))
    expect(secondsAt('F17', 0, 1, state => ({ tickspeedLevels: { ...state.tickspeedLevels, [T(6)]: 3 } }))).toBeCloseTo(base * 1.02 ** 2)
    expect(secondsAt('F17', 6, 3)).toBeCloseTo(secondsAt('F2', 6, 3))
  })

  it('F18 Daisy Chain: Yottabytes tickspeed cannot exceed Zettabytes\'', () => {
    const rich = zLevel => state => ({
      resources: { ...state.resources, [T(7)]: 1e300 }, owned: { ...state.owned, [T(7)]: 1e300 },
      tickspeedLevels: { ...state.tickspeedLevels, [T(6)]: zLevel, [T(7)]: zLevel },
    })
    const capped = runOf('F18', rich(2))
    expect(buyTickspeedMultiplier(T(7))(capped)).toBe(capped)
    expect(buyTickspeedMultiplier(T(7))(runOf('F2', rich(2))).tickspeedLevels[T(7)]).toBe(3)
    const dropped = runOf('F18', state => ({ tickspeedLevels: { ...state.tickspeedLevels, [T(6)]: 1, [T(7)]: 4 } }))
    expect(getEffectiveTierTickSpeedSeconds(dropped, T(7))).toBeCloseTo(secondsAt('F2', 7, 1))
  })

  it('F19 Duty Cycle: the Ronnabytes bonus applies only in the on-window', () => {
    const at = seconds => getEffectiveTierTickSpeedSeconds(withChallenge(runOf('F19', state => ({ tickspeedLevels: { ...state.tickspeedLevels, [T(8)]: 5 } })), { activeSeconds: seconds }), T(8))
    expect(at(15)).toBeCloseTo(secondsAt('F2', 8, 5))
    expect(at(45)).toBeCloseTo(secondsAt('F2', 8, 1))
    expect(at(75)).toBeCloseTo(at(15))
  })

  it('F20 Burn Rate: a Quettabytes tickspeed level spends its full requirement', () => {
    const cost = getTickspeedMultiplierCost(T(9), 2)
    const seed = state => ({ resources: { ...state.resources, [T(9)]: cost + 5 }, owned: { ...state.owned, [T(9)]: cost + 5 } })
    expect(buyTickspeedMultiplier(T(9))(runOf('F20', seed)).owned[T(9)]).toBe(5)
    expect(buyTickspeedMultiplier(T(9))(runOf('F2', seed)).owned[T(9)]).toBe(5) // full spend is now the baseline
  })
})

describe('run-wide challenge levers', () => {
  it('apply only while their challenge is active, and show in the rule text', () => {
    const lever = CHALLENGE_DEFINITIONS.find(def => def.id === 'F16')
    expect(lever.levers.costMultiplier).toBeGreaterThan(1)
    expect(lever.rule).toContain(`×${lever.levers.costMultiplier}`)
    const inside = runOf('F16')
    expect(getChallengeTier(inside, T(0)).baseCost).toBe(TIER_DEFINITIONS[0].baseCost * lever.levers.costMultiplier)
    expect(getChallengeTier(runOf('F12'), T(0)).baseCost).toBe(TIER_DEFINITIONS[0].baseCost)
    expect(getChallengeTier(createInitialGameState(), T(0))).toBe(TIER_DEFINITIONS[0])
  })

  it('getChallengeProductionMultiplier combines Half Duplex and the production lever, and is 1 outside challenges', () => {
    expect(getChallengeProductionMultiplier(runOf('F20'), T(0))).toBe(CHALLENGE_DEFINITIONS.find(def => def.id === 'F20').levers.production)
    expect(getChallengeProductionMultiplier(runOf('F17'), T(3))).toBe(0.5)
    expect(getChallengeProductionMultiplier(runOf('F1'), T(0))).toBe(HALF_DUPLEX_PRODUCTION_MULTIPLIER)
    expect(getChallengeProductionMultiplier(runOf('F1'), T(1))).toBe(1)
    expect(getChallengeProductionMultiplier(createInitialGameState(), T(0))).toBe(1)
  })

  it('Scale Up power weakens the Scale Up multiplier (F12: 2^(n·power))', () => {
    const counts = Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 4]))
    const power = CHALLENGE_DEFINITIONS.find(def => def.id === 'F12').levers.scaleUpPower
    expect(getTierScaleUpMultiplier(runOf('F12', () => ({ scaleUpTierCounts: counts })), T(0))).toBeCloseTo(2 ** (4 * power))
    expect(getTierScaleUpMultiplier(runOf('F1', () => ({ scaleUpTierCounts: counts })), T(0))).toBe(16)
  })
})

describe('lever behaviour through the engine', () => {
  const seed = state => ({
    owned: { ...state.owned, [T(0)]: 100 },
    resources: { ...state.resources, [T(0)]: 100, [MONEY_ID]: 0 },
    tierProductionAccumulators: {},
  })

  it('clockSpeedPower raises the Accelerate multiplier to that power in tier periods', () => {
    const power = CHALLENGE_DEFINITIONS.find(def => def.id === 'F11').levers.clockSpeedPower
    const level = (state, patch) => ({ ...state, globalTickspeedMultiplier: 50, ...patch })
    const plain = getEffectiveTierTickSpeedSeconds(runOf('F2', level), T(0))
    const weakened = getEffectiveTierTickSpeedSeconds(runOf('F11', level), T(0))
    expect(getChallengeClockSpeedMultiplier(runOf('F11', level))).toBeCloseTo(getChallengeClockSpeedMultiplier(runOf('F2', level)) ** power)
    expect(weakened).toBeGreaterThan(plain)
  })

  it('getChallengeClockSpeedStep is the real per-level Accelerate bonus: 1% base, scaled by Overclock and the power lever, 0 under F21', () => {
    expect(getChallengeClockSpeedStep(createInitialGameState())).toBeCloseTo(0.01)
    const power = CHALLENGE_DEFINITIONS.find(def => def.id === 'F11').levers.clockSpeedPower
    expect(getChallengeClockSpeedStep(runOf('F11'))).toBeCloseTo(1.01 ** power - 1)
    const base = createInitialGameState()
    expect(getChallengeClockSpeedStep({ ...base, challenges: { ...base.challenges, active: 'F21' } })).toBe(0)
  })

  it('the production lever scales what tickGame credits (F20 vs F2 ×1)', () => {
    // Entering a challenge now earns a star (+1% production) in both runs.
    const gain = id => {
      const start = runOf(id, seed)
      return tickGame(1)(start).resources[MONEY_ID] - start.resources[MONEY_ID]
    }
    const production = CHALLENGE_DEFINITIONS.find(def => def.id === 'F20').levers.production
    // Bytes are credited x8 and floored, so the lever is exact only up to that floor.
    expect(gain('F20')).toBe(8 * Math.floor(gain('F2') / 8 * production))
  })

  it('getScaleUpStepMultiplier is 2 normally, 2^power under a Scale Up lever, and 1 under F22', () => {
    expect(getScaleUpStepMultiplier(createInitialGameState())).toBe(2)
    expect(getScaleUpStepMultiplier(runOf('F12'))).toBeCloseTo(2 ** CHALLENGE_DEFINITIONS.find(def => def.id === 'F12').levers.scaleUpPower)
    const base = createInitialGameState()
    expect(getScaleUpStepMultiplier({ ...base, challenges: { ...base.challenges, active: 'F22' } })).toBe(1)
  })

  it('F9: Overclock also restarts the Bit Rot grace period', () => {
    const rotting = withRun(runOf('F9', state => ({ purchaseLevels: { ...state.purchaseLevels, [T(9)]: 6 } })), { cycleSeconds: BIT_ROT_GRACE_SECONDS + 200 })
    const after = overclockGame(rotting)
    expect(after).not.toBe(rotting)
    expect(after.challenges.run.cycleSeconds).toBe(0)
  })

  it('F9: the Foundry relief survives a Foundry reset (it reads unlocked disk steps, not built-disk counts)', () => {
    const rotting = withRun(runOf('F9'), { cycleSeconds: BIT_ROT_GRACE_SECONDS + 200 })
    const grown = { ...rotting, intro: { ...rotting.intro, capacity: 1e15, unlockedDiskSteps: 3, disksBuiltTotal: { [DISK_LADDER_BASE_SIZE_BITS]: 9, [DISK_LADDER_BASE_SIZE_BITS * 10]: 9 } } }
    const reset = { ...grown, intro: { ...grown.intro, disksBuiltTotal: {} } }
    expect(getBitRotCorruption(grown)).toBeCloseTo(getBitRotCorruption(rotting) / BIT_ROT_DISK_RELIEF ** 2)
    expect(getBitRotCorruption(reset)).toBeCloseTo(getBitRotCorruption(grown))
  })
})

describe('offline replay equals one long tick for time-based rules', () => {
  const seedOf = (tierIndex, tickLevel = 0) => state => ({
    owned: { ...state.owned, [T(tierIndex)]: 50 },
    resources: { ...state.resources, [T(tierIndex)]: 50 },
    tickspeedLevels: { ...state.tickspeedLevels, [T(tierIndex)]: tickLevel || state.tickspeedLevels?.[T(tierIndex)] },
  })
  // 600 s is within the full-speed window, so the replay simulates exactly 600 s.
  const replay = (id, tierIndex, level) => {
    const start = runOf(id, seedOf(tierIndex, level))
    return { offline: applyOfflineProgress(600)(start), long: tickGame(600)(start) }
  }
  it.each([
    ['F5', 4, 0],
    ['F15', 4, 5],
    ['F19', 8, 5],
  ])('%s: applyOfflineProgress(600) matches tickGame(600)', (id, tierIndex, level) => {
    const { offline, long } = replay(id, tierIndex, level)
    expect(offline.challenges.activeSeconds).toBeCloseTo(600)
    expect(offline.challenges.activeSeconds).toBeCloseTo(long.challenges.activeSeconds)
    expect(offline.tickspeedLevels[T(tierIndex)]).toBe(long.tickspeedLevels[T(tierIndex)])
  })

  it('F5: 60 Hard Refreshes fire over 600 s in both paths, leaving Petabytes empty', () => {
    const { offline, long } = replay('F5', 4, 0)
    expect(offline.challenges.run.refreshes).toBe(60)
    expect(long.challenges.run.refreshes).toBe(60)
    expect(offline.owned[T(4)]).toBe(0)
  })

  it('F15: Clock Drift fires once at 600 s, dropping Petabytes tickspeed from level 5 to 4', () => {
    const { offline, long } = replay('F15', 4, 5)
    expect(offline.tickspeedLevels[T(4)]).toBe(4)
    expect(long.tickspeedLevels[T(4)]).toBe(4)
  })

  it('F19: Duty Cycle output matches across paths, and the on-window out-produces the off-window', () => {
    const produced = state => state.owned[T(7)]
    const { offline, long } = replay('F19', 8, 5)
    expect(produced(offline)).toBeGreaterThan(50)
    expect(Math.abs(produced(offline) - produced(long)) / produced(long)).toBeLessThan(0.02)
    // Nothing produces Ronnabytes here, so each window's gain depends only on the effective tickspeed:
    // [0, 30) is on (level 5), [30, 60) is off (read as level 1). Measured ~1.33x; without the rule the off-window gains more.
    const start = runOf('F19', seedOf(8, 5))
    const afterOn = applyOfflineProgress(30)(start)
    const afterOff = applyOfflineProgress(30)(afterOn)
    const onGain = produced(afterOn) - produced(start)
    const offGain = produced(afterOff) - produced(afterOn)
    expect(offGain).toBeGreaterThan(0)
    expect(onGain).toBeGreaterThan(offGain * 1.2)
  })

  it('F9: a Bit Rot restart during the gap is counted and the challenge stays active', () => {
    const start = withRun(runOf('F9'), { cycleSeconds: BIT_ROT_GRACE_SECONDS + 200 })
    const offline = applyOfflineProgress(600)(start)
    expect(offline.challenges.active).toBe('F9')
    expect(offline.challenges.bitRotLosses).toBeGreaterThanOrEqual(1)
    expect(offline.challenges.bitRotLosses).toBe(tickGame(600)(start).challenges.bitRotLosses)
  })
})

// #1044: the targeted automation keeps running inside its challenge and obeys the active rule.
// (`runOf` leaves every autobuyer off; each helper switches on just the one under test.)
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
