import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const startup = vi.hoisted(() => {
  const candidate = { slotId: '0', checkpoint: { raw: 'pair' } }
  return { candidate, start: vi.fn(), choose: vi.fn(), retry: vi.fn(), blocked: false, backup: null }
})
vi.mock('services/startupICloudSync', () => ({
  STARTUP_ICLOUD_WAIT_MS: 2500,
  startupICloudCandidate: startup.choose,
  prepareStartupICloudSync: startup.start,
}))

vi.mock('services/useICloudPresence', () => ({
  useICloudPresence: () => ({ blocked: startup.blocked, ready: true, retry: startup.retry }),
}))

vi.mock('services/iCloudBackup', async importOriginal => ({
  ...await importOriginal(),
  loadICloudBackup: async () => startup.backup,
}))

import { createInitialGameState } from 'game/engine'
import { importICloudSaveJson, SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import App from './App'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  startup.choose.mockReturnValue(startup.candidate)
  startup.blocked = false
  startup.backup = null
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

  it('compares current progress with a selected snapshot before any write', async () => {
    const cloud = createInitialGameState()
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
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /^1 hour/ })) })
    expect(screen.getByRole('heading', { name: 'On this device' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Selected snapshot' })).toBeVisible()
    expect(screen.getByText('25')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Use this snapshot' })).toBeVisible()
    expect(startup.backup.backup).not.toHaveBeenCalled()
    expect(startup.backup.protectConflict).not.toHaveBeenCalled()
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

  it('starts local play after a bounded wait and makes an overdue result ineligible', async () => {
    let finish
    startup.start.mockImplementation(() => new Promise(resolve => { finish = resolve }))
    render(<App />)
    const live = startup.start.mock.calls[0][1]
    await act(async () => { await vi.advanceTimersByTimeAsync(2500) })
    expect(screen.queryByText('Checking iCloud progress…')).not.toBeInTheDocument()
    expect(live()).toBe(false)
    await act(async () => { finish('downloaded') })
    expect(live()).toBe(false)
  })
})
