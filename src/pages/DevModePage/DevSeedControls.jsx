import { useState } from 'react'
import styled from 'styled-components'
import Button, { ButtonContent } from 'components/Button'
import { getPurgeGoalBits, isChallengeCompleted } from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { applyDevCheckpoint, DEV_CHALLENGES, DEV_CHECKPOINTS, earnDevChallengeCompletion, stageDevChallengeFinish } from './seedPresets'

const Group = styled.div`
  display: grid;
  gap: .35rem;
`

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: .35rem;
`

const ChallengePicker = styled.select`
  width: 100%;
  min-width: 0;
  padding: .4rem;
  border-radius: .45rem;
  border: 1px solid ${props => props.theme.color.border};
  background: ${props => props.theme.color.surfaceRaised};
  color: ${props => props.theme.color.text};
  font: inherit;
  font-size: .85rem;
`

const SeedButton = ({ label, disabled, onClick, primary }) => (
  <Button aria-label={`dev ${label.toLowerCase()}`} disabled={disabled} onClick={onClick} type="button" variant={primary ? 'primary' : 'neutral'}>
    <ButtonContent>{label}</ButtonContent>
  </Button>
)

export default function DevSeedControls({ game, write }) {
  const [id, setId] = useState(DEV_CHALLENGES[0].id)
  if (!game.devModeActive) return null
  const { state } = game
  const selected = DEV_CHALLENGES.find(item => item.id === id)
  const active = state.challenges?.active
  const completed = isChallengeCompleted(state, id)
  const blocked = Boolean(active && active !== id)
  const ready = active === id && state.resources[MONEY_ID] >= getPurgeGoalBits(state)
  const challengeLabel = `${selected.id} · ${selected.codename}`
  return (
    <>
      <Group role="group" aria-label="Progression seeds">
        <h3>Progression seeds</h3>
        <Row>
          {DEV_CHECKPOINTS.map(({ id, label, done }) => (
            <SeedButton key={id} label={label} disabled={done(state)} onClick={() => write(state => applyDevCheckpoint(state, id), `${label}.`)} />
          ))}
        </Row>
      </Group>
      <Group role="group" aria-label="Challenge seeds">
        <h3>Challenge seeds</h3>
        <ChallengePicker aria-label="Dev challenge to seed" value={id} onChange={event => setId(event.target.value)}>
          {DEV_CHALLENGES.map(item => <option key={item.id} value={item.id}>{item.id} · {item.codename}{isChallengeCompleted(state, item.id) ? ' ✓' : ''}</option>)}
        </ChallengePicker>
        <Row>
          <SeedButton label={completed ? 'Stage repeat finish' : 'Stage at goal'} disabled={blocked || ready}
            onClick={() => write(state => stageDevChallengeFinish(state, id), `${challengeLabel} staged at its goal.${completed ? "" : " Auto-Purge paused."}`)} />
          <SeedButton label="Earn first win" primary disabled={blocked || completed}
            onClick={() => write(state => earnDevChallengeCompletion(state, id), `${challengeLabel} first win earned.`)} />
        </Row>
        <p>{blocked ? 'Finish or leave the active challenge first.' : ready ? 'At the goal. Purge in the Factory to finish.' : completed ? 'First win already earned.' : 'Stage the Purge button or record the first win now.'}</p>
      </Group>
    </>
  )
}
