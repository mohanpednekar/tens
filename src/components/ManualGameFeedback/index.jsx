import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useAppPortalScope } from 'components/AppPortalHost'
import styled, { css, keyframes } from 'styled-components'
import { formatAmount } from 'game/engine'
import { playGameHaptic } from './haptics'

const ink = kind => kind === 'compile' || kind === 'scaleUp'
const settle = keyframes`
  from { opacity: 0.6; transform: translateY(5px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`

const wake = keyframes`
  from { transform: scaleX(0.12); opacity: 0.7; }
  to { transform: scaleX(1); opacity: 1; }
`

const Effect = styled.div`
  bottom: calc(var(--app-main-nav-height, 4.4rem) + env(safe-area-inset-bottom) + 0.8rem);
  display: grid;
  inset-inline: 0;
  justify-items: center;
  padding-inline: 0.75rem;
  pointer-events: none;
  position: fixed;
  z-index: 55;

  ${({ $first }) => $first && css`
    align-content: center;
    inset-block: 0;
  `}

  ${({ $first, $kind, $phase }) => $first && $kind === 'reboot' && $phase === 0 && css`
    &::before {
      background: rgb(10 9 24 / 24%);
      content: '';
      inset: 0;
      position: fixed;
      z-index: -1;
    }
  `}
`

const Beat = styled.div`
  align-items: center;
  animation: ${settle} ${({ $first }) => $first ? '170ms' : '110ms'} ease-out;
  background: ${({ theme }) => theme.color.surfaceRaised};
  border: 1px solid ${({ $kind, theme }) => ink($kind) ? theme.color.good : theme.color.accent};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: 0 4px 18px #0003;
  color: ${({ theme }) => theme.color.text};
  display: flex;
  font-size: 0.84rem;
  font-weight: 700;
  gap: 0.45rem;
  line-height: 1.35;
  max-width: min(25rem, 100%);
  padding: 0.55rem 0.85rem;

  ${({ $first, theme }) => $first && css`
    display: grid;
    font-family: ${theme.font.display};
    font-size: clamp(1rem, 4.6vw, 1.25rem);
    gap: 0.45rem;
    justify-items: center;
    min-width: min(15rem, 100%);
    padding: 0.95rem 1.25rem;
    text-align: center;
  `}

  @media (prefers-reduced-motion: reduce) { animation: none; }
`

const Glyph = styled.span`
  color: ${({ $kind, theme }) => ink($kind) ? theme.color.good : theme.color.accent};
  ${({ $first }) => $first && css`font-size: 1.5rem; line-height: 1; margin-bottom: 0.2rem;`}
`
const Track = styled.span`
  background: ${({ theme }) => theme.color.surfaceSunken};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin-top: 0.4rem;
  overflow: hidden;
  width: 7.5rem;

  &::before {
    animation: ${wake} ${({ $ms }) => $ms}ms ease-out both;
    background: ${({ $kind, theme }) => ink($kind) ? theme.color.good : theme.color.accent};
    content: '';
    display: block;
    height: 100%;
    transform-origin: left;
  }
  @media (prefers-reduced-motion: reduce) { &::before { animation: none; } }
`
const symbols = {
  compile: '◈', scaleUp: '↗', overclock: '⚡', purge: '▣', reformat: '◫', reboot: '⏻',
}

// Fixed elements in the document cannot paint over native modal dialogs. Keep
// one event scheduler but render the cue inside the current top-layer dialog
// (e.g. the wide Settings sheet) when it is open.
const useFeedbackHost = event => {
  const [host, setHost] = useState(null)
  const scope = useAppPortalScope()
  useLayoutEffect(() => {
    if (!event) return undefined
    const sync = () => {
      const node = Array.from(scope.querySelectorAll('dialog[open]')).at(-1)
      if (!node) { setHost(null); return }
      const rect = node.getBoundingClientRect()
      if (!rect.width || !rect.height) { setHost(null); return }
      const left = Math.max(0, rect.left)
      const right = Math.max(0, window.innerWidth - rect.right)
      const top = Math.max(0, rect.top)
      const bottom = Math.max(0, window.innerHeight - rect.bottom)
      setHost(last => last?.node === node && last.left === left && last.right === right
        && last.top === top && last.bottom === bottom ? last : { node, left, right, top, bottom })
    }
    const observer = new MutationObserver(sync)
    observer.observe(scope === document ? document.body : scope, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] })
    window.addEventListener('resize', sync)
    sync()
    return () => { observer.disconnect(); window.removeEventListener('resize', sync) }
  }, [event, scope])
  return host
}

// The same phase commit both updates the visible cue and emits its optional
// native pulse. Timers never play on their own: a hidden, replaced, or expired
// event cannot emit a delayed pulse or replay when the app returns.
const ManualGameFeedback = ({ event, haptics }) => {
  const [frame, setFrame] = useState(null)
  const host = useFeedbackHost(event)
  const played = useRef(null)
  useLayoutEffect(() => {
    if (!event) return undefined
    let timer
    const sample = () => {
      const now = performance.now()
      if (document.visibilityState !== 'visible' || now >= event.until) {
        setFrame(null)
        return
      }
      const phase = Math.max(0, event.beats.findLastIndex(beat => now >= event.at + beat.at))
      setFrame({ event, phase })
      const nextAt = event.beats[phase + 1]?.at
      timer = window.setTimeout(sample, Math.max(1, Math.ceil((nextAt == null ? event.until : event.at + nextAt) - now)))
    }
    const stop = () => {
      window.clearTimeout(timer)
      setFrame(null)
    }
    const visibility = () => { if (document.visibilityState !== 'visible') stop() }
    sample()
    window.addEventListener('pagehide', stop)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pagehide', stop)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [event])

  const active = Boolean(event && frame?.event === event)
  const phase = active ? frame.phase : -1
  const beat = phase >= 0 ? event.beats[phase] : null
  useEffect(() => {
    if (!beat || document.visibilityState !== 'visible' || performance.now() >= event.until) return
    if (played.current?.event === event && played.current.phase === phase) return
    played.current = { event, phase }
    if (haptics && performance.now() - (event.at + beat.at) <= 130) playGameHaptic(beat.pulse)
  }, [beat, event, phase, haptics])

  if (!beat) return null
  const last = phase === event.beats.length - 1
  const award = last && event.delta > 0
    ? ` · +${formatAmount(event.delta)} ${event.id === 'purge' ? 'PP' : 'Kernels'}` : ''
  const bounds = host && { left: host.left, right: host.right,
    top: event.scope ? host.top : 'auto', bottom: host.bottom + (event.scope ? 0 : 12) }
  const visual = (
    <Effect style={bounds ?? undefined} $first={Boolean(event.scope)} $kind={event.id} $phase={phase}
      data-manual-feedback={event.id} data-first-manual-feedback={event.scope ? 'true' : undefined}>
      <Beat $first={Boolean(event.scope)} $kind={event.id} key={phase} role="status">
        <Glyph $kind={event.id} $first={Boolean(event.scope)} aria-hidden="true">{symbols[event.id]}</Glyph>
        <span>{beat.text}{award}</span>
        {event.scope && <Track $kind={event.id} $ms={(event.beats[phase + 1]?.at ?? event.until - event.at) - beat.at} aria-hidden="true" />}
      </Beat>
    </Effect>
  )
  return host ? createPortal(visual, host.node) : visual
}

export default ManualGameFeedback
