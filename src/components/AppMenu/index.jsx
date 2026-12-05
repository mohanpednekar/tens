import PageHeader, { NestedPageContext, PageTabs } from 'components/PageHeader'
import { ACHIEVEMENTS_FEATURE } from 'game/layers'
import { useId } from 'react'
import styled from 'styled-components'

// Progress = one page with the shared header structure (title, then sub-tabs, as on Challenges);
// the nested subpage's own title is screen-reader-only (NestedPageContext) so it never repeats.
const Top = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-inline: auto;
  padding-top: calc(1.25rem + env(safe-area-inset-top));
  width: min(880px, calc(100% - 2rem));
`

const Panel = styled.div`
  > main {
    padding-top: 0.85rem;
  }
`

const PROGRESS_TABS = [
  { id: 'achievements', icon: '⭐', label: 'Achievements' },
  { id: 'milestones', icon: '🚩', label: 'Milestones' },
  // Listed only once a secret achievement is earned (`showDarkWeb`).
  { id: 'darkweb', icon: '🧅', label: 'Dark web' },
]

export const isProgressPage = page => PROGRESS_TABS.some(tab => tab.id === page)

const ProgressTabs = ({ currentPage, onNavigate, showDarkWeb = false, children }) => {
  const id = useId()
  const panelId = `${id}-panel`
  if (!ACHIEVEMENTS_FEATURE.enabled) return children
  const tabs = PROGRESS_TABS
    .filter(tab => tab.id !== 'darkweb' || showDarkWeb)
    .map(tab => ({ ...tab, ariaLabel: `open ${tab.id}`, tabId: `${id}-${tab.id}` }))

  return (
    <>
      <Top>
        <PageHeader title="Progress" />
        <PageTabs label="progress views" onChange={onNavigate} panelId={panelId} tabs={tabs} value={currentPage} />
      </Top>
      <Panel role="tabpanel" id={panelId} aria-labelledby={`${id}-${currentPage}`} tabIndex={0}>
        <NestedPageContext.Provider value={true}>{children}</NestedPageContext.Provider>
      </Panel>
    </>
  )
}

export default ProgressTabs
