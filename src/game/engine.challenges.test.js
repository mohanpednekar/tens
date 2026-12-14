import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  applyOfflineProgress, applyOfflineRewardBonus, autoCompleteChallenges, buyAutomationIntervalUpgrade, buyAutobuyerIntervalUpgrade, buyGlobalTickspeedMultiplier,
  buyTierTickspeedIntervalUpgrade, consumeXpForLastTierTickspeed, createInitialGameState, enterChallenge, eraGame, exitChallenge,
  getActiveChallenge, getEffectiveTierTickSpeedSeconds, getChallengeUnlockPurges, getPurgePercent, getPurgeGoalBits, getTierScaleUpMultiplier, isChallengeUnlocked,
  isProductionFrozen, overclockGame, purgeGame, resetByteFoundry, restartPurge, scaleUpGame, tickGame,
} from './engine'
import { CHALLENGE_BY_ID, CHALLENGE_DEFINITIONS, ERA_ELIGIBILITY_PP, LIVE_CHALLENGE_IDS, MONEY_ID, PURGE_THRESHOLD, SCOPE_CREEP_PURGE_GOAL, TIER_DEFINITIONS } from './layers'

const LAST_TIER = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id
const FIRST_TIER = TIER_DEFINITIONS[0].id

// Every global automation owned, so F21–F25 are all unlocked.
const withAutomations = overrides => ({
  ...createInitialGameState(),
  autoGlobalTickspeed: true,
  autoScaleUp: true,
  autoXpTickspeed: true,
  autoOverclock: true,
  autoPurge: 1,
  purge: { ...createInitialGameState().purge, points: 1e9, count: 1000 },
  ...overrides,
})
const atGoal = (state, money = PURGE_THRESHOLD) => ({ ...state, resources: { ...state.resources, [MONEY_ID]: money } })
const SHIPPED_LIVE = [...LIVE_CHALLENGE_IDS]
const makeLive = (...ids) => ids.forEach(id => LIVE_CHALLENGE_IDS.add(id))

beforeEach(() => LIVE_CHALLENGE_IDS.clear())
afterEach(() => LIVE_CHALLENGE_IDS.clear())

describe('challenge registry', () => {
  it('defines F1–F25 as Factory-layer challenges with unique ids', () => {
    expect(CHALLENGE_DEFINITIONS.map(def => def.id)).toEqual(Array.from({ length: 25 }, (_, i) => `F${i + 1}`))
    expect(new Set(CHALLENGE_DEFINITIONS.map(def => def.layer))).toEqual(new Set(['F']))
    expect(CHALLENGE_BY_ID.F25.goal).toBe(SCOPE_CREEP_PURGE_GOAL)
    expect(SCOPE_CREEP_PURGE_GOAL).toBeGreaterThan(PURGE_THRESHOLD)
  })

  it('ships all 25 live', () => {
    expect(SHIPPED_LIVE).toEqual(CHALLENGE_DEFINITIONS.map(def => def.id))
  })
})

describe('challenge unlock Purge count', () => {
  it('is 5x the automation unlock Purge', () => {
    expect(['F1', 'F10', 'F11', 'F20', 'F21', 'F25'].map(id => getChallengeUnlockPurges(CHALLENGE_BY_ID[id]))).toEqual([5, 50, 55, 100, 40, 640])
  })

  it('needs both the automation and the Purge count', () => {
    const at = count => withAutomations({ purge: { ...createInitialGameState().purge, count } })
    expect(isChallengeUnlocked(at(39), 'F21')).toBe(false)
    expect(isChallengeUnlocked(at(40), 'F21')).toBe(true)
    const tier = count => ({ ...at(count), autobuyers: { ...createInitialGameState().autobuyers, [FIRST_TIER]: 1 } })
    expect(isChallengeUnlocked(tier(4), 'F1')).toBe(false)
    expect(isChallengeUnlocked(tier(5), 'F1')).toBe(true)
  })

  it('stays unlocked once completed or while active, even at a low Purge count', () => {
    const low = withAutomations({ purge: { ...createInitialGameState().purge, count: 0 } })
    expect(isChallengeUnlocked(low, 'F21')).toBe(false)
    expect(isChallengeUnlocked({ ...low, challenges: { ...low.challenges, completed: { F21: true } } }, 'F21')).toBe(true)
    expect(isChallengeUnlocked({ ...low, challenges: { ...low.challenges, active: 'F21' } }, 'F21')).toBe(true)
  })
})

