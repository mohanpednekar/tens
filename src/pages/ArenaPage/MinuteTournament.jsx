import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  advanceMinute, getMinuteChoices, getMinuteProblem, getMinuteTimeLeft,
  getMinuteFactory, MINUTE_COUNTDOWN_MS, MINUTE_LENGTH_MS, playMinute, startMinute,
} from 'game/minuteTournament'
import { useTheme } from 'styled-components'
import { PageTitle } from 'components/PageHeader'
import { getMinuteClockPulse, getMinuteOutcome, getMinuteResultPulse, playGameHaptic } from 'components/ManualGameFeedback/haptics'
import FactoryButton, { ButtonContent, ButtonIcon, ButtonLabel } from 'components/Button'
import {
  BitsBalance, BuyButton, BuyButtonCostLabel, BuyButtonIcon, BytePowerSegment, BytePowerSegmentFill, BytePowerSegments,
  CardEffect, CardTitleGroup, CenteredCard, GlobalTickspeedCard, MoneyHero, MoneyHeroGroup,
  OwnedText, TierLine, TierList, TierName, TierNameLabel, TierNameTrigger, UpgradeButton,
} from 'pages/MainPage/styles'
import { formatBitsInNearestUnit, formatCurrency, formatMoneyBalance } from 'game/engine'
import { BITS_PER_BYTE, MONEY_ID, TIER_DEFINITIONS } from 'game/layers'
import { createMinuteBotTransport, createMinuteTransport, minuteFriendsAvailable } from 'services/minuteMatch'
import { syncTime } from 'services/timeSync'
import { getMinuteAttempts, MINUTE_ATTEMPT_INTERVAL_MS, MINUTE_ATTEMPT_LIMIT, spendMinuteAttempt } from 'services/minuteMatch/attempts'
import { createMinuteSession, makeMinuteCode, readMinuteCode } from 'services/minuteMatch/session'

import { useMinuteResultBuzz } from './useMinuteResultBuzz'
import { Stage, Hero, Stats, Timer, Actions, Button, Lobby, Input, Meta, TapTrack, InviteCard, Roster, Seat, RoundScreen, RoundGoal, FactoryActions, IntroMarks, AttemptMeter, LobbyDeck, LobbyModule, LobbyKey } from './MinuteTournament.styles'

const liveClock = () => ({ wall: Date.now(), mono: performance.now(), last: 0 })
const readClock = clock => {
  clock.last = Math.max(clock.last, performance.now() - clock.mono, Date.now() - clock.wall)
  return clock.last
}
const timeText = remaining => {
  const seconds = Math.ceil(remaining / 1_000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function AttemptBank({ attempts }) {
  if (!attempts) return <Meta>Checking your attempts…</Meta>
  const { balance, nextAt, observedAt } = attempts
  const remaining = nextAt === null ? null : Math.max(0, nextAt - observedAt)
  const refill = remaining === null ? 0 : Math.max(0, 1 - remaining / MINUTE_ATTEMPT_INTERVAL_MS)
  return <AttemptMeter role="group" aria-label="Attempt bank">
    <div className="attempt-line">
      <span>Attempts</span>
      <strong>{balance} of {MINUTE_ATTEMPT_LIMIT}</strong>
    </div>
    <div className="attempt-slots" aria-hidden="true">
      {Array.from({ length: MINUTE_ATTEMPT_LIMIT }, (_, index) => (
        <span key={index} data-filled={index < balance} style={{ '--attempt-fill': `${index < balance ? 100 : index === balance ? refill * 100 : 0}%` }} />
      ))}
    </div>
    {remaining !== null && <p>Next attempt in <span>{timeText(remaining)}</span></p>}
  </AttemptMeter>
}

const formatMetric = (value, measure) => measure === 'bytes' ? formatBitsInNearestUnit(value) : new Intl.NumberFormat(undefined, { notation: value >= 1_000_000 ? 'compact' : 'standard', maximumFractionDigits: 2 }).format(value)
const formatExact = (value, objective) => `${value.toLocaleString()}${objective.measure === 'bytes' ? ' bits' : ''}`

function RoundBoundary({ active, children }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (!active) return undefined
    const screen = ref.current
    if (typeof screen?.showModal === 'function') screen.showModal()
    else screen?.setAttribute('open', '')
    return () => {
      if (screen?.open && typeof screen.close === 'function') screen.close()
      else screen?.removeAttribute('open')
    }
  }, [active])
  return active
    ? <RoundScreen ref={ref} aria-label="Active Min It round" onCancel={event => event.preventDefault()}>{children}</RoundScreen>
    : children
}

