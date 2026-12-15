import { expect, test } from 'vitest'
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
test('ties share first; departed players forfeit and no result is produced before the deadline', () => {
  const match = start('group', 3)
  expect(getMinuteResults(advanceMinuteMatch(match, 61_999))).toBeNull()
  expect(getMinuteResults(advanceMinuteMatch(leaveMinuteMatch(match, 'bob'), 62_000))).toMatchObject({ winners: ['alice', 'chris'] })
  expect(getMinuteResults(advanceMinuteMatch(match, 62_500))).toMatchObject({ winners: ['alice','bob','chris'], rewardWinner: null })
  const solo = leaveMinuteMatch(leaveMinuteMatch(match, 'bob'), 'chris')
  expect(getMinuteResults(advanceMinuteMatch(solo, 62_500))).toMatchObject({ winners: [], rewardWinner: null })
  expect(electMinuteHost([{ id: 'bob', creator: true }, { id: 'alice' }])).toBe('bob')
  expect(electMinuteHost([{ id: 'bob' }, { id: 'alice' }])).toBe('alice')
})