describe('with no live challenge (shipped behaviour)', () => {
  it('cannot be entered, does not gate upgrades and Purges as before', () => {
    const state = withAutomations()
    expect(enterChallenge('F21')(state)).toBe(state)
    const bought = buyAutomationIntervalUpgrade('speedUp')(state)
    expect(bought.automationIntervalLevels.speedUp).toBe(1)
    const purged = purgeGame(atGoal(state))
    expect(purged.purge.count).toBe(1001)
    expect(purged.purge.points).toBeGreaterThan(state.purge.points)
  })

  it('ignores an active challenge id that is not live', () => {
    const state = { ...withAutomations(), challenges: { ...createInitialGameState().challenges, active: 'F25' } }
    expect(getActiveChallenge(state)).toBeNull()
    expect(getPurgeGoalBits(state)).toBe(PURGE_THRESHOLD)
    expect(isProductionFrozen(atGoal(state))).toBe(true)
  })
})

describe('enter / exit', () => {
  it('enter and exit keep the Data Stream balance', () => {
    makeLive('F21')
    const base = withAutomations()
    const state = { ...base, intro: { ...base.intro, bits: 700 } }
    const entered = enterChallenge('F21')(state)
    expect(entered.intro.bits).toBe(700)
    expect(exitChallenge(entered).intro.bits).toBe(700)
  })

  it('enter resets the Factory cycle with no PP and no Purge count, and records the entry', () => {
    makeLive('F21')
    const state = atGoal(withAutomations(), 1e50)
    const next = enterChallenge('F21')(state)
    expect(next.challenges.active).toBe('F21')
    expect(next.challenges.activeSeconds).toBe(0)
    expect(next.challenges.enteredCount).toBe(1)
    expect(next.resources[MONEY_ID]).toBeLessThan(1e50)
    expect(next.purge.points).toBe(state.purge.points)
    expect(next.purge.count).toBe(state.purge.count)
    expect(next.autoGlobalTickspeed).toBe(true)
  })

  it('invalid enters return the same reference: not live, locked, unknown, or another already active', () => {
    const state = withAutomations()
    expect(enterChallenge('F21')(state)).toBe(state)
    makeLive('F21', 'F22')
    expect(enterChallenge('nope')(state)).toBe(state)
    const locked = withAutomations({ autoGlobalTickspeed: false })
    expect(isChallengeUnlocked(locked, 'F21')).toBe(false)
    expect(enterChallenge('F21')(locked)).toBe(locked)
    const inChallenge = enterChallenge('F21')(state)
    expect(enterChallenge('F22')(inChallenge)).toBe(inChallenge)
  })

  it('exit resumes the paused cycle with no reward and counts the exit; exit outside a challenge is a no-op', () => {
    makeLive('F21')
    const state = withAutomations()
    expect(exitChallenge(state)).toBe(state)
    const inChallenge = enterChallenge('F21')(state)
    const left = exitChallenge(atGoal(inChallenge, 1e40))
    expect(left.challenges.active).toBeNull()
    expect(left.challenges.exitedCount).toBe(1)
    expect(left.challenges.completed).toEqual({})
    expect(left.purge.points).toBe(state.purge.points)
    expect(left.purge.count).toBe(state.purge.count)
    expect(left.resources[MONEY_ID]).toBeLessThan(1e40)
  })
})

