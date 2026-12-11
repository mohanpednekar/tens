import { useEffect, useRef, useState } from 'react'

export const THOUGHT_FIRST_SESSION_KEY = 'tens_thought_first_session_started'

// Keep the first visible session quiet even if Compile unlocks the normal card in that session.
// Device-local, like the daily claim: slots, save imports and resets cannot restart this clock.
export function useReturningThoughtSession(hasPlayed) {
  const [alreadyPlayed] = useState(hasPlayed)
  const [returning, setReturning] = useState(false)
  const foreground = useRef(false)

  useEffect(() => {
    const update = () => {
      const visible = document.visibilityState === 'visible'
      if (visible === foreground.current) return
      foreground.current = visible
      if (!visible) return
      try {
        const storage = window.localStorage
        const started = storage.getItem(THOUGHT_FIRST_SESSION_KEY) === '1'
        if (!started) storage.setItem(THOUGHT_FIRST_SESSION_KEY, '1')
        if (alreadyPlayed || started) setReturning(true)
      } catch {
        // If device storage is unavailable, the card cannot reliably claim the day either.
      }
    }
    const exit = () => { foreground.current = false }
    update()
    document.addEventListener('visibilitychange', update)
    window.addEventListener('pagehide', exit)
    window.addEventListener('pageshow', update)
    return () => {
      document.removeEventListener('visibilitychange', update)
      window.removeEventListener('pagehide', exit)
      window.removeEventListener('pageshow', update)
    }
  }, [alreadyPlayed])

  return returning
}
