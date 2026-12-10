import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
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

  it('keeps Dev Mode out of cloud backup and invalidates an in-flight restore after returning', () => {
    saveGameState(withEarned({ helloWorld: true }))
    const { result } = renderHook(useIncrementalGame)
    const original = result.current.prepareCloudRestore()
    const foreign = serializeSaveForExport(withEarned({ pingOfDeath: true }))
    expect(original).toBeTypeOf('function')
    act(() => result.current.toggleDevMode())
    expect(result.current.exportSaveJson()).toBeNull()
    expect(result.current.prepareCloudRestore()).toBeNull()
    expect(result.current.applyCloudSave(foreign)).toEqual({ ok: false, reason: 'save_changed' })
    act(() => result.current.applyDevStateJson(foreign))
    let onExit
    act(() => {
      result.current.toggleDevMode()
      onExit = JSON.parse(result.current.exportSaveJson())
    })
    expect(onExit.achievements.earned.helloWorld).toBe(true)
    expect(onExit.achievements.earned.pingOfDeath).toBeUndefined()
    expect(original(foreign)).toEqual({ ok: false, reason: 'save_changed' })
    expect(result.current.state.achievements.earned.helloWorld).toBe(true)
  })

  it.each([true, false])('does not switch saves when persisting Dev Mode %s fails', active => {
    saveGameState(withEarned({ helloWorld: true }))
    const { result } = renderHook(useIncrementalGame)
    if (!active) {
      act(() => result.current.toggleDevMode())
      act(() => result.current.applyDevStateJson(serializeSaveForExport(withEarned({ pingOfDeath: true }))))
    }
    const method = active ? 'setItem' : 'removeItem'
    const original = Storage.prototype[method]
    const storage = vi.spyOn(Storage.prototype, method).mockImplementation(function (key, ...args) {
      if (key === 'tens_dev_mode_active') throw new Error('storage denied')
      return original.call(this, key, ...args)
    })
    try {
      act(() => result.current.toggleDevMode())
      expect(result.current.devModeActive).toBe(!active)
      expect(JSON.parse(localStorage.getItem('tens_game_state')).achievements.earned.pingOfDeath).toBeUndefined()
      expect(JSON.parse(localStorage.getItem('tens_game_state')).achievements.earned.helloWorld).toBe(true)
    } finally {
      storage.mockRestore()
    }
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
