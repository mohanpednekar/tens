import PageHeader from 'components/PageHeader'
import { CHALLENGE_DEFINITIONS } from 'game/layers'
import { useState } from 'react'
import styled from 'styled-components'
import FactoryTab, { ChallengeStartDialog } from './FactoryTab'

// Challenges — its own AppNav destination (page id 'challenges'): 🏁 Factory challenges (permanent nerfed runs that unlock
// automation speed upgrades). Further challenge types join here as `PageTabs`; the timed Sprints live in the Arena.

export const RootDiv = styled.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`

const ChallengesPage = ({ game }) => {
  const { state, actions } = game
  const [pendingChallengeId, setPendingChallengeId] = useState(null)

  return (
    <RootDiv>
      <PageHeader title="Factory Challenges" />
      <FactoryTab onExit={actions.exitChallenge} onStart={setPendingChallengeId} state={state} />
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
