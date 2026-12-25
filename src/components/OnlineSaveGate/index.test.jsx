import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import OnlineSaveGate from './index'
import App from '../../App'
import { openSettings } from '../../appTestHarness'
import { createInitialGameState } from 'game/engine'
import * as sandboxStorage from 'game/sandboxStorage'
import { parseImportedGame, serializeSaveForExport } from 'game/storage'
import { createOnlineSaveClient } from 'services/onlineSaveClient'
import { createOnlineOperationJournal, createOnlineSaveSession } from 'services/onlineSaveSession'
import { initializeOnlineEnvelope } from 'services/onlineSaveProtocol'

vi.mock('services/onlineSaveBootstrap', () => ({ connectNativeOnlineSave: vi.fn() }))

const makeHarness = (delayClaim = false, serverStepMs = 2 * 3600 * 1000, initial = createInitialGameState()) => {
  const payload = serializeSaveForExport(initial)
  const envelope = initializeOnlineEnvelope({ progress: payload, operationId: 'init' })
  let record = { accountToken: 'cloud', playerToken: 'gamekit', writer: 'phone',
    version: '1', savedAtMs: 1000, payload: JSON.stringify(envelope) }
  const values = new Map()
  let resolveClaim
  const claimGate = new Promise(resolve => { resolveClaim = resolve })
  let checkpointGate = null
  let resolveCheckpoint
  let resetGate = null
  let resolveReset
  let id = 0
  const backend = {
    onlineRead: vi.fn(async () => record),
    onlineCommit: vi.fn(async request => {
      const next = JSON.parse(request.payload)
      if (delayClaim && next.operationKind === 'offlineClaim') await claimGate
      if (checkpointGate && next.operationKind === 'checkpoint') {
        const gate = checkpointGate
        checkpointGate = null
        await gate
      }
      if (resetGate && next.operationKind === 'reset') {
        const gate = resetGate
        resetGate = null
        await gate
      }
      if (request.version !== record.version) throw { code: 'backup_changed' }
      record = { ...record, version: String(Number(record.version) + 1), payload: request.payload,
        savedAtMs: record.savedAtMs + serverStepMs }
      return record
    }),
  }
  const session = createOnlineSaveSession({
    client: createOnlineSaveClient({ backend, slotId: '0', schemaVersion: 1 }),
    journal: createOnlineOperationJournal({ storage: {
      getItem: k => values.get(k) ?? null, setItem: (k,v) => void values.set(k,v), removeItem: k => void values.delete(k),
    }, namespace: 'alpha', slotId: '0' }),
    makeId: () => `op-${++id}`,
    simulateOffline: progress => progress,
  })
  return { session, backend, resolveClaim,
    switchAccount: (accountToken, playerToken) => {
      record = { accountToken, playerToken, writer: 'phone', version: '1', savedAtMs: 1000, payload: JSON.stringify(envelope) }
    },
    delayCheckpoint: () => { checkpointGate = new Promise(resolve => { resolveCheckpoint = resolve }) },
    resumeCheckpoint: () => resolveCheckpoint(),
    delayReset: () => { resetGate = new Promise(resolve => { resolveReset = resolve }) },
    resumeReset: () => resolveReset(),
    committedProgress: () => parseImportedGame(JSON.parse(record.payload).progress).state,
    connect: async () => ({ session, inspectMigration: vi.fn() }) }

}
const renderGame = () => <button>Actual gameplay</button>
const WATCH = 'Watch a video for 100% speed on your time away'

afterEach(() => { vi.useRealTimers(); localStorage.clear(); vi.restoreAllMocks(); vi.unstubAllGlobals() })

