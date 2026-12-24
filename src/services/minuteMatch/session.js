import { TIER_DEFINITIONS } from 'game/layers'
import { makeMinuteBot } from 'game/minuteBots'
import { MINUTE_TOURNAMENT_VERSION } from 'game/minuteTournament'
// Each instance sees its own native-scoped player IDs. Wire packets carry no
// Game Center player IDs; names come from the native roster. Match-local random
// IDs let the same result rows be recognized on every device.
import {
  advanceMinuteMatch, canStartMinuteMatch, getMinuteMatchFrame, leaveMinuteMatch, verifyMinuteResults,
  MINUTE_JOIN_LEAD_MS, minuteMatchAction, minuteSize, startMinuteMatch,
} from 'game/minuteMatch'

const WIRE_VERSION = MINUTE_TOURNAMENT_VERSION
const CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
const CODE_PATTERN = /^[DG]-[2-9A-HJ-NP-Z]{8}$/
const MAX_PACKET = 8_192
const FINAL_RETRY_MS = 10_000
const FINAL_WAIT_MS = 13_000
const LOBBY_IDLE_MS = 180_000
const TOKEN = /^[0-9a-f]{32}$/
const monotonicNow = () => performance.timeOrigin + performance.now()
const codeMatchKind = first => first === 'D' ? 'duel' : 'group'

export const makeMinuteCode = (kind, random = crypto) =>
  `${kind === 'duel' ? 'D' : 'G'}-${Array.from(random.getRandomValues(new Uint8Array(8)), byte => CODE_ALPHABET[byte & 31]).join('')}`

export const readMinuteCode = input => {
  const code = input.trim().toUpperCase()
  return CODE_PATTERN.test(code) ? { code, kind: codeMatchKind(code[0]) } : null
}

