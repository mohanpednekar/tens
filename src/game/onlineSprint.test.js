import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { canStartOnlineSprint, reduceOnlineSprint } from './onlineSprint'
import { getPeriodId } from './dailyChallenges'
import { createInitialGameState } from './engine'
import { DAILY_CHALLENGES_FEATURE } from './layers'

const confirmed = Date.UTC(2026, 10, 14, 12)
const base = () => ({ ...createInitialGameState(),
  purge: { ...createInitialGameState().purge, count: 1 } })
const start = { type: 'start', formatId: '10m', expectedPeriod: '2026-11-14', viewed: '10m' }

beforeEach(() => { DAILY_CHALLENGES_FEATURE.enabled = true })
afterEach(() => { DAILY_CHALLENGES_FEATURE.enabled = false; vi.restoreAllMocks() })

describe('canonical UTC Sprint operations', () => {
  it('starts the actual seeded run from confirmed server time, even with a skewed device', () => {
    vi.spyOn(Date, 'now').mockReturnValue(Date.UTC(2040, 1, 2))
    const state = reduceOnlineSprint(start, confirmed)(base())
    expect(state.daily.runs['10m'].startedAt).toBe(confirmed)
    expect(state.daily.runs['10m'].def.dateId).toBe(start.expectedPeriod)
    expect(reduceOnlineSprint(start, confirmed)(state).daily.runs['10m'].startedAt).toBe(confirmed)
  })

  it('rejects a stale displayed period and the final seconds before a new period', () => {
    const state = base(), cutoff = Date.UTC(2026, 10, 15) - 1000
    expect(canStartOnlineSprint('10m', cutoff, getPeriodId('10m', cutoff))).toBe(false)
    expect(reduceOnlineSprint(start, cutoff)(state)).toBe(state)
    expect(reduceOnlineSprint(start, cutoff + 2000)(state)).toBe(state)
    const next = reduceOnlineSprint({ ...start, expectedPeriod: '2026-11-15' }, cutoff + 2000)(state)
    expect(next.daily.runs['10m'].def.dateId).toBe('2026-11-15')
  })

  it('does not restart an older run using a newer period or a changed device clock', () => {
    const old = reduceOnlineSprint(start, confirmed)(base())
    const oldRun = old.daily.runs['10m']
    const nextDay = Date.UTC(2026, 10, 15, 12)
    const same = reduceOnlineSprint({ type: 'restart', formatId: '10m', expectedPeriod: '2026-11-14' }, nextDay)(old)
    expect(same.daily.runs['10m']).toEqual(oldRun)
    const settled = reduceOnlineSprint({ type: 'restart', formatId: '10m', expectedPeriod: '2026-11-15' }, nextDay)(old)
    // The old attempt is caught up/settled, never silently replaced by a new paid attempt.
    expect(settled.daily.runs['10m']?.startedAt).not.toBe(nextDay)
  })
})
