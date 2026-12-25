// Runs the watch bundle the way QuickJS will: a bare context with no Intl or browser globals.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import vm from 'node:vm'
import { beforeAll, describe, expect, it } from 'vitest'
import { ONLINE_SAVE_ROLLOUT_ENABLED } from '../services/onlineSaveRollout.js'
import { createWatchMinuteHost } from './host.js'
import { getWatchMinuteFrame, startWatchMinute, tapWatchMinute } from './minuteWatch.js'

const SEED = '0123456789abcdef0123456789abcdef'
let host

beforeAll(() => {
  // A child process, because rolldown can't run inside the test environment.
  const file = join(mkdtempSync(join(tmpdir(), 'tens-watch-')), 'minute-engine.js')
  execFileSync(process.execPath, ['scripts/build-watch-engine.mjs', file])
  const context = vm.createContext({})
  vm.runInContext('delete globalThis.Intl; delete globalThis.WebAssembly', context)
  vm.runInContext(readFileSync(file, 'utf8'), context)
  host = vm.runInContext('globalThis.TensMinute', context)
}, 60_000)

// Plays the same taps on both sides: always the first enabled choice, every half second.
const playBoth = mode => {
  const start = mode === 'bot' ? { mode, seed: SEED } : { mode, wallMs: Date.UTC(2026, 11, 18) }
  host.start(JSON.stringify(start))
  let session = startWatchMinute(start)
  const frames = []
  for (let t = 0; t <= 72_000; t += 500) {
    let ours = JSON.parse(host.frame(t))
    const direct = getWatchMinuteFrame(session, t)
    expect(ours).toEqual(JSON.parse(JSON.stringify(direct)))
    const pick = direct.choices.find(choice => choice.enabled)
    if (pick) {
      ours = JSON.parse(host.tap(pick.id, t))
      session = tapWatchMinute(session, pick.id, t)
      expect(ours).toEqual(JSON.parse(JSON.stringify(getWatchMinuteFrame(session, t))))
    }
    frames.push(ours)
  }
  return frames
}

describe('watch engine bundle without Intl', () => {
  it('exposes the host API', () => {
    expect(host.version).toBe(1)
    expect(host.localProgressAllowed).toBe(!ONLINE_SAVE_ROLLOUT_ENABLED)
    expect(host.canonicalProgressSupported).toBe(ONLINE_SAVE_ROLLOUT_ENABLED)
    expect(() => host.frame(0)).toThrow()
  })

  it('plays a bot duel exactly like the phone rules', () => {
    const frames = playBoth('bot')
    const last = frames.at(-1)
    expect(last.phase).toBe('done')
    expect(last.result.outcome).toMatch(/^(win|loss|tie)$/)
    expect(frames.some(frame => frame.tapsLeft < frame.taps)).toBe(true)
  })

  it('plays the free round exactly like the phone rules', () => {
    expect(playBoth('free').at(-1).phase).toBe('done')
  })
})

describe('canonical Watch admission gate', () => {
  const requestID = '00000000-0000-4000-8000-000000000001'
  it('never advances play during a slow or failed acknowledgement, then starts the full minute', () => {
    const engine = createWatchMinuteHost(true)
    const { matchId } = JSON.parse(engine.start(JSON.stringify({ mode: 'bot', seed: SEED })))
    const prep = JSON.parse(engine.frame(90_000))
    expect(prep.phase).toBe('prep')
    expect(prep.prepSeconds).toBe(1)
    expect(prep.choices.every(choice => !choice.enabled)).toBe(true)
    expect(() => engine.tap(prep.choices[0].id, 90_000)).toThrow('not admitted')
    expect(() => engine.authorizeOnlineStart(JSON.stringify({ requestID, matchID: 'wrong-match' }))).toThrow('Invalid')
    engine.authorizeOnlineStart(JSON.stringify({ requestID, matchID: matchId }))
    const live = JSON.parse(engine.frame(10_000))
    expect(live.phase).toBe('play')
    expect(live.timeLeftMs).toBe(60_000)
    expect(() => engine.authorizeOnlineStart(JSON.stringify({ requestID, matchID: matchId }))).toThrow('Invalid')
    engine.start(JSON.stringify({ mode: 'free', wallMs: Date.UTC(2026, 11, 18) }))
    expect(JSON.parse(engine.frame(70_000)).phase).toBe('prep')
    expect(() => engine.authorizeOnlineStart(JSON.stringify({ requestID, matchID: matchId }))).toThrow('Invalid')
    engine.authorizeOnlineStart(JSON.stringify({ requestID, matchID: null }))
    expect(JSON.parse(engine.frame(10_000)).timeLeftMs).toBe(60_000)
  })
})
