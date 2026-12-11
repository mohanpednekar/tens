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

export const isSidePanelWide = ({ enabled, width, viewport }) =>
  Boolean(enabled) && viewport.width > viewport.height && width >= SIDE_PANEL_MIN_WIDTH

const SidePanelContext = createContext(null)

const useFrameWidth = (ref, enabled) => {
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const node = ref.current
    if (!enabled || !node) {
      setWidth(0)
      return undefined
    }
    setWidth(Math.round(node.getBoundingClientRect().width))
    if (typeof ResizeObserver !== 'function') return undefined
    const observer = new ResizeObserver(entries => {
      const entry = entries[entries.length - 1]
      if (entry) setWidth(Math.round(entry.contentRect.width))
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, enabled])
  return width
}

const Frame = styled.div`
  ${props => props.$wide && css`
    display: grid;
    grid-template-columns: minmax(18rem, 27rem) minmax(0, 40rem);
    justify-content: center;
    align-items: start;
    column-gap: 1.5rem;
    padding-inline: 1.5rem;

    > [data-side-panel-main] > * {
      width: 100%;
    }
  `}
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
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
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
// item to show first when the player hasn't opened one (else the first item).
export const SidePanelLayout = ({ enabled, label, placeholder, closable = true, defaultId = null, children }) => {
  const frame = useRef(null)
  const viewport = useViewportLayout()
  const width = useFrameWidth(frame, enabled)
  const wide = isSidePanelWide({ enabled, width, viewport })
  const panelId = useId()
  const headingId = useId()
  const [panelNode, setPanelNode] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const [cleared, setCleared] = useState(false)
  const items = useRef([])
  const [itemsRevision, setItemsRevision] = useState(0)
  const opened = useRef([])
  const trigger = useRef(null)
  const heading = useRef(null)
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
  const lastWide = useRef(false)
  useLayoutEffect(() => {
    const entering = wide && !lastWide.current
    lastWide.current = wide
    if (!wide) return
    const ids = items.current.map(item => item.id)
    const fallback = (ids.includes(defaultId) ? defaultId : ids[0]) ?? null
    if (entering) {
      const keep = [...opened.current].reverse().find(id => ids.includes(id))
      setSelectedId(keep ?? fallback)
      setCleared(false)
      return
    }
    if (selectedId != null && ids.includes(selectedId)) return
    if (selectedId == null && cleared && closable) return
    if (fallback !== selectedId) setSelectedId(fallback)
  }, [wide, selectedId, cleared, closable, defaultId, itemsRevision])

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

  const close = () => {
    const back = trigger.current
    select(null)
    if (back?.isConnected) back.focus({ preventScroll: true })
  }

  const value = useMemo(() => ({
    wide, selectedId, select, register, noteOpen, panelNode, panelId, closable,
  }), [wide, selectedId, select, register, noteOpen, panelNode, panelId, closable])

  if (!enabled) return children

  const selected = items.current.find(item => item.id === selectedId)
  return (
    <SidePanelContext.Provider value={value}>
      <Frame $wide={wide} data-side-panel={wide ? 'wide' : 'inline'} ref={frame}>
        {/* One stable wrapper, so rotating never remounts the page (its state and scroll survive). */}
        <Main $wide={wide} data-side-panel-main>{children}</Main>
        {wide && (
          <Panel
            aria-labelledby={headingId}
            data-no-view-swipe
            id={panelId}
            onKeyDown={event => {
              if (event.key === 'Escape' && closable && selectedId != null) {
                event.stopPropagation()
                close()
              }
            }}
          >
            <PanelCard>
              <PanelHeader>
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

// One expandable item. Outside the wide layout it behaves like local disclosure state (as before);
// inside it, the item's body renders in the side panel while it is the selected one.
export const useSidePanelItem = (id, { title, defaultOpen = false } = {}) => {
  const panel = useContext(SidePanelContext)
  const [localOpen, setLocalOpen] = useState(defaultOpen)
  const wide = Boolean(panel?.wide)
  const selected = wide && panel.selectedId === id

  useLayoutEffect(() => panel?.register(id, { title }), [panel?.register, id, title]) // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { panel?.noteOpen(id, localOpen) }, [panel?.noteOpen, id, localOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  // Leaving the wide layout keeps the selected item open in place and closes the rest.
  const lastWide = useRef(wide)
  const wasSelected = useRef(selected)
  useLayoutEffect(() => {
    if (lastWide.current && !wide) setLocalOpen(wasSelected.current)
    lastWide.current = wide
    wasSelected.current = selected
  }, [wide, selected])

  const open = wide ? selected : localOpen
  const toggle = event => {
    if (wide) {
      if (selected) {
        if (panel.closable) panel.select(null)
      } else panel.select(id, event?.currentTarget)
      return
    }
    setLocalOpen(previous => !previous)
  }
  // `inline` renders under the row; `side` (defaults to `inline`) renders in the panel.
  const render = (inline, side = inline) => {
    if (!open) return null
    if (!wide) return inline
    return panel.panelNode ? createPortal(side, panel.panelNode) : null
  }
  return { open, wide, toggle, render, controls: wide ? panel.panelId : undefined }
}
