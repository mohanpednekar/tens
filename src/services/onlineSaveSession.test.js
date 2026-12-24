import { describe, expect, it } from 'vitest'
import { createOnlineSaveClient } from './onlineSaveClient'
import { createOnlineOperationJournal, createOnlineSaveSession } from './onlineSaveSession'
import { initializeOnlineEnvelope } from './onlineSaveProtocol'

const memoryStorage = () => {
  const values = new Map()
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => void values.set(key, value), removeItem: key => void values.delete(key) }
}
const identity = { accountToken: 'icloud', playerToken: 'gamekit', writer: 'phone' }
const seed = initializeOnlineEnvelope({ operationId: 'init', progress: 'seed' })
const cloudHarness = () => {
  let canonical = { ...identity, version: '1', savedAtMs: 1000, payload: JSON.stringify(seed) }
  let sequence = 1
  let loseAck = false
  let unavailable = false
  const writes = []
  return {
    writes,
    loseNextAck() { loseAck = true },
    setUnavailable(value) { unavailable = value },
    changeIdentity() { canonical = { ...canonical, playerToken: 'other' } },
    backend: {
      async onlineRead() { if (unavailable) throw { code: 'server_error' }; return { ...canonical } },
      async onlineCommit(request) {
        if (unavailable) throw { code: 'server_error' }
        if (request.version !== canonical.version) throw { code: 'backup_changed' }
        writes.push(request.payload)
        canonical = { ...canonical, payload: request.payload, version: String(++sequence), savedAtMs: canonical.savedAtMs + 10000 }
        if (loseAck) { loseAck = false; unavailable = true; throw { code: 'server_error' } }
        return { ...canonical }
      },
    },
  }
}
const setup = (cloud, storage = memoryStorage(), suffix = 'a') => {
  let id = 0
  return createOnlineSaveSession({
    client: createOnlineSaveClient({ backend: cloud.backend, slotId: '0', schemaVersion: 1 }),
    journal: createOnlineOperationJournal({ storage, namespace: 'tens-alpha', slotId: '0' }),
    makeId: () => `${suffix}-${++id}`,
    simulateOffline: (progress, { elapsedSeconds, percent }) => `${progress}+${elapsedSeconds}*${percent}`,
  })
}

