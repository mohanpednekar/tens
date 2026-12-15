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

const room = (kind, count, { dropInitialHello = false, dropFinal = 0, changeRosterAtSeal = false, differentGuestCode = false } = {}) => {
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
    const e = { seals: 0 }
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
      transport, creator: index === 0, kind, code: personalCode, computeProof: async value => hash('sha256', value),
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
  friend.session.action('accelerate')
  await r.flush()
  expect(friend.state.frame.remaining).toBe(10)
  expect(r.packetLog.every(([, , packet]) => !packet.includes('-native-only-for-') && !packet.includes('self-of-'))).toBe(true)
  await r.advance(1_250)
  friend.session.action('accelerate') // real session action from the guest, not a submitted score
  await r.flush()
  await r.advance(250)
  expect(friend.state.frame.remaining).toBe(9)
  expect(host.state.frame.remaining).toBe(10)
  await r.advance(60_000)
  expect(host.state.frame.results).toEqual(friend.state.frame.results)
  expect(host.state.phase).toBe('finished')
  expect(host.seals).toBe(1)
})

test('a group waits for its creator and safely locks six players', async () => {
  const r = room('group', 6)
  await r.start()
  await r.advance(500)
  const host = r.entries.get('Mohan')
  expect(host.state.canStart).toBe(true)
  expect(host.state.frame).toBeNull()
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
  await r.remove('Asha')
  await r.advance(62_000)
  expect(host.state.frame.results.rows.find(row => row.name === 'Asha')).toMatchObject({ left: true, score: null })
  expect(host.state.frame.results.winners).toHaveLength(5)
})

test('a host disconnection voids the unfinished match', async () => {
  const r = room('duel', 2)
  await r.start()
  await r.advance(1_500)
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
  await r.advance(500)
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
  await r.advance(2_000)
  expect(r.entries.get('Mohan').state.frame).toBeNull()
  expect(r.entries.get('Asha').state.frame).toBeNull()
  expect(r.packetLog.every(([, , packet]) => !packet.includes('D-ABCDEFGH') && !packet.includes('D-23456789'))).toBe(true)
})
