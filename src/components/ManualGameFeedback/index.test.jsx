import { act, render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { buildTheme } from 'theme/tokens'
import ManualGameFeedback from 'components/ManualGameFeedback'
import { playGameHaptic } from 'components/ManualGameFeedback/haptics'

vi.mock('components/ManualGameFeedback/haptics', () => ({ playGameHaptic: vi.fn() }))

const makeEvent = (patch = {}) => {
  const at = performance.now()
  return {
    id: 'compile', at, until: at + 1000, delta: 0,
    beats: [{ at: 0, text: 'Compiling', pulse: 'tap' }, { at: 400, text: 'Compiled', pulse: 'success' }],
    ...patch,
  }
}
const ui = (event, haptics) => (
  <ThemeProvider theme={buildTheme('dark')}><ManualGameFeedback event={event} haptics={haptics} /></ThemeProvider>
)

describe('ManualGameFeedback', () => {
  beforeEach(() => { vi.useFakeTimers(); playGameHaptic.mockClear() })
  afterEach(() => { vi.useRealTimers() })

  it('renders nothing without an event', () => {
    const { unmount } = render(ui(null, true))
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    unmount()
  })

  it('shows each beat in turn, then clears at the end', () => {
    const { unmount } = render(ui(makeEvent(), false))
    expect(screen.getByRole('status')).toHaveTextContent('Compiling')
    act(() => { vi.advanceTimersByTime(450) })
    expect(screen.getByRole('status')).toHaveTextContent('Compiled')
    act(() => { vi.advanceTimersByTime(700) })
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    unmount()
  })

  it('appends the award on the last beat only', () => {
    const { unmount } = render(ui(makeEvent({ id: 'purge', delta: 3 }), false))
    expect(screen.getByRole('status')).not.toHaveTextContent('PP')
    act(() => { vi.advanceTimersByTime(450) })
    expect(screen.getByRole('status')).toHaveTextContent('Compiled · +3 PP')
    unmount()
  })

  it('plays the fresh beat pulse only when haptics are enabled', () => {
    const on = render(ui(makeEvent(), true))
    expect(playGameHaptic).toHaveBeenCalledWith('tap')
    on.unmount()
    playGameHaptic.mockClear()
    const off = render(ui(makeEvent(), false))
    expect(playGameHaptic).not.toHaveBeenCalled()
    off.unmount()
  })

  it('skips the pulse for a stale beat', () => {
    const event = makeEvent()
    vi.advanceTimersByTime(300)
    const { unmount } = render(ui({ ...event, until: event.until + 300 }, true))
    expect(playGameHaptic).not.toHaveBeenCalled()
    unmount()
  })

  it('stops on pagehide', () => {
    const { unmount } = render(ui(makeEvent(), true))
    expect(screen.getByRole('status')).toBeInTheDocument()
    act(() => { window.dispatchEvent(new Event('pagehide')) })
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    unmount()
  })

  it('stops when the document becomes hidden', () => {
    const { unmount } = render(ui(makeEvent(), true))
    const spy = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden')
    act(() => { document.dispatchEvent(new Event('visibilitychange')) })
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    spy.mockRestore()
    unmount()
  })
})
