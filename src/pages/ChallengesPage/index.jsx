import { VisuallyHidden } from 'components/Button'
import PageHeader, { PageTabs } from 'components/PageHeader'
import { getDailyAttention, getDailyStreak, isDailyChallengesAvailable } from 'game/dailyChallenges'
import { CHALLENGE_DEFINITIONS } from 'game/layers'
import { useId, useImperativeHandle, useState } from 'react'
import styled, { css, keyframes } from 'styled-components'
import DailyTab from './DailyTab'
import FactoryTab, { ChallengeStartDialog } from './FactoryTab'

// Challenges — its own AppNav destination (page id 'challenges'), one top tab per kind of challenge:
// 🏁 Factory (permanent nerfed-run challenges that unlock automation speed upgrades) and
// 🏆 Trials (Daily / Weekly / Monthly timed Factory runs; available after the first Purge), listed first.

const RootDiv = styled.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`

const badgePulse = keyframes`
  50% { transform: scale(1.18); }
`

const DailyBadge = styled.span`
  background: ${props => props.theme.color[props.$high ? 'warn' : 'accent']};
  border-radius: 999px;
  color: ${props => props.theme.color.surface};
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1;
  padding: 0.2em 0.5em;
  ${props => props.$high && css`animation: ${badgePulse} 1.6s ease-in-out infinite;`}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

// Trials first: the recurring Daily / Weekly / Monthly Factory challenges, then the permanent Factory challenges.
export const CHALLENGE_TABS = [
  { id: 'trials', icon: '🏆', label: 'Trials', ariaLabel: 'open trials', title: 'Trials — Daily, Weekly and Monthly timed Factory challenges' },
  { id: 'factory', icon: '🏁', label: 'Factory', ariaLabel: 'open factory challenges', title: 'Factory — beat a nerfed run to unlock each automation\'s speed upgrades' },
]

const ChallengesPage = ({ game, ref }) => {
  const { state, actions } = game
  const statusId = useId()
  const [tab, setTab] = useState(null)
  const [pendingChallengeId, setPendingChallengeId] = useState(null)

  const trialsAvailable = isDailyChallengesAvailable(state)
  const tabs = CHALLENGE_TABS.filter(item => item.id !== 'trials' || trialsAvailable)
  const trialsAttention = trialsAvailable ? getDailyAttention(state, Date.now()) : false
  const trialStreak = trialsAvailable ? getDailyStreak(state, Date.now()).streak : 0
  const activeTab = tabs.some(item => item.id === tab) ? tab : tabs[0].id

  useImperativeHandle(ref, () => ({
    cycleTab() {
      if (tabs.length < 2) return
      setTab(current => {
        const index = tabs.findIndex(item => item.id === (current ?? tabs[0].id))
        return tabs[(Math.max(index, 0) + 1) % tabs.length].id
      })
    },
  }))

  return (
    <RootDiv>
      <PageHeader title="Challenges" />
      <PageTabs
        label="challenge types"
        onChange={setTab}
        tabs={tabs.map(item => item.id !== 'trials' ? item : {
          ...item,
          describedBy: statusId,
          adornment: (
            <>
              <DailyBadge $high={trialsAttention === 'high'} aria-hidden="true">
                {trialsAttention === 'high' ? 'NEW' : `🔥 Streak ${trialStreak}`}
              </DailyBadge>
              <VisuallyHidden id={statusId}>
                {trialsAttention === 'high' ? 'New daily trial available' : `Trial streak ${trialStreak}`}
              </VisuallyHidden>
            </>
          ),
        })}
        value={activeTab}
      />
      {activeTab === 'factory' && <FactoryTab onExit={actions.exitChallenge} onStart={setPendingChallengeId} state={state} />}
      {activeTab === 'trials' && <DailyTab actions={actions} state={state} />}
      <ChallengeStartDialog
        def={pendingChallengeId ? CHALLENGE_DEFINITIONS.find(def => def.id === pendingChallengeId) : null}
        onCancel={() => setPendingChallengeId(null)}
        onConfirm={() => {
          actions.enterChallenge(pendingChallengeId)
          setPendingChallengeId(null)
        }}
        state={state}
      />
    </RootDiv>
  )
}

export default ChallengesPage
