const lerp = (from, to, at) => from + (to - from) * at

// Measure on the rendered preview, not the hidden portal. Its panel is still
// translated, so remove the known offset to find the title icon's landing spot.
export const makeSwipeIconFlight = ({ stage, outgoing, incoming, element, attentionElement, x, width, direction }) => {
  const side = direction > 0 ? 'next' : 'previous'
  const neighbor = outgoing.querySelector(`[data-page-neighbor="${side}"]`)
  const source = neighbor?.querySelector('[data-page-neighbor-icon]')
  const target = incoming.querySelector('[data-page-title-icon]')
  if (!source || !target || source.textContent !== target.textContent || !element) return null

  const room = stage.getBoundingClientRect()
  const a = source.getBoundingClientRect()
  const b = target.getBoundingClientRect()
  // A player can swipe while scrolled past the title. There is no visible
  // outgoing symbol to carry in that case, so keep the usual page motion.
  const viewport = window.visualViewport
  const top = viewport?.offsetTop ?? 0
  const bottom = top + (viewport?.height ?? window.innerHeight)
  if (!a.width || !b.width || a.bottom <= top || a.top >= bottom || b.bottom <= top || b.top >= bottom) return null
  const sourceStyle = getComputedStyle(source)
  const targetStyle = getComputedStyle(target)
  const first = { x: a.left - room.left + a.width / 2 - x, y: a.top - room.top + a.height / 2 }
  const last = { x: b.left - room.left + b.width / 2 - x - width * direction, y: b.top - room.top + b.height / 2 }
  const capture = -x * direction / width
  const size = parseFloat(targetStyle.fontSize) / parseFloat(sourceStyle.fontSize)
  if (!Number.isFinite(size) || size <= 0) return null
  const originalOpacity = Number(sourceStyle.opacity)
  const targetOpacity = Number(targetStyle.opacity)

  // If a drag was already moving when this lazy preview arrived, pick up the
  // icon exactly where its outgoing panel left it; don't jump onto the route.
  const progressAt = offset => {
    const progress = -offset * direction / width
    return progress >= capture ? (capture === 1 ? 1 : (progress - capture) / (1 - capture)) : 0
  }
  const frameAt = offset => {
    const amount = progressAt(offset)
    const cx = -offset * direction / width >= capture ? lerp(first.x + x, last.x, amount) : first.x + offset
    const cy = lerp(first.y, last.y, amount)
    return {
      transform: `translate3d(${cx - a.width / 2}px, ${cy - a.height / 2}px, 0) scale(${lerp(1, size, amount)})`,
      opacity: lerp(originalOpacity, targetOpacity, amount),
    }
  }

  // A direction badge may summarize *farther* screens. Only carry it onto the
  // title when the actual destination also has an action. Otherwise both
  // headers keep their own indicators on their sliding panels.
  const attention = makeAttentionFlight({
    source: neighbor.querySelector('[data-nav-attention]'),
    target: target.closest('[data-page-title-glyph]')?.querySelector('[data-nav-attention]'),
    element: attentionElement, room, x, width, direction, progressAt,
  })

  element.textContent = source.textContent
  Object.assign(element.style, {
    fontFamily: sourceStyle.fontFamily,
    fontSize: sourceStyle.fontSize,
    fontWeight: sourceStyle.fontWeight,
    lineHeight: sourceStyle.lineHeight,
    color: sourceStyle.color,
    width: `${a.width}px`,
    height: `${a.height}px`,
    ...frameAt(x),
  })
  element.hidden = false
  source.setAttribute('data-swipe-icon-hidden', '')
  target.setAttribute('data-swipe-icon-hidden', '')
  return {
    track: offset => {
      Object.assign(element.style, frameAt(offset))
      attention?.track(offset)
    },
    settle: (start, end, options) => [
      element.animate([frameAt(start), frameAt(end)], options),
      ...(attention ? [attention.settle(start, end, options)] : []),
    ],
    clear: () => {
      attention?.clear()
      element.hidden = true
      element.textContent = ''
      element.removeAttribute('style')
      source.removeAttribute('data-swipe-icon-hidden')
      target.removeAttribute('data-swipe-icon-hidden')
    },
  }
}

// Measure each badge separately: it sits by the arrow in the source header
// and by the title glyph in the destination, with potentially different weight.
function makeAttentionFlight({ source, target, element, room, x, width, direction, progressAt }) {
  if (!source || !target || !element) return null
  const from = source.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  if (!from.width || !to.width) return null
  const current = getComputedStyle(source)
  const next = getComputedStyle(target)
  const fromX = from.left - room.left + from.width / 2
  const fromY = from.top - room.top + from.height / 2
  const toX = to.left - room.left + to.width / 2 - x - width * direction
  const toY = to.top - room.top + to.height / 2
  // Capture the styles before hiding the pulsing originals.
  const fromColor = current.backgroundColor
  const toColor = next.backgroundColor
  const fromShadow = current.boxShadow
  const toShadow = next.boxShadow
  const fromOpacity = Number(current.opacity)
  const toOpacity = Number(next.opacity)
  const frame = offset => {
    const amount = progressAt(offset)
    const cx = -offset * direction / width < -x * direction / width
      ? fromX + offset - x : lerp(fromX, toX, amount)
    const cy = lerp(fromY, toY, amount)
    return {
      transform: `translate3d(${cx - from.width / 2}px, ${cy - from.height / 2}px, 0) scale(${lerp(1, to.width / from.width, amount)})`,
      backgroundColor: amount <= 0 ? fromColor : amount >= 1 ? toColor
        : `color-mix(in srgb, ${fromColor} ${100 * (1 - amount)}%, ${toColor})`,
      boxShadow: amount < 0.5 ? fromShadow : toShadow,
      opacity: lerp(fromOpacity, toOpacity, amount),
    }
  }
  Object.assign(element.style, {
    width: `${from.width}px`, height: `${from.height}px`, ...frame(x),
  })
  element.hidden = false
  source.setAttribute('data-swipe-attention-hidden', '')
  target.setAttribute('data-swipe-attention-hidden', '')
  return {
    track: offset => Object.assign(element.style, frame(offset)),
    settle: (start, end, options) => element.animate([frame(start), frame(end)], options),
    clear: () => {
      element.hidden = true
      element.removeAttribute('style')
      source.removeAttribute('data-swipe-attention-hidden')
      target.removeAttribute('data-swipe-attention-hidden')
    },
  }
}
