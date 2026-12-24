import { describe, expect, it } from 'vitest'
import { createOnlineAccountAuthority } from './onlineAccountAuthority'
import { initialOnlineAccount, parseOnlineAccount, settleOnlineAccount, spendOnlineMinuteAttempt } from './onlineAccountModel'
import { MINUTE_ATTEMPT_INTERVAL_MS } from 'services/minuteMatch/attempts'

const phone = { accountToken: 'apple', playerToken: 'gc', writer: 'phone' }
const pad = { ...phone, writer: 'pad' }
const matchId = 'match-v1-00000000000000000000000000000000'
const requestId = '00000000-0000-4000-8000-000000000001'
const anotherRequest = '00000000-0000-4000-8000-000000000002'
const memoryStorage = () => {
  const values = new Map()
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => void values.set(key, value), removeItem: key => void values.delete(key) }
}

const harness = () => {
  let canonical = null, version = 0, time = 10_000, unavailable = false, loseDebit = false, id = 0
  const writes = []
  const backend = scope => ({
    async onlineRead({ slotId }) {
      expect(slotId).toBe('account')
      if (unavailable) throw { code: 'server_error' }
      return { ...scope, ...(canonical ?? {}) }
    },
    async onlineCommit(request) {
      expect(request.slotId).toBe('account')
      expect(request.accountToken).toBe(scope.accountToken)
      expect(request.playerToken).toBe(scope.playerToken)
      if (unavailable) throw { code: 'server_error' }
      if (request.version !== canonical?.version) throw { code: 'backup_changed' }
      const operation = JSON.parse(request.payload)
      canonical = { version: String(++version), savedAtMs: time += 1000, payload: request.payload }
      writes.push(operation)
      if (loseDebit && operation.operationKind === 'checkpoint' &&
        JSON.parse(operation.progress).bank.spent.length > 0) {
        loseDebit = false; unavailable = true; throw { code: 'server_error' }
      }
      return { ...scope, ...canonical }
    },
  })
  return {
    writes,
    advance: ms => { time += ms },
    dropNextDebitAck: () => { loseDebit = true },
    reconnect: () => { unavailable = false },
    // Represent a native lease-free account CAS, independently of JS writer.
    watchDebit: (match, request) => {
      const old = JSON.parse(canonical.payload)
      expect(old.writer).toBeNull()
      const observed = canonical.savedAtMs
      const settled = settleOnlineAccount(old.progress, old.cursorMs ?? observed, observed)
      const result = spendOnlineMinuteAttempt(settled, match, request, observed)
      const next = { ...old, revision: old.revision + 1, cursorMs: observed,
        operationId: 'native-watch-' + (++id), operationKind: 'accountUpdate', progress: JSON.stringify(result.state) }
      canonical = { version: String(++version), savedAtMs: time += 1000, payload: JSON.stringify(next) }
      return result.accepted
    },
    state: () => parseOnlineAccount(JSON.parse(canonical.payload).progress),
    authority: (scope = phone, storage = memoryStorage(), getGameScope = () => scope) =>
      createOnlineAccountAuthority({ backend: backend(scope), storage, namespace: 'test',
        schemaVersion: 1, getInitialSlots: () => [{ id: '0', name: 'My run' }], getGameScope, makeId: () => `op-${++id}` }),
  }
}

describe('shared online account metadata and minute bank', () => {
  it('starts the shared bank fresh, confirms a slot rename and makes it visible to another installation', async () => {
    const h = harness(), first = h.authority()
    const ready = await first.refresh()
    expect(ready).toMatchObject({ ok: true, status: { names: { 0: 'My run' }, minute: { balance: 1 } } })
    const renamed = await first.renameSlot('0', 'New run')
    expect(renamed.status.names[0]).toBe('New run')
    const second = await h.authority(pad).refresh()
    expect(second.status.names[0]).toBe('New run')
    expect(second.status.minute.balance).toBe(1)
  })

  it('keeps extra native slots locked without acquiring or altering the account ledger', async () => {
    const h = harness(), a = h.authority()
    await a.refresh()
    const before = h.writes.length
    expect(await a.renameSlot('1', 'Not entitled')).toMatchObject({ ok: false, reason: 'online_slot_locked' })
    expect(await a.renameSlot('2', 'Not entitled')).toMatchObject({ ok: false, reason: 'online_slot_locked' })
    expect(h.writes).toHaveLength(before)
    expect(h.state().names).toEqual({ '0': 'My run', '1': 'Game 2', '2': 'Game 3' })
  })

  it('debits one shared attempt per match admission and denies replays with another request ID', async () => {
    const h = harness(), first = h.authority()
    await first.refresh()
    const paid = await first.spendMinuteAttempt(matchId, requestId)
    expect(paid).toMatchObject({ ok: true, accepted: true, status: { minute: { balance: 0 } } })
    const same = await first.spendMinuteAttempt(matchId, requestId)
    expect(same.accepted).toBe(true)
    const replay = await h.authority(pad).spendMinuteAttempt(matchId, anotherRequest)
    expect(replay).toMatchObject({ ok: true, accepted: false, status: { minute: { balance: 0 } } })
    expect(h.state().bank.spent).toHaveLength(1)
    h.advance(MINUTE_ATTEMPT_INTERVAL_MS)
    const refilled = await first.refresh()
    expect(refilled.status.minute.balance).toBe(1)
  })

  it('sees a native Watch debit in the same bank, and rejects a duplicate phone admission', async () => {
    const h = harness(), first = h.authority()
    await first.refresh()
    expect(h.watchDebit(matchId, requestId)).toBe(true)
    expect(h.watchDebit(matchId, requestId)).toBe(true)
    expect(await h.authority(pad).refresh()).toMatchObject({ ok: true, status: { minute: { balance: 0 } } })
    expect(await first.spendMinuteAttempt(matchId, anotherRequest)).toMatchObject({ ok: true, accepted: false })
    expect(h.state().bank.spent).toEqual([{ matchId, requestId }])
  })
  it('recovers a lost debit acknowledgement as the same immutable request without spending twice', async () => {
    const h = harness(), first = h.authority()
    await first.refresh()
    h.dropNextDebitAck()
    expect(await first.spendMinuteAttempt(matchId, requestId)).toMatchObject({ ok: false, reason: 'commit_unconfirmed' })
    h.reconnect()
    expect(await first.spendMinuteAttempt(matchId, requestId)).toMatchObject({ ok: true, accepted: true })
    expect(h.state().bank.spent).toEqual([{ matchId, requestId }])
    expect(h.state().bank.balance).toBe(0)
  })

  it('does not use an old scope or a device clock to grant account credit', async () => {
    const h = harness()
    let scope = phone
    const a = h.authority(phone, memoryStorage(), () => scope)
    await a.refresh()
    const count = h.writes.length
    scope = null
    expect(await a.renameSlot('0', 'Wrong scope')).toMatchObject({ ok: false, reason: 'account_changed' })
    expect(h.writes).toHaveLength(count)
    const state = settleOnlineAccount(initialOnlineAccount(), 1000, 2000)
    expect(() => settleOnlineAccount(state, 2000, 1000)).toThrow('invalid_server_time')
    expect(spendOnlineMinuteAttempt(state, matchId, requestId, 2000).state.bank.balance).toBe(0)
  })
})
