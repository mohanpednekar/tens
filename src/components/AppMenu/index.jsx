import Button from 'components/Button'
import { ACHIEVEMENTS_FEATURE } from 'game/layers'
import { useId, useRef } from 'react'
import styled from 'styled-components'

const Tabs = styled.div`
  display: flex;
  gap: ${props => props.theme.space.sm};
  margin-inline: auto;
  padding-top: calc(1.25rem + env(safe-area-inset-top));
  width: min(880px, calc(100% - 2rem));
`

const Tab = styled(Button)`
  flex: 1;
`

const Panel = styled.div`
  > main {
    padding-top: 0.75rem;
  }
`

const PROGRESS_TABS = [
  { id: 'achievements', label: 'Achievements' },
  { id: 'milestones', label: 'Milestones' },
  // Listed only once a secret achievement is earned (`showDarkWeb`).
  { id: 'darkweb', label: 'Dark web' },
]

export const isProgressPage = page => PROGRESS_TABS.some(tab => tab.id === page)

const ProgressTabs = ({ currentPage, onNavigate, showDarkWeb = false, children }) => {
  const id = useId()
  const tabRefs = useRef([])
  const tabId = page => `${id}-${page}`
  const panelId = `${id}-panel`
  if (!ACHIEVEMENTS_FEATURE.enabled) return children
  const tabs = PROGRESS_TABS.filter(tab => tab.id !== 'darkweb' || showDarkWeb)

  const handleKey = (event, index) => {
    const last = tabs.length - 1
    const nextIndex = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }[event.key]
    if (!Number.isInteger(nextIndex)) return
    event.preventDefault()
    tabRefs.current[nextIndex]?.focus()
    onNavigate(tabs[nextIndex].id)
  }

  return (
    <>
      <Tabs role="tablist" aria-label="progress views">
        {tabs.map((tab, index) => {
          const active = currentPage === tab.id
          return (
            <Tab
              key={tab.id}
              ref={button => { tabRefs.current[index] = button }}
              aria-controls={panelId}
              aria-label={`open ${tab.id}`}
              aria-selected={active}
              id={tabId(tab.id)}
              onClick={() => onNavigate(tab.id)}
              onKeyDown={event => handleKey(event, index)}
              role="tab"
              tabIndex={active ? 0 : -1}
              type="button"
              variant={active ? 'primary' : 'neutral'}
            >
              {tab.label}
            </Tab>
          )
        })}
      </Tabs>
      <Panel role="tabpanel" id={panelId} aria-labelledby={tabId(currentPage)} tabIndex={0}>
        {children}
      </Panel>
    </>
  )
}

export default ProgressTabs
