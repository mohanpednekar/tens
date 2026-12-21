import { useEffect, useRef } from 'react'
import { playGameHaptic } from 'components/ManualGameFeedback/haptics'

// One result buzz when a Min It round ends. It plays only when `finished` turns true, so a
// settings change on the result screen or StrictMode's double effect never repeats it, and it
// stays quiet if it ever mounts onto a finished round (defensive: the page resets state today).
// The Apple Watch app plays the same rule (getMinuteResultPulse).
export const useMinuteResultBuzz = (finished, pulse, enabled) => {
  const wasFinished = useRef(finished)
  useEffect(() => {
    const isNewFinish = finished && !wasFinished.current
    wasFinished.current = finished
    if (isNewFinish && enabled && pulse && !document.hidden) playGameHaptic(pulse)
  }, [finished]) // eslint-disable-line react-hooks/exhaustive-deps
}
