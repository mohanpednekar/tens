import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import {
  advanceMinute, getMinuteChoices, getMinuteProblem, getMinuteTimeLeft,
  MINUTE_LENGTH_MS, MINUTE_TAPS, playMinute, startMinute,
} from 'game/minuteTournament'
import { formatBitsInNearestUnit } from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { createMinuteTransport, minuteFriendsAvailable } from 'services/minuteMatch'
import { createMinuteSession, makeMinuteCode, readMinuteCode } from 'services/minuteMatch/session'

const Stage = styled.section`
  border: 1px solid ${p => p.theme.color.border};
  border-radius: 1rem;
  padding: clamp(0.875rem, 3.5vw, 1.5rem);
  display: grid;
  gap: 0.875rem;
  min-width: 0;
  h2, p, dl, dd { margin: 0; }
  h2 { font-size: clamp(1.4rem, 3vw + .4rem, 1.85rem); }
  p { line-height: 1.45; }
`

const Meta = styled.p`
  color: ${p => p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.sm.size};
`

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .7rem 1rem;
  dt { color: ${p => p.theme.color.textMuted}; overflow-wrap: anywhere; }
  dd { font-size: 1.24rem; font-weight: 700; overflow-wrap: anywhere; }
  @media (min-width: 650px) { grid-template-columns: repeat(4, minmax(0, 1fr)); }
`

const Timer = styled.progress`
  width: 100%;
  height: .4rem;
  accent-color: ${p => p.theme.color.accent};
`

const Actions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
  gap: .5rem;
`

const Button = styled.button`
  min-height: 44px;
  padding: .5rem .65rem;
  border-radius: .65rem;
  border: 1px solid ${p => p.$primary ? p.theme.color.accent : p.theme.color.border};
  color: ${p => p.theme.color.text};
  background: transparent;
  font: inherit;
  text-align: center;
  line-height: 1.2;
  cursor: pointer;
  overflow-wrap: anywhere;
  &:hover:not(:disabled) { border-color: ${p => p.theme.color.accent}; }
  &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; outline-offset: 2px; }
  &:disabled { opacity: .58; cursor: not-allowed; }
  small { display: block; color: ${p => p.theme.color.textMuted}; margin-top: .2rem; }
`

const liveClock = () => ({ wall: Date.now(), mono: performance.now(), last: 0 })
const readClock = clock => {
  clock.last = Math.max(clock.last, performance.now() - clock.mono, Date.now() - clock.wall)
  return clock.last
}
const Input = styled.input`
  min-width: 0;
  min-height: 44px;
  width: 100%;
  padding: .5rem;
  color: ${p => p.theme.color.text};
  background: transparent;
  border: 1px solid ${p => p.theme.color.border};
  border-radius: .65rem;
  font: inherit;
  &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; outline-offset: 2px; }
`

const Lobby = styled.div`
  display: grid;
  gap: .7rem;
  form { display: grid; gap: .5rem; }
  ul { margin: 0; padding-left: 1.2rem; }
  code { user-select: all; }
`

