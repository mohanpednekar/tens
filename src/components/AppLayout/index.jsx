import { PageNeighborContext } from 'components/PageHeader'
import { SwipeStage } from 'components/SwipeViews/SwipeStage'
import { PageIndicator } from 'components/SwipeViews/PageIndicator.jsx'
import { adjacentSwipeView, useSwipeViews } from 'components/SwipeViews/useSwipeViews'
import { mergeNavAttention } from 'game/navAttention'
import { APP_NAV_BOTTOM_PAD, railChrome } from 'components/AppNav'
import { useLayoutEffect, useRef } from 'react'
import styled, { css, useTheme } from 'styled-components'
import { DARK_WEB_BACKGROUND, withDarkWebColors } from 'theme/darkWeb'
import { PAGE_LABELS } from 'components/AppLayout/panes'
import { NAV_UTILITIES } from 'components/AppNav/groups'

const Frame = styled.div`
  ${props => props.$utility && css`
    --tens-phone-page-top: .375rem;
    --app-utility-height: calc(44px + env(safe-area-inset-top, 0px));
  `}
  ${props => (props.$rail || props.$centerPrimary || props.$swipe || props.$foldSingle) && css`
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  `}
  ${props => props.$foldSingle && css`
    display: flex;
    flex-direction: column;
    height: 100dvh;
  `}
  ${props => props.$rail && css`
    --app-rail-edge: ${props.$railInset};
    --pane-left: ${props.$mirrored || props.$railSide === 'left' ? 'var(--app-rail-edge)' : 'env(safe-area-inset-left, 0px)'};
    --pane-right: ${props.$mirrored || props.$railSide === 'right' ? 'var(--app-rail-edge)' : 'env(safe-area-inset-right, 0px)'};
    height: 100dvh;
    padding-left: var(--pane-left);
    padding-right: var(--pane-right);

  `}
`

const BlankRail = styled.div`
  position: fixed;
  top: 0;
  bottom: 0;
  ${props => props.$right ? 'right: 0;' : 'left: 0;'}
  width: var(--app-rail-edge);
  pointer-events: none;
  ${props => railChrome(props.$right)}
`

