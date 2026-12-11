import { describe, expect, it, vi } from 'vitest'
import { createInitialGameState } from 'game/engine'
import { SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { syncBeforeSimulation } from 'services/startupICloudSync'

const remoteDate = '2026-12-11T10:00:00Z'
const base = { accountToken: 'A', version: 'v1', localHash: 'before' }
const remote = { accountToken: 'A', version: 'v2', schemaVersion: SAVE_SCHEMA_VERSION, savedAt: remoteDate }

const setup = () => {
  const local = serializeSaveForExport(createInitialGameState())
  const after = serializeSaveForExport({ ...createInitialGameState(), resources: { base: 1000 } })
  const live = { state: local, allowed: true }
  const backend = {
    inspect: vi.fn().mockResolvedValue(remote),
    restore: vi.fn().mockResolvedValue({ payload: after }),
    backup: vi.fn(),
  }
  const commit = vi.fn().mockReturnValue({ ok: true })
  const persist = vi.fn().mockReturnValue(true)
  const start = () => syncBeforeSimulation({
    backend, slotId: '0', checkpoint: { raw: 'checkpoint', base },
    canApply: () => live.allowed, read: () => live.state, commit, persist,
    fingerprint: async value => value === local ? 'before' : 'different',
  })
  return { live, backend, commit, persist, after, start }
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

  it('does not wipe local progress that advanced before this startup', async () => {
    const f = setup()
    f.live.state = f.after
    expect(await f.start()).toBe('conflict')
    expect(f.backend.restore).not.toHaveBeenCalled()
    expect(f.commit).not.toHaveBeenCalled()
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
