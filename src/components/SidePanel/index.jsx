import Button from 'components/Button'
import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import styled, { css } from 'styled-components'
import { useViewportLayout } from 'theme'

// Main/side layout for single-screen iPad pages (iPad single-screen rollout, Phase 3). On a wide
// landscape page the content that expands in place on phones opens in a side panel on the right;
// in portrait and on every other device it still expands in place. Same threshold as the wide iPad
// Factory workspace (landscape + a 52rem page area, `tabletFactoryWide` in pages/MainPage/styles.js).
export const SIDE_PANEL_MIN_WIDTH = 832

const DIALOG_SELECTOR = 'dialog, [role="dialog"], [role="alertdialog"]'
const OPEN_MODAL_SELECTOR = 'dialog[open], [role="dialog"][aria-modal="true"], [role="alertdialog"]'

export const isSidePanelWide = ({ enabled, width, viewport }) =>
  Boolean(enabled) && viewport.width > viewport.height && width >= SIDE_PANEL_MIN_WIDTH

const SidePanelContext = createContext(null)

// Measures the page area the layout sits in (the frame's parent), never the frame itself: the wide
// layout adds padding to the frame, and measuring that would flip the layout back and forth.
const useAreaWidth = (ref, enabled) => {
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const area = ref.current?.parentElement
    if (!enabled || !area) {
      setWidth(0)
      return undefined
    }
    const measure = () => setWidth(Math.round(area.getBoundingClientRect().width))
    measure()
    if (typeof ResizeObserver !== 'function') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(area)
    return () => observer.disconnect()
  }, [ref, enabled])
  return width
}

