import {
  acquireOnlineWriter, initializeOnlineEnvelope, onlineCursor, onlineCheckpointWindow, OnlineSaveError, ONLINE_NATIVE_FREE_SLOT,
  prepareOnlineCheckpoint, prepareOnlineOfflineClaim, prepareOnlineReset, reconcileOnlineOperation,
  releaseOnlineWriter, validateOnlineEnvelope,
} from './onlineSaveProtocol.js'

const fail = code => { throw new OnlineSaveError(code) }
const isSameIdentity = (a, b) => a.accountToken === b.accountToken && a.playerToken === b.playerToken && a.writer === b.writer
const isSameParent = (a, b) => isSameIdentity(a, b) && a.version === b.version

// The journal holds *one immutable pending command*, not a mutable offline save.
// Its key must include the app/environment and save slot; the Apple scope and
// installation are also part of the key. An old account's journal is quarantined.
export const createOnlineOperationJournal = ({ storage, namespace, slotId }) => {
  const journalKey = scope => `tens_online_pending_v1:${JSON.stringify([namespace, slotId, scope.accountToken, scope.playerToken, scope.writer])}`
  const seenKey = scope => `${journalKey(scope)}:canonical-seen`
  return {
    hasSeen(scope) { return storage.getItem(seenKey(scope)) === '1' },
    markSeen(scope) {
      storage.setItem(seenKey(scope), '1')
      if (storage.getItem(seenKey(scope)) !== '1') fail('storage_error')
    },
    read(scope) {
      const raw = storage.getItem(journalKey(scope))
      if (raw === null) return null
      try {
        const pending = JSON.parse(raw)
        if (!pending?.parent || !isSameIdentity(pending.parent, scope) ||
            (pending.parent.version !== null && typeof pending.parent.version !== 'string')) fail('invalid_pending_operation')
        validateOnlineEnvelope(pending.operation)
        return pending
      } catch { fail('invalid_pending_operation') }
    },
    write(scope, pending) {
      const raw = JSON.stringify(pending)
      const key = journalKey(scope)
      const existing = storage.getItem(key)
      if (existing !== null && existing !== raw) fail('pending_operation')
      storage.setItem(key, raw)
      if (storage.getItem(key) !== raw) fail('storage_error')
    },
    quarantine(scope, operationId) {
      const key = journalKey(scope)
      const raw = storage.getItem(key)
      if (raw === null) return
      const pending = JSON.parse(raw)
      if (pending?.operation?.operationId !== operationId) fail('pending_operation')
      const archiveKey = `${key}:quarantined:${JSON.stringify(operationId)}`
      const existing = storage.getItem(archiveKey)
      if (existing !== null && existing !== raw) fail('operation_collision')
      storage.setItem(archiveKey, raw)
      if (storage.getItem(archiveKey) !== raw) fail('storage_error')
      storage.removeItem(key)
      if (storage.getItem(key) !== null) fail('storage_error')
    },
    clear(scope, operationId) {
      const key = journalKey(scope)
      const raw = storage.getItem(key)
      if (raw === null) return
      const pending = JSON.parse(raw)
      if (pending?.operation?.operationId !== operationId) fail('pending_operation')
      storage.removeItem(key)
      if (storage.getItem(key) !== null) fail('storage_error')
    },
  }
}

