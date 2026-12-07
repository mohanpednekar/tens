import { useEffect, useEffectEvent, useRef } from 'react'

const SURFACE = '[data-swipe-views]'
const MODAL = 'dialog[open], [aria-modal="true"]'
const INTERACTIVE = [
  'a', 'button', 'input', 'select', 'textarea', 'label', 'summary',
  '[contenteditable]:not([contenteditable="false"])', '[draggable="true"]',
  '[role="button"]', '[role="link"]', '[role="slider"]', '[role="switch"]',
  '[role="separator"]', '[role="tablist"]', '[role="dialog"]', '[role="alertdialog"]',
  'dialog', '[data-no-view-swipe]',
].join(',')
const AXIS_THRESHOLD = 12
const SWIPE_DISTANCE = 52
const AXIS_RATIO = 1.4
const MAX_DURATION = 700
const EDGE_SPACE = 24

const viewInDirection = (views, id, direction) => {
  const index = views.findIndex(view => view.id === id)
  return index === -1 ? undefined : views[index + direction]?.id
}

const hasScrollableChild = (target, root) => {
  for (let el = target; el && el !== root; el = el.parentElement) {
    if (el.scrollWidth - el.clientWidth < 2) continue
    const overflowX = window.getComputedStyle(el).overflowX
    if (overflowX === 'auto' || overflowX === 'scroll' || overflowX === 'overlay') return true
  }
  return false
}

// Bind only touch input to a real content surface; mouse and keyboard paths stay unchanged.
// Do not apply touch-action: none/pan-y: that can steal OS edge gestures, pinch zoom, and
// native scrolling before we know the user's intent. Claim only a clearly horizontal move
// toward an available neighbor. The innermost surface owns the touch for the whole gesture.
export const useSwipeViews = (views, active, onChange) => {
  const root = useRef(null)
  const enabled = Boolean(onChange && views?.length > 1 && views.some(view => view.id === active))
  const getCurrent = useEffectEvent(() => ({ views, active, onChange }))

  useEffect(() => {
    const element = root.current
    if (!enabled || !element) return undefined
    let gesture = null

    function start(event) {
      gesture = null
      if (event.touches.length !== 1 || event.defaultPrevented) return
      const target = event.target
      if (!(target instanceof Element) || target.closest(SURFACE) !== element ||
        target.closest(INTERACTIVE) || hasScrollableChild(target, element)) return
      const touch = event.touches[0]
      const viewport = window.visualViewport
      if ((viewport?.scale ?? 1) > 1.01) return
      const left = viewport?.offsetLeft ?? 0
      const right = left + (viewport?.width ?? window.innerWidth)
      if (touch.clientX - left < EDGE_SPACE || right - touch.clientX < EDGE_SPACE) return
      if (window.getSelection()?.isCollapsed === false) return
      gesture = { x: touch.clientX, y: touch.clientY, id: touch.identifier, at: event.timeStamp, active: getCurrent().active, direction: 0 }
    }

    function move(event) {
      if (!gesture) return
      const touch = event.touches[0]
      const current = getCurrent()
      if (event.touches.length !== 1 || touch.identifier !== gesture.id ||
        event.timeStamp - gesture.at > MAX_DURATION || current.active !== gesture.active ||
        event.defaultPrevented) {
        gesture = null
        return
      }
      const dx = touch.clientX - gesture.x
      const dy = touch.clientY - gesture.y
      if (!gesture.direction) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < AXIS_THRESHOLD) return
        if (Math.abs(dx) < Math.abs(dy) * AXIS_RATIO) {
          gesture = null
          return
        }
        const direction = dx < 0 ? 1 : -1
        if (!viewInDirection(current.views, current.active, direction)) {
          gesture = null
          return
        }
        gesture.direction = direction
      }
      // Chromium can deliver the next valid swipe as non-cancelable immediately
      // after an outward swipe at the end of a section. That's not touchcancel:
      // keep tracking the horizontal gesture and only cancel when we can.
      if (event.cancelable) event.preventDefault()
    }

    function end(event) {
      const start = gesture
      gesture = null
      if (!start?.direction || event.touches.length !== 0 || event.defaultPrevented ||
        event.timeStamp - start.at > MAX_DURATION) return
      const touch = Array.from(event.changedTouches).find(point => point.identifier === start.id)
      const current = getCurrent()
      if (!touch || current.active !== start.active || document.querySelector(MODAL) ||
        window.getSelection()?.isCollapsed === false) return
      const dx = (start.x - touch.clientX) * start.direction
      const dy = Math.abs(touch.clientY - start.y)
      if (dx < SWIPE_DISTANCE || dx < dy * AXIS_RATIO) return
      const next = viewInDirection(current.views, current.active, start.direction)
      if (!next) return
      if (event.cancelable) event.preventDefault()
      current.onChange(next)
    }

    function cancel() { gesture = null }

    element.addEventListener('touchstart', start, { passive: true })
    element.addEventListener('touchmove', move, { passive: false })
    element.addEventListener('touchend', end, { passive: false })
    element.addEventListener('touchcancel', cancel, { passive: true })
    return () => {
      element.removeEventListener('touchstart', start)
      element.removeEventListener('touchmove', move)
      element.removeEventListener('touchend', end)
      element.removeEventListener('touchcancel', cancel)
    }
  }, [enabled])

  return { ref: root, enabled }
}
