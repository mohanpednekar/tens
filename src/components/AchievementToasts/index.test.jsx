import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { StrictMode } from 'react'
import { ThemeProvider } from 'theme'
import AchievementToasts from 'components/AchievementToasts'

const mk = ids => ({ achievements: { earned: Object.fromEntries(ids.map(id => [id, true])), counters: {} } })
const ui = (state, baseline = { epoch: 0, earned: {} }, durationSeconds, paused = false) => (
  <ThemeProvider mode="dark"><AchievementToasts paused={paused} baseline={baseline} durationSeconds={durationSeconds} state={state} /></ThemeProvider>
)
const toasts = () => within(screen.getByRole('status', { name: 'achievement notifications' })).queryAllByText('Achievement unlocked')

describe('AchievementToasts', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('staggers simultaneous toasts 250 ms apart and shows each for the default 10 s', () => {
    const { rerender, unmount } = render(ui(mk([])))
    rerender(ui(mk(['helloWorld', 'itCompiles'])))
    expect(toasts()).toHaveLength(1)
    act(() => { vi.advanceTimersByTime(249) })
    expect(toasts()).toHaveLength(1)
    act(() => { vi.advanceTimersByTime(1) })
    expect(toasts()).toHaveLength(2)
    act(() => { vi.advanceTimersByTime(9750) })
    expect(toasts()).toHaveLength(1)
    act(() => { vi.advanceTimersByTime(250) })
    expect(toasts()).toHaveLength(0)
    unmount()
  })

  it('announces a secret in the incognito card for the selected 5 s', () => {
    const { rerender, unmount } = render(ui(mk([])))
    rerender(ui(mk(['rtfm']), undefined, 5))
    const region = screen.getByRole('status', { name: 'achievement notifications' })
    expect(within(region).getByText('🕵️ Secret unlocked')).toBeInTheDocument()
    expect(within(region).getByText('RTFM').closest('[data-achievement-toast]')).toHaveAttribute('data-secret', 'true')
    expect(within(region).getByText('A bookmark for the page you won’t read')).toBeInTheDocument()
    act(() => { vi.advanceTimersByTime(4999) })
    expect(within(region).queryByText('RTFM')).toBeInTheDocument()
    act(() => { vi.advanceTimersByTime(1) })
    expect(within(region).queryByText('RTFM')).toBeNull()
    unmount()
  })

  it('rotates just the upside-down Factory toast while leaving accessible copy intact', () => {
    const { rerender } = render(ui(mk([])))
    rerender(ui(mk(['rtfm', 'upsideDownMonitor'])))
    act(() => { vi.advanceTimersByTime(250) })
    const upsideDown = screen.getByText('Why is my monitor upside down?').closest('[data-achievement-toast]')
    const normal = screen.getByText('RTFM').closest('[data-achievement-toast]')
    expect(getComputedStyle(upsideDown).transform).toBe('rotate(180deg)')
    expect(getComputedStyle(normal).transform).not.toBe('rotate(180deg)')
  })

  it('keeps an existing toast deadline and starts subsequent toasts with the new duration', () => {
    const { rerender } = render(ui(mk(['helloWorld'])))
    act(() => { vi.advanceTimersByTime(300) })
    rerender(ui(mk(['helloWorld', 'itCompiles']), undefined, 3))
    expect(toasts()).toHaveLength(2)
    act(() => { vi.advanceTimersByTime(2999) })
    expect(toasts()).toHaveLength(2)
    act(() => { vi.advanceTimersByTime(1) })
    expect(toasts()).toHaveLength(1)
    expect(screen.getByText('Hello, World')).toBeInTheDocument()
  })

  it('announces achievements earned offline versus the pre-catch-up baseline', () => {
    const { unmount } = render(ui(mk(['helloWorld'])))
    act(() => { vi.advanceTimersByTime(1) })
    expect(toasts()).toHaveLength(1)
    unmount()
  })

  it('does not toast the baseline itself', () => {
    const { unmount } = render(ui(mk(['helloWorld']), { epoch: 0, earned: { helloWorld: true } }))
    act(() => { vi.advanceTimersByTime(10) })
    expect(toasts()).toHaveLength(0)
    unmount()
  })

  it('a new epoch rebaselines: switching back to a larger slot does not replay old toasts', () => {
    const old = { helloWorld: true, itCompiles: true }
    const { rerender, unmount } = render(ui(mk(['helloWorld', 'itCompiles']), { epoch: 0, earned: old }))
    rerender(ui(mk([]), { epoch: 1, earned: {} }))
    rerender(ui(mk(['helloWorld', 'itCompiles']), { epoch: 2, earned: old }))
    act(() => { vi.advanceTimersByTime(10) })
    expect(toasts()).toHaveLength(0)
    unmount()
  })

  it('announces unlocks from a switched slot\'s own catch-up', () => {
    const { rerender, unmount } = render(ui(mk([]), { epoch: 0, earned: {} }))
    rerender(ui(mk(['helloWorld']), { epoch: 1, earned: {} }))
    act(() => { vi.advanceTimersByTime(1) })
    expect(toasts()).toHaveLength(1)
    unmount()
  })

  it('drops queued toasts when the epoch moves on', () => {
    const { rerender, unmount } = render(ui(mk([]), { epoch: 0, earned: {} }))
    rerender(ui(mk(['helloWorld', 'itCompiles']), { epoch: 0, earned: {} }))
    rerender(ui(mk([]), { epoch: 1, earned: {} }))
    act(() => { vi.advanceTimersByTime(1000) })
    expect(toasts()).toHaveLength(1)
    act(() => { vi.advanceTimersByTime(9000) })
    expect(toasts()).toHaveLength(0)
    unmount()
  })

  it('shows the reward only for achievements that have one', () => {
    const { rerender, unmount } = render(ui(mk([])))
    rerender(ui(mk(['helloWorld', 'levelPower1'])))
    act(() => { vi.advanceTimersByTime(300) })
    const text = screen.getByRole('status', { name: 'achievement notifications' }).textContent
    expect(text).toContain('+0.05 per-level multiplier')
    expect(text).not.toContain('⭐')
    unmount()
  })

  it('announces the Byte Generator unlock without a Ping bonus or story instruction', () => {
    const { rerender } = render(ui(mk([])))
    rerender(ui(mk(['helloWorld'])))
    expect(screen.getByText('Byte Generator unlocked.')).toBeVisible()
    expect(screen.queryByText('Now fill it.')).not.toBeInTheDocument()
    expect(screen.queryByText('Ping bonus fades 10% slower')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Details for Hello, World' }))
    expect(screen.queryByText(/Ping bonus fades/)).not.toBeInTheDocument()
  })

  it('shows that Kibi, not Kilo unlocks Storage Pools', () => {
    const { rerender, unmount } = render(ui(mk([])))
    rerender(ui(mk(['kibiNotKilo'])))
    act(() => { vi.advanceTimersByTime(300) })
    expect(screen.getByRole('status', { name: 'achievement notifications' }).textContent).toBe('Achievement unlockedKibi, not KiloUnlocks Storage Pools')
    unmount()
  })

  it('still shows offline toasts under StrictMode', () => {
    const { unmount } = render(<StrictMode>{ui(mk(['helloWorld']))}</StrictMode>)
    act(() => { vi.advanceTimersByTime(1) })
    expect(toasts()).toHaveLength(1)
    unmount()
  })

  it('caps simultaneous toasts and still delivers every overflow toast', () => {
    const ids = ['helloWorld', 'itCompiles', 'pingOfDeath', 'kibiNotKilo', 'tier01Bought', 'tier02Bought', 'tier03Bought']
    const { rerender, unmount } = render(ui(mk([])))
    rerender(ui(mk(ids)))
    const shown = new Set()
    let maxAtOnce = 0
    for (let t = 0; t < 22000; t += 250) {
      const region = screen.getByRole('status', { name: 'achievement notifications' })
      maxAtOnce = Math.max(maxAtOnce, toasts().length)
      Array.from(region.children).forEach(el => shown.add(el.textContent))
      act(() => { vi.advanceTimersByTime(250) })
    }
    expect(maxAtOnce).toBe(5)
    expect(shown.size).toBe(7)
    expect(toasts()).toHaveLength(0)
    unmount()
  })

  it('holds toasts while the tab is hidden and shows them on return', () => {
    const spy = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden')
    const { rerender, unmount } = render(ui(mk([])))
    rerender(ui(mk(['helloWorld'])))
    act(() => { vi.advanceTimersByTime(20000) })
    expect(toasts()).toHaveLength(0)
    spy.mockReturnValue('visible')
    act(() => { document.dispatchEvent(new Event('visibilitychange')) })
    expect(toasts()).toHaveLength(1)
    spy.mockRestore()
    unmount()
  })

  it('parks visible notifications and does not spend new notification time behind a story dialog', () => {
    const first = mk(['helloWorld'])
    const second = mk(['helloWorld', 'itCompiles'])
    const { rerender } = render(ui(first, undefined, 3))
    act(() => { vi.advanceTimersByTime(750) })
    rerender(ui(first, undefined, 3, true))
    expect(toasts()).toHaveLength(0)
    rerender(ui(second, undefined, 3, true))
    act(() => { vi.advanceTimersByTime(20000) })
    expect(toasts()).toHaveLength(0)
    rerender(ui(second, undefined, 3, false))
    expect(screen.getByText('Hello, World')).toBeVisible()
    expect(screen.getByText('It compiles, ship it')).toBeVisible()
    act(() => { vi.advanceTimersByTime(2250) })
    expect(screen.queryByText('Hello, World')).not.toBeInTheDocument()
    expect(screen.getByText('It compiles, ship it')).toBeVisible()
    act(() => { vi.advanceTimersByTime(750) })
    expect(toasts()).toHaveLength(0)
  })

  it('uses the explicit GuideSheet pause and reveals the first Ping immediately after it closes', () => {
    const withGuide = (open, state) => (
      <ThemeProvider mode="dark">
        {open && <dialog open data-guide-sheet aria-modal="true">Prelude</dialog>}
        <AchievementToasts paused={open} baseline={{ epoch: 0, earned: {} }} state={state} />
      </ThemeProvider>
    )
    const { rerender, unmount } = render(withGuide(true, mk([])))
    expect(toasts()).toHaveLength(0)
    rerender(withGuide(false, mk(['helloWorld'])))
    // No MutationObserver flush or timer advance between the hand-off and first Ping.
    expect(screen.getByText('Byte Generator unlocked.')).toBeVisible()
    unmount()
  })

  it('still parks newly earned toasts behind other actual modals', async () => {
    const withConfirmation = (open, state) => (
      <ThemeProvider mode="dark">
        {open && <div role="alertdialog" aria-modal="true">Replace progress?</div>}
        <AchievementToasts baseline={{ epoch: 0, earned: {} }} state={state} />
      </ThemeProvider>
    )
    const { rerender, unmount } = render(withConfirmation(true, mk([])))
    rerender(withConfirmation(true, mk(['helloWorld'])))
    act(() => { vi.advanceTimersByTime(15000) })
    expect(toasts()).toHaveLength(0)
    await act(async () => { rerender(withConfirmation(false, mk(['helloWorld']))) })
    expect(screen.getByText('Byte Generator unlocked.')).toBeVisible()
    unmount()
  })

  it.each([true, false])('keeps old-slot notifications out of the next slot’s guide (already paused: %s)', oldPaused => {
    const { rerender } = render(ui(mk(['helloWorld']), undefined, 3))
    rerender(ui(mk(['helloWorld', 'itCompiles']), undefined, 3, oldPaused))
    const newBaseline = { epoch: 1, earned: {} }
    rerender(ui(mk([]), newBaseline, 3, !oldPaused))
    rerender(ui(mk([]), newBaseline, 3, false))
    act(() => { vi.advanceTimersByTime(1000) })
    expect(toasts()).toHaveLength(0)
  })

  it('pauses all visible timers and gives each its full duration again when details close', () => {
    const { rerender } = render(ui(mk(['helloWorld', 'itCompiles']), undefined, 3))
    act(() => { vi.advanceTimersByTime(2500) })
    fireEvent.click(screen.getByRole('button', { name: 'Details for Hello, World' }))
    expect(screen.getByText('Ping for the first time')).toBeVisible()
    rerender(ui(mk(['helloWorld', 'itCompiles', 'kibiNotKilo']), undefined, 3))
    act(() => { vi.advanceTimersByTime(15000) })
    expect(toasts()).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss Hello, World' }))
    expect(screen.queryByText('Kibi, not Kilo')).toBeNull()
    act(() => { vi.advanceTimersByTime(250) })
    expect(screen.getByText('Kibi, not Kilo')).toBeVisible()
    act(() => { vi.advanceTimersByTime(2749) })
    expect(toasts()).toHaveLength(2)
    act(() => { vi.advanceTimersByTime(1) })
    expect(screen.queryByText('It compiles, ship it')).toBeNull()
    expect(screen.getByText('Kibi, not Kilo')).toBeVisible()
    act(() => { vi.advanceTimersByTime(250) })
    expect(toasts()).toHaveLength(0)
  })

  it('switching which toast is expanded keeps timers paused; collapsing restarts them', () => {
    render(ui(mk(['helloWorld', 'itCompiles']), undefined, 3))
    act(() => { vi.advanceTimersByTime(250) })
    const first = screen.getByRole('button', { name: 'Details for Hello, World' })
    const next = screen.getByRole('button', { name: 'Details for It compiles, ship it' })
    fireEvent.click(first)
    fireEvent.click(next)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(next).toHaveAttribute('aria-expanded', 'true')
    act(() => { vi.advanceTimersByTime(4000) })
    expect(toasts()).toHaveLength(2)
    fireEvent.click(next)
    act(() => { vi.advanceTimersByTime(3000) })
    expect(screen.queryByText('Hello, World')).toBeNull()
    expect(screen.getByText('It compiles, ship it')).toBeVisible()
    act(() => { vi.advanceTimersByTime(249) })
    expect(toasts()).toHaveLength(1)
    act(() => { vi.advanceTimersByTime(1) })
    expect(toasts()).toHaveLength(0)
  })

  it('cancels every timer on unmount', () => {
    const { rerender, unmount } = render(ui(mk([])))
    rerender(ui(mk(['helloWorld', 'itCompiles'])))
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
