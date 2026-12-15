import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { makeSwipeIconFlight } from 'components/SwipeViews/iconFlight.js'
import { hidePageIndicator, showPageIndicator, SWIPE_BLOCKER } from 'components/SwipeViews/pageIndicator.js'

const SURFACE = '[data-swipe-views]'
const SCROLLPORT = '[data-view-scrollport]'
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
const TAP_PREVIEW_WAIT = 180
const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const translate = x => `translate3d(${x}px, 0, 0)`

export const adjacentSwipeView = (views, id, direction) => {
  const index = views?.findIndex(view => view.id === id) ?? -1
  return index === -1 ? undefined : views[index + direction]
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
export const useSwipeViews = (views, active, onChange, { blocked, inner, rail, dark } = {}) => {
  const root = useRef(null)
  const stage = useRef(null)
  const outgoing = useRef(null)
  const incoming = useRef(null)
  const indicator = useRef(null)
  const flyingIcon = useRef(null)
  const flyingAttention = useRef(null)
  const previousView = useRef(null)
  const landed = useRef(null)
  const [preview, setPreview] = useState(null)
  const [keyboardLanding, setKeyboardLanding] = useState(null)
  const motion = useRef(null)
  const eligible = Boolean(onChange && views?.length > 1 && views.some(view => view.id === active))
  const enabled = eligible && !blocked
  const getCurrent = useEffectEvent(() => ({ views, active }))
  const displayIndicator = tracking => {
    const surface = root.current
    if (!surface || !enabled) return
    showPageIndicator(root, indicator.current, surface, {
      pageCount: views.length, pageIndex: views.findIndex(view => view.id === active),
      tracking, rail, dark,
    })
  }
  const showIndicator = useEffectEvent(displayIndicator)
  const resetMotion = () => {
    const current = motion.current
    motion.current = null
    current?.stopWaiting?.()
    current?.animations?.forEach(animation => animation.cancel())
    current?.iconFlight?.clear()
    stage.current?.removeAttribute('data-sliding')
    outgoing.current?.style.removeProperty('transform')
    incoming.current?.style.removeProperty('transform')
    incoming.current?.style.removeProperty('top')
    setPreview(null)
  }
  const clearMotion = useEffectEvent(resetMotion)
  const clearStaleKeyboardLanding = useEffectEvent(() => {
    if (keyboardLanding && keyboardLanding.id !== active) setKeyboardLanding(null)
  })
  const viewOrder = enabled ? views.map(view => view.id).join('|') : ''
  useLayoutEffect(() => {
    clearMotion()
    clearStaleKeyboardLanding()
    if (!enabled) {
      hidePageIndicator(root)
      return
    }
    if (landed.current === active) {
      const pane = root.current?.closest(SCROLLPORT)
      const offset = inner ? Math.max(0, (stage.current?.getBoundingClientRect().top ?? 0) - (pane?.getBoundingClientRect().top ?? 0) + (pane?.scrollTop ?? window.scrollY)) : 0
      const scroll = pane?.scrollTop ?? window.scrollY
      if (scroll > offset) (pane ?? window).scrollTo({ top: offset, behavior: 'instant' })
    }
    landed.current = null
    const previous = previousView.current
    const isFirstView = previous === null
    previousView.current = { active, viewOrder }
    if (previous?.active === active && previous.viewOrder === viewOrder) return
    // On entering compact Firmware, show the outer Systems position first;
    // Firmware owns the dots when its own subview changes or receives a drag.
    if (!isFirstView || !inner || !root.current?.parentElement?.closest(SURFACE)) showIndicator(false)
  }, [active, enabled, viewOrder, inner])
  useLayoutEffect(() => () => {
    motion.current?.stopWaiting?.()
    motion.current?.animations?.forEach(animation => animation.cancel())
    motion.current?.iconFlight?.clear()
    motion.current = null
    hidePageIndicator(root)
  }, [])

  const beginMotion = (next, direction) => {
    const stageElement = stage.current
    const width = stageElement?.getBoundingClientRect().width
    if (!width || !incoming.current || prefersReducedMotion() || typeof outgoing.current?.animate !== 'function') return null
    const top = root.current?.closest(SCROLLPORT)?.getBoundingClientRect().top ?? 0
    const slide = { next, width, x: 0, direction }
    motion.current = slide
    incoming.current.style.top = `${Math.max(0, top - stageElement.getBoundingClientRect().top)}px`
    incoming.current.style.transform = translate(width * direction)
    stageElement.setAttribute('data-sliding', '')
    setPreview(next)
    return slide
  }

  const previewReady = () => {
    const slide = motion.current
    if (!slide || slide.animations || slide.iconFlight) return
    slide.iconFlight = makeSwipeIconFlight({
      stage: stage.current, outgoing: outgoing.current, incoming: incoming.current, element: flyingIcon.current,
      attentionElement: flyingAttention.current, x: slide.x, width: slide.width, direction: slide.direction,
    })
  }

  function settleMotion(commit, next, keyboardSource = null) {
    const slide = motion.current
    const finish = () => {
      if (!commit) {
        resetMotion()
        displayIndicator(false)
        return
      }
      // Swap the two surfaces before paint: clearing the transforms must not
      // briefly put the old live view back at x=0 after the slide completes.
      flushSync(() => {
        landed.current = next
        setKeyboardLanding(keyboardSource && document.activeElement === keyboardSource
          ? { id: next, source: keyboardSource }
          : null)
        resetMotion()
        onChange(next)
      })
    }
    if (!slide || prefersReducedMotion() || !incoming.current?.firstElementChild) {
      finish()
      return
    }
    const { width, x, direction } = slide
    const endpoint = commit ? -width * direction : 0
    if (x === endpoint) {
      finish()
      return
    }
    const options = { duration: Math.min(190, 105 + 85 * Math.abs(endpoint - x) / width), easing: 'cubic-bezier(.22,.75,.28,1)', fill: 'forwards' }
    slide.animations = [
      outgoing.current.animate([{ transform: translate(x) }, { transform: translate(endpoint) }], options),
      incoming.current.animate([{ transform: translate(x + width * direction) }, { transform: translate(endpoint + width * direction) }], options),
    ]
    if (slide.iconFlight) slide.animations.push(...slide.iconFlight.settle(x, endpoint, options))
    slide.animations[0].finished.then(() => {
      if (motion.current !== slide) return
      if (document.querySelector(SWIPE_BLOCKER)) {
        resetMotion()
        hidePageIndicator(root)
        return
      }
      finish()
    }).catch(() => {})
  }

  const beginGestureMotion = useEffectEvent(beginMotion)
  const settleGesture = useEffectEvent((commit, next) => settleMotion(commit, next))

  const navigateAdjacent = (direction, keyboardSource) => {
    const next = adjacentSwipeView(views, active, direction)?.id
    if (!enabled || !next || motion.current || document.querySelector(SWIPE_BLOCKER)) return
    const slide = beginMotion(next, direction)
    if (!slide) {
      settleMotion(true, next, keyboardSource)
      return
    }
    // A button starts at zero drag distance. Wait for the real neighboring
    // screen before using the same settlement path as a released swipe.
    // A slow lazy chunk must never trap the user in the current view.
    displayIndicator(true)
    const proceed = () => {
      if (motion.current !== slide) return
      slide.stopWaiting()
      if (document.querySelector(SWIPE_BLOCKER)) {
        resetMotion()
        hidePageIndicator(root)
        return
      }
      settleMotion(true, next, keyboardSource)
    }
    const observer = new MutationObserver(() => {
      if (incoming.current?.firstElementChild) proceed()
    })
    observer.observe(incoming.current, { childList: true })
    const timeout = setTimeout(proceed, TAP_PREVIEW_WAIT)
    slide.stopWaiting = () => {
      observer.disconnect()
      clearTimeout(timeout)
    }
  }

  useEffect(() => {
    const element = root.current
    if (!enabled || !element) return undefined
    let gesture = null

    function start(event) {
      if (gesture) cancel()
      gesture = null
      if (motion.current || event.touches.length !== 1 || event.defaultPrevented || document.querySelector(SWIPE_BLOCKER)) return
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
        (!gesture.direction && event.timeStamp - gesture.at > MAX_DURATION) || current.active !== gesture.active ||
        event.defaultPrevented || document.querySelector(SWIPE_BLOCKER)) {
        cancel()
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
        const next = adjacentSwipeView(current.views, current.active, direction)?.id
        if (!next) {
          gesture = null
          return
        }
        gesture.direction = direction
        beginGestureMotion(next, direction)
        showIndicator(true)
      }
      if (motion.current) {
        const { width, direction } = motion.current
        const x = Math.min(width, Math.max(0, -dx * direction)) * -direction
        motion.current.x = x
        motion.current.iconFlight?.track(x)
        outgoing.current.style.transform = translate(x)
        incoming.current.style.transform = translate(x + width * direction)
      }
      // Chromium can deliver the next valid swipe as non-cancelable immediately
      // after an outward swipe at the end of a section. That's not touchcancel:
      // keep tracking the horizontal gesture and only cancel when we can.
      if (event.cancelable) event.preventDefault()
    }

    function end(event) {
      const start = gesture
      gesture = null
      if (!start?.direction) return
      const touch = Array.from(event.changedTouches).find(point => point.identifier === start.id)
      const current = getCurrent()
      if (!touch || current.active !== start.active || event.touches.length !== 0 || event.defaultPrevented ||
        document.querySelector(SWIPE_BLOCKER) ||
        window.getSelection()?.isCollapsed === false) {
        settleGesture(false)
        return
      }
      const dx = (start.x - touch.clientX) * start.direction
      const dy = Math.abs(touch.clientY - start.y)
      const next = adjacentSwipeView(current.views, current.active, start.direction)?.id
      if (dx < SWIPE_DISTANCE || dx < dy * AXIS_RATIO || !next) {
        settleGesture(false)
        return
      }
      if (event.cancelable) event.preventDefault()
      settleGesture(true, next)
    }

    function cancel() {
      if (gesture?.direction) settleGesture(false)
      gesture = null
    }

    function abort() {
      gesture = null
      clearMotion()
      hidePageIndicator(root)
    }

    element.addEventListener('touchstart', start, { passive: true })
    element.addEventListener('touchmove', move, { passive: false })
    element.addEventListener('touchend', end, { passive: false })
    element.addEventListener('touchcancel', cancel, { passive: true })
    window.addEventListener('resize', abort)
    window.addEventListener('blur', abort)
    document.addEventListener('visibilitychange', abort)
    return () => {
      window.removeEventListener('resize', abort)
      window.removeEventListener('blur', abort)
      document.removeEventListener('visibilitychange', abort)
      element.removeEventListener('touchstart', start)
      element.removeEventListener('touchmove', move)
      element.removeEventListener('touchend', end)
      element.removeEventListener('touchcancel', cancel)
    }
  }, [enabled, active, viewOrder])

  return { ref: root, enabled, stage, outgoing, incoming, preview, indicator, views, active, eligible, navigateAdjacent, flyingIcon, flyingAttention, previewReady,
    keyboardLanding, clearKeyboardLanding: () => setKeyboardLanding(null),
  }
}