describe('online session authority gate', () => {
  it('exposes no writable gameplay until the canonical offline choice is committed', async () => {
    const cloud = cloudHarness()
    const session = setup(cloud)
    expect((await session.open()).status).toBe('offline_choice')
    expect(session.view().progress).toBeUndefined()
    // A request during an unsettled choice must not send a checkpoint.
    await expect(session.checkpoint({ expectedRevision: 1, reduce: () => ({ progress: 'bad', buyUnitMode: false }) }))
      .rejects.toMatchObject({ code: 'online_not_ready' })
    // Reopen after rejection; only confirmed canonical data is returned.
    await session.open()
    const before = cloud.writes.length
    const ready = await session.chooseOffline({ percent: 50 })
    expect(ready.status).toBe('ready')
    expect(ready.progress).toBe('seed+20*50')
    expect(cloud.writes.length).toBe(before + 1)
    expect((await session.checkpoint({ expectedRevision: ready.revision, reduce: state => ({ ...state, progress: state.progress + '+tick' }) })).progress)
      .toBe('seed+20*50+tick')
  })

  it('persists an exact pending 100% claim across ambiguous acknowledgement, without replaying its reward', async () => {
    const cloud = cloudHarness()
    const storage = memoryStorage()
    const first = setup(cloud, storage, 'one')
    await first.open()
    cloud.loseNextAck()
    await expect(first.chooseOffline({ percent: 100, rewarded: true })).rejects.toMatchObject({ code: 'commit_unconfirmed' })
    expect(first.view().status).toBe('blocked')
    cloud.setUnavailable(false)
    const second = setup(cloud, storage, 'two')
    await second.open()
    expect(second.view().offer.progress).toBe('seed+10*100')
    expect(cloud.writes.filter(payload => JSON.parse(payload).operationKind === 'offlineClaim')).toHaveLength(1)
    const ready = await second.chooseOffline({ percent: 50 })
    expect(ready.progress).toBe('seed+10*100+10*50')
  })

  it('keeps the unsettled server interval across a lost live acknowledgement and handoff', async () => {
    const cloud = cloudHarness()
    const session = setup(cloud)
    await session.open()
    await session.chooseOffline({ percent: 50 })
    let ready = session.view()
    expect(ready.liveWindow.elapsedMs).toBe(0)
    const heartbeat = await session.checkpoint({ expectedRevision: ready.revision, reduce: state => state })
    expect(heartbeat.liveWindow.elapsedMs).toBe(10000)
    cloud.loseNextAck()
    await expect(session.checkpoint({
      expectedRevision: heartbeat.revision, elapsedMs: 5000,
      reduce: before => ({ ...before, progress: before.progress + '+5s' }),
    })).rejects.toMatchObject({ code: 'commit_unconfirmed' })
    cloud.setUnavailable(false)
    await session.open()
    // The exact pending command was recovered; only the rest of the interval
    // is included in the next offline offer (never replay the settled 5 sec).
    expect(session.view().offer.fromMs).toBe(heartbeat.liveWindow.fromMs + 5000)
    const live = cloud.writes.map(JSON.parse).filter(op => op.operationKind === 'checkpoint')
    expect(live).toHaveLength(2)
    expect(live[1].cursorMs).toBe(heartbeat.liveWindow.fromMs + 5000)
    expect(session.view().offer.progress).toContain('+5s')
  })

  it('recovers an exact lost reset acknowledgement without erasing again or replaying the old interval', async () => {
    const cloud = cloudHarness()
    const storage = memoryStorage()
    const first = setup(cloud, storage, 'reset-first')
    await first.open()
    const previous = await first.chooseOffline({ percent: 50 })
    cloud.loseNextAck()
    await expect(first.reset({ expectedRevision: previous.revision, progress: 'fresh' }))
      .rejects.toMatchObject({ code: 'commit_unconfirmed' })
    expect(first.view().status).toBe('blocked')
    cloud.setUnavailable(false)
    const second = setup(cloud, storage, 'reset-reopen')
    await second.open()
    expect(second.view().offer.progress).toBe('fresh')
    expect(second.view().offer.fromMs).toBe(previous.liveWindow.observedMs + 10000)
    expect(cloud.writes.map(JSON.parse).filter(op => op.operationKind === 'reset')).toHaveLength(1)
    const ready = await second.chooseOffline({ percent: 50 })
    expect(ready.progress).toBe('fresh+10*50')
    expect(ready.confirmed.writerEpoch).toBe(previous.confirmed.writerEpoch + 2)
  })

  it('requires explicit completion for the full reward and does not send an unauthorized claim', async () => {
    const cloud = cloudHarness()
    const session = setup(cloud)
    await session.open()
    await expect(session.chooseOffline({ percent: 100 })).rejects.toMatchObject({ code: 'reward_not_authorized' })
    expect(cloud.writes).toHaveLength(1)
  })

  it('does not checkpoint after release and never returns a local fallback on connection failure', async () => {
    const cloud = cloudHarness()
    const session = setup(cloud)
    await session.open()
    await session.chooseOffline({ percent: 50 })
    expect((await session.release()).status).toBe('suspended')
    cloud.setUnavailable(true)
    await expect(session.open()).rejects.toMatchObject({ code: 'server_error' })
    expect(session.view().progress).toBeUndefined()
  })

  it('suspending during a commit never re-enables gameplay from a late response', async () => {
    const cloud = cloudHarness()
    const underlying = cloud.backend.onlineCommit
    let unblock
    const pause = new Promise(resolve => { unblock = resolve })
    const session = setup(cloud)
    await session.open()
    cloud.backend.onlineCommit = async request => {
      const result = await underlying(request)
      await pause
      return result
    }
    const result = session.chooseOffline({ percent: 50 })
    session.suspend()
    unblock()
    await expect(result).rejects.toMatchObject({ code: 'session_suspended' })
    expect(session.view().status).toBe('suspended')
    expect(session.view().progress).toBeUndefined()
    expect(cloud.writes.filter(payload => JSON.parse(payload).operationKind === 'offlineClaim')).toHaveLength(1)
  })

  it('quarantines a superseded intent without deleting its immutable audit record', () => {
    const storage = memoryStorage()
    const journal = createOnlineOperationJournal({ storage, namespace: 'alpha', slotId: '0' })
    const parent = { ...identity, version: null }
    const intent = { parent, operation: seed, allowTakeover: false }
    journal.write(identity, intent)
    expect(() => journal.quarantine(identity, 'wrong')).toThrow('pending_operation')
    journal.quarantine(identity, 'init')
    expect(journal.read(identity)).toBeNull()
    const key = `tens_online_pending_v1:${JSON.stringify(['alpha', '0', identity.accountToken, identity.playerToken, identity.writer])}:quarantined:"init"`
    expect(JSON.parse(storage.getItem(key))).toEqual(intent)
  })

  it('scopes the persisted pending command by account, player, installation and slot', () => {
    const storage = memoryStorage()
    const journal = createOnlineOperationJournal({ storage, namespace: 'alpha', slotId: '0' })
    const parent = { ...identity, version: null }
    journal.write(identity, { parent, operation: seed, allowTakeover: false })
    expect(journal.read(identity).operation).toEqual(seed)
    expect(journal.read({ ...identity, playerToken: 'other' })).toBeNull()
    expect(createOnlineOperationJournal({ storage, namespace: 'alpha', slotId: '1' }).read(identity)).toBeNull()
    expect(() => journal.clear(identity, 'another-op')).toThrow('pending_operation')
    journal.clear(identity, 'init')
    expect(journal.read(identity)).toBeNull()
  })
})
