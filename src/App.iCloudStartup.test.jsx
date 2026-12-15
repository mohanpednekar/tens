import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const startup = vi.hoisted(() => {
  const candidate = { slotId: '0', checkpoint: { raw: 'pair' } }
  return { candidate, start: vi.fn(), choose: vi.fn(), retry: vi.fn(), blocked: false, resumeEpoch: 0, backup: null, nativeNav: false, hideNav: vi.fn() }
})
vi.mock('@capacitor/core', async importOriginal => {
  const original = await importOriginal()
  return { ...original, Capacitor: { ...original.Capacitor,
    getPlatform: () => startup.nativeNav ? 'ios' : original.Capacitor.getPlatform(),
    isPluginAvailable: name => name === 'NativeAppNav' && startup.nativeNav || original.Capacitor.isPluginAvailable(name),
  } }
})
vi.mock('components/AppNav/nativePlugin', () => ({ NativeAppNav: { hide: startup.hideNav } }))
vi.mock('services/startupICloudSync', () => ({
  STARTUP_ICLOUD_WAIT_MS: 2500,
  startupICloudCandidate: startup.choose,
  prepareStartupICloudSync: startup.start,
}))

vi.mock('services/useICloudPresence', () => ({
  useICloudPresence: () => ({ blocked: startup.blocked, ready: true, resumeEpoch: startup.resumeEpoch, retry: startup.retry }),
}))

vi.mock('services/iCloudBackup', async importOriginal => ({
  ...await importOriginal(),
  loadICloudBackup: async () => startup.backup,
}))

import { createInitialGameState } from 'game/engine'
import { computeInitialGame } from 'game/gameSession'
import { importICloudSaveJson, loadGameState, SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import App from './App'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  startup.choose.mockReturnValue(startup.candidate)
  startup.blocked = false
  startup.resumeEpoch = 0
  startup.backup = null
  startup.nativeNav = false
  vi.useFakeTimers()
})
afterEach(() => { vi.useRealTimers(); vi.resetAllMocks() })

