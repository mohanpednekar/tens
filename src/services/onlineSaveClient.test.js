import { describe, expect, it, vi } from 'vitest'
import { createOnlineSaveClient } from './onlineSaveClient'
import { initializeOnlineEnvelope, acquireOnlineWriter, prepareOnlineOfflineClaim } from './onlineSaveProtocol'

const identity = { accountToken: 'icloud', playerToken: 'gamekit', writer: 'phone' }
const response = (envelope, version = '1', savedAtMs = 1000) => ({
  ...identity, version, savedAtMs, payload: JSON.stringify(envelope),
})
const initial = initializeOnlineEnvelope({ operationId: 'init', progress: 'state' })

describe('canonical native transport', () => {
  it('reads only canonical state and returns actual missing record without a local fallback', async () => {
    const backend = { onlineRead: vi.fn(async () => identity), onlineCommit: vi.fn() }
    const client = createOnlineSaveClient({ backend, slotId: '0', schemaVersion: 1 })
    expect(await client.read()).toEqual({ ...identity, version: null, envelope: null })
    backend.onlineRead.mockRejectedValueOnce({ code: 'no_account' })
    await expect(client.read()).rejects.toEqual({ code: 'no_account' })
  })

  it('recovers a lost commit acknowledgement without a duplicate write', async () => {
    const backend = { onlineRead: vi.fn(async () => response(initial)), onlineCommit: vi.fn() }
    const client = createOnlineSaveClient({ backend, slotId: '0', schemaVersion: 1 })
    const parent = await client.read()
    const acquisition = acquireOnlineWriter(parent, { writer: 'phone', operationId: 'acquire' })
    backend.onlineCommit.mockRejectedValueOnce({ code: 'server_error' })
    backend.onlineRead.mockResolvedValueOnce(response(acquisition, '2', 2000))
    const saved = await client.commit(parent, acquisition)
    expect(saved.envelope).toEqual(acquisition)
    expect(backend.onlineCommit).toHaveBeenCalledTimes(1)
    expect(backend.onlineCommit.mock.calls[0][0]).toMatchObject({ version: '1', accountToken: 'icloud', playerToken: 'gamekit' })
  })

  it('does not apply an offline claim after another device advances the canonical revision', async () => {
    const backend = { onlineRead: vi.fn(async () => response(initial)), onlineCommit: vi.fn() }
    const client = createOnlineSaveClient({ backend, slotId: '0', schemaVersion: 1 })
    const base = await client.read()
    const acquisition = acquireOnlineWriter(base, { writer: 'phone', operationId: 'acquire' })
    backend.onlineRead.mockResolvedValueOnce(response(acquisition, '2', 2000))
    const parent = await client.read()
    const claim = prepareOnlineOfflineClaim(parent, { writer: 'phone', epoch: 1, operationId: 'claim', percent: 50, simulate: () => 'new' })
    backend.onlineCommit.mockRejectedValueOnce({ code: 'backup_changed' })
    const taken = acquireOnlineWriter(parent, { writer: 'pad', operationId: 'takeover', allowTakeover: true })
    backend.onlineRead.mockResolvedValueOnce(response(taken, '3', 3000))
    await expect(client.commit(parent, claim)).rejects.toMatchObject({ code: 'backup_changed' })
    expect(backend.onlineCommit).toHaveBeenCalledTimes(1)
  })

  it('retries the exact same command only when the unchanged parent tag is confirmed', async () => {
    const backend = { onlineRead: vi.fn(async () => response(initial)), onlineCommit: vi.fn() }
    const client = createOnlineSaveClient({ backend, slotId: '0', schemaVersion: 1 })
    const parent = await client.read()
    const acquisition = acquireOnlineWriter(parent, { writer: 'phone', operationId: 'acquire' })
    backend.onlineCommit.mockRejectedValueOnce({ code: 'server_error' }).mockResolvedValueOnce(response(acquisition, '2', 2000))
    expect((await client.commit(parent, acquisition)).version).toBe('2')
    expect(backend.onlineCommit.mock.calls[0][0]).toEqual(backend.onlineCommit.mock.calls[1][0])
  })

  it('quarantines changed identities and never replays the write into another account', async () => {
    const backend = { onlineRead: vi.fn(async () => response(initial)), onlineCommit: vi.fn() }
    const client = createOnlineSaveClient({ backend, slotId: '0', schemaVersion: 1 })
    const parent = await client.read()
    const acquisition = acquireOnlineWriter(parent, { writer: 'phone', operationId: 'acquire' })
    backend.onlineCommit.mockRejectedValueOnce({ code: 'server_error' })
    backend.onlineRead.mockResolvedValueOnce({ ...response(initial), playerToken: 'other' })
    await expect(client.commit(parent, acquisition)).rejects.toMatchObject({ code: 'account_changed' })
    expect(backend.onlineCommit).toHaveBeenCalledTimes(1)
  })
  it('accepts a native Watch CAS only on the shared account and never sends one from JS', async () => {
    const update = { ...initial, revision: 1, cursorMs: 1000, operationId: 'native-watch', operationKind: 'accountUpdate' }
    const backend = { onlineRead: vi.fn(async () => response(update)), onlineCommit: vi.fn() }
    const account = createOnlineSaveClient({ backend, slotId: 'account', schemaVersion: 1 })
    expect((await account.read()).envelope).toEqual(update)
    await expect(account.commit(await account.read(), update)).rejects.toMatchObject({ code: 'invalid_online_save' })
    await expect(createOnlineSaveClient({ backend, slotId: '0', schemaVersion: 1 }).read()).rejects.toMatchObject({ code: 'invalid_online_save' })
    backend.onlineRead.mockResolvedValueOnce(response({ ...update, writer: 'foreign' }))
    await expect(account.read()).rejects.toMatchObject({ code: 'invalid_online_save' })
    expect(backend.onlineCommit).not.toHaveBeenCalled()
  })
  it('refuses unentitled numbered records before calling the native transport', () => {
    const backend = { onlineRead: vi.fn(), onlineCommit: vi.fn() }
    for (const slotId of ['1', '2', 'dev', 'sandbox']) {
      expect(() => createOnlineSaveClient({ backend, slotId, schemaVersion: 1 })).toThrow('online_slot_locked')
    }
    expect(backend.onlineRead).not.toHaveBeenCalled()
    expect(backend.onlineCommit).not.toHaveBeenCalled()
  })

})
