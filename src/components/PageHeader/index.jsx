import Button, { VisuallyHidden } from 'components/Button'
import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react'
import styled, { css } from 'styled-components'

// One page-header structure for every screen: a centered display-font title, an optional muted
// subtitle/extra line(s), then (optionally) a full-width row of icon + label sub-tabs — the layout
// Challenges established. Pages never hand-roll their own <h1>.

const Header = styled.header`
  align-items: center;
  color: ${props => props.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  text-align: center;
  width: 100%;
`

export const PageTitle = styled.h1`
  font-family: ${props => props.theme.font.display};
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
`

export const PageSubtitle = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.9rem;
  margin: 0;
`

// True inside a tab group (Progress) whose own header already shows the section title: a nested
// page then keeps its heading for screen readers only, so the visible title never repeats.
export const NestedPageContext = createContext(false)

/**
 * @param {object} props
 * @param {string} props.title
 * @param {boolean} [props.hidden] keep the h1 for screen readers only (something else owns the top slot)
 * @param {import('react').ReactNode} [props.children] subtitle / extra header lines
 */
const PageHeader = ({ title, hidden = false, children }) => {
  const nested = useContext(NestedPageContext)
  if (nested) {
    return (
      <>
        <VisuallyHidden as="h2">{title}</VisuallyHidden>
        {children && <Header>{children}</Header>}
      </>
    )
  }
  if (hidden) return <VisuallyHidden as="h1">{title}</VisuallyHidden>
  return (
    <Header>
      <PageTitle>{title}</PageTitle>
      {children}
    </Header>
  )
}

// Tabs size to their content and grow to fill the row when they fit. When they don't, the row
// scrolls sideways (scrollbar hidden), the selected tab is scrolled to the centre, and a soft edge
// fade marks each side that has more tabs.
const FADE = '1.5rem'
const fadeMask = ({ $fadeStart, $fadeEnd }) => {
  if (!$fadeStart && !$fadeEnd) return null
  const mask = `linear-gradient(to right, ${$fadeStart ? `transparent, #000 ${FADE}` : '#000'}, ${$fadeEnd ? `#000 calc(100% - ${FADE}), transparent` : '#000'})`
  return css`
    mask-image: ${mask};
    -webkit-mask-image: ${mask};
  `
}

// The scroll box clips overflow, so 4px of inner padding (cancelled by a negative margin) keeps
// the tabs' 2px + 2px-offset focus ring visible.
const TabBar = styled.div`
  box-sizing: border-box;
  display: flex;
  gap: 0.5rem;
  margin: -4px;
  padding: 4px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  position: relative;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  width: calc(100% + 8px);
  ${fadeMask}

  &::-webkit-scrollbar {
    display: none;
  }
`

const TabButton = styled(Button)`
  flex: 1 0 auto;
  font-size: 0.95rem;
  gap: 0.4rem;
  padding-inline: 0.9rem;
  position: relative;
  scroll-snap-align: center;
  white-space: nowrap;

  ${props => props.$compact && css`
    flex: 0 0 auto;
    min-height: 2.75rem;
    min-width: 2.75rem;
    padding: 0 ${props.$dense ? '0.5rem' : '0.75rem'};
    font-size: 0.8125rem;
    border: 0;
    border-radius: 0.75rem;
    background: ${props => props.$selected ? props.theme.color.border : 'transparent'};
    box-shadow: none;

    ${props.$dense && css`
      @media (max-width: 360px) {
        padding-inline: 0.25rem;
        gap: 0.2rem;
        font-size: 0.75rem;
      }
    `}
  `}
`

const CompactTabBar = styled(TabBar)`
  justify-content: safe center;
  gap: 0.25rem;
  margin: 0;
  padding: 0.1875rem 0.4375rem;
  width: 100%;
`

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Sub-tabs under a PageHeader (roving tabindex, Arrow/Home/End keys).
 * @param {object} props
 * @param {string} props.label tablist aria-label
 * @param {{ id: string, label: string, icon?: string, ariaLabel?: string, title?: string, adornment?: import('react').ReactNode, describedBy?: string, tabId?: string }[]} props.tabs
 * @param {string} props.value active tab id
 * @param {(id: string) => void} props.onChange
 * @param {string} [props.panelId] id of the tabpanel the tabs control
 */
export const PageTabs = ({ label, tabs, value, onChange, panelId, compact = false }) => {
  const refs = useRef([])
  const barRef = useRef(null)
  const [fade, setFade] = useState({ start: false, end: false })
  const activeIndex = tabs.findIndex(item => item.id === value)

  useLayoutEffect(() => {
    const bar = barRef.current
    if (!bar) return undefined
    const update = () => {
      const max = bar.scrollWidth - bar.clientWidth
      const start = max > 1 && bar.scrollLeft > 1
      const end = max > 1 && bar.scrollLeft < max - 1
      setFade(current => (current.start === start && current.end === end ? current : { start, end }))
    }
    update()
    bar.addEventListener('scroll', update, { passive: true })
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update)
    observer?.observe(bar)
    // Tab contents (badges, dots) can change width without resizing the bar itself.
    for (const tab of refs.current) if (tab) observer?.observe(tab)
    return () => {
      bar.removeEventListener('scroll', update)
      observer?.disconnect()
    }
  }, [tabs.length])

  // Centre the selected tab inside the row only (never scrolls the page itself).
  const scrolledOnce = useRef(false)
  useLayoutEffect(() => {
    const bar = barRef.current
    const tab = refs.current[activeIndex]
    if (!bar || !tab || bar.scrollWidth <= bar.clientWidth) return
    const left = tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2
    const behavior = scrolledOnce.current && !prefersReducedMotion() ? 'smooth' : 'auto'
    scrolledOnce.current = true
    if (typeof bar.scrollTo === 'function') bar.scrollTo({ left, behavior })
    else bar.scrollLeft = left
  }, [activeIndex, tabs.length])

  const handleKey = (event, index) => {
    const last = tabs.length - 1
    const next = { ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last }[event.key]
    if (!Number.isInteger(next)) return
    event.preventDefault()
    refs.current[next]?.focus()
    onChange(tabs[next].id)
  }
  const Row = compact ? CompactTabBar : TabBar
  const dense = compact && tabs.length >= 4
  return (
    <Row ref={barRef} $fadeEnd={fade.end} $fadeStart={fade.start} role="tablist" aria-label={label}>
      {tabs.map((item, index) => {
        const active = item.id === value
        return (
          <TabButton
            key={item.id}
            $compact={compact}
            $dense={dense}
            $selected={active}
            ref={node => { refs.current[index] = node }}
            aria-controls={panelId}
            aria-describedby={item.describedBy}
            aria-label={item.ariaLabel}
            aria-selected={active}
            id={item.tabId}
            onClick={() => onChange(item.id)}
            onKeyDown={event => handleKey(event, index)}
            role="tab"
            tabIndex={active ? 0 : -1}
            title={item.title}
            type="button"
            variant={active ? 'plain' : 'neutral'}
          >
            {!dense && item.icon && <span aria-hidden="true">{item.icon}</span>}
            {item.label}
            {item.adornment}
          </TabButton>
        )
      })}
    </Row>
  )
}

export default PageHeader
