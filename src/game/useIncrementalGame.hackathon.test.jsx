import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createInitialGameState } from './engine'
import { HACKATHON_FEATURE, TICK_RATE_MS } from './layers'
import { saveGameState } from './storage'
import { useIncrementalGame } from './useIncrementalGame'
import { syncTime } from 'services/timeSync'

vi.mock('services/timeSync', () => ({ syncTime: vi.fn() }))

const NOW = Date.parse('2026-11-14T12:00:00Z')

describe('useIncrementalGame Hackathon wiring', () => {
  beforeEach(() => {
    localStorage.clear()
    HACKATHON_FEATURE.enabled = true
    vi.useFakeTimers()
    vi.setSystemTime(NOW)
    const fresh = createInitialGameState()
    saveGameState({ ...fresh, intro: { ...fresh.intro, mainGameUnlocked: true }, purge: { ...fresh.purge, count: 1 } })
  })
  afterEach(() => { HACKATHON_FEATURE.enabled = false })

  it('joins on the clock, syncs before a start, plays and finishes a problem run', async () => {
    const { result, unmount } = renderHook(() => useIncrementalGame())
    for (let elapsed = 0; elapsed < 1000; elapsed += TICK_RATE_MS) act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })
    expect(result.current.state.hackathon.joinedWeek).toBe('2026-W46')
    syncTime.mockResolvedValueOnce({ ok: false, reason: 'offline' })
    let outcome
    await act(async () => { outcome = await result.current.actions.hackathonStart() })
    expect(outcome).toEqual({ ok: false, reason: 'offline' })
    expect(result.current.state.hackathon.run).toBeNull()
    syncTime.mockResolvedValueOnce({ ok: true, offsetMs: 2000, serverNowMs: NOW + 2000 })
    await act(async () => { await result.current.actions.hackathonStart() })
    expect(result.current.state.hackathon.run).toMatchObject({ problemId: '2026-11-14', practice: false })
    expect(result.current.state.hackathon.clock).toEqual({ offsetMs: 2000, syncedAt: null })
    const before = result.current.state.hackathon.run.game
    act(() => result.current.actions.hackathonPlay('buyTier', 'tier01'))
    expect(result.current.state.hackathon.run.game).not.toBe(before)
    act(() => result.current.actions.hackathonFinish())
    expect(result.current.state.hackathon.run).toBeNull()
    expect(result.current.state.hackathon.problems['2026-11-14'].attempts).toBe(1)
    unmount()
    vi.useRealTimers()
  })
})