describe('paused ordinary Factory', () => {
  it('freezes the original cycle through play and resumes on exit, first win, and repeat win', () => {
    makeLive('F21')
    const fresh = withAutomations({ autoPurgeEnabled: false, autoGlobalTickspeedEnabled: false })
    const ordinary = {
      ...atGoal(fresh, 1e32),
      purchased: { ...fresh.purchased, [FIRST_TIER]: 81 },
      purchaseLevels: { ...fresh.purchaseLevels, [FIRST_TIER]: 7 },
      scaleUpCount: 3,
      scaleUpTierCounts: { ...fresh.scaleUpTierCounts, [FIRST_TIER]: 2 },
      globalTickspeedMultiplier: 7,
      overclockLastClaimCompletedLevels: 8,
      tierProductionAccumulators: { ...fresh.tierProductionAccumulators, [FIRST_TIER]: 0.6 },
      autoPurgeAttemptBudget: 0.75,
      purge: { ...fresh.purge, xp: 8, cycleSeconds: 123, dividend: { ...fresh.purge.dividend, cycleSeconds: 50 } },
      intro: { ...fresh.intro, computeBoosts: { standard: { queue: [2, 1], remainingSeconds: 9 } } },
    }
    const entered = enterChallenge('F21')(ordinary)
    expect(entered.intro.computeBoosts).toEqual({})
    const played = applyOfflineProgress(32)(entered)
    expect(played.challenges.activeSeconds).toBe(32)
    const exited = exitChallenge(played)
    const first = purgeGame(atGoal(played))
    const repeated = purgeGame(atGoal(enterChallenge('F21')(first)))
    for (const resumed of [exited, first, repeated]) {
      expect(resumed.resources).toEqual(ordinary.resources)
      expect(resumed.purchased).toEqual(ordinary.purchased)
      expect(resumed.purchaseLevels).toEqual(ordinary.purchaseLevels)
      expect(resumed.scaleUpCount).toBe(3)
      expect(resumed.globalTickspeedMultiplier).toBe(7)
      expect(resumed.overclockLastClaimCompletedLevels).toBe(8)
      expect(resumed.tierProductionAccumulators).toEqual(ordinary.tierProductionAccumulators)
      expect(resumed.autoPurgeAttemptBudget).toBe(0.75)
      expect(resumed.purge).toMatchObject({ xp: 8, cycleSeconds: 123, dividend: { cycleSeconds: 50 } })
      expect(resumed.intro.computeBoosts).toEqual(ordinary.intro.computeBoosts)
      expect(resumed.challenges.pausedFactory).toBeNull()
    }
    expect(first.purge.count).toBe(ordinary.purge.count + 1)
    expect(first.challenges.bestSeconds.F21).toBe(32)
    expect(repeated.purge.points).toBe(first.purge.points)
    expect(repeated.purge.count).toBe(first.purge.count)
  })

  it('does not spend or advance the paused Factory on the challenge completion tick', () => {
    makeLive('F25')
    const base = withAutomations()
    const ordinary = { ...atGoal(base, 1e50), purge: { ...base.purge, cycleSeconds: 31, unboundedUnlocked: true } }
    const challenge = { ...atGoal(enterChallenge('F25')(ordinary), SCOPE_CREEP_PURGE_GOAL), autoPurgeAttemptBudget: 100 }
    const completed = tickGame(1)(challenge)
    expect(completed.challenges.active).toBeNull()
    expect(completed.resources).toEqual(ordinary.resources)
    expect(completed.purge.cycleSeconds).toBe(31)
  })
})

