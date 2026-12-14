import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const startup = vi.hoisted(() => {
  const candidate = { slotId: '0', checkpoint: { raw: 'pair' } }
  return { candidate, start: vi.fn(), choose: vi.fn(), retry: vi.fn(), blocked: false }
})
vi.mock('services/startupICloudSync', () => ({
  STARTUP_ICLOUD_WAIT_MS: 2500,
  startupICloudCandidate: startup.choose,
  prepareStartupICloudSync: startup.start,
}))

vi.mock('services/useICloudPresence', () => ({
  useICloudPresence: () => ({ blocked: startup.blocked, ready: true, retry: startup.retry }),
}))

import App from './App'

beforeEach(() => {
  localStorage.clear()
  startup.choose.mockReturnValue(startup.candidate)
  startup.blocked = false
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
    expect(screen.getByText(/later in Settings.*Recovery copies/i)).toBeVisible()
    expect(screen.getByRole('button', { name: 'Review recovery copies' })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Continue playing' }))
    expect(screen.queryByRole('heading', { name: 'Different progress on your devices' })).not.toBeInTheDocument()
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
