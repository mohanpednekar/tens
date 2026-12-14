import { webcrypto } from 'node:crypto'
import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { loadICloudSyncCheckpoint, saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { flushICloudBeforeRelease, setICloudForeground } from 'services/iCloudHandoff'
import { useICloudSync } from 'services/useICloudSync'

const bridge = vi.hoisted(() => ({
  inspect: vi.fn(),
  backup: vi.fn(),
  restore: vi.fn(),
}))
vi.mock('services/iCloudBackup', () => ({
  isICloudBackupPlatform: () => true,
  loadICloudBackup: async () => bridge,
}))

const first = '{"bits":1}'
const setup = () => {
  let local = first
  const game = {
    savesMeta: { activeSlotId: '0' },
    prepareCloudUpload: vi.fn(() => () => local),
    prepareICloudRestore: vi.fn(() => () => ({ ok: true })),
  }
  const hook = renderHook(props => useICloudSync(props), { initialProps: game })
  return { ...hook, game, setLocal: value => { local = value } }
}

afterEach(() => { delete bridge.foreground; setICloudForeground(null); vi.unstubAllGlobals(); localStorage.clear() })
beforeEach(() => {
  vi.stubGlobal('crypto', webcrypto)
  vi.resetAllMocks()
  bridge.inspect.mockResolvedValue({ accountToken: 'A', version: 'r1', schemaVersion: 3 })
})

describe('opt-in iCloud controller', () => {
  it('does nothing before explicit pairing; both-edited progress pauses until the user chooses or stops', async () => {
    const { result, setLocal } = setup()
    await waitFor(() => expect(result.current.backend === bridge).toBe(true))
    expect(bridge.inspect).not.toHaveBeenCalled()
    await act(async () => {
      expect(await result.current.completeManual({
        accountToken: 'A', version: 'r1', payload: first, pair: false,
      })).toBe('ignored')
    })
    expect(loadICloudSyncCheckpoint('0')).toBeNull()
    await act(async () => {
      expect(await result.current.completeManual({
        accountToken: 'A', version: 'r1', payload: first, pair: true,
      })).toBe('linked')
    })
    expect(result.current.linked).toBe(true)
    expect(bridge.inspect).not.toHaveBeenCalled()
    setLocal('{"bits":2}')
    bridge.inspect.mockResolvedValue({ accountToken: 'A', version: 'r2', schemaVersion: 3 })
    act(() => window.dispatchEvent(new Event('focus')))
    await waitFor(() => expect(result.current.status).toBe('conflict'))
    expect(loadICloudSyncCheckpoint('0').base.paused).toBe('conflict')
    expect(bridge.backup).not.toHaveBeenCalled()
    expect(bridge.restore).toHaveBeenCalledWith({ slotId: '0', accountToken: 'A', version: 'r2' })
    act(() => window.dispatchEvent(new Event('focus')))
    await waitFor(() => expect(bridge.inspect).toHaveBeenCalledTimes(2))
    expect(loadICloudSyncCheckpoint('0').base.paused).toBe('conflict')
    expect(bridge.restore).toHaveBeenCalledOnce()
    expect(bridge.backup).not.toHaveBeenCalled()
    act(() => { expect(result.current.stop()).toBe(true) })
    expect(loadICloudSyncCheckpoint('0')).toBeNull()
    expect(result.current.linked).toBe(false)
  })

  it('checks paused links on reconnect and fences stale progress only for a newer same-account override', async () => {
    saveICloudSyncCheckpoint('0', { accountToken: 'A', version: 'r1', localHash: 'a'.repeat(64), paused: 'conflict' })
    const { result, game } = setup()
    await waitFor(() => expect(bridge.inspect).toHaveBeenCalledOnce())
    bridge.inspect.mockResolvedValue({ accountToken: 'B', version: 'b2', schemaVersion: 3, reconciliationGeneration: 1 })
    await act(async () => { window.dispatchEvent(new Event('online')) })
    expect(loadICloudSyncCheckpoint('0').base.paused).toBe('conflict')
    bridge.inspect.mockResolvedValue({ accountToken: 'A', version: 'r2', schemaVersion: 3, reconciliationGeneration: 1 })
    await act(async () => { window.dispatchEvent(new Event('online')) })
    expect(result.current.status).toBe('forced_remote_ready')
    expect(loadICloudSyncCheckpoint('0').base).toMatchObject({ version: 'r1', paused: 'forced_remote_ready' })
    expect(game.prepareCloudUpload).not.toHaveBeenCalled()
    expect(bridge.backup).not.toHaveBeenCalled()
    expect(bridge.restore).not.toHaveBeenCalled()
  })

  it('does not publish on a reader, then flushes newer progress for the owner before release', async () => {
    bridge.foreground = vi.fn()
    bridge.backup.mockResolvedValue({ version: 'r2' })
    const { result, setLocal } = setup()
    await waitFor(() => expect(result.current.backend === bridge).toBe(true))
    await act(async () => {
      await result.current.completeManual({ accountToken: 'A', version: 'r1', payload: first, pair: true })
    })
    act(() => window.dispatchEvent(new Event('focus')))
    expect(bridge.inspect).not.toHaveBeenCalled()
    act(() => { setICloudForeground({ slotId: '0', accountToken: 'A' }) })
    await waitFor(() => expect(result.current.busy).toBe(false))
    setLocal('{"bits":3}')
    await act(async () => { await flushICloudBeforeRelease('0') })
    expect(bridge.backup).toHaveBeenCalledWith(expect.objectContaining({
      slotId: '0', version: 'r1', payload: '{"bits":3}', requiresForeground: true,
    }))
    setICloudForeground(null)
  })

  it('reserves the controller during manual review and never rebinds an old link to another Apple account', async () => {
    const { result } = setup()
    await waitFor(() => expect(result.current.backend === bridge).toBe(true))
    await act(async () => {
      await result.current.completeManual({ accountToken: 'A', version: 'r1', payload: first, pair: true })
    })
    const release = result.current.reserveManual()
    expect(release).toBeTypeOf('function')
    act(() => window.dispatchEvent(new Event('focus')))
    expect(bridge.inspect).not.toHaveBeenCalled()
    act(() => { expect(result.current.pauseForManual('B')).toBe(true) })
    await act(async () => {
      expect(await result.current.completeManual({
        accountToken: 'B', version: 'br1', payload: first, pair: false,
      })).toBe('account_changed')
    })
    release()
    expect(loadICloudSyncCheckpoint('0').base).toMatchObject({ accountToken: 'A', paused: 'account_changed' })
    expect(bridge.restore).not.toHaveBeenCalled()
    expect(bridge.backup).not.toHaveBeenCalled()
  })

  it.each([{ sandboxActive: true }, { devModeActive: true }])('does not inspect in %j', async mode => {
    const { result, rerender, game } = setup()
    await waitFor(() => expect(result.current.backend === bridge).toBe(true))
    await act(async () => {
      await result.current.completeManual({ accountToken: 'A', version: 'r1', payload: first, pair: true })
    })
    rerender({ ...game, ...mode })
    act(() => window.dispatchEvent(new Event('focus')))
    expect(bridge.inspect).not.toHaveBeenCalled()
    expect(result.current.reserveManual()).toBeNull()
  })
})