describe('completion', () => {
  it('first completion is an ordinary Purge that records completion and best time', () => {
    makeLive('F21')
    const running = { ...enterChallenge('F21')(withAutomations()) }
    running.challenges = { ...running.challenges, activeSeconds: 500 }
    const done = purgeGame(atGoal(running))
    expect(done.challenges).toMatchObject({ active: null, activeSeconds: 0, completed: { F21: true }, bestSeconds: { F21: 500 } })
    expect(done.purge.count).toBe(running.purge.count + 1)
    expect(done.purge.points).toBeGreaterThan(running.purge.points)
    expect(done.prestigeMuseum.history.length).toBe(1)
    expect(done.achievements.earned.brokenPencil).toBeUndefined()
  })

  it('grants the free Dividend if a first Challenge win is lifetime Purge 16 without counting its run toward Dividend records', () => {
    makeLive('F1')
    const fresh = createInitialGameState()
    const ordinary = withAutomations({
      resources: { ...fresh.resources, [MONEY_ID]: 50_000 },
      autobuyers: { ...fresh.autobuyers, [FIRST_TIER]: 1 },
      purge: { ...fresh.purge, count: 15, dividend: { ...fresh.purge.dividend, cycleSeconds: 27 } },
    })
    const active = enterChallenge('F1')(ordinary)
    expect(active.challenges.active).toBe('F1')
    const won = purgeGame(atGoal({ ...active, challenges: { ...active.challenges, activeSeconds: 32 } }))
    expect(won.purge.count).toBe(16)
    expect(won.purge.dividend).toEqual({ ...ordinary.purge.dividend, level: 1 })
    expect(won.resources).toEqual(ordinary.resources)
  })

  it('repeat completion keeps the faster best time and awards no PP and no Purge count', () => {
    makeLive('F21')
    const base = withAutomations()
    const first = { ...enterChallenge('F21')(base) }
    first.challenges = { ...first.challenges, activeSeconds: 500 }
    const completed = purgeGame(atGoal(first))
    const again = { ...enterChallenge('F21')(completed) }
    expect(again.challenges.active).toBe('F21')
    again.challenges = { ...again.challenges, activeSeconds: 300 }
    const repeat = purgeGame(atGoal(again))
    expect(repeat.challenges.bestSeconds.F21).toBe(300)
    expect(repeat.challenges.active).toBeNull()
    expect(repeat.purge.points).toBe(completed.purge.points)
    expect(repeat.purge.count).toBe(completed.purge.count)
    expect(repeat.prestigeMuseum.history.length).toBe(1)
    expect(repeat.achievements.earned.brokenPencil).toBe(true)

    const slower = { ...enterChallenge('F21')(repeat) }
    slower.challenges = { ...slower.challenges, activeSeconds: 900 }
    expect(purgeGame(atGoal(slower)).challenges.bestSeconds.F21).toBe(300)
  })

  it('earns Broken Pencil on a slower second win but not on a repeat entry or exit', () => {
    makeLive('F21')
    const first = enterChallenge('F21')(withAutomations())
    const won = purgeGame(atGoal({ ...first, challenges: { ...first.challenges, activeSeconds: 100 } }))
    const repeat = enterChallenge('F21')(won)
    expect(purgeGame(repeat)).toBe(repeat)
    expect(exitChallenge(repeat).achievements.earned.brokenPencil).toBeUndefined()
    const slower = purgeGame(atGoal({ ...repeat, challenges: { ...repeat.challenges, activeSeconds: 200 } }))
    expect(slower.achievements.earned.brokenPencil).toBe(true)
    expect(slower.achievements.counters.factoryChallengeRepeatWin).toBe(1)
    expect(slower.challenges.bestSeconds.F21).toBe(100)
    expect(slower.purge.points).toBe(won.purge.points)
    const third = purgeGame(atGoal(enterChallenge('F21')(slower)))
    expect(third.achievements.counters.factoryChallengeRepeatWin).toBe(1)
  })

  it('does not treat a grandfathered challenge as a previous win', () => {
    makeLive('F21')
    const base = withAutomations()
    const grandfathered = { ...base, challenges: { ...base.challenges, completed: { F21: true } } }
    const firstRealWin = purgeGame(atGoal(enterChallenge('F21')(grandfathered)))
    expect(firstRealWin.achievements.earned.brokenPencil).toBeUndefined()
    const secondRealWin = purgeGame(atGoal(enterChallenge('F21')(firstRealWin)))
    expect(secondRealWin.achievements.earned.brokenPencil).toBe(true)
  })

  it('completions and best times survive Purge and Reboot; a full reset clears them', () => {
    makeLive('F21')
    const running = enterChallenge('F21')(withAutomations())
    const completed = purgeGame(atGoal(running))
    const afterPurge = purgeGame(atGoal(completed))
    expect(afterPurge.challenges.completed.F21).toBe(true)
    const rebooted = eraGame({ ...afterPurge, purge: { ...afterPurge.purge, points: ERA_ELIGIBILITY_PP } })
    expect(rebooted.challenges.completed.F21).toBe(true)
    expect(rebooted.challenges.bestSeconds.F21).toBe(0)
    expect(createInitialGameState().challenges.completed).toEqual({})
  })
})

describe('what ends or keeps an active challenge', () => {
  it('Reboot clears the active challenge without completing it', () => {
    makeLive('F21')
    const running = enterChallenge('F21')(withAutomations({ purge: { ...createInitialGameState().purge, points: ERA_ELIGIBILITY_PP, count: 1000 } }))
    const rebooted = eraGame(running)
    expect(rebooted).not.toBe(running)
    expect(rebooted.challenges.active).toBeNull()
    expect(rebooted.challenges.completed).toEqual({})
    expect(rebooted.challenges.enteredCount).toBe(1)
  })

  it('Scale Up, Overclock and Reformat Byte Foundry leave it active', () => {
    makeLive('F21')
    const running = enterChallenge('F21')(withAutomations())
    const scalable = { ...running, purchaseLevels: { ...running.purchaseLevels, [FIRST_TIER]: 4 } }
    const scaled = scaleUpGame(scalable)
    expect(scaled).not.toBe(scalable)
    expect(scaled.challenges.active).toBe('F21')
    const overclockable = { ...running, purchaseLevels: { ...running.purchaseLevels, [LAST_TIER]: 8 } }
    const overclocked = overclockGame(overclockable)
    expect(overclocked).not.toBe(overclockable)
    expect(overclocked.challenges.active).toBe('F21')
    expect(resetByteFoundry(running).challenges.active).toBe('F21')
  })
})

