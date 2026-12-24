import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import OnlineSaveGate from './index'
import { createInitialGameState } from 'game/engine'
import { serializeSaveForExport } from 'game/storage'
import { createOnlineSaveClient } from 'services/onlineSaveClient'
import { createOnlineOperationJournal, createOnlineSaveSession } from 'services/onlineSaveSession'
import { initializeOnlineEnvelope } from 'services/onlineSaveProtocol'

vi.mock('services/onlineSaveBootstrap', () => ({ connectNativeOnlineSave: vi.fn() }))

const makeHarness = (delayClaim = false) => {
  const payload = serializeSaveForExport(createInitialGameState())
  const envelope = initializeOnlineEnvelope({ progress: payload, operationId: 'init' })
  let record = { accountToken: 'cloud', playerToken: 'gamekit', writer: 'phone',
    version: '1', savedAtMs: 1000, payload: JSON.stringify(envelope) }
  const values = new Map()
  let resolveClaim
  const claimGate = new Promise(resolve => { resolveClaim = resolve })
  let id = 0
  const backend = {
    onlineRead: vi.fn(async () => record),
    onlineCommit: vi.fn(async request => {
      const next = JSON.parse(request.payload)
      if (delayClaim && next.operationKind === 'offlineClaim') await claimGate
      if (request.version !== record.version) throw { code: 'backup_changed' }
      record = { ...record, version: String(Number(record.version) + 1), payload: request.payload,
        savedAtMs: record.savedAtMs + 2 * 3600 * 1000 }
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
  return { session, backend, resolveClaim, connect: async () => ({ session, inspectMigration: vi.fn() }) }
}
const renderGame = () => <button>Actual gameplay</button>
const WATCH = 'Watch a video for 100% speed on your time away'

describe('visible authoritative online startup', () => {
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
})
