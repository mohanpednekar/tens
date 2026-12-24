// Local, detached experiments are deliberately not online-save records. A
// controller never reads or writes a numbered save, journal, or account bank.
// Scope the data to the authenticated account/player/installation, and bind
// live callbacks to both the current writer epoch and a mode generation.
const keyFor = (scope, mode) => 'tens_online_experiment_v1:' + JSON.stringify([
  scope.accountToken, scope.playerToken, scope.writer, mode,
])
const sameScope = (left, right) => !!left && !!right &&
  left.accountToken === right.accountToken && left.playerToken === right.playerToken &&
  left.writer === right.writer && left.writerEpoch === right.writerEpoch
const failure = reason => ({ ok: false, reason })

export const createOnlineExperiments = ({ session, storage, ready, encode, decode, fresh, devEnabled = false }) => {
  let generation = 0
  let active = null
  let identity = session.scope()
  const listeners = new Set()
  const currentScope = () => {
    if (!ready() || session.view().status !== 'ready') return null
    const scope = session.scope()
    return scope && [scope.accountToken, scope.playerToken, scope.writer].every(
      item => typeof item === 'string' && item.length > 0
    ) && Number.isSafeInteger(scope.writerEpoch) ? scope : null
  }
  const publish = () => {
    for (const listener of listeners) listener()
  }
  const sync = () => {
    // A settling heartbeat still has the same identity; it is read-only.
    // Suspend, reset/takeover, account loss, or an epoch change invalidates
    // the visible experiment and every previously issued action handle.
    const scope = session.scope()
    if ((!scope && identity) || (scope && !sameScope(identity, scope))) {
      identity = scope
      active = null
      generation += 1
      publish()
    }
  }
  const view = () => ({ mode: active?.mode ?? 'main', generation, state: active?.state ?? null })
  const write = (record, state) => {
    const payload = encode(state)
    const key = keyFor(record.scope, record.mode)
    storage.setItem(key, payload)
    if (storage.getItem(key) !== payload) throw new Error('storage_error')
    record.state = state
  }
  const enterDev = expectedGeneration => {
    if (!devEnabled || active || expectedGeneration !== generation) return failure('experiment_unavailable')
    const scope = currentScope()
    if (!scope || !sameScope(identity, scope)) return failure('online_busy')
    try {
      const raw = storage.getItem(keyFor(scope, 'dev'))
      const state = raw === null ? fresh() : decode(raw)
      if (!state) return failure('invalid_experiment')
      const record = { mode: 'dev', scope, state }
      if (raw === null) write(record, state)
      active = record
      generation += 1
      publish()
      return { ok: true, state }
    } catch {
      return failure('storage_error')
    }
  }
  const leave = expectedGeneration => {
    if (!active || expectedGeneration !== generation) return failure('experiment_unavailable')
    active = null
    generation += 1
    publish()
    return { ok: true }
  }
  const dispatch = (expectedGeneration, reducer) => {
    const record = active
    if (!record || expectedGeneration !== generation || !sameScope(record.scope, currentScope())) return failure('online_busy')
    try {
      // Reducers operate on a fresh copy. An exception or impure editor
      // cannot alter the last persisted/displayed experiment on failure.
      const previous = structuredClone(record.state)
      const next = typeof reducer === 'function' ? reducer(previous) : reducer
      if (!next || !sameScope(record.scope, currentScope()) ||
          active !== record || expectedGeneration !== generation) return failure('experiment_unavailable')
      write(record, next)
      publish()
      return { ok: true, state: next }
    } catch {
      return failure('storage_error')
    }
  }
  const validMain = expectedGeneration => !active && expectedGeneration === generation && sameScope(identity, currentScope())
  const validExperiment = expectedGeneration => !!active && expectedGeneration === generation && sameScope(active.scope, currentScope())
  return { view, sync, enterDev, leave, dispatch, validMain, validExperiment,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener) } }
}