describe('speed-upgrade gate', () => {
  it('refuses the three speed-upgrade functions until the live challenge is completed', () => {
    makeLive('F21')
    const state = withAutomations()
    expect(buyAutomationIntervalUpgrade('speedUp')(state)).toBe(state)
    expect(buyAutomationIntervalUpgrade('scaleUp')(state).automationIntervalLevels.scaleUp).toBe(1) // F22 not live
    const completed = { ...state, challenges: { ...state.challenges, completed: { F21: true } } }
    expect(buyAutomationIntervalUpgrade('speedUp')(completed).automationIntervalLevels.speedUp).toBe(1)
  })

  it('gates tier autobuyer and tier tickspeed chains for live challenges that target them', () => {
    const tierChallenge = { id: 'T1', layer: 'F', automation: { kind: 'tierAutobuyer', key: FIRST_TIER }, effect: 'none', goal: PURGE_THRESHOLD }
    const tickChallenge = { id: 'T2', layer: 'F', automation: { kind: 'tierTickspeed', key: FIRST_TIER }, effect: 'none', goal: PURGE_THRESHOLD }
    CHALLENGE_DEFINITIONS.push(tierChallenge, tickChallenge)
    CHALLENGE_BY_ID.T1 = tierChallenge
    CHALLENGE_BY_ID.T2 = tickChallenge
    try {
      makeLive('T1', 'T2')
      const state = withAutomations({
        autobuyers: { ...createInitialGameState().autobuyers, [FIRST_TIER]: 1 },
        tierTickspeedAutobuyer: { ...createInitialGameState().tierTickspeedAutobuyer, [FIRST_TIER]: true },
      })
      expect(buyAutobuyerIntervalUpgrade(FIRST_TIER)(state)).toBe(state)
      expect(buyTierTickspeedIntervalUpgrade(FIRST_TIER)(state)).toBe(state)
      const completed = { ...state, challenges: { ...state.challenges, completed: { T1: true, T2: true } } }
      expect(buyAutobuyerIntervalUpgrade(FIRST_TIER)(completed).autobuyerIntervalLevels[FIRST_TIER]).toBe(1)
      expect(buyTierTickspeedIntervalUpgrade(FIRST_TIER)(completed).tierTickspeedIntervalLevels[FIRST_TIER]).toBe(1)
      // Existing-save auto-complete covers both level maps too.
      const legacy = { ...state, autobuyerIntervalLevels: { ...state.autobuyerIntervalLevels, [FIRST_TIER]: 2 }, tierTickspeedIntervalLevels: { ...state.tierTickspeedIntervalLevels, [FIRST_TIER]: 1 } }
      expect(autoCompleteChallenges(legacy).challenges.completed).toEqual({ T1: true, T2: true })
    } finally {
      CHALLENGE_DEFINITIONS.splice(CHALLENGE_DEFINITIONS.indexOf(tierChallenge), 1)
      CHALLENGE_DEFINITIONS.splice(CHALLENGE_DEFINITIONS.indexOf(tickChallenge), 1)
      delete CHALLENGE_BY_ID.T1
      delete CHALLENGE_BY_ID.T2
    }
  })
})

describe('auto-complete for existing saves', () => {
  it('completes live challenges whose automation already has a speed level; idempotent; no best time', () => {
    makeLive('F21', 'F22')
    const state = withAutomations({ automationIntervalLevels: { ...createInitialGameState().automationIntervalLevels, speedUp: 2 } })
    const next = autoCompleteChallenges(state)
    expect(next.challenges.completed).toEqual({ F21: true })
    expect(next.challenges.bestSeconds).toEqual({})
    expect(autoCompleteChallenges(next)).toBe(next)
  })

  it('does nothing while nothing is live or no level is held', () => {
    const held = withAutomations({ automationIntervalLevels: { ...createInitialGameState().automationIntervalLevels, speedUp: 2 } })
    expect(autoCompleteChallenges(held)).toBe(held)
    makeLive('F21')
    const none = withAutomations()
    expect(autoCompleteChallenges(none)).toBe(none)
  })
})

