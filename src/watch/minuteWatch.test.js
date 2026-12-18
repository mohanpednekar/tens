import { describe, expect, it } from 'vitest'
import { MINUTE_COUNTDOWN_MS, MINUTE_LENGTH_MS, MINUTE_TAPS } from 'game/minuteTournament'
import { advanceWatchMinute, getWatchMinuteFrame, startWatchMinute, tapWatchMinute } from './minuteWatch'

const SEED = '0123456789abcdef0123456789abcdef'
const END = MINUTE_COUNTDOWN_MS + MINUTE_LENGTH_MS

const playOut = (session, pick = frame => frame.choices.find(c => c.enabled)?.id) => {
  for (let t = MINUTE_COUNTDOWN_MS; t < END; t += 2_000) {
    session = advanceWatchMinute(session, t)
    const id = pick(getWatchMinuteFrame(session, t))
    if (id) session = tapWatchMinute(session, id, t)
  }
  return advanceWatchMinute(session, END)
}

describe('watch Min It facade', () => {
  it('opens a bot duel in its ten-second prep with every action locked', () => {
    const frame = getWatchMinuteFrame(startWatchMinute({ mode: 'bot', seed: SEED }), 0)
    expect(frame).toMatchObject({ phase: 'prep', prepSeconds: 10, clock: '1:00', tapsLeft: MINUTE_TAPS, result: null })
    expect(frame.bot.name).toBe('Bot 1')
    expect(frame.choices.length).toBeGreaterThan(0)
    expect(frame.choices.every(c => !c.enabled)).toBe(true)
  })

  it('spends one tap per accepted purchase and none before the start', () => {
    let session = startWatchMinute({ mode: 'bot', seed: SEED })
    const id = getWatchMinuteFrame(session, MINUTE_COUNTDOWN_MS).choices.find(c => c.enabled).id
    session = tapWatchMinute(session, id, 5_000)
    expect(getWatchMinuteFrame(session, 5_000).tapsLeft).toBe(MINUTE_TAPS)
    session = tapWatchMinute(session, id, MINUTE_COUNTDOWN_MS + 100)
    expect(getWatchMinuteFrame(session, MINUTE_COUNTDOWN_MS + 100).tapsLeft).toBe(MINUTE_TAPS - 1)
  })

  it('finishes a duel with a verified outcome and the same score both ways', () => {
    const session = playOut(startWatchMinute({ mode: 'bot', seed: SEED }))
    const frame = getWatchMinuteFrame(session, END)
    expect(frame.phase).toBe('done')
    expect(['win', 'loss', 'tie']).toContain(frame.result.outcome)
    const expected = frame.score > frame.bot.score ? 'win' : frame.score < frame.bot.score ? 'loss' : 'tie'
    expect(frame.result.outcome).toBe(expected)
    expect(frame.matchId).toMatch(/^match-v\d+-[0-9a-f]{32}$/)
  })

  it('plays the daily free round without a bot or attempt id', () => {
    const session = playOut(startWatchMinute({ mode: 'free', wallMs: Date.UTC(2026, 11, 18, 12) }))
    const frame = getWatchMinuteFrame(session, END)
    expect(frame).toMatchObject({ mode: 'free', phase: 'done', bot: null })
    expect(frame.result.scoreText).toBe(frame.scoreText)
    expect(frame.tapsLeft).toBeLessThan(MINUTE_TAPS)
  })

  it('rejects bad seeds, modes and clocks', () => {
    expect(() => startWatchMinute({ mode: 'bot', seed: 'nope' })).toThrow(RangeError)
    expect(() => startWatchMinute({ mode: 'group' })).toThrow(RangeError)
    expect(() => getWatchMinuteFrame(startWatchMinute({ mode: 'bot', seed: SEED }), -1)).toThrow(RangeError)
  })
})

describe('watch clock haptics', () => {
  it('follows the phone pulse rule: none in prep, a start buzz, ticks, then an alternating pair', () => {
    const session = startWatchMinute({ mode: 'bot', seed: SEED })
    const at = ms => getWatchMinuteFrame(advanceWatchMinute(session, ms), ms)
    expect(at(5_000).pulse).toBeNull()
    expect(at(MINUTE_COUNTDOWN_MS).pulse).toBe('start')
    expect(at(MINUTE_COUNTDOWN_MS + 1_000).pulse).toBe('tap')
    expect(at(MINUTE_COUNTDOWN_MS + 30_000).pulse).toBe('tap')
    expect(at(MINUTE_COUNTDOWN_MS + 50_500).pulse).toBe('light')
    expect(at(MINUTE_COUNTDOWN_MS + 51_500).pulse).toBe('medium')
    expect(at(MINUTE_COUNTDOWN_MS + MINUTE_LENGTH_MS).pulse).toBeNull()
  })
})

