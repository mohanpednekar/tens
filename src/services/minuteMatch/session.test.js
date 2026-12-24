import { expect, test } from 'vitest'
import { hash } from 'node:crypto'
import { createMinuteSession, makeMinuteCode, readMinuteCode } from './session'

const roomNames = ['Mohan', 'Asha', 'Dev', 'Ira', 'Eli', 'Fay']
const flush = async packets => {
  for (let tries = 0; tries < 20; tries++) {
    await Promise.resolve()
    if (packets.length === 0) continue
    for (const dispatch of packets.splice(0)) dispatch()
  }
}

const room = (kind, count, { dropInitialHello = false, dropFinal = 0, changeRosterAtSeal = false, differentGuestCode = false, canonical = false, legacyGuest = false, dropGoReady = false } = {}) => {
  const roster = roomNames.slice(0, count)
  let time = 10_000
  let nextToken = 0
  const entries = new Map()
  const pending = []
  const removed = new Set()
  const ran = new Map()
  const code = kind === 'duel' ? 'D-ABCDEFGH' : 'G-ABCDEFGH'
  const packetLog = []
  const userIdForViewer = (name, viewer) => `${name}-native-only-for-${viewer}`
  const getRoster = listener => ({
    localPlayerId: `self-of-${listener}`, localName: listener,
    players: roster.filter(name => name !== listener && !removed.has(name)).map(name => ({ id: userIdForViewer(name, listener), name })),
  })
  for (const [index, name] of roster.entries()) {
    const e = { seals: 0, attemptsSpent: [], online: true, legacySpends: 0 }
    const personalCode = differentGuestCode && index !== 0 ? 'D-23456789' : code
    const transport = {
      connect: async ({ partyCode, onRoster, onPacket, onFailure }) => {
        expect(partyCode).toBe(personalCode)
        Object.assign(e, { onRoster, onPacket, onFailure })
        return getRoster(name)
      },
      seal: async () => {
        e.seals++
        const ack = getRoster(name)
        if (changeRosterAtSeal && name === 'Mohan') ack.players.push({ id: 'late-id', name: 'Late friend' })
        return ack
      },
      send: async ({ data, to }) => {
        const msg = JSON.parse(data)
        packetLog.push([name, msg.type, data])
        if (name === 'Mohan' && msg.type === 'frame' && msg.frame.results && dropFinal > 0) {
          dropFinal--
          throw new Error('network did not accept terminal frame')
        }
        if (dropGoReady && msg.type === 'go-ready') return
        if (dropInitialHello && name === 'Mohan' && msg.type === 'hello') {
          dropInitialHello = false
          return
        }
        for (const other of roster) {
          if (other === name || removed.has(other) || to && to !== userIdForViewer(other, name)) continue
          pending.push(() => entries.get(other).onPacket?.({ data, from: userIdForViewer(name, other) }))
        }
      },
      leave: async () => {},
    }
    e.session = createMinuteSession({
      transport, creator: index === 0, kind, code: personalCode,
      ...(canonical && !(legacyGuest && index !== 0) ? {
        canonicalFriends: true,
        commitAttemptAsync: id => {
          e.attemptsSpent.push(id)
          return new Promise(resolve => { e.ack = resolve })
        },
        canContinue: () => e.online,
      } : {}),
      commitAttempt: id => { e.legacySpends++; e.attemptsSpent.push(id); return true }, computeProof: async value => hash('sha256', value),
      onChange: state => { e.state = state },
      now: () => time + 70_000 * index,
      randomToken: () => (++nextToken).toString(16).padStart(32, '0'),
      every: callback => { ran.set(name, callback); return name },
      stopEvery: id => ran.delete(id),
    })
    entries.set(name, e)
  }
  return {
    entries, packetLog,
    start: async () => { await Promise.all([...entries.values()].map(e => e.session.connect())); await flush(pending) },
    advance: async ms => { time += ms; for (const callback of ran.values()) callback(); await flush(pending) },
    flush: () => flush(pending),
    acknowledge: async (name, accepted) => { entries.get(name).ack?.(accepted); await flush(pending) },
    remove: async name => {
      removed.add(name)
      entries.get(name).session.close()
      for (const viewer of roster) if (viewer !== name) entries.get(viewer).onRoster(getRoster(viewer))
      await flush(pending)
    },
  }
}