// A session is the only authority admitted to gameplay. No local save is
// loaded after launch and no reducer is applied while an outcome is ambiguous.
// The UI may display an acknowledged snapshot or a pending animation, but may
// not credit or persist a speculative action.
export const createOnlineSaveSession = ({ client, journal, simulateOffline, makeId = () => crypto.randomUUID() }) => {
  let current = null
  let status = 'starting'
  let inFlight = false
  let lifecycle = 0
  let blockedCode = null
  let offer = null
  const listeners = new Set()
  const view = () => ({
    status, blockedCode, offer,
    ...(status === 'migration_required' && current ? { migrationScope: {
      accountToken: current.accountToken, playerToken: current.playerToken, writer: current.writer,
    } } : {}),
    ...(current?.envelope && ['ready', 'settling', 'suspended', 'blocked'].includes(status) &&
        !['account_changed', 'no_account'].includes(blockedCode) &&
        ['offlineClaim', 'checkpoint', 'release', 'reset'].includes(current.envelope.operationKind) ? {
      confirmed: { progress: current.envelope.progress, revision: current.envelope.revision,
        buyUnitMode: current.envelope.buyUnitMode, serverObservedMs: current.savedAtMs,
        slotId: client.slotId, writerEpoch: current.envelope.epoch },
    } : {}),
    ...(status === 'ready' && current?.envelope ? {
      progress: current.envelope.progress, revision: current.envelope.revision,
      buyUnitMode: current.envelope.buyUnitMode,
      liveWindow: onlineCheckpointWindow(current),
    } : {}),
  })
  const publish = (next, code = null, nextOffer = null) => {
    status = next
    blockedCode = code
    offer = nextOffer
    for (const listener of listeners) listener(view())
  }

  const guarded = async work => {
    if (inFlight) fail('pending_operation')
    inFlight = true
    const generation = lifecycle
    const requireCurrent = () => { if (generation !== lifecycle) fail('session_suspended') }
    try { return await work(requireCurrent) }
    catch (error) {
      if (generation === lifecycle) publish('blocked', error?.code ?? 'server_error')
      throw error
    } finally { inFlight = false }
  }

  const commit = async (parent, operation, options = {}) => {
    const pending = { parent: {
      accountToken: parent.accountToken, playerToken: parent.playerToken, writer: parent.writer,
      version: parent.version,
    }, operation, allowTakeover: Boolean(options.allowTakeover) }
    // Never send a proposed snapshot whose exact bytes/ID aren't in a durable journal.
    journal.write(parent, pending)
    const result = await client.commit(parent, operation, options)
    if (!isSameIdentity(result, parent) || reconcileOnlineOperation(result, operation) !== 'committed') fail('commit_unconfirmed')
    // The server is authoritative even if local cleanup failed. Keep the journal
    // intact, stop play and reconcile the exact receipt before resuming.
    journal.markSeen(parent)
    journal.clear(parent, operation.operationId)
    current = result
    return result
  }

  const recover = async (remote, requireCurrent) => {
    const pending = journal.read(remote)
    if (!pending) return remote
    if (reconcileOnlineOperation(remote, pending.operation) === 'committed') {
      journal.markSeen(remote)
      journal.clear(remote, pending.operation.operationId)
      return remote
    }
    if (!isSameParent(remote, pending.parent)) {
      // A different writer may already have advanced. Never rebase an offline
      // claim, action, spend or reward on a different canonical parent.
      // Preserve the durable intent for explicit reconciliation/review.
      fail('pending_operation_superseded')
    }
    requireCurrent()
    const confirmed = await client.commit(remote, pending.operation, { allowTakeover: pending.allowTakeover === true })
    if (!isSameIdentity(remote, confirmed) || reconcileOnlineOperation(confirmed, pending.operation) !== 'committed') fail('commit_unconfirmed')
    journal.markSeen(remote)
    journal.clear(remote, pending.operation.operationId)
    return confirmed
  }

  const exposeOffer = acquired => {
    const fromMs = onlineCursor(acquired)
    const toMs = acquired.savedAtMs
    if (toMs < fromMs) fail('invalid_server_time')
    publish('offline_choice', null, {
      fromMs, toMs, elapsedSeconds: (toMs - fromMs) / 1000, revision: acquired.envelope.revision,
      // The choice screen may read the canonical save to derive its cap. It
      // must not load local progress even while rendering this preview.
      progress: acquired.envelope.progress,
    })
    return view()
  }

  const acquire = async (remote, explicitTakeover, requireCurrent) => {
    requireCurrent()
    const writer = remote.writer
    const envelope = remote.envelope
    if (!envelope) fail('missing_online_save')
    if (envelope.writer !== null && envelope.writer !== writer && !explicitTakeover) {
      current = remote
      publish('another_device_active')
      return view()
    }
    const acquired = await commit(remote, acquireOnlineWriter(remote, {
      writer, operationId: makeId(), allowTakeover: explicitTakeover,
    }), { allowTakeover: explicitTakeover })
    requireCurrent()
    return exposeOffer(acquired)
  }

  return {
    view,
    // Private scope projection for an account-level operation. Never log or
    // display the account/player tokens. A suspended or blocked game cannot
    // authorize a new shared-account mutation.
    scope() {
      return current && ['ready', 'settling'].includes(status) && !blockedCode
        ? { accountToken: current.accountToken, playerToken: current.playerToken, writer: current.writer, writerEpoch: current.envelope.epoch }
        : null
    },
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener) },
    // The first read is authoritative. A missing record is never inferred from
    // a denied/failed request, and migration must be separately validated.
    open: () => guarded(async requireCurrent => {
      publish('starting')
      const remote = await client.read()
      requireCurrent()
      current = remote
      current = await recover(remote, requireCurrent)
      requireCurrent()
      if (!current.envelope) {
        if (journal.hasSeen(current)) fail('canonical_missing')
        publish('migration_required')
        return view()
      }
      journal.markSeen(current)
      return acquire(current, false, requireCurrent)
    }),
    initialize: ({ progress, buyUnitMode, migrationProof }) => guarded(async requireCurrent => {
      if (status !== 'migration_required' || current?.version !== null) fail('migration_not_approved')
      publish('starting')
      // The caller supplies an explicitly validated same-identity legacy or
      // fresh source. No local timestamp crosses into the canonical record.
      const parent = current
      const remote = await client.read(parent)
      requireCurrent()
      if (remote.version !== null) {
        current = remote
        return acquire(remote, false, requireCurrent)
      }
      await commit(remote, initializeOnlineEnvelope({ progress, buyUnitMode, migrationProof, operationId: makeId() }))
      requireCurrent()
      return acquire(current, false, requireCurrent)
    }),
    continueHere: () => guarded(async requireCurrent => {
      if (status !== 'another_device_active' || !current) fail('invalid_takeover')
      publish('starting')
      const parent = await client.read(current)
      requireCurrent()
      current = parent
      return acquire(parent, true, requireCurrent)
    }),
    // Only an explicit recovery action can retire a superseded command. Keep
    // its read-only audit bytes; never silently rebase an ambiguous paid reward.
    recoverSuperseded: () => guarded(async requireCurrent => {
      if (status !== 'blocked' || blockedCode !== 'pending_operation_superseded' || !current) fail('no_superseded_operation')
      const remote = await client.read(current)
      requireCurrent()
      const pending = journal.read(remote)
      if (!pending || isSameParent(remote, pending.parent)) fail('pending_operation')
      if (reconcileOnlineOperation(remote, pending.operation) === 'committed') {
        journal.clear(remote, pending.operation.operationId)
      } else {
        journal.quarantine(remote, pending.operation.operationId)
      }
      current = remote
      return acquire(remote, false, requireCurrent)
    }),
    chooseOffline: ({ percent, rewarded = false, expectedRevision }) => guarded(async requireCurrent => {
      const wasSuspended = status === 'suspended'
      // A rewarded video may complete after network loss. Journal its exact
      // acquired revision, never attach the callback to a later acquisition.
      if (!current || (expectedRevision !== undefined && current.envelope?.revision !== expectedRevision) ||
          (status !== 'offline_choice' && !(wasSuspended && rewarded && expectedRevision === current.envelope?.revision &&
              current.envelope.operationKind === 'acquire'))) fail('offline_choice_required')
      if (percent !== 50 && !(percent === 100 && rewarded)) fail('reward_not_authorized')
      const parent = current
      publish('settling')
      const next = prepareOnlineOfflineClaim(parent, {
        writer: parent.writer, epoch: parent.envelope.epoch, operationId: makeId(),
        percent, allowFull: rewarded, simulate: simulateOffline,
      })
      await commit(parent, next)
      requireCurrent()
      publish(wasSuspended ? 'suspended' : 'ready')
      return view()
    }),
    // UI/game engine can submit an exact immutable candidate derived from the
    // provided acknowledged payload and revision only; commit before gameplay
    // sees the resulting state. No timer or action can run during startup,
    // pending choices, failed writes, account changes or another writer.
    checkpoint: ({ expectedRevision, elapsedMs = 0, reduce }) => guarded(async requireCurrent => {
      if (status !== 'ready' || !current) fail('online_not_ready')
      if (current.envelope.revision !== expectedRevision || typeof reduce !== 'function') fail('stale_revision')
      const parent = current
      publish('settling')
      const candidate = reduce({
        progress: parent.envelope.progress, buyUnitMode: parent.envelope.buyUnitMode,
        revision: parent.envelope.revision, liveWindow: onlineCheckpointWindow(parent),
      })
      if (!candidate || typeof candidate.progress !== 'string' || typeof candidate.buyUnitMode !== 'boolean') fail('invalid_online_save')
      await commit(parent, prepareOnlineCheckpoint(parent, {
        writer: parent.writer, epoch: parent.envelope.epoch, operationId: makeId(),
        progress: candidate.progress, buyUnitMode: candidate.buyUnitMode, elapsedMs,
      }))
      requireCurrent()
      publish('ready')
      return view()
    }),
    // Reset only the exact active numbered game, never the account metadata.
    // The journal persists the reset command before the native CAS; a lost
    // acknowledgement resumes the newly committed state, not the old save.
    reset: ({ expectedRevision, progress }) => guarded(async requireCurrent => {
      if (client.slotId !== ONLINE_NATIVE_FREE_SLOT || status !== 'ready' || !current) fail('online_not_ready')
      if (current.envelope.revision !== expectedRevision) fail('stale_revision')
      const parent = current
      publish('settling')
      await commit(parent, prepareOnlineReset(parent, {
        writer: parent.writer, epoch: parent.envelope.epoch, operationId: makeId(), progress,
      }))
      requireCurrent()
      publish('ready')
      return view()
    }),
    // Call from app lifecycle while still connected. On failure play remains
    // frozen and the exact pending release is reconciled on next open.
    release: () => guarded(async requireCurrent => {
      if (status !== 'ready' || !current) fail('online_not_ready')
      const parent = current
      publish('settling')
      await commit(parent, releaseOnlineWriter(parent, {
        writer: parent.writer, epoch: parent.envelope.epoch, operationId: makeId(),
      }))
      requireCurrent()
      publish('suspended')
      return view()
    }),
    // Immediately revoke UI authority on network loss or lifecycle suspension.
    // An already-transmitted write may finish; it cannot remount gameplay from
    // a stale callback. The durable journal is recovered on the next open.
    suspend() {
      lifecycle += 1
      publish('suspended')
    },
  }
}
