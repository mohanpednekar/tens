import { afterEach, describe, expect, it, vi } from 'vitest'
import { makeSwipeIconFlight } from './iconFlight.js'

const rect = (left, top, width, height = width) => ({
  left, top, width, height, right: left + width, bottom: top + height,
})

function fixture({ outgoingDot = true, incomingDot = true } = {}) {
  const stage = document.createElement('div')
  stage.innerHTML = `
    <div data-outgoing><button data-page-neighbor="previous">
      <span data-page-neighbor-icon style="font-size: 16px; opacity: 0.75">🔥</span>
      ${outgoingDot ? '<span data-nav-attention style="opacity:1;background-color:green"></span>' : ''}
    </button></div>
    <div data-incoming><div data-page-title-glyph>
      <span data-page-title-icon style="font-size: 20px; opacity: 1">🔥</span>
      ${incomingDot ? '<span data-nav-attention style="opacity:1;background-color:orange"></span>' : ''}
    </div></div>
    <span data-icon hidden></span><span data-dot hidden></span>
  `
  document.body.append(stage)
  const choose = selector => stage.querySelector(selector)
  const put = (selector, bounds) => {
    const node = choose(selector)
    if (node) node.getBoundingClientRect = () => bounds
  }
  stage.getBoundingClientRect = () => rect(10, 20, 300, 700)
  put('[data-page-neighbor-icon]', rect(68, 44, 16))
  put('[data-page-title-icon]', rect(-110, 46, 20))
  put('[data-outgoing] [data-nav-attention]', rect(80, 31, 6))
  put('[data-incoming] [data-nav-attention]', rect(-92, 41, 10))
  const element = choose('[data-icon]')
  const attentionElement = choose('[data-dot]')
  element.animate = vi.fn()
  attentionElement.animate = vi.fn()
  const flight = makeSwipeIconFlight({
    stage, outgoing: choose('[data-outgoing]'), incoming: choose('[data-incoming]'),
    element, attentionElement, x: 40, width: 300, direction: -1,
  })
  return { stage, flight, attentionElement, element }
}

afterEach(() => { document.body.innerHTML = '' })

describe('shared header attention flight', () => {
  it('starts exactly on the edge badge, then lands at the title with the same settle options', () => {
    const { stage, flight, attentionElement, element } = fixture()
    expect(attentionElement.hidden).toBe(false)
    expect(attentionElement.style.transform).toBe('translate3d(70px, 11px, 0px) scale(1)')
    expect(stage.querySelectorAll('[data-swipe-attention-hidden]')).toHaveLength(2)
    flight.track(22)
    expect(attentionElement.style.transform).toBe('translate3d(52px, 11px, 0px) scale(1)')
    const options = { duration: 190, easing: 'ease', fill: 'forwards' }
    flight.settle(22, 300, options)
    const [frames, config] = attentionElement.animate.mock.calls[0]
    expect(config).toBe(element.animate.mock.calls[0][1])
    expect(frames[0].transform).toBe('translate3d(52px, 11px, 0) scale(1)')
    expect(frames[1].transform).toBe('translate3d(160px, 23px, 0) scale(1.6666666666666667)')
    flight.clear()
    expect(attentionElement.hidden).toBe(true)
    expect(stage.querySelectorAll('[data-swipe-attention-hidden]')).toHaveLength(0)
  })

  it('never carries a farther screen’s edge badge onto a title without an action', () => {
    const { stage, flight, attentionElement, element } = fixture({ incomingDot: false })
    expect(element.hidden).toBe(false)
    expect(attentionElement.hidden).toBe(true)
    expect(stage.querySelector('[data-nav-attention]')).not.toHaveAttribute('data-swipe-attention-hidden')
    flight.settle(40, 300, {})
    expect(attentionElement.animate).not.toHaveBeenCalled()
    flight.clear()
  })
})