test('only invite codes exist, and a duel auto-starts once both peers are ready', async () => {
  expect(readMinuteCode('d-abcdefgh')).toEqual({ code: 'D-ABCDEFGH', kind: 'duel' })
  expect(readMinuteCode('OPEN')).toBeNull()
  expect(readMinuteCode(makeMinuteCode('group'))?.kind).toBe('group')
  const r = room('duel', 2, { dropInitialHello: true })
  await r.start()
  await r.advance(500)
  const host = r.entries.get('Mohan'), friend = r.entries.get('Asha')
  expect(host.state.frame.startAt).toEqual(friend.state.frame.startAt)
  expect(host.state.frame.problem).toEqual(friend.state.frame.problem)
  expect(host.state.frame.hostNow).toBeLessThan(host.state.frame.startAt)
  expect(host.attemptsSpent).toEqual([])
  expect(friend.attemptsSpent).toEqual([])
  friend.session.action('accelerate')
  await r.flush()
  expect(friend.state.frame.remaining).toBe(10)
  expect(r.packetLog.every(([, , packet]) => !packet.includes('-native-only-for-') && !packet.includes('self-of-'))).toBe(true)
  await r.advance(10_250)
  friend.session.action('accelerate') // real session action from the guest, not a submitted score
  await r.flush()
  await r.advance(250)
  expect(friend.state.frame.remaining).toBe(9)
  expect(host.state.frame.remaining).toBe(10)
  expect(host.state.frame.opponentScore).toBe(friend.state.frame.score)
  expect(friend.state.frame.opponentScore).toBe(host.state.frame.score)
  expect(friend.state.frame.liveScores).toHaveLength(2)
  expect(friend.state.frame.liveScores.find(row => row.self)).toMatchObject({ name: 'Asha', score: friend.state.frame.score })
  expect(friend.state.frame.liveScores.find(row => !row.self)).toMatchObject({ name: 'Mohan', score: host.state.frame.score })
  await r.advance(60_000)
  expect(host.state.frame.results).toEqual(friend.state.frame.results)
  expect(host.state.phase).toBe('finished')
  expect(host.seals).toBe(1)
  expect(host.attemptsSpent).toEqual([host.state.frame.problem.id])
  expect(friend.attemptsSpent).toEqual(host.attemptsSpent)
})

test('a group waits for its creator and safely locks six players', async () => {
  const r = room('group', 6)
  await r.start()
  await r.advance(500)
  const host = r.entries.get('Mohan')
  expect(host.state.canStart).toBe(true)
  expect(host.state.frame).toBeNull()
  expect([...r.entries.values()].every(entry => entry.attemptsSpent.length === 0)).toBe(true)
  await r.entries.get('Asha').session.start()
  await r.flush()
  expect(host.state.frame).toBeNull()
  await host.session.start()
  await r.flush()
  const round = host.state.frame
  for (const e of r.entries.values()) {
    expect(e.state.frame.startAt).toBe(round.startAt)
    expect(e.state.frame.problem.id).toBe(round.problem.id)
  }
  await r.advance(10_250)
  await r.remove('Asha')
  await r.advance(250)
  expect(host.state.frame.liveScores).toHaveLength(6)
  expect(host.state.frame.liveScores.find(row => row.name === 'Asha').score).toBeNull()
  await r.advance(62_000)
  expect(host.state.frame.results.rows.find(row => row.name === 'Asha')).toMatchObject({ left: true, score: null })
  expect(host.state.frame.results.winners).toHaveLength(5)
})

test('a host disconnection voids the unfinished match', async () => {
  const r = room('duel', 2)
  await r.start()
  await r.advance(10_500)
  await r.remove('Mohan')
  expect(r.entries.get('Asha').state).toMatchObject({ phase: 'error', error: 'The host disconnected. This round has no result.' })
})

test('a late native admission during seal aborts instead of stranding the new friend', async () => {
  const r = room('group', 2, { changeRosterAtSeal: true })
  await r.start()
  await r.advance(500)
  const host = r.entries.get('Mohan')
  expect(host.state.canStart).toBe(true)
  await host.session.start()
  await r.flush()
  expect(host.state).toMatchObject({ phase: 'error', frame: null })
  expect(r.packetLog.some(([, type]) => type === 'frame')).toBe(false)
})

test('lost first final frame retries; a subsequent native error cannot erase the accepted results', async () => {
  const r = room('duel', 2, { dropFinal: 1 })
  await r.start()
  await r.advance(10_500)
  await r.advance(62_000)
  const host = r.entries.get('Mohan'), friend = r.entries.get('Asha')
  expect(host.state.phase).toBe('finished')
  expect(friend.state.phase).toBe('play')
  await r.advance(250)
  expect(friend.state.frame.results).toEqual(host.state.frame.results)
  friend.onFailure()
  expect(friend.state.phase).toBe('finished')
  expect(friend.state.frame.results).toEqual(host.state.frame.results)
})

