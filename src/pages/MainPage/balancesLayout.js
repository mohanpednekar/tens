// Native-safe currency HUD geometry and the Factory's default scroll position.
// See docs/MAINPAGE_REFERENCE.md "Notch shoulders" / "Default scroll position".
import { Capacitor } from '@capacitor/core'
import { useEffect, useState } from 'react'

// A top safe-area inset at least this tall means a notch, Dynamic Island or camera cutout. The
// native app hides the status bar, so a plain screen reports 0 there; the web/PWA keeps its status
// bar (clock and battery in the shoulders), so only the native app moves balances up there.
export const NOTCH_MIN_INSET_PX = 20
// Dynamic Island iPhones report a taller inset (59px+) than notched ones (44-50px).
export const ISLAND_MIN_INSET_PX = 51
// Width kept clear in the middle: the island is about 126px wide, the widest notch about 210px.
export const ISLAND_GAP_PX = 140
export const NOTCH_GAP_PX = 215

// Notches and islands sit on phones: a device whose screen is wider than this on its short side
// (any iPad, even in a narrow window) or a landscape viewport keeps the cards, whatever its inset.
export const SHOULDERS_MAX_SCREEN_PX = 500

/**
 * @param {{ native: boolean, insetTop: number, width?: number, height?: number, screenShortSide?: number }} probe
 * @returns {{ height: number, gap: number } | null} the shoulder strip, or null for a plain screen
 */
export const getNotchShoulders = ({ native, insetTop, width = 0, height = 1, screenShortSide = 0 }) => {
  if (!native || !(insetTop >= NOTCH_MIN_INSET_PX)) return null
  if (screenShortSide > SHOULDERS_MAX_SCREEN_PX || width >= height) return null
  return { height: insetTop, gap: insetTop >= ISLAND_MIN_INSET_PX ? ISLAND_GAP_PX : NOTCH_GAP_PX }
}

// env() is only readable through layout. Keep a live probe in native views so changes
// in the WebView's safe area can be detected even when the viewport size is unchanged.
const mountSafeAreaProbe = doc => {
  if (!doc?.body) return null
  const probe = doc.createElement('div')
  probe.setAttribute('aria-hidden', 'true')
  probe.style.cssText = 'position:fixed;top:0;left:0;width:0;visibility:hidden;pointer-events:none;height:env(safe-area-inset-top, 0px)'
  doc.body.appendChild(probe)
  return probe
}

const probeHeight = probe => {
  const height = probe?.getBoundingClientRect().height
  return Number.isFinite(height) ? height : 0
}

export const readSafeAreaInsetTop = (doc = globalThis.document) => {
  const probe = mountSafeAreaProbe(doc)
  const height = probeHeight(probe)
  probe?.remove()
  return height
}

/** The notch shoulder strip for this device right now (re-measured on rotation/resize), or null. */
const probeViewport = (native, measure) => getNotchShoulders({
  native,
  insetTop: native ? measure() : 0,
  width: window.innerWidth,
  height: window.innerHeight,
  screenShortSide: Math.min(window.screen?.width ?? 0, window.screen?.height ?? 0),
})

export const useNotchShoulders = ({ native = Capacitor.isNativePlatform(), measure = readSafeAreaInsetTop } = {}) => {
  const [shoulders, setShoulders] = useState(() => probeViewport(native, measure))
  useEffect(() => {
    if (!native) return undefined
    const probe = measure === readSafeAreaInsetTop ? mountSafeAreaProbe(document) : null
    const readInset = probe ? () => probeHeight(probe) : measure
    const apply = () => {
      const next = probeViewport(native, readInset)
      setShoulders(current => (current?.height === next?.height && current?.gap === next?.gap ? current : next))
    }
    // WKWebView can fire resize/orientationchange before env() catches up, so measure again a frame later.
    let frame = 0
    const update = () => {
      apply()
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(apply)
    }
    const observer = probe && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(apply) : null
    observer?.observe(probe)
    apply()
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer?.disconnect()
      probe?.remove()
      document.removeEventListener('visibilitychange', update)
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', update)
      window.removeEventListener('orientationchange', update)
    }
  }, [native, measure])
  return shoulders
}

// From this many Purges on, the Factory opens already scrolled past the full-width balances, so
// they start pinned in their compact form; scrolling back up shows the full-width view.
export const SCROLLED_DEFAULT_PURGES = 10

const findScroller = element => {
  for (let node = element.parentElement; node && node !== document.body; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node)
    if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight) return node
  }
  return null
}

/**
 * Scrolls the page (or its own scrolling pane) until the balances bar sits exactly where it pins
 * (`pinnedTop` px from the top) and the sentinel above it has left the screen, so it opens compact.
 */
export const scrollPastBalances = (sentinel, bar, pinnedTop = 0) => {
  const scroller = findScroller(sentinel)
  const scrollerTop = scroller ? scroller.getBoundingClientRect().top : 0
  const current = scroller ? scroller.scrollTop : window.scrollY
  const pastSentinel = sentinel.getBoundingClientRect().bottom + 1
  const barFlush = bar ? bar.getBoundingClientRect().top - pinnedTop : pastSentinel
  const top = Math.max(0, Math.ceil(current + Math.max(pastSentinel, barFlush) - scrollerTop))
  ;(scroller ?? window).scrollTo({ top, behavior: 'instant' })
}


// A pinned balance remains a disclosure. Move just its owning scroller back
// to the full card without animating or moving keyboard focus.
export const revealFullBalances = sentinel => {
  if (!sentinel) return
  const scroller = findScroller(sentinel)
  ;(scroller ?? window).scrollTo({ top: 0, behavior: 'instant' })
}
