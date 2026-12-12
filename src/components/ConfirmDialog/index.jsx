import Button from 'components/Button'
import { useInSidePanelLayout } from 'components/SidePanel'
import StatCard from 'components/StatCard'
import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import styled from 'styled-components'

// Every cancelled confirmation (this dialog, or a native `window.confirm` answered No — see `trackNativeConfirm`)
// fires this window event; App records it for the "Are you sure? [y/N]" secret achievement.
export const CONFIRM_CANCELLED_EVENT = 'tens:confirm-cancelled'
const announceCancel = () => window.dispatchEvent(new Event(CONFIRM_CANCELLED_EVENT))
const cancelConfirm = onCancel => {
  announceCancel()
  onCancel?.()
}
// Wraps `window.confirm` once so a No answer is announced too. Idempotent; tests that spy on `window.confirm`
// replace the wrapper for their duration.
export const trackNativeConfirm = () => {
  if (typeof window === 'undefined' || window.confirm.tensTracked) return
  const native = window.confirm.bind(window)
  const tracked = message => {
    const result = native(message)
    if (!result) announceCancel()
    return result
  }
  tracked.tensTracked = true
  window.confirm = tracked
}

// Modal overlay matching OfflineProgressNotice / Prestige FullScreenOverlay — in-game chrome,
// not a native window.confirm. Dims and blocks the page until the player confirms or cancels.
const Overlay = styled.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 950;
`

const Card = styled(StatCard)`
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.md};
  max-width: 26rem;
  text-align: center;
  width: 100%;
`

const Title = styled.h2`
  color: ${props => props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  margin: 0;
`

const Body = styled.div`
  color: ${props => props.theme.color.textMuted};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
  margin: 0;
  text-align: left;

  p {
    margin: 0;
  }
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.space.sm};
  justify-content: center;
  width: 100%;

  > button {
    flex: 1 1 8rem;
    min-width: 0;
  }
`

/**
 * In-game confirm dialog (theme StatCard + Buttons). Replaces native `window.confirm` for
 * irreversible Foundry actions so the prompt matches the rest of the UI.
 */
const ConfirmDialog = ({
  open,
  title,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmVariant = 'prestige',
  onConfirm,
  confirmDisabled = false,
  onCancel,
  ariaLabel,
}) => {
  const cancelRef = useRef(null)
  const titleId = useId()
  const inSidePanelLayout = useInSidePanelLayout()
  // Once an open confirm portals it stays portalled until it closes, so a layout turning off under it
  // (a window shrinking to compact) never remounts it and drops focus or typed text. A layout turning
  // on still moves it to <body> (one remount), so it never ends up inside the sticky panel.
  const portalled = useRef(false)
  portalled.current = open && (portalled.current || inSidePanelLayout)

  // Latest onCancel without re-running the open effect: callers often pass an inline arrow, and
  // re-running would steal focus back to Cancel on every parent render (e.g. while typing into an
  // input rendered inside the dialog).
  const onCancelRef = useRef(onCancel)
  onCancelRef.current = onCancel

  useEffect(() => {
    if (!open) return undefined
    cancelRef.current?.focus()
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault()
        cancelConfirm(onCancelRef.current)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  if (!open) return null

  const overlay = (
    <Overlay
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-label={ariaLabel ?? title}
      onClick={event => {
        if (event.target === event.currentTarget) cancelConfirm(onCancel)
      }}
    >
      <Card $raised>
        <Title id={titleId}>{title}</Title>
        <Body>{children}</Body>
        <Actions>
          <Button
            ref={cancelRef}
            type="button"
            variant="neutral"
            aria-label={cancelLabel}
            onClick={() => cancelConfirm(onCancel)}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={confirmVariant}
            aria-label={confirmLabel}
            disabled={confirmDisabled}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </Actions>
      </Card>
    </Overlay>
  )
  // In the iPad side panel (`position: sticky`, a stacking context of its own) the overlay would stay
  // under the nav rail, so on a page that uses the side panel layout it goes to <body>, wide or not.
  // Everywhere else it renders in place, so a confirm inside a modal <dialog> (the Settings sheet,
  // where the layout is off) stays in that dialog's top layer.
  return portalled.current ? createPortal(overlay, document.body) : overlay
}

export default ConfirmDialog
