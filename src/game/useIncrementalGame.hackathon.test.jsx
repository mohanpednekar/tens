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

  afterEach(() => { syncTime.mockReset() })

  const tickSeconds = seconds => {
    for (let elapsed = 0; elapsed < seconds * 1000; elapsed += TICK_RATE_MS) act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })
  }

  it('runs the Hackathon clock only on host time from a session sync', async () => {
    vi.setSystemTime(NOW + 86400000)
    let resolveSync
    syncTime.mockReturnValueOnce(new Promise(resolve => { resolveSync = resolve }))
    const { result, unmount } = renderHook(() => useIncrementalGame())
    tickSeconds(1)
    expect(syncTime).toHaveBeenCalledTimes(1)
    expect(result.current.state.hackathon.joinedWeek).toBeNull()
    expect(result.current.state.hackathon.seenDay).toBeNull()
    await act(async () => { resolveSync({ ok: true, offsetMs: -86400000, serverNowMs: NOW }) })
    tickSeconds(1)
    expect(result.current.state.hackathon.seenDay).toBe('2026-11-14')
    syncTime.mockResolvedValueOnce({ ok: true, offsetMs: -86400000, serverNowMs: NOW })
    await act(async () => { await result.current.actions.hackathonStart() })
    expect(result.current.state.hackathon.run).toMatchObject({ problemId: '2026-11-14' })
    unmount()
    vi.useRealTimers()
  })

  it('retries a failed session sync after a minute', async () => {
    syncTime.mockResolvedValue({ ok: false, reason: 'offline' })
    const { result, unmount } = renderHook(() => useIncrementalGame())
    await act(async () => { vi.advanceTimersByTime(1000) })
    expect(syncTime).toHaveBeenCalledTimes(1)
    tickSeconds(30)
    expect(syncTime).toHaveBeenCalledTimes(1)
    tickSeconds(31)
    expect(syncTime).toHaveBeenCalledTimes(2)
    expect(result.current.state.hackathon.joinedWeek).toBeNull()
    unmount()
    vi.useRealTimers()
  })

  it('drops a start whose save was switched while it synced', async () => {
    localStorage.setItem('tens_saves_meta', JSON.stringify({ supporterUnlocked: true }))
    const { result, unmount } = renderHook(() => useIncrementalGame())
    let resolveSync
    syncTime.mockReturnValueOnce(new Promise(resolve => { resolveSync = resolve }))
    let pending
    act(() => { pending = result.current.actions.hackathonStart() })
    act(() => { expect(result.current.switchSaveSlot('1').ok).toBe(true) })
    let outcome
    await act(async () => {
      resolveSync({ ok: true, offsetMs: 0, serverNowMs: NOW })
      outcome = await pending
    })
    expect(outcome).toEqual({ ok: false, reason: 'save_changed' })
    expect(result.current.state.hackathon.run).toBeNull()
    unmount()
    vi.useRealTimers()
  })

  it('joins on the clock, syncs before a start, plays and finishes a problem run', async () => {
    syncTime.mockResolvedValueOnce({ ok: true, offsetMs: 0, serverNowMs: NOW })
    const { result, unmount } = renderHook(() => useIncrementalGame())
    await act(async () => { vi.advanceTimersByTime(1000) })
    tickSeconds(1)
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
