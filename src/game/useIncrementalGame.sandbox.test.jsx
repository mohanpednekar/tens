import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getAvailableFactoryChallengeIds } from './challengeUi'
import { createInitialGameState } from './engine'
import { MONEY_ID, PURGE_THRESHOLD, TICK_RATE_MS } from './layers'
import { loadSandbox, SANDBOX_RETURN_WINDOW_MS } from './sandboxStorage'
import { importSaveJson, loadBuyMaxPreference, loadBuyUnitPreference, loadGameState, redeemSupporterUnlockCode, saveGameState, serializeSaveForExport } from './storage'
import { useIncrementalGame } from './useIncrementalGame'

describe('web Sandbox', () => {
  beforeEach(() => {
    localStorage.clear()
    const state = createInitialGameState()
    saveGameState({ ...state, resources: { ...state.resources, base: 1234 } })
  })

  const switchMode = async (hook, action) => {
    let response
    await act(async () => { response = await hook.result.current.changeSandbox(action) })
    return response
  }

  it('forks, plays and resumes separately from the regular save across reloads', async () => {
    const first = renderHook(useIncrementalGame)
    expect(await switchMode(first, 'fork')).toEqual({ ok: true })
    expect(first.result.current.sandboxActive).toBe(true)
    expect(first.result.current.state.resources.base).toBe(1234)

    act(() => first.result.current.resetGame())
    act(() => first.result.current.actions.tapIntroBit())
    const sandboxBits = first.result.current.state.resources.base
    expect(sandboxBits).not.toBe(1234)
    expect(first.result.current.exportSaveJson()).toBeNull()
    expect(first.result.current.prepareManualBackup()).toBeNull()
    expect(first.result.current.applyCloudSave('{"resources":{"base":9999}}').ok).toBe(false)
    expect(first.result.current.eraseAllSaveProgress().ok).toBe(false)
    expect(loadGameState().resources.base).toBe(1234)
    expect(await switchMode(first, 'exit')).toEqual({ ok: true })
    expect(first.result.current.state.resources.base).toBe(1234)
    first.unmount()

    const second = renderHook(useIncrementalGame)
    expect(second.result.current.sandboxActive).toBe(false)
    expect(await switchMode(second, 'resume')).toEqual({ ok: true })
    expect(second.result.current.state.resources.base).toBe(sandboxBits)
    expect(loadGameState().resources.base).toBe(1234)
    second.unmount()
  })

  it('rejects portable restore outside Sandbox or without the web unlock', async () => {
    const hook = renderHook(useIncrementalGame)
    const backup = serializeSaveForExport(createInitialGameState())
    expect(await hook.result.current.restoreSandboxBackup(backup)).toEqual({ ok: false, reason: 'sandbox_inactive' })
    expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
    expect(await hook.result.current.restoreSandboxBackup(backup)).toEqual({ ok: false, reason: 'purchase_required' })
    expect((await loadSandbox('0')).state.resources.base).toBe(1234)
    expect(loadGameState().resources.base).toBe(1234)
    hook.unmount()
  })

  it('replaces only the open Sandbox, persists it, and still cannot export Sandbox progress', async () => {
    redeemSupporterUnlockCode('TENS-SUPPORT')
    const initial = createInitialGameState()
    const backup = serializeSaveForExport({ ...initial, resources: { ...initial.resources, base: 9876 } })
    const hook = renderHook(useIncrementalGame)
    expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
    const { sandboxId } = await loadSandbox('0')
    await act(async () => {
      expect(await hook.result.current.restoreSandboxBackup('not json')).toEqual({ ok: false, reason: 'invalid_json' })
      expect(await hook.result.current.restoreSandboxBackup(backup)).toEqual({ ok: true })
    })
    expect(hook.result.current.state.resources.base).toBe(9876)
    expect((await loadSandbox('0')).sandboxId).toBe(sandboxId)
    expect((await loadSandbox('0')).state.resources.base).toBe(9876)
    expect(hook.result.current.exportSaveJson()).toBeNull()
    expect(loadGameState().resources.base).toBe(1234)
    expect(await switchMode(hook, 'exit')).toEqual({ ok: true })
    expect(hook.result.current.state.resources.base).toBe(1234)
    expect(await switchMode(hook, 'resume')).toEqual({ ok: true })
    expect(hook.result.current.state.resources.base).toBe(9876)
    hook.unmount()
  })

  it('replaces a sandbox with a fresh fork and refuses to import its storage record', async () => {
    const hook = renderHook(useIncrementalGame)
    expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
    const first = await loadSandbox('0')
    expect(await switchMode(hook, 'exit')).toEqual({ ok: true })

    const raw = localStorage.getItem('tens_player_sandbox_0')
    expect(importSaveJson(raw).ok).toBe(false)
    expect(importSaveJson(JSON.stringify(JSON.parse(raw).state)).ok).toBe(false)

    act(() => hook.result.current.resetGame())
    expect(await switchMode(hook, 'fork')).toEqual({ ok: false, reason: 'sandbox_exists' })
    expect(await switchMode(hook, 'replace')).toEqual({ ok: true })
    const second = await loadSandbox('0')
    expect(second.sandboxId).not.toBe(first.sandboxId)
    expect(second.state.resources.base).toBe(hook.result.current.state.resources.base)
    hook.unmount()
  })

  it('keeps the original producing at normal speed while Sandbox is visible', async () => {
    vi.useFakeTimers()
    const initial = createInitialGameState()
    saveGameState({ ...initial, intro: { ...initial.intro, mainGameUnlocked: true }, owned: { ...initial.owned, tier01: 5 } })
    const hook = renderHook(useIncrementalGame)
    try {
      const original = hook.result.current.state
      expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
      act(() => hook.result.current.resetGame())
      for (let i = 0; i < 20; i += 1) act(() => vi.advanceTimersByTime(TICK_RATE_MS))
      const background = loadGameState()
      expect(background.resources.base).toBeGreaterThan(original.resources.base)
      expect(background.activePlaySeconds).toBe(original.activePlaySeconds)
      expect(hook.result.current.state.owned.tier01).toBe(0)
      expect(await switchMode(hook, 'exit')).toEqual({ ok: true })
      expect(hook.result.current.state.resources.base).toBe(background.resources.base)
    } finally {
      hook.unmount()
      vi.useRealTimers()
    }
  })

  it('keeps the original Challenge unlock baseline while the main Factory runs in Sandbox', async () => {
    vi.useFakeTimers()
    const initial = createInitialGameState()
    saveGameState({
      ...initial,
      intro: { ...initial.intro, mainGameUnlocked: true },
      resources: { ...initial.resources, [MONEY_ID]: PURGE_THRESHOLD },
      purge: { ...initial.purge, count: 159 },
      autoPurgeAttemptBudget: 100,
    })
    const hook = renderHook(useIncrementalGame)
    try {
      expect(getAvailableFactoryChallengeIds(hook.result.current.state)).not.toContain('F23')
      expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
      act(() => vi.advanceTimersByTime(TICK_RATE_MS))
      expect(loadGameState().purge.count).toBe(160)
      expect(await switchMode(hook, 'exit')).toEqual({ ok: true })
      expect(getAvailableFactoryChallengeIds(hook.result.current.state)).toContain('F23')
      expect(hook.result.current.achievementBaseline.challengeIds).not.toContain('F23')
    } finally {
      hook.unmount()
      vi.useRealTimers()
    }
  })

  it('keeps a challenge entered in a Sandbox fork out of the real save, and the reverse (#1044)', async () => {
    const initial = createInitialGameState()
    saveGameState({
      ...initial,
      intro: { ...initial.intro, mainGameUnlocked: true },
      purge: { ...initial.purge, count: 200 },
      challenges: { ...initial.challenges, completed: { F1: true } },
    })
    const hook = renderHook(useIncrementalGame)
    try {
      const challengeId = getAvailableFactoryChallengeIds(hook.result.current.state)[0]
      expect(challengeId).toBeTruthy()
      expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
      act(() => hook.result.current.actions.enterChallenge(challengeId))
      expect(hook.result.current.state.challenges.active).toBe(challengeId)
      expect(hook.result.current.state.challenges.enteredCount).toBe(1)
      const real = loadGameState().challenges
      expect(real.active).toBeNull()
      expect(real.enteredCount).toBe(0)
      expect(real.completed).toEqual({ F1: true })

      expect(await switchMode(hook, 'exit')).toEqual({ ok: true })
      expect(hook.result.current.state.challenges.active).toBeNull()
      expect(hook.result.current.state.challenges.enteredCount).toBe(0)
      act(() => hook.result.current.actions.enterChallenge(challengeId))
      expect(hook.result.current.state.challenges.active).toBe(challengeId)

      expect(await switchMode(hook, 'resume')).toEqual({ ok: true })
      expect(hook.result.current.state.challenges.enteredCount).toBe(1)
      act(() => hook.result.current.actions.exitChallenge())
      expect(hook.result.current.state.challenges.active).toBeNull()
      expect(await switchMode(hook, 'exit')).toEqual({ ok: true })
      expect(hook.result.current.state.challenges.active).toBe(challengeId)
      expect(hook.result.current.state.challenges.enteredCount).toBe(1)
    } finally {
      hook.unmount()
    }
  })

  it('maps and resumes a separate sandbox for each unlocked player slot', async () => {
    redeemSupporterUnlockCode('TENS-SUPPORT')
    const hook = renderHook(useIncrementalGame)
    try {
      expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
      const first = await loadSandbox('0')
      expect(await switchMode(hook, 'exit')).toEqual({ ok: true })
      act(() => expect(hook.result.current.switchSaveSlot('1').ok).toBe(true))
      expect((await switchMode(hook, 'resume')).ok).toBe(false)
      expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
      expect((await loadSandbox('1')).sandboxId).not.toBe(first.sandboxId)
      expect((await loadSandbox('0')).sandboxId).toBe(first.sandboxId)
      expect((await switchMode(hook, 'exit')).ok).toBe(true)
      act(() => expect(hook.result.current.switchSaveSlot('0').ok).toBe(true))
      expect((await switchMode(hook, 'resume')).ok).toBe(true)
      expect(hook.result.current.state.resources.base).toBe(1234)
    } finally {
      hook.unmount()
    }
  })

  it('keeps Sandbox Buy mode preferences out of the regular game', async () => {
    const hook = renderHook(useIncrementalGame)
    try {
      expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
      act(() => {
        hook.result.current.setBuyMaxMode(true)
        hook.result.current.setBuyUnitMode(true)
      })
      expect(loadBuyMaxPreference()).toBe(false)
      expect(loadBuyUnitPreference()).toBe(false)
      expect(await switchMode(hook, 'exit')).toEqual({ ok: true })
      expect(hook.result.current.buyMaxMode).toBe(false)
      expect(hook.result.current.buyUnitMode).toBe(false)
      expect(await switchMode(hook, 'resume')).toEqual({ ok: true })
      expect(hook.result.current.buyMaxMode).toBe(true)
      expect(hook.result.current.buyUnitMode).toBe(true)
      expect((await loadSandbox('0')).buyUnitMode).toBe(true)
    } finally {
      hook.unmount()
    }
  })

  it('keeps the fork producing while the regular save is visible, including after relaunch', async () => {
    vi.useFakeTimers()
    const initial = createInitialGameState()
    saveGameState({ ...initial, intro: { ...initial.intro, mainGameUnlocked: true }, owned: { ...initial.owned, tier01: 5 } })
    const first = renderHook(useIncrementalGame)
    let relaunched
    try {
      expect(await switchMode(first, 'fork')).toEqual({ ok: true })
      const fork = first.result.current.state
      expect(await switchMode(first, 'exit')).toEqual({ ok: true })
      for (let i = 0; i < 20; i += 1) act(() => vi.advanceTimersByTime(TICK_RATE_MS))
      const evolved = (await loadSandbox('0')).state
      expect(evolved.resources.base).toBeGreaterThan(fork.resources.base)
      expect(evolved.activePlaySeconds).toBe(fork.activePlaySeconds)
      first.unmount()

      relaunched = renderHook(useIncrementalGame)
      await act(async () => {})
      expect(relaunched.result.current.sandboxActive).toBe(false)
      for (let i = 0; i < 20; i += 1) act(() => vi.advanceTimersByTime(TICK_RATE_MS))
      expect((await loadSandbox('0')).state.resources.base).toBeGreaterThan(evolved.resources.base)
      expect(await switchMode(relaunched, 'resume')).toEqual({ ok: true })
      expect(relaunched.result.current.state.activePlaySeconds).toBe(fork.activePlaySeconds)
    } finally {
      first.unmount()
      relaunched?.unmount()
      vi.useRealTimers()
    }
  })

  it.each([
    [SANDBOX_RETURN_WINDOW_MS, true],
    [SANDBOX_RETURN_WINDOW_MS + 1, false],
  ])('reopens the expected mode after %d ms when the app restarts', async (elapsed, sandboxExpected) => {
    vi.useFakeTimers()
    const first = renderHook(useIncrementalGame)
    let second
    try {
      expect(await switchMode(first, 'fork')).toEqual({ ok: true })
      first.unmount()
      vi.setSystemTime(Date.now() + elapsed)
      second = renderHook(useIncrementalGame)
      await act(async () => {})
      expect(second.result.current.restoringSandbox).toBe(false)
      expect(second.result.current.sandboxActive).toBe(sandboxExpected)
      expect((await loadSandbox('0')).state.resources.base).toBe(1234)
    } finally {
      first.unmount()
      second?.unmount()
      vi.useRealTimers()
    }
  })

  it.each([
    [SANDBOX_RETURN_WINDOW_MS, true],
    [SANDBOX_RETURN_WINDOW_MS + 1, false],
  ])('reopens the expected mode after %d ms when the tab was suspended', async (elapsed, sandboxExpected) => {
    vi.useFakeTimers()
    const visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
    const hook = renderHook(useIncrementalGame)
    try {
      expect(await switchMode(hook, 'fork')).toEqual({ ok: true })
      act(() => {
        visibility.mockReturnValue('hidden')
        document.dispatchEvent(new Event('visibilitychange'))
      })
      vi.setSystemTime(Date.now() + elapsed)
      await act(async () => {
        visibility.mockReturnValue('visible')
        document.dispatchEvent(new Event('visibilitychange'))
      })
      expect(hook.result.current.sandboxActive).toBe(sandboxExpected)
      expect((await loadSandbox('0')).state.resources.base).toBe(1234)
    } finally {
      hook.unmount()
      visibility.mockRestore()
      vi.useRealTimers()
    }
  })
})
