const lerp = (from, to, at) => from + (to - from) * at

// Measure on the rendered preview, not the hidden portal. Its panel is still
// translated, so remove the known offset to find the title icon's landing spot.
export const makeSwipeIconFlight = ({ stage, outgoing, incoming, element, x, width, direction }) => {
  const side = direction > 0 ? 'next' : 'previous'
  const source = outgoing.querySelector(`[data-page-neighbor="${side}"] [data-page-neighbor-icon]`)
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
  const frameAt = offset => {
    const progress = -offset * direction / width
    const pastCapture = progress >= capture
    const amount = pastCapture ? (capture === 1 ? 1 : (progress - capture) / (1 - capture)) : 0
    const cx = pastCapture ? lerp(first.x + x, last.x, amount) : first.x + offset
    const cy = lerp(first.y, last.y, amount)
    return {
      transform: `translate3d(${cx - a.width / 2}px, ${cy - a.height / 2}px, 0) scale(${lerp(1, size, amount)})`,
      opacity: lerp(originalOpacity, targetOpacity, amount),
    }
  }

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
    track: offset => Object.assign(element.style, frameAt(offset)),
    settle: (start, end, options) => element.animate([frameAt(start), frameAt(end)], options),
    clear: () => {
      element.hidden = true
      element.textContent = ''
      element.removeAttribute('style')
      source.removeAttribute('data-swipe-icon-hidden')
      target.removeAttribute('data-swipe-icon-hidden')
    },
  }
}
