import { describe, expect, it } from 'vitest'
import { applyOfflineProgress, createInitialGameState, enterChallenge, eraGame, getAutoPurgeAttemptRate, getPurgeGoalBits, purgeGame, restartPurge, tickGame } from './engine'
import { ERA_ELIGIBILITY_PP, HARD_REFRESH_INTERVAL_SECONDS, MONEY_ID, PURGE_THRESHOLD } from './layers'
import { getRecentPrestiges } from './prestigeHistory'
import { getStatsSections } from './stats'
import { loadGameState, saveGameState } from './storage'

const purge = (state, seconds) => purgeGame({
  ...state,
  resources: { ...state.resources, [MONEY_ID]: getPurgeGoalBits(state) },
  purge: { ...state.purge, cycleSeconds: seconds },
})
const reboot = (state, activePlaySeconds) => eraGame({
  ...state, activePlaySeconds, purge: { ...state.purge, points: ERA_ELIGIBILITY_PP },
})

const recentSection = state => getStatsSections(state).find(section => section.id === 'recentPrestiges')

describe('recent Prestige durations', () => {
  it('keeps only ten completed Purges and Reboots, newest first, across reload', () => {
    let state = createInitialGameState()
    for (let n = 1; n <= 11; n++) state = purge(state, n * 60)
    state = reboot(state, 3600)
    state = purge(state, 90)
    saveGameState(state)
    const loaded = loadGameState()
    const records = getRecentPrestiges(loaded)
    expect(records).toHaveLength(10)
    expect(records.slice(0, 3)).toEqual([
      { kind: 'purge', number: 12, seconds: 90 },
      { kind: 'reboot', number: 1, seconds: 3600 },
      { kind: 'purge', number: 11, seconds: 660 },
    ])
    expect(records.at(-1)).toEqual({ kind: 'purge', number: 4, seconds: 240 })
    expect(recentSection(loaded).stats.slice(0, 3).map(({ label, value }) => [label, value])).toEqual([
      ['Purge #12', '1m 30s'],
      ['Reboot #1', '1h 0m'],
      ['Purge #11', '11m 0s'],
    ])
    expect(getRecentPrestiges(reboot(loaded, 3690))[0]).toEqual({ kind: 'reboot', number: 2, seconds: 90 })
  })

  it.each([false, true])('includes the final Auto-Purge tick (offline: %s)', offline => {
    const fresh = createInitialGameState()
    const state = {
      ...fresh,
      intro: { ...fresh.intro, mainGameUnlocked: true },
      resources: { ...fresh.resources, [MONEY_ID]: PURGE_THRESHOLD },
      purge: { ...fresh.purge, count: 20, cycleSeconds: 59 },
      autoPurge: 100,
      autoPurgeEnabled: true,
      autoPurgeAttemptBudget: 1,
    }
    const next = offline ? applyOfflineProgress(1)(state) : tickGame(1)(state)
    expect(getRecentPrestiges(next)[0]).toEqual({ kind: 'purge', number: 21, seconds: 60 })
    expect(next.purge.cycleSeconds).toBe(0)
  })

  it('includes earlier segments when Auto-Purge wins a challenge across a tick boundary', () => {
    const fresh = createInitialGameState()
    const beforeBoundary = HARD_REFRESH_INTERVAL_SECONDS - 0.2
    const state = {
      ...fresh,
      intro: { ...fresh.intro, mainGameUnlocked: true },
      autoPurge: 1,
      purge: { ...fresh.purge, count: 30, cycleSeconds: beforeBoundary },
      challenges: { ...fresh.challenges, active: 'F5', activeSeconds: beforeBoundary },
    }
    state.resources[MONEY_ID] = getPurgeGoalBits(state)
    state.autoPurgeAttemptBudget = 1 - getAutoPurgeAttemptRate(state) * 0.6
    const after = tickGame(1)(state)
    expect(after.challenges.active).toBeNull()
    expect(getRecentPrestiges(after)[0]).toMatchObject({ kind: 'purge', number: 31 })
    expect(getRecentPrestiges(after)[0].seconds).toBeCloseTo(beforeBoundary + 1)
    expect(getRecentPrestiges(after)[0].seconds).toBe(after.challenges.bestSeconds.F5)
  })

  it('keeps legacy entries without inventing durations and only logs awarded challenge runs', () => {
    const fresh = createInitialGameState()
    expect(recentSection(fresh)).toBeUndefined()
    const legacy = {
      ...fresh,
      intro: { ...fresh.intro, mainGameUnlocked: true },
      purge: { ...fresh.purge, count: 30 },
      autobuyers: { ...fresh.autobuyers, tier01: 1 },
      prestigeMuseum: { history: [{ id: 'legacy', purgeNumber: 30, at: 123 }], pinnedIds: ['legacy'] },
    }
    expect(recentSection(legacy).stats[0]).toMatchObject({ label: 'Purge #30', value: 'Not recorded' })
    const challenge = enterChallenge('F1')(legacy)
    expect(challenge.challenges.active).toBe('F1')
    expect(getRecentPrestiges(restartPurge(challenge))).toEqual(getRecentPrestiges(legacy))
    const firstWin = purge({ ...challenge, challenges: { ...challenge.challenges, activeSeconds: 321 } }, 321)
    expect(getRecentPrestiges(firstWin)[0]).toEqual({ kind: 'purge', number: 31, seconds: 321 })
    expect(getRecentPrestiges(purge(enterChallenge('F1')(firstWin), 500))).toEqual(getRecentPrestiges(firstWin))
    expect(firstWin.prestigeMuseum.pinnedIds).toContain('legacy')
  })
})
