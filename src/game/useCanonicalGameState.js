import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { parseImportedGame, serializeSaveForExport } from './storage'
import { OnlineSaveError } from 'services/onlineSaveProtocol'

// Keep deterministic ticks bounded. Player actions flush the current batch
// immediately. Nothing is published before a canonical acknowledgement.
const TICK_BATCH_MS = 800
const MAX_BATCH = 20

export const decodeOnlineGame = payload => {
  const result = parseImportedGame(payload)
  if (!result.ok) throw new OnlineSaveError(result.reason ?? 'invalid_online_save')
  return result.state
}

// The ordinary React hook keeps its existing local setter in non-authoritative
// builds. In canonical mode there is no local game setter: only a pure reducer
// over the exact acknowledged snapshot can be proposed to the session.
export const useCanonicalGameState = ({ initialState, session, view }) => {
  const [localState, setLocalState] = useState(initialState)
  const queued = useRef([])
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

  const flush = useCallback(() => {
    const online = currentSession.current
    if (!online || !mounted.current || applying.current) return false
    const active = online.view()
    if (active.status !== 'ready' || navigator.onLine === false) { clearQueue(); return false }
    const commands = queued.current
    clearQueue()
    if (!commands.length) return true
    // Only one batch from the acknowledged revision may be computed. A
    // stale command is discarded rather than rebased after handoff.
    if (commands.some(command => command.revision !== active.revision)) return false
    const retained = acknowledgedCandidate.current
    let candidate, payload
    let buyUnitMode = active.buyUnitMode
    try {
      candidate = retained?.payload === active.progress && retained.revision === active.revision
        ? retained.state : decodeOnlineGame(active.progress)
      for (const command of commands) {
        candidate = typeof command.reducer === 'function' ? command.reducer(candidate) : command.reducer
        if (command.buyUnitMode !== undefined) buyUnitMode = command.buyUnitMode
      }
      payload = serializeSaveForExport(candidate)
    } catch {
      online.suspend()
      return false
    }
    if (payload === active.progress && buyUnitMode === active.buyUnitMode) return true
    applying.current = true
    const proposed = { payload, state: candidate, revision: active.revision + 1 }
    acknowledgedCandidate.current = proposed
    void online.checkpoint({
      expectedRevision: active.revision,
      reduce: before => {
        if (before.progress !== active.progress || before.revision !== active.revision) throw new OnlineSaveError('stale_revision')
        return { progress: payload, buyUnitMode }
      },
    }).catch(() => {
      // No mutation can escape a failed/unknown commit. Session recovery
      // owns the durable exact command and will publish only cloud state.
      if (acknowledgedCandidate.current === proposed) acknowledgedCandidate.current = null
    }).finally(() => { applying.current = false })
    return true
  }, [clearQueue])

  const enqueue = useCallback((reducer, { tick = false, buyUnitMode } = {}) => {
    const online = currentSession.current
    if (!online) { setLocalState(reducer); return true }
    const active = online.view()
    if (!mounted.current || applying.current || active.status !== 'ready' || navigator.onLine === false) return false
    if (queued.current.length >= MAX_BATCH) return false
    queued.current.push({ reducer, buyUnitMode, revision: active.revision })
    if (!tick || queued.current.length >= MAX_BATCH) return flush()
    if (timer.current === null) timer.current = window.setTimeout(flush, TICK_BATCH_MS)
    return true
  }, [flush])

  const dispatch = useCallback(reducer => enqueue(reducer), [enqueue])
  const tick = useCallback(reducer => enqueue(reducer, { tick: true }), [enqueue])
  const setCanonicalBuyUnitMode = useCallback((enabled, reducer) => enqueue(reducer, { buyUnitMode: Boolean(enabled) }), [enqueue])
  return { state: session ? canonicalState : localState, dispatch, tick, setCanonicalBuyUnitMode }
}
