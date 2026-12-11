import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const startup = vi.hoisted(() => {
  const candidate = { slotId: '0', checkpoint: { raw: 'pair' } }
  return { candidate, start: vi.fn(), choose: vi.fn() }
})
vi.mock('services/startupICloudSync', () => ({
  STARTUP_ICLOUD_WAIT_MS: 2500,
  startupICloudCandidate: startup.choose,
  prepareStartupICloudSync: startup.start,
}))

import App from './App'

beforeEach(() => {
  localStorage.clear()
  startup.choose.mockReturnValue(startup.candidate)
  vi.useFakeTimers()
})
afterEach(() => { vi.useRealTimers(); vi.resetAllMocks() })

describe('pre-simulation iCloud launch', () => {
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