describe('pre-simulation iCloud launch', () => {
  it('blocks before running the game or sync while a peer is confirmed active', () => {
    startup.blocked = true
    const ui = render(<App />)
    expect(screen.getByRole('heading', { name: 'Playing on another device' })).toBeVisible()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(startup.start).not.toHaveBeenCalled()
    startup.blocked = false
    startup.start.mockImplementation(() => new Promise(() => {}))
    ui.rerender(<App />)
    expect(startup.start).toHaveBeenCalledOnce()
  })

  it('does not start the game while a paired startup check can still commit', async () => {
    let finish
    startup.start.mockImplementation(() => new Promise(resolve => { finish = resolve }))
    render(<App />)
    expect(screen.getByRole('heading', { name: 'TENS' })).toBeVisible()
    expect(screen.getByRole('status', { name: '' })).toHaveTextContent('Checking iCloud progress')
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(startup.start.mock.calls[0][1]()).toBe(true)
    await act(async () => { finish('unchanged') })
    expect(screen.queryByText('Checking iCloud progress…')).not.toBeInTheDocument()
  })

  it('explains the resolved offline fork and lets the player review it later in Settings', async () => {
    startup.start.mockResolvedValue('resolved_cloud')
    render(<App />)
    await act(async () => {})
    expect(screen.getByRole('heading', { name: 'Different progress on your devices' })).toBeVisible()
    expect(screen.getByText(/continued with the progress from iCloud/i)).toBeVisible()
    expect(screen.getByText(/later in Settings.*Snapshots/i)).toBeVisible()
    expect(screen.getByRole('button', { name: 'Review snapshots' })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Continue playing' }))
    expect(screen.queryByRole('heading', { name: 'Different progress on your devices' })).not.toBeInTheDocument()
  })

  it('hides a native iOS tab bar that survived reopening into Snapshots', async () => {
    startup.nativeNav = true
    let confirmHidden
    startup.hideNav.mockImplementation(() => new Promise(resolve => { confirmHidden = resolve }))
    const local = createInitialGameState()
    importICloudSaveJson(serializeSaveForExport(local), '0')
    saveICloudSyncCheckpoint('0', { accountToken: 'account', version: 'latest', localHash: 'a'.repeat(64) })
    sessionStorage.setItem('tens_review_icloud_recovery', '0')
    startup.backup = {
      inspect: vi.fn().mockResolvedValue({ accountToken: 'account', version: 'latest' }),
      recoveryList: vi.fn().mockResolvedValue({ entries: [] }),
      forceReconcile: vi.fn(),
    }
    startup.start.mockResolvedValue('unchanged')
    render(<App />)
    await act(async () => {})
    const screenRoot = screen.getByRole('main')
    expect(screenRoot).toHaveAttribute('data-native-nav-pending')
    const useDevice = screen.getByRole('button', { name: /Use this device’s progress everywhere/i })
    expect(useDevice).toBeVisible()
    expect(startup.hideNav).toHaveBeenCalledOnce()
    await act(async () => { confirmHidden() })
    expect(screenRoot).not.toHaveAttribute('data-native-nav-pending')
    fireEvent.click(useDevice)
    expect(screen.getByRole('heading', { name: 'Replace shared progress?' })).toBeVisible()
    expect(startup.backup.forceReconcile).not.toHaveBeenCalled()
  })

  it('compares current progress with a selected snapshot before any write', async () => {
    const initial = createInitialGameState()
    const cloud = { ...initial, intro: { ...initial.intro, mainGameUnlocked: true },
      resources: { ...initial.resources, base: 8_000 }, purge: { ...initial.purge, count: 2, points: 12 } }
    const local = { ...cloud, purge: { ...cloud.purge, count: 5, points: 25 } }
    importICloudSaveJson(serializeSaveForExport(local), '0')
    saveICloudSyncCheckpoint('0', { accountToken: 'account', version: 'latest', localHash: 'a'.repeat(64) })
    const savedAt = new Date(Date.now() - 70 * 60_000).toISOString()
    startup.backup = {
      inspect: vi.fn().mockResolvedValue({ accountToken: 'account', version: 'latest' }),
      recoveryList: vi.fn().mockResolvedValue({ entries: [
        { key: '1-1', savedAt, version: 'snapshot', schemaVersion: SAVE_SCHEMA_VERSION },
      ] }),
      recoveryRead: vi.fn().mockResolvedValue({ payload: serializeSaveForExport(cloud) }),
      backup: vi.fn(),
      protectConflict: vi.fn(),
    }
    startup.start.mockResolvedValue('resolved_local')
    render(<App />)
    await act(async () => {})
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Review snapshots' })) })
    expect(screen.getByRole('heading', { name: 'Snapshots' })).toBeVisible()
    const snapshot = screen.getByRole('button', { name: /1,000 B Factory.*12 PP.*2 Purges/i })
    expect(snapshot).toHaveTextContent('1 hr 10 min ago')
    expect(snapshot.querySelector('time')).toHaveAttribute('datetime', savedAt)
    expect(snapshot.querySelector('time')).toHaveTextContent(new Date(savedAt).toLocaleString())
    expect(screen.queryByRole('button', { name: 'Use this snapshot' })).not.toBeInTheDocument()
    expect(startup.backup.recoveryRead).toHaveBeenCalledOnce()
    await act(async () => { fireEvent.click(snapshot) })
    expect(startup.backup.recoveryRead).toHaveBeenCalledTimes(2)
    expect(screen.getByRole('heading', { name: 'On this device' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Selected snapshot' })).toBeVisible()
    expect(screen.getByText('25')).toBeVisible()
    expect(within(screen.getByLabelText('Snapshot actions')).getByRole('button', { name: 'Use this snapshot' })).toBeVisible()
    expect(screen.getByRole('region', { name: 'Snapshot content' })).toHaveAttribute('tabindex', '0')
    expect(startup.backup.backup).not.toHaveBeenCalled()
    expect(startup.backup.protectConflict).not.toHaveBeenCalled()
  })

  it('keeps snapshots independently reviewable when one stats preview is slow or fails', async () => {
    const cloud = createInitialGameState()
    importICloudSaveJson(serializeSaveForExport(cloud), '0')
    saveICloudSyncCheckpoint('0', { accountToken: 'account', version: 'latest', localHash: 'a'.repeat(64) })
    sessionStorage.setItem('tens_review_icloud_recovery', '0')
    const now = Date.now()
    let rejectSlow
    startup.backup = {
      inspect: vi.fn().mockResolvedValue({ accountToken: 'account', version: 'latest' }),
      recoveryList: vi.fn().mockResolvedValue({ entries: [
        { key: '1-1', savedAt: new Date(now - 70 * 60_000).toISOString(), version: 'slow', schemaVersion: SAVE_SCHEMA_VERSION },
        { key: '4-1', savedAt: new Date(now - 255 * 60_000).toISOString(), version: 'fast', schemaVersion: SAVE_SCHEMA_VERSION },
      ] }),
      recoveryRead: vi.fn().mockImplementationOnce(() => new Promise((_, reject) => { rejectSlow = reject }))
        .mockResolvedValue({ payload: serializeSaveForExport(cloud) }),
      backup: vi.fn(),
    }
    startup.start.mockResolvedValue('resolved_local')
    render(<App />)
    await act(async () => {})
    expect(screen.getByRole('button', { name: /Loading stats.*1 hr 10 min ago/i })).toBeEnabled()
    expect(screen.getByRole('button', { name: /Stream capacity.*4 hr 15 min ago/i })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Continue playing' })).toBeEnabled()
    await act(async () => { rejectSlow(new Error('offline')) })
    const unavailable = screen.getByRole('button', { name: /Stats unavailable.*1 hr 10 min ago/i })
    await act(async () => { fireEvent.click(unavailable) })
    expect(screen.getByRole('heading', { name: 'Selected snapshot' })).toBeVisible()
    expect(startup.backup.backup).not.toHaveBeenCalled()
  })

  it('uses a selected timed snapshot everywhere only after the dangerous confirmation', async () => {
    const snapshot = createInitialGameState()
    const local = { ...snapshot, purge: { ...snapshot.purge, points: 25 } }
    importICloudSaveJson(serializeSaveForExport(local), '0')
    saveICloudSyncCheckpoint('0', { accountToken: 'account', version: 'latest', localHash: 'a'.repeat(64) })
    sessionStorage.setItem('tens_review_icloud_recovery', '0')
    const savedAt = new Date(Date.now() - 70 * 60_000).toISOString()
    startup.backup = {
      inspect: vi.fn().mockResolvedValue({ accountToken: 'account', version: 'latest' }),
      recoveryList: vi.fn().mockResolvedValue({ entries: [
        { key: '1-1', savedAt, version: 'timed', schemaVersion: SAVE_SCHEMA_VERSION },
        { key: 'previous-device', savedAt, version: 'fork', schemaVersion: SAVE_SCHEMA_VERSION },
      ] }),
      recoveryRead: vi.fn().mockResolvedValue({ payload: serializeSaveForExport(snapshot) }),
      foreground: vi.fn().mockResolvedValue({ otherActive: false }),
      fingerprint: vi.fn().mockResolvedValue({ hash: 'b'.repeat(64) }),
      forceReconcile: vi.fn().mockResolvedValue({ version: 'new-shared', reconciliationGeneration: 1 }),
      backup: vi.fn(),
      protectConflict: vi.fn(),
    }
    startup.start.mockResolvedValue('unchanged')
    render(<App />)
    await act(async () => {})
    const timed = screen.getAllByRole('button', { name: /Stream capacity.*1 hr 10 min ago/i })
      .find(button => !button.textContent.includes('Previous device copy'))
    expect(timed).toBeVisible()
    await act(async () => { fireEvent.click(timed) })
    fireEvent.click(screen.getByRole('button', { name: /use this snapshot on all devices/i }))
    const warning = screen.getByRole('region', { name: 'Replace shared progress?' })
    expect(warning).toHaveTextContent('Timed snapshots are kept.')
    expect(warning).toHaveTextContent('including play while offline')
    expect(startup.backup.forceReconcile).not.toHaveBeenCalled()
    fireEvent.click(within(warning).getByRole('button', { name: 'Cancel' }))
    expect(screen.getByRole('heading', { name: 'Use this snapshot?' })).toBeVisible()
    expect(startup.backup.forceReconcile).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: /use this snapshot on all devices/i }))
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Replace progress on all devices' })) })
    await vi.waitFor(() => expect(startup.backup.forceReconcile).toHaveBeenCalledOnce())
    expect(startup.backup.forceReconcile).toHaveBeenCalledWith({
      slotId: '0', accountToken: 'account', version: 'latest',
      payload: expect.any(String), schemaVersion: SAVE_SCHEMA_VERSION,
    })
    expect(startup.backup.protectConflict).not.toHaveBeenCalled()
    expect(startup.backup.backup).not.toHaveBeenCalled()
  })

  it('opens the snapshots list directly from the Settings entry', async () => {
    // The Settings entry records its requested destination across a reload.
    sessionStorage.setItem('tens_review_icloud_recovery', '0')
    saveICloudSyncCheckpoint('0', { accountToken: 'account', version: 'latest', localHash: 'a'.repeat(64) })
    startup.backup = {
      inspect: vi.fn().mockResolvedValue({ accountToken: 'account', version: 'latest' }),
      recoveryList: vi.fn().mockResolvedValue({ entries: [] }),
    }
    startup.start.mockResolvedValue('resolved_local')
    render(<App />)
    await act(async () => {})
    expect(screen.getByRole('heading', { name: 'Snapshots' })).toBeVisible()
    expect(screen.getByRole('button', { name: /^1 hour/ })).toBeDisabled()
    expect(screen.queryByRole('button', { name: 'Review snapshots' })).not.toBeInTheDocument()
  })

  it('keeps the engine stopped after a slow check and still accepts the latest save', async () => {
    let finish
    startup.start.mockImplementation(() => new Promise(resolve => { finish = resolve }))
    render(<App />)
    const live = startup.start.mock.calls[0][1]
    await act(async () => { await vi.advanceTimersByTimeAsync(2500) })
    expect(screen.getByRole('status')).toHaveTextContent('iCloud is taking longer')
    expect(screen.getByRole('button', { name: 'Play offline' })).toBeVisible()
    expect(live()).toBe(true)
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    await act(async () => { finish('downloaded') })
    expect(screen.queryByRole('button', { name: 'Play offline' })).not.toBeInTheDocument()
    expect(live()).toBe(false)
  })

  it('computes catch-up once, from the accepted iCloud save and its timestamp', async () => {
    const fresh = createInitialGameState()
    const state = (bits, capacity) => serializeSaveForExport({
      ...fresh, intro: { ...fresh.intro, bits, capacity, byteCreated: true },
    })
    const now = Date.now()
    importICloudSaveJson(state(8, 256), '0', now - 2 * 3600_000)
    const stale = localStorage.getItem('tens_game_state')
    let finish
    startup.start.mockImplementation(() => new Promise(resolve => { finish = resolve }))
    render(<App />)
    await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
    expect(localStorage.getItem('tens_game_state')).toBe(stale)
    expect(screen.getByRole('button', { name: 'Play offline' })).toBeVisible()
    const cloudBits = 120
    importICloudSaveJson(state(cloudBits, 512), '0', Date.now() - 5000)
    const expected = computeInitialGame().state.intro
    expect(expected.bits).toBeGreaterThan(cloudBits)
    await act(async () => { finish('downloaded') })
    expect(loadGameState().intro.capacity).toBe(512)
    expect(loadGameState().intro.bits).toBe(expected.bits)
  })

  it('explicit offline play invalidates an outstanding iCloud result', async () => {
    let finish
    startup.start.mockImplementation(() => new Promise(resolve => { finish = resolve }))
    render(<App />)
    const live = startup.start.mock.calls[0][1]
    await act(async () => { await vi.advanceTimersByTimeAsync(2500) })
    fireEvent.click(screen.getByRole('button', { name: 'Play offline' }))
    expect(live()).toBe(false)
    await act(async () => { finish('downloaded') })
    expect(screen.queryByRole('button', { name: 'Play offline' })).not.toBeInTheDocument()
  })

  it('checks iCloud again after a handoff resume, even if loading states were batched', async () => {
    startup.start.mockResolvedValueOnce('unchanged').mockImplementation(() => new Promise(() => {}))
    const view = render(<App />)
    await act(async () => {})
    expect(startup.start).toHaveBeenCalledOnce()
    startup.resumeEpoch += 1
    view.rerender(<App />)
    expect(startup.start).toHaveBeenCalledTimes(2)
    expect(screen.getByRole('status', { name: '' })).toHaveTextContent('Checking iCloud progress')
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
  })
})
