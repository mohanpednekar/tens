import { Capacitor, registerPlugin } from '@capacitor/core'
import { useEffect, useRef, useState } from 'react'

const native = registerPlugin('GameHaptics')
const legacyKey = 'tens_game_haptics'
const preferenceKeys = { taps: 'tens_game_haptics_taps', events: 'tens_game_haptics_events' }
const tapControl = [
  'button', 'a[href]', 'summary', 'input[type="button"]', 'input[type="submit"]',
  'input[type="reset"]', 'input[type="checkbox"]', 'input[type="radio"]',
  '[role="button"]', '[role="tab"]', '[role="switch"]', '[role="checkbox"]',
  '[role="radio"]', '[role="menuitem"]',
].join(', ')
let pendingTap

const nativeAvailable = () => Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('GameHaptics')

export const readHapticPreference = kind => {
  try {
    const storage = window.localStorage
    const value = storage.getItem(preferenceKeys[kind])
    if (value === 'on' || value === 'off') return value === 'on'
    // A player who disabled the original master switch starts with both off.
    return storage.getItem(legacyKey) !== 'off'
  } catch { return true }
}

const playTapHaptic = () => {
  if (document.visibilityState === 'visible') playGameHaptic('tap')
}

// Use activation, not touchstart: intentional taps and accessibility activation
// count; swipes, arbitrary background taps, and script-generated clicks do not.
export const getAcceptedTapControl = event => {
  if (!event.isTrusted || event.button !== 0) return null
  const control = event.target?.closest?.(tapControl)
  return control && !control.matches(':disabled') && !control.closest('[aria-disabled="true"], [inert]')
    ? control : null
}

// Significant actions already own their haptic timing (or deliberate silence
// when automated). Reserve the originating click before updating game state.
export const hasPendingTapHaptic = () => Boolean(pendingTap && !pendingTap.handled)

export const skipTapHaptic = () => {
  if (pendingTap) pendingTap.handled = true
}

export const trackTapHaptic = (event, play = playTapHaptic) => {
  if (!getAcceptedTapControl(event)) return
  const tap = { handled: false }
  pendingTap = tap
  // Wait for the click handlers: they can reject the activation or own its cue.
  window.setTimeout(() => {
    if (pendingTap === tap) pendingTap = undefined
    if (!tap.handled && !event.defaultPrevented) play()
  }, 0)
}

export const useGameHaptics = tierBalanceEdge => {
  const [supported, setSupported] = useState(false)
  const [taps, setTaps] = useState(() => readHapticPreference('taps'))
  const [events, setEvents] = useState(() => readHapticPreference('events'))
  useEffect(() => {
    if (!nativeAvailable()) return undefined
    let live = true
    native.supports().then(result => { if (live) setSupported(result?.supported === true) }).catch(() => {})
    return () => { live = false }
  }, [])
  useEffect(() => {
    if (!supported || !taps) return undefined
    let live = true
    const onClick = event => trackTapHaptic(event, () => { if (live) playTapHaptic() })
    window.addEventListener('click', onClick, true)
    return () => { live = false; window.removeEventListener('click', onClick, true) }
  }, [supported, taps])
  const consumedTierBalanceEdge = useRef(tierBalanceEdge)
  useEffect(() => {
    if (consumedTierBalanceEdge.current === tierBalanceEdge) return
    consumedTierBalanceEdge.current = tierBalanceEdge
    if (!tierBalanceEdge || !supported || !events || document.visibilityState !== 'visible') return
    const now = performance.now()
    // Don't replay a stale edge or stack another tick on the same purchase activation.
    if (now - tierBalanceEdge.at > 150 || (tierBalanceEdge.sharesTap && taps)) return
    playGameHaptic('tap')
  }, [tierBalanceEdge, supported, events, taps])
  const change = (kind, next) => {
    if (kind === 'taps') setTaps(Boolean(next))
    else setEvents(Boolean(next))
    try { window.localStorage.setItem(preferenceKeys[kind], next ? 'on' : 'off') } catch { /* optional preference */ }
  }
  return { supported, taps, events, change }
}

export const playGameHaptic = pulse => {
  if (pulse && nativeAvailable()) void native.play({ pulse }).catch(() => {})
}

// The running round gives a quiet tick from the start, then a stronger alternating
// pair in the final ten seconds. Callers gate prep, visibility and player settings.
export const getMinuteClockPulse = seconds => {
  if (!Number.isInteger(seconds) || seconds < 1 || seconds > 60) return null
  if (seconds > 10) return 'tap'
  return seconds % 2 === 0 ? 'light' : 'medium'
}
