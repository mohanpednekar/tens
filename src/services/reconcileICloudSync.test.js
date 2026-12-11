import { webcrypto } from 'node:crypto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { clearICloudSyncCheckpoint, loadICloudSyncCheckpoint, saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { hashICloudProgress, planICloudSync, reconcileICloudSync } from 'services/reconcileICloudSync'

const base = { accountToken: 'A', version: 'v1', localHash: 'local-before' }
const remote = { accountToken: 'A', version: 'v2', schemaVersion: 3 }
const input = { slotId: '2', accountToken: 'A' }
const fixture = (local = 'before', cloud = remote) => {
  let value = local
  const readLocal = vi.fn(() => value)
  const backend = {
    inspect: vi.fn().mockResolvedValue(cloud),
    backup: vi.fn().mockResolvedValue({ version: 'new-v3' }),
    restore: vi.fn().mockResolvedValue({ payload: 'remote' }),
  }
  const isCurrent = vi.fn().mockReturnValue(true)
  return {
    readLocal, backend, isCurrent,
    setLocal(next) { value = next },
    sync: () => reconcileICloudSync({
      backend, base, slotId: '2', readLocal, isCurrent,
      schemaVersion: 3, fingerprint: async value => 'local-' + value,
    }),
  }
}

afterEach(() => { vi.unstubAllGlobals(); localStorage.clear() })

describe('iCloud sync reconciliation', () => {
  it.each([
    ['local-before', { ...remote, version: 'v1' }, 'unchanged'],
    ['local-before', remote, 'download'],
    ['new-local', { ...remote, version: 'v1' }, 'upload'],
    ['new-local', remote, 'conflict'],
    ['local-before', { ...remote, version: null }, 'remote_missing'],
    ['new-local', { ...remote, accountToken: 'B' }, 'account_changed'],
    ['local-before', { ...remote, schemaVersion: 4 }, 'incompatible_backup'],
  ])('only acts with a proven one-sided change (%s, %j)', (localHash, cloud, action) => {
    expect(planICloudSync({ base, remote: cloud, localHash, schemaVersion: 3 })).toBe(action)
  })

  it('does not rewrite either side of a genuine conflict', async () => {
    const f = fixture('new-local')
    expect(await f.sync()).toEqual({ status: 'conflict' })
    expect(f.backend.backup).not.toHaveBeenCalled()
    expect(f.backend.restore).not.toHaveBeenCalled()
  })

  it('uploads against the expected version and checkpoints exactly the committed payload', async () => {
    const f = fixture('new-local', { ...remote, version: 'v1' })
    f.backend.backup.mockImplementation(async () => { f.setLocal('continued-ticking'); return { version: 'new-v3' } })
    expect(await f.sync()).toEqual({
      status: 'uploaded',
      next: { accountToken: 'A', version: 'new-v3', localHash: 'local-new-local' },
    })
    expect(f.backend.backup).toHaveBeenCalledWith({ ...input, version: 'v1', schemaVersion: 3, payload: 'new-local' })
  })

  it('does not download or replace a running game even for a remote-only change', async () => {
    const f = fixture()
    expect(await f.sync()).toEqual({ status: 'remote_ready' })
    expect(f.backend.restore).not.toHaveBeenCalled()
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it.each(['stop', 'switch'])('does not write after a pending check was deauthorized (%s)', async why => {
    const f = fixture('new-local', { ...remote, version: 'v1' })
    f.backend.inspect.mockImplementation(async () => {
      if (why === 'stop') f.isCurrent.mockReturnValue(false)
      else f.setLocal(null)
      return { ...remote, version: 'v1' }
    })
    expect(await f.sync()).toEqual({ status: 'canceled' })
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it('hashes canonical serialized gameplay, ignoring only key insertion order', async () => {
    vi.stubGlobal('crypto', webcrypto)
    const first = await hashICloudProgress('{"x":[1,2,3],"y":{"a":5,"b":6}}')
    expect(await hashICloudProgress('{"y":{"b":6,"a":5},"x":[1,2,3]}')).toBe(first)
    expect(await hashICloudProgress('{"x":[3,2,1],"y":{"a":5,"b":6}}')).not.toBe(first)
  })
})

describe('iCloud checkpoint', () => {
  it('never opts in by default, guards against stale checkpoint writes, and disconnects only the intended slot', () => {
    const a = { ...base, localHash: 'a'.repeat(64) }
    const b = { ...a, accountToken: 'B' }
    expect(loadICloudSyncCheckpoint('0')).toBeNull()
    expect(saveICloudSyncCheckpoint('0', a)).toBe(true)
    const { raw } = loadICloudSyncCheckpoint('0')
    expect(saveICloudSyncCheckpoint('0', b)).toBe(false)
    expect(saveICloudSyncCheckpoint('0', b, raw)).toBe(true)
    expect(saveICloudSyncCheckpoint('1', a)).toBe(true)
    expect(clearICloudSyncCheckpoint('0')).toBe(true)
    expect(loadICloudSyncCheckpoint('0')).toBeNull()
    expect(loadICloudSyncCheckpoint('1').base).toEqual(a)
  })
})
