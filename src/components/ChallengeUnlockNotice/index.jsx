import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import styled from 'styled-components'
import { CHALLENGE_BY_ID } from 'game/layers'
import { VisuallyHidden } from 'components/Button'
import { useGuideBlocker } from 'components/GuideSheet/useGuideBlocker'

const DISPLAY_MS = 12_000

const Card = styled.aside`
  background: ${p => p.theme.color.surfaceRaised};
  border: 1px solid ${p => p.theme.color.borderStrong};
  border-radius: ${p => p.theme.radius.lg};
  box-shadow: ${p => p.theme.shadow.md};
  color: ${p => p.theme.color.text};
  inline-size: min(22rem, calc(100% - 2rem));
  inset-block-end: calc(${p => p.$bottomClearance} + ${p => p.$reserveMeter ? '3.15rem' : '0.65rem'});
  inset-inline-start: 50%;
  padding: 0.65rem 0.75rem 0.35rem;
  position: fixed;
  transform: translateX(-50%);
  z-index: 855;
  p { margin: 0; }
  small { display: block; margin-block-start: 0.15rem; color: ${p => p.theme.color.textMuted}; }
  .actions { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: 0.5rem; }
  button {
    min-block-size: 44px; min-inline-size: 44px; padding-inline: 0.25rem; border: 0;
    background: none; color: inherit; cursor: pointer; font: inherit;
  }
  button:first-child { color: ${p => p.theme.color.accent}; font-weight: 650; }
  button:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; outline-offset: 1px; }
`

const subscribeVisibility = notify => {
  document.addEventListener('visibilitychange', notify)
  return () => document.removeEventListener('visibilitychange', notify)
}
const pageVisible = () => document.visibilityState !== 'hidden'

export const useChallengeUnlocks = (epoch, baselineIds, currentIds, enabled = true) => {
  const seen = useRef(null)
  const [queue, setQueue] = useState(null)
  // IDs only change when an unlock changes. Avoid running this on each economy tick.
  const open = currentIds.join(',')
  useEffect(() => {
    if (seen.current?.epoch !== epoch) seen.current = { epoch, ids: new Set(baselineIds) }
    if (!enabled) return
    const added = open ? open.split(',').filter(id => !seen.current.ids.has(id)) : []
    if (!added.length) return
    for (const id of added) seen.current.ids.add(id)
    setQueue(previous => ({
      epoch,
      ids: [...(previous?.epoch === epoch ? previous.ids : []), ...added],
    }))
  }, [epoch, baselineIds, open, enabled])
  const ids = enabled && queue?.epoch === epoch ? queue.ids.filter(id => currentIds.includes(id)) : []
  return { ids, dismiss: () => setQueue(null) }
}

const Notice = ({ title, summary, bottomClearance, reserveMeter, onOpen, onDismiss }) => {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const dismiss = useRef(onDismiss)
  useEffect(() => { dismiss.current = onDismiss }, [onDismiss])
  useEffect(() => {
    if (hovered || focused) return undefined
    const timer = setTimeout(() => dismiss.current(), DISPLAY_MS)
    return () => clearTimeout(timer)
  }, [hovered, focused])
  return <Card data-notice-center aria-label="New Factory Challenges" $bottomClearance={bottomClearance} $reserveMeter={reserveMeter}
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true) }} onPointerLeave={() => setHovered(false)}
    onFocus={() => setFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
    <div><p><strong>{title}</strong></p><small>{summary}</small></div>
    <div className="actions">
      <button type="button" onClick={onOpen}>View Challenges</button>
      <button type="button" onClick={onDismiss}>Dismiss</button>
    </div>
  </Card>
}

const ChallengeUnlockNotice = ({ ids, eligible, ...props }) => {
  const visible = useSyncExternalStore(subscribeVisibility, pageVisible, () => true)
  const available = Boolean(eligible && ids.length && visible)
  const blocked = useGuideBlocker(available)
  const show = available && !blocked
  const names = show ? ids.map(id => CHALLENGE_BY_ID[id]?.codename).filter(Boolean) : []
  const title = ids.length === 1 ? 'Factory Challenge unlocked' : `${ids.length} Factory Challenges unlocked`
  const summary = names.slice(0, 2).join(' · ') + (names.length > 2 ? ` +${names.length - 2} more` : '')
  return <>
    <VisuallyHidden aria-live="polite" aria-atomic="true" role="status">{show ? `${title}. ${summary}` : ''}</VisuallyHidden>
    {show && <Notice key={ids.join(',')} title={title} summary={summary} {...props} />}
  </>
}

export default ChallengeUnlockNotice
