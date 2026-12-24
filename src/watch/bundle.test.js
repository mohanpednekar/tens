// Runs the watch bundle the way QuickJS will: a bare context with no Intl or browser globals.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import vm from 'node:vm'
import { beforeAll, describe, expect, it } from 'vitest'
import { ONLINE_SAVE_ROLLOUT_ENABLED } from '../services/onlineSaveRollout.js'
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
