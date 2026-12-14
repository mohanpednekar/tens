import { webcrypto } from 'node:crypto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { addActivePlaySeconds, createInitialGameState, tickGame } from 'game/engine'
import { clearICloudSyncCheckpoint, loadICloudSyncCheckpoint, saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { compareICloudSnapshots, hashICloudProgress, planICloudSync, reconcileICloudSync } from 'services/reconcileICloudSync'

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
    expect(f.backend.restore).toHaveBeenCalledWith({ ...input, version: 'v2' })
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

describe('forced iCloud reconciliation fence', () => {
  it('blocks an already running old branch from uploading to a newer generation', async () => {
    const newer = { ...remote, reconciliationGeneration: 1 }
    expect(planICloudSync({ base, remote: newer, localHash: 'changed', schemaVersion: 3 })).toBe('force_download')
    const f = fixture('{"local":true}', newer)
    expect(await f.sync()).toEqual({ status: 'forced_remote_ready', remote: newer })
    expect(f.backend.restore).not.toHaveBeenCalled()
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it('fails closed for a rolled-back fence and accepts ordinary comparison within a generation', () => {
    const known = { ...base, reconciliationGeneration: 3 }
    expect(planICloudSync({ base: known, remote, localHash: 'changed', schemaVersion: 3 })).toBe('backup_changed')
    expect(planICloudSync({
      base: known, remote: { ...remote, reconciliationGeneration: 3 }, localHash: known.localHash, schemaVersion: 3,
    })).toBe('download')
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

describe('safe automatic comparison of concurrently edited saves', () => {
  const save = (balance = 1, update = state => state) => {
    const state = createInitialGameState()
    state.resources.base = balance
    return JSON.stringify({ ...update(state), saveSchemaVersion: 3 })
  }

  it('uses progress in the same configuration, even if the other file has a later timestamp', async () => {
    const f = fixture(save(2), { ...remote, savedAt: '2099-01-01T00:00:00Z' })
    f.backend.restore.mockResolvedValue({ payload: save(20) })
    expect(await f.sync()).toEqual({ status: 'remote_ready' })
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it('uploads strictly ahead local progress using the competing record’s version', async () => {
    const f = fixture(save(20))
    f.backend.restore.mockResolvedValue({ payload: save(2) })
    expect(await f.sync()).toMatchObject({ status: 'uploaded', next: { version: 'new-v3' } })
    expect(f.backend.backup).toHaveBeenCalledWith({ ...input, version: 'v2', schemaVersion: 3, payload: save(20) })
  })

  it('does not call a clearly ahead local copy a conflict while it is still untrusted to upload', async () => {
    const f = fixture(save(20))
    f.backend.restore.mockResolvedValueOnce({ payload: save(2) })
    const unproven = await reconcileICloudSync({
      backend: f.backend, base, slotId: '2', readLocal: f.readLocal, isCurrent: f.isCurrent,
      schemaVersion: 3, allowUpload: false, fingerprint: async () => 'changed',
    })
    expect(unproven).toMatchObject({ status: 'local_unproven' })
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it('relinks equal copies without rewriting either', async () => {
    const f = fixture(save(20))
    f.backend.restore.mockResolvedValue({ payload: save(20) })
    expect(await f.sync()).toMatchObject({ status: 'aligned', next: { version: 'v2' } })
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it('does not upload after losing the save identity while reading the competing copy', async () => {
    const f = fixture(save(20))
    f.backend.restore.mockImplementation(async () => { f.setLocal(null); return { payload: save(2) } })
    expect(await f.sync()).toEqual({ status: 'canceled' })
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it.each([
    ['a Reboot', s => ({ ...s, era: { ...s.era, count: 1 } })],
    ['an achievement', s => ({ ...s, achievements: { ...s.achievements, earned: { helloWorld: true } } })],
    ['a purchase', s => ({ ...s, purchased: { ...s.purchased, tier01: 1 } })],
    ['a challenge completion', s => ({ ...s, challenges: { ...s.challenges, completed: { first: true } } })],
    ['a setting', s => ({ ...s, autoPurgeEnabled: false })],
    ['a different resource ahead on the other copy', s => ({ ...s, intro: { ...s.intro, bits: 10 } })],
  ])('preserves both when the lower-Bytes copy contains %s', (_, change) => {
    expect(compareICloudSnapshots(save(1, change), save(1000), 3)).toBe('conflict')
  })

  it('accepts actual passive Data Stream production across a carry wrap', () => {
    const initial = createInitialGameState()
    const earlier = tickGame(6)({ ...initial, intro: { ...initial.intro, byteCreated: true, capacity: 256 } })
    const later = addActivePlaySeconds(5)(tickGame(5)(earlier))
    expect(later.intro.bits).toBeGreaterThan(earlier.intro.bits)
    expect(later.intro.bitsRemainder).toBeLessThan(earlier.intro.bitsRemainder)
    const snapshot = value => JSON.stringify({ ...value, saveSchemaVersion: 3 })
    expect(compareICloudSnapshots(snapshot(earlier), snapshot(later), 3)).toBe('cloud_ahead')
  })

  it('will not interpret missing, non-finite, or incompatible values as progress', () => {
    expect(compareICloudSnapshots(save(10), save(1).replace('"base":1', '"base":1e999'), 3)).toBe('conflict')
    expect(compareICloudSnapshots(save(10), save(1).replace('"saveSchemaVersion":3', '"saveSchemaVersion":4'), 3)).toBe('conflict')
    expect(compareICloudSnapshots(save(10), null, 3)).toBe('conflict')
  })
})