// The height of the box the page scrolls in (an iPad pane scrolls itself; a Sandbox bar or anything
// else above it makes it shorter than the screen), so the sticky panel never runs past its bottom.
// 0 when the page scrolls with the window: the panel then caps at the screen height.
const useScrollerHeight = (ref, wide) => {
  const [height, setHeight] = useState(0)
  useLayoutEffect(() => {
    let scroller = ref.current?.parentElement
    while (scroller && scroller !== document.body && !/(auto|scroll)/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement
    if (!wide || !scroller || scroller === document.body) {
      setHeight(0)
      return undefined
    }
    const measure = () => setHeight(scroller.clientHeight)
    measure()
    if (typeof ResizeObserver !== 'function') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(scroller)
    return () => observer.disconnect()
  }, [ref, wide])
  return height
}

// Frame and Main are always rendered, as `display: contents` until the layout is wide, so turning
// the layout on or off, or rotating, never remounts the page (its state and scroll survive).
const Frame = styled.div`
  ${props => !props.$wide && css`display: contents;`}
  ${props => props.$wide && css`
    display: grid;
    grid-template-columns: minmax(18rem, ${props.$mainWidth}) minmax(0, 40rem);
    justify-content: center;
    align-items: start;
    column-gap: 1.5rem;
    padding-inline: 1.5rem;

    > [data-side-panel-main] > * {
      width: 100%;
    }
  `}
`

// A full-width row above the page and the panel, for what a page lifts out of its column with
// `SidePanelTop`. Lifted elements span the row; those marked `data-side-panel-top-pair` sit side by side.
const Top = styled.div`
  grid-column: 1 / -1;
  display: grid;
  /* Same columns as the page and the panel below, so a pair lines up over them. */
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-columns: subgrid;
  align-items: start;
  row-gap: 0.8rem;
  /* The Frame's gap: subgrid inherits it, the fallback columns need it. */
  column-gap: 1.5rem;
  padding-top: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))));

  &:empty {
    display: none;
  }

  > * > * {
    grid-column: 1 / -1;
    min-width: 0;
  }

  > * > [data-side-panel-top-pair] {
    grid-column: auto;
  }

  /* The row above already clears the top of the screen. (The sticky panel keeps its own inset.) */
  &:not(:empty) ~ [data-side-panel-main] > * {
    padding-top: 0.8rem;
  }
`

const Main = styled.div`
  ${props => !props.$wide && css`display: contents;`}
`

const Panel = styled.aside`
  position: sticky;
  top: 0;
  max-height: 100dvh;
  overflow: auto;
  overscroll-behavior: contain;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`

const PanelCard = styled.div`
  background: ${props => props.theme.color.surface};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.lg};
  overflow: hidden;
`

const PanelHeader = styled.div`
  align-items: center;
  border-bottom: 1px solid ${props => props.theme.color.border};
  display: flex;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.35rem 0.4rem 0.35rem 0.85rem;

  h2 {
    flex: 1;
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
    min-width: 0;
    outline: none;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`

const Placeholder = styled.p`
  color: ${props => props.theme.color.textMuted};
  margin: 0;
  padding: 1.25rem 0.85rem;
  text-align: center;
`

// Wraps a page. `enabled` is the page's single-screen iPad flag; nothing changes when it is false.
// `label` names the panel ("Settings details"); `placeholder` shows when nothing is selected;
// `closable: false` keeps one item open at all times (the panel never empties); `defaultId` is the
// item to show first when the player hasn't opened one (else the first item); with `preferDefault`
// entering the wide layout shows `defaultId` even if another item was open in place. `mainWidth`
// caps the page column.
export const SidePanelLayout = ({ enabled, label, placeholder, closable = true, defaultId = null, preferDefault = false, requestedId = null, mainWidth = '27rem', bare=false, children }) => {
  const frame = useRef(null)
  const viewport = useViewportLayout()
  const width = useAreaWidth(frame, enabled)
  const wide = isSidePanelWide({ enabled, width, viewport })
  const scrollerHeight = useScrollerHeight(frame, wide)
  const panelId = useId()
  const headingId = useId()
  const [panelNode, setPanelNode] = useState(null)
  const [topNode, setTopNode] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const [cleared, setCleared] = useState(false)
  const items = useRef([])
  const [itemsRevision, setItemsRevision] = useState(0)
  const opened = useRef([])
  const trigger = useRef(null)
  const heading = useRef(null)
  const aside = useRef(null)
  const focusHeading = useRef(false)

  const register = useCallback((id, entry) => {
    const existing = items.current.find(item => item.id === id)
    if (existing) Object.assign(existing, entry)
    else {
      items.current = [...items.current, { id, ...entry }]
      setItemsRevision(n => n + 1)
    }
    return () => {
      items.current = items.current.filter(item => item.id !== id)
      opened.current = opened.current.filter(openId => openId !== id)
      setItemsRevision(n => n + 1)
    }
  }, [])

  const noteOpen = useCallback((id, open) => {
    opened.current = opened.current.filter(openId => openId !== id)
    if (open) opened.current.push(id)
  }, [])

  // Entering the wide layout keeps the item the player last opened in place, else `defaultId`, else
  // the first item. A selected item that goes away (hidden by progress, say) hands over the same way,
  // and the panel fills itself once items arrive, unless the player closed it.
  // The switch into the wide layout is settled during render, so no item ever sees a render where it
  // is briefly closed (which would rebuild its body).
  const fallbackId = () => {
    const ids = items.current.map(item => item.id)
    return (ids.includes(defaultId) ? defaultId : ids[0]) ?? null
  }
  const [wasWide, setWasWide] = useState(wide)
  if (wide !== wasWide) {
    setWasWide(wide)
    if (wide) {
      const ids = items.current.map(item => item.id)
      const keep = preferDefault && ids.includes(defaultId) ? defaultId : [...opened.current].reverse().find(id => ids.includes(id))
      trigger.current = null
      setSelectedId(keep ?? fallbackId())
      setCleared(false)
    }
  }
  useLayoutEffect(() => {
    if (!wide) return
    const ids = items.current.map(item => item.id)
    const fallback = fallbackId()
    if (selectedId != null && ids.includes(selectedId)) return
    if (selectedId == null && cleared && closable) return
    if (fallback === selectedId) return
    trigger.current = null
    setSelectedId(fallback)
  }, [wide, selectedId, cleared, closable, defaultId, itemsRevision]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!focusHeading.current) return
    focusHeading.current = false
    heading.current?.focus({ preventScroll: true })
  }, [selectedId])

  const select = useCallback((id, from) => {
    if (id == null) {
      if (!closable) return
      setSelectedId(null)
      setCleared(true)
      return
    }
    trigger.current = from ?? null
    focusHeading.current = Boolean(from)
    setSelectedId(id)
    setCleared(false)
  }, [closable])

  useLayoutEffect(() => {
    if (wide && requestedId && items.current.some(item => item.id === requestedId)) select(requestedId)
  }, [wide, requestedId, select])

  const close = useCallback(() => {
    // Focus goes back to the row that opened the item, or to the open row if the panel filled itself.
    const row = [...(frame.current?.querySelectorAll('[aria-expanded="true"]') ?? [])]
      .find(element => element.getAttribute('aria-controls') === panelId)
    const back = trigger.current?.isConnected ? trigger.current : row
    select(null)
    back?.focus({ preventScroll: true })
  }, [select, panelId])

  // Escape closes the panel from anywhere inside it. A native listener, because the item bodies are
  // portalled in and their React events bubble through the rows, not through the panel. Keys meant
  // for a dialog (native or `role="dialog"`, like ConfirmDialog) are left alone, and so is any Escape
  // while a modal dialog is open, since that dialog's own listener answers it.
  const canClose = wide && closable && selectedId != null
  useEffect(() => {
    const node = aside.current
    if (!node || !canClose) return undefined
    const onKeyDown = event => {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      if (event.target?.closest?.(DIALOG_SELECTOR) || document.querySelector(OPEN_MODAL_SELECTOR)) return
      event.preventDefault()
      close()
    }
    node.addEventListener('keydown', onKeyDown)
    return () => node.removeEventListener('keydown', onKeyDown)
  }, [canClose, close])

  const inLayout = Boolean(enabled)
  const value = useMemo(() => ({
    enabled: inLayout, wide, selectedId, select, register, noteOpen, panelNode, topNode, panelId, closable,
  }), [inLayout, wide, selectedId, select, register, noteOpen, panelNode, topNode, panelId, closable])

  const selected = items.current.find(item => item.id === selectedId)
  return (
    <SidePanelContext.Provider value={value}>
      <Frame $mainWidth={mainWidth} $wide={wide} data-side-panel={enabled ? (wide ? 'wide' : 'inline') : 'off'} ref={frame}>
        {wide && <Top data-side-panel-top ref={setTopNode} />}
        <Main $wide={wide} data-side-panel-main>{children}</Main>
        {wide && (
          <Panel aria-labelledby={headingId} data-no-view-swipe id={panelId} ref={aside} style={scrollerHeight > 0 ? { maxHeight: scrollerHeight } : undefined}>
            <PanelCard style={bare ? {display:"contents"} : undefined}>
              <PanelHeader style={bare ? {position:"absolute",clipPath:"inset(50%)",width:1,height:1,minHeight:0,padding:0,overflow:"hidden"} : undefined}>
                <h2 id={headingId} ref={heading} tabIndex={-1}>{selected?.title ?? label}</h2>
                {closable && selected && (
                  <Button aria-label={`Close ${selected.title}`} onClick={close} type="button" variant="ghost">×</Button>
                )}
              </PanelHeader>
              {!selected && placeholder && <Placeholder>{placeholder}</Placeholder>}
              <div aria-label={label} ref={setPanelNode} role="group" />
            </PanelCard>
          </Panel>
        )}
      </Frame>
    </SidePanelContext.Provider>
  )
}