describe('global challenge rules', () => {
  it('F21 disables Accelerate (by hand/automation) and its tickspeed effect, Overclock included', () => {
    makeLive('F21')
    const free = { ...withAutomations(), resources: { ...createInitialGameState().resources, [MONEY_ID]: 1e9 }, purchaseLevels: { ...createInitialGameState().purchaseLevels, [FIRST_TIER]: 2 } }
    expect(buyGlobalTickspeedMultiplier(free)).not.toBe(free)
    const running = { ...enterChallenge('F21')(free), globalTickspeedMultiplier: 5, resources: free.resources, purchaseLevels: free.purchaseLevels }
    expect(buyGlobalTickspeedMultiplier(running)).toBe(running)
    const plain = { ...running, globalTickspeedMultiplier: null, overclockLastClaimCompletedLevels: null }
    expect(getEffectiveTierTickSpeedSeconds(running, FIRST_TIER)).toBe(getEffectiveTierTickSpeedSeconds(plain, FIRST_TIER))
  })

  it('F22 keeps the Scale Up counters but applies no doubling', () => {
    makeLive('F22')
    const state = withAutomations({ scaleUpTierCounts: { ...createInitialGameState().scaleUpTierCounts, [FIRST_TIER]: 3 } })
    expect(getTierScaleUpMultiplier(state, FIRST_TIER)).toBe(8)
    const running = { ...enterChallenge('F22')(state), scaleUpTierCounts: state.scaleUpTierCounts }
    expect(getTierScaleUpMultiplier(running, FIRST_TIER)).toBe(1)
  })

  it('F23 disables Restage and F24 disables Overclock (same reference)', () => {
    makeLive('F23', 'F24')
    const restage = enterChallenge('F23')(withAutomations())
    const withXp = { ...restage, purge: { ...restage.purge, xp: 1e6 }, owned: { ...restage.owned, [LAST_TIER]: 5 } }
    expect(consumeXpForLastTierTickspeed(1e6)(withXp)).toBe(withXp)
    const oc = enterChallenge('F24')(withAutomations())
    const ready = { ...oc, purchaseLevels: { ...oc.purchaseLevels, [LAST_TIER]: 8 } }
    expect(overclockGame(ready)).toBe(ready)
  })

  it('F25 raises the goal: no freeze or Purge between 1 Googol Bytes and the raised goal', () => {
    makeLive('F25')
    const state = withAutomations({ purge: { ...createInitialGameState().purge, points: 1e9, count: 1000 } })
    const between = atGoal(state, PURGE_THRESHOLD * 10)
    expect(isProductionFrozen(between)).toBe(true)
    expect(purgeGame(between)).not.toBe(between)

    const running = enterChallenge('F25')(state)
    expect(getPurgeGoalBits(running)).toBe(SCOPE_CREEP_PURGE_GOAL)
    const insideRun = atGoal(running, PURGE_THRESHOLD * 10)
    expect(isProductionFrozen(insideRun)).toBe(false)
    expect(purgeGame(insideRun)).toBe(insideRun)
    const ticked = tickGame(1)(insideRun)
    expect(ticked.resources[MONEY_ID]).toBeGreaterThanOrEqual(insideRun.resources[MONEY_ID])

    const reached = atGoal(running, SCOPE_CREEP_PURGE_GOAL)
    expect(isProductionFrozen(reached)).toBe(true)
    const done = purgeGame(reached)
    expect(done.challenges.completed.F25).toBe(true)
    expect(done.purge.points).toBeGreaterThan(running.purge.points)
  })
})

describe('F25 with Auto Purge (#1044)', () => {
  const unbounded = state => ({ ...state, purge: { ...state.purge, unboundedUnlocked: true } })
  it.each([
    ['without Overflow mode', s => s],
    ['with Overflow mode', unbounded],
  ])('does not Auto Purge between 1 Googol Bytes and the raised goal, but does at it (%s)', (_label, prepare) => {
    makeLive('F25')
    const running = prepare({ ...enterChallenge('F25')(withAutomations()), autoPurgeAttemptBudget: 100 })
    let between = atGoal(running, PURGE_THRESHOLD * 10)
    for (let i = 0; i < 5; i += 1) between = tickGame(1)({ ...between, autoPurgeAttemptBudget: 100 })
    expect(between.challenges.completed.F25).toBeFalsy()
    expect(between.challenges.active).toBe('F25')

    let reached = atGoal(running, SCOPE_CREEP_PURGE_GOAL)
    for (let i = 0; i < 5; i += 1) reached = tickGame(1)({ ...reached, autoPurgeAttemptBudget: 100 })
    expect(reached.challenges.completed.F25).toBe(true)
  })
})

