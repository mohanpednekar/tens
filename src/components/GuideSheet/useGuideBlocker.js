import { useLayoutEffect, useState } from 'react'

// Watch mounted notices, confirmations and toasts so overlays in either pane take priority.
const OVERLAY_BLOCKER = '[aria-modal="true"]:not([data-guide-sheet]), [data-nav-overlay], [data-guide-blocker]'
const TOAST_BLOCKER = '[data-achievement-toast]'
const BLOCKER_ATTRIBUTES = ['aria-modal', 'data-guide-sheet', 'data-nav-overlay', 'data-guide-blocker', 'data-achievement-toast']

export const hasPriorityOverlay = (ignoreAchievementToasts = false) => Boolean(
  document.querySelector(ignoreAchievementToasts ? OVERLAY_BLOCKER : `${OVERLAY_BLOCKER}, ${TOAST_BLOCKER}`)
)

export const useGuideBlocker = (enabled, { ignoreAchievementToasts = false } = {}) => {
  const [observed, setObserved] = useState(null)
  useLayoutEffect(() => {
    if (!enabled) {
      setObserved(null)
      return undefined
    }
    const check = () => {
      const blocked = hasPriorityOverlay(ignoreAchievementToasts)
      setObserved(previous => previous?.ignoreAchievementToasts === ignoreAchievementToasts && previous.blocked === blocked
        ? previous : { ignoreAchievementToasts, blocked })
    }
    const observer = new MutationObserver(check)
    observer.observe(document.body, { childList: true, subtree: true, attributeFilter: BLOCKER_ATTRIBUTES })
    check()
    return () => observer.disconnect()
  }, [enabled, ignoreAchievementToasts])
  return enabled && (observed?.ignoreAchievementToasts !== ignoreAchievementToasts || observed.blocked)
}
