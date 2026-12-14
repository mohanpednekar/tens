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

describe('iCloud writer handoff', () => {
  it('does not add or persist background or resume progress on the handed-off engine', () => {
    saveICloudSyncCheckpoint('0', { accountToken: 'A', version: 'v1', localHash: 'a'.repeat(64) })
    const { unmount } = renderHook(useIncrementalGame)
    act(() => { vi.advanceTimersByTime(1000) })
    const handedOff = localStorage.getItem('tens_game_state')
    const timestamp = loadLastSaveTimestamp()
    act(() => { show('hidden'); vi.advanceTimersByTime(15_000) })
    expect(localStorage.getItem('tens_game_state')).toBe(handedOff)
    expect(loadLastSaveTimestamp()).toBe(timestamp)
    act(() => { show('visible'); vi.advanceTimersByTime(3000) })
    expect(localStorage.getItem('tens_game_state')).toBe(handedOff)
    unmount()
  })

  it('keeps the last visible Sprint snapshot unchanged across a slow handoff and remount gate', () => {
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
    expect(localStorage.getItem('tens_game_state')).toBe(snapshot)
    // Resume can become visible before the app has replaced the old engine.
    act(() => { show('visible'); vi.advanceTimersByTime(1500) })
    expect(localStorage.getItem('tens_game_state')).toBe(snapshot)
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
