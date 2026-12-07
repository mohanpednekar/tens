import { Capacitor, registerPlugin } from '@capacitor/core'
import { useEffect, useState } from 'react'

const native = registerPlugin('GameHaptics')
const key = 'tens_game_haptics'

const nativeAvailable = () => Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('GameHaptics')

export const useGameHaptics = () => {
  const [supported, setSupported] = useState(false)
  const [enabled, setEnabled] = useState(() => {
    try { return window.localStorage.getItem(key) !== 'off' } catch { return true }
  })
  useEffect(() => {
    if (!nativeAvailable()) return undefined
    let live = true
    native.supports().then(result => { if (live) setSupported(result?.supported === true) }).catch(() => {})
    return () => { live = false }
  }, [])
  const change = next => {
    setEnabled(Boolean(next))
    try { window.localStorage.setItem(key, next ? 'on' : 'off') } catch { /* optional preference */ }
  }
  return { supported, enabled, change }
}

export const playGameHaptic = pulse => {
  if (pulse && nativeAvailable()) void native.play({ pulse }).catch(() => {})
}
