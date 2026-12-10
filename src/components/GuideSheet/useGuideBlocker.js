import { useLayoutEffect, useState } from 'react'

// Watch mounted notices, confirmations and toasts so overlays in either pane take priority.
const BLOCKER = '[aria-modal="true"]:not([data-guide-sheet]), [data-achievement-toast], [data-nav-overlay], [data-guide-blocker]'

export const hasPriorityOverlay = () => Boolean(document.querySelector(BLOCKER))

export const useGuideBlocker = enabled => {
  const [blocked, setBlocked] = useState(null)
  useLayoutEffect(() => {
    if (!enabled) {
      setBlocked(null)
      return undefined
    }
    const check = () => setBlocked(hasPriorityOverlay())
    const observer = new MutationObserver(check)
    observer.observe(document.body, { childList: true, subtree: true })
    check()
    return () => observer.disconnect()
  }, [enabled])
  return enabled && blocked !== false
}
