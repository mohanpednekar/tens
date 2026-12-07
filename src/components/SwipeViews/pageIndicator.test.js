import { afterEach, describe, expect, it, vi } from 'vitest'
import { hidePageIndicator, showPageIndicator } from 'components/SwipeViews/pageIndicator.js'

const native = vi.hoisted(() => ({
  showPageIndicator: vi.fn(async () => {}),
  hidePageIndicator: vi.fn(async () => {}),
  platform: vi.fn(() => 'ios'),
}))
vi.mock('@capacitor/core', () => ({
  Capacitor: { getPlatform: native.platform, isPluginAvailable: () => true },
  registerPlugin: () => native,
}))

afterEach(() => {
  hidePageIndicator()
  document.body.replaceChildren()
  vi.clearAllMocks()
  vi.useRealTimers()
})

const surface = () => {
  const element = document.body.appendChild(document.createElement('section'))
  const indicator = element.appendChild(document.createElement('div'))
  element.getBoundingClientRect = () => ({ left: 60, width: 500 })
  return { element, indicator }
}

describe('page position indicator', () => {
  it('calls native on discrete events, then dismisses it when a dialog opens', async () => {
    const { element, indicator } = surface()
    const owner = {}
    showPageIndicator(owner, indicator, element, { pageCount: 3, pageIndex: 0, tracking: true, rail: true, dark: false })
    expect(native.showPageIndicator).toHaveBeenCalledExactlyOnceWith({
      pageCount: 3, pageIndex: 0, tracking: true, centerX: 310, bottomInset: 12, dark: false,
    })
    expect(indicator.hasAttribute('data-visible')).toBe(false)
    document.body.appendChild(document.createElement('dialog')).setAttribute('open', '')
    await Promise.resolve()
    expect(native.hidePageIndicator).toHaveBeenCalledOnce()
  })

  it('retains native modal-hide ownership during its fade', async () => {
    vi.useFakeTimers()
    const { element, indicator } = surface()
    showPageIndicator({}, indicator, element, { pageCount: 2, pageIndex: 0, tracking: false })
    vi.advanceTimersByTime(1200)
    document.body.appendChild(document.createElement('dialog')).setAttribute('open', '')
    await Promise.resolve()
    expect(native.hidePageIndicator).toHaveBeenCalledOnce()
  })

  it('falls back on older iOS and keeps a gesture visible until the landing timer', async () => {
    vi.useFakeTimers()
    native.showPageIndicator.mockRejectedValueOnce(new Error('Not implemented')).mockRejectedValueOnce(new Error('Not implemented'))
    const { element, indicator } = surface()
    const owner = {}
    showPageIndicator(owner, indicator, element, { pageCount: 3, pageIndex: 0, tracking: true })
    await Promise.resolve()
    expect(indicator.hasAttribute('data-visible')).toBe(true)
    vi.advanceTimersByTime(1400)
    expect(indicator.hasAttribute('data-visible')).toBe(true)
    showPageIndicator(owner, indicator, element, { pageCount: 3, pageIndex: 1, tracking: false })
    await Promise.resolve()
    vi.advanceTimersByTime(1000)
    expect(indicator.hasAttribute('data-visible')).toBe(false)
  })

  it('only shows one surface at once and does not show a single-view indicator', () => {
    native.platform.mockReturnValueOnce('web').mockReturnValueOnce('web')
    const outer = surface()
    const inner = surface()
    showPageIndicator({}, outer.indicator, outer.element, { pageCount: 3, pageIndex: 0 })
    showPageIndicator({}, inner.indicator, inner.element, { pageCount: 1, pageIndex: 0 })
    expect(outer.indicator.hasAttribute('data-visible')).toBe(true)
    expect(inner.indicator.hasAttribute('data-visible')).toBe(false)
    showPageIndicator({}, inner.indicator, inner.element, { pageCount: 2, pageIndex: 0 })
    expect(outer.indicator.hasAttribute('data-visible')).toBe(false)
    expect(inner.indicator.hasAttribute('data-visible')).toBe(true)
  })
})
