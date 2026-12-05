import Button, { VisuallyHidden } from 'components/Button'
import { createContext, useContext, useRef } from 'react'
import styled from 'styled-components'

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

const TabBar = styled.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
`

const TabButton = styled(Button)`
  flex: 1;
  font-size: 0.95rem;
  gap: 0.4rem;
  min-width: 0;
  position: relative;
`

/**
 * Sub-tabs under a PageHeader (roving tabindex, Arrow/Home/End keys).
 * @param {object} props
 * @param {string} props.label tablist aria-label
 * @param {{ id: string, label: string, icon?: string, ariaLabel?: string, title?: string, adornment?: import('react').ReactNode, describedBy?: string, tabId?: string }[]} props.tabs
 * @param {string} props.value active tab id
 * @param {(id: string) => void} props.onChange
 * @param {string} [props.panelId] id of the tabpanel the tabs control
 */
export const PageTabs = ({ label, tabs, value, onChange, panelId }) => {
  const refs = useRef([])
  const handleKey = (event, index) => {
    const last = tabs.length - 1
    const next = { ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last }[event.key]
    if (!Number.isInteger(next)) return
    event.preventDefault()
    refs.current[next]?.focus()
    onChange(tabs[next].id)
  }
  return (
    <TabBar role="tablist" aria-label={label}>
      {tabs.map((item, index) => {
        const active = item.id === value
        return (
          <TabButton
            key={item.id}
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
            {item.icon && <span aria-hidden="true">{item.icon}</span>}
            {item.label}
            {item.adornment}
          </TabButton>
        )
      })}
    </TabBar>
  )
}

export default PageHeader
