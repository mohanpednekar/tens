import { expect, test } from 'vitest'
import { makeMinuteBot } from './minuteBots.js'
import {
  advanceMinuteMatch, canStartMinuteMatch, electMinuteHost, getMinuteMatchFrame, getMinuteResults,
  leaveMinuteMatch, minuteMatchAction, startMinuteMatch,
} from './minuteMatch.js'

const players = ['alice', 'bob', 'chris', 'dev', 'ela', 'fran', 'gul'].map(id => ({ id, name: id }))
const start = (kind, count) => startMinuteMatch({ kind, players: players.slice(0, count), startAt: 2_000, seed: 'cafe0b34' })

test('duel locks at exactly two; groups lock in the 2–6 range', () => {
  expect(start('duel', 1)).toBeNull()
  expect(start('duel', 2)).toBeTruthy()
  expect(start('duel', 3)).toBeNull()
  expect(start('group', 1)).toBeNull()
  expect(start('group', 2)).toBeTruthy()
  expect(start('group', 6)).toBeTruthy()
  expect(start('group', 7)).toBeNull()
  expect(canStartMinuteMatch('private-fake', 2)).toBe(false)
})
test('all players receive the very same seed and referee start and end times', () => {
  const game = start('group', 6)
  const frames = players.slice(0, 6).map(p => getMinuteMatchFrame(game, p.id, 1_001))
  expect(frames.every(f => f.problem.id === frames[0].problem.id && f.startAt === 2_000 && f.endAt === 62_000)).toBe(true)
  expect(frames.every(f => f.hostNow < f.startAt)).toBe(true)
  expect(getMinuteMatchFrame(game, 'spectator', 2_000)).toBeNull()
})
test('the referee alone admits taps within the shared window and ignores invalid/repeated packets', () => {
  let match = start('duel', 2)
  const action = { id: 'accelerate', seq: 1, peak: Number.MAX_SAFE_INTEGER, time: 50_000 }
  expect(minuteMatchAction(match, 'alice', action, 1_999)).toBe(match)
  expect(minuteMatchAction(match, 'intruder', action, 5_000)).toBe(match)
  match = minuteMatchAction(match, 'alice', action, 2_000)
  expect(match.players.get('alice').run.remaining).toBe(9)
  expect(match.players.get('bob').run.remaining).toBe(10)
  expect(minuteMatchAction(match, 'alice', action, 3_000)).toBe(match)
  expect(minuteMatchAction(match, 'alice', { ...action, seq: 2 }, 62_000)).toBe(match)
  expect(match.players.get('alice').run.peak).toBeLessThan(action.peak)
})
test('the referee neither charges nor records an unaffordable command', () => {
  let match = start('duel', 2)
  const frame = getMinuteMatchFrame(match, 'alice', 2_000)
  const tooExpensive = frame.choices.find(choice => !choice.affordable)
  expect(tooExpensive).toBeDefined()
  match = minuteMatchAction(match, 'alice', { id: tooExpensive.id, seq: 1 }, 2_000)
  expect(match.players.get('alice')).toMatchObject({ actions: [], accepted: 0, run: { remaining: 10 } })
  const affordable = frame.choices.find(choice => choice.affordable)
  match = minuteMatchAction(match, 'alice', { id: affordable.id, seq: 2 }, 2_000)
  expect(match.players.get('alice')).toMatchObject({ actions: [{ id: affordable.id, seq: 2 }], accepted: 1, run: { remaining: 9 } })
})

test('ties share first; departed players forfeit and no result is produced before the deadline', () => {
  const match = start('group', 3)
  expect(getMinuteResults(advanceMinuteMatch(match, 61_999))).toBeNull()
  expect(getMinuteResults(advanceMinuteMatch(leaveMinuteMatch(match, 'bob'), 62_000))).toMatchObject({ winners: ['alice', 'chris'] })
  expect(getMinuteResults(advanceMinuteMatch(match, 62_500))).toMatchObject({ winners: ['alice','bob','chris'] })
  const solo = leaveMinuteMatch(leaveMinuteMatch(match, 'bob'), 'chris')
  expect(getMinuteResults(advanceMinuteMatch(solo, 62_500))).toMatchObject({ winners: [] })
  expect(electMinuteHost([{ id: 'bob', creator: true }, { id: 'alice' }])).toBe('bob')
  expect(electMinuteHost([{ id: 'bob' }, { id: 'alice' }])).toBe('alice')
})

test('labelled bots use the same ten-action rules, regardless of host tick batching', () => {
  const make = () => startMinuteMatch({
    kind: 'duel', seed: '01020304050607080910111213141516',
    startAt: 2_000, players: [players[0], makeMinuteBot('robot', 0)],
  })
  const stepped = Array.from({ length: 241 }, (_, i) => 2_000 + i * 250).reduce(advanceMinuteMatch, make())
  const caughtUp = advanceMinuteMatch(make(), 62_000)
  expect(getMinuteResults(stepped)).toEqual(getMinuteResults(caughtUp))
  const bot = caughtUp.players.get('robot')
  expect(bot.actions.length).toBeGreaterThan(0)
  expect(bot.actions.length).toBeLessThanOrEqual(10)
  expect(getMinuteResults(caughtUp).rows.find(row => row.id === 'robot')).toMatchObject({ bot: true, name: 'Bot 1' })
  expect(minuteMatchAction(make(), 'robot', { seq: 1, id: 'accelerate' }, 3_000)).toEqual(make())
})

test('live frames show all seats, with only the receiver marked as self', () => {
  const game = start('group', 4)
  const totals = [40, 25, 15, 40]
  for (const [index, player] of [...game.players.values()].entries()) player.run.score = totals[index]

  expect(getMinuteMatchFrame(game, 'alice', 1_999).liveScores).toBeNull()
  expect(getMinuteMatchFrame(game, 'alice', 2_000).liveScores).toEqual([
    { seat: 0, name: 'alice', self: true, score: 40 },
    { seat: 1, name: 'bob', self: false, score: 25 },
    { seat: 2, name: 'chris', self: false, score: 15 },
    { seat: 3, name: 'dev', self: false, score: 40 },
  ])
  expect(getMinuteMatchFrame(game, 'bob', 2_000)).toMatchObject({ score: 25, opponentScore: 40 })
  expect(getMinuteMatchFrame(game, 'alice', 2_000)).toMatchObject({ score: 40, opponentScore: 40 })
  const three = leaveMinuteMatch(game, 'dev')
  expect(getMinuteMatchFrame(three, 'alice', 2_000)).toMatchObject({ score: 40, opponentScore: 25 })
  expect(getMinuteMatchFrame(three, 'alice', 2_000).liveScores[3]).toMatchObject({ name: 'dev', score: null })
  const alone = leaveMinuteMatch(leaveMinuteMatch(three, 'bob'), 'chris')
  expect(getMinuteMatchFrame(alone, 'alice', 2_000).opponentScore).toBeNull()
})
