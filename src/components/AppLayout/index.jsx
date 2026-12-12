import Button from 'components/Button'
import { PageNeighborContext } from 'components/PageHeader'
import { SwipeStage } from 'components/SwipeViews/SwipeStage'
import { PageIndicator } from 'components/SwipeViews/PageIndicator.jsx'
import { adjacentSwipeView, useSwipeViews } from 'components/SwipeViews/useSwipeViews'
import { mergeNavAttention } from 'game/navAttention'
import { APP_NAV_BOTTOM_PAD } from 'components/AppNav'
import { useLayoutEffect, useRef, useState } from 'react'
import styled, { css, keyframes, useTheme } from 'styled-components'
import { DARK_WEB_BACKGROUND } from 'theme/darkWeb'
import { clampDivider, DIVIDER_WIDTH, MIN_PANE_WIDTH, PAGE_LABELS } from 'components/AppLayout/panes'

const Frame = styled.div`
  ${props => (props.$rail || props.$centerPrimary || props.$swipe) && css`
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  `}
  ${props => props.$rail && css`
    --rail-width: ${props.$labels ? '5rem' : '56px'};
    height: 100dvh;
    padding-inline: calc(var(--rail-width) + env(safe-area-inset-left)) env(safe-area-inset-right);
  `}
`

const Panes = styled.div`
  display: grid;
  grid-template-columns: ${props => props.$split
    ? `minmax(0, ${props.$primaryWidth}px) ${DIVIDER_WIDTH}px minmax(0, 1fr)`
    : 'minmax(0, 1fr)'};
  ${props => (props.$rail || props.$centerPrimary || props.$swipe) && css`
    flex: 1;
    min-height: 0;
  `}
`

const Pane = styled.section`
  ${props => props.$darkWeb && css`
    background: ${DARK_WEB_BACKGROUND};
    min-height: ${props.$rail ? '0' : '100dvh'};
  `}
  ${props => props.$ordinaryCompanion && css`
    background: ${props.theme.color.page};
  `}
  min-width: 0;
  --tens-page-indicator-bottom: ${props => props.$rail ? 'calc(12px + env(safe-area-inset-bottom))' : `calc(${APP_NAV_BOTTOM_PAD} + 8px)`};
  padding-bottom: ${props => props.$rail ? '0' : APP_NAV_BOTTOM_PAD};
  ${props => props.$rail && css`
    overflow: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  `}

  ${props => props.$swipe && !props.$center && css`
    display: flex;
    flex-direction: column;

    > [data-swipe-stage] { flex: 1 0 auto; }
  `}

  ${props => props.$center && css`
    display: grid;
    align-content: safe center;
  `}

  ${props => props.$factoryFlipped && css`
    height: ${props.$rail ? '100%' : `calc(100dvh - ${APP_NAV_BOTTOM_PAD})`};
    overflow: auto;
    overscroll-behavior: contain;
    transform: rotate(180deg);
  `}

  /* Keep viewport-fixed game dialogs global. Use container queries for page density only. */
  container: game-pane / inline-size;

`

const flash = keyframes`
  from { background: color-mix(in srgb, currentColor 12%, transparent); }
  to { background: transparent; }
`

const PaneTools = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.4rem;
  padding: calc(0.4rem + env(safe-area-inset-top)) 0.6rem 0;
  animation: ${flash} 0.45s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

// Retain the grid gutter on iPad without making it look or behave like a handle.
const PaneSeam = styled.div`
  background: linear-gradient(${props => props.theme.color.border}, ${props => props.theme.color.border}) center / 1px 100% no-repeat;
`

const Divider = styled.div`
  align-self: stretch;
  background: ${props => props.theme.color.border};
  cursor: col-resize;
  position: relative;
  touch-action: none;

  &::after {
    background: ${props => props.theme.color.textMuted};
    border-radius: 2px;
    content: '';
    height: 2rem;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 2px;
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: -2px;
  }
`

const UtilityDialog = styled.dialog`
  background: ${props => props.theme.color.page};
  border: 0;
  border-inline-start: 1px solid ${props => props.theme.color.border};
  color: inherit;
  height: 100%;
  inset: 0 0 0 auto;
  margin: 0;
  max-height: none;
  max-width: 100%;
  overflow: auto;
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) 0;
  width: min(100%, 34rem);

  &::backdrop {
    background: rgba(0, 0, 0, 0.45);
  }

`

