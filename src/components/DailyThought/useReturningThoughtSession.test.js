import { act, renderHook } from '@testing-library/react'
import { THOUGHT_FIRST_SESSION_KEY, useReturningThoughtSession } from './useReturningThoughtSession'

let visibility
beforeEach(() => {
  localStorage.clear()
  visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
})
afterEach(() => vi.restoreAllMocks())

const changeVisibility = value => {
  visibility.mockReturnValue(value)
  act(() => document.dispatchEvent(new Event('visibilitychange')))
}

it('keeps the entire first foreground session quiet, including after Compile', () => {
  const game = renderHook(({ hasPlayed }) => useReturningThoughtSession(hasPlayed), {
    initialProps: { hasPlayed: false },
    reactStrictMode: true,
  })
  expect(localStorage.getItem(THOUGHT_FIRST_SESSION_KEY)).toBe('1')
  expect(game.result.current).toBe(false)
  game.rerender({ hasPlayed: true })
  act(() => window.dispatchEvent(new Event('pageshow')))
  changeVisibility('visible')
  expect(game.result.current).toBe(false)
  changeVisibility('hidden')
  changeVisibility('visible')
  expect(game.result.current).toBe(true)
})

it('allows a returning player even if the first visit ended before Compile', () => {
  const first = renderHook(() => useReturningThoughtSession(false))
  expect(first.result.current).toBe(false)
  first.unmount()
  expect(renderHook(() => useReturningThoughtSession(false)).result.current).toBe(true)
})

it('does not count a never-viewed background load, and keeps existing progress eligible', () => {
  visibility.mockReturnValue('hidden')
  const game = renderHook(() => useReturningThoughtSession(true))
  expect(game.result.current).toBe(false)
  expect(localStorage.getItem(THOUGHT_FIRST_SESSION_KEY)).toBeNull()
  changeVisibility('visible')
  expect(game.result.current).toBe(true)
})

it('recognizes a return from BFCache without a visibilitychange on page exit', () => {
  const game = renderHook(() => useReturningThoughtSession(false))
  expect(game.result.current).toBe(false)
  act(() => window.dispatchEvent(new Event('pagehide')))
  act(() => window.dispatchEvent(new Event('pageshow')))
  expect(game.result.current).toBe(true)
})
