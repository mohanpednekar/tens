import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { startDailyRun } from './dailyChallenges'
import { createInitialGameState } from './engine'
import { loadLastSaveTimestamp, saveGameState } from './storage'
import { saveICloudSyncCheckpoint } from './iCloudSyncCheckpoint'
import { useIncrementalGame } from './useIncrementalGame'

vi.mock('services/iCloudBackup', async importOriginal => ({
  ...await importOriginal(),
  isICloudBackupPlatform: () => true,
}))

let visible
beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers()
  visible = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
  const fresh = createInitialGameState()
  saveGameState({ ...fresh, intro: { ...fresh.intro, byteCreated: true, capacity: 256 } })
})
afterEach(() => { visible.mockRestore(); vi.useRealTimers(); localStorage.clear() })
const show = state => {
  visible.mockReturnValue(state)
  document.dispatchEvent(new Event('visibilitychange'))
}

describe('local progression with a legacy iCloud link', () => {
  it('saves and continues local progress on background and resume', () => {
    saveICloudSyncCheckpoint('0', { accountToken: 'A', version: 'v1', localHash: 'a'.repeat(64) })
    const { unmount } = renderHook(useIncrementalGame)
    act(() => { vi.advanceTimersByTime(1000) })
    const beforeBackground = localStorage.getItem('tens_game_state')
    const timestamp = loadLastSaveTimestamp()
    act(() => { show('hidden'); vi.advanceTimersByTime(15_000) })
    const background = localStorage.getItem('tens_game_state')
    const backgroundTimestamp = loadLastSaveTimestamp()
    expect(background).not.toBe(beforeBackground)
    expect(backgroundTimestamp).toBeGreaterThan(timestamp)
    act(() => { show('visible'); vi.advanceTimersByTime(3000) })
    expect(JSON.parse(localStorage.getItem('tens_game_state')).intro.bits).toBeGreaterThan(
      JSON.parse(background).intro.bits)
    expect(loadLastSaveTimestamp()).toBeGreaterThan(backgroundTimestamp)
    unmount()
  })

  it('keeps normal Sprint auto-pause on background and preserves the run on resume', () => {
    const fresh = createInitialGameState()
    const start = Date.now()
    const withSprint = startDailyRun('10m', start)({ ...fresh, purge: { ...fresh.purge, count: 1 } })
    saveGameState({ ...withSprint, daily: { ...withSprint.daily, autoPause: { '10m': true } } })
    saveICloudSyncCheckpoint('0', { accountToken: 'A', version: 'v1', localHash: 'a'.repeat(64) })
    const { result, unmount } = renderHook(useIncrementalGame)
    act(() => { result.current.actions.setTrialViewing('10m', true); vi.advanceTimersByTime(1000) })
    const snapshot = localStorage.getItem('tens_game_state')
    expect(JSON.parse(snapshot).daily.runs['10m'].pausedAt ?? null).toBe(null)
    act(() => { show('hidden'); vi.advanceTimersByTime(2500) })
    expect(JSON.parse(localStorage.getItem('tens_game_state')).daily.runs['10m'].pausedAt).toBeGreaterThan(start)
    act(() => { show('visible'); vi.advanceTimersByTime(1500) })
    const resumedRun = JSON.parse(localStorage.getItem('tens_game_state')).daily.runs['10m']
    expect(resumedRun.pausedAt ?? null).toBe(null)
    expect(resumedRun).toBeTruthy()
    unmount()
  })

  it('does not change the existing offline behavior for an unlinked save', () => {
    const { unmount } = renderHook(useIncrementalGame)
    const timestamp = loadLastSaveTimestamp()
    act(() => { show('hidden'); vi.advanceTimersByTime(3000) })
    expect(loadLastSaveTimestamp()).toBeGreaterThan(timestamp)
    unmount()
  })
})
