import { describe, expect, it } from 'vitest'
import { applyOfflineProgress, buyPurgeDividend, createInitialGameState, enterChallenge, eraGame, purgeGame, restartPurge, tickGame } from './engine.js'
import { ERA_ELIGIBILITY_PP, MONEY_ID, PURGE_THRESHOLD } from './layers.js'
import { createPurgeDividend, getPurgeDividendNextCost, getPurgeDividendTerms, recordPurgeDividendRun, sanitizePurgeDividend, tickPurgeDividend } from './purgeDividend.js'

const game = () => {
  const state = createInitialGameState()
  state.intro.mainGameUnlocked = true
  state.intro.byteCreated = true
  state.purge.count = 1
  state.purge.points = 100
  return state
}
const timedPurge = (state, seconds, compression) => purgeGame({
  ...state,
  purge: { ...state.purge, dividend: { ...(state.purge.dividend ?? createPurgeDividend()), cycleSeconds: seconds } },
  prestigeDoublePpLevel: compression,
  resources: { ...state.resources, [MONEY_ID]: PURGE_THRESHOLD },
})

describe('Purge Dividend', () => {
  it('charges exactly 100 PP for level one; old saves wait for a measured real Purge', () => {
    const state = game()
    delete state.purge.dividend
    const short = { ...state, purge: { ...state.purge, points: 99 } }
    expect(buyPurgeDividend(short)).toBe(short)
    const bought = buyPurgeDividend(state)
    expect(bought.purge.points).toBe(0)
    expect(buyPurgeDividend(bought)).toBe(bought)
    expect(tickGame(10)(bought).purge.points).toBe(0)
    expect(timedPurge(bought, 0, 0).purge.dividend.shortest).toBe(0)
  })

  it('costs 10^(2 × level), pays from 10 to 100%, and stops at ten upgrades', () => {
    let state = game()
    state.purge.dividend = { ...createPurgeDividend(), shortest: 5, bestAward: 500, bestSeconds: 10 }
    for (let nextLevel = 1; nextLevel <= 10; nextLevel += 1) {
      const cost = 10 ** (2 * nextLevel)
      expect(getPurgeDividendNextCost(state.purge.dividend)).toBe(cost)
      state.purge.points = cost
      state = buyPurgeDividend(state)
      expect(state.purge.points).toBe(0)
      expect(state.purge.dividend.level).toBe(nextLevel)
      expect(getPurgeDividendTerms(state.purge.dividend).amount).toBeCloseTo(nextLevel * 25)
    }
    state.purge.points = 1e25
    expect(getPurgeDividendNextCost(state.purge.dividend)).toBeNull()
    expect(buyPurgeDividend(state)).toBe(state)
  })

  it('uses best PP/s across the shortest real Purge, not the highest award', () => {
    let saved = createPurgeDividend(1)
    saved = recordPurgeDividendRun(saved, 100, 50) // best PP/s
    saved = recordPurgeDividendRun(saved, 2, 8) // shortest
    saved = recordPurgeDividendRun(saved, 200, 200) // biggest
    expect(getPurgeDividendTerms(saved)).toEqual({ amount: 1.6, interval: 8 })
  })

  it('a faster rate increases PP/s and a shorter interval changes cadence without reducing PP/s', () => {
    let dividend = recordPurgeDividendRun(createPurgeDividend(1), 100, 100)
    dividend = recordPurgeDividendRun(dividend, 10, 20)
    expect(getPurgeDividendTerms(dividend)).toEqual({ amount: 2, interval: 20 })
    dividend = recordPurgeDividendRun(dividend, 60, 40)
    expect(getPurgeDividendTerms(dividend)).toEqual({ amount: 3, interval: 20 })
    dividend = recordPurgeDividendRun(dividend, 1, 10)
    expect(getPurgeDividendTerms(dividend)).toEqual({ amount: 1.5, interval: 10 })
  })

  it('pays ordinary and offline time with the same cadence and never counts itself as a Purge', () => {
    const afterPurge = timedPurge(buyPurgeDividend(game()), 10, 0)
    expect(getPurgeDividendTerms(afterPurge.purge.dividend)).toEqual({ amount: 0.1, interval: 10 })
    const before = afterPurge.purge.points
    const noPayment = tickGame(9.5)(afterPurge)
    expect(noPayment.purge.points).toBe(before)
    const paid = tickGame(0.5)(noPayment)
    expect(paid.purge.points).toBeCloseTo(before + 0.1)
    expect(paid.purge.count).toBe(afterPurge.purge.count)
    expect(paid.purge.highestAward).toBe(afterPurge.purge.highestAward)
    expect(applyOfflineProgress(25)(afterPurge).purge.points).toBeCloseTo(before + 0.2)
  })

  it('preserves a partial clock through a Restart and faster record; Reboot keeps only ownership', () => {
    const state = timedPurge(buyPurgeDividend(game()), 100, 0)
    const partial = tickGame(50)(state)
    const restarted = restartPurge(partial)
    expect(restarted.purge.dividend.progress).toBeCloseTo(0.5)
    const faster = timedPurge(restarted, 20, 0)
    const paid = tickGame(10)(faster)
    expect(paid.purge.points).toBeCloseTo(faster.purge.points + 0.1)
    const reboot = eraGame({ ...paid, purge: { ...paid.purge, points: ERA_ELIGIBILITY_PP } })
    expect(reboot.purge.dividend).toEqual(createPurgeDividend(1))
  })

  it('cannot credit or purchase in a live Challenge, and run-only levers do not count', () => {
    const state = game()
    state.purge.count = 30
    state.autobuyers.tier01 = 1
    state.purge.dividend = { ...createPurgeDividend(1), shortest: 1, bestAward: 10, bestSeconds: 1 }
    const challenge = enterChallenge('F1')(state)
    expect(challenge.challenges.active).toBe('F1')
    expect(tickGame(6)(challenge).purge.points).toBe(challenge.purge.points)
    const cleared = timedPurge(challenge, 0.1, 10)
    expect(cleared.purge.dividend).toEqual(challenge.purge.dividend)
    const unowned = { ...challenge, purge: { ...challenge.purge, dividend: createPurgeDividend() } }
    expect(buyPurgeDividend(unowned)).toBe(unowned)
    expect(tickGame(10)({ ...state, runLevers: {} }).purge.points).toBe(state.purge.points)
  })

  it('counts the triggering tick of Auto-Purge during live play and offline catch-up', () => {
    const state = timedPurge(buyPurgeDividend(game()), 10, 0)
    state.resources[MONEY_ID] = PURGE_THRESHOLD
    state.autoPurge = 0
    state.autoPurgeAttemptBudget = 1
    state.purge.dividend.cycleSeconds = 1
    const next = tickGame(1)(state)
    expect(next.purge.count).toBe(state.purge.count + 1)
    expect(getPurgeDividendTerms(next.purge.dividend)).toEqual({ amount: 0.1, interval: 2 })
    const offline = tickGame(1, 1, { isActivePlay: false })(state)
    expect(offline.purge.count).toBe(state.purge.count + 1)
    expect(getPurgeDividendTerms(offline.purge.dividend)).toEqual({ amount: 0.1, interval: 2 })
  })

  it('allows a manual Purge after offline-assisted progress to improve both records', () => {
    const state = timedPurge(buyPurgeDividend(game()), 50, 0)
    const resumed = applyOfflineProgress(2)(state)
    const next = timedPurge(resumed, resumed.purge.dividend.cycleSeconds, 1)
    expect(getPurgeDividendTerms(next.purge.dividend).interval).toBe(2)
    expect(getPurgeDividendTerms(next.purge.dividend).amount).toBeCloseTo(0.3)
  })

  it('includes the time spent frozen waiting to manually Purge', () => {
    const state = game()
    state.resources[MONEY_ID] = PURGE_THRESHOLD
    state.purge.dividend.cycleSeconds = 4
    const waited = tickGame(100)(state)
    expect(waited.purge.dividend.cycleSeconds).toBe(104)
    expect(purgeGame(waited).purge.dividend.shortest).toBe(104)
  })

  it('does not count only the tail of a cycle from a legacy save', () => {
    const state = game()
    state.resources[MONEY_ID] = PURGE_THRESHOLD
    state.purge.dividend = sanitizePurgeDividend(undefined)
    const first = purgeGame(tickGame(5)(state))
    expect(first.purge.dividend).toEqual(createPurgeDividend())
    const freshCycle = tickGame(10)(first)
    const measured = timedPurge(freshCycle, freshCycle.purge.dividend.cycleSeconds, 0)
    expect(measured.purge.dividend.shortest).toBe(10)
  })

  it('0.1 PP credits reach the exact 100 PP price without decimal drift', () => {
    let state = game()
    state.purge.points = 0
    state.purge.dividend = recordPurgeDividendRun(createPurgeDividend(1), 1, 0.1)
    for (let i = 0; i < 1000; i += 1) state = tickPurgeDividend(state, 0.1)
    expect(state.purge.points).toBe(100)
  })

  it('preserves pending PP even if a new record changes the credit cadence', () => {
    const state = game()
    state.purge.points = 0
    state.purge.dividend = recordPurgeDividendRun(createPurgeDividend(1), 40, 20)
    const before = tickPurgeDividend(state, 10)
    expect(before.purge.dividend.pending).toBe(2)
    before.purge.dividend = recordPurgeDividendRun(before.purge.dividend, 1, 10)
    const next = tickPurgeDividend(before, 5)
    expect(next.purge.points).toBe(3)
    expect(next.purge.dividend.pending).toBe(0)
    expect(next.purge.dividend.progress).toBe(0)
  })

  it('rejects invalid saved records and invalid progress', () => {
    expect(sanitizePurgeDividend({ level: 1, shortest: 0, bestAward: Infinity, bestSeconds: 0, progress: -3 }))
      .toEqual({ ...createPurgeDividend(1), cycleSeconds: null })
    expect(sanitizePurgeDividend({ level: 1, shortest: 5, bestAward: 10, bestSeconds: 6, progress: 0.3 }))
      .toEqual({ ...createPurgeDividend(1), shortest: 5, bestAward: 10, bestSeconds: 6, progress: 0.3, cycleSeconds: null })
  })
})
