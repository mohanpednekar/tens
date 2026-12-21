import { getAchievementShortReward } from 'game/engine'
import { ACHIEVEMENT_BY_ID, ACHIEVEMENTS_FEATURE } from 'game/layers'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import styled, { css, keyframes } from 'styled-components'
import { DEFAULT_ACHIEVEMENT_GESTURES, DEFAULT_ACHIEVEMENT_NOTIFICATION_SECONDS } from './preference'

// Consecutive toasts start at least 0.25 s apart. Both styles use the player's duration.
export const ACHIEVEMENT_TOAST_STAGGER_MS = 250
// Cap on simultaneously shown toasts (fits a short phone viewport); the rest wait pending until a slot frees.
export const ACHIEVEMENT_TOAST_MAX_VISIBLE = 5

const Stack = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
  left: 0;
  padding: calc(3.5rem + env(safe-area-inset-top)) 1rem 0;
  pointer-events: none;
  position: fixed;
  right: 0;
  top: 0;
  z-index: 940;
`

const Toast = styled.div`
  background: ${props => props.theme.color.surfaceRaised};
  border: 1px solid ${props => props.theme.color.warn};
  border-radius: ${props => props.theme.radius.md};
  box-shadow: ${props => props.theme.shadow.md};
  color: ${props => props.theme.color.text};
  max-width: 26rem;
  pointer-events: ${props => props.$interactive ? 'auto' : 'none'};
  position: relative;
  touch-action: ${props => props.$swipe ? 'pan-y pinch-zoom' : 'auto'};
  ${props => props.$inverted && css`transform: rotate(180deg);`}
  padding: ${props => props.theme.space.sm} ${props => props.theme.space.lg};
  text-align: center;
  width: 100%;
  ${props => props.$secret && secretToast}
`

// Incognito card: a private-window palette fixed across themes, a dashed violet edge, and the name
// "decrypting" from a blur (static under reduced motion).
const INCOGNITO = { background: 'linear-gradient(135deg, #120e1c 0%, #1e1631 100%)', edge: '#b39bff', text: '#ece8ff', muted: '#a89fc4' }
const decrypt = keyframes`
  from { filter: blur(6px); letter-spacing: 0.3em; opacity: 0.2; }
  to { filter: blur(0); letter-spacing: 0.02em; opacity: 1; }
`
const secretToast = css`
  background: ${INCOGNITO.background};
  border: 1px dashed ${INCOGNITO.edge};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.18), 0 10px 28px rgba(0, 0, 0, 0.55);
  color: ${INCOGNITO.text};
  font-family: ${props => props.theme.font.mono};
  padding: ${props => props.theme.space.md} ${props => props.theme.space.lg};
`
const SecretName = styled.div`
  animation: ${decrypt} 0.9s ease-out both;
  font-size: 1.05rem;
  font-weight: 600;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`

const ToastTitle = styled.div`
  color: ${props => (props.$secret ? INCOGNITO.edge : props.theme.color.warn)};
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`

const ToastSubtitle = styled.div`
  color: ${props => (props.$secret ? INCOGNITO.muted : props.theme.color.textMuted)};
  font-size: 0.8rem;
  margin-top: ${props => props.theme.space.xs};
`

const RewardRow = styled(ToastSubtitle)`
  border-top: 1px solid currentColor;
  color: ${props => (props.$secret ? INCOGNITO.edge : props.theme.color.good)};
  font-weight: 600;
  margin-top: 0.35rem;
  padding-top: 0.3rem;
  text-align: center;
  overflow-wrap: anywhere;
`

const ToastReward = ({ children, ...props }) => (
  <RewardRow role="group" aria-label="Reward" {...props}>
    <span aria-hidden="true">🎁&nbsp;</span><span>{children}</span>
  </RewardRow>
)

const ToastExpand = styled.button`
  position: absolute;
  inset: 0;
  background: none;
  border: 0;
  border-radius: inherit;
  cursor: pointer;
  color: inherit;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`

const ToastDismiss = styled.button`
  position: absolute;
  top: 0;
  right: 0;
  min-height: 2.75rem;
  min-width: 2.75rem;
  background: none;
  border: 0;
  border-radius: inherit;
  color: inherit;
  cursor: pointer;
  font-size: 1rem;
  &::before { content: '×'; }
