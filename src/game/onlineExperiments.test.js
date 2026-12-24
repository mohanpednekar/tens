import { describe, expect, it } from 'vitest'
import { createOnlineExperiments } from './onlineExperiments'

const fixture = (devEnabled = true) => {
  const data = new Map([['tens_game_state', 'untouched'], ['dev:tens_game_state', 'legacy untouched']])
  let scope = { accountToken: 'a', playerToken: 'p', writer: 'w', writerEpoch: 1 }
  let status = 'ready', connected = true
  const storage = { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
  const session = { view: () => ({ status }), scope: () => scope }
  const experiments = createOnlineExperiments({ session, storage, ready: () => connected,
    encode: JSON.stringify, decode: JSON.parse, fresh: () => ({ bits: 0 }), devEnabled })
  return { data, experiments, storage,
    setStatus: next => { status = next },
    setConnected: next => { connected = next },
    changeScope: next => { scope = next },
    scope: () => scope,
  }
}

describe('isolated online experiment authority', () => {
  it('never writes main or the legacy Dev save, and restores only its own progress', () => {
    const { data, experiments: x } = fixture()
    expect(x.validMain(0)).toBe(true)
    expect(x.enterDev(0).ok).toBe(true)
    expect(x.validMain(0)).toBe(false)
    expect(x.dispatch(1, s => ({ bits: s.bits + 9 })).ok).toBe(true)
    expect(x.leave(1).ok).toBe(true)
    expect(x.dispatch(1, { bits: 999 }).ok).toBe(false)
    expect(x.validMain(2)).toBe(true)
    expect(x.enterDev(2).state).toEqual({ bits: 9 })
    expect(data.get('tens_game_state')).toBe('untouched')
    expect(data.get('dev:tens_game_state')).toBe('legacy untouched')
    expect(data.size).toBe(3)
  })
  it('refuses offline/settling mutation and invalidates stale identity and generations', () => {
    const { experiments: x, setStatus, setConnected, changeScope, scope } = fixture()
    expect(x.enterDev(0).ok).toBe(true)
    setStatus('settling')
    x.sync()
    expect(x.view().mode).toBe('dev')
    expect(x.dispatch(1, { bits: 1 }).ok).toBe(false)
    setStatus('ready')
    setConnected(false)
    expect(x.dispatch(1, { bits: 2 }).ok).toBe(false)
    setConnected(true)
    changeScope({ ...scope(), writerEpoch: 2 })
    x.sync()
    expect(x.view().mode).toBe('main')
    expect(x.dispatch(1, { bits: 3 }).ok).toBe(false)
    expect(x.enterDev(2).state).toEqual({ bits: 0 })
    changeScope({ ...scope(), accountToken: 'another' })
    x.sync()
    expect(x.enterDev(4).state).toEqual({ bits: 0 })
  })
  it('prohibits Dev outside internal builds and preserves the last view on failed persistence', () => {
    expect(fixture(false).experiments.enterDev(0).ok).toBe(false)
    const { experiments: x, storage } = fixture()
    expect(x.enterDev(0).ok).toBe(true)
    storage.setItem = () => { throw new Error('full') }
    expect(x.dispatch(1, previous => { previous.bits = 25; return previous }).ok).toBe(false)
    expect(x.view().state).toEqual({ bits: 0 })
  })
})
