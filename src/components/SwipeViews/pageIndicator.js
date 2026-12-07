import { Capacitor } from '@capacitor/core'
import { NativeAppNav } from 'components/AppNav/nativePlugin'

const HOLD_MS = 1000
const NATIVE_CLEAR_MS = 1450
export const SWIPE_BLOCKER = 'dialog[open], [aria-modal="true"], [data-nav-overlay]'
let shown
let observer

const clearTimers = item => {
  clearTimeout(item?.webTimer)
  clearTimeout(item?.nativeTimer)
}

export const hidePageIndicator = (owner) => {
  if (!shown || (owner && owner !== shown.owner)) return
  const last = shown
  shown = null
  observer?.disconnect()
  clearTimers(last)
  last.element.removeAttribute('data-visible')
  if (last.native) NativeAppNav.hidePageIndicator().catch(() => {})
}

export const showPageIndicator = (owner, element, surface, { pageCount, pageIndex, tracking, rail, dark }) => {
  if (!element || pageCount < 2 || document.querySelector(SWIPE_BLOCKER)) return
  // Only one overlay at a time, including an inner Firmware tab in a split pane.
  if (shown?.owner !== owner) hidePageIndicator()
  clearTimers(shown)
  const { left, width } = surface.getBoundingClientRect()
  const centerX = left + width / 2
  element.style.left = `${centerX}px`
  const useNative = Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('NativeAppNav')
  const current = { owner, element, native: useNative }
  shown = current

  const start = performance.now()
  const showWeb = () => {
    if (shown !== current) return
    current.native = false
    clearTimeout(current.nativeTimer)
    const left = HOLD_MS - (performance.now() - start)
    if (tracking || left > 0) element.setAttribute('data-visible', '')
    if (!tracking) current.webTimer = setTimeout(() => hidePageIndicator(owner), Math.max(0, left))
  }
  if (useNative) {
    NativeAppNav.showPageIndicator({
      pageCount, pageIndex, tracking, centerX, dark,
      ...(rail || surface.closest('[data-pane]') ? { bottomInset: 12 } : {}),
    }).then(() => {
      if (shown === current) element.removeAttribute('data-visible')
    }, showWeb)
    // Native owns its own opacity, but retain modal-hide ownership through its fade.
    if (!tracking) current.nativeTimer = setTimeout(() => {
      current.native = false
      hidePageIndicator(owner)
    }, NATIVE_CLEAR_MS)
  } else {
    showWeb()
  }

  observer?.disconnect()
  observer = new MutationObserver(records => {
    const mightBlock = records.some(record => record.type === 'attributes' || [...record.addedNodes].some(node =>
      node instanceof Element && (node.matches(SWIPE_BLOCKER) || node.querySelector(SWIPE_BLOCKER)),
    ))
    if (mightBlock && document.querySelector(SWIPE_BLOCKER)) hidePageIndicator(owner)
  })
  observer.observe(document.body, { childList: true, subtree: true, attributeFilter: ['open', 'aria-modal', 'data-nav-overlay'] })
}
