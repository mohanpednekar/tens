import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createInitialGameState } from 'game/engine'
import { loadICloudSyncCheckpoint, saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { BUY_UNIT_PREFERENCE_KEY, loadGameState, saveGameState, serializeSaveForExport, setActiveSaveSlot } from 'game/storage'
import { useIncrementalGame } from 'game/useIncrementalGame'

const withEarned = earned => ({ ...createInitialGameState(), achievements: { earned, counters: { pings: 0 } } })

// Wholesale state replacements must bump the toast baseline epoch and carry the loaded (pre-catch-up) earned map.
describe('useIncrementalGame achievementBaseline', () => {
  beforeEach(() => localStorage.clear())

  it('starts at epoch 0 with the saved earned map', () => {
    saveGameState(withEarned({ helloWorld: true }))
    const { result, unmount } = renderHook(() => useIncrementalGame())
    expect(result.current.achievementBaseline).toEqual({ epoch: 0, earned: { helloWorld: true }, challengeIds: [] })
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
    expect(result.current.achievementBaseline).toEqual({ epoch: 1, earned: { helloWorld: true }, challengeIds: [] })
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
    expect(result.current.prepareCloudUpload()).toBeNull()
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

  it.each(['throw', 'ignore'])('iCloud restore does not swap progress when storage writes %s', failure => {
    saveGameState(withEarned({ helloWorld: true }))
    const { result } = renderHook(useIncrementalGame)
    const previous = localStorage.getItem('tens_game_state')
    localStorage.setItem('tens_last_save_timestamp', '1000')
    const previousTime = localStorage.getItem('tens_last_save_timestamp')
    const restore = result.current.prepareICloudRestore()
    const oldSet = Storage.prototype.setItem
    const storage = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (key, value) {
      if (key === 'tens_game_state') {
        if (failure === 'throw') throw new Error('quota')
        return
      }
      return oldSet.call(this, key, value)
    })
    try {
      const foreign = serializeSaveForExport(withEarned({ pingOfDeath: true }))
      act(() => { expect(restore(foreign)).toEqual({ ok: false, reason: 'storage_error' }) })
      expect(localStorage.getItem('tens_game_state')).toBe(previous)
      expect(localStorage.getItem('tens_last_save_timestamp')).toBe(previousTime)
      expect(result.current.achievementBaseline).toEqual({ epoch: 0, earned: { helloWorld: true }, challengeIds: [] })
      expect(result.current.state.achievements.earned.helloWorld).toBe(true)
    } finally {
      storage.mockRestore()
    }
  })

  it('replaces iCloud progress only after persistence, and not after another import advances its epoch', () => {
    saveGameState(withEarned({ helloWorld: true }))
    const { result } = renderHook(useIncrementalGame)
    const restore = result.current.prepareICloudRestore()
    const stale = result.current.prepareICloudRestore()
    const foreign = serializeSaveForExport(withEarned({ pingOfDeath: true }))
    act(() => { expect(restore(foreign).ok).toBe(true) })
    expect(JSON.parse(localStorage.getItem('tens_game_state')).achievements.earned).toEqual({ pingOfDeath: true })
    expect(result.current.achievementBaseline).toEqual({ epoch: 1, earned: { pingOfDeath: true }, challengeIds: [] })
    expect(stale(serializeSaveForExport(withEarned({ helloWorld: true })))).toEqual({ ok: false, reason: 'save_changed' })
  })

  it('an iCloud upload only reads the same live progress, not a changed slot or device preference', () => {
    localStorage.setItem('tens_saves_meta', JSON.stringify({ supporterUnlocked: true }))
    localStorage.setItem(BUY_UNIT_PREFERENCE_KEY, 'true')
    saveGameState(withEarned({ helloWorld: true }))
    const { result } = renderHook(useIncrementalGame)
    const original = result.current.prepareCloudUpload()
    const backup = JSON.parse(original())
    expect(backup.achievements.earned.helloWorld).toBe(true)
    expect(backup).not.toHaveProperty('buyUnitMode')
    expect(backup).not.toHaveProperty(BUY_UNIT_PREFERENCE_KEY)
    act(() => { result.current.switchSaveSlot(1) })
    expect(original()).toBeNull()
    act(() => { result.current.switchSaveSlot(0) })
    expect(original()).toBeNull()
    expect(localStorage.getItem(BUY_UNIT_PREFERENCE_KEY)).toBe('true')
    expect(JSON.parse(result.current.prepareCloudUpload()()).achievements.earned.helloWorld).toBe(true)
  })

  it('an erased slot or a Firebase replacement cannot auto-upload over an old iCloud link', () => {
    const base = { accountToken: 'A', version: 'v1', localHash: 'a'.repeat(64) }
    saveGameState(withEarned({ helloWorld: true }))
    expect(saveICloudSyncCheckpoint('0', base)).toBe(true)
    const { result } = renderHook(useIncrementalGame)
    act(() => { result.current.resetGame() })
    expect(loadICloudSyncCheckpoint('0')).toBeNull()
    expect(saveICloudSyncCheckpoint('0', base)).toBe(true)
    act(() => { result.current.applyCloudSave(serializeSaveForExport(withEarned({ pingOfDeath: true }))) })
    expect(loadICloudSyncCheckpoint('0')).toBeNull()
    expect(result.current.state.achievements.earned.pingOfDeath).toBe(true)
  })

  it('never resets or imports over a linked slot when its checkpoint key cannot be read', () => {
    const base = { accountToken: 'A', version: 'v1', localHash: 'a'.repeat(64) }
    saveGameState(withEarned({ helloWorld: true }))
    expect(saveICloudSyncCheckpoint('0', base)).toBe(true)
    const { result } = renderHook(useIncrementalGame)
    const saved = localStorage.getItem('tens_game_state')
    const read = Storage.prototype.getItem
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(function (key) {
      if (key === 'tens_icloud_sync_v1_0') throw new Error('checkpoint unavailable')
      return read.call(this, key)
    })
    try {
      act(() => { expect(result.current.resetGame()).toEqual({ ok: false, reason: 'storage_error' }) })
      expect(result.current.clearSlot('0')).toEqual({ ok: false, reason: 'storage_error' })
      expect(result.current.eraseAllSaveProgress()).toEqual({ ok: false, reason: 'storage_error' })
      act(() => {
        expect(result.current.applyCloudSave(serializeSaveForExport(withEarned({ pingOfDeath: true }))))
          .toEqual({ ok: false, reason: 'storage_error' })
      })
      expect(localStorage.getItem('tens_game_state')).toBe(saved)
      expect(result.current.state.achievements.earned.helloWorld).toBe(true)
    } finally { spy.mockRestore() }
    expect(loadICloudSyncCheckpoint('0').base).toEqual(base)
  })

  it('resetGame rebaselines to an empty map', () => {
    saveGameState(withEarned({ helloWorld: true }))
    const { result, unmount } = renderHook(() => useIncrementalGame())
    act(() => { result.current.resetGame() })
    expect(result.current.achievementBaseline).toEqual({ epoch: 1, earned: {}, challengeIds: [] })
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
