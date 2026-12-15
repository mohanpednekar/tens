import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  advanceMinute, getMinuteChoices, getMinuteProblem, getMinuteTimeLeft,
  MINUTE_LENGTH_MS, MINUTE_TAPS, playMinute, startMinute,
} from 'game/minuteTournament'
import { formatBitsInNearestUnit } from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { createMinuteBotTransport, createMinuteTransport, minuteFriendsAvailable } from 'services/minuteMatch'
import { syncTime } from 'services/timeSync'
import { getMinuteAttempts, MINUTE_ATTEMPT_LIMIT, spendMinuteAttempt } from 'services/minuteMatch/attempts'
import { createMinuteSession, makeMinuteCode, readMinuteCode } from 'services/minuteMatch/session'

import { Stage, Hero, SeedBadge, Stats, Timer, Actions, Button, Lobby, Input, Meta, TapTrack, InviteCard, Roster, Seat, RoundScreen } from './MinuteTournament.styles'

const liveClock = () => ({ wall: Date.now(), mono: performance.now(), last: 0 })
const readClock = clock => {
  clock.last = Math.max(clock.last, performance.now() - clock.mono, Date.now() - clock.wall)
  return clock.last
}
const timeText = remaining => {
  const seconds = Math.ceil(remaining / 1_000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

const formatMetric = (value, measure) => measure === 'bytes' ? formatBitsInNearestUnit(value) : new Intl.NumberFormat(undefined, { notation: value >= 1_000_000 ? 'compact' : 'standard', maximumFractionDigits: 2 }).format(value)
const formatExact = (value, objective) => `${value.toLocaleString()}${objective.measure === 'bytes' ? ' bits' : ''}`

function RoundBoundary({ active, children }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (!active) return undefined
    const screen = ref.current
    screen?.showModal()
    return () => { if (screen?.open) screen.close() }
  }, [active])
  return active
    ? <RoundScreen ref={ref} aria-label="Active Minute to Win It round" onCancel={event => event.preventDefault()}>{children}</RoundScreen>
    : children
}

function MinuteBoard({ balance, peak, score, objective, remaining, choices, timeLeft, waiting, onTap }) {
  return <>
    <Stats>
      <div data-stat="clock"><dt>Time left</dt><dd>{timeText(timeLeft)}</dd></div>
      <div data-stat="taps"><dt>Taps left</dt><dd>{remaining}<TapTrack $remaining={remaining} /></dd></div>
      <div><dt>Balance</dt><dd>{formatBitsInNearestUnit(balance)}</dd></div>
      <div data-stat="peak"><dt>{objective.label}</dt><dd>{formatMetric(score, objective.measure)}</dd></div>
    </Stats>
    {objective.kind !== 'balance' && <Meta>Peak balance: {formatBitsInNearestUnit(peak)}</Meta>}
    {choices && <>
      <Timer value={timeLeft} max={MINUTE_LENGTH_MS} aria-label="Time remaining" />
      {waiting && <Meta role="status">Starting together…</Meta>}
      {remaining === 0 && <Meta>All ten taps used. Your Factory keeps earning until time is up.</Meta>}
      <Actions data-variant="factory" role="group" aria-label="Tournament actions">
        {choices.map(choice => {
          const price = choice.costUnit ? `${formatMetric(choice.cost, 'count')} ${choice.costUnit}` : formatBitsInNearestUnit(choice.cost)
          return (
          <Button key={choice.id} aria-label={choice.label} aria-description={`${choice.description} Cost: ${price}. ${choice.affordable ? '' : 'Not enough resources. A tap still counts.'}`} title={choice.description}
            data-short={choice.affordable ? undefined : 'true'} disabled={waiting || timeLeft === 0 || !choice.enabled} onClick={() => onTap(choice.id)}>
            {choice.label}<small>{price}{!choice.affordable && ' · short'}</small>
          </Button>
          )
        })}
      </Actions>
    </>}
  </>
}