// Lifts `children` into a full-width row above the page and the panel while the layout is wide and
// `show` is true; otherwise they render where they stand. Like an item's body, they render once into a
// host node that moves, so lifting them keeps their state. Lifted elements span the row; mark
// elements `data-side-panel-top-pair` to set them side by side.
export const SidePanelTop = ({ show = true, children }) => {
  const panel = useContext(SidePanelContext)
  const slot = useRef(null)
  const [host] = useState(() => {
    if (typeof document === 'undefined') return null
    const element = document.createElement('div')
    element.style.display = 'contents'
    return element
  })
  // Attached from the slot's ref, which runs before the children's own layout effects, so they never
  // measure or focus detached nodes.
  const setSlot = useCallback(node => {
    slot.current = node
    if (node && host && !host.parentNode) node.appendChild(host)
  }, [host])
  useEffect(() => () => host?.remove(), [host])
  useLayoutEffect(() => {
    const parent = panel?.wide && show && panel.topNode ? panel.topNode : slot.current
    if (!host || !parent || host.parentNode === parent) return
    // Moving a node blurs whatever inside it has focus; provisioning starts and stops as the player
    // plays (a press of Provision Disk starts it), so give focus back.
    const active = host.contains(document.activeElement) ? document.activeElement : null
    parent.appendChild(host)
    if (active && document.activeElement !== active) active.focus({ preventScroll: true })
  })
  return (
    <>
      <div data-side-panel-top-slot ref={setSlot} style={{ display: 'contents' }} />
      {host && createPortal(children, host)}
    </>
  )
}

// Whether the page is showing the side panel layout now, for pages that change their own layout to fit.
export const useSidePanelWide = () => Boolean(useContext(SidePanelContext)?.wide)

// Whether this sits in a page that uses the side panel layout at all, wide or not. Stays the same when
// the device rotates, so things that must not remount on rotation (ConfirmDialog's placement) use it.
export const useInSidePanelLayout = () => Boolean(useContext(SidePanelContext)?.enabled)