export const UtilitySheet = ({ page, onClose, children }) => {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const sheet = dialog.current
    if (sheet.showModal) sheet.showModal()
    else sheet.setAttribute('open', '')
    return () => { if (sheet.open) sheet.close?.() }
  }, [])

  return (
    <UtilityDialog
      aria-label={PAGE_LABELS[page]}
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget &&
        (event.clientX < event.currentTarget.getBoundingClientRect().left)) onClose() }}
      ref={dialog}
    >
      <PaneTools><Button onClick={onClose} type="button" variant="ghost">Close</Button></PaneTools>
      {children}
    </UtilityDialog>
  )
}

const AppLayout = ({
  rail, labels, viewportWidth, primary, centerPrimary, secondary, ratio, onRatio, onFitChange,
  onPin, onUnpin, onSwap, onCloseSide, pinTarget, pinned, renderPage, factoryFlipped, navigation, banner, navClearance,
  showPaneControls = true, swipeViews, onSwipeView, swipeBlocked, attention = {},
}) => {
  const panes = useRef(null)
  const theme = useTheme()
  const swipe = useSwipeViews(swipeViews, primary, onSwipeView, { blocked: swipeBlocked, rail, dark: primary === 'darkweb' || theme.mode === 'dark' })
  const { ref: primaryPane, enabled: swipeEnabled } = swipe
  const scrollPosition = useRef(0)
  const lastRail = useRef(rail)
  useLayoutEffect(() => {
    const pane = primaryPane.current
    if (lastRail.current !== rail) {
      if (rail) pane.scrollTop = scrollPosition.current
      else window.scrollTo(0, scrollPosition.current)
      lastRail.current = rail
    }
    const scroller = rail ? pane : window
    const record = () => { scrollPosition.current = rail ? pane.scrollTop : window.scrollY }
    scroller.addEventListener('scroll', record, { passive: true })
    return () => scroller.removeEventListener('scroll', record)
  }, [rail])
  const [bounds, setBounds] = useState(null)
  const [dragPosition, setDragPosition] = useState(null)
  useLayoutEffect(() => {
    if (!rail) return undefined
    const element = panes.current
    const measure = () => {
      const { left, right } = element.getBoundingClientRect()
      setBounds(current => current?.left === left && current?.right === right ? current : { left, right })
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [rail, viewportWidth, labels])

  const fits = Boolean(rail && bounds && bounds.right - bounds.left >= MIN_PANE_WIDTH * 2 + DIVIDER_WIDTH)
  useLayoutEffect(() => onFitChange(fits), [fits, onFitChange])
  const split = Boolean(secondary && fits)
  const divider = split ? clampDivider(dragPosition ?? ratio * viewportWidth, bounds.left, bounds.right) : 0
  const changePosition = position => {
    const next = clampDivider(position, bounds.left, bounds.right)
    onRatio(next / viewportWidth)
  }
  const finishDrag = event => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    const snaps = [1 / 3, 1 / 2, 2 / 3].map(point => point * viewportWidth)
      .filter(point => clampDivider(point, bounds.left, bounds.right) === point)
    const snap = snaps.find(point => Math.abs(point - event.clientX) <= 20)
    changePosition(snap ?? event.clientX)
    setDragPosition(null)
  }
  const primaryStyle = rail ? {
    '--pane-left': 'calc(var(--rail-width) + env(safe-area-inset-left))',
    '--pane-right': split ? `${viewportWidth - divider + DIVIDER_WIDTH / 2}px` : 'env(safe-area-inset-right)',
  } : undefined
  const sideStyle = split ? {
    '--pane-left': `${divider + DIVIDER_WIDTH / 2}px`,
    '--pane-right': 'env(safe-area-inset-right)',
  } : undefined

  // The visible title follows the same unlocked order as the outer swipe.
  // A split keeps its existing navigation in the rail and Progress tabs.
  const renderPrimary = (id, isPreview = false) => {
    const index = swipeViews?.findIndex(view => view.id === id) ?? -1
    const currentAttention = attention[id]
    const neighbors = swipeEnabled && !split && index >= 0 ? {
      currentAttention,
      previousAttention: mergeNavAttention(attention, swipeViews.slice(0, index).map(view => view.id)),
      nextAttention: mergeNavAttention(attention, swipeViews.slice(index + 1).map(view => view.id)),
      previous: adjacentSwipeView(swipeViews, id, -1),
      next: adjacentSwipeView(swipeViews, id, 1),
      onNavigate: isPreview ? undefined : swipe.navigateAdjacent,
      focusSource: !isPreview && swipe.keyboardLanding?.id === id ? swipe.keyboardLanding.source : null,
      clearFocus: swipe.clearKeyboardLanding,
    } : currentAttention?.level ? { currentAttention } : null
    return (
      <PageNeighborContext.Provider value={neighbors}>
        {renderPage(id, true, isPreview)}
      </PageNeighborContext.Provider>
    )
  }

  return (
    <Frame $rail={rail} $labels={labels} $centerPrimary={centerPrimary} $swipe={swipe.eligible}
      style={!rail && navClearance ? { '--app-main-nav-height': navClearance } : undefined}>
      {banner}
      <Panes ref={panes} $rail={rail} $centerPrimary={centerPrimary} $swipe={swipe.eligible} $split={split} $primaryWidth={split ? divider - bounds.left - DIVIDER_WIDTH / 2 : 0}>
        <Pane data-factory-inverted={factoryFlipped && primary === 'game' ? '' : undefined} $factoryFlipped={factoryFlipped && primary === 'game'} ref={primaryPane} data-swipe-views={swipeEnabled ? true : undefined} $darkWeb={primary === 'darkweb'} $rail={rail} $swipe={swipe.eligible} $center={centerPrimary} aria-label={rail ? `Primary: ${PAGE_LABELS[primary]}` : undefined} data-pane={rail ? 'primary' : undefined} style={primaryStyle}>
          {showPaneControls && fits && !split && pinTarget && (
            <PaneTools>
              <Button type="button" variant="ghost" onClick={() => onPin(pinTarget)}>Pin to side</Button>
            </PaneTools>
          )}
          <SwipeStage swipe={swipe} renderPreview={id => renderPrimary(id, true)}>
            {renderPrimary(primary)}
          </SwipeStage>
          <PageIndicator swipe={swipe} inset="var(--tens-page-indicator-bottom)" />
        </Pane>
        {split && (
          <>
            {showPaneControls ? <Divider
              aria-label="Resize panes"
              aria-orientation="vertical"
              aria-valuemin={Math.round((bounds.left + MIN_PANE_WIDTH + DIVIDER_WIDTH / 2) / viewportWidth * 100)}
              aria-valuemax={Math.round((bounds.right - MIN_PANE_WIDTH - DIVIDER_WIDTH / 2) / viewportWidth * 100)}
              aria-valuenow={Math.round(divider / viewportWidth * 100)}
              onDoubleClick={() => onRatio(0.5)}
              onKeyDown={event => {
                const position = { ArrowLeft: divider - 24, ArrowRight: divider + 24, Home: bounds.left, End: bounds.right }[event.key]
                if (position === undefined) return
                event.preventDefault()
                changePosition(position)
              }}
              onPointerDown={event => {
                if (event.button !== 0) return
                event.currentTarget.setPointerCapture(event.pointerId)
              }}
              onPointerMove={event => {
                if (event.currentTarget.hasPointerCapture(event.pointerId)) setDragPosition(event.clientX)
              }}
              onPointerUp={finishDrag}
              onLostPointerCapture={() => setDragPosition(null)}
              role="separator"
              tabIndex={0}
            /> : <PaneSeam aria-hidden="true" />}
            <Pane data-factory-inverted={factoryFlipped && secondary === 'game' ? '' : undefined} $factoryFlipped={factoryFlipped && secondary === 'game'} $rail $darkWeb={secondary === 'darkweb'} $ordinaryCompanion={primary === 'darkweb' && secondary !== 'darkweb'} aria-label={`Side: ${PAGE_LABELS[secondary]}`} data-pane="side" style={sideStyle}>
              {showPaneControls && <PaneTools key={secondary}>
                <Button type="button" variant="ghost" onClick={pinned ? onUnpin : () => onPin(secondary)}>
                  {pinned ? 'Unpin' : 'Pin to side'}
                </Button>
                {onSwap && <Button type="button" variant="ghost" onClick={onSwap}>Swap</Button>}
                <Button type="button" variant="ghost" onClick={onCloseSide}>Close</Button>
              </PaneTools>}
              {renderPage(secondary, false)}
            </Pane>
          </>
        )}
      </Panes>
      {navigation}
    </Frame>
  )
}

export default AppLayout