describe('purge progress under a raised goal', () => {
  it('measures progress against the F25 goal, not 1 Googol Bytes', () => {
    expect(getPurgePercent(PURGE_THRESHOLD)).toBe(100)
    expect(getPurgePercent(PURGE_THRESHOLD, SCOPE_CREEP_PURGE_GOAL)).toBeLessThan(100)
    expect(getPurgePercent(SCOPE_CREEP_PURGE_GOAL, SCOPE_CREEP_PURGE_GOAL)).toBe(100)
  })
})

describe('Cache Warm and challenges', () => {
  it('is not applied on entry or retroactively to the resumed original run', () => {
    makeLive('F21')
    const kb = TIER_DEFINITIONS[0].id
    const entered = enterChallenge('F21')({ ...withAutomations(), cacheWarmUnlocked: true })
    expect(entered.purchaseLevels[kb]).toBe(1)
    expect(exitChallenge(entered).purchaseLevels[kb]).toBe(1)
  })
})

describe('challenge clock', () => {
  it('counts live ticks and offline replay, and is a no-op reference outside a challenge', () => {
    makeLive('F21')
    const idle = withAutomations()
    expect(tickGame(1)(idle).challenges).toBe(idle.challenges)
    const running = enterChallenge('F21')(idle)
    expect(tickGame(0.5)(running).challenges.activeSeconds).toBeCloseTo(0.5)
    expect(applyOfflineProgress(30)(running).challenges.activeSeconds).toBe(30)
  })

  it('offline replay stops at the save\'s Sleep mode cap; the ad bonus uses the catch-up\'s cap', () => {
    makeLive('F21')
    const running = enterChallenge('F21')(withAutomations())
    const day = 24 * 3600
    // Level 0: 4h cap at 50% speed → 7,200 simulated seconds of a 24h absence.
    expect(applyOfflineProgress(day)(running).challenges.activeSeconds).toBe(7200)
    // Upgrading after the catch-up must not enlarge the bonus: the summary's 4h cap is passed in.
    const upgraded = { ...running, sleepModeCapLevel: 5 }
    expect(applyOfflineRewardBonus(day, 1, 4 * 3600)(upgraded).challenges.activeSeconds).toBe(7200)
  })
})

describe('restartPurge', () => {
  const seeded = () => {
    const base = createInitialGameState()
    return {
      ...base,
      intro: { ...base.intro, mainGameUnlocked: true, bits: 700 },
      resources: { ...base.resources, [MONEY_ID]: 5e6 },
      purge: { ...base.purge, count: 3, points: 7 },
    }
  }

  it('is a no-op before the main game is unlocked', () => {
    const state = createInitialGameState()
    expect(restartPurge(state)).toBe(state)
  })

  it('resets the Factory with no PP, no Purge count, keeping the Data Stream', () => {
    const next = restartPurge(seeded())
    expect(next.resources[MONEY_ID]).toBeLessThan(5e6)
    expect(next.purge.count).toBe(3)
    expect(next.purge.points).toBe(7)
    expect(next.intro.bits).toBe(700)
  })

  it('is a no-op while production is frozen (a ready Purge is never thrown away)', () => {
    const base = seeded()
    const frozen = { ...base, resources: { ...base.resources, [MONEY_ID]: PURGE_THRESHOLD } }
    expect(isProductionFrozen(frozen)).toBe(true)
    expect(restartPurge(frozen)).toBe(frozen)
  })

  it('applies Cache Warm outside a challenge', () => {
    const next = restartPurge({ ...seeded(), cacheWarmUnlocked: true })
    expect(next.purchased.tier01).toBeGreaterThan(0)
  })

  it('keeps an active challenge but restarts its timer and run', () => {
    makeLive('F21')
    const entered = enterChallenge('F21')(withAutomations())
    const state = { ...entered, intro: { ...entered.intro, mainGameUnlocked: true }, challenges: { ...entered.challenges, activeSeconds: 99 } }
    const next = restartPurge(state)
    expect(next.challenges.active).toBe('F21')
    expect(next.challenges.activeSeconds).toBe(0)
    expect(next.challenges.enteredCount).toBe(state.challenges.enteredCount)
  })
})
