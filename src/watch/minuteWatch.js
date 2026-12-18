// Apple Watch facade for Min It. The watch app drives these pure functions with
// its own monotonic clock (milliseconds since the session began) and renders
// the plain frames they return. It never sees engine state, so the watch plays
// by exactly the same seeded rules, bots and scoring as the phone.
import {
  advanceMinute, getMinuteChoices, getMinuteClockPulse, getMinuteFactory, getMinuteOutcome, getMinuteResultPulse, getMinuteProblem, getMinuteTimeLeft,
  MINUTE_COUNTDOWN_MS, MINUTE_LENGTH_MS, MINUTE_TAPS, playMinute, startMinute,
} from '../game/minuteTournament.js'
import { advanceMinuteMatch, getMinuteMatchFrame, getMinuteResults, minuteMatchAction, startMinuteMatch } from '../game/minuteMatch.js'
import { makeMinuteBot } from '../game/minuteBots.js'
import { formatAmount, formatBitsInNearestUnit, formatMoneyBalance } from '../game/engine.js'
import { MONEY_ID, TIER_DEFINITIONS } from '../game/layers.js'

export const WATCH_MINUTE_API_VERSION = 1
const SELF = 'watch-local'
const BOT = 'watch-bot'
const SEED = /^[0-9a-f]{32}$/

const metric = (value, measure) => measure === 'bytes' ? formatBitsInNearestUnit(value) : formatAmount(value)
const price = choice => choice.costUnit ? `${formatAmount(choice.cost)} ${choice.costUnit}` : formatBitsInNearestUnit(choice.cost)
const clock = ms => {
  const seconds = Math.ceil(Math.max(0, ms) / 1_000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
const time = t => {
  if (!Number.isFinite(t) || t < 0) throw new RangeError('Watch time must be a non-negative number of milliseconds')
  return Math.floor(t)
}

// mode 'free': today's practice seed, the one free solo round per installation.
// mode 'bot': a seeded duel against one labelled bot, as the phone's bot duel.
export const startWatchMinute = ({ mode, wallMs, seed } = {}) => {
  if (mode === 'free') {
    if (!Number.isFinite(wallMs)) throw new RangeError('A free round needs the wall clock for its daily seed')
    return { mode, run: startMinute(getMinuteProblem(wallMs), MINUTE_COUNTDOWN_MS) }
  }
  if (mode === 'bot') {
    if (!SEED.test(seed ?? '')) throw new RangeError('A bot duel needs a 32-digit hex seed')
    // The phone's solo bot duel always seats its one bot first.
    const bot = makeMinuteBot(BOT, 0)
    const match = startMinuteMatch({
      kind: 'duel', seed, startAt: MINUTE_COUNTDOWN_MS,
      players: [{ id: SELF, name: 'You' }, bot],
    })
    return { mode, match, matchId: match.problem.id }
  }
  throw new RangeError(`Unknown watch Min It mode: ${mode}`)
}

export const advanceWatchMinute = (session, t) => {
  const now = time(t)
  return session.mode === 'free'
    ? { ...session, run: advanceMinute(session.run, now) }
    : { ...session, match: advanceMinuteMatch(session.match, now) }
}

export const tapWatchMinute = (session, id, t) => {
  const now = time(t)
  if (session.mode === 'free') return { ...session, run: playMinute(session.run, id, now) }
  const advanced = advanceMinuteMatch(session.match, now)
  // The referee records every sequence number it sees, accepted or not.
  const seq = advanced.players.get(SELF).seq + 1
  return { ...session, match: minuteMatchAction(advanced, SELF, { id, seq }, now) }
}

const view = ({ problem, choices, factory, balance, score, remaining, timeLeft, prep }) => ({
  phase: prep > 0 ? 'prep' : timeLeft > 0 ? 'play' : 'done',
  prepSeconds: Math.ceil(prep / 1_000),
  timeLeftMs: timeLeft,
  clock: clock(timeLeft),
  urgent: prep <= 0 && timeLeft > 0 && timeLeft <= 10_000,
  // The phone's clock haptic for this second: 'tap', 'light', 'medium' or null.
  clockSecond: Math.ceil(timeLeft / 1_000),
  pulse: prep > 0 ? null : getMinuteClockPulse(Math.ceil(timeLeft / 1_000)),
  goal: problem.objective.label,
  seedName: problem.profile.name,
  production: problem.profile.production,
  score,
  scoreText: metric(score, problem.objective.measure),
  balanceText: formatMoneyBalance(balance),
  tapsLeft: remaining,
  taps: MINUTE_TAPS,
  accelerateLevel: factory.accelerateLevel,
  tiers: factory.tiers.map((row, i) => ({ id: row.id, symbol: TIER_DEFINITIONS[i].symbol, owned: formatAmount(row.owned), levels: row.levels, progress: row.progress })),
  choices: choices.map(choice => ({
    id: choice.id, label: choice.label, price: price(choice),
    enabled: prep <= 0 && timeLeft > 0 && choice.enabled && choice.affordable,
  })),
})

export const getWatchMinuteFrame = (session, t) => {
  const now = time(t)
  if (session.mode === 'free') {
    const run = advanceMinute(session.run, now)
    const frame = view({
      problem: run.problem, choices: getMinuteChoices(run), factory: getMinuteFactory(run),
      balance: run.game.resources[MONEY_ID], score: run.score, remaining: run.remaining,
      timeLeft: getMinuteTimeLeft(run, now), prep: run.startedAt - now,
    })
    return { ...frame, mode: 'free', bot: null, result: run.finished ? { score: run.score, scoreText: frame.scoreText, outcome: null, pulse: getMinuteResultPulse(null) } : null }
  }
  const match = advanceMinuteMatch(session.match, now)
  const own = getMinuteMatchFrame(match, SELF, now)
  const bot = match.players.get(BOT)
  const problem = match.problem
  const timeLeft = Math.max(0, Math.min(MINUTE_LENGTH_MS, match.endAt - now))
  const frame = view({
    problem, choices: own.choices, factory: own.factory, balance: own.balance, score: own.score,
    remaining: own.remaining, timeLeft, prep: match.startAt - now,
  })
  const results = match.finished ? getMinuteResults(match) : null
  // The phone's rule: not among the winners is a loss, a shared first place a tie.
  // 'none' (no winner) can't happen against the bot, which always finishes.
  const outcome = results && getMinuteOutcome(results, SELF)
  return {
    ...frame, mode: 'bot', matchId: session.matchId,
    bot: { name: bot.name, score: bot.run.score, scoreText: metric(bot.run.score, problem.objective.measure) },
    result: results ? { score: own.score, scoreText: frame.scoreText, outcome: outcome === 'none' ? null : outcome, pulse: getMinuteResultPulse(outcome) } : null,
  }
}
