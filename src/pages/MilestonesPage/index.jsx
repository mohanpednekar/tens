import StatCard from 'components/StatCard'
import {
  isEraEligible,
} from 'game/engine'
import { getMilestoneTimeline } from 'game/milestones'
import styled, { useTheme } from 'styled-components'
import PageHeader from 'components/PageHeader'

// Standalone Milestones screen (page id 'milestones') — a timeline of story milestones (no version
// numbers, #1143) plus one Reboot status line (autobuyer unlock milestones live once, on Firmware →
// Automation); reachable from every screen via AppNav → Progress without requiring the main game to be
// unlocked first (useful during the Foundry gate).

const RootDiv = styled.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`

const Category = styled(StatCard)`
  gap: 0.4rem;
`

// Vertical timeline: a rail with one dot per milestone (filled when reached).
const Timeline = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0 0 0 1.4rem;
  position: relative;
`

const Event = styled.li`
  color: ${props => props.$reached ? props.theme.color.text : props.theme.color.textMuted};
  font-weight: 600;
  padding: 0.3rem 0;
  position: relative;

  li + &::after {
    border-left: 2px solid ${props => props.theme.color.borderStrong};
    bottom: calc(100% - 0.55rem);
    content: '';
    height: 100%;
    left: -0.95rem;
    position: absolute;
  }

  &::before {
    background: ${props => props.$reached ? props.theme.color.good : 'transparent'};
    border: 2px solid ${props => props.$reached ? props.theme.color.good : props.theme.color.textMuted};
    border-radius: 50%;
    content: '';
    height: 0.65rem;
    box-sizing: border-box;
    left: calc(-0.95rem + 1px - 0.325rem);
    position: absolute;
    top: 0.55rem;
    width: 0.65rem;
    z-index: 1;
  }
`

const Continuation = styled.li`
  height: 1.65rem;
  position: relative;

  &::before {
    border-left: 2px dotted ${props => props.theme.color.textMuted};
    content: '';
    height: 100%;
    left: -0.95rem;
    mask-image: linear-gradient(black, transparent);
    position: absolute;
  }
`

// One line under the timeline: Reboots · Kernels · eligibility.
const RebootLine = styled.p`
  align-items: center;
  border-top: 1px solid ${props => props.theme.color.border};
  color: ${props => props.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: 0.9rem;
  gap: 0.35rem;
  margin: 0.3rem 0 0;
  padding-top: 0.55rem;

  strong {
    color: ${props => props.theme.color.text};
  }
`

const Badge = styled.span`
  color: ${props => props.$color ?? props.theme.color.textMuted};
`

const MilestonesPage = ({ game }) => {
  const { state } = game
  const theme = useTheme()
  const eraCount = state.era?.count ?? 0
  const eonsBalance = state.eons?.balance ?? 0
  const eraEligible = isEraEligible(state)
  const { visible, hasMore } = getMilestoneTimeline(state)

  return (
    <RootDiv>
      <PageHeader title="Milestones" />

      <Category aria-label="milestones page">
        <Timeline aria-label="milestones category" role="list">
          {visible.map(milestone => (
            <Event
              aria-label={`${milestone.label} milestone ${milestone.reached ? 'reached' : 'not yet reached'}`}
              $reached={milestone.reached}
              key={milestone.id}
            >
              {milestone.label}
            </Event>
          ))}
          {hasMore && <Continuation role="listitem" aria-label="More milestones to discover" />}
        </Timeline>
        {eraCount > 0 && (
        <RebootLine aria-label="reboot status">
          <span aria-hidden="true">⏻</span>
          <span aria-label={`${eraCount} reboots`}><strong>{eraCount}</strong> Reboots</span>
          <span aria-hidden="true">·</span>
          <span aria-label={`${eonsBalance} kernels held`}><strong>{eonsBalance}</strong> Kernels</span>
          {eraEligible && <>
            <span aria-hidden="true">·</span>
            <Badge $color={theme.color.good} aria-label="reboot eligible now">✅ Eligible</Badge>
          </>}
        </RebootLine>
        )}
      </Category>
    </RootDiv>
  )
}

export default MilestonesPage
