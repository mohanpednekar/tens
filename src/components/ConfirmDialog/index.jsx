import Button from 'components/Button'
import { useAppPortalHost } from 'components/AppPortalHost'
import { useInSidePanelLayout } from 'components/SidePanel'
import StatCard from 'components/StatCard'
import { useId, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import styled, { css } from 'styled-components'
import { gameOnly } from 'theme/game'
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

// In-game modal chrome, with a dedicated presentation for prestige resets,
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
  ${p => p.$prestige && css`
    backdrop-filter: blur(6px);
    background: rgba(0, 0, 0, 0.78);
    z-index: 1000;
  `}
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
  ${p => p.$compactReset && css`
    background: ${q => q.theme.color.surfaceRaised};
    border: 1px solid ${q => q.theme.color.border};
    box-shadow: none;
    gap: ${q => q.theme.space.sm};
    max-width: 22rem;
    padding: ${q => q.theme.space.lg};
  `}
  ${p => p.$prestige && css`
    background: ${q => q.theme.color.surfaceRaised};
    border: 1px solid ${q => q.theme.color.borderStrong};
    border-top: 4px solid ${q => q.theme.color.warn};
    border-radius: ${q => q.theme.radius.lg};
    box-shadow: ${q => q.theme.shadow.md};
    gap: ${q => q.theme.space.md};
    max-width: 24rem;
    padding: ${q => q.theme.space.xl} ${q => q.theme.space.lg} ${q => q.theme.space.lg};
    ${gameOnly`
      box-shadow: inset 0 1px 0 ${q => q.theme.game.bevelHigh}, 0 0 0 3px color-mix(in srgb, ${q => q.theme.color.warn} 25%, transparent), 0 12px 32px ${q => q.theme.game.depth};
    `}
  `}
`

const PrestigeHeader = styled.header`
  display: flex;
  flex-direction: column;
  flex: 0 0 auto;
  gap: ${p => p.theme.space.xs};
  color: ${p => p.theme.color.textMuted};

  .icon {
    font-size: ${p => p.theme.type.scale.hero.size};
    line-height: 1;
  }

  p { margin: 0; }
`

const Title = styled.h2`
  color: ${props => props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  flex: 0 0 auto;
  margin: 0;
  overflow-wrap: anywhere;
  ${p => p.$compactReset && css`
    text-align: start;
    font-family: inherit;
  `}
  ${p => p.$prestige && css`
    color: ${q => q.theme.color.warn};
    font-size: ${q => q.theme.type.scale.xl.size};
    font-weight: 700;
    line-height: ${q => q.theme.type.scale.xl.lineHeight};
  `}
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

  ${p => p.$compactReset && css`
    > button { flex-basis: 6.5rem; }
  `}

  ${p => p.$prestige && css`
    flex-direction: column;
    > button { flex: 0 0 auto; width: 100%; }
  `}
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
  dismissible = true,
  trackCancellation = true,
  onCancel,
  ariaLabel,
  prestige = false,
  compactReset = false,
  titleIcon,
  subtitle,
}) => {
  const cancel = () => { if (dismissible && !cancelDisabled) cancelConfirm(onCancel, trackCancellation) }
  const cancelRef = useRef(null)
  const titleRef = useRef(null)
  const overlayRef = useRef(null)
  const bodyRef = useRef(null)
  const titleId = useId()
  const inSidePanelLayout = useInSidePanelLayout()
  const portalHost = useAppPortalHost()
  // Once an open confirm portals it stays portalled until it closes, so a layout turning off under it
  // (a window shrinking to compact) never remounts it and drops focus or typed text. A layout turning
  // on still moves it to the app-wide portal host (one remount), so it never ends up inside the sticky panel.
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
    initialFocusRef: dismissible ? cancelRef : titleRef,
    remountKey: inPortal,
    onEscape: cancel,
  })

  if (!open) return null

  const confirmButton = (
    <Button type="button" variant={confirmVariant} aria-label={confirmLabel} disabled={confirmDisabled} onClick={onConfirm}>
      {confirmLabel}
    </Button>
  )
  const cancelButton = (
    <Button ref={cancelRef} type="button" variant="neutral" aria-label={cancelLabel} disabled={cancelDisabled} onClick={cancel}>
      {cancelLabel}
    </Button>
  )
  const overlay = (
    <Overlay
      ref={overlayRef}
      data-modal-viewport
      $prestige={prestige}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby={prestige && ariaLabel ? undefined : titleId}
      aria-label={ariaLabel ?? title}
      onClick={event => {
        if (event.target === event.currentTarget) cancel()
      }}
    >
      <Card $raised $prestige={prestige} $compactReset={compactReset}>
        {prestige ? <PrestigeHeader>
          {titleIcon && <div className="icon" aria-hidden="true">{titleIcon}</div>}
          <Title id={titleId} ref={titleRef} tabIndex={-1} $prestige>{title}</Title>
          {subtitle && <p>{subtitle}</p>}
        </PrestigeHeader> : <Title id={titleId} ref={titleRef} tabIndex={-1} $compactReset={compactReset}>{title}</Title>}
        <Body ref={bodyRef} tabIndex={-1} aria-label={dismissible ? 'Confirmation details' : 'Reset details'}>{children}</Body>
        <Actions $prestige={prestige} $compactReset={compactReset}>
          {!dismissible ? confirmButton : prestige ? <>{confirmButton}{cancelButton}</> : <>{cancelButton}{confirmButton}</>}
        </Actions>
      </Card>
    </Overlay>
  )
  // In the iPad side panel (`position: sticky`, a stacking context of its own) the overlay would stay
  // under the nav rail, so on a page that uses the side panel layout it goes to the app-wide portal host, wide or not.
  // Everywhere else it renders in place, so a confirm inside a modal <dialog> (the Settings sheet,
  // where the layout is off) stays in that dialog's top layer.
  return inPortal ? createPortal(overlay, portalHost) : overlay
}

export default ConfirmDialog
