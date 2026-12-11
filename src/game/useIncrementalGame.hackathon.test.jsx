import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createInitialGameState } from './engine'
import { recordHackathonTimeSync, startHackathonRun } from './hackathon'
import { HACKATHON_FEATURE, TICK_RATE_MS } from './layers'
import { saveGameState, setActiveSaveSlot } from './storage'
import { useIncrementalGame } from './useIncrementalGame'
import { syncTime } from 'services/timeSync'
import { ensureArenaAccount, reportHackathon } from 'services/gameServices'

const platform = vi.hoisted(() => ({ native: true }))
vi.mock('services/config', async importOriginal => ({
  ...await importOriginal(),
  get MULTIPLAYER_PLATFORM_SUPPORTED() { return platform.native },
}))

vi.mock('services/timeSync', () => ({ syncTime: vi.fn() }))
vi.mock('services/gameServices', () => ({ reportHackathon: vi.fn().mockResolvedValue({}), ensureArenaAccount: vi.fn().mockResolvedValue(true) }))

const NOW = Date.parse('2026-11-14T12:00:00Z')
const DAY_MS = 86400000

const saveEligible = () => {
  const fresh = createInitialGameState()
  saveGameState({ ...fresh, intro: { ...fresh.intro, mainGameUnlocked: true }, purge: { ...fresh.purge, count: 1 } })
}

// One TICK_RATE_MS step per act; async so a resolved sync promise settles inside it.
const tick = async (steps = 1) => {
  for (let step = 0; step < steps; step += 1) await act(async () => { vi.advanceTimersByTime(TICK_RATE_MS) })
}
const tickSeconds = seconds => tick(Math.round((seconds * 1000) / TICK_RATE_MS))

