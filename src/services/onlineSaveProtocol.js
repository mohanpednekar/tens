// Native online progress protocol. This is deliberately independent of React,
// localStorage, the simulation clock and the legacy device-backup bridge.
// One cloud record contains both the committed progress and its writer fence.
// A cloud transport must atomically compare its record version before writing.

export const ONLINE_SAVE_FORMAT = 1
// Current native store catalog has one included game; no additional-slot
// product exists. The separate account record never grants slot access.
export const ONLINE_NATIVE_FREE_SLOT = '0'
// One active checkpoint may settle only previously observed server time.
// Longer gaps must re-enter canonical offline reconciliation.
export const ONLINE_LIVE_STEP_MS = 100
export const ONLINE_MAX_LIVE_WINDOW_MS = 5000
const isSafeInt = n => Number.isSafeInteger(n) && n >= 0
const isId = s => typeof s === 'string' && s.length > 0 && s.length <= 128
const isTimestamp = t => Number.isSafeInteger(t) && t > 0
const isProgress = payload => typeof payload === 'string' && payload.length > 0
const sourcePattern = /^(legacy|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/
export const isOnlineMigrationProof = proof => Boolean(proof && typeof proof.sourceId === 'string' && sourcePattern.test(proof.sourceId) &&
  typeof proof.fingerprint === 'string' && /^[0-9a-f]{64}$/.test(proof.fingerprint))
const sameProof = (a, b) => !a && !b || Boolean(a && b && a.sourceId === b.sourceId && a.fingerprint === b.fingerprint)
const kinds = new Set(['initialize', 'acquire', 'checkpoint', 'offlineClaim', 'release', 'reset', 'accountUpdate'])

export class OnlineSaveError extends Error {
  constructor(code) { super(code); this.code = code }
}
const reject = code => { throw new OnlineSaveError(code) }
const invariant = (condition, code = 'invalid_online_save') => { if (!condition) reject(code) }

export const validateOnlineEnvelope = value => {
  invariant(value && value.format === ONLINE_SAVE_FORMAT && isSafeInt(value.revision) &&
    isSafeInt(value.epoch) && (value.writer === null || isId(value.writer)) &&
    (value.cursorMs === null || isTimestamp(value.cursorMs)) && isProgress(value.progress) && typeof value.buyUnitMode === 'boolean' &&
    isId(value.operationId) && kinds.has(value.operationKind))
  invariant(value.migrationProof == null || isOnlineMigrationProof(value.migrationProof))
  if (value.operationKind === 'offlineClaim') {
    invariant(value.claim && isTimestamp(value.claim.fromMs) && isTimestamp(value.claim.toMs) &&
      value.claim.toMs >= value.claim.fromMs && [50, 100].includes(value.claim.percent))
  } else {
    invariant(value.claim === null)
  }
  if (value.operationKind === 'accountUpdate') invariant(value.writer === null && value.cursorMs !== null && value.revision > 0 && !value.buyUnitMode && value.migrationProof == null)
  if (value.operationKind === 'reset') invariant(value.cursorMs === null && isId(value.writer) && value.epoch > 0 && value.revision > 0)
  return value
}

// A null cursor means progress was committed at the server modification date
// (initialization or a completed offline choice). Active checkpoints carry
// the exact settled cursor explicitly; the server modification date is only
// an observation. Acquiring/releasing ownership preserves the settled cursor.
export const onlineCursor = snapshot => {
  invariant(snapshot?.envelope != null && isTimestamp(snapshot.savedAtMs))
  const envelope = validateOnlineEnvelope(snapshot.envelope)
  return envelope.cursorMs ?? snapshot.savedAtMs
}

export const initializeOnlineEnvelope = ({ progress, operationId, buyUnitMode = false, migrationProof = null }) => validateOnlineEnvelope({
  format: ONLINE_SAVE_FORMAT, revision: 0, epoch: 0, writer: null,
  cursorMs: null, progress, buyUnitMode, operationId, operationKind: 'initialize', claim: null, migrationProof,
})

const nextRevision = previous => {
  invariant(previous.revision < Number.MAX_SAFE_INTEGER)
  return previous.revision + 1
}

// A claim/read of ownership is a compare-and-swap transaction, not a separate
// lease record. An old writer cannot race past a successful takeover.
export const acquireOnlineWriter = (snapshot, { writer, operationId, allowTakeover = false }) => {
  const previous = validateOnlineEnvelope(snapshot.envelope)
  invariant(isId(writer) && isId(operationId))
  if (previous.writer !== null && previous.writer !== writer && !allowTakeover) reject('another_device_active')
  invariant(previous.epoch < Number.MAX_SAFE_INTEGER)
  return validateOnlineEnvelope({
    ...previous, revision: nextRevision(previous), epoch: previous.epoch + 1, writer,
    cursorMs: onlineCursor(snapshot), operationId, operationKind: 'acquire', claim: null,
  })
}

const requireWriter = (snapshot, { writer, epoch }) => {
  const envelope = validateOnlineEnvelope(snapshot.envelope)
  invariant(isId(writer) && envelope.writer === writer && envelope.epoch === epoch, 'stale_writer')
  return envelope
}

export const onlineCheckpointWindow = snapshot => {
  const fromMs = onlineCursor(snapshot)
  const observedMs = snapshot.savedAtMs
  invariant(observedMs >= fromMs, 'invalid_server_time')
  const elapsedMs = Math.floor((observedMs - fromMs) / ONLINE_LIVE_STEP_MS) * ONLINE_LIVE_STEP_MS
  return { fromMs, observedMs, elapsedMs }
}

export const prepareOnlineCheckpoint = (snapshot, { writer, epoch, operationId, progress, elapsedMs = 0, buyUnitMode = snapshot.envelope.buyUnitMode }) => {
  const previous = requireWriter(snapshot, { writer, epoch })
  // The initial ownership acquisition must reconcile its entire away interval
  // before any ordinary tick, mutation or checkpoint can be published.
  invariant(previous.operationKind !== 'acquire', 'offline_claim_required')
  const window = onlineCheckpointWindow(snapshot)
  invariant(isSafeInt(elapsedMs) && elapsedMs % ONLINE_LIVE_STEP_MS === 0 &&
    elapsedMs <= window.elapsedMs && elapsedMs <= ONLINE_MAX_LIVE_WINDOW_MS, 'invalid_live_interval')
  return validateOnlineEnvelope({
    ...previous, revision: nextRevision(previous), cursorMs: window.fromMs + elapsedMs, progress, buyUnitMode,
    operationId, operationKind: 'checkpoint', claim: null,
  })
}

// An explicitly confirmed reset discards the numbered game's old state, not
// its identity/provenance or account-level ledger. A new writer epoch fences
// pending ad callbacks and any command created before the reset; a fresh
// server-date cursor never resumes the discarded game's absence.
export const prepareOnlineReset = (snapshot, { writer, epoch, operationId, progress }) => {
  const previous = requireWriter(snapshot, { writer, epoch })
  invariant(previous.operationKind !== 'acquire', 'offline_claim_required')
  invariant(previous.epoch < Number.MAX_SAFE_INTEGER && operationId !== previous.operationId)
  return validateOnlineEnvelope({
    ...previous, revision: nextRevision(previous), epoch: previous.epoch + 1,
    cursorMs: null, progress, operationId, operationKind: 'reset', claim: null,
  })
}

export const prepareOnlineOfflineClaim = (snapshot, { writer, epoch, operationId, percent, simulate, allowFull = false }) => {
  const previous = requireWriter(snapshot, { writer, epoch })
  invariant(previous.operationKind === 'acquire', 'offline_claim_required')
  invariant(percent === 50 || (percent === 100 && allowFull), 'reward_not_authorized')
  invariant(typeof simulate === 'function')
  const fromMs = onlineCursor(snapshot)
  const toMs = snapshot.savedAtMs
  invariant(toMs >= fromMs, 'invalid_server_time')
  const progress = simulate(previous.progress, { fromMs, toMs, elapsedSeconds: (toMs - fromMs) / 1000, percent, buyUnitMode: previous.buyUnitMode })
  // The settled cursor is the server date of the claim commit, including
  // time spent on the decision/ad. That time is not offered a second time.
  // This operation closes the entire interval, not just the credited fraction.
  return validateOnlineEnvelope({
    ...previous, revision: nextRevision(previous), cursorMs: null, progress,
    operationId, operationKind: 'offlineClaim', claim: { fromMs, toMs, percent },
  })
}

export const releaseOnlineWriter = (snapshot, { writer, epoch, operationId }) => {
  const previous = requireWriter(snapshot, { writer, epoch })
  return validateOnlineEnvelope({
    ...previous, revision: nextRevision(previous), writer: null,
    cursorMs: onlineCursor(snapshot), operationId, operationKind: 'release', claim: null,
  })
}

// A network timeout is not proof of failure. Confirm the same immutable command
// by reading the canonical record, never automatically generate a new operation.
export const reconcileOnlineOperation = (current, expected) => {
  if (!current?.envelope) return 'unknown'
  const remote = validateOnlineEnvelope(current.envelope)
  const operation = validateOnlineEnvelope(expected)
  if (remote.operationId === operation.operationId && remote.revision === operation.revision &&
      remote.epoch === operation.epoch && remote.operationKind === operation.operationKind &&
      remote.writer === operation.writer && remote.progress === operation.progress &&
      remote.buyUnitMode === operation.buyUnitMode &&
      remote.cursorMs === operation.cursorMs && sameProof(remote.migrationProof, operation.migrationProof) &&
      JSON.stringify(remote.claim) === JSON.stringify(operation.claim)) return 'committed'
  return remote.revision < operation.revision ? 'retry_same_operation' : 'superseded'
}