test('peers with different codes do not enter even if the transport puts them in one room', async () => {
  const r = room('duel', 2, { differentGuestCode: true })
  await r.start()
  await r.advance(11_000)
  expect(r.entries.get('Mohan').state.frame).toBeNull()
  expect(r.entries.get('Asha').state.frame).toBeNull()
  expect(r.packetLog.every(([, , packet]) => !packet.includes('D-ABCDEFGH') && !packet.includes('D-23456789'))).toBe(true)
})

test('when a locked lobby disconnects during the shared countdown, no device spends an attempt', async () => {
  const r = room('duel', 2)
  await r.start()
  await r.advance(100)
  const host = r.entries.get('Mohan'), guest = r.entries.get('Asha')
  expect(host.state.frame.hostNow).toBeLessThan(host.state.frame.startAt)
  expect(guest.state.frame.startAt).toEqual(host.state.frame.startAt)
  await r.remove('Mohan')
  await r.advance(60_000)
  expect(host.attemptsSpent).toEqual([])
  expect(guest.attemptsSpent).toEqual([])
  expect(guest.state.phase).toBe('error')
})

test('a local bot duel starts together, spends once, and compares only legal engine scores', async () => {
  let time = 10_000
  let tick
  let state
  const spent = []
  let marker = 0
  const roster = { localPlayerId: 'bot-local', localName: 'You', players: [] }
  const session = createMinuteSession({
    transport: { connect: async () => roster, seal: async () => roster, send: async () => {}, leave: async () => {} },
    creator: true, kind: 'duel', code: 'D-ABCDEFGH', soloBots: 1,
    now: () => time, randomToken: () => (++marker).toString(16).padStart(32, '0'),
    computeProof: async () => 'local-room', commitAttempt: id => (spent.push(id), true),
    onChange: next => { state = next }, every: next => { tick = next; return 1 }, stopEvery: () => {},
  })
  await session.connect()
  await Promise.resolve()
  expect(state.frame.startAt).toBe(20_000)
  expect(spent).toEqual([])
  time = 20_000
  tick()
  expect(spent).toEqual([state.frame.problem.id])
  time = 80_000
  tick()
  expect(state.frame.results.rows.some(row => row.bot && row.actions.length >= 1)).toBe(true)
  expect(spent).toHaveLength(1)
})

test('a private group can add a labelled bot without spending until shared start', async () => {
  const r = room('group', 2)
  await r.start()
  await r.advance(500)
  const host = r.entries.get('Mohan')
  expect(host.state.canAddBot).toBe(true)
  host.session.addBot()
  expect(host.state.people).toContain('Bot 1')
  expect(host.attemptsSpent).toEqual([])
  await host.session.start()
  await r.flush()
  await r.advance(10_250)
  await r.advance(60_000)
  expect(host.state.frame.results.rows.find(row => row.bot)).toMatchObject({ name: 'Bot 1' })
  expect(r.entries.get('Asha').state.frame.results).toEqual(host.state.frame.results)
})

test('if the guest leaves a staged duel, the host does not pay to play against nobody', async () => {
  const r = room('duel', 2)
  await r.start()
  await r.advance(250)
  const host = r.entries.get('Mohan'), guest = r.entries.get('Asha')
  expect(host.state.frame.hostNow).toBeLessThan(host.state.frame.startAt)
  await r.remove('Asha')
  await r.advance(10_500)
  expect(host.attemptsSpent).toEqual([])
  expect(guest.attemptsSpent).toEqual([])
  expect(host.state).toMatchObject({ phase: 'error', error: 'Not enough players reached the shared start. No attempt was used.' })
})

const canonicalBot = async (options = {}) => {
  let time = 10_000, tick, state, marker = 0, online = true, resolveDebit
  const debits = []
  const roster = { localPlayerId: 'bot-local', localName: 'You', players: [] }
  const session = createMinuteSession({
    transport: { connect: async () => roster, seal: async () => roster, send: async () => {}, leave: async () => {} },
    creator: true, kind: 'duel', code: 'D-ABCDEFGH', soloBots: 1,
    now: () => time, randomToken: () => (++marker).toString(16).padStart(32, '0'),
    computeProof: async () => 'local-room', commitAttemptAsync: id => {
      debits.push(id)
      return new Promise(resolve => { resolveDebit = resolve })
    },
    canContinue: () => online, onChange: next => { state = next },
    every: next => { tick = next; return 1 }, stopEvery: () => {},
    ...options,
  })
  await session.connect()
  await Promise.resolve()
  return {
    session, debits, state: () => state,
    advance: async ms => { time += ms; tick(); await flush([]) },
    disconnect: () => { online = false },
    acknowledge: async result => { resolveDebit?.(result); await flush([]) },
  }
}

