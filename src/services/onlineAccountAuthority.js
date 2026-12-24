import { createOnlineSaveClient } from './onlineSaveClient'
import { createOnlineOperationJournal, createOnlineSaveSession } from './onlineSaveSession'
import { OnlineSaveError } from './onlineSaveProtocol'
import { initialOnlineAccount, parseOnlineAccount, settleOnlineAccount, onlineAccountStatus,
  renameOnlineAccountSlot, spendOnlineMinuteAttempt, spendOnlineFreePractice, ONLINE_NATIVE_FREE_SLOT } from './onlineAccountModel'

const ACCOUNT_SLOT = 'account'
const fail = code => { throw new OnlineSaveError(code) }
const sameScope = (a, b) => Boolean(a && b && a.accountToken === b.accountToken && a.playerToken === b.playerToken && a.writer === b.writer)

// Account-level writes use their own short-lived writer and durable journal.
// The numbered game lease and clock never stand in for the account record.
// A device cannot rebase a failed debit or rename onto another player's state.
export const createOnlineAccountAuthority = ({ backend, storage, namespace, schemaVersion,
  getInitialSlots = () => [], getGameScope, makeId = () => crypto.randomUUID() }) => {
  const rawClient = createOnlineSaveClient({ backend, slotId: ACCOUNT_SLOT, schemaVersion })
  const requireScope = expected => {
    const scope = getGameScope()
    if (!scope || (expected && !sameScope(scope, expected))) fail('account_changed')
    return scope
  }
  const client = {
    ...rawClient,
    read: expected => rawClient.read(requireScope(expected)),
    commit: (parent, operation, options) => {
      requireScope(parent)
      return rawClient.commit(parent, operation, options)
    },
  }
  const journal = createOnlineOperationJournal({ storage, namespace, slotId: ACCOUNT_SLOT })
  const session = createOnlineSaveSession({
    client, journal, makeId,
    simulateOffline: (payload, { fromMs, toMs }) => JSON.stringify(settleOnlineAccount(payload, fromMs, toMs)),
  })
  let running = false
  let refreshing = null

  const transact = async (mutate, { takeover = false } = {}) => {
    if (running) return { ok: false, reason: 'pending_operation' }
    running = true
    let acknowledged
    try {
      const scope = requireScope()
      if (typeof navigator !== 'undefined' && navigator.onLine === false) fail('server_error')
      let view = await session.open()
      requireScope(scope)
      if (view.status === 'another_device_active') {
        if (!takeover) return { ok: false, reason: view.status }
        view = await session.continueHere()
      }
      if (view.status === 'migration_required') {
        // Only verified account-record absence enters here. Slot labels are
        // presentation metadata. Never import installation-local attempt credit
        // or a mock purchase into this shared competitive account.
        view = await session.initialize({ progress: JSON.stringify(initialOnlineAccount(getInitialSlots(scope))), buyUnitMode: false })
      }
      if (view.status === 'offline_choice') {
        view = await session.chooseOffline({ percent: 50, expectedRevision: view.offer.revision })
      }
      if (view.status !== 'ready') fail('online_not_ready')
      let accepted = true
      if (mutate) {
        view = await session.checkpoint({
          expectedRevision: view.revision,
          reduce: before => {
            const { fromMs, observedMs } = before.liveWindow
            const settled = settleOnlineAccount(before.progress, fromMs, observedMs)
            const result = mutate(settled, observedMs)
            accepted = result.accepted
            return { progress: JSON.stringify(result.state), buyUnitMode: false }
          },
        })
      }
      requireScope(scope)
      if (view.status !== 'ready') fail('commit_unconfirmed')
      acknowledged = { ok: true, accepted, status: onlineAccountStatus(parseOnlineAccount(view.progress), view.liveWindow.observedMs) }
      // A confirmed operation remains confirmed if abandoning this short
      // lease times out. Recovery uses its journal before the next action.
      try { await session.release() } catch { acknowledged.releasePending = true }
      return acknowledged
    } catch (error) {
      if (acknowledged) return acknowledged
      return { ok: false, reason: error?.code ?? 'server_error' }
    } finally { running = false }
  }

  return {
    refresh: options => {
      if (refreshing) return refreshing
      const result = transact(null, options)
      refreshing = result
      void result.finally(() => { if (refreshing === result) refreshing = null })
      return result
    },
    renameSlot: (slotId, name, options) => slotId !== ONLINE_NATIVE_FREE_SLOT
      ? Promise.resolve({ ok: false, reason: 'online_slot_locked' })
      : transact(state => ({
      state: renameOnlineAccountSlot(state, slotId, typeof name === 'string' ? name.trim() : name), accepted: true,
    }), options),
    spendMinuteAttempt: (matchId, requestId, options) => transact((state, observedMs) =>
      spendOnlineMinuteAttempt(state, matchId, requestId, observedMs), options),
    spendFreePractice: (requestId, options) => transact(state => spendOnlineFreePractice(state, requestId), options),
  }
}