const INTRO_KEY = 'tens_min_it_intro'
const readIntro = () => {
  try { return window.localStorage.getItem(INTRO_KEY) }
  catch { return null }
}

function MinuteIntro({ onPlay, onSkip }) {
  return <>
    <Hero>
      <h2>Minute to Win It</h2>
      <p>One free solo round.</p>
    </Hero>
    <IntroMarks aria-label="Min It format">
      <li><span aria-hidden="true">◎</span><strong>One goal</strong></li>
      <li><span aria-hidden="true">⏱</span><strong>60 seconds</strong></li>
      <li><span aria-hidden="true">✦</span><strong>10 taps</strong></li>
    </IntroMarks>
    <Actions $intro>
      <Button $primary onClick={onPlay}>Play free round</Button>
      <Button $quiet onClick={onSkip}>Not now</Button>
    </Actions>
  </>
}
function ModeGlyph({ mode }) {
  return <svg className="mode-glyph" aria-hidden="true" viewBox="0 0 36 28" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
    {mode === 'duel' ? <>
      <path d="m6 5 4 1 15 15-2 2L8 8 6 5Zm16 14 5-5m-2 7 4 4M30 5l-4 1-6 6m-5 5-4 4 2 2 4-4m-8-5 5 5m-3 2-4 4" />
      <path d="M17 5h2M5 13v2m26-2v2" opacity=".55" />
    </> : mode === 'group' ? <>
      <path d="m18 5-8 14m8-14 8 14M10 19h16" opacity=".55" />
      <circle cx="18" cy="6" r="4" /><circle cx="9" cy="20" r="4" /><circle cx="27" cy="20" r="4" />
    </> : <>
      <rect x="7" y="8" width="22" height="15" rx="4" />
      <path d="M18 3v5m-14 6v4m28-4v4m-20-3h2m8 0h2m-9 4h6" />
    </>}
  </svg>
}

const priceOf = choice => choice.costUnit
  ? `${formatMetric(choice.cost, 'count')} ${choice.costUnit}`
  : formatBitsInNearestUnit(choice.cost)

function MinuteFactory({ choices, factory, locked, onTap }) {
  const theme = useTheme()
  const byId = new Map(choices.map(choice => [choice.id, choice]))
  const accelerate = byId.get('accelerate')
  const action = choice => ({
    'aria-label': choice.label,
    'aria-description': `${choice.description} Cost: ${priceOf(choice)}.`,
    title: choice.description,
    disabled: locked || !choice.enabled || !choice.affordable,
    onClick: () => onTap(choice.id),
    type: 'button',
  })
  return <FactoryActions role="group" aria-label="Tournament actions">
    {accelerate && <GlobalTickspeedCard>
      <CardTitleGroup><h2>Accelerate</h2><CardEffect>Level {factory.accelerateLevel}</CardEffect></CardTitleGroup>
      <FactoryButton data-minute-accelerate {...action(accelerate)} color={accelerate.affordable ? '#3b82f6' : 'darkgrey'}>
        <ButtonIcon aria-hidden="true">🌐 </ButtonIcon><ButtonLabel>{priceOf(accelerate)}</ButtonLabel>
      </FactoryButton>
    </GlobalTickspeedCard>}
    <TierList aria-label="Factory generators">
      {factory.tiers.map((row, i) => {
        const tier = TIER_DEFINITIONS[i]
        const speed = byId.get(`speed:${row.id}`)
        const buy = byId.get(row.id)
        return <TierLine key={row.id} $accent={theme.tierAccents[i % theme.tierAccents.length]} aria-label={`${tier.name} layer`}>
          <TierNameTrigger>
            <TierName><TierNameLabel>{tier.symbol}</TierNameLabel></TierName>
            <OwnedText title="Owned">{formatMetric(row.owned, 'count')}</OwnedText>
          </TierNameTrigger>
          {speed && <UpgradeButton {...action(speed)} variant="success"><ButtonContent>⚡ {priceOf(speed)}</ButtonContent></UpgradeButton>}
          {buy && <BuyButton {...action(buy)} variant="plain" $progress={row.progress}>
            <BuyButtonIcon>🛒 {row.levels}</BuyButtonIcon><BuyButtonCostLabel>{priceOf(buy)}</BuyButtonCostLabel>
          </BuyButton>}
        </TierLine>
      })}
    </TierList>
    {choices.some(c => c.id.startsWith('one:')) && <Actions>
      {choices.filter(c => c.id.startsWith('one:')).map(c => <FactoryButton data-minute-single key={c.id} {...action(c)} variant="plain">
        <ButtonIcon>{c.label}</ButtonIcon><ButtonLabel>{priceOf(c)}</ButtonLabel>
      </FactoryButton>)}
    </Actions>}
  </FactoryActions>
}

