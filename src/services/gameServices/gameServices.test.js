import { describe, expect, it, vi } from 'vitest'
import { createGameServices, ensureArenaAccount, reportHackathon, showHackathonLeaderboard, toLeaderboardScore } from './index'

const boards = { hackathonWeek: { ios: 'gc.week', android: 'pg.week' }, hackathonLevel: { ios: 'gc.level', android: undefined } }

const fakeAdapter = (overrides = {}) => ({
  platform: 'ios',
  signIn: vi.fn().mockResolvedValue({ signedIn: true }),
  submitScore: vi.fn().mockResolvedValue(undefined),
  showLeaderboard: vi.fn().mockResolvedValue(undefined),
  ...overrides,
})

const servicesWith = (adapter, leaderboards = boards) => createGameServices({ load: () => Promise.resolve(adapter), leaderboards })

describe('game services', () => {
  it('is a no-op when the build has no game services', async () => {
    expect(await reportHackathon({ weekId: '2026-W49', weekPoints: 120, level: 3 })).toEqual({ week: 'skipped', level: 'skipped' })
    expect(await showHackathonLeaderboard()).toBe(false)
    expect(await ensureArenaAccount()).toBe(false)
  })

  it('has an Arena account only once signed in, asking again after a failed sign-in', async () => {
    const adapter = fakeAdapter({ signIn: vi.fn().mockResolvedValueOnce({ signedIn: false }).mockResolvedValue({ signedIn: true }) })
    const services = servicesWith(adapter)
    expect(await services.ensureArenaAccount()).toBe(false)
    expect(await services.ensureArenaAccount()).toBe(true)
    expect(await services.ensureArenaAccount()).toBe(true)
    expect(adapter.signIn).toHaveBeenCalledTimes(2)
  })

  it('scales points to an integer score', () => {
    expect(toLeaderboardScore(123.456)).toBe(12346)
    expect(toLeaderboardScore(0)).toBe(0)
    expect(toLeaderboardScore(NaN)).toBe(0)
  })

  it('signs in once and submits the week and level only when they change', async () => {
    const adapter = fakeAdapter()
    const services = servicesWith(adapter)
    expect(await services.reportHackathon({ weekId: '2026-W49', weekPoints: 120, level: 3 })).toEqual({ week: 'sent', level: 'sent' })
    expect(adapter.submitScore).toHaveBeenCalledWith('gc.week', 12000)
    expect(adapter.submitScore).toHaveBeenCalledWith('gc.level', 3)
    expect(await services.reportHackathon({ weekId: '2026-W49', weekPoints: 120, level: 3 })).toEqual({ week: 'skipped', level: 'skipped' })
    expect(await services.reportHackathon({ weekId: '2026-W49', weekPoints: 150.5, level: 3 })).toEqual({ week: 'sent', level: 'skipped' })
    expect(adapter.submitScore).toHaveBeenLastCalledWith('gc.week', 15050)
    expect(adapter.signIn).toHaveBeenCalledTimes(1)
  })

  it('skips an empty week and a board with no id on this platform', async () => {
    const adapter = fakeAdapter({ platform: 'android' })
    const services = servicesWith(adapter)
    expect(await services.reportHackathon({ weekId: '2026-W49', weekPoints: 0, level: 2 })).toEqual({ week: 'skipped', level: 'skipped' })
    expect(adapter.submitScore).not.toHaveBeenCalled()
  })

  it('retries sign-in and submission after a failure', async () => {
    const adapter = fakeAdapter({ signIn: vi.fn().mockResolvedValueOnce({ signedIn: false }).mockResolvedValue({ signedIn: true }) })
    const services = servicesWith(adapter)
    expect(await services.reportHackathon({ weekId: '2026-W49', weekPoints: 10, level: 1 })).toEqual({ week: 'failed', level: 'failed' })
    adapter.submitScore.mockRejectedValueOnce(new Error('network'))
    const second = await services.reportHackathon({ weekId: '2026-W49', weekPoints: 10, level: 1 })
    expect(Object.values(second).sort()).toEqual(['failed', 'sent'])
    const third = await services.reportHackathon({ weekId: '2026-W49', weekPoints: 10, level: 1 })
    expect(third.week).toBe(second.week === 'failed' ? 'sent' : 'skipped')
    expect(third.level).toBe(second.level === 'failed' ? 'sent' : 'skipped')
  })

  it('opens the weekly board after signing in', async () => {
    const adapter = fakeAdapter()
    expect(await servicesWith(adapter).showHackathonLeaderboard()).toBe(true)
    expect(adapter.showLeaderboard).toHaveBeenCalledWith('gc.week')
    expect(await servicesWith(fakeAdapter({ showLeaderboard: vi.fn().mockRejectedValue(new Error('x')) })).showHackathonLeaderboard()).toBe(false)
  })

  it('gives up on a sign-in that never settles and asks again next time', async () => {
    vi.useFakeTimers()
    try {
      const adapter = fakeAdapter({ signIn: vi.fn().mockReturnValueOnce(new Promise(() => {})).mockResolvedValue({ signedIn: true }) })
      const services = createGameServices({ load: () => Promise.resolve(adapter), leaderboards: boards, signInTimeoutMs: 1000 })
      const pending = services.ensureArenaAccount()
      await vi.advanceTimersByTimeAsync(1000)
      expect(await pending).toBe(false)
      expect(await services.ensureArenaAccount()).toBe(true)
    } finally {
      vi.useRealTimers()
    }
  })

  it('survives a plugin that fails to load', async () => {
    const services = createGameServices({ load: () => Promise.reject(new Error('missing')), leaderboards: boards })
    expect(await services.reportHackathon({ weekId: '2026-W49', weekPoints: 10, level: 1 })).toEqual({ week: 'skipped', level: 'skipped' })
  })
})