const timeText = remaining => {
  const seconds = Math.ceil(remaining / 1_000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function MinuteBoard({ balance, peak, remaining, choices, timeLeft, waiting, onTap }) {
  return <>
    <Stats>
      <div><dt>Time left</dt><dd>{timeText(timeLeft)}</dd></div>
      <div><dt>Taps left</dt><dd>{remaining}</dd></div>
      <div><dt>Balance</dt><dd>{formatBitsInNearestUnit(balance)}</dd></div>
      <div><dt>Peak balance</dt><dd>{formatBitsInNearestUnit(peak)}</dd></div>
    </Stats>
    {choices && <>
      <Timer value={timeLeft} max={MINUTE_LENGTH_MS} aria-label="Time remaining" />
      {waiting && <Meta role="status">Starting together…</Meta>}
      {remaining === 0 && <Meta>All ten taps used. Your Factory keeps earning until time is up.</Meta>}
      <Actions role="group" aria-label="Tournament actions">
        {choices.map(choice => (
          <Button key={choice.id} aria-label={choice.label} title={choice.description} disabled={waiting || timeLeft === 0 || !choice.enabled} onClick={() => onTap(choice.id)}>
            {choice.label}<small>{formatBitsInNearestUnit(choice.cost)}</small>
          </Button>
        ))}
      </Actions>
    </>}
  </>
}

export default function MinuteTournament({ allowFriends = false, captureWinReward, boostHours = 0, canAddBoostHour = true }) {
  const friends = allowFriends && minuteFriendsAvailable
  const [run, setRun] = useState(null)
  const [elapsed, setElapsed] = useState(0)
  const [matchClock, setMatchClock] = useState(0)
  const [rewardStatus, setRewardStatus] = useState(null)
  const [match, setMatch] = useState(null)
  const [joinCode, setJoinCode] = useState('')
  const [notice, setNotice] = useState('')
  const practiceClock = useRef(null)
  const session = useRef(null)
  const reward = useRef(null)
  const recorded = useRef(null)
  const resultHeading = useRef(null)
  const matchFinished = match?.phase === 'finished'
  const practiceFinished = Boolean(run?.finished)
  const frame = match?.frame
  const playingPractice = Boolean(run && !run.finished)
  const playingMatch = match?.phase === 'play'

  useEffect(() => () => session.current?.close(), [])

  useEffect(() => {
    if (!playingPractice) return undefined
    const step = () => {
      const stamp = readClock(practiceClock.current)
      setElapsed(stamp)
      setRun(current => advanceMinute(current, stamp))
    }
    const timer = setInterval(step, 125)
    document.addEventListener('visibilitychange', step)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', step)
    }
  }, [playingPractice])

  useEffect(() => {
    if (!playingMatch) return undefined
    const refresh = () => setMatchClock(performance.timeOrigin + performance.now())
    refresh()
    const timer = setInterval(refresh, 125)
    return () => clearInterval(timer)
  }, [playingMatch])

  useEffect(() => {
    if (practiceFinished || matchFinished) resultHeading.current?.focus()
    if (!matchFinished || frame?.results?.rewardWinner !== match.me || recorded.current === frame.problem.id) return
    recorded.current = frame.problem.id
    setRewardStatus(reward.current?.(frame.problem.id) ?? 'unavailable')
  }, [practiceFinished, matchFinished, frame, match?.me])

  const open = () => {
    practiceClock.current = liveClock()
    setElapsed(0)
    setRun(startMinute(getMinuteProblem(Date.now()), 0))
  }

  const tapPractice = id => {
    const stamp = readClock(practiceClock.current)
    setElapsed(stamp)
    setRun(current => playMinute(current, id, stamp))
  }

  const enter = (kind, code, creator) => {
    if (!friends || session.current) return
    setNotice('')
    setRewardStatus(null)
    reward.current = captureWinReward?.()
    const next = createMinuteSession({ transport: createMinuteTransport(), kind, code, creator, onChange: setMatch })
    session.current = next
    void next.connect()
  }

  const reset = () => {
    session.current?.close()
    session.current = null
    setMatch(null)
    setRun(null)
    setRewardStatus(null)
    setNotice('')
  }

  const join = event => {
    event.preventDefault()
    const parsed = readMinuteCode(joinCode)
    if (!parsed) {
      setNotice('Enter the duel or group code your friend shared.')
      return
    }
    enter(parsed.kind, parsed.code, false)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(match.code)
      setNotice('Code copied.')
    } catch {
      setNotice('Select and copy the code to share it.')
    }
  }

  const hostNow = frame ? Math.max(frame.hostNow, matchClock + (match.offset ?? 0)) : null
  const matchTimeLeft = frame ? Math.max(0, Math.min(MINUTE_LENGTH_MS, frame.endAt - hostNow)) : MINUTE_LENGTH_MS
  const home = !match && !run
  const result = frame?.results
  const winLine = result?.winners.length
    ? result.winners.length > 1
      ? (result.winners.includes(match.me) ? 'You tied for first' : 'Tie for first')
      : result.winners.includes(match.me) ? 'You won' : `${result.rows[0]?.name} wins`
    : 'No winner'
  return (
    <Stage aria-labelledby="minute-to-win-heading">
      <div>
        <h2 id="minute-to-win-heading">Minute to Win It</h2>
        <p>Every tap matters.</p>
      </div>
      {home && <Lobby>
        <p>One shared Factory problem. 60 seconds, ten taps, no autobuyers. Your highest balance counts, even after you spend it.</p>
        {friends
          ? <>
            <Meta>Wins add 1 hour of +100% Factory production. {boostHours > 0 ? `${boostHours}h remaining (rounded up). ` : ''}
              {canAddBoostHour ? 'Up to 10 hours can be held at once.' : 'A win won’t add time while more than 9 hours remain.'}</Meta>
            <Actions>
              <Button $primary onClick={() => enter('duel', makeMinuteCode('duel'), true)}>Host a duel</Button>
              <Button $primary onClick={() => enter('group', makeMinuteCode('group'), true)}>Host a group</Button>
            </Actions>
            <form onSubmit={join}>
              <label htmlFor="minute-code">Friend’s room code</label>
              <Input id="minute-code" value={joinCode} onChange={e => setJoinCode(e.target.value)} maxLength={10}
                autoCorrect="off" autoCapitalize="characters" spellCheck="false" placeholder="D-XXXXXXXX" />
              <Button type="submit">Join friends</Button>
            </form>
          </>
          : <Meta>Practice preview. Live matches are not available in this build.</Meta>}
        <Button $primary={!friends} onClick={open}>Start practice</Button>
      </Lobby>}
      {match?.phase === 'waiting' && <Lobby>
        <p>Share your room code with friends: <code>{match.code}</code></p>
        <Actions><Button onClick={copy}>Copy code</Button></Actions>
        <Meta role="status">{match.people.length || 1} connected · {match.code.startsWith('D') ? 'Duel starts when both players are ready' : 'Group · 2–6 friends'}</Meta>
        <ul aria-label="Connected players">{match.people.map((name, index) => <li key={index}>{name}</li>)}</ul>
        <Actions>
          {match.creator && match.code.startsWith('G') && <Button $primary disabled={!match.canStart} onClick={() => session.current.start()}>Start group</Button>}
          <Button onClick={reset}>Leave room</Button>
        </Actions>
      </Lobby>}
      {match?.phase === 'error' && <Lobby>
        <p role="alert">{match.error}</p>
        <Button onClick={reset}>Back to Arena modes</Button>
      </Lobby>}
      {frame && match.phase !== 'error' && <>
        <Meta>{frame.problem.name} · ×{frame.problem.production} production</Meta>
        <MinuteBoard balance={frame.balance} peak={frame.peak} remaining={frame.remaining} timeLeft={matchTimeLeft}
          choices={matchFinished ? null : frame.choices} waiting={hostNow < frame.startAt}
          onTap={id => session.current?.action(id)} />
        {matchFinished && result && <Lobby>
          <h3 tabIndex={-1} ref={resultHeading}>{winLine}</h3>
          {rewardStatus === 'awarded' && <p role="status">+100% Factory production for 1 hour added.</p>}
          {rewardStatus === 'at-cap' && <p role="status">Over nine hours remained, so no extra hour was added.</p>}
          {rewardStatus === 'unavailable' && <Meta>The original save is no longer active; no hour was added.</Meta>}
          <ol aria-label="Match results">{result.rows.map(row => (
            <li key={row.id}>{row.id === match.me ? 'You' : row.name}: {row.score == null ? 'Forfeit' : <>{formatBitsInNearestUnit(row.score)} <small>({row.score.toLocaleString()} bits)</small></>}</li>
          ))}</ol>
          <Button $primary onClick={reset}>Back to Arena modes</Button>
        </Lobby>}
      </>}
      {run && <>
        <Meta>{run.problem.profile.name} · ×{run.problem.profile.production} production</Meta>
        <MinuteBoard balance={run.game.resources[MONEY_ID]} peak={run.peak} remaining={run.remaining}
          timeLeft={getMinuteTimeLeft(run, elapsed)} choices={playingPractice ? getMinuteChoices(run) : null} onTap={tapPractice} />
        {practiceFinished && <Lobby>
          <Meta tabIndex={-1} ref={resultHeading}>Round complete</Meta>
          <p>Practice score: <strong>{formatBitsInNearestUnit(run.peak)}</strong></p>
          <Button $primary onClick={reset}>Back to the round</Button>
        </Lobby>}
      </>}
      <Meta aria-live="polite" role="status">{notice}</Meta>
    </Stage>
  )
}