test('canonical bot admission waits until countdown ends, never simulates before acknowledgement and preserves all 60 seconds', async () => {
  const h = await canonicalBot()
  const firstSeed = h.state().frame.problem.id
  await h.advance(9_500)
  expect(h.debits).toEqual([])
  await h.advance(500)
  expect(h.debits).toEqual([firstSeed])
  expect(h.state()).toMatchObject({ attemptConfirmed: false, admissionPending: true })
  h.session.action('accelerate')
  await h.advance(3_500)
  expect(h.debits).toHaveLength(1)
  expect(h.state().frame.remaining).toBe(10)
  await h.acknowledge(true)
  expect(h.state()).toMatchObject({ attemptConfirmed: true, admissionPending: false })
  expect(h.state().frame.startAt).toBe(23_500)
  expect(h.state().frame.endAt).toBe(83_500)
  expect(h.state().frame.problem.id).toBe(firstSeed)
  h.session.action('accelerate')
  await h.advance(250)
  expect(h.state().frame.remaining).toBe(9)
  await h.advance(59_750)
  expect(h.state().phase).toBe('finished')
  expect(h.debits).toHaveLength(1)
})

test('canonical bot cancellation before start is free; refused or disconnected admissions never allow gameplay', async () => {
  const cancelled = await canonicalBot()
  await cancelled.advance(9_000)
  cancelled.session.close()
  await cancelled.advance(5_000)
  expect(cancelled.debits).toEqual([])
  const denied = await canonicalBot()
  await denied.advance(10_000)
  await denied.acknowledge(false)
  expect(denied.state()).toMatchObject({ phase: 'error', attemptConfirmed: false })
  const dropped = await canonicalBot()
  await dropped.advance(10_000)
  dropped.disconnect()
  await dropped.advance(250)
  await dropped.acknowledge(true)
  expect(dropped.state()).toMatchObject({ phase: 'error', attemptConfirmed: false })
  expect(dropped.debits).toHaveLength(1)
})

test('an asynchronous result cannot accidentally satisfy the legacy synchronous attempt callback', async () => {
  const h = await canonicalBot({ commitAttemptAsync: null, commitAttempt: () => Promise.resolve(true) })
  await h.advance(10_000)
  expect(h.state()).toMatchObject({ phase: 'error', attemptConfirmed: false })
})

test('canonical friends require every exact cloud acknowledgement and a shared clock before exposing the full sixty seconds', async () => {
  const r = room('duel', 2, { canonical: true })
  await r.start()
  await r.advance(500)
  const host = r.entries.get('Mohan'), guest = r.entries.get('Asha')
  const original = host.state.frame
  expect(guest.state.frame.problem.id).toBe(original.problem.id)
  expect(host.attemptsSpent).toEqual([])
  expect(guest.attemptsSpent).toEqual([])
  await r.advance(10_000)
  expect(host.attemptsSpent).toEqual([original.problem.id])
  expect(guest.attemptsSpent).toEqual([original.problem.id])
  expect(host.state.attemptConfirmed).toBe(false)
  expect(guest.state.attemptConfirmed).toBe(false)
  guest.session.action('accelerate')
  host.session.action('accelerate')
  await r.acknowledge('Mohan', true)
  await r.advance(3_000)
  expect(host.state.frame.remaining).toBe(10)
  expect(guest.state.frame.remaining).toBe(10)
  expect(host.state.attemptConfirmed).toBe(false)
  await r.acknowledge('Asha', true)
  expect(host.state.frame.startAt).toBeGreaterThan(original.startAt)
  expect(guest.state.frame.startAt).toBe(host.state.frame.startAt)
  expect(host.state.frame.problem.id).toBe(original.problem.id)
  expect(guest.state.attemptConfirmed).toBe(false)
  await r.advance(4_000)
  expect(host.state.attemptConfirmed).toBe(true)
  expect(guest.state.attemptConfirmed).toBe(true)
  expect(host.state.frame.endAt - host.state.frame.startAt).toBe(60_000)
  expect(host.state.frame.hostNow).toBe(host.state.frame.startAt)
  guest.session.action('accelerate')
  await r.flush()
  await r.advance(250)
  expect(guest.state.frame.remaining).toBe(9)
  await r.advance(60_000)
  expect(host.state.phase).toBe('finished')
  expect(guest.state.phase).toBe('finished')
  expect(host.state.frame.results).toEqual(guest.state.frame.results)
  expect(host.legacySpends + guest.legacySpends).toBe(0)
  expect(host.attemptsSpent).toHaveLength(1)
  expect(guest.attemptsSpent).toHaveLength(1)
})

