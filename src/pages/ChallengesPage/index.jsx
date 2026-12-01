import Button from 'components/Button'
import { DAILY_MAX_CREDITS, getDailyAttention, getDailyCredits, getUtcDateId, isDailyChallengesAvailable } from 'game/dailyChallenges'
import { CHALLENGE_DEFINITIONS } from 'game/layers'
import { useImperativeHandle, useState } from 'react'
import styled, { useTheme } from 'styled-components'
import DailyTab from './DailyTab'
import FactoryTab, { ChallengeStartDialog } from './FactoryTab'

// Challenges — its own AppNav destination (page id 'challenges'), one top tab per kind of challenge:
// 🏁 Factory (permanent nerfed-run challenges that unlock automation speed upgrades) and
// 📅 Daily (three timed Factory runs every UTC day; available after the first Purge).

const RootDiv = styled.main`
  width: min(880px, calc(100vw - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`

const Header = styled.header`
  color: ${props => props.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${props => props.theme.font.display};
    font-size: 1.5rem;
    font-weight: 700;
  }
`

const TabBar = styled.div`
  display: flex;
  gap: 0.5rem;
`

const DailyBadge = styled.span`
  background: ${props => props.theme.color[props.$high ? 'warn' : 'accent']};
  border-radius: 999px;
  color: ${props => props.theme.color.surface};
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1;
  padding: 0.2em 0.5em;
  ${props => props.$high && 'animation: dailyPulse 1.6s ease-in-out infinite;'}

  @keyframes dailyPulse {
    50% { transform: scale(1.18); }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const SrOnly = styled.span`
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`

const TabButton = styled(Button)`
  flex: 1;
  font-size: 0.95rem;
  gap: 0.4rem;
`

export const CHALLENGE_TABS = [
  { id: 'factory', icon: '🏁', label: 'Factory', ariaLabel: 'open factory challenges', title: 'Factory — beat a nerfed run to unlock each automation\'s speed upgrades' },
  { id: 'daily', icon: '📅', label: 'Daily', ariaLabel: 'open daily challenges', title: 'Daily — three timed Factory challenges every UTC day' },
]

const ChallengesPage = ({ game, ref }) => {
  const { state, actions } = game
  const theme = useTheme()
  const [tab, setTab] = useState('factory')
  const [pendingChallengeId, setPendingChallengeId] = useState(null)

  const dailyAvailable = isDailyChallengesAvailable(state)
  const tabs = CHALLENGE_TABS.filter(item => item.id !== 'daily' || dailyAvailable)
  const dailyAttention = dailyAvailable ? getDailyAttention(state, Date.now()) : false
  const dailyCredits = getDailyCredits(state, getUtcDateId(Date.now())).total
  const activeTab = tab === 'daily' && !dailyAvailable ? 'factory' : tab

  useImperativeHandle(ref, () => ({
    cycleTab() {
      if (tabs.length < 2) return
      setTab(current => {
        const index = tabs.findIndex(item => item.id === current)
        return tabs[(Math.max(index, 0) + 1) % tabs.length].id
      })
    },
  }))

  return (
    <RootDiv>
      <Header>
        <h1>Challenges</h1>
      </Header>
      <TabBar role="tablist" aria-label="challenge types">
        {tabs.map(item => (
          <TabButton
            key={item.id}
            aria-describedby={item.id === 'daily' && dailyAvailable ? 'daily-tab-status' : undefined}
            aria-label={item.ariaLabel}
            aria-selected={activeTab === item.id}
            color={activeTab === item.id ? theme.color.text : theme.color.textMuted}
            onClick={() => setTab(item.id)}
            role="tab"
            title={item.title}
            type="button"
          >
            <span aria-hidden="true">{item.icon}</span> {item.label}
            {item.id === 'daily' && (
              <>
                <DailyBadge $high={dailyAttention === 'high'} aria-hidden="true">
                  {dailyAttention === 'high' ? 'NEW' : `${dailyCredits}/${DAILY_MAX_CREDITS}`}
                </DailyBadge>
                <SrOnly id="daily-tab-status">
                  {dailyAttention === 'high' ? 'New daily challenges today' : `${dailyCredits} of ${DAILY_MAX_CREDITS} daily credits earned today`}
                </SrOnly>
              </>
            )}
          </TabButton>
        ))}
      </TabBar>
      {activeTab === 'factory' && <FactoryTab onExit={actions.exitChallenge} onStart={setPendingChallengeId} state={state} />}
      {activeTab === 'daily' && <DailyTab actions={actions} state={state} />}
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
