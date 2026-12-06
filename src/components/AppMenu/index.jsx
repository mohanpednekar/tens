import { APP_NAV_BOTTOM_PAD } from 'components/AppNav'
import PageHeader, { NestedPageContext, PageTabs } from 'components/PageHeader'
import { ATTENTION_HIGH } from 'game/navAttention'
import { ACHIEVEMENTS_FEATURE } from 'game/layers'
import { useId } from 'react'
import styled, { css } from 'styled-components'

// The wide rail keeps its existing Progress header and view links.
const Top = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-inline: auto;
  padding-top: calc(1.25rem + env(safe-area-inset-top));
  width: min(880px, calc(100% - 2rem));
`

const Dock = styled.div`
  background: ${props => props.theme.color.surfaceRaised};
  border-top: 1px solid ${props => props.theme.color.border};
  bottom: ${APP_NAV_BOTTOM_PAD};
  inset-inline: 0;
  padding-inline: env(safe-area-inset-left) env(safe-area-inset-right);
  position: fixed;
  z-index: 39;
`

const Panel = styled.div`
  ${props => props.$grouped && css`
    > main { padding-top: ${props.$compact ? '0.65rem' : '0.85rem'}; }
  `}
`

const PROGRESS_TABS = [
  { id: 'achievements', icon: '⭐', label: 'Achievements' },
  { id: 'milestones', icon: '🚩', label: 'Milestones' },
  { id: 'darkweb', icon: '🧅', label: 'Dark web' },
]

export const isProgressPage = page => PROGRESS_TABS.some(tab => tab.id === page)

const SubtabCue = styled.span`
  background: ${props => props.theme.color.good};
  border-radius: 50%;
  flex: none;
  height: ${props => props.$high ? '0.65rem' : '0.4rem'};
  width: ${props => props.$high ? '0.65rem' : '0.4rem'};
`

// Sibling of the main bar, rather than a child of the gameplay pane: fixed game
// controls and scroll containers can't cover the view switcher.
export const CompactNavSwitcher = ({ group, currentPage, onNavigate, attention, groupTabsId }) => {
  const tabs = group.pages.map(tab => {
    const level = attention[tab.id]
    return {
      ...tab,
      tabId: `${groupTabsId}-${tab.id}`,
      adornment: level && <SubtabCue aria-hidden="true" $high={level === ATTENTION_HIGH} />,
      ariaLabel: level ? `${tab.label}, ${level === ATTENTION_HIGH ? 'important action available' : 'action available'}` : tab.label,
    }
  })

  return (
    <Dock>
      <PageTabs compact label={`${group.label.toLowerCase()} views`} onChange={onNavigate}
        panelId={`${groupTabsId}-panel`} tabs={tabs} value={currentPage} />
    </Dock>
  )
}

// Keep the active page at the same React tree position while folding/unfolding.
export const NavGroupTabs = ({ group, groupTabsId, currentPage, onNavigate, wideProgress, showDarkWeb, children }) => {
  const wideTabsId = useId()
  const id = group ? groupTabsId : wideTabsId
  const panelId = `${id}-panel`
  const progress = wideProgress && ACHIEVEMENTS_FEATURE.enabled
  const enabled = Boolean(group || progress)
  const title = group?.pages.find(tab => tab.id === currentPage)?.label ?? 'Progress'
  const tabs = progress ? PROGRESS_TABS.filter(tab => tab.id !== 'darkweb' || showDarkWeb).map(tab => ({
    ...tab,
    tabId: `${id}-${tab.id}`,
    ariaLabel: `open ${tab.id}`,
  })) : []

  return (
    <>
      {enabled && (
        <Top>
          <PageHeader title={title} />
          {progress && <PageTabs label="progress views" onChange={onNavigate} panelId={panelId} tabs={tabs} value={currentPage} />}
        </Top>
      )}
      <Panel
        $compact={Boolean(group)}
        $grouped={enabled}
        role={enabled ? 'tabpanel' : undefined}
        id={enabled ? panelId : undefined}
        aria-labelledby={enabled ? `${id}-${currentPage}` : undefined}
        tabIndex={enabled ? 0 : undefined}
      >
        <NestedPageContext.Provider value={enabled}>{children}</NestedPageContext.Provider>
      </Panel>
    </>
  )
}
