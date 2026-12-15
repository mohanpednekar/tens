import { APP_NAV_BOTTOM_PAD } from 'components/AppNav'
import { VisuallyHidden } from 'components/Button'
import { useGuideBlocker, hasPriorityOverlay } from 'components/GuideSheet/useGuideBlocker'
import { useEffect, useEffectEvent, useState } from 'react'
import { IS_NATIVE_BUILD } from 'services/config'
import styled from 'styled-components'
import { claimDailyThought, localThoughtDay } from './thoughts'
import { withDailyThoughtLock } from './claimGate'

const QUIET_WINDOW_MS = 750
const THOUGHT_DISPLAY_MS = 10_000

const Card = styled.aside`
  background: ${p => p.theme.color.surfaceRaised};
  border: 1px solid ${p => p.theme.color.borderStrong};
  border-radius: ${p => p.theme.radius.lg};
  box-shadow: ${p => p.theme.shadow.md};
  color: ${p => p.theme.color.text};
  display: flex;
  gap: ${p => p.theme.space.sm};
  inline-size: min(21rem, calc(100% - 2rem));
  /* Keep the title, first balance, and the fixed Purge meter and navigation readable. */
  inset-block-end: calc(${p => p.$bottomClearance ?? APP_NAV_BOTTOM_PAD} + ${p => p.$reserveMeter ? '3.15rem' : '0.65rem'});
  inset-inline-start: ${p => p.$rail ? 'auto' : '50%'};
  inset-inline-end: ${p => p.$rail ? `calc(1rem + ${p.$rightInset ?? 'env(safe-area-inset-right, 0px)'})` : 'auto'};
  padding: ${p => p.theme.space.md} ${p => p.theme.space.sm} ${p => p.theme.space.md} ${p => p.theme.space.lg};
  pointer-events: none;
  position: fixed;
  transform: ${p => p.$rail ? 'none' : 'translateX(-50%)'};
  z-index: 850;
`

const Copy = styled.div`
  flex: 1;
  min-inline-size: 0;
  padding-block: 0.15rem;
`

const Label = styled.p`
  color: ${p => p.theme.color.accent};
  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  margin: 0 0 ${p => p.theme.space.xs};
  text-transform: uppercase;
`

const Thought = styled.p`
  font-size: 0.925rem;
  line-height: 1.35;
  margin: 0;
`

const Close = styled.button`
  align-self: flex-start;
  background: transparent;
  border: 0;
  border-radius: ${p => p.theme.radius.md};
  color: ${p => p.theme.color.textMuted};
  cursor: pointer;
  flex: none;
  font: inherit;
  min-block-size: max(44px, 2.75rem);
  min-inline-size: max(44px, 2.75rem);
  pointer-events: auto;

  &:hover { background: ${p => p.theme.color.surfaceSunken}; }
  &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; }
`

const visibleSessionDay = () => document.visibilityState === 'visible' ? localThoughtDay(new Date()) : null

const DailyThought = ({ eligible, bottomClearance, rail, rightInset, reserveMeter }) => {
  const [sessionDay, setSessionDay] = useState(visibleSessionDay)
  const [message, setMessage] = useState(null)
  const [handledDay, setHandledDay] = useState(null)
  const [dismissFocused, setDismissFocused] = useState(false)
  const awaitingQuiet = eligible && sessionDay !== null && handledDay !== sessionDay && message === null
  const blocked = useGuideBlocker(awaitingQuiet || Boolean(message))

  useEffect(() => {
    const updateSession = () => {
      setSessionDay(visibleSessionDay())
      if (document.visibilityState !== 'visible') {
        setMessage(null)
        setDismissFocused(false)
      }
    }
    document.addEventListener('visibilitychange', updateSession)
    window.addEventListener('pageshow', updateSession)
    return () => {
      document.removeEventListener('visibilitychange', updateSession)
      window.removeEventListener('pageshow', updateSession)
    }
  }, [])

  const claimIfClear = useEffectEvent(day => {
    // A lock may have been queued while another tab was writing. Recheck the live screen,
    // date, visibility and modal DOM inside the lock, not just when its request was made.
    if (!eligible || visibleSessionDay() !== day || hasPriorityOverlay()) return
    setHandledDay(day)
    setMessage(claimDailyThought(day))
  })

  useEffect(() => {
    if (!awaitingQuiet || blocked) return undefined
    const controller = new AbortController()
    const timeout = window.setTimeout(() => {
      if (visibleSessionDay() !== sessionDay || hasPriorityOverlay()) return
      withDailyThoughtLock({
        claim: () => claimIfClear(sessionDay),
        skip: () => setHandledDay(sessionDay),
        signal: controller.signal,
        native: IS_NATIVE_BUILD,
      })
    }, QUIET_WINDOW_MS)
    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [awaitingQuiet, blocked, sessionDay])

  useEffect(() => {
    if (!message) return undefined
    if (!eligible || blocked) {
      setMessage(null)
      setDismissFocused(false)
      return undefined
    }
    // Let a keyboard user finish with a focused dismiss control instead of
    // tearing it out from under them. The usual timer resumes on blur.
    if (dismissFocused) return undefined
    const timeout = window.setTimeout(() => setMessage(null), THOUGHT_DISPLAY_MS)
    return () => window.clearTimeout(timeout)
  }, [message, eligible, blocked, dismissFocused])

  const displaying = Boolean(message && eligible && !blocked)

  return (
    <>
      <VisuallyHidden aria-live="polite" aria-atomic="true">
        {displaying ? `Thought for the day: ${message}` : ''}
      </VisuallyHidden>
      {displaying && (
        <Card $bottomClearance={bottomClearance} $rail={rail} $rightInset={rightInset} $reserveMeter={reserveMeter} aria-label="Thought for the day" data-daily-thought>
          <Copy>
            <Label>Thought for the day</Label>
            <Thought>{message}</Thought>
          </Copy>
          <Close
            aria-label="Dismiss thought for the day"
            onFocus={() => setDismissFocused(true)}
            onBlur={() => setDismissFocused(false)}
            onClick={() => { setDismissFocused(false); setMessage(null) }}
            type="button"
          >×</Close>
        </Card>
      )}
    </>
  )
}

export default DailyThought
