import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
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

  it('does not change the existing offline behavior for an unlinked save', () => {
    const { unmount } = renderHook(useIncrementalGame)
    const timestamp = loadLastSaveTimestamp()
    act(() => { show('hidden'); vi.advanceTimersByTime(3000) })
    expect(loadLastSaveTimestamp()).toBeGreaterThan(timestamp)
    unmount()
  })
})
