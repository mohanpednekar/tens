import Button from 'components/Button'
import { useInSidePanelLayout } from 'components/SidePanel'
import StatCard from 'components/StatCard'
import { useId, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import styled from 'styled-components'
import { useModalFocus } from './useModalFocus'

// Every cancelled confirmation (this dialog, or a native `window.confirm` answered No — see `trackNativeConfirm`)
// fires this window event; App records it for the "Are you sure? [y/N]" secret achievement.
export const CONFIRM_CANCELLED_EVENT = 'tens:confirm-cancelled'
const announceCancel = () => window.dispatchEvent(new Event(CONFIRM_CANCELLED_EVENT))
const cancelConfirm = (onCancel, trackCancellation) => {
  if (trackCancellation) announceCancel()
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
  overflow-y: auto;
  overscroll-behavior: contain;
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
  max-height: 100%;
  max-width: 26rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
`

const Title = styled.h2`
  color: ${props => props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  flex: 0 0 auto;
  margin: 0;
  overflow-wrap: anywhere;
`

const Body = styled.div`
  color: ${props => props.theme.color.textMuted};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
  margin: 0;
  min-height: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: left;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -2px;
  }

  p {
    margin: 0;
  }
`

const Actions = styled.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: ${props => props.theme.space.sm};
  justify-content: center;
  width: 100%;

  > button {
    flex: 1 1 8rem;
    min-width: 44px;
    min-height: 44px;
    white-space: normal;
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
  cancelDisabled = false,
  trackCancellation = true,
  onCancel,
  ariaLabel,
}) => {
  const cancel = () => { if (!cancelDisabled) cancelConfirm(onCancel, trackCancellation) }
  const cancelRef = useRef(null)
  const overlayRef = useRef(null)
  const bodyRef = useRef(null)
  const titleId = useId()
  const inSidePanelLayout = useInSidePanelLayout()
  // Once an open confirm portals it stays portalled until it closes, so a layout turning off under it
  // (a window shrinking to compact) never remounts it and drops focus or typed text. A layout turning
  // on still moves it to <body> (one remount), so it never ends up inside the sticky panel.
  const portalled = useRef(false)
  const inPortal = open && (portalled.current || inSidePanelLayout)
  portalled.current = inPortal

  useLayoutEffect(() => {
    if (!open || !bodyRef.current) return undefined
    const body = bodyRef.current
    const updateScrollStop = () => {
      // Let keyboard users scroll text that cannot fit, without adding a
      // needless Tab stop to an ordinary, short confirmation.
      body.tabIndex = body.scrollHeight > body.clientHeight ? 0 : -1
    }
    updateScrollStop()
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateScrollStop)
    resize?.observe(body)
    return () => resize?.disconnect()
  }, [open, inPortal])

  useModalFocus({
    active: open,
    modalRef: overlayRef,
    initialFocusRef: cancelRef,
    remountKey: inPortal,
    onEscape: cancel,
  })

  if (!open) return null

  const overlay = (
    <Overlay
      ref={overlayRef}
      data-modal-viewport
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-label={ariaLabel ?? title}
      onClick={event => {
        if (event.target === event.currentTarget) cancel()
      }}
    >
      <Card $raised>
        <Title id={titleId}>{title}</Title>
        <Body ref={bodyRef} tabIndex={-1} aria-label="Confirmation details">{children}</Body>
        <Actions>
          <Button
            ref={cancelRef}
            type="button"
            variant="neutral"
            aria-label={cancelLabel}
            disabled={cancelDisabled}
            onClick={cancel}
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
  return inPortal ? createPortal(overlay, document.body) : overlay
}

export default ConfirmDialog