test('canonical friends never start when a participant refuses the exact debit', async () => {
  const r = room('duel', 2, { canonical: true })
  await r.start()
  await r.advance(500)
  await r.advance(10_000)
  await r.acknowledge('Mohan', true)
  await r.acknowledge('Asha', false)
  await r.advance(10_000)
  for (const e of r.entries.values()) {
    expect(e.state.phase).toBe('error')
    expect(e.state.attemptConfirmed).toBe(false)
    expect(e.state.frame?.results).toBeNull()
    expect(e.attemptsSpent).toHaveLength(1)
  }
})

test('canonical room departure before the countdown boundary uses neither attempt', async () => {
  const r = room('duel', 2, { canonical: true })
  await r.start()
  await r.advance(500)
  await r.remove('Asha')
  await r.advance(10_000)
  expect(r.entries.get('Mohan').state.phase).toBe('error')
  for (const e of r.entries.values()) expect(e.attemptsSpent).toEqual([])
})

test('a lost final start acknowledgement cannot start either referee or guest', async () => {
  const r = room('duel', 2, { canonical: true, dropGoReady: true })
  await r.start()
  await r.advance(500)
  await r.advance(10_000)
  await r.acknowledge('Mohan', true)
  await r.acknowledge('Asha', true)
  await r.advance(4_000)
  expect(r.entries.get('Mohan').state.phase).toBe('error')
  expect(r.entries.get('Asha').state.attemptConfirmed).toBe(false)
  r.entries.get('Asha').session.action('accelerate')
  expect(r.entries.get('Asha').state.frame.remaining).toBe(10)
  await r.advance(9_000)
  expect(r.entries.get('Asha').state.phase).toBe('error')
})

test('canonical friends never negotiate a round with a legacy peer, even if a code collides', async () => {
  const r = room('duel', 2, { canonical: true, legacyGuest: true })
  await r.start()
  await r.advance(500)
  await r.advance(10_000)
  for (const e of r.entries.values()) expect(e.attemptsSpent).toEqual([])
  expect(r.entries.get('Mohan').state.frame).toBeNull()
})

test('canonical group waits for all real peers, including the last delayed admission', async () => {
  const r = room('group', 3, { canonical: true })
  await r.start()
  await r.advance(500)
  const host = r.entries.get('Mohan')
  expect(host.state.canStart).toBe(true)
  await host.session.start()
  await r.flush()
  const id = host.state.frame.problem.id
  await r.advance(10_000)
  await r.acknowledge('Mohan', true)
  await r.acknowledge('Asha', true)
  await r.advance(2000)
  expect(host.state.attemptConfirmed).toBe(false)
  expect(r.entries.get('Dev').state.attemptConfirmed).toBe(false)
  await r.acknowledge('Dev', true)
  await r.advance(4000)
  for (const e of r.entries.values()) {
    expect(e.state.attemptConfirmed).toBe(true)
    expect(e.state.frame.problem.id).toBe(id)
    expect(e.state.frame.startAt).toBe(host.state.frame.startAt)
    expect(e.state.frame.liveScores).toHaveLength(3)
    expect(e.attemptsSpent).toEqual([id])
    expect(e.legacySpends).toBe(0)
  }
})

test('a prepared canonical guest ignores a forged admission even one half-second before its displayed start', async () => {
  const r = room('duel', 2, { canonical: true })
  await r.start()
  await r.advance(500)
  const guest = r.entries.get('Asha')
  const packet = r.packetLog.find(([from, type]) => from === 'Mohan' && type === 'prepare-admission')
  const { v, proposal } = JSON.parse(packet[2])
  await r.advance(9000)
  guest.onPacket({ from: 'Mohan-native-only-for-Asha', data: JSON.stringify({ v, type: 'admit', id: proposal.id }) })
  await r.flush()
  expect(guest.attemptsSpent).toEqual([])
  await r.advance(500)
  expect(guest.attemptsSpent).toEqual([proposal.id])
})