// One expandable item. Outside the wide layout it behaves like disclosure state (as before); inside
// it, the item's body renders in the side panel while it is the selected one.
// Uncontrolled by default (`defaultOpen`). Pass `open` + `onOpenChange` when the page owns the open
// state (the Manual opens topics from links): in the wide layout `open` follows the panel, and a
// page that sets `open` to true selects the item. `onOpenChange(next, { byPlayer })` says whether the
// player opened or closed it (a row press) or the layout did.
export const useSidePanelItem = (id, { title, defaultOpen = false, open: openProp, onOpenChange } = {}) => {
  const panel = useContext(SidePanelContext)
  const controlled = openProp !== undefined
  const [localOpen, setLocalOpen] = useState(defaultOpen)
  const [override, setOverride] = useState(null)
  const narrowOpen = override ?? (controlled ? Boolean(openProp) : localOpen)
  const wide = Boolean(panel?.wide)
  const selected = wide && panel.selectedId === id
  const change = useRef(onOpenChange)
  change.current = onOpenChange
  const pressed = useRef(false)

  useLayoutEffect(() => panel?.register(id, { title }), [panel?.register, id, title]) // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { panel?.noteOpen(id, narrowOpen) }, [panel?.noteOpen, id, narrowOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  // Leaving the wide layout keeps the selected item open in place and closes the rest, settled during
  // render so the open item's body is never dropped for a frame. A controlled item holds that until
  // the page has caught up.
  const [wasWide, setWasWide] = useState(wide)
  if (wide !== wasWide) {
    setWasWide(wide)
    if (!wide) {
      const keep = Boolean(panel) && panel.selectedId === id
      if (controlled) setOverride(keep)
      else setLocalOpen(keep)
    }
  }
  useEffect(() => {
    if (override == null) return
    if (override !== Boolean(openProp)) change.current?.(override, { byPlayer: false })
    else setOverride(null)
  }, [override, openProp])

  // Controlled, in the wide layout: the page opening the item selects it (also when the item mounts
  // already open), and `open` follows the panel, so the page's state matches what is shown.
  const lastOpenProp = useRef(false)
  useLayoutEffect(() => {
    const opened = openProp && !lastOpenProp.current
    lastOpenProp.current = openProp
    const byPlayer = pressed.current
    pressed.current = false
    if (!controlled || !wide) return
    if (opened && !selected) panel.select(id)
    else if (Boolean(openProp) !== selected) {
      // The page echoing this back is not the page opening the item.
      lastOpenProp.current = selected
      change.current?.(selected, { byPlayer })
    }
  })

  // The body renders once, into a host element that moves between its slot under the row and the
  // panel, so switching layouts keeps what is inside it (typed text, progress, open confirms).
  const [host] = useState(() => {
    if (typeof document === 'undefined') return null
    const element = document.createElement('div')
    element.style.display = 'contents'
    return element
  })
  const slot = useRef(null)
  const open = wide ? selected : narrowOpen
  // Moving the body blurs whatever inside it has focus (a rotation, or Foundry's panel following the
  // provisioning pool while the player is in a pool's body), and leaving the wide layout removes the
  // panel around it before any effect runs, so note the focus while rendering and give it back after.
  const focused = useRef(null)
  focused.current = host?.contains(document.activeElement) ? document.activeElement : null
  useEffect(() => () => host?.remove(), [host])
  useLayoutEffect(() => {
    const parent = wide ? panel?.panelNode : slot.current
    if (!open || !host || !parent || host.parentNode === parent) return
    const active = focused.current
    parent.appendChild(host)
    if (active?.isConnected && document.activeElement !== active) active.focus({ preventScroll: true })
  })

  const toggle = event => {
    pressed.current = true
    if (wide) {
      if (selected) {
        if (panel.closable) panel.select(null)
        else {
          // A panel that can't close keeps the item; a controlled page still hears the player chose it.
          pressed.current = false
          if (controlled) change.current?.(true, { byPlayer: true })
        }
      } else panel.select(id, event?.currentTarget)
      return
    }
    if (controlled) change.current?.(!narrowOpen, { byPlayer: true })
    else setLocalOpen(previous => !previous)
  }
  // Opens the item (selects it when wide) without closing it when it is already open.
  const show = event => {
    if (open) return
    toggle(event)
  }
  // Renders the item's body under its row, or in the panel while the layout is wide. Style it by
  // `wide` rather than swapping components, so the body keeps its state across a rotation.
  const render = body => (
    <>
      <div ref={slot} style={{ display: 'contents' }} />
      {open && host && createPortal(body, host)}
    </>
  )
  return { open, wide, toggle, show, render, controls: wide ? panel.panelId : undefined }
}

// The hook as a component, for rows rendered in a loop: `children(item)` gets what the hook returns.
export const SidePanelItem = ({ id, title, defaultOpen, open, onOpenChange, children }) =>
  children(useSidePanelItem(id, { title, defaultOpen, open, onOpenChange }))