describe('useIncrementalGame Hackathon wiring', () => {
  let hook
  const render = () => {
    hook = renderHook(() => useIncrementalGame())
    return hook.result
  }

  beforeEach(() => {
    localStorage.clear()
    platform.native = true
    HACKATHON_FEATURE.enabled = true
    vi.useFakeTimers()
    vi.setSystemTime(NOW)
    saveEligible()
  })
  afterEach(() => {
    hook?.unmount()
    hook = null
    vi.useRealTimers()
    syncTime.mockReset()
    reportHackathon.mockReset()
    reportHackathon.mockResolvedValue({})
    ensureArenaAccount.mockReset()
    ensureArenaAccount.mockResolvedValue(true)
    HACKATHON_FEATURE.enabled = false
  })

  it.each([false, true])('blocks every Hackathon entry point on web (Dev Mode: %s) and leaves Sprints available', async dev => {
    platform.native = false
    syncTime.mockResolvedValue({ ok: true, offsetMs: 0, serverNowMs: NOW })
    const fresh = createInitialGameState()
    const eligible = { ...fresh, intro: { ...fresh.intro, mainGameUnlocked: true }, purge: { ...fresh.purge, count: 1 } }
    const started = startHackathonRun(NOW)(recordHackathonTimeSync(0, NOW)(eligible))
    expect(started.hackathon.run).not.toBeNull()
    saveGameState(started)
    const result = render()
    if (dev) {
      act(() => result.current.toggleDevMode())
      act(() => result.current.setDevState(() => started))
    }
    expect(result.current.devModeActive).toBe(dev)
    const before = result.current.state.hackathon

    let outcome
    await act(async () => {
      outcome = await result.current.actions.hackathonStart({ practice: true })
      result.current.actions.hackathonPlay('buyTier', 'tier01')
      result.current.actions.hackathonFinish()
    })
    expect(outcome).toEqual({ ok: false, reason: 'platform_unavailable' })
    await tickSeconds(2)
    expect(result.current.state.hackathon).toEqual(before)
    expect(syncTime).not.toHaveBeenCalled()
    expect(ensureArenaAccount).not.toHaveBeenCalled()
    expect(reportHackathon).not.toHaveBeenCalled()

    act(() => result.current.actions.dailyStart('10m'))
    const sprint = result.current.state.daily.runs['10m']
    expect(sprint).toBeTruthy()
    await tickSeconds(2)
    expect(result.current.state.daily.runs['10m'].lastTickAt).toBeGreaterThan(sprint.lastTickAt)
  })

  it('does not resume or report a retained run while the feature is off', async () => {
    const fresh = createInitialGameState()
    const eligible = { ...fresh, intro: { ...fresh.intro, mainGameUnlocked: true }, purge: { ...fresh.purge, count: 1 } }
    const started = startHackathonRun(NOW)(recordHackathonTimeSync(0, NOW)(eligible))
    expect(started.hackathon.run).not.toBeNull()
    saveGameState(started)
    HACKATHON_FEATURE.enabled = false
    const result = render()
    const before = result.current.state.hackathon

    let outcome
    await act(async () => { outcome = await result.current.actions.hackathonStart() })
    expect(outcome).toEqual({ ok: false, reason: 'feature_unavailable' })
    await tickSeconds(2)
    expect(result.current.state.hackathon).toEqual(before)
    expect(syncTime).not.toHaveBeenCalled()
    expect(ensureArenaAccount).not.toHaveBeenCalled()
    expect(reportHackathon).not.toHaveBeenCalled()
  })

  it('needs a game-center account to start, before syncing', async () => {
    syncTime.mockResolvedValue({ ok: true, offsetMs: 0, serverNowMs: NOW })
    const result = render()
    await tickSeconds(1)
    const syncs = syncTime.mock.calls.length
    ensureArenaAccount.mockResolvedValueOnce(false)
    let outcome
    await act(async () => { outcome = await result.current.actions.hackathonStart() })
    expect(outcome).toEqual({ ok: false, reason: 'account_required' })
    expect(syncTime).toHaveBeenCalledTimes(syncs)
    expect(result.current.state.hackathon.run).toBeNull()
    await act(async () => { outcome = await result.current.actions.hackathonStart() })
    expect(outcome.ok).toBe(true)
    expect(result.current.state.hackathon.run).toMatchObject({ problemId: '2026-11-14' })
  })

  it('requires the native provider account even in eligible Dev Mode', async () => {
    syncTime.mockResolvedValue({ ok: true, offsetMs: 0, serverNowMs: NOW })
    ensureArenaAccount.mockResolvedValue(false)
    const result = render()
    await tickSeconds(1)
    const real = result.current.state
    act(() => result.current.toggleDevMode())
    act(() => result.current.setDevState(() => real))
    await tickSeconds(1)
    let outcome
    await act(async () => { outcome = await result.current.actions.hackathonStart() })
    expect(outcome).toEqual({ ok: false, reason: 'account_required' })
    expect(ensureArenaAccount).toHaveBeenCalledTimes(1)
    ensureArenaAccount.mockResolvedValue(true)
    await act(async () => { outcome = await result.current.actions.hackathonStart() })
    expect(outcome.ok).toBe(true)
    act(() => result.current.toggleDevMode())
  })

  it('runs the Hackathon clock only on host time from a session sync', async () => {
    vi.setSystemTime(NOW + DAY_MS)
    let resolveSync
    syncTime.mockReturnValueOnce(new Promise(resolve => { resolveSync = resolve }))
    const result = render()
    await tickSeconds(1)
    expect(syncTime).toHaveBeenCalledTimes(1)
    expect(result.current.state.hackathon.joinedWeek).toBeNull()
    expect(result.current.state.hackathon.seenDay).toBeNull()
    await act(async () => { resolveSync({ ok: true, offsetMs: -DAY_MS, serverNowMs: NOW }) })
    await tickSeconds(1)
    expect(result.current.state.hackathon.seenDay).toBe('2026-11-14')
    syncTime.mockResolvedValueOnce({ ok: true, offsetMs: -DAY_MS, serverNowMs: NOW })
    await act(async () => { await result.current.actions.hackathonStart() })
    expect(result.current.state.hackathon.run).toMatchObject({ problemId: '2026-11-14' })
  })

  it('re-syncs after a device-clock jump instead of ticking on the old offset', async () => {
    syncTime.mockResolvedValueOnce({ ok: true, offsetMs: 0, serverNowMs: NOW })
    const result = render()
    await tickSeconds(2)
    expect(result.current.state.hackathon.seenDay).toBe('2026-11-14')
    let resolveSync
    syncTime.mockReturnValueOnce(new Promise(resolve => { resolveSync = resolve }))
    vi.setSystemTime(Date.now() + DAY_MS)
    await tickSeconds(2)
    expect(syncTime).toHaveBeenCalledTimes(2)
    expect(result.current.state.hackathon.seenDay).toBe('2026-11-14')
    await act(async () => { resolveSync({ ok: true, offsetMs: -DAY_MS, serverNowMs: Date.now() - DAY_MS }) })
    await tickSeconds(1)
    expect(result.current.state.hackathon.seenDay).toBe('2026-11-14')
  })

  it('retries a failed session sync after a minute', async () => {
    syncTime.mockResolvedValue({ ok: false, reason: 'offline' })
    const result = render()
    await tickSeconds(1)
    expect(syncTime).toHaveBeenCalledTimes(1)
    await tickSeconds(30)
    expect(syncTime).toHaveBeenCalledTimes(1)
    await tickSeconds(31)
    expect(syncTime).toHaveBeenCalledTimes(2)
    expect(result.current.state.hackathon.joinedWeek).toBeNull()
  })

  it('drops a start whose save was switched while it synced', async () => {
    localStorage.setItem('tens_saves_meta', JSON.stringify({ supporterUnlocked: true }))
    setActiveSaveSlot(1)
    saveEligible()
    setActiveSaveSlot(0)
    syncTime.mockResolvedValueOnce({ ok: true, offsetMs: 0, serverNowMs: NOW })
    const result = render()
    await tickSeconds(1)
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
    expect(result.current.state.hackathon.problems).toEqual({})
  })

  it('drops a start whose save was replaced (import) while it synced', async () => {
    syncTime.mockResolvedValueOnce({ ok: true, offsetMs: 0, serverNowMs: NOW })
    const result = render()
    await tickSeconds(1)
    let resolveSync
    syncTime.mockReturnValueOnce(new Promise(resolve => { resolveSync = resolve }))
    let pending
    act(() => { pending = result.current.actions.hackathonStart() })
    act(() => { result.current.applyCloudSave(JSON.stringify(result.current.state)) })
    let outcome
    await act(async () => {
      resolveSync({ ok: true, offsetMs: 0, serverNowMs: NOW })
      outcome = await pending
    })
    expect(outcome).toEqual({ ok: false, reason: 'save_changed' })
    expect(result.current.state.hackathon.run).toBeNull()
  })

  it('joins on the clock, syncs before a start, plays and finishes a problem run', async () => {
    syncTime.mockResolvedValueOnce({ ok: true, offsetMs: 0, serverNowMs: NOW })
    const result = render()
    await tickSeconds(2)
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
    expect(reportHackathon).toHaveBeenLastCalledWith({
      weekId: '2026-W46', weekPoints: result.current.state.hackathon.problems['2026-11-14'].bestPoints, level: 0,
    })
  })

  it('never reports from a Sandbox fork or Dev Mode', async () => {
    syncTime.mockResolvedValue({ ok: true, offsetMs: 0, serverNowMs: NOW })
    const result = render()
    await tickSeconds(2)
    expect(reportHackathon).toHaveBeenCalled()
    const playOnce = async () => {
      await act(async () => { await result.current.actions.hackathonStart() })
      act(() => result.current.actions.hackathonFinish())
    }
    reportHackathon.mockClear()
    await act(async () => { expect(await result.current.changeSandbox('fork')).toEqual({ ok: true }) })
    expect(result.current.sandboxActive).toBe(true)
    await playOnce()
    expect(result.current.state.hackathon.problems['2026-11-14'].attempts).toBe(1)
    await tickSeconds(1)
    expect(reportHackathon).not.toHaveBeenCalled()
    await act(async () => { expect((await result.current.changeSandbox('exit')).ok).toBe(true) })
    await tickSeconds(1)
    reportHackathon.mockClear()
    const real = result.current.state
    act(() => result.current.toggleDevMode())
    expect(result.current.devModeActive).toBe(true)
    act(() => result.current.setDevState(() => ({ ...real, hackathon: { ...real.hackathon, level: 5 } })))
    expect(result.current.state.hackathon.joinedAt).not.toBeNull()
    await tickSeconds(1)
    expect(reportHackathon).not.toHaveBeenCalled()
    act(() => result.current.toggleDevMode())
    await tickSeconds(1)
    expect(reportHackathon).toHaveBeenCalled()
  })

  it('retries a failed game-center report each minute without a score change', async () => {
    syncTime.mockResolvedValue({ ok: true, offsetMs: 0, serverNowMs: NOW })
    reportHackathon.mockResolvedValue({ week: 'skipped', level: 'failed' })
    render()
    await tickSeconds(2)
    const first = reportHackathon.mock.calls.length
    expect(first).toBeGreaterThan(0)
    reportHackathon.mockResolvedValue({ week: 'skipped', level: 'sent' })
    await tickSeconds(61)
    expect(reportHackathon.mock.calls.length).toBe(first + 1)
    await tickSeconds(61)
    expect(reportHackathon.mock.calls.length).toBe(first + 1)
  })

  it('reports nothing to the game centers before a session sync', async () => {
    syncTime.mockResolvedValue({ ok: false, reason: 'offline' })
    render()
    await tickSeconds(3)
    expect(reportHackathon).not.toHaveBeenCalled()
  })
})
