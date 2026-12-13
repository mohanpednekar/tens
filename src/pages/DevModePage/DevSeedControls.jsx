import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import Button, { ButtonContent } from 'components/Button'
import { getPurgeGoalBits, isChallengeCompleted } from 'game/engine'
import { formatChallengeTime } from 'game/challengeUi'
import { canRunDevChallengeBot, recordDevBotChallengeWin } from './challengeBot'
import { MONEY_ID } from 'game/layers'
import { applyDevCheckpoint, DEV_CHALLENGES, DEV_CHECKPOINTS, stageDevChallengeFinish } from './seedPresets'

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
  const [bot, setBot] = useState(null)
  const workerRef = useRef(null)
  const stop = () => {
    workerRef.current?.terminate()
    workerRef.current = null
  }
  useEffect(() => stop, [])
  if (!game.devModeActive) return null
  const { state } = game
  const selected = DEV_CHALLENGES.find(item => item.id === id)
  const active = state.challenges?.active
  const completed = isChallengeCompleted(state, id)
  const blocked = Boolean(active && active !== id)
  const ready = active === id && state.resources[MONEY_ID] >= getPurgeGoalBits(state)
  const challengeLabel = `${selected.codename} (${selected.id})`
  const running = bot?.status === 'running'
  const canRun = canRunDevChallengeBot(state, id)
  const runBot = () => {
    stop()
    setBot({ id, status: 'running', seconds: 0 })
    try {
      const worker = new Worker(new URL('./challengeBot.worker.js', import.meta.url), { type: 'module' })
      workerRef.current = worker
      worker.onmessage = ({ data }) => {
        if (workerRef.current !== worker) return
        if (data.status !== 'running') stop()
        setBot(data)
      }
      worker.onerror = () => {
        if (workerRef.current !== worker) return
        stop()
        setBot({ id, status: 'error' })
      }
      worker.postMessage({ id, state })
    } catch {
      stop()
      setBot({ id, status: 'error' })
    }
  }
  const record = () => {
    write(state => recordDevBotChallengeWin(state, bot), `${challengeLabel}: recorded bot win in ${formatChallengeTime(bot.seconds)}.`)
    setBot({ ...bot, status: 'recorded' })
  }
  const measured = bot && Number.isFinite(bot.seconds)
    ? <time dateTime={`PT${bot.seconds}S`} title={`${bot.seconds.toLocaleString('en-US')} seconds`}>{formatChallengeTime(bot.seconds)}</time>
    : null
  const botMessage = bot?.status === 'running' ? `Simulating… ${formatChallengeTime(bot.seconds)} of game time`
    : bot?.status === 'won' ? <>Bot cleared {selected.codename} in {measured} of game time.</>
    : bot?.status === 'recorded' ? <>Bot time: {measured}. The faster best time is kept.</>
    : bot?.status === 'runtime-limit' || bot?.status === 'game-limit'
      ? `Bot did not clear it within the limit. ${formatChallengeTime(bot.seconds)} simulated; no result recorded.`
      : bot?.status === 'error' ? 'Could not run the bot on this device.'
        : bot?.status === 'unavailable' ? 'This challenge is not available in the current Dev save.' : ''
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
        <ChallengePicker aria-label="Dev challenge to seed" value={id} onChange={event => {
          stop()
          setBot(null)
          setId(event.target.value)
        }}>
          {DEV_CHALLENGES.map(item => <option key={item.id} value={item.id}>{item.codename} ({item.id}){isChallengeCompleted(state, item.id) ? ' ✓' : ''}</option>)}
        </ChallengePicker>
        <Row>
          <SeedButton label={completed ? 'Stage repeat finish' : 'Stage at goal'} disabled={blocked || ready}
            onClick={() => write(state => stageDevChallengeFinish(state, id), `${challengeLabel} staged at its goal.${completed ? "" : " Auto-Purge paused."}`)} />
          {running
            ? <SeedButton label="Stop bot" onClick={() => { stop(); setBot(null) }} />
            : <SeedButton label="Run bot" primary disabled={!canRun} onClick={runBot} />}
          {bot?.status === 'won' && <SeedButton label="Record bot win" primary disabled={!canRun} onClick={record} />}
        </Row>
        <p>{blocked ? 'Finish or leave the active challenge first.'
          : !canRun ? 'Unlock this challenge first, or stage it with Dev Mode.'
            : 'The bot starts a fresh attempt using this Dev save’s upgrades. Staged Bits are not counted.'}</p>
        <p role="status">{botMessage}</p>
      </Group>
    </>
  )
}
