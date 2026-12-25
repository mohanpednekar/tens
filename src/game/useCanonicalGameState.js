import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { parseImportedGame, serializeSaveForExport } from './storage'
import { ONLINE_MAX_LIVE_WINDOW_MS, OnlineSaveError } from 'services/onlineSaveProtocol'

// A heartbeat asks for a newer server observation, even if simulation is
// unchanged. Nothing is published before canonical acknowledgement.
const CHECKPOINT_INTERVAL_MS = 800

export const decodeOnlineGame = payload => {
  const result = parseImportedGame(payload, { devBuild: false })
  if (!result.ok) throw new OnlineSaveError(result.reason ?? 'invalid_online_save')
  return result.state
}

// The ordinary React hook keeps its existing local setter in non-authoritative
// builds. In canonical mode there is no local game setter: only a pure reducer
// over the exact acknowledged snapshot can be proposed to the session.
export const useCanonicalGameState = ({ initialState, session, view }) => {
  const [localState, setLocalState] = useState(initialState)
  const advance = useRef(null)
  const queued = useRef([])
  const scheduled = useRef(false)
  const timer = useRef(null)
  const applying = useRef(false)
  const acknowledgedCandidate = useRef(null)
  const mounted = useRef(true)
  const currentSession = useRef(session)
  currentSession.current = session

  const clearQueue = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = null
    queued.current = []
    scheduled.current = false
  }, [])

  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false; clearQueue() }
  }, [clearQueue])

  useEffect(() => {
    if (session && view?.status !== 'ready') clearQueue()
  }, [clearQueue, session, view?.status])

  const canonicalState = useMemo(() => {
    if (!session) return null
    const confirmed = view?.confirmed
    if (!confirmed) return initialState
    const candidate = acknowledgedCandidate.current
    // Keep non-serialized animation feedback only for the exact acknowledged
    // payload and revision; never retain an unconfirmed or different save.
    if (candidate?.payload === confirmed.progress && candidate.revision === confirmed.revision) return candidate.state
    return decodeOnlineGame(confirmed.progress)
  }, [initialState, session, view?.confirmed?.progress, view?.confirmed?.revision])

  const flush = useCallback((heartbeat = false) => {
    const online = currentSession.current
    if (!online || !mounted.current || applying.current) return false
    const active = online.view()
    if (active.status !== 'ready' || navigator.onLine === false || document.visibilityState !== 'visible') {
      clearQueue()
      return false
    }
    const commands = queued.current
    clearQueue()
    if (!heartbeat && commands.length === 0) return true
    if (commands.some(command => command.revision !== active.revision)) return false
    // Authoritative time comes from the previous server observation, not
    // the number of local interval callbacks fired or the player's wall clock.
    const observed = active.liveWindow.elapsedMs
    if (observed > ONLINE_MAX_LIVE_WINDOW_MS) {
      online.suspend()
      return false
    }
    const elapsedMs = advance.current ? observed : 0
    const retained = acknowledgedCandidate.current
    let candidate, payload
    let buyUnitMode = active.buyUnitMode
    try {
      candidate = retained?.payload === active.progress && retained.revision === active.revision
        ? retained.state : decodeOnlineGame(active.progress)
      // Every action starts after the latest settled tick window; the old
      // purchase mode applies to time that preceded the action changing it.
      if (elapsedMs > 0) candidate = advance.current(candidate, elapsedMs, active.buyUnitMode, active.liveWindow.fromMs + elapsedMs)
      for (const { reducer, replacementBuyMode } of commands) {
        if (reducer !== null) candidate = typeof reducer === 'function' ? reducer(candidate) : reducer
        if (replacementBuyMode !== undefined) buyUnitMode = replacementBuyMode
      }
      payload = serializeSaveForExport(candidate)
    } catch {
      online.suspend()
      return false
    }
    if (!heartbeat && elapsedMs === 0 && payload === active.progress && buyUnitMode === active.buyUnitMode) return true
    applying.current = true
    const proposed = { payload, state: candidate, revision: active.revision + 1 }
    acknowledgedCandidate.current = proposed
    void online.checkpoint({
      expectedRevision: active.revision,
      elapsedMs,
      reduce: before => {
        if (before.progress !== active.progress || before.revision !== active.revision ||
            before.liveWindow.fromMs !== active.liveWindow.fromMs ||
            before.liveWindow.observedMs !== active.liveWindow.observedMs) throw new OnlineSaveError('stale_revision')
        return { progress: payload, buyUnitMode }
      },
    }).catch(() => {
      // No mutation can escape a failed/unknown commit. Session recovery
      // owns the durable exact command and will publish only cloud state.
      if (acknowledgedCandidate.current === proposed) acknowledgedCandidate.current = null
    }).finally(() => { applying.current = false })
    return true
  }, [clearQueue])

  const enqueue = useCallback((reducer, replacementBuyMode) => {
    const online = currentSession.current
    if (!online) { setLocalState(reducer); return true }
    const active = online.view()
    if (!mounted.current || applying.current || active.status !== 'ready' ||
        navigator.onLine === false || document.visibilityState !== 'visible') return false
    // React capture, bubbling and the player action can issue several pure
    // reducers in one turn. Commit them together; a bookkeeping mutation
    // must not steal authority from the actual button click.
    queued.current.push({ reducer, replacementBuyMode, revision: active.revision })
    if (!scheduled.current) {
      scheduled.current = true
      queueMicrotask(() => {
        if (!scheduled.current) return
        scheduled.current = false
        flush()
      })
    }
    return true
  }, [flush])
  const dispatch = useCallback(reducer => enqueue(reducer), [enqueue])
  const tick = useCallback(reducer => {
    const online = currentSession.current
    if (!online) return false
    advance.current = reducer
    if (!mounted.current || applying.current || online.view().status !== 'ready' ||
        navigator.onLine === false || document.visibilityState !== 'visible') return false
    if (timer.current === null) timer.current = window.setTimeout(() => flush(true), CHECKPOINT_INTERVAL_MS)
    return true
  }, [flush])
  const resetConfirmed = useCallback(async makeFreshState => {
    const online = currentSession.current
    if (!online || !mounted.current || applying.current ||
        online.view().status !== 'ready' || navigator.onLine === false ||
        document.visibilityState !== 'visible') return { ok: false, reason: 'online_busy' }
    const active = online.view()
    let payload
    try {
      const fresh = makeFreshState(decodeOnlineGame(active.progress))
      if (!fresh) return { ok: false, reason: 'reset_forbidden' }
      payload = serializeSaveForExport(fresh)
    } catch { return { ok: false, reason: 'invalid_online_save' } }
    // Capture bookkeeping for the reset button itself run before the
    // confirmed handler. They and any other *unsubmitted* reducers belong
    // to the game the player has explicitly chosen to erase. Never abort
    // or overwrite a previously transmitted checkpoint.
    clearQueue()
    applying.current = true
    try {
      const result = await online.reset({ expectedRevision: active.revision, progress: payload })
      if (result.status !== 'ready' || result.confirmed?.progress !== payload) return { ok: false, pending: true }
      return { ok: true }
    } catch (error) {
      // The exact reset may already have reached CloudKit. Recovery owns it;
      // never prepare another reset merely because a response was lost.
      return { ok: false, reason: error?.code ?? 'commit_unconfirmed', pending: true }
    } finally { applying.current = false }
  }, [clearQueue])
  const setCanonicalBuyUnitMode = useCallback((enabled, reducer) => enqueue(reducer, Boolean(enabled)), [enqueue])
  return { state: session ? canonicalState : localState, dispatch, tick, setCanonicalBuyUnitMode, resetConfirmed }
}
