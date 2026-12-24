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

export const createOnlineExperiments = ({ session, storage, ready, encode, decode, fresh, devEnabled = false, sandboxStore = null }) => {
  let generation = 0
  let active = null
  let sandbox = null
  let sandboxLoading = false
  let sandboxTransition = false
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
      sandbox = null
      generation += 1
      publish()
    } else if (active?.mode === 'sandbox' && sameScope(active.scope, scope)) markReturn(scope)
  }
  const view = () => ({ mode: active?.mode ?? 'main', generation, state: active?.state ?? null,
    preferences: active?.preferences ?? null, sandboxError: active?.error ?? null })
  const sessionKey = scope => keyFor(scope, 'sandbox-return')
  const clearReturn = scope => { try { storage.removeItem(sessionKey(scope)) } catch { /* mode marker only */ } }
  const markReturn = scope => {
    const time = session.view().liveWindow?.observedMs
    if (ready() && session.view().status === 'ready' && Number.isSafeInteger(time)) {
      try { storage.setItem(sessionKey(scope), String(time)) } catch { /* optional mode marker only */ }
    }
  }
  const sandboxRecord = (scope, state, preferences = {}) => ({ mode: 'sandbox', scope, state,
    preferences: { buyMaxMode: Boolean(preferences.buyMaxMode), buyUnitMode: Boolean(preferences.buyUnitMode) },
    pending: 0, tail: Promise.resolve(), error: null, lastTickMs: null })
  const readRecord = (raw, scope) => {
    if (raw === null) return null
    const saved = JSON.parse(raw)
    if (saved.version !== 1 || typeof saved.progress !== 'string' ||
        typeof saved.buyMaxMode !== 'boolean' || typeof saved.buyUnitMode !== 'boolean') throw new Error('invalid_experiment')
    const state = decode(saved.progress)
    if (!state) throw new Error('invalid_experiment')
    return sandboxRecord(scope, state, saved)
  }
  const encodeRecord = (state, preferences) => JSON.stringify({ version: 1, progress: encode(state), ...preferences })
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
  // One detached record for the only entitled numbered slot. Native writes
  // are serialized and acknowledged before display; no payload is passed to
  // the canonical setter. On a new authority epoch, discard in-memory access.
  // A short ordinary heartbeat may be settling while a visible Settings
  // entry or confirmed native entitlement lookup completes. Wait only for
  // that same live scope, never through disconnection, reset, or takeover.
  const awaitMain = async (expectedGeneration, scope = session.scope(), waitLoading = false) => {
    const until = performance.now() + 3000
    while (ready() && !active && expectedGeneration === generation && sameScope(scope, session.scope())) {
      if (validMain(expectedGeneration) && (!waitLoading || !sandboxLoading)) return true
      if (!['ready', 'settling'].includes(session.view().status) || performance.now() >= until) break
      await new Promise(resolve => setTimeout(resolve, 50))
    }
    return false
  }
  const loadEntitledSandbox = async expectedGeneration => {
    if (!sandboxStore || !await awaitMain(expectedGeneration, session.scope(), true)) return failure('online_busy')
    const scope = currentScope()
    if (!scope || sandboxLoading) return failure('online_busy')
    sandboxLoading = true
    try {
      if (!await sandboxStore.entitled()) {
        if (validMain(expectedGeneration) && sameScope(scope, currentScope())) revokeSandbox()
        return failure('purchase_required')
      }
      if (!await awaitMain(expectedGeneration, scope)) return failure('save_changed')
      if (sandbox && sameScope(scope, sandbox.scope)) return { ok: true, exists: true }
      const raw = await sandboxStore.read(scope)
      if (!await awaitMain(expectedGeneration, scope)) return failure('save_changed')
      sandbox = readRecord(raw, scope)
      return { ok: true, exists: Boolean(sandbox) }
    } catch {
      if (validMain(expectedGeneration) && sameScope(scope, currentScope())) revokeSandbox()
      return failure('storage_error')
    } finally { sandboxLoading = false }
  }
  const inspectSandbox = async expectedGeneration => {
    const result = await loadEntitledSandbox(expectedGeneration)
    if (!result.ok || result.exists) return result
    const scope = currentScope()
    try {
      const legacy = await sandboxStore.legacy()
      if (!await awaitMain(expectedGeneration, scope)) return failure('save_changed')
      return { ...result, legacy: Boolean(legacy) }
    } catch { return result }
  }
  const enterSandbox = async (action, expectedGeneration, fork, preferences = {}) => {
    if (sandboxTransition) return failure('online_busy')
    sandboxTransition = true
    try {
      const loaded = await loadEntitledSandbox(expectedGeneration)
      if (!loaded.ok) return loaded
      const scope = session.scope()
      if (!await awaitMain(expectedGeneration, scope)) return failure('online_busy')
      if (action === 'resume') {
        if (!sandbox) return failure('missing_sandbox')
        await sandbox.tail
        if (!await awaitMain(expectedGeneration, scope)) return failure('save_changed')
        if (sandbox.error) {
          const raw = await sandboxStore.read(scope)
          if (!await awaitMain(expectedGeneration, scope)) return failure('save_changed')
          const restored = readRecord(raw, scope)
          if (!restored) return failure('missing_sandbox')
          sandbox = restored
        }
      } else if (['fork', 'replace', 'legacy'].includes(action)) {
        if (action !== 'replace' && sandbox) return failure('sandbox_exists')
        // No automatic import; legacy detached data is read only after the
        // player explicitly chooses it, and never modified or deleted.
        const previous = sandbox
        if (previous) await previous.tail
        const old = action === 'legacy' ? await sandboxStore.legacy() : null
        const source = action === 'legacy' ? old?.state : fork()
        if (!source || !await awaitMain(expectedGeneration, scope)) return failure('save_changed')
        const state = decode(encode(source))
        if (!state) return failure('invalid_experiment')
        const record = sandboxRecord(scope, state, old ?? preferences)
        await sandboxStore.write(scope, encodeRecord(record.state, record.preferences))
        if (!await awaitMain(expectedGeneration, scope)) return failure('save_changed')
        sandbox = record
      } else return failure('experiment_unavailable')
      if (!sandbox || !await awaitMain(expectedGeneration, sandbox.scope)) return failure('save_changed')
      active = sandbox
      markReturn(scope)
      generation += 1
      publish()
      return { ok: true, state: active.state }
    } catch { return failure('storage_error') } finally { sandboxTransition = false }
  }
  const restoreRecentSandbox = async expectedGeneration => {
    const scope = currentScope()
    if (!sandboxStore || !validMain(expectedGeneration) || !scope) return failure('online_busy')
    let last
    try { last = storage.getItem(sessionKey(scope)) } catch { return failure('storage_error') }
    if (last === null) return failure('missing_sandbox')
    const elapsed = session.view().liveWindow?.observedMs - Number(last)
    if (!Number.isFinite(elapsed) || elapsed < 0 || elapsed > 600000) { clearReturn(scope); return failure('expired') }
    return enterSandbox('resume', expectedGeneration)
  }
  const dispatchSandbox = (record, expectedGeneration, reducer, background = false, preferencePatch = {}) => {
    const valid = () => sandbox === record && sameScope(record.scope, currentScope()) &&
      (background ? active !== record : active === record && generation === expectedGeneration)
    if (!record || sandboxTransition || record.error || !valid() || (background && record.pending > 0)) return failure('online_busy')
    record.pending += 1
    record.tail = record.tail.then(async () => {
      if (!valid() || record.error) return failure('online_busy')
      try {
        const preferences = { ...record.preferences, ...preferencePatch }
        const next = typeof reducer === 'function' ? reducer(structuredClone(record.state), record.preferences) : reducer
        if (!next || !valid()) return failure('save_changed')
        await sandboxStore.write(record.scope, encodeRecord(next, preferences))
        record.state = next
        record.preferences = preferences
        if (active === record && sameScope(record.scope, session.scope())) publish()
        return { ok: true, state: next }
      } catch {
        record.error = 'storage_error'
        if (active === record) publish()
        return failure('storage_error')
      }
    }).finally(() => { record.pending -= 1 })
    return { ok: true, pending: true, completion: record.tail }
  }
  const tickSandbox = (reducer, observedMs = null, tickMs = 100, maxMs = 5000) => {
    const record = sandbox
    if (sandboxTransition || !record || record.pending > 0 || !sameScope(record.scope, currentScope())) return failure('online_busy')
    if (observedMs === null) return dispatchSandbox(record, generation, reducer, active !== record)
    // Persist at most once per newly confirmed server-time window, not ten
    // native file writes per second. Never replay disconnected/local time.
    if (!Number.isSafeInteger(observedMs)) return failure('online_busy')
    if (record.lastTickMs === null) { record.lastTickMs = observedMs; return failure('clock_pending') }
    const elapsed = Math.floor((observedMs - record.lastTickMs) / tickMs) * tickMs
    if (elapsed < 0 || elapsed > maxMs) { record.lastTickMs = observedMs; return failure('clock_pending') }
    if (!elapsed) return failure('clock_pending')
    record.lastTickMs += elapsed
    return dispatchSandbox(record, generation, (state, preferences) => reducer(state, preferences, elapsed), active !== record)
  }
  const leaveSandbox = async (expectedGeneration, discard = false) => {
    const record = active
    if (!record || record.mode !== 'sandbox' || generation !== expectedGeneration || sandboxTransition) return failure('experiment_unavailable')
    sandboxTransition = true
    try {
      if (!discard) {
        await record.tail
        if (record.error) return failure('storage_error')
      }
      if (active !== record || generation !== expectedGeneration) return failure('save_changed')
      if (discard) sandbox = null
      clearReturn(record.scope)
      return leave(expectedGeneration)
    } finally { sandboxTransition = false }
  }
  const revalidateSandbox = async expectedGeneration => {
    const scope = currentScope()
    if (!sandboxStore || !sandbox || !scope || generation !== expectedGeneration) return false
    let entitled = false
    try { entitled = await sandboxStore.entitled() } catch { /* unable to verify */ }
    if (generation !== expectedGeneration || !sameScope(scope, currentScope())) return false
    if (!entitled) revokeSandbox()
    return entitled
  }
  const revokeSandbox = () => {
    if (sandbox) clearReturn(sandbox.scope)
    if (active?.mode === 'sandbox') {
      active = null
      generation += 1
      publish()
    }
    sandbox = null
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
    if (record.mode === 'sandbox') return dispatchSandbox(record, expectedGeneration, reducer)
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
  const setSandboxPreference = (expectedGeneration, key, enabled, reducer = previous => previous) => {
    if (!['buyMaxMode', 'buyUnitMode'].includes(key) || active?.mode !== 'sandbox') return failure('experiment_unavailable')
    return dispatchSandbox(active, expectedGeneration, reducer, false, { [key]: Boolean(enabled) })
  }
  const validMain = expectedGeneration => !active && expectedGeneration === generation && sameScope(identity, currentScope())
  const validExperiment = expectedGeneration => !!active && expectedGeneration === generation && sameScope(active.scope, currentScope())
  return { view, sync, enterDev, enterSandbox, inspectSandbox, loadEntitledSandbox, restoreRecentSandbox, setSandboxPreference, leaveSandbox, tickSandbox, revalidateSandbox, revokeSandbox, leave, dispatch, validMain, validExperiment,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener) } }
}
