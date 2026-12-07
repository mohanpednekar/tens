import { getAchievementShortReward } from 'game/engine'
import { ACHIEVEMENT_BY_ID, ACHIEVEMENTS_FEATURE } from 'game/layers'
import { useEffect, useRef, useState } from 'react'
import styled, { css, keyframes } from 'styled-components'
import { DEFAULT_ACHIEVEMENT_NOTIFICATION_SECONDS } from './preference'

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
  z-index: 1010;
`

const Toast = styled.div`
  background: ${props => props.theme.color.surfaceRaised};
  border: 1px solid ${props => props.theme.color.warn};
  border-radius: ${props => props.theme.radius.md};
  box-shadow: ${props => props.theme.shadow.md};
  color: ${props => props.theme.color.text};
  max-width: 26rem;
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

const ToastReward = styled.div`
  color: ${props => (props.$secret ? INCOGNITO.muted : props.theme.color.textMuted)};
  font-size: 0.8rem;
  margin-top: ${props => props.theme.space.xs};
`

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
  let lastStartAt = 0
  let seq = 0
  let pumpTimer = null
  let mounted = false
  const timers = new Set()

  const publish = () => onChange(visible)
  const armHide = entry => {
    const t = setTimeout(() => {
      timers.delete(t)
      visible = visible.filter(e => e.key !== entry.key)
      publish()
      pump()
    }, Math.max(0, entry.hideAt - Date.now()))
    timers.add(t)
  }
  function pump() {
    if (!mounted) return
    clearTimeout(pumpTimer)
    pumpTimer = null
    if (queue.length === 0 || isTabHidden() || visible.length >= ACHIEVEMENT_TOAST_MAX_VISIBLE) return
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
      visible.forEach(armHide)
      document.addEventListener('visibilitychange', onVisibility)
      pump()
    },
    unmount() {
      mounted = false
      timers.forEach(clearTimeout)
      timers.clear()
      clearTimeout(pumpTimer)
      pumpTimer = null
      document.removeEventListener('visibilitychange', onVisibility)
    },
    setDuration(seconds) {
      durationMs = seconds * 1000
    },
    enqueue(ids) {
      queue.push(...ids)
      pump()
    },
    clearQueue() {
      queue = []
    },
  }
}

// Toasts every newly earned achievement. `baseline` = { epoch, earned }: the earned map of the loaded save
// BEFORE its offline catch-up, so away-time unlocks are announced; a new `epoch` (slot switch, import,
// reset, Dev Mode) rebaselines explicitly and drops still-queued toasts of the older save.
function AchievementToasts({ state, baseline, durationSeconds = DEFAULT_ACHIEVEMENT_NOTIFICATION_SECONDS }) {
  const [visible, setVisible] = useState([])
  const seen = useRef(null)
  const seenEpoch = useRef(null)
  const scheduler = useRef(null)
  if (scheduler.current === null) scheduler.current = createScheduler(setVisible)

  useEffect(() => { scheduler.current.setDuration(durationSeconds) }, [durationSeconds])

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
    const fresh = earnedIds.filter(id => !seen.current.has(id) && ACHIEVEMENT_BY_ID[id])
    seen.current = current
    scheduler.current.enqueue(fresh)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [earnedKey, baseline.epoch])

  // One persistent live region (announces reliably); toasts are appended inside it, announced one by one.
  return (
    <Stack aria-atomic="false" aria-label="achievement notifications" aria-live="polite" aria-relevant="additions" role="status">
      {visible.map(({ key, id }) => {
        const def = ACHIEVEMENT_BY_ID[id]
        const reward = getAchievementShortReward(def)
        return (
          <Toast $secret={def.secret} data-achievement-toast data-secret={def.secret ? 'true' : undefined} key={key}>
            <ToastTitle $secret={def.secret}>{def.secret ? '🕵️ Secret unlocked' : 'Achievement unlocked'}</ToastTitle>
            {def.secret ? <SecretName>{def.name}</SecretName> : def.name}
            {reward && <ToastReward $secret={def.secret}>{reward}</ToastReward>}
          </Toast>
        )
      })}
    </Stack>
  )
}

export default AchievementToasts