export default function MinuteTournament({ allowFriends = false, allowPractice = false, allowBots = false, onRoundActive }) {
  const friends = allowFriends && minuteFriendsAvailable
  const usesAttempts = friends || allowBots
  const [run, setRun] = useState(null)
  const [elapsed, setElapsed] = useState(0)
  const [matchClock, setMatchClock] = useState(0)
  const [attempts, setAttempts] = useState(null)
  const [match, setMatch] = useState(null)
  const [joinCode, setJoinCode] = useState('')
  const [notice, setNotice] = useState('')
  const practiceClock = useRef(null)
  const session = useRef(null)
  const resultHeading = useRef(null)
  const bankClock = useRef(null)
  const bankNow = () => bankClock.current
    ? Math.round(bankClock.current.wall + performance.now() - bankClock.current.monotonic)
    : NaN
  const matchFinished = match?.phase === 'finished'
  const practiceFinished = Boolean(run?.finished)
  const frame = match?.frame
  const playingPractice = Boolean(run && !run.finished)
  const playingMatch = match?.phase === 'play'
  const fullRound = playingPractice || playingMatch
  useLayoutEffect(() => {
    onRoundActive?.(fullRound)
    return () => onRoundActive?.(false)
  }, [fullRound, onRoundActive])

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
  }, [practiceFinished, matchFinished])

  useEffect(() => {
    if (!usesAttempts) return undefined
    let disposed = false
    let syncing = false
    const refresh = () => setAttempts(getMinuteAttempts(window.localStorage, bankNow()))
    const sync = async () => {
      if (syncing) return
      syncing = true
      try {
        const clock = await syncTime()
        if (disposed || !clock.ok) return
        bankClock.current = { wall: clock.serverNowMs, monotonic: performance.now() }
        refresh()
      } finally {
        syncing = false
      }
    }
    void sync()
    const interval = setInterval(refresh, 15_000)
    const resync = setInterval(sync, 60_000)
    const visible = () => { if (!document.hidden) void sync() }
    document.addEventListener('visibilitychange', visible)
    return () => {
      disposed = true
      clearInterval(interval)
      clearInterval(resync)
      document.removeEventListener('visibilitychange', visible)
    }
  }, [usesAttempts])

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

  const enter = (kind, code, creator, solo = false) => {
    if ((solo ? !allowBots : !friends) || session.current) return
    setNotice('')
    const available = getMinuteAttempts(window.localStorage, bankNow())
    setAttempts(available)
    if (!available?.balance) {
      setNotice('No attempt is available right now.')
      return
    }
    const next = createMinuteSession({
      transport: solo ? createMinuteBotTransport() : createMinuteTransport(), kind, code, creator, soloBots: solo ? 1 : 0, onChange: setMatch,
      commitAttempt: matchId => {
        const ok = spendMinuteAttempt(window.localStorage, matchId, bankNow())
        setAttempts(getMinuteAttempts(window.localStorage, bankNow()))
        return ok
      },
    })
    session.current = next
    void next.connect()
  }

  const reset = () => {
    session.current?.close()
    session.current = null
    setMatch(null)
    setRun(null)
    setNotice('')
  }

  const playBot = () => {
    if (session.current) reset()
    enter('duel', makeMinuteCode('duel'), true, true)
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
    <RoundBoundary active={fullRound}>
    <Stage aria-labelledby="minute-to-win-heading">
      <Hero $compact={Boolean(run || frame)}><span data-kicker>{frame ? 'Live round' : run ? 'Practice run' : 'Arena challenge'}</span>
        <h2 id="minute-to-win-heading">Minute to Win It</h2>
        <p>Every tap matters.</p>
      </Hero>
      {home && <Lobby>
        <p>One shared Factory problem. 60 seconds and ten taps across ten actions. Even an unaffordable tap counts. No autobuyers.</p>
        {usesAttempts && <>
          <Meta>{attempts ? `${attempts.balance} of ${MINUTE_ATTEMPT_LIMIT} attempts available. One refills each hour.` : 'Attempt balance unavailable.'}</Meta>
          <Meta>A match uses one attempt when it starts, regardless of the result.</Meta>
        </>}
        {friends
          ? <>
            <Actions>
              <Button $primary disabled={!attempts?.balance} onClick={() => enter('duel', makeMinuteCode('duel'), true)}>Host a duel</Button>
              <Button $primary disabled={!attempts?.balance} onClick={() => enter('group', makeMinuteCode('group'), true)}>Host a group</Button>
            </Actions>
            <form onSubmit={join}>
              <label htmlFor="minute-code">Friend’s room code</label>
              <Input id="minute-code" value={joinCode} onChange={e => setJoinCode(e.target.value)} maxLength={10}
                autoCorrect="off" autoCapitalize="characters" spellCheck="false" placeholder="D-XXXXXXXX" />
              <Button type="submit" disabled={!attempts?.balance}>Join friends</Button>
            </form>
          </>
          : <Meta>{allowBots ? 'Friends matches need Game Center.' : 'Practice preview. Live matches are not available in this build.'}</Meta>}
        {allowBots && <Button $primary={!friends} disabled={!attempts?.balance} onClick={playBot}>Play a bot</Button>}
        {allowPractice && <Button $primary={!friends} onClick={open}>Start practice</Button>}
      </Lobby>}
      {match?.phase === 'waiting' && <Lobby>
        {match.solo ? <p>Setting up a bot duel…</p> : <>
          <InviteCard><div><small>Private room code</small><code>{match.code}</code></div><Button onClick={copy}>Copy code</Button></InviteCard>
        </>}
        <Meta role="status">{match.people.length || 1} connected · {match.code.startsWith('D') ? 'Duel starts when both players are ready' : 'Group · 2–6 friends'}</Meta>
        <Roster aria-label="Connected players">{match.seats.map((seat, index) => (
          <Seat key={index}>
            <span data-seat-avatar aria-hidden="true">{seat.bot ? '◆' : seat.name.trim().slice(0, 1).toUpperCase() || '•'}</span>
            <span>{seat.self ? 'You' : seat.name}</span>
            <span data-seat-status={seat.bot ? 'bot' : seat.ready ? 'ready' : 'waiting'}>{seat.bot ? 'Bot' : seat.ready ? 'Ready' : 'Connected'}</span>
          </Seat>
        ))}</Roster>
        <Actions>
          {match.creator && match.code.startsWith('G') && <Button $primary disabled={!match.canStart} onClick={() => session.current.start()}>Start group</Button>}
          {match.canAddBot && <Button onClick={() => session.current.addBot()}>Add a bot</Button>}
          {allowBots && !match.solo && match.people.length <= 1 && <Button onClick={playBot}>Play a bot instead</Button>}
          <Button onClick={reset}>Leave room</Button>
        </Actions>
      </Lobby>}
      {match?.phase === 'error' && <Lobby>
        <p role="alert">{match.error}</p>
        <Button onClick={reset}>Back to Arena modes</Button>
      </Lobby>}
      {frame && match.phase !== 'error' && <>
        <SeedBadge><span>{frame.problem.name}</span><strong>×{frame.problem.production} production</strong></SeedBadge>
        <Meta>{frame.problem.resets} earlier Scale Ups{frame.problem.overclock ? ' · 1 Overclock' : ''}</Meta>
        <MinuteBoard balance={frame.balance} peak={frame.peak} score={frame.score} objective={frame.problem.objective} remaining={frame.remaining} timeLeft={matchTimeLeft}
          choices={matchFinished ? null : frame.choices} waiting={!match.attemptConfirmed || hostNow < frame.startAt}
          onTap={id => session.current?.action(id)} />
        {matchFinished && result && <Lobby>
          <h3 tabIndex={-1} ref={resultHeading}>{winLine}</h3>
          <ol aria-label="Match results">{result.rows.map(row => (
            <li key={row.id}>{row.id === match.me ? 'You' : row.name}: {row.score == null ? 'Forfeit' : <span title={formatExact(row.score, frame.problem.objective)}>{formatMetric(row.score, frame.problem.objective.measure)}</span>}</li>
          ))}</ol>
          <Button $primary onClick={reset}>Back to Arena modes</Button>
        </Lobby>}
      </>}
      {run && <>
        <SeedBadge><span>{run.problem.profile.name}</span><strong>×{run.problem.profile.production} production</strong></SeedBadge>
        <Meta>{run.problem.profile.resets} earlier Scale Ups{run.problem.profile.overclock ? ' · 1 Overclock' : ''}</Meta>
        <MinuteBoard balance={run.game.resources[MONEY_ID]} peak={run.peak} score={run.score} objective={run.problem.objective} remaining={run.remaining}
          timeLeft={getMinuteTimeLeft(run, elapsed)} choices={playingPractice ? getMinuteChoices(run) : null} onTap={tapPractice} />
        {practiceFinished && <Lobby>
          <Meta tabIndex={-1} ref={resultHeading}>Round complete</Meta>
          <p>Practice score: <strong>{formatMetric(run.score, run.problem.objective.measure)}</strong></p>
          <Button $primary onClick={reset}>Back to the round</Button>
        </Lobby>}
      </>}
      <Meta aria-live="polite" role="status">{notice}</Meta>
    </Stage>
    </RoundBoundary>
  )
}