function LiveLeaderboard({ rows, objective }) {
  const ordered = [...rows].sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.seat - b.seat)
  return <ol className="live-scores" role="list" aria-label="Live scores">
    {ordered.map(row => {
      const score = row.score == null ? null : formatMetric(row.score, objective.measure)
      const rank = score == null ? null : 1 + ordered.filter(other => other.score != null && other.score > row.score).length
      const tied = rank != null && ordered.some(other => other.seat !== row.seat && other.score === row.score)
      const approximate = score != null && ordered.some(other => other.score != null && other.score !== row.score &&
        formatMetric(other.score, objective.measure) === score)
      const name = row.self ? 'You' : row.name || `Player ${row.seat + 1}`
      return <li key={row.seat} data-self={row.self || undefined}>
        <span className="live-place" aria-label={rank == null ? undefined : tied ? `Tied for place ${rank}` : `Place ${rank}`}>{rank == null ? '·' : tied ? `=${rank}` : rank}</span>
        <span className="live-name" title={name}>{name}</span>
        {score == null ? <span className="live-left">Left match</span> :
          <strong title={formatExact(row.score, objective)}>{approximate ? '≈' : ''}{score}</strong>}
      </li>
    })}
  </ol>
}

function MinuteBoard({ seed, balance, score, objective, remaining, choices, factory, timeLeft, prepMs = 0, waiting, eventHaptics, onTap, onExitPrep, opponentScore, liveScores }) {
  const prepping = prepMs > 0
  const seconds = Math.ceil(timeLeft / 1000)
  const running = Boolean(choices && !prepping && !waiting && seconds > 0)
  const urgent = running && seconds <= 10
  const rows = running ? liveScores ?? (Number.isFinite(opponentScore) ? [
    { seat: 0, self: true, score },
    { seat: 1, self: false, name: 'Best opponent', score: opponentScore },
  ] : null) : null
  const you = formatMetric(score, objective.measure)
  const seedBadge = <span className="seed-multiplier" aria-label={`${seed.name}: ${seed.production} times production`} title={`${seed.name}: ×${seed.production} production`}>×{seed.production}</span>
  const pulsedSecond = useRef(null)
  useEffect(() => {
    if (!running) { pulsedSecond.current = null; return }
    if (pulsedSecond.current === seconds) return
    pulsedSecond.current = seconds
    // Don't replay missed ticks after the device wakes or a sheet covers the game.
    if (eventHaptics && !document.hidden) playGameHaptic(getMinuteClockPulse(seconds))
  }, [running, seconds, eventHaptics])
  const balanceText = formatMoneyBalance(balance)
  const exactBits = formatCurrency(balance)
  return <>
    {prepping && onExitPrep ? <div className="round-heading">
      <PageTitle>Min It</PageTitle>
      <Button type="button" $quiet onClick={onExitPrep}>Exit countdown</Button>
    </div> : <PageTitle>Min It</PageTitle>}
    {choices && <>
    <CenteredCard $raised aria-label="Factory balance" role="group"
      style={rows ? { '--minute-balance-size': '1.25rem' } : undefined}>
      <MoneyHeroGroup>
        <MoneyHero style={rows ? { fontSize: 'var(--minute-balance-size)', lineHeight: 1.2 } : undefined}>{balanceText}</MoneyHero>
        {balanceText !== exactBits && <BitsBalance aria-label={`balance in bits: ${exactBits}`}>{exactBits}</BitsBalance>}
      </MoneyHeroGroup>
      <BytePowerSegments aria-hidden="true">
        {Array.from({ length: BITS_PER_BYTE }, (_, i) => <BytePowerSegment key={i}>
          <BytePowerSegmentFill $fraction={Math.min(1, Math.max(0, factory.balanceProgress * BITS_PER_BYTE - i))} />
        </BytePowerSegment>)}
      </BytePowerSegments>
    </CenteredCard>
    </>}
    {choices ? <Stats aria-label="Round status" data-preparing={prepping} data-competing={rows || undefined}>
      <div data-stat="clock" data-urgent={urgent || undefined}>
        {rows ? <h2>Goal: {objective.label}</h2> : <span className="stat-label">{prepping ? 'Starts in' : 'Time left'}</span>}
        <strong role="timer" aria-label={prepping ? 'Preparation countdown' : 'Time left'}>
          {prepping ? Math.ceil(prepMs / 1000) : timeText(timeLeft)}
        </strong>
        <Timer $urgent={urgent} value={prepping ? Math.min(prepMs, MINUTE_COUNTDOWN_MS) : timeLeft}
          max={prepping ? MINUTE_COUNTDOWN_MS : MINUTE_LENGTH_MS}
          aria-label={prepping ? 'Preparation time remaining' : 'Round time remaining'} />
      </div>
      <div data-stat="peak">
        {rows ? <LiveLeaderboard rows={rows} objective={objective} /> : <>
          <h2>Goal: {objective.label}</h2>
          <div className="score-line">
            <span className="score-value"><span className="stat-label">Score</span><strong>{you}</strong></span>
            {seedBadge}
          </div>
        </>}
      </div>
      <div data-stat="taps">
        <span className="tap-label"><strong>{remaining}</strong> <span>taps left</span></span>
        <TapTrack $remaining={remaining} />
      </div>
    </Stats> : <RoundGoal><div className="round-objective"><h2>Goal: {objective.label}</h2></div></RoundGoal>}
    {choices && <>
      {waiting && !prepping && <Meta role="status">Starting together…</Meta>}
      <MinuteFactory choices={choices} factory={factory} locked={prepping || waiting || timeLeft === 0} onTap={onTap} />
    </>}
  </>
}

