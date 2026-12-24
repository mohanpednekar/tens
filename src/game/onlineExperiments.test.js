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

const sandboxFixture = () => {
  let scope = { accountToken: 'a', playerToken: 'p', writer: 'w', writerEpoch: 1 }
  let status = 'ready', elapsed = 1000, entitled = true
  const marker = new Map(), files = new Map()
  let oldReads = 0, pendingWrite = null
  const key = scope => JSON.stringify([scope.accountToken, scope.playerToken, scope.writer])
  const store = {
    entitled: async () => entitled,
    read: async scope => files.get(key(scope)) ?? null,
    write: async (scope, payload) => { if (pendingWrite) await pendingWrite; files.set(key(scope), payload) },
    legacy: async () => { oldReads++; return { state: { bits: 7 }, buyUnitMode: true } },
  }
  const x = createOnlineExperiments({session:{view:()=>({status,liveWindow:{observedMs:elapsed}}),scope:()=>scope},
    storage:{getItem:k=>marker.get(k)??null,setItem:(k,v)=>marker.set(k,v),removeItem:k=>marker.delete(k)},
    ready:()=>status==='ready',encode:JSON.stringify,decode:JSON.parse,fresh:()=>({bits:0}),sandboxStore:store})
  return {x,files,marker,store,scope:()=>scope,setEntitled:next=>{entitled=next},setScope:next=>{scope=next},
    setTime:next=>{elapsed=next},setStatus:next=>{status=next},oldReads:()=>oldReads,delay:promise=>{pendingWrite=promise}}
}
describe('canonical detached Sandbox', () => {
  it('requires an existing native entitlement, forks only acknowledged state, persists preference separately and keeps background progress', async () => {
    const {x,files,setEntitled,oldReads} = sandboxFixture()
    setEntitled(false)
    expect((await x.enterSandbox('fork',0,()=>({bits:5}))).reason).toBe('purchase_required')
    expect(files.size).toBe(0)
    setEntitled(true)
    expect((await x.enterSandbox('fork',0,()=>({bits:5}),{buyUnitMode:true})).ok).toBe(true)
    expect(x.view()).toMatchObject({mode:'sandbox',state:{bits:5},preferences:{buyUnitMode:true}})
    expect(oldReads()).toBe(0)
    const p=x.dispatch(1,s=>({bits:s.bits+1})); expect(p.pending).toBe(true)
    expect(x.view().state.bits).toBe(5)
    expect((await p.completion).ok).toBe(true)
    expect((await x.setSandboxPreference(1,'buyMaxMode',true).completion).ok).toBe(true)
    expect((await x.leaveSandbox(1)).ok).toBe(true)
    expect(x.validMain(2)).toBe(true)
    expect((await x.tickSandbox(s=>({bits:s.bits+1})).completion).ok).toBe(true)
    expect((await x.enterSandbox('resume',2)).ok).toBe(true)
    expect(x.view()).toMatchObject({state:{bits:7},preferences:{buyUnitMode:true,buyMaxMode:true}})
  })
  it('guards stale scope and racing fork; pending acknowledgements never gain access to a different player',async()=>{
    const {x,files,setScope,scope,delay}=sandboxFixture()
    let release; const gate=new Promise(resolve=>{release=resolve})
    delay(gate)
    const first=x.enterSandbox('fork',0,()=>({bits:10}))
    expect((await x.enterSandbox('fork',0,()=>({bits:99}))).ok).toBe(false)
    // Allow the first request to reach its delayed local write.
    await Promise.resolve();await Promise.resolve();await Promise.resolve();await Promise.resolve()
    setScope({...scope(),accountToken:'b'})
    x.sync()
    release()
    expect((await first).ok).toBe(false)
    expect(x.view().mode).toBe('main')
    expect(x.dispatch(1,{bits:999}).ok).toBe(false)
    expect((await x.enterSandbox('resume',1)).reason).toBe('missing_sandbox')
    expect(files.size).toBeLessThanOrEqual(1)
  })
  it('resumes recent Sandbox only after reconnecting, then returns to main after ten minutes',async()=>{
    const {x,scope,setScope,setTime}=sandboxFixture()
    await x.enterSandbox('fork',0,()=>({bits:4}))
    const old=scope()
    setScope(null);x.sync()
    setScope({...old,writerEpoch:2});x.sync()
    setTime(601000-1)
    expect((await x.restoreRecentSandbox(3)).ok).toBe(true)
    expect(x.view().mode).toBe('sandbox')
    setScope(null);x.sync()
    setScope({...old,writerEpoch:3});x.sync()
    setTime(1201001)
    expect((await x.restoreRecentSandbox(6)).reason).toBe('expired')
    expect(x.view().mode).toBe('main')
  })
  it('imports old detached file only explicitly, never changes its bytes, and revocation closes the mode', async()=>{
    const {x,oldReads,setEntitled,files}=sandboxFixture()
    expect((await x.loadEntitledSandbox(0)).exists).toBe(false)
    expect(oldReads()).toBe(0)
    expect((await x.inspectSandbox(0)).legacy).toBe(true)
    expect((await x.enterSandbox('legacy',0)).ok).toBe(true)
    expect(x.view()).toMatchObject({state:{bits:7},preferences:{buyUnitMode:true}})
    setEntitled(false)
    expect(await x.revalidateSandbox(1)).toBe(false)
    expect(x.view().mode).toBe('main')
    expect(x.dispatch(1,{bits:999}).ok).toBe(false)
    expect(files.size).toBe(1)
  })
})

it('ticks the Sandbox from each fresh confirmed time window once and skips excessive gaps', async () => {
  const { x } = sandboxFixture()
  await x.enterSandbox('fork', 0, () => ({ bits: 2 }))
  const reduce = (s, _preferences, elapsed) => ({ bits: s.bits + elapsed / 100 })
  expect(x.tickSandbox(reduce, 1000).ok).toBe(false)
  expect((await x.tickSandbox(reduce, 1800).completion).ok).toBe(true)
  expect(x.view().state.bits).toBe(10)
  expect(x.tickSandbox(reduce, 1800).ok).toBe(false)
  expect(x.tickSandbox(reduce, 15000).ok).toBe(false)
  expect((await x.tickSandbox(reduce, 15100).completion).ok).toBe(true)
  expect(x.view().state.bits).toBe(11)
})
