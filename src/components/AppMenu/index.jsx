import PageHeader, { NestedPageContext, PageIconContext, PageNeighborContext, PageTabs } from 'components/PageHeader'
import { ACHIEVEMENTS_FEATURE } from 'game/layers'
import { useContext, useId } from 'react'
import styled, { css } from 'styled-components'

// The wide rail keeps its existing Progress header and view links.
const Top = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-inline: auto;
  padding-top: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)));
  width: min(880px, calc(100% - 2rem));
`

const Panel = styled.div`
  ${props => props.$grouped && css`
    /* The shared title already owns the top safe-area inset. Custom page
       wrappers can consume the same content gap without adding it again. */
    --tens-grouped-page-gap: ${props.$compact ? '0.65rem' : '0.85rem'};
    /* The Dark web's dotted frame adds a border to the already centered
       title row. Count that frame in the compact content gap, not after it. */
    ${props.$compact && '--tens-grouped-dark-page-gap: .25rem;'}
    /* A page inside a SidePanelLayout keeps its <main> two wrappers down. */
    > main,
    > [data-side-panel] > [data-side-panel-main] > main { padding-top: var(--tens-grouped-page-gap); }
  `}
`

const PROGRESS_TABS = [
  { id: 'achievements', icon: '⭐', label: 'Achievements' },
  { id: 'milestones', icon: '🚩', label: 'Milestones' },
  { id: 'darkweb', icon: '🧅', label: 'Dark web' },
]

export const progressViews = showDarkWeb => PROGRESS_TABS.filter(tab => tab.id !== 'darkweb' || showDarkWeb)
export const isProgressPage = page => PROGRESS_TABS.some(tab => tab.id === page)

// Keep the active page at the same React tree position while folding/unfolding.
export const NavGroupTabs = ({ group, currentPage, onNavigate, wideProgress, showDarkWeb, titleIconAction, titleOverride, help, children }) => {
  const id = useId()
  const neighbors = useContext(PageNeighborContext)
  const panelId = `${id}-panel`
  const progress = wideProgress && ACHIEVEMENTS_FEATURE.enabled
  const compact = Boolean(group?.pages.length > 1)
  const enabled = compact || progress
  const currentView = group?.pages.find(tab => tab.id === currentPage)
  const title = titleOverride ?? currentView?.title ?? currentView?.label ?? 'Progress'
  const tabs = progress ? progressViews(showDarkWeb).map(tab => ({
    ...tab,
    tabId: `${id}-${tab.id}`,
    ariaLabel: `open ${tab.id}`,
  })) : []

  const titleIcon = currentView?.icon ?? (neighbors ? tabs.find(tab => tab.id === currentPage)?.icon : undefined)

  return (
    <>
      {enabled && (
        <Top>
          <PageHeader icon={titleIcon} iconAction={titleIconAction} title={title} help={help} />
          {progress && <PageTabs label="progress views" onChange={onNavigate} panelId={panelId} tabs={tabs} value={currentPage} />}
        </Top>
      )}
      <Panel
        $compact={compact}
        $grouped={enabled}
        role={progress ? 'tabpanel' : undefined}
        id={progress ? panelId : undefined}
        aria-labelledby={progress ? `${id}-${currentPage}` : undefined}
        tabIndex={progress ? 0 : undefined}
      >
        <NestedPageContext.Provider value={enabled}>
          <PageIconContext.Provider value={currentView?.icon}>{children}</PageIconContext.Provider>
        </NestedPageContext.Provider>
      </Panel>
    </>
  )
}