describe('visible authoritative online startup', () => {
  it('primes the paired Watch account only after the visible canonical game is acknowledged', async () => {
    const h = makeHarness(true)
    const account = { refresh: vi.fn(async () => ({ ok: true })) }
    const connect = async () => ({ ...await h.connect(), account })
    render(<OnlineSaveGate namespace="alpha" connect={connect} renderGame={renderGame}
      monetization={{ adsAvailable: true, showRewarded: vi.fn() }} />)
    const choice = await screen.findByRole('button', { name: 'Continue at 50% speed' })
    expect(account.refresh).not.toHaveBeenCalled()
    await userEvent.click(choice)
    expect(account.refresh).not.toHaveBeenCalled()
    await act(async () => h.resolveClaim())
    expect(await screen.findByRole('button', { name: 'Actual gameplay' })).toBeVisible()
    await waitFor(() => expect(account.refresh).toHaveBeenCalledTimes(1))
  })

  it('automatically confirms short offers for different accounts with identical revisions', async () => {
    const h = makeHarness(false, 100)
    render(<OnlineSaveGate namespace="alpha" connect={h.connect} renderGame={renderGame}
      monetization={{ adsAvailable: false }} />)
    expect(await screen.findByRole('button', { name: 'Actual gameplay' })).toBeVisible()
    h.switchAccount('second-cloud', 'second-gamekit')
    await act(async () => { await h.session.open() })
    await waitFor(() => expect(h.session.view().status).toBe('ready'))
    const claims = h.backend.onlineCommit.mock.calls.map(([request]) => ({
      accountToken: request.accountToken, operation: JSON.parse(request.payload),
    })).filter(({ operation }) => operation.operationKind === 'offlineClaim')
    expect(claims.map(({ accountToken, operation }) => [accountToken, operation.revision])).toEqual([
      ['cloud', 2], ['second-cloud', 2],
    ])
    expect(screen.getByRole('button', { name: 'Actual gameplay' })).toBeVisible()
  })

  it('keeps reconnect in the fixed viewport over a full-height retained game', async () => {
    const h = makeHarness(false, 100)
    const online = vi.spyOn(window.navigator, 'onLine', 'get').mockReturnValue(true)
    render(<OnlineSaveGate namespace="alpha" connect={h.connect}
      renderGame={() => <main style={{ minHeight: '100dvh' }}><button>Actual gameplay</button></main>}
      monetization={{ adsAvailable: false }} />)
    const gameplay = await screen.findByRole('button', { name: 'Actual gameplay' })
    online.mockReturnValue(false)
    act(() => window.dispatchEvent(new Event('offline')))
    const blocker = await screen.findByRole('dialog', { name: 'Online progress paused' })
    const heading = within(blocker).getByRole('heading', { name: 'Online progress paused' })
    const reconnect = within(blocker).getByRole('button', { name: 'Reconnect' })
    expect(reconnect).toBeVisible()
    expect(getComputedStyle(blocker).position).toBe('fixed')
    expect(getComputedStyle(blocker).overflowY).toBe('auto')
    expect(gameplay.closest('[inert]')).not.toBeNull()
    expect(heading).toHaveFocus()
    online.mockReturnValue(true)
    await userEvent.click(reconnect)
    await waitFor(() => expect(screen.getByRole('button', { name: 'Actual gameplay' }).closest('[inert]')).toBeNull())
    expect(screen.queryByRole('dialog', { name: 'Online progress paused' })).toBeNull()
  })

  it('requires a visible 50% decision and does not mount gameplay until the cloud commit acknowledges', async () => {
    const h = makeHarness(true)
    const ads = { adsAvailable: true, showRewarded: vi.fn() }
    render(<OnlineSaveGate namespace="alpha" connect={h.connect} renderGame={renderGame} monetization={ads} />)
    const choice = await screen.findByRole('button', { name: 'Continue at 50% speed' })
    expect(screen.queryByRole('button', { name: 'Actual gameplay' })).toBeNull()
    expect(screen.queryByRole('progressbar', { name: /auto-dismiss/i })).toBeNull()
    await userEvent.click(choice)
    expect(screen.queryByRole('button', { name: 'Actual gameplay' })).toBeNull()
    await act(async () => h.resolveClaim())
    expect(await screen.findByRole('button', { name: 'Actual gameplay' })).toBeVisible()
    const claims = h.backend.onlineCommit.mock.calls.map(([request]) => JSON.parse(request.payload)).filter(e => e.operationKind === 'offlineClaim')
    expect(claims).toHaveLength(1)
    expect(claims[0].claim.percent).toBe(50)
  })

  it('only commits 100% after a successful rewarded completion', async () => {
    const h = makeHarness()
    const showRewarded = vi.fn()
      .mockResolvedValueOnce({ rewarded: false, reason: 'closed_early' })
      .mockResolvedValueOnce({ rewarded: true })
    render(<OnlineSaveGate namespace="alpha" connect={h.connect} renderGame={renderGame}
      monetization={{ adsAvailable: true, showRewarded }} />)
    const watch = await screen.findByRole('button', { name: WATCH })
    await userEvent.click(watch)
    await waitFor(() => expect(screen.getByRole('button', { name: WATCH })).toBeEnabled())
    expect(screen.queryByRole('button', { name: 'Actual gameplay' })).toBeNull()
    expect(h.backend.onlineCommit).toHaveBeenCalledTimes(1)
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    expect(await screen.findByRole('button', { name: 'Actual gameplay' })).toBeVisible()
    const claims = h.backend.onlineCommit.mock.calls.map(([request]) => JSON.parse(request.payload)).filter(e => e.operationKind === 'offlineClaim')
    expect(claims).toHaveLength(1)
    expect(claims[0].claim.percent).toBe(100)
  })

  it('drives the real App first Ping only after canonical acknowledgement, never from local save', async () => {
    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
    vi.stubGlobal('matchMedia', vi.fn(query => ({
      matches: false, media: query, onchange: null, addEventListener: vi.fn(),
      removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
    })))
    const legacy = JSON.stringify({ intro: { bits: 7 } })
    localStorage.setItem('tens_game_state', legacy)
    const loadOldSandbox = vi.spyOn(sandboxStorage, 'loadSandbox').mockResolvedValue({
      state: createInitialGameState(), sandboxId: 'old-detached-sandbox', savedAt: 1000,
    })
    const saveOldSandbox = vi.spyOn(sandboxStorage, 'saveSandbox').mockResolvedValue()
    const h = makeHarness(false, 100)
    render(<OnlineSaveGate namespace="alpha" connect={h.connect}
      renderGame={({ session, view }) => <App onlineSession={session} onlineView={view} />}
      monetization={{ adsAvailable: false }} />)
    const prelude = await screen.findByRole('dialog', { name: 'One bit left' })
    await userEvent.click(within(prelude).getByRole('button', { name: 'Start' }))
    const ping = await screen.findByRole('button', { name: 'ping to generate a bit' })
    expect(ping).toBeVisible()
    expect(h.committedProgress().intro.bits).toBe(0)
    h.delayCheckpoint()
    await userEvent.click(ping)
    expect(h.committedProgress().intro.bits).toBe(0)
    expect(screen.queryByText('0 → 1 bit')).not.toBeInTheDocument()
    expect(localStorage.getItem('tens_game_state')).toBe(legacy)
    await act(async () => h.resumeCheckpoint())
    expect(await screen.findByText('0 → 1 bit')).toBeVisible()
    expect(h.committedProgress().intro.bits).toBe(1)
    expect(localStorage.getItem('tens_game_state')).toBe(legacy)
    expect(loadOldSandbox).not.toHaveBeenCalled()
    expect(saveOldSandbox).not.toHaveBeenCalled()
  })

  it('uses the actual Settings reset confirmation and never erases the legacy save before or after canonical acknowledgement', async () => {
    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
    vi.stubGlobal('matchMedia', vi.fn(query => ({
      matches: false, media: query, onchange: null, addEventListener: vi.fn(),
      removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
    })))
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)
    const legacy = JSON.stringify({ intro: { bits: 7 } })
    localStorage.setItem('tens_game_state', legacy)
    const initial = createInitialGameState()
    const h = makeHarness(false, 100, {
      ...initial, intro: { ...initial.intro, mainGameUnlocked: true },
      resources: { ...initial.resources, base: 1000 },
    })
    const user = userEvent.setup()
    render(<OnlineSaveGate namespace="alpha" connect={h.connect}
      renderGame={({ session, view }) => <App onlineSession={session} onlineView={view} />}
      monetization={{ adsAvailable: false }} />)
    await screen.findByRole('button', { name: /open settings/i }, { timeout: 10000 })
    await openSettings(user)
    const button = screen.getByRole('button', { name: 'Reset game' })
    expect(screen.queryByRole('button', { name: 'Erase all game progress' })).not.toBeInTheDocument()
    await user.click(button)
    expect(confirm).toHaveBeenCalledWith(expect.stringContaining('on all devices'))
    expect(h.committedProgress().resources.base).toBe(1000)
    expect(h.backend.onlineCommit.mock.calls.some(([request]) => JSON.parse(request.payload).operationKind === 'reset')).toBe(false)
    confirm.mockReturnValue(true)
    h.delayReset()
    await waitFor(() => expect(h.session.view().status).toBe('ready'))
    await user.click(button)
    await waitFor(() => expect(h.backend.onlineCommit.mock.calls.some(([request]) => JSON.parse(request.payload).operationKind === 'reset')).toBe(true))
    expect(h.committedProgress().resources.base).toBe(1000)
    expect(localStorage.getItem('tens_game_state')).toBe(legacy)
    await act(async () => h.resumeReset())
    expect(await screen.findByRole('dialog', { name: 'One bit left' }, { timeout: 10000 })).toBeVisible()
    expect(h.committedProgress().resources.base).toBe(1)
    expect(localStorage.getItem('tens_game_state')).toBe(legacy)
  })

  it('edits the detached Dev game through the visible internal controls without touching canonical or legacy progress', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
    vi.stubGlobal('matchMedia', vi.fn(query => ({
      matches: false, media: query, onchange: null, addEventListener: vi.fn(),
      removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
    })))
    const legacy = JSON.stringify({ intro: { bits: 7 } })
    const legacyDev = JSON.stringify({ purge: { points: 17 } })
    localStorage.setItem('tens_game_state', legacy)
    localStorage.setItem('tens_dev_state', legacyDev)
    const initial = createInitialGameState()
    const h = makeHarness(false, 100, { ...initial,
      intro: { ...initial.intro, mainGameUnlocked: true },
      resources: { ...initial.resources, base: 1000 } })
    const user = userEvent.setup()
    render(<OnlineSaveGate namespace="alpha" connect={h.connect}
      renderGame={({ session, view }) => <App onlineSession={session} onlineView={view} />}
      monetization={{ adsAvailable: false }} />)
    await user.click(await screen.findByRole('button', { name: /open dev mode/i }, { timeout: 10000 }))
    await screen.findByRole('heading', { level: 1, name: /^dev mode$/i })
    await waitFor(() => expect(h.session.view().status).toBe('ready'))
    await user.click(screen.getByRole('button', { name: /^dev mode$/i }))
    expect(screen.getByRole('button', { name: /^dev mode$/i })).toHaveAttribute('aria-pressed', 'true')
    await user.type(screen.getByRole('searchbox', { name: /search variables/i }), 'purge.points')
    const input = screen.getByLabelText('purge.points')
    await user.clear(input)
    await user.type(input, '123{Enter}')
    const key = Object.keys(localStorage).find(k => k.startsWith('tens_online_experiment_v1:'))
    expect(JSON.parse(localStorage.getItem(key)).purge.points).toBe(123)
    expect(h.committedProgress().purge.points).toBe(initial.purge.points)
    expect(h.committedProgress().resources.base).toBe(1000)
    expect(localStorage.getItem('tens_game_state')).toBe(legacy)
    expect(localStorage.getItem('tens_dev_state')).toBe(legacyDev)
    await user.click(screen.getByRole('button', { name: /^dev mode$/i }))
    expect(screen.getByRole('button', { name: /^dev mode$/i })).toHaveAttribute('aria-pressed', 'false')
    expect(h.committedProgress().purge.points).toBe(initial.purge.points)
  }, 20000)

  it('opens and resets the verified detached Sandbox via Settings without changing the main online save', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
    vi.stubGlobal('matchMedia', vi.fn(query => ({
      matches: false, media: query, onchange: null, addEventListener: vi.fn(),
      removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
    })))
    vi.spyOn(sandboxStorage, 'onlineSandboxSupported').mockReturnValue(true)
    vi.spyOn(sandboxStorage.canonicalSandboxStore, 'entitled').mockResolvedValue(true)
    vi.spyOn(sandboxStorage.canonicalSandboxStore, 'legacy').mockResolvedValue(null)
    let data = null
    vi.spyOn(sandboxStorage.canonicalSandboxStore, 'read').mockImplementation(async () => data)
    const write = vi.spyOn(sandboxStorage.canonicalSandboxStore, 'write').mockImplementation(async (_scope, next) => { data = next })
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true)
    const initial = createInitialGameState()
    const h = makeHarness(false, 100, { ...initial,
      intro: { ...initial.intro, mainGameUnlocked: true },
      resources: { ...initial.resources, base: 1000 } })
    const user = userEvent.setup()
    render(<OnlineSaveGate namespace="alpha" connect={h.connect}
      renderGame={({ session, view }) => <App onlineSession={session} onlineView={view} />}
      monetization={{ adsAvailable: false }} />)
    await screen.findByRole('button', { name: /open settings/i }, { timeout: 10000 })
    await openSettings(user)
    await user.click(await screen.findByRole('button', { name: 'Create Sandbox' }, { timeout: 10000 }))
    expect(await screen.findByRole('button', { name: 'Exit Sandbox' })).toBeVisible()
    expect(parseImportedGame(JSON.parse(data).progress).state.resources.base).toBe(1000)
    await openSettings(user)
    await user.click(screen.getByRole('button', { name: 'Reset game' }))
    await waitFor(() => expect(parseImportedGame(JSON.parse(data).progress).state.resources.base).toBe(1))
    expect(confirm).not.toHaveBeenCalledWith(expect.stringContaining('on all devices'))
    expect(h.committedProgress().resources.base).toBe(1000)
    expect(h.backend.onlineCommit.mock.calls.some(([request]) => JSON.parse(request.payload).operationKind === 'reset')).toBe(false)
    expect(write).toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Exit Sandbox' }))
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Exit Sandbox' })).toBeNull())
    expect(h.committedProgress().resources.base).toBe(1000)
  }, 20000)

})
