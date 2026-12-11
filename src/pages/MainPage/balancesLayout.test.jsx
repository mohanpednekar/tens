import { act, render, renderHook } from '@testing-library/react'
import { StyleSheetManager } from 'styled-components'
import { ThemeProvider } from 'theme'
import {
  getNotchShoulders,
  ISLAND_GAP_PX,
  NOTCH_GAP_PX,
  readSafeAreaInsetTop,
  scrollPastBalances,
  useNotchShoulders,
} from 'pages/MainPage/balancesLayout'
import { CenteredCard, StickyBalances } from 'pages/MainPage/styles'

describe('getNotchShoulders', () => {
  test.each([
    ['web, even with a notch inset', { native: false, insetTop: 59 }, null],
    ['native, plain screen (status bar hidden)', { native: true, insetTop: 0 }, null],
    ['native, tiny inset', { native: true, insetTop: 12 }, null],
    ['native, notched iPhone', { native: true, insetTop: 47 }, { height: 47, gap: NOTCH_GAP_PX }],
    ['native, Dynamic Island iPhone', { native: true, insetTop: 59 }, { height: 59, gap: ISLAND_GAP_PX }],
    ['native, unreadable inset', { native: true, insetTop: Number.NaN }, null],
    ['native, phone portrait', { native: true, insetTop: 59, width: 393, height: 852 }, { height: 59, gap: ISLAND_GAP_PX }],
    ['native, landscape', { native: true, insetTop: 24, width: 852, height: 393 }, null],
    ['native, iPad, even a narrow window', { native: true, insetTop: 24, width: 320, height: 1180, screenShortSide: 820 }, null],
    ['native, phone screen', { native: true, insetTop: 47, width: 390, height: 844, screenShortSide: 390 }, { height: 47, gap: NOTCH_GAP_PX }],
  ])('%s', (_, probe, expected) => {
    expect(getNotchShoulders(probe)).toEqual(expected)
  })
})

test('readSafeAreaInsetTop reads 0 where env() has no inset and leaves no probe behind', () => {
  const before = document.body.childElementCount
  expect(readSafeAreaInsetTop()).toBe(0)
  expect(document.body.childElementCount).toBe(before)
})

describe('useNotchShoulders', () => {
  test('stays null on the web without measuring', () => {
    const measure = vi.fn(() => 59)
    const { result } = renderHook(() => useNotchShoulders({ native: false, measure }))
    expect(result.current).toBeNull()
    expect(measure).not.toHaveBeenCalled()
  })

  const setViewport = (width, height) => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: width })
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: height })
  }
  afterEach(() => setViewport(1024, 768))

  test('follows the inset across a rotation', () => {
    setViewport(393, 852)
    let inset = 59
    const measure = () => inset
    const { result } = renderHook(() => useNotchShoulders({ native: true, measure }))
    expect(result.current).toEqual({ height: 59, gap: ISLAND_GAP_PX })
    inset = 0
    act(() => { window.dispatchEvent(new Event('resize')) })
    expect(result.current).toBeNull()
  })
})

describe('scrollPastBalances', () => {
  afterEach(() => vi.restoreAllMocks())

  test('scrolls the window until the sentinel is just above the top', () => {
    const sentinel = document.createElement('div')
    document.body.appendChild(sentinel)
    vi.spyOn(sentinel, 'getBoundingClientRect').mockReturnValue({ bottom: 120.4 })
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    scrollPastBalances(sentinel)
    expect(scrollTo).toHaveBeenCalledWith({ top: 122, behavior: 'instant' })
    sentinel.remove()
  })

  test('lands the bar flush at its pinned top, not just past the sentinel', () => {
    const sentinel = document.createElement('div')
    const bar = document.createElement('div')
    document.body.append(sentinel, bar)
    vi.spyOn(sentinel, 'getBoundingClientRect').mockReturnValue({ bottom: 120 })
    vi.spyOn(bar, 'getBoundingClientRect').mockReturnValue({ top: 134 })
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    scrollPastBalances(sentinel, bar, 0)
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 134, behavior: 'instant' })
    // A taller pinned offset (a safe-area inset) still has to clear the sentinel.
    scrollPastBalances(sentinel, bar, 47)
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 121, behavior: 'instant' })
    sentinel.remove()
    bar.remove()
  })

  test('scrolls its own pane when the page sits in a scrolling pane', () => {
    const pane = document.createElement('section')
    pane.style.overflowY = 'auto'
    const sentinel = document.createElement('div')
    pane.appendChild(sentinel)
    document.body.appendChild(pane)
    Object.defineProperty(pane, 'scrollHeight', { value: 2000 })
    Object.defineProperty(pane, 'clientHeight', { value: 800 })
    pane.scrollTop = 30
    vi.spyOn(pane, 'getBoundingClientRect').mockReturnValue({ top: 10 })
    vi.spyOn(sentinel, 'getBoundingClientRect').mockReturnValue({ bottom: 210 })
    pane.scrollTo = vi.fn()
    scrollPastBalances(sentinel)
    expect(pane.scrollTo).toHaveBeenCalledWith({ top: 231, behavior: 'instant' })
    pane.remove()
  })
})

describe('StickyBalances shoulders', () => {
  const cssFor = element => {
    const cssText = [...document.querySelectorAll('style')].map(node => node.textContent).join('\n')
    return [...element.classList]
      .flatMap(cls => cssText.match(new RegExp(`\\.${cls}[^{]*\\{[^}]*\\}`, 'g')) ?? [])
      .join('\n')
  }
  const renderBar = props => render(
    <StyleSheetManager disableCSSOMInjection>
      <ThemeProvider mode="dark">
        <StickyBalances data-testid="bar" {...props}><CenteredCard>money</CenteredCard></StickyBalances>
      </ThemeProvider>
    </StyleSheetManager>,
  )

  test('rises into the notch with the cutout kept clear, and drops the card boxes', () => {
    const { getByTestId } = renderBar({ $compressed: true, $shoulders: { height: 59, gap: 140 } })
    const css = cssFor(getByTestId('bar'))
    expect(css).toMatch(/height:\s*59px/)
    expect(css).toMatch(/gap:\s*140px/)
    expect(css).toMatch(/top:\s*0/)
    expect(css).toMatch(/background:\s*transparent/)
  })

  test('plain screens keep the two side-by-side cards', () => {
    const { getByTestId } = renderBar({ $compressed: true, $shoulders: null })
    const css = cssFor(getByTestId('bar'))
    expect(css).not.toMatch(/height:\s*\d+px/)
    expect(css).not.toMatch(/background:\s*transparent/)
  })
})