export default function MinuteTournament({ allowFriends = false, allowPractice = false, allowBots = false, eventHaptics = false, onRoundActive, onlineAccount = null, onlineSession = null }) {
  const canonical = Boolean(onlineAccount)
  const friends = allowFriends && minuteFriendsAvailable
  const usesAttempts = friends || allowBots
  const [run, setRun] = useState(null)
  const [intro, setIntro] = useState(() => canonical ? null : readIntro())
  const [freeRun, setFreeRun] = useState(false)
  const showIntro = !canonical && (friends || allowPractice || allowBots) && intro !== 'seen' && intro !== 'played'
  const freeAvailableLegacy = !canonical && (friends || allowPractice || allowBots) && intro !== 'played'
  const saveIntro = useCallback(next => {
    setIntro(next)
    try { window.localStorage.setItem(INTRO_KEY, next) } catch { /* Local solo practice only. */ }
  }, [])
  const [elapsed, setElapsed] = useState(0)
  const [matchClock, setMatchClock] = useState(0)
  const [attempts, setAttempts] = useState(null)
  const freeAvailable = canonical ? attempts?.practiceUsed === false : freeAvailableLegacy
  const [practiceAdmitting, setPracticeAdmitting] = useState(false)
  const [match, setMatch] = useState(null)
  const [joinCode, setJoinCode] = useState('')
  const [notice, setNotice] = useState('')
  const practiceClock = useRef(null)
  const session = useRef(null)
  const resultHeading = useRef(null)
  const bankClock = useRef(null)
  const canonicalBank = useRef(null)
  const canContinue = useCallback(() => !canonical ||
    (navigator.onLine !== false && !document.hidden && Boolean(onlineSession?.scope())), [canonical, onlineSession])
  const sameScope = useCallback(startingScope => {
    if (!canContinue() || !startingScope) return false
    const current = onlineSession?.scope()
    return Boolean(current && startingScope.accountToken === current.accountToken &&
      startingScope.playerToken === current.playerToken && startingScope.writer === current.writer &&
      startingScope.writerEpoch === current.writerEpoch)
  }, [canContinue, onlineSession])
  const applyCanonicalBank = useCallback(result => {
    const minute = result?.ok ? result.status?.minute : null
    canonicalBank.current = minute ?? null
    bankClock.current = minute ? { wall: minute.observedAt, monotonic: performance.now() } : null
    setAttempts(minute ?? null)
    return minute
  }, [])
  const refreshCanonical = useCallback(async () => {
    if (!onlineAccount || !canContinue()) return applyCanonicalBank(null)
    return applyCanonicalBank(await onlineAccount.refresh())
  }, [onlineAccount, canContinue, applyCanonicalBank])
  const bankNow = useCallback(() => bankClock.current
    ? Math.round(bankClock.current.wall + performance.now() - bankClock.current.monotonic)
    : NaN, [])
  const refreshAttempts = useCallback(() => {
    const observedAt = bankNow()
    if (canonical) {
      const bank = canContinue() ? canonicalBank.current : null
      setAttempts(bank ? { ...bank, observedAt } : null)
      return bank
    }
    const bank = getMinuteAttempts(window.localStorage, observedAt)
    setAttempts(previous => bank?.nextAt === null && previous?.nextAt === null
      ? previous
      : bank && { ...bank, observedAt })
    return bank
  }, [bankNow, canonical, canContinue])
  const home = !match && !run
  const lobby = home && !showIntro
  const matchFinished = match?.phase === 'finished'
  const practiceFinished = Boolean(run?.finished)
  const frame = match?.frame
  const playingPractice = Boolean(run && !run.finished)
  const practiceStartAt = run?.startedAt
  const practiceProblem = run?.problem
  const playingMatch = match?.phase === 'play'
  const fullRound = playingPractice || playingMatch || practiceFinished || matchFinished
  useLayoutEffect(() => {
    onRoundActive?.(fullRound)
    return () => onRoundActive?.(false)
  }, [fullRound, onRoundActive])

  useEffect(() => () => { session.current?.close(); practiceClock.current = null }, [])

  useEffect(() => {
    if (!playingPractice) return undefined
    const step = () => {
      const clock = practiceClock.current
      if (!clock) return
      const stamp = readClock(clock)
      if (canonical) {
        const failPractice = () => {
          if (practiceClock.current !== clock) return
          practiceClock.current = null
          setRun(null)
          setPracticeAdmitting(false)
          setNotice('The online free round could not continue. Reconnect to check your attempts.')
          void refreshCanonical()
        }
        if (!sameScope(clock.scope)) { failPractice(); return }
        if (!clock.confirmed && stamp >= practiceStartAt) {
          if (clock.pending) return
          clock.pending = true
          setElapsed(practiceStartAt)
          setPracticeAdmitting(true)
          // The free-use receipt is spent only at the countdown boundary.
          // The board remains immutable until this exact receipt is confirmed.
          void (async () => {
            try {
              let result = await onlineAccount.spendFreePractice(clock.requestId)
              if (!result.ok && result.reason === 'commit_unconfirmed' && sameScope(clock.scope)) {
                result = await onlineAccount.spendFreePractice(clock.requestId)
              }
              if (practiceClock.current !== clock) return
              applyCanonicalBank(result)
              if (result.ok !== true || result.accepted !== true || !sameScope(clock.scope)) { failPractice(); return }
              // Retain the exact original problem and give the entire minute.
              Object.assign(clock, liveClock(), { confirmed: true, pending: false })
              setElapsed(0)
              setRun(startMinute(practiceProblem, 0))
              setPracticeAdmitting(false)
            } catch { failPractice() }
          })()
          return
        }
        if (!clock.confirmed && clock.pending) return
      } else if (clock.freePending && stamp >= practiceStartAt) {
        clock.freePending = false
        saveIntro('played')
      }
      setElapsed(stamp)
      setRun(current => advanceMinute(current, stamp))
    }
    const timer = setInterval(step, 125)
    document.addEventListener('visibilitychange', step)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', step)
    }
  }, [playingPractice, practiceStartAt, practiceProblem, saveIntro, canonical, sameScope, onlineAccount, applyCanonicalBank, refreshCanonical])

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

  const outcome = matchFinished && frame?.results ? getMinuteOutcome(frame.results, match.me) : null
  const finished = practiceFinished || (matchFinished && Boolean(frame?.results))
  useMinuteResultBuzz(finished, getMinuteResultPulse(outcome), eventHaptics)

  useEffect(() => {
    if (!usesAttempts) return undefined
    if (canonical) {
      // Periodic authority reads; monotonic interpolation is presentation
      // only and can never make a locally earned attempt spendable.
      const sync = () => { if (!document.hidden && !session.current && !practiceClock.current) void refreshCanonical() }
      sync()
      const resync = setInterval(sync, 60_000)
      document.addEventListener('visibilitychange', sync)
      return () => { clearInterval(resync); document.removeEventListener('visibilitychange', sync) }
    }
    let disposed = false
    let syncing = false
    const sync = async () => {
      if (syncing) return
      syncing = true
      try {
        const clock = await syncTime()
        if (disposed || !clock.ok) return
        bankClock.current = { wall: clock.serverNowMs, monotonic: performance.now() }
        refreshAttempts()
      } finally {
        syncing = false
      }
    }
    void sync()
    const resync = setInterval(sync, 60_000)
    const visible = () => { if (!document.hidden) void sync() }
    document.addEventListener('visibilitychange', visible)
    return () => {
      disposed = true
      clearInterval(resync)
      document.removeEventListener('visibilitychange', visible)
    }
  }, [usesAttempts, refreshAttempts, canonical, refreshCanonical])

  useEffect(() => {
    if (!usesAttempts || !lobby) return undefined
    const refresh = () => { if (!document.hidden) refreshAttempts() }
    refresh()
    const timer = setInterval(refresh, 1_000)
    return () => clearInterval(timer)
  }, [usesAttempts, lobby, refreshAttempts])

  const open = (free = false) => {
    if (free ? !freeAvailable : !allowPractice) return
    const scope = canonical ? onlineSession?.scope() : null
    if (canonical && (!free || !scope || !sameScope(scope) || !canonicalBank.current || practiceClock.current)) return
    const round = startMinute(getMinuteProblem(canonical ? canonicalBank.current.observedAt : Date.now()), MINUTE_COUNTDOWN_MS)
    practiceClock.current = canonical
      ? { ...liveClock(), scope, requestId: crypto.randomUUID(), confirmed: false, pending: false }
      : { ...liveClock(), freePending: free }
    setPracticeAdmitting(false)
    setElapsed(0)
    setFreeRun(free)
    setRun(round)
  }

  const tapPractice = id => {
    if (!practiceClock.current || (canonical && (!practiceClock.current.confirmed || !sameScope(practiceClock.current.scope)))) return
    const stamp = readClock(practiceClock.current)
    setElapsed(stamp)
    setRun(current => playMinute(current, id, stamp))
  }

  const enter = (kind, code, creator, solo = false) => {
    if ((solo ? !allowBots : !friends) || session.current) return
    setNotice('')
    const available = refreshAttempts()
    if (!available?.balance || (canonical && !canContinue())) {
      setNotice('No attempt is available right now.')
      return
    }
    const requestId = canonical ? crypto.randomUUID() : null
    const startingScope = canonical ? onlineSession?.scope() : null
    const sameRoundScope = () => sameScope(startingScope)
    const next = createMinuteSession({
      ...(canonical ? {
        canonicalFriends: !solo,
        canContinue: sameRoundScope,
        commitAttemptAsync: async matchId => {
          if (!sameRoundScope()) return false
          let result = await onlineAccount.spendMinuteAttempt(matchId, requestId)
          // Recover only the *same* uncertain debit. Never issue a new
          // admission with a different receipt identifier on retry.
          if (!result.ok && result.reason === 'commit_unconfirmed' && sameRoundScope()) {
            result = await onlineAccount.spendMinuteAttempt(matchId, requestId)
          }
          applyCanonicalBank(result)
          return result.ok === true && result.accepted === true && sameRoundScope()
        },
      } : {}),
      transport: solo ? createMinuteBotTransport() : createMinuteTransport({ canonical }), kind, code, creator, soloBots: solo ? 1 : 0, onChange: setMatch,
      commitAttempt: matchId => {
        if (canonical) return false
        const ok = spendMinuteAttempt(window.localStorage, matchId, bankNow())
        refreshAttempts()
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
    practiceClock.current = null
    setPracticeAdmitting(false)
    setRun(null)
    setNotice('')
    if (canonical) void refreshCanonical()
  }

  const exitPractice = () => {
    if (practiceClock.current && !practiceClock.current.pending && readClock(practiceClock.current) < practiceStartAt) reset()
  }

  const exitBot = () => {
    if (match?.solo && frame && Math.max(frame.hostNow, performance.timeOrigin + performance.now()) < frame.startAt) reset()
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

  const hostNow = frame ? Math.max(frame.hostNow, (matchClock || performance.timeOrigin + performance.now()) + (match.offset ?? 0)) : null
  const matchTimeLeft = match?.admissionPending ? MINUTE_LENGTH_MS : frame ? Math.max(0, Math.min(MINUTE_LENGTH_MS, frame.endAt - hostNow)) : MINUTE_LENGTH_MS
  const result = frame?.results
  const winLine = result?.winners.length
    ? result.winners.length > 1
      ? (result.winners.includes(match.me) ? 'You tied for first' : 'Tie for first')
      : result.winners.includes(match.me) ? 'You won' : `${result.rows[0]?.name} wins`
    : 'No winner'
  return (
    <RoundBoundary active={fullRound}>
    <Stage aria-label="Min It" $deck={lobby} $round={Boolean(run || (frame && match.phase !== 'error'))}>
      {home && showIntro && <MinuteIntro onPlay={() => open(true)} onSkip={() => saveIntro('seen')} />}
      {lobby && <LobbyDeck>
        <Hero $compact className="deck-hud">
          <div className="deck-heading">
            <h2>Minute to Win It</h2>
            <p className="rules"><span>60s</span><span>10 taps</span></p>
          </div>
          {usesAttempts && <AttemptBank attempts={attempts} />}
        </Hero>
        {(friends || allowBots) && <LobbyModule aria-label="Match">
          <h3><span aria-hidden="true">⚔</span> Match</h3>
          <Actions $modes={(friends ? 2 : 0) + Number(allowBots)}>
            {friends && <>
              <LobbyKey data-mode="duel" aria-label="Host a duel" variant="info" disabled={!attempts?.balance} onClick={() => enter('duel', makeMinuteCode('duel'), true)}>
                <ModeGlyph mode="duel" /><span className="key-face">Duel<small aria-hidden="true">1 vs 1</small></span>
              </LobbyKey>
              <LobbyKey data-mode="group" aria-label="Host a group" variant="smart" disabled={!attempts?.balance} onClick={() => enter('group', makeMinuteCode('group'), true)}>
                <ModeGlyph mode="group" /><span className="key-face">Group<small aria-hidden="true">2–6 players</small></span>
              </LobbyKey>
            </>}
            {allowBots && <LobbyKey data-mode="bot" aria-label="Play a bot" variant="primary" disabled={!attempts?.balance} onClick={playBot}>
              <ModeGlyph mode="bot" /><span className="key-face">Bot<small aria-hidden="true">vs CPU</small></span>
            </LobbyKey>}
          </Actions>
          {friends ? <form onSubmit={join}>
            <label htmlFor="minute-code">Friend’s room code</label>
            <Input id="minute-code" value={joinCode} onChange={e => setJoinCode(e.target.value)} maxLength={10}
              autoCorrect="off" autoCapitalize="characters" spellCheck="false" placeholder="D-XXXXXXXX" />
            <LobbyKey variant="primary" type="submit" disabled={!attempts?.balance}>Join friends</LobbyKey>
          </form> : <Meta>Friends matches need Game Center.</Meta>}
        </LobbyModule>}
        {(freeAvailable || allowPractice) && <LobbyModule $quiet aria-label="Solo">
          <h3><span aria-hidden="true">▷</span> Solo</h3>
          <Actions>
            {freeAvailable && <LobbyKey variant="primary" onClick={() => open(true)}>Play free round</LobbyKey>}
            {allowPractice && <LobbyKey variant={freeAvailable ? 'neutral' : 'primary'} onClick={() => open()}>Start practice</LobbyKey>}
          </Actions>
        </LobbyModule>}
        {!friends && !allowBots && <Meta>Practice preview. Live matches are not available in this build.</Meta>}
      </LobbyDeck>}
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
        <Button onClick={reset}>Back to Min It</Button>
      </Lobby>}
      {frame && match.phase !== 'error' && <>
        <MinuteBoard eventHaptics={eventHaptics} seed={frame.problem} balance={frame.balance} score={frame.score} objective={frame.problem.objective} remaining={frame.remaining} timeLeft={matchTimeLeft}
          choices={matchFinished ? null : frame.choices} factory={frame.factory} prepMs={match.admissionPending ? 0 : Math.max(0, frame.startAt - hostNow)} waiting={!match.attemptConfirmed || hostNow < frame.startAt}
          opponentScore={frame.opponentScore} liveScores={frame.liveScores} onTap={id => session.current?.action(id)} onExitPrep={match.solo && playingMatch && !match.admissionPending ? exitBot : undefined} />
        {canonical && match.admissionPending && <Meta role="status">{match.solo ? 'Confirming attempt…' : 'Confirming shared attempts…'}</Meta>}
        {matchFinished && result && <Lobby>
          <h3 tabIndex={-1} ref={resultHeading}>{winLine}</h3>
          <ol aria-label="Match results">{result.rows.map(row => (
            <li key={row.id}>{row.id === match.me ? 'You' : row.name}: {row.score == null ? 'Forfeit' : <span title={formatExact(row.score, frame.problem.objective)}>{formatMetric(row.score, frame.problem.objective.measure)}</span>}</li>
          ))}</ol>
          <Button $primary onClick={reset}>Back to Min It</Button>
        </Lobby>}
      </>}
      {run && <>
        <MinuteBoard eventHaptics={eventHaptics} seed={run.problem.profile} balance={run.game.resources[MONEY_ID]} score={run.score} objective={run.problem.objective} remaining={run.remaining}
          factory={getMinuteFactory(run)} prepMs={Math.max(0, run.startedAt - elapsed)}
          timeLeft={getMinuteTimeLeft(run, elapsed)} waiting={canonical && practiceAdmitting} choices={playingPractice ? getMinuteChoices(run) : null} onTap={tapPractice} onExitPrep={playingPractice && !practiceAdmitting ? exitPractice : undefined} />
        {practiceFinished && <Lobby>
          <Meta tabIndex={-1} ref={resultHeading}>Round complete</Meta>
          <p>{freeRun ? 'Free round score:' : 'Practice score:'} <strong>{formatMetric(run.score, run.problem.objective.measure)}</strong></p>
          <Button $primary onClick={reset}>Back to Min It</Button>
        </Lobby>}
      </>}
      <Meta aria-live="polite" role="status">{notice}</Meta>
    </Stage>
    </RoundBoundary>
  )
}
