import PageHeader, { NestedPageContext, PageTabs } from 'components/PageHeader'
import { ATTENTION_HIGH } from 'game/navAttention'
import { ACHIEVEMENTS_FEATURE } from 'game/layers'
import { useId } from 'react'
import styled, { css } from 'styled-components'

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
  ${props => props.$grouped && css`
    > main { padding-top: 0.85rem; }
  `}
`

const PROGRESS_TABS = [
  { id: 'achievements', icon: '⭐', label: 'Achievements' },
  { id: 'milestones', icon: '🚩', label: 'Milestones' },
  // Listed only once a secret achievement is earned (`showDarkWeb`).
  { id: 'darkweb', icon: '🧅', label: 'Dark web' },
]

export const isProgressPage = page => PROGRESS_TABS.some(tab => tab.id === page)

const SubtabCue = styled.span`
  background: ${props => props.theme.color.good};
  border-radius: 50%;
  height: ${props => props.$high ? '0.65rem' : '0.4rem'};
  width: ${props => props.$high ? '0.65rem' : '0.4rem'};
`

// Keep the primary page at the same React tree position on both sides of the
// compact/rail breakpoint. Only the group's header and a11y panel props change.
export const NavGroupTabs = ({ group, currentPage, onNavigate, attention, wideProgress, showDarkWeb, children }) => {
  const id = useId()
  const panelId = `${id}-panel`
  const compact = Boolean(group?.pages.length > 1)
  const progress = wideProgress && ACHIEVEMENTS_FEATURE.enabled
  const enabled = compact || progress
  const title = compact ? group.label : 'Progress'
  const visible = compact ? group.pages : progress ? PROGRESS_TABS.filter(tab => tab.id !== 'darkweb' || showDarkWeb) : []
  const tabs = visible.map(tab => {
    const level = compact && attention[tab.id]
    return {
      ...tab,
      tabId: `${id}-${tab.id}`,
      adornment: level && <SubtabCue aria-hidden="true" $high={level === ATTENTION_HIGH} />,
      ariaLabel: compact
        ? (level ? `${tab.label}, ${level === ATTENTION_HIGH ? 'important action available' : 'action available'}` : tab.label)
        : `open ${tab.id}`,
    }
  })
  return (
    <>
      {enabled && (
        <Top>
          <PageHeader title={title} />
          <PageTabs label={`${title.toLowerCase()} views`} onChange={onNavigate} panelId={panelId} tabs={tabs} value={currentPage} />
        </Top>
      )}
      <Panel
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
