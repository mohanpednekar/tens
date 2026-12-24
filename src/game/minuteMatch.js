import { advanceMinuteBot, startMinuteBot } from './minuteBots'
// Transport-independent match referee. Only the elected host runs this state.
// A peer submits an action ID, never a time, a balance, or a number of taps used.
import {
  MINUTE_COUNTDOWN_MS, advanceMinute, getMinuteChoices, getMinuteFactory, getMinuteScore, getMinuteMatchProblem,
  MINUTE_LENGTH_MS, MINUTE_TAPS, playMinute, startMinute,
} from './minuteTournament'
import { MONEY_ID } from './layers'

export const MINUTE_JOIN_LEAD_MS = MINUTE_COUNTDOWN_MS
export const MINUTE_MAX_GROUP = 6

export const minuteSize = kind => kind === 'duel' ? 2 : MINUTE_MAX_GROUP
export const canStartMinuteMatch = (kind, count) =>
  (kind === 'duel' || kind === 'group') && Number.isInteger(count) && count >= 2 && count <= minuteSize(kind)

export const electMinuteHost = players => [...players]
  .sort((a, b) => Number(Boolean(b.creator)) - Number(Boolean(a.creator)) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))[0]?.id ?? null

export const startMinuteMatch = ({ kind, seed, startAt, players }) => {
  if (!canStartMinuteMatch(kind, players.length) || new Set(players.map(p => p.id)).size !== players.length) return null
  const problem = getMinuteMatchProblem(seed)
  return {
    kind, seed, problem, startAt, endAt: startAt + MINUTE_LENGTH_MS, finished: false,
    players: new Map(players.map(({ id, name, bot = false, botStyle = 0 }) => [id, { id, name, bot, botState: bot ? startMinuteBot(botStyle) : null, accepted: 0, seq: 0, actions: [], left: false, run: startMinute(problem, startAt) }])),
  }
}

export const advanceMinuteMatch = (match, now) => {
  if (match.finished || now < match.startAt) return match
  const finished = now >= match.endAt
  const players = new Map()
  for (const [id, player] of match.players) {
    players.set(id, player.left ? player : player.bot ? advanceMinuteBot(player, now) : { ...player, run: advanceMinute(player.run, now) })
  }
  return { ...match, players, finished }
}

export const minuteMatchAction = (match, from, command, now) => {
  const player = match.players.get(from)
  if (!player || player.left || player.bot || match.finished || now < match.startAt || now >= match.endAt ||
      !Number.isSafeInteger(command?.seq) || command.seq <= player.seq || command.seq > 1_000 || typeof command?.id !== 'string') return match
  const at = Math.floor(now - match.startAt)
  const run = playMinute(player.run, command.id, match.startAt + at)
  const accepted = MINUTE_TAPS - run.remaining
  const actions = accepted > player.accepted ? [...player.actions, { id: command.id, seq: command.seq, at }] : player.actions
  const players = new Map(match.players)
  players.set(from, { ...player, run, seq: command.seq, accepted, actions })
  return { ...match, players }
}

export const leaveMinuteMatch = (match, id) => {
  const player = match.players.get(id)
  if (match.finished || !player || player.left) return match
  return { ...match, players: new Map(match.players).set(id, { ...player, left: true }) }
}

export const getMinuteResults = match => {
  if (!match.finished) return null
  const rows = [...match.players.values()].map(p => ({
    id: p.id, name: p.name, bot: p.bot, score: p.left ? null : getMinuteScore(p.run), left: p.left, actions: p.actions,
  })).sort((a, b) => (b.score ?? -1) - (a.score ?? -1))
  const finishers = rows.filter(row => row.score != null)
  const high = finishers[0]?.score
  const winners = finishers.length >= 2 ? finishers.filter(row => row.score === high).map(row => row.id) : []
  return { seed: match.seed, rows, winners }
}

// Replay each legal action on the shared seed before displaying a
// result. This catches inconsistent scores; it is not a server-certified result.
export const verifyMinuteResults = (result, problemId, localNonce, sentActions) => {
  if (!result || !/^[0-9a-f]{32}$/.test(result.seed) || !Array.isArray(result.rows) || !Array.isArray(result.winners) || result.rows.length < 2 || result.rows.length > 6 ||
      new Set(result.rows.map(row => row.id)).size !== result.rows.length || !result.rows.some(row => row.id === localNonce)) return false
  const problem = getMinuteMatchProblem(result.seed)
  if (problem.id !== problemId) return false
  let high = -1
  for (const row of result.rows) {
    if (!Array.isArray(row.actions) || row.actions.length > MINUTE_TAPS || typeof row.left !== 'boolean') return false
    if (row.left) {
      if (row.score !== null) return false
      continue
    }
    let run = startMinute(problem, 0)
    let lastAt = -1
    let lastSeq = 0
    for (const a of row.actions) {
      if (!Number.isInteger(a?.at) || a.at < 0 || a.at < lastAt || a.at >= MINUTE_LENGTH_MS ||
        !Number.isSafeInteger(a.seq) || a.seq <= lastSeq || (row.id === localNonce && sentActions.get(a.seq) !== a.id)) return false
      const next = playMinute(run, a.id, a.at)
      if (next.remaining !== run.remaining - 1) return false
      run = next
      lastAt = a.at
      lastSeq = a.seq
    }
    const score = getMinuteScore(advanceMinute(run, MINUTE_LENGTH_MS))
    if (score === null || row.score !== score) return false
    high = Math.max(high, score)
  }
  const finishers = result.rows.filter(row => row.score != null)
  const winners = finishers.length >= 2 ? finishers.filter(row => row.score === high).map(row => row.id).sort() : []
  return JSON.stringify(winners) === JSON.stringify([...result.winners].sort())
}

export const getMinuteMatchFrame = (match, to, now) => {
  const player = match.players.get(to)
  if (!player) return null
  let opponentScore = null
  let liveScores = null
  if (!match.finished && now >= match.startAt) {
    liveScores = [...match.players.values()].map((entry, seat) => {
      const active = !entry.left && Number.isFinite(entry.run.score) && entry.run.score >= 0
      if (entry.id !== to && active) opponentScore = Math.max(opponentScore ?? 0, entry.run.score)
      return { seat, name: String(entry.name ?? '').slice(0, 48), self: entry.id === to, score: active ? entry.run.score : null }
    })
  }
  return {
    hostNow: now,
    startAt: match.startAt,
    endAt: match.endAt,
    remaining: player.run.remaining,
    balance: player.run.game.resources[MONEY_ID],
    peak: player.run.peak,
    score: player.run.score,
    opponentScore, // Legacy receivers still use the best opponent only.
    liveScores,
    problem: { id: match.problem.id, name: match.problem.profile.name, production: match.problem.profile.production, objective: match.problem.objective, resets: match.problem.profile.resets, overclock: match.problem.profile.overclock },
    choices: getMinuteChoices(player.run),
    factory: getMinuteFactory(player.run),
    results: match.finished ? getMinuteResults(match) : null,
  }
}
