import { createHash } from 'node:crypto'
import { describe, expect, it, vi } from 'vitest'
import { createInitialGameState } from 'game/engine'
import { SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { syncBeforeSimulation } from 'services/startupICloudSync'
import { reconcileICloudSync } from 'services/reconcileICloudSync'

const remoteDate = '2026-12-11T10:00:00Z'
const base = { accountToken: 'A', version: 'v1', localHash: 'before' }
const remote = { accountToken: 'A', version: 'v2', schemaVersion: SAVE_SCHEMA_VERSION, savedAt: remoteDate }

const setup = () => {
  const local = serializeSaveForExport(createInitialGameState())
  const progress = (balance, extra = {}) => {
    const state = createInitialGameState()
    return serializeSaveForExport({ ...state, resources: { ...state.resources, base: balance }, ...extra })
  }
  const after = progress(1000)
  const live = { state: local, allowed: true }
  const backend = {
    inspect: vi.fn().mockResolvedValue(remote),
    restore: vi.fn().mockResolvedValue({ payload: after }),
    backup: vi.fn(),
  }
  const commit = vi.fn().mockReturnValue({ ok: true })
  const persist = vi.fn().mockReturnValue(true)
  const start = (baseline = base) => syncBeforeSimulation({
    backend, slotId: '0', checkpoint: { raw: 'checkpoint', base: baseline },
    canApply: () => live.allowed, read: () => live.state, commit, persist,
    fingerprint: async value => value === local ? 'before' : 'different',
  })
  return { live, backend, commit, persist, after, start, progress }
}

describe('pre-simulation iCloud boundary', () => {
  it('checks and durably restores a remote-only copy before offline production starts', async () => {
    const f = setup()
    expect(await f.start()).toBe('downloaded')
    expect(f.backend.restore).toHaveBeenCalledWith({ slotId: '0', accountToken: 'A', version: 'v2' })
    expect(f.commit).toHaveBeenCalledWith(f.after, Date.parse(remoteDate))
    expect(f.persist).toHaveBeenCalledWith({ accountToken: 'A', version: 'v2', localHash: 'different' })
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it('ignores a CloudKit download that arrives after the startup window closed', async () => {
    const f = setup()
    f.backend.restore.mockImplementation(async () => { f.live.allowed = false; return { payload: f.after } })
    expect(await f.start()).toBe('canceled')
    expect(f.commit).not.toHaveBeenCalled()
    expect(f.persist).not.toHaveBeenCalled()
  })

  it('clears a stale conflict only when the stored save and cloud revision match the baseline', async () => {
    const f = setup()
    f.backend.inspect.mockResolvedValue({ ...remote, version: base.version })
    expect(await f.start({ ...base, paused: 'conflict' })).toBe('aligned')
    expect(f.persist).toHaveBeenCalledExactlyOnceWith(base)
    for (let launch = 0; launch < 3; launch++) expect(await f.start(f.persist.mock.lastCall[0])).toBe('unchanged')
    expect(f.persist).toHaveBeenCalledOnce()
    expect(f.backend.restore).not.toHaveBeenCalled()
    expect(f.backend.backup).not.toHaveBeenCalled()
    expect(f.commit).not.toHaveBeenCalled()
  })

  it('does not wipe progress that differs in a durable attribute', async () => {
    const f = setup()
    f.live.state = f.progress(1, { era: { count: 1 } })
    expect(await f.start({ ...base, paused: 'conflict' })).toBe('conflict')
    expect(f.commit).not.toHaveBeenCalled()
    expect(f.persist).not.toHaveBeenCalled()
  })

  it('backs up both branches before selecting the one with the higher Reboot count', async () => {
    const f = setup()
    f.live.state = f.progress(100000, { activePlaySeconds: 800, era: { count: 0 } })
    const cloud = f.progress(1, { activePlaySeconds: 400, era: { count: 1 } })
    f.backend.restore.mockResolvedValue({ payload: cloud })
    f.backend.protectConflict = vi.fn().mockResolvedValue({ protected: true })
    expect(await f.start()).toBe('resolved_cloud')
    expect(f.backend.protectConflict).toHaveBeenCalledWith({
      slotId: '0', accountToken: 'A', version: 'v2', payload: f.live.state, schemaVersion: SAVE_SCHEMA_VERSION,
    })
    expect(f.commit).toHaveBeenCalledWith(cloud, Date.parse(remoteDate))
    expect(f.backend.protectConflict.mock.invocationCallOrder[0]).toBeLessThan(f.commit.mock.invocationCallOrder[0])
  })

  it('does not switch saves when the protective copy failed', async () => {
    const f = setup()
    f.live.state = f.progress(100000, { era: { count: 1 } })
    f.backend.protectConflict = vi.fn().mockResolvedValue({ protected: false })
    expect(await f.start()).toBe('conflict')
    expect(f.commit).not.toHaveBeenCalled()
    expect(f.persist).not.toHaveBeenCalled()
  })

  it('automatically loads the cloud copy when it is clearly further along', async () => {
    const f = setup()
    f.live.state = f.progress(10)
    expect(await f.start()).toBe('downloaded')
    expect(f.commit).toHaveBeenCalledWith(f.after, Date.parse(remoteDate))
  })

  it('continues the local copy when clearly further along, without uploading during startup', async () => {
    const f = setup()
    f.live.state = f.progress(2000)
    expect(await f.start()).toBe('local_ahead')
    expect(f.commit).not.toHaveBeenCalled()
    expect(f.persist).toHaveBeenCalledWith({ accountToken: 'A', version: 'v2', localHash: 'different' })
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it('relinks identical progress without changing the save or its offline clock', async () => {
    const f = setup()
    f.live.state = f.after
    expect(await f.start()).toBe('aligned')
    expect(f.commit).not.toHaveBeenCalled()
    expect(f.persist).toHaveBeenCalledWith({ accountToken: 'A', version: 'v2', localHash: 'different' })
  })

  it('does not call a protected one-device purchase a conflict when CloudKit stayed on the same change tag', async () => {
    const f = setup()
    const fresh = createInitialGameState()
    f.live.state = f.progress(20, { purchased: { ...fresh.purchased, tier01: 1 } })
    f.backend.inspect.mockResolvedValue({ ...remote, version: base.version })
    f.backend.protectConflict = vi.fn().mockResolvedValue({ protected: true })
    expect(await f.start()).toBe('local_ahead')
    expect(f.backend.protectConflict).toHaveBeenCalledOnce()
    expect(f.commit).not.toHaveBeenCalled()
    expect(f.persist).toHaveBeenCalledWith({ accountToken: 'A', version: 'v1', localHash: 'different' })
  })

  it('silently follows the same CloudKit history across an A → B → A handoff', async () => {
    const f = setup()
    const fingerprint = async payload => createHash('sha256').update(payload).digest('hex')
    const first = f.progress(200)
    const second = f.progress(1000)
    const stampA = '2026-12-11T10:04:00Z'
    const stampB = '2026-12-11T10:10:00Z'
    let live = { ...remote, version: 'saved-by-A', payload: first, savedAt: stampA }
    const a = { local: first, base: { ...base, version: live.version, localHash: await fingerprint(first) }, restoredAt: null }
    const earlierB = f.progress(29)
    const b = { local: earlierB, base: { ...base, localHash: await fingerprint(earlierB) }, restoredAt: null }
    const backend = {
      inspect: async () => live,
      restore: async request => {
        expect(request.version).toBe(live.version)
        return { payload: live.payload }
      },
      protectConflict: vi.fn().mockResolvedValue({ protected: true }),
      backup: async ({ version, payload }) => {
        expect(version).toBe('saved-by-A')
        live = { ...live, version: 'saved-by-B', savedAt: stampB, payload }
        return live
      },
    }
    const launch = device => syncBeforeSimulation({
      backend, slotId: '0', checkpoint: { base: device.base }, canApply: () => true,
      fingerprint, read: () => device.local,
      commit: (payload, savedAt) => {
        device.local = payload
        device.restoredAt = savedAt
        return { ok: true }
      },
      persist: next => { device.base = next; return true },
    })
    expect(await launch(b)).toBe('downloaded')
    expect(b.local).toBe(first)
    expect(b.restoredAt).toBe(Date.parse(stampA))
    b.local = second
    const result = await reconcileICloudSync({
      backend, slotId: '0', base: b.base, fingerprint, readLocal: () => b.local, isCurrent: () => true,
      schemaVersion: SAVE_SCHEMA_VERSION,
    })
    expect(result).toMatchObject({ status: 'uploaded', next: { version: 'saved-by-B' } })
    expect(await launch(a)).toBe('downloaded')
    expect(a.local).toBe(second)
    expect(a.restoredAt).toBe(Date.parse(stampB))
    expect(backend.protectConflict).not.toHaveBeenCalled()
  })

  it('honors an explicit reconciliation even if offline progress is much further along', async () => {
    const f = setup()
    f.live.state = f.progress(900_000, { era: { count: 4 }, activePlaySeconds: 9000 })
    f.backend.inspect.mockResolvedValue({ ...remote, reconciliationGeneration: 2 })
    f.backend.protectConflict = vi.fn()
    expect(await f.start()).toBe('downloaded')
    expect(f.commit).toHaveBeenCalledWith(f.after, Date.parse(remoteDate))
    expect(f.persist).toHaveBeenCalledWith({ accountToken: 'A', version: 'v2', localHash: 'different', reconciliationGeneration: 2 })
    expect(f.backend.protectConflict).not.toHaveBeenCalled()
    expect(f.backend.backup).not.toHaveBeenCalled()
  })

  it('never applies a force result after another generation or version replaced it', async () => {
    const f = setup()
    f.backend.inspect.mockResolvedValueOnce({ ...remote, reconciliationGeneration: 1 })
      .mockResolvedValueOnce({ ...remote, version: 'v3', reconciliationGeneration: 2 })
    expect(await f.start()).toBe('backup_changed')
    expect(f.commit).not.toHaveBeenCalled()
    expect(f.persist).not.toHaveBeenCalled()
  })

  it('rechecks that the same Apple account and tag are still valid before committing', async () => {
    const f = setup()
    f.backend.inspect.mockResolvedValueOnce(remote).mockResolvedValueOnce({ ...remote, accountToken: 'B' })
    expect(await f.start()).toBe('account_changed')
    expect(f.commit).not.toHaveBeenCalled()
  })

  it('does not advance the checkpoint when the durable local write is rejected', async () => {
    const f = setup()
    f.commit.mockReturnValue({ ok: false, reason: 'storage_error' })
    expect(await f.start()).toBe('storage_error')
    expect(f.persist).not.toHaveBeenCalled()
  })
})