`

const AchievementToast = ({ def, gestures, expanded, toggleDetails, dismiss }) => {
  const detailsId = useId()
  const gestureStart = useRef(null)
  const dragged = useRef(false)
  const reward = getAchievementShortReward(def)
  const showDetails = gestures.tapExpand && expanded
  const onPointerDown = event => {
    if ((!gestures.swipeDismiss && !gestures.tapExpand) || !event.isPrimary || event.button !== 0) return
    dragged.current = false
    gestureStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
  }
  const onPointerUp = event => {
    const start = gestureStart.current
    if (!start || start.id !== event.pointerId) return
    gestureStart.current = null
    const dx = Math.abs(event.clientX - start.x)
    const dy = Math.abs(event.clientY - start.y)
    dragged.current = Math.hypot(dx, dy) > 12
    if (gestures.swipeDismiss && dx >= 50 && dx > dy * 1.4) {
      event.preventDefault()
      dismiss()
    }
  }
  return (
    <Toast $secret={def.secret} $inverted={def.invertToast} $interactive={gestures.tapExpand || gestures.swipeDismiss} $swipe={gestures.swipeDismiss}
      data-achievement-toast data-secret={def.secret ? 'true' : undefined}
      onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { gestureStart.current = null }}>
      <ToastTitle $secret={def.secret}>{def.secret ? '🕵️ Secret unlocked' : 'Achievement unlocked'}</ToastTitle>
      {def.secret ? <SecretName>{def.name}</SecretName> : def.name}
      {def.unlockFlavor && <ToastSubtitle $secret={def.secret}>{def.unlockFlavor}</ToastSubtitle>}
      {reward && !def.toastRewardInDetails && <ToastReward $secret={def.secret}>{reward}</ToastReward>}
      {gestures.tapExpand && (
        <ToastExpand type="button" aria-label={`Details for ${def.name}`} aria-expanded={showDetails} aria-controls={detailsId}
          onClick={event => {
            if (event.detail !== 0 && dragged.current) {
              event.preventDefault()
              return
            }
            toggleDetails()
          }} />
      )}
      {gestures.swipeDismiss && <ToastDismiss type="button" aria-label={`Dismiss ${def.name}`} onClick={dismiss} />}
      {gestures.tapExpand && (
        <div id={detailsId} hidden={!showDetails}>
          {showDetails && def.trigger && <ToastSubtitle $secret={def.secret}>{def.trigger}</ToastSubtitle>}
          {showDetails && (def.toastRewardInDetails ? def.bonus ?? reward : def.bonus !== reward && def.bonus) &&
            <ToastReward $secret={def.secret}>{def.bonus ?? reward}</ToastReward>}
        </div>
      )}
    </Toast>
  )
}

// Only the achievements obtained from inside the restricted feature are spoilers.
// Standalone Easter-egg notifications do not advertise or link to the Dark Web.
const darkWebToastIds = new Set(['notFound', 'pandorasBox', 'tearOne', 'onionRouting'])

const getEarnedIds = state => Object.keys(state.achievements?.earned ?? {}).filter(id => state.achievements.earned[id])

const isTabHidden = () => typeof document !== 'undefined' && document.visibilityState === 'hidden'

// Plain scheduler (no React): a pending queue feeds the visible list. A toast starts when (a) the tab is
// visible, (b) fewer than MAX_VISIBLE are shown and (c) >= STAGGER ms passed since the previous start; its
// lifetime begins only when it starts. unmount() cancels every timer; mount() re-arms hide timers of toasts
// still showing, so StrictMode's simulated unmount/remount loses nothing.
const createScheduler = onChange => {
  let durationMs = DEFAULT_ACHIEVEMENT_NOTIFICATION_SECONDS * 1000
  let queue = []
  let visible = []
  let expandedKey = null
  let lastStartAt = 0
  let seq = 0
  let pumpTimer = null
  let pausedAt = null
  let mounted = false
  const timers = new Map()

  const publish = () => onChange(visible.map(entry => ({ ...entry, expanded: entry.key === expandedKey })))
  const armHide = entry => {
    const t = setTimeout(() => dismiss(entry.key), Math.max(0, entry.hideAt - Date.now()))
    timers.set(entry.key, t)
  }
  const clearHideTimers = () => {
    timers.forEach(clearTimeout)
    timers.clear()
  }
  const setExpanded = key => {
    if (key === expandedKey || (key !== null && !visible.some(entry => entry.key === key))) return
    expandedKey = key
    clearHideTimers()
    if (key === null) {
      const now = pausedAt ?? Date.now()
      visible = visible.map((entry, index) => ({
        ...entry,
        hideAt: now + durationMs + index * ACHIEVEMENT_TOAST_STAGGER_MS,
      }))
      // Reserve the same stagger slots for pending arrivals after these were reset.
      if (visible.length) lastStartAt = now + (visible.length - 1) * ACHIEVEMENT_TOAST_STAGGER_MS
      if (mounted && pausedAt === null) visible.forEach(armHide)
    }
    publish()
    pump()
  }
  const dismiss = key => {
    if (!visible.some(entry => entry.key === key)) return
    clearTimeout(timers.get(key))
    timers.delete(key)
    visible = visible.filter(entry => entry.key !== key)
    if (key === expandedKey) setExpanded(null)
    else {
      publish()
      pump()
    }
  }
  function pump() {
    if (!mounted) return
    clearTimeout(pumpTimer)
    pumpTimer = null
    if (pausedAt !== null || expandedKey !== null || queue.length === 0 || isTabHidden() || visible.length >= ACHIEVEMENT_TOAST_MAX_VISIBLE) return
    const wait = lastStartAt + ACHIEVEMENT_TOAST_STAGGER_MS - Date.now()
    if (wait > 0) {
      pumpTimer = setTimeout(pump, wait)
      return
    }
    const id = queue.shift()
    const now = Date.now()
    seq += 1
    const entry = { key: `${id}-${seq}`, id, hideAt: now + durationMs }
    visible = [...visible, entry]
    lastStartAt = now
    publish()
    armHide(entry)
    pump()
  }
  const onVisibility = () => { if (!isTabHidden()) pump() }

  return {
    mount() {
      mounted = true
      if (expandedKey === null && pausedAt === null) visible.forEach(armHide)
      document.addEventListener('visibilitychange', onVisibility)
      pump()
    },
    unmount() {
      mounted = false
      clearHideTimers()
      clearTimeout(pumpTimer)
      pumpTimer = null
      document.removeEventListener('visibilitychange', onVisibility)
    },
    setDuration(seconds) {
      durationMs = seconds * 1000
    },
    pause(paused, epochChanged) {
      if (epochChanged && (paused || pausedAt !== null)) {
        // Parked notifications are owned by the old progress, not the new slot.
        queue = []
        clearHideTimers()
        visible = []
        expandedKey = null
        lastStartAt = 0
        publish()
      }
      if (paused === (pausedAt !== null)) return
      if (paused) {
        pausedAt = Date.now()
        clearHideTimers()
        pump()
        return
      }
      const elapsed = Math.max(0, Date.now() - pausedAt)
      pausedAt = null
      visible = visible.map(entry => ({ ...entry, hideAt: entry.hideAt + elapsed }))
      if (mounted && expandedKey === null) visible.forEach(armHide)
      publish()
      pump()
    },
    enqueue(ids) {
      queue.push(...ids)
      pump()
    },
    dismiss,
    setExpanded,
    clearQueue() {
      queue = []
      setExpanded(null)
    },
  }
}

// Higher layers own the controls while a modal is open. Park notifications in
// their existing scheduler rather than spending their visible time behind the modal.
// App explicitly pauses toasts while a GuideSheet is shown. Don't also infer
// that pause from the DOM: an observer may still report a dismissed prelude
// when the next action (the first Ping) earns a toast.
const MODAL_SELECTOR = [
  'dialog[open]', '[role="dialog"][aria-modal="true"]', '[role="alertdialog"][aria-modal="true"]',
].map(selector => `${selector}:not([data-guide-sheet])`).join(', ')
const useBlockingModal = () => {
  const [blocking, setBlocking] = useState(false)
  useLayoutEffect(() => {
    const refresh = () => setBlocking(Array.from(document.querySelectorAll(MODAL_SELECTOR))
      .some(modal => !modal.closest('[hidden], [inert]') &&
        getComputedStyle(modal).display !== 'none' && getComputedStyle(modal).visibility !== 'hidden'))
    refresh()
    if (typeof MutationObserver === 'undefined') return undefined
    const observer = new MutationObserver(records => {
      if (records.some(record => record.type === 'attributes' ||
        [...record.addedNodes, ...record.removedNodes].some(node =>
          node instanceof Element && (node.matches(MODAL_SELECTOR) || node.querySelector(MODAL_SELECTOR))))) refresh()
    })
    observer.observe(document.body, {
      subtree: true, childList: true, attributes: true,
      attributeFilter: ['open', 'role', 'aria-modal', 'hidden', 'inert', 'data-guide-sheet'],
    })
    return () => observer.disconnect()
  }, [])
  return blocking
}

// Toasts every newly earned achievement. `baseline` = { epoch, earned }: the earned map of the loaded save
// BEFORE its offline catch-up, so away-time unlocks are announced; a new `epoch` (slot switch, import,
// reset, Dev Mode) rebaselines explicitly and drops still-queued toasts of the older save.
function AchievementToasts({ state, baseline, allowDarkWeb = false, paused = false, durationSeconds = DEFAULT_ACHIEVEMENT_NOTIFICATION_SECONDS, gestures = DEFAULT_ACHIEVEMENT_GESTURES }) {
  const [visible, setVisible] = useState([])
  const modalBlocking = useBlockingModal()
  const notificationsPaused = paused || modalBlocking
  const seen = useRef(null)
  const seenEpoch = useRef(null)
  const scheduler = useRef(null)
  if (scheduler.current === null) scheduler.current = createScheduler(setVisible)

  useLayoutEffect(() => {
    scheduler.current.pause(notificationsPaused, seenEpoch.current !== null && seenEpoch.current !== baseline.epoch)
  }, [notificationsPaused, baseline.epoch])
  useEffect(() => { scheduler.current.setDuration(durationSeconds) }, [durationSeconds])
  useEffect(() => {
    if (!gestures.tapExpand) scheduler.current.setExpanded(null)
  }, [gestures.tapExpand])

  useEffect(() => {
    scheduler.current.mount()
    return () => scheduler.current.unmount()
  }, [])

  const earnedIds = ACHIEVEMENTS_FEATURE.enabled ? getEarnedIds(state) : []
  const earnedKey = earnedIds.join(',')

  useEffect(() => {
    const current = new Set(earnedIds)
    if (seen.current === null || seenEpoch.current !== baseline.epoch) {
      if (seen.current !== null) scheduler.current.clearQueue()
      seenEpoch.current = baseline.epoch
      seen.current = new Set(Object.keys(baseline.earned ?? {}).filter(id => baseline.earned[id]))
    }
    const fresh = earnedIds.filter(id => !seen.current.has(id) && ACHIEVEMENT_BY_ID[id] && (allowDarkWeb || !darkWebToastIds.has(id)))
    seen.current = current
    scheduler.current.enqueue(fresh)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [earnedKey, baseline.epoch, allowDarkWeb])

  // One persistent live region (announces reliably); toasts are appended inside it, announced one by one.
  return (
    <Stack data-toast-viewport aria-atomic="false" aria-label="achievement notifications" aria-live="polite" aria-relevant="additions" role="status">
      {!notificationsPaused && visible.filter(({ id }) => allowDarkWeb || !darkWebToastIds.has(id)).map(({ key, id, expanded }) => (
        <AchievementToast key={key} def={ACHIEVEMENT_BY_ID[id]} gestures={gestures} expanded={expanded}
          toggleDetails={() => scheduler.current.setExpanded(expanded ? null : key)} dismiss={() => scheduler.current.dismiss(key)} />
      ))}
    </Stack>
  )
}

export default AchievementToasts
