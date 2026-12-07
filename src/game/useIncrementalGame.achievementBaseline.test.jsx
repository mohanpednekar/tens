import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { createInitialGameState } from 'game/engine'
import { loadGameState, saveGameState, serializeSaveForExport, setActiveSaveSlot } from 'game/storage'
import { useIncrementalGame } from 'game/useIncrementalGame'

const withEarned = earned => ({ ...createInitialGameState(), achievements: { earned, counters: { pings: 0 } } })

// Wholesale state replacements must bump the toast baseline epoch and carry the loaded (pre-catch-up) earned map.
describe('useIncrementalGame achievementBaseline', () => {
  beforeEach(() => localStorage.clear())

  it('starts at epoch 0 with the saved earned map', () => {
    saveGameState(withEarned({ helloWorld: true }))
    const { result, unmount } = renderHook(() => useIncrementalGame())
    expect(result.current.achievementBaseline).toEqual({ epoch: 0, earned: { helloWorld: true } })
    unmount()
  })

  it('switchSaveSlot rebaselines to the target slot\'s earned map', () => {
    localStorage.setItem('tens_saves_meta', JSON.stringify({ supporterUnlocked: true }))
    saveGameState(withEarned({ helloWorld: true }))
    setActiveSaveSlot(1)
    saveGameState(withEarned({ itCompiles: true, pingOfDeath: true }))
    setActiveSaveSlot(0)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    act(() => { result.current.switchSaveSlot(1) })
    expect(result.current.achievementBaseline.epoch).toBe(1)
    expect(Object.keys(result.current.achievementBaseline.earned).sort()).toEqual(['itCompiles', 'pingOfDeath'])
    unmount()
  })

  it('applyCloudSave rebaselines to the imported earned map', () => {
    const { result, unmount } = renderHook(() => useIncrementalGame())
    act(() => { result.current.applyCloudSave(serializeSaveForExport(withEarned({ helloWorld: true }))) })
    expect(result.current.achievementBaseline).toEqual({ epoch: 1, earned: { helloWorld: true } })
    unmount()
  })

  it('resetGame rebaselines to an empty map', () => {
    saveGameState(withEarned({ helloWorld: true }))
    const { result, unmount } = renderHook(() => useIncrementalGame())
    act(() => { result.current.resetGame() })
    expect(result.current.achievementBaseline).toEqual({ epoch: 1, earned: {} })
    unmount()
  })
})


describe('useIncrementalGame manual backup achievement', () => {
  beforeEach(() => localStorage.clear())

  it('does not award a plain export or a backup snapshot until it completes, and then persists it once', () => {
    const { result } = renderHook(useIncrementalGame)
    const original = JSON.parse(result.current.exportSaveJson())
    const backup = result.current.prepareManualBackup()
    expect(JSON.parse(backup.json)).toEqual(original)
    expect(original.achievements.earned.writeThatDown).toBeUndefined()
    expect(result.current.state.achievements.earned.writeThatDown).toBeUndefined()
    act(backup.complete)
    expect(result.current.state.achievements.earned.writeThatDown).toBe(true)
    expect(result.current.state.achievements.counters.manualBackupMade).toBe(1)
    act(result.current.prepareManualBackup().complete)
    expect(loadGameState().achievements.counters.manualBackupMade).toBe(1)
    expect(JSON.parse(backup.json).achievements.earned.writeThatDown).toBeUndefined()
  })

  it('does not credit a pending clipboard write after restoring other progress', () => {
    const { result } = renderHook(useIncrementalGame)
    const backup = result.current.prepareManualBackup()
    act(() => { result.current.applyCloudSave(serializeSaveForExport(withEarned({ helloWorld: true }))) })
    act(backup.complete)
    expect(result.current.state.achievements.earned.writeThatDown).toBeUndefined()
    expect(result.current.state.achievements.counters.manualBackupMade).toBeUndefined()
  })

  it('does not credit Dev Mode exports', () => {
    const { result } = renderHook(useIncrementalGame)
    act(() => result.current.toggleDevMode())
    expect(result.current.devModeActive).toBe(true)
    act(result.current.prepareManualBackup().complete)
    expect(result.current.state.achievements.earned.writeThatDown).toBeUndefined()
  })
})
