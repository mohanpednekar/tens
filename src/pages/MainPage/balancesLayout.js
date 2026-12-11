// Where the Factory's pinned (compressed) Money + PP balances sit, and where the page opens.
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

/**
 * @param {{ native: boolean, insetTop: number }} probe
 * @returns {{ height: number, gap: number } | null} the shoulder strip, or null for a plain screen
 */
export const getNotchShoulders = ({ native, insetTop }) => {
  if (!native || !(insetTop >= NOTCH_MIN_INSET_PX)) return null
  return { height: insetTop, gap: insetTop >= ISLAND_MIN_INSET_PX ? ISLAND_GAP_PX : NOTCH_GAP_PX }
}

// env() is only readable through layout, so measure a throwaway fixed element sized by it.
export const readSafeAreaInsetTop = (doc = globalThis.document) => {
  if (!doc?.body) return 0
  const probe = doc.createElement('div')
  probe.style.cssText = 'position:fixed;top:0;left:0;width:0;visibility:hidden;pointer-events:none;height:env(safe-area-inset-top, 0px)'
  doc.body.appendChild(probe)
  const height = probe.getBoundingClientRect().height
  probe.remove()
  return Number.isFinite(height) ? height : 0
}

/** The notch shoulder strip for this device right now (re-measured on rotation/resize), or null. */
export const useNotchShoulders = ({ native = Capacitor.isNativePlatform(), measure = readSafeAreaInsetTop } = {}) => {
  const [shoulders, setShoulders] = useState(() => getNotchShoulders({ native, insetTop: native ? measure() : 0 }))
  useEffect(() => {
    if (!native) return undefined
    const update = () => {
      const next = getNotchShoulders({ native, insetTop: measure() })
      setShoulders(current => (current?.height === next?.height && current?.gap === next?.gap ? current : next))
    }
    update()
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)
    return () => {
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

/** Scrolls the page (or its own scrolling pane) until the balances sentinel just leaves the top. */
export const scrollPastBalances = sentinel => {
  const scroller = findScroller(sentinel)
  const scrollerTop = scroller ? scroller.getBoundingClientRect().top : 0
  const current = scroller ? scroller.scrollTop : window.scrollY
  const top = Math.max(0, Math.ceil(current + sentinel.getBoundingClientRect().bottom - scrollerTop + 1))
  ;(scroller ?? window).scrollTo({ top, behavior: 'instant' })
}