const proveRoomCode = async code => {
  const data = new TextEncoder().encode(`tens-private-minute-v${WIRE_VERSION}:${code}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
}
const token = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('')
const finite = n => typeof n === 'number' && Number.isFinite(n)
const validScore = n => Number.isFinite(n) && n >= 0

const readFrame = value => {
  if (!value || !finite(value.hostNow) || !finite(value.startAt) || value.endAt - value.startAt !== 60_000 ||
      !Number.isInteger(value.remaining) || value.remaining < 0 || value.remaining > 10 ||
      !validScore(value.balance) || !validScore(value.peak) || !validScore(value.score) || value.peak < value.balance ||
      (value.opponentScore != null && !validScore(value.opponentScore)) ||
      typeof value.problem?.id !== 'string' || typeof value.problem?.name !== 'string' ||
      !finite(value.problem?.production) || typeof value.problem?.objective?.label !== 'string' ||
      !['bytes', 'count'].includes(value.problem?.objective?.measure) || !Array.isArray(value.choices) || value.choices.length !== 10 ||
      !validScore(value.factory?.balanceProgress) || value.factory.balanceProgress > 1 ||
      !Number.isInteger(value.factory?.accelerateLevel) || value.factory.accelerateLevel < 0 ||
      !Array.isArray(value.factory?.tiers) || value.factory.tiers.length < 3 || value.factory.tiers.length > 5 ||
      value.factory.tiers.some((t, i) => t?.id !== TIER_DEFINITIONS[i].id || !validScore(t.owned) ||
        !Number.isInteger(t.levels) || t.levels < 0 || !validScore(t.progress) || t.progress > 100) ||
      value.choices.some(c => typeof c?.id !== 'string' || typeof c.label !== 'string' ||
        typeof c.description !== 'string' || !finite(c.cost) || typeof c.enabled !== 'boolean' || typeof c.affordable !== 'boolean')) return null
  const { liveScores, results } = value
  if (liveScores != null) {
    if (!Array.isArray(liveScores) || liveScores.length < 2 || liveScores.length > 6 ||
        liveScores.some(row => !Number.isInteger(row?.seat) || row.seat < 0 || row.seat > 5 ||
          typeof row.name !== 'string' || row.name.length > 48 || typeof row.self !== 'boolean' ||
          (row.score !== null && !validScore(row.score))) ||
        new Set(liveScores.map(row => row.seat)).size !== liveScores.length) return null
    const local = liveScores.filter(row => row.self)
    if (local.length !== 1 || local[0].score !== value.score) return null
  }
  if (results && (!Array.isArray(results.rows) || results.rows.length < 2 || results.rows.length > 6 ||
    !Array.isArray(results.winners) || results.winners.some(n => !TOKEN.test(n)) ||
    results.rows.some(r => !TOKEN.test(r?.id) || typeof r.name !== 'string' ||
      (r.score !== null && !validScore(r.score))))) return null
  return value
}

export const createMinuteSession = ({
  transport, kind, code, creator, soloBots = 0, onChange = () => {}, commitAttempt = () => false, now = monotonicNow, randomToken = token, computeProof = proveRoomCode,
  every = setInterval, stopEvery = clearInterval, commitAttemptAsync = null, canContinue = () => true,
}) => {
  // An acknowledged admission may move the starting time. That is safe only
  // in the local bot round; never negotiate a new clock with remote peers.
  if (commitAttemptAsync && (!creator || soloBots <= 0)) throw new Error('Online admission requires a local bot round')
  const nonce = randomToken()
  let closed = false
  let shell = { phase: 'waiting', creator, solo: soloBots > 0, attemptConfirmed: false, canAddBot: false, people: [], seats: [], ready: 0, canStart: false, frame: null, error: '', code, me: nonce, offset: null }
  let roster = null
  let peers = new Map()
  let hostId = null
  let latestFrame = null
  let round = null
  let bots = Array.from({ length: Math.max(0, Math.min(soloBots, minuteSize(kind) - 1)) }, (_, i) => makeMinuteBot(randomToken(), i))
  let seq = 0
  let attemptConfirmed = false
  let admissionPending = false
  const sentActions = new Map()
  let lastPing = null
  let bestClock = null
  let starting = false
  let timer = null
  let roomProof = null
  let lobbyDeadline = null
  let endedAt = null
  const finalAcks = new Set()

  const emit = changes => {
    if (closed) return
    shell = { ...shell, ...changes }
    onChange(shell)
  }

  const stopLoop = () => {
    if (timer !== null) stopEvery(timer)
    timer = null
  }

  const fail = error => {
    if (shell.phase === 'finished' || shell.phase === 'error') return
    stopLoop()
    emit({ phase: 'error', error })
    void Promise.resolve(transport.leave()).catch(() => {})
  }

  const send = (type, body = {}, to) => {
    if (closed) return
    const data = JSON.stringify({ v: WIRE_VERSION, type, ...body })
    if (data.length > MAX_PACKET) return
    void Promise.resolve(transport.send({ data, to })).catch(() => {})
  }

  const hello = (to, reply = false) => send('hello', { nonce, creator, reply, proof: roomProof }, to)
  const playerMap = () => new Map((roster?.players ?? []).map(p => [p.id, p.name]))
  const currentPeers = () => [...peers.entries()].filter(([id]) => playerMap().has(id))
  const readyPeers = () => currentPeers().filter(([, p]) => p.ready)
  const everyoneReady = () => roster && canStartMinuteMatch(kind, roster.players.length + bots.length + 1) && readyPeers().length === roster.players.length

  const showLobby = () => {
    if (round || shell.frame || shell.phase === 'error') return
    const seats = [
      { name: roster?.localName || 'You', bot: false, self: true, ready: true },
      ...[...playerMap().entries()].map(([id, name]) => ({ name, bot: false, ready: Boolean(peers.get(id)?.ready) })),
      ...bots.map(bot => ({ name: bot.name, bot: true, ready: true })),
    ]
    const people = seats.map(seat => seat.name)
    emit({ people, seats, ready: creator ? 1 + readyPeers().length + bots.length : 1, canStart: creator && everyoneReady() && !starting,
      canAddBot: creator && kind === 'group' && !!roster && people.length < minuteSize(kind) && !starting })
  }

  const addBot = () => {
    if (!shell.canAddBot || closed || round || starting) return
    bots = [...bots, makeMinuteBot(randomToken(), bots.length)]
    showLobby()
  }

  const displayFrame = (frame, offset) => {
    latestFrame = frame
    emit({ phase: frame.results ? 'finished' : 'play', frame, offset, attemptConfirmed })
  }

  const admissionAllowed = () => {
    try { return canContinue() === true } catch { return false }
  }

  const confirmBotAdmission = () => {
    if (admissionPending) return
    admissionPending = true
    emit({ admissionPending: true })
    const original = round
    Promise.resolve().then(() => {
      if (closed || shell.phase === 'error' || !admissionAllowed()) return false
      return commitAttemptAsync(original.problem.id)
    }).then(accepted => {
      if (closed || shell.phase === 'error') return
      if (accepted !== true || !admissionAllowed() || roster?.players.length !== 0) {
        fail('The online attempt could not be confirmed. Reconnect before starting another round.')
        return
      }
      // No simulation/tap precedes this acknowledgement. Rebuild the exact
      // same seed with a full sixty seconds from the confirmed start.
      round = startMinuteMatch({ kind, seed: original.seed, startAt: now(), players: [...original.players.values()] })
      attemptConfirmed = true
      admissionPending = false
      emit({ admissionPending: false })
      publish()
    }).catch(() => fail('The online attempt could not be confirmed. Reconnect before starting another round.'))
  }

  const publish = () => {
    if (!admissionAllowed()) {
      fail('Online progress is unavailable. This round has no result.')
      return
    }
    const hostNow = now()
    if (hostNow >= round.startAt && !attemptConfirmed) {
      const remainingSeats = [...round.players.values()].filter(player => !player.left).length
      if (!canStartMinuteMatch(kind, remainingSeats)) {
        fail('Not enough players reached the shared start. No attempt was used.')
        return
      }
      if (commitAttemptAsync) {
        if (roster?.players.length !== 0) {
          fail('Online bot rounds cannot include remote players.')
          return
        }
        confirmBotAdmission()
        return
      }
      if (hostNow >= round.endAt || commitAttempt(round.problem.id) !== true) {
        fail('No attempt could be used. This match won’t start.')
        return
      }
      attemptConfirmed = true
    }
    round = advanceMinuteMatch(round, hostNow)
    const self = getMinuteMatchFrame(round, nonce, hostNow)
    displayFrame(self, 0)
    for (const [id, peer] of currentPeers()) {
      const frame = getMinuteMatchFrame(round, peer.nonce, hostNow)
      if (frame && (!round.finished || !finalAcks.has(peer.nonce))) send('frame', { frame }, id)
    }
    if (round.finished) {
      endedAt ??= hostNow
      const awaiting = currentPeers().some(([, peer]) => round.players.has(peer.nonce) && !finalAcks.has(peer.nonce))
      if (!awaiting || hostNow - endedAt >= FINAL_RETRY_MS) stopLoop()
    }
  }

  const start = async () => {
    if (!creator || closed || starting || round || !everyoneReady()) return
    starting = true
    const members = readyPeers().map(([id, p]) => ({ id: p.nonce, name: playerMap().get(id) }))
    const membersAt = members.map(p => p.id).sort().join('|')
    showLobby()
    try {
      const sealed = await transport.seal()
      if (closed) return
      if (!sealed || !Array.isArray(sealed.players)) {
        fail('Game Center couldn’t confirm who was in the room.')
        return
      }
      if (commitAttemptAsync && sealed.players.length !== 0) { fail('Online bot rounds cannot include remote players.'); return }
      onRoster(sealed)
      const readyNow = readyPeers().map(([, p]) => p.nonce).sort().join('|')
      if (!everyoneReady() || readyNow !== membersAt) {
        fail('The room changed before the round. Share a new code to try again.')
        return
      }
      round = startMinuteMatch({
        kind, seed: randomToken(), startAt: now() + MINUTE_JOIN_LEAD_MS,
        players: [{ id: nonce, name: roster.localName || 'Host' }, ...members, ...bots],
      })
      if (!round) {
        fail('Game Center couldn’t lock this room.')
        return
      }
      publish()
    } catch {
      fail('Game Center couldn’t start the match.')
    } finally {
      starting = false
      if (!round) showLobby()
    }
  }

  const pingHost = () => {
    if (!hostId || bestClock || lastPing && now() - lastPing.sent < 500) return
    lastPing = { nonce: randomToken(), sent: now() }
    send('ping', { nonce: lastPing.nonce }, hostId)
  }

  const checkHosts = () => {
    const candidates = currentPeers().filter(([, p]) => p.creator)
    if (candidates.length > (creator ? 0 : 1)) {
      fail('This code has more than one host. Create a new code.')
      return
    }
    if (!creator && candidates.length) {
      hostId = candidates[0][0]
      pingHost()
    }
  }

  const onRoster = next => {
    if (closed || shell.phase === 'finished' || shell.phase === 'error' || !next?.localPlayerId || !Array.isArray(next.players)) return
    if (commitAttemptAsync && next.players.length !== 0) {
      fail('Online bot rounds cannot include remote players.')
      return
    }
    const previous = roster
    roster = next
    if (!round) bots = bots.slice(0, Math.max(0, minuteSize(kind) - 1 - next.players.length))
    const current = playerMap()
    if (!previous || previous.players.length !== next.players.length ||
      next.players.some(player => !previous.players.some(prior => prior.id === player.id))) lobbyDeadline = now() + LOBBY_IDLE_MS
    for (const [id, p] of peers) {
      if (!current.has(id)) {
        peers.delete(id)
        if (round) round = leaveMinuteMatch(round, p.nonce)
      }
    }
    if (!creator && hostId && !current.has(hostId)) {
      fail('The host disconnected. This round has no result.')
      return
    }
    for (const id of current.keys()) if (!previous?.players.some(p => p.id === id) || !peers.has(id)) hello(id)
    showLobby()
  }

  const onPacket = ({ from, data } = {}) => {
    if (closed || shell.phase === 'error' || typeof data !== 'string' || data.length > MAX_PACKET) return
    if (!playerMap().has(from)) return
    let msg
    try { msg = JSON.parse(data) } catch { return }
    if (!msg || msg.v !== WIRE_VERSION || (shell.phase === 'finished' && msg.type !== (creator ? 'finished-ack' : 'frame'))) return
    if (msg.type === 'hello') {
      if (!roomProof || msg.proof !== roomProof || round || shell.frame || typeof msg.creator !== 'boolean' || !TOKEN.test(msg.nonce) || msg.nonce === nonce ||
          [...peers.entries()].some(([id, p]) => id !== from && p.nonce === msg.nonce)) return
      const known = peers.get(from)
      if (known && (known.nonce !== msg.nonce || known.creator !== msg.creator)) return
      if (!known) {
        peers.set(from, { nonce: msg.nonce, creator: msg.creator, ready: false })
      }
      if (!msg.reply) hello(from, true) // A previously lost hello must not stall a ready room.
      checkHosts()
      showLobby()
      return
    }
    const peer = peers.get(from)
    if (!peer) return
    if (creator) {
      if (round?.finished && msg.type === 'finished-ack' && msg.problem === round.problem.id) {
        finalAcks.add(peer.nonce)
        return
      }
      if (msg.type === 'ping' && TOKEN.test(msg.nonce)) send('pong', { nonce: msg.nonce, time: now() }, from)
      if (msg.type === 'ready' && !round && !peer.creator) {
        if (!peer.ready) lobbyDeadline = now() + LOBBY_IDLE_MS
        peer.ready = true
        showLobby()
        if (kind === 'duel') void start()
      }
      if (msg.type === 'tap' && round) round = minuteMatchAction(round, peer.nonce, msg, now())
      return
    }
    if (from !== hostId || !peer.creator) return
    if (msg.type === 'pong' && lastPing && msg.nonce === lastPing.nonce && finite(msg.time)) {
      const received = now()
      const roundTrip = received - lastPing.sent
      if (roundTrip >= 0 && roundTrip <= 2_000) {
        bestClock = msg.time - (lastPing.sent + received) / 2
        send('ready', {}, hostId)
      }
    }
    if (msg.type === 'frame' && bestClock !== null) {
      const frame = readFrame(msg.frame)
      if (!frame || (latestFrame && (latestFrame.startAt !== frame.startAt || latestFrame.problem.id !== frame.problem.id ||
          latestFrame.hostNow > frame.hostNow || latestFrame.peak > frame.peak || latestFrame.score > frame.score || latestFrame.remaining < frame.remaining))) return
      if (frame.results) {
        if (latestFrame?.results) {
          send('finished-ack', { problem: latestFrame.problem.id }, hostId)
          return
        }
        if (!verifyMinuteResults(frame.results, frame.problem.id, nonce, sentActions)) {
          fail('The final scores couldn’t be verified.')
          return
        }
      }
      if (!attemptConfirmed && frame.hostNow >= frame.startAt) {
        if (frame.results || now() + bestClock >= frame.endAt || commitAttempt(frame.problem.id) !== true) {
          fail('No attempt could be used. You did not enter this match.')
          return
        }
        attemptConfirmed = true
      }
      if (!latestFrame) void Promise.resolve(transport.seal()).catch(() => {})
      displayFrame(frame, bestClock)
      if (frame.results) {
        send('finished-ack', { problem: frame.problem.id }, hostId)
        stopLoop()
      }
    }
  }

  const tick = () => {
    if (closed || shell.phase === 'error') return
    if (!admissionAllowed()) {
      fail('Online progress is unavailable. This round has no result.')
      return
    }
    if (round) publish()
    else if (latestFrame && !latestFrame.results && bestClock !== null && now() + bestClock > latestFrame.endAt + FINAL_WAIT_MS) {
      fail('The final result didn’t arrive from the host.')
    } else if (!shell.frame) {
      if (lobbyDeadline !== null && now() >= lobbyDeadline) {
        fail('This room waited too long to start. Share a new code to try again.')
        return
      }
      for (const id of playerMap().keys()) if (!peers.has(id)) hello(id)
      pingHost()
      // If earlier handshake arrived before the host's roster callback, repeat harmless readiness until start.
      if (!creator && bestClock !== null && hostId) send('ready', {}, hostId)
    }
  }

  const action = id => {
    if (closed || !admissionAllowed() || shell.phase !== 'play' || !attemptConfirmed || !shell.frame?.choices.some(c => c.id === id && c.enabled && c.affordable)) return
    const time = now()
    const refereeTime = time + (creator ? 0 : bestClock ?? 0)
    if (refereeTime < shell.frame.startAt || refereeTime >= shell.frame.endAt) return
    if (creator && round) round = minuteMatchAction(round, nonce, { id, seq: ++seq }, time)
    else if (hostId && seq < 1_000) {
      sentActions.set(++seq, id)
      send('tap', { id, seq }, hostId)
    }
  }

  const connect = async () => {
    emit({})
    try {
      roomProof = await computeProof(code)
      if (closed) return
      const present = await transport.connect({
        kind, partyCode: code, onRoster, onPacket,
        onFailure: () => fail('The Game Center match disconnected.'),
      })
      if (closed) return
      onRoster(present)
      if (shell.phase !== 'error') timer = every(tick, 250)
      if (soloBots > 0) void start()
    } catch {
      fail('Couldn’t connect to Game Center. Try the code again.')
    }
  }

  const close = () => {
    closed = true
    stopLoop()
    void Promise.resolve(transport.leave()).catch(() => {})
  }
  return { connect, close, action, start, addBot }
}