const Panes = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  ${props => props.$fold && css`
    /* Physical viewport segments, not the center of the content minus the rail. */
    --fold-left: env(viewport-segment-right 0 0, 50vw);
    --fold-right: env(viewport-segment-left 1 0, 50vw);
    grid-template-columns: minmax(0, calc(var(--fold-left) - var(--pane-left)))
      max(0px, calc(var(--fold-right) - var(--fold-left))) minmax(0, 1fr);
    > [data-pane="side"] { grid-column: 3; grid-row: 1; }
  `}
  ${props => (props.$rail || props.$centerPrimary || props.$swipe || props.$foldSingle) && css`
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
  ${props => (props.$rail || props.$foldSingle) && css`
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
    height: ${props.$rail ? '100%' : `calc(100dvh - ${APP_NAV_BOTTOM_PAD} - var(--app-utility-height, 0px))`};
    overflow: auto;
    overscroll-behavior: contain;
    transform: rotate(180deg);
  `}

  /* Keep viewport-fixed game dialogs global. Use container queries for page density only. */
  container: game-pane / inline-size;

`

const AppLayout = ({
  rail, foldSingle, railSide = 'left', railInset, mirrored, primary, centerPrimary, secondary,
  renderPage, factoryFlipped, navigation, utilityNavigation, banner, navClearance,
  swipeViews, onSwipeView, swipeBlocked, attention = {},
}) => {
  const theme = useTheme()
  const swipe = useSwipeViews(swipeViews, primary, onSwipeView, { blocked: swipeBlocked, rail, dark: primary === 'darkweb' || theme.mode === 'dark' })
  const { ref: primaryPane, enabled: swipeEnabled } = swipe
  const scrollPosition = useRef(0)
  const paneScroll = rail || foldSingle
  const lastPaneScroll = useRef(paneScroll)
  const scrollResetRevision = useRef(0)
  useLayoutEffect(() => {
    const pane = primaryPane.current
    const scroller = paneScroll ? pane : window
    let restoring = false
    let frame = null
    let restoreAnchor = () => {}
    if (lastPaneScroll.current !== paneScroll) {
      const position = scrollPosition.current
      const revision = scrollResetRevision.current
      const element = paneScroll ? pane : document.scrollingElement
      const previousAnchor = element?.style.overflowAnchor ?? ''
      if (element) {
        // Adding/removing the compact utility strip changes the layout above
        // the pane. Do not let browser scroll anchoring add that height to the
        // explicitly restored offset when the scroll owner changes.
        element.style.overflowAnchor = 'none'
        restoreAnchor = () => {
          element.style.overflowAnchor = previousAnchor
          restoreAnchor = () => {}
        }
      }
      const restore = () => {
        if (paneScroll) pane.scrollTop = position
        else window.scrollTo(0, position)
      }
      restoring = true
      restore()
      frame = requestAnimationFrame(() => {
        if (scrollResetRevision.current === revision) restore()
        scrollPosition.current = paneScroll ? pane.scrollTop : window.scrollY
        restoring = false
        // Re-enable after the restored layout has had a chance to paint.
        frame = requestAnimationFrame(restoreAnchor)
      })
      lastPaneScroll.current = paneScroll
    }
    const record = () => {
      if (!restoring) scrollPosition.current = paneScroll ? pane.scrollTop : window.scrollY
    }
    scroller.addEventListener('scroll', record, { passive: true })
    return () => {
      scroller.removeEventListener('scroll', record)
      if (frame !== null) cancelAnimationFrame(frame)
      restoreAnchor()
    }
  }, [paneScroll])
  const previousPrimary = useRef(primary)
  useLayoutEffect(() => {
    const changed = previousPrimary.current !== primary
    const utility = NAV_UTILITIES.some(item => item.id === primary || item.id === previousPrimary.current)
    previousPrimary.current = primary
    if (!changed || !utility) return
    if (paneScroll && primaryPane.current) primaryPane.current.scrollTop = 0
    else if (window.scrollY) window.scrollTo(0, 0)
    scrollPosition.current = 0
    scrollResetRevision.current += 1
  }, [primary, paneScroll])
  const split = Boolean(secondary)
  const primaryStyle = split ? { '--pane-right': 'calc(100vw - var(--fold-left))' } : undefined
  const sideStyle = split ? { '--pane-left': 'var(--fold-right)' } : undefined

  // The visible title follows the same unlocked order as the outer swipe.
  // The automatic foldable companion uses the same rail and Progress tabs.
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
    <Frame $utility={Boolean(utilityNavigation)} $rail={rail} $foldSingle={foldSingle} $railSide={railSide} $railInset={railInset} $mirrored={mirrored} $centerPrimary={centerPrimary} $swipe={swipe.eligible}
      style={!rail && navClearance ? { '--app-main-nav-height': navClearance } : undefined}>
      {utilityNavigation}
      {banner}
      <Panes $rail={rail} $foldSingle={foldSingle} $centerPrimary={centerPrimary} $swipe={swipe.eligible} $fold={split}>
        <Pane data-factory-inverted={factoryFlipped && primary === 'game' ? '' : undefined} $factoryFlipped={factoryFlipped && primary === 'game'} ref={primaryPane} $foldSingle={foldSingle} data-swipe-views={swipeEnabled ? true : undefined} $darkWeb={primary === 'darkweb'} $rail={rail} $swipe={swipe.eligible} $center={centerPrimary} aria-label={rail ? `Primary: ${PAGE_LABELS[primary]}` : undefined} data-pane={rail ? 'primary' : undefined} data-view-scrollport={paneScroll ? '' : undefined} style={primaryStyle}>
          <SwipeStage swipe={swipe} renderPreview={id => renderPrimary(id, true)}>
            {renderPrimary(primary)}
          </SwipeStage>
          <PageIndicator swipe={swipe} inset="var(--tens-page-indicator-bottom)" />
        </Pane>
        {split && (
          <Pane data-factory-inverted={factoryFlipped && secondary === 'game' ? '' : undefined} $factoryFlipped={factoryFlipped && secondary === 'game'} $rail $darkWeb={secondary === 'darkweb'} $ordinaryCompanion={primary === 'darkweb' && secondary !== 'darkweb'} aria-label={`Side: ${PAGE_LABELS[secondary]}`} data-pane="side" data-view-scrollport style={sideStyle}>
            {renderPage(secondary, false)}
          </Pane>
        )}
      </Panes>
      {rail && mirrored && <BlankRail aria-hidden="true" $right={railSide === 'left'} theme={primary === 'darkweb' ? withDarkWebColors(theme) : theme} />}
      {navigation}
    </Frame>
  )
}

export default AppLayout
