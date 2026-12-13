import { act, render, screen } from '@testing-library/react'
import DailyThought from 'components/DailyThought'
import { withDailyThoughtLock } from 'components/DailyThought/claimGate'
import { claimDailyThought, DAILY_THOUGHT_KEY, DAILY_THOUGHTS, localThoughtDay, readDailyThought } from 'components/DailyThought/thoughts'
import { ThemeProvider } from 'theme'

const ui = (eligible = true) => <ThemeProvider mode="dark"><DailyThought eligible={eligible} /></ThemeProvider>
const card = () => screen.queryByRole('complementary', { name: 'Thought for the day' })
const advance = ms => act(() => vi.advanceTimersByTime(ms))
const visibility = mode => {
  vi.spyOn(document, 'visibilityState', 'get').mockReturnValue(mode)
  act(() => document.dispatchEvent(new Event('visibilitychange')))
}

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('navigator', { locks: { request: vi.fn((key, options, onGrant) => Promise.resolve(onGrant())) } })
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 11, 7, 23, 59, 50))
  vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

it('turns local dates into consecutive day numbers, with no UTC-day dependency', () => {
  const beforeMidnight = new Date(2026, 11, 7, 23, 59)
  const nextDay = new Date(2026, 11, 8, 0, 1)
  const noon = new Date(2026, 11, 7, 12)
  expect(localThoughtDay(beforeMidnight)).toBe(localThoughtDay(noon))
  expect(localThoughtDay(nextDay) - localThoughtDay(beforeMidnight)).toBe(1)
})

it('cycles on days actually shown and fails quietly if it cannot persist the claim', () => {
  expect(readDailyThought(300)).toBeNull()
  expect(claimDailyThought(300)).toBe(DAILY_THOUGHTS[0])
  const claimed = localStorage.getItem(DAILY_THOUGHT_KEY)
  expect(readDailyThought(300)).toBe(DAILY_THOUGHTS[0])
  expect(readDailyThought(301)).toBeNull()
  expect(localStorage.getItem(DAILY_THOUGHT_KEY)).toBe(claimed)
  expect(claimDailyThought(300)).toBeNull()
  expect(claimDailyThought(299)).toBeNull()
  expect(claimDailyThought(302)).toBe(DAILY_THOUGHTS[1])
  expect(claimDailyThought(303, { getItem: () => null, setItem: () => { throw new Error('denied') } })).toBeNull()
  localStorage.setItem(DAILY_THOUGHT_KEY, JSON.stringify({ day: 303, index: DAILY_THOUGHTS.length - 1 }))
  expect(claimDailyThought(304)).toBe(DAILY_THOUGHTS[0])
})

it('claims only after the quiet window, never moves focus, and does not repeat after dismissal or reload', () => {
  const tree = render(ui())
  advance(749)
  expect(card()).toBeNull()
  expect(localStorage.getItem(DAILY_THOUGHT_KEY)).toBeNull()
  advance(1)
  expect(card()).toHaveTextContent(DAILY_THOUGHTS[0])
  expect(document.activeElement).toBe(document.body)
  act(() => screen.getByRole('button', { name: 'Dismiss thought for the day' }).click())
  expect(card()).toBeNull()
  tree.unmount()
  render(ui())
  advance(750)
  expect(card()).toBeNull()
})

it('leaves a focused dismiss control available until the player moves on', () => {
  render(ui())
  advance(750)
  const dismiss = screen.getByRole('button', { name: 'Dismiss thought for the day' })
  act(() => dismiss.focus())
  advance(11_000)
  expect(card()).toBeInTheDocument()
  expect(dismiss).toHaveFocus()
  act(() => dismiss.blur())
  advance(10_000)
  expect(card()).toBeNull()
})

it('defers to mounted priority overlays and ineligible screens without using the day', async () => {
  const modal = document.createElement('div')
  modal.setAttribute('aria-modal', 'true')
  document.body.append(modal)
  const tree = render(ui(false))
  advance(500)
  tree.rerender(ui())
  advance(2000)
  expect(card()).toBeNull()
  expect(localStorage.getItem(DAILY_THOUGHT_KEY)).toBeNull()
  await act(async () => modal.remove())
  advance(750)
  expect(card()).toHaveTextContent(DAILY_THOUGHTS[0])
})

it('does not display at midnight without a new foreground session', () => {
  render(ui())
  advance(750)
  expect(card()).toHaveTextContent(DAILY_THOUGHTS[0])
  advance(10_000)
  expect(card()).toBeNull()
  advance(2000)
  expect(card()).toBeNull()
  visibility('hidden')
  advance(2000)
  expect(card()).toBeNull()
  visibility('visible')
  advance(750)
  expect(card()).toHaveTextContent(DAILY_THOUGHTS[1])
})

it('does not claim an expired session day when a blocker clears after midnight', () => {
  const tree = render(ui(false))
  advance(11_000)
  tree.rerender(ui())
  advance(750)
  expect(card()).toBeNull()
  expect(localStorage.getItem(DAILY_THOUGHT_KEY)).toBeNull()
  visibility('hidden')
  visibility('visible')
  advance(750)
  expect(card()).toHaveTextContent(DAILY_THOUGHTS[0])
})


it('does not use the day if navigation makes a pending lock claim ineligible', async () => {
  let grant
  navigator.locks.request.mockImplementationOnce((key, options, onGrant) => new Promise(resolve => {
    grant = () => resolve(onGrant())
  }))
  const tree = render(ui())
  advance(750)
  expect(navigator.locks.request).toHaveBeenCalledTimes(1)
  expect(localStorage.getItem(DAILY_THOUGHT_KEY)).toBeNull()
  tree.rerender(ui(false))
  expect(navigator.locks.request.mock.calls[0][1].signal.aborted).toBe(true)
  await act(async () => grant())
  expect(card()).toBeNull()
  expect(localStorage.getItem(DAILY_THOUGHT_KEY)).toBeNull()
  tree.rerender(ui())
  advance(750)
  expect(card()).toHaveTextContent(DAILY_THOUGHTS[0])
})

it('skips unsupported browser origins but falls back on the single-WebView native app', async () => {
  const signal = new AbortController().signal
  const claim = vi.fn()
  const skip = vi.fn()
  withDailyThoughtLock({ claim, skip, signal, getLocks: () => undefined })
  expect(skip).toHaveBeenCalledTimes(1)
  expect(claim).not.toHaveBeenCalled()
  await withDailyThoughtLock({
    claim, skip, signal, native: true,
    getLocks: () => ({ request: () => Promise.reject(new Error('unsupported origin')) }),
  })
  expect(claim).toHaveBeenCalledTimes(1)
  expect(skip).toHaveBeenCalledTimes(1)
})
