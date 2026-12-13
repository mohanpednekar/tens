import StatCard from 'components/StatCard'
import Button from 'components/Button'
import { getPrestigeViews } from 'game/prestigeViews'
import {
  isEraEligible,
  isOverflowModeUnlocked,
} from 'game/engine'
import { getVisibleMilestones } from 'game/milestones'
import { ERA_ELIGIBILITY_PP } from 'game/layers'
import styled, { useTheme } from 'styled-components'
import MissionCard from 'components/MissionCard'
import { getProgressionMission } from 'game/missions'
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
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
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

  &::before {
    border-left: 2px solid ${props => props.theme.color.borderStrong};
    bottom: 0.55rem;
    content: '';
    left: 0.45rem;
    position: absolute;
    top: 0.55rem;
  }
`

const Event = styled.li`
  color: ${props => props.theme.color.text};
  font-weight: 600;
  padding: 0.3rem 0;
  position: relative;

  &::before {
    background: ${props => props.theme.color.good};
    border: 2px solid ${props => props.theme.color.good};
    border-radius: 50%;
    content: '';
    height: 0.65rem;
    left: -1.35rem;
    position: absolute;
    top: 0.55rem;
    width: 0.65rem;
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
  opacity: ${props => (props.$dimmed ? 0.75 : 1)};
`

const MilestonesPage = ({ game, onNavigate }) => {
  const { state } = game
  const theme = useTheme()
  const eraCount = state.era?.count ?? 0
  const eonsBalance = state.eons?.balance ?? 0
  const eraEligible = isEraEligible(state)
  const shown = getVisibleMilestones(state).filter(milestone => milestone.reached)
  const mission = getProgressionMission(state)
  const rebootRevealed = eraCount > 0 || eraEligible || isOverflowModeUnlocked(state)

  return (
    <RootDiv>
      <PageHeader title="Milestones" />

      <MissionCard
        mission={mission}
        onShown={game.actions?.recordMissionShown}
        continueLabel={mission?.page === 'foundry' ? 'Go to Foundry' : 'Go to Factory'}
        onContinue={onNavigate && mission ? () => onNavigate(mission.page) : undefined}
      />
      <Category aria-label="milestones page">
        {!shown.length && <span>No completed milestones yet.</span>}
        <Timeline aria-label="milestones category">
          {shown.map(milestone => (
            <Event
              aria-label={`${milestone.label} milestone reached`}
              key={milestone.id}
            >
              {milestone.label}
            </Event>
          ))}
        </Timeline>
        {onNavigate && getPrestigeViews(state).length > 0 && <Button type="button" onClick={() => onNavigate('prestige')}>✦ Open Prestige screens</Button>}
        {rebootRevealed && (
        <RebootLine aria-label="reboot status">
          <span aria-hidden="true">⏻</span>
          <span aria-label={`${eraCount} reboots`}><strong>{eraCount}</strong> Reboots</span>
          <span aria-hidden="true">·</span>
          <span aria-label={`${eonsBalance} kernels held`}><strong>{eonsBalance}</strong> Kernels</span>
          <span aria-hidden="true">·</span>
          {eraEligible ? (
            <Badge $color={theme.color.good} aria-label="reboot eligible now">✅ Eligible</Badge>
          ) : (
            <Badge
              $color={theme.color.disabled}
              $dimmed
              aria-label={`reboot locked — requires ${ERA_ELIGIBILITY_PP.toExponential(0).replace('+', '')} unspent Purge Points`}
            >
              🔒 1 Googol PP
            </Badge>
          )}
        </RebootLine>
        )}
      </Category>
    </RootDiv>
  )
}

export default MilestonesPage
