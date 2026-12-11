import { Capacitor, registerPlugin } from '@capacitor/core'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  FACTORY_INVERSION_HOLD_MS, followsDisplayInversion, readWebDeviceUpsideDown,
  readWebDisplayUpsideDown, requiresWebDisplayInversion,
} from 'components/FactoryInversion/orientation'

const isNativeIOS = Capacitor.getPlatform() === 'ios'
const NativeOrientation = isNativeIOS ? registerPlugin('FactoryOrientation') : null

// In-memory only. A save change, leaving the Factory, or losing foreground cancels a hold.
export function useFactoryInversion({ visible, epoch, earned, onEarn }) {
  const [flipped, setFlipped] = useState(false)
  const [control, setControl] = useState(null)
  const controlAction = useRef(null)
  const observedReversePortrait = useRef(false)
  const latest = useRef({ earned, onEarn })
  useLayoutEffect(() => { latest.current = { earned, onEarn } }, [earned, onEarn])

  useLayoutEffect(() => {
    setFlipped(false)
    setControl(null)
    if (!visible) return undefined

    let cancelled = false
    let completed = false
    let upsideSince = null
    let heldVia = null
    let simulated = false
    let motionKnown = false
    let noMotion = false
    let permissionPending = false
    let rememberedDisplay = observedReversePortrait.current || requiresWebDisplayInversion(navigator)
    let nativeSample
    let nativeSampleAt
    let deviceUpsideDown = false
    let probeTimer
    const handheld = navigator.maxTouchPoints > 0 && /Android|iPhone|iPod|Mobile/i.test(navigator.userAgent)
    const foreground = () => document.visibilityState !== 'hidden'
    const resetHold = () => { upsideSince = null; heldVia = null }
    const setSimulated = value => {
      resetHold()
      simulated = value
      setFlipped(value)
      sample()
    }
    const sample = () => {
      if (completed || latest.current.earned || !foreground()) return resetHold()
      const now = performance.now()
      const webDisplay = !NativeOrientation && readWebDisplayUpsideDown()
      if (webDisplay) observedReversePortrait.current = rememberedDisplay = true
      const nativeFresh = nativeSample && now - nativeSampleAt <= 750
      const real = followsDisplayInversion(NativeOrientation ? {
        strictDisplay: nativeSample?.strictDisplay ?? true,
        displayUpsideDown: nativeFresh && nativeSample.displayUpsideDown,
        deviceUpsideDown: nativeFresh && nativeSample.deviceUpsideDown,
      } : { strictDisplay: rememberedDisplay, displayUpsideDown: webDisplay, deviceUpsideDown })
      const route = real ? 'real' : simulated ? 'simulated' : null
      if (!route) return resetHold()
      if (heldVia !== route) { heldVia = route; upsideSince = now }
      if (now - upsideSince >= FACTORY_INVERSION_HOLD_MS) {
        completed = true
        latest.current.onEarn()
      }
    }
    const publishControl = () => {
      if (NativeOrientation) {
        setControl(nativeSample && !nativeSample.strictDisplay && !nativeSample.motionAvailable ? 'flip' : null)
      } else if (rememberedDisplay) {
        setControl(null)
      } else {
        setControl(!handheld || noMotion ? 'flip' : !motionKnown ? 'check' : null)
      }
    }
    const onDisplay = () => {
      const before = rememberedDisplay
      sample()
      if (!before && rememberedDisplay) {
        if (simulated) setSimulated(false)
        publishControl()
      }
    }
    const onMotion = event => {
      if (!foreground()) return
      const pose = readWebDeviceUpsideDown(event)
      if (pose === null) return
      if (!motionKnown) {
        motionKnown = true
        noMotion = false
        permissionPending = false
        clearTimeout(probeTimer)
        if (handheld && simulated) setSimulated(false)
        publishControl()
      }
      deviceUpsideDown = pose
      sample()
    }
    const activate = async () => {
      if (cancelled || !foreground() || (NativeOrientation ? !nativeSample || nativeSample.strictDisplay || nativeSample.motionAvailable : rememberedDisplay)) return
      if (NativeOrientation || !handheld || noMotion) return setSimulated(!simulated)
      if (motionKnown || permissionPending) return
      permissionPending = true
      try {
        const ctor = window.DeviceOrientationEvent
        const granted = typeof ctor === 'function' && (typeof ctor.requestPermission !== 'function' || await ctor.requestPermission() === 'granted')
        if (cancelled || !foreground()) { permissionPending = false; return }
        if (granted && !motionKnown) {
          probeTimer = setTimeout(() => {
            permissionPending = false
            if (!motionKnown && foreground()) { noMotion = true; setSimulated(true) }
            publishControl()
          }, 1200)
          return
        }
        if (!granted) { noMotion = true; setSimulated(true) }
      } catch {
        if (!cancelled && foreground()) { noMotion = true; setSimulated(true) }
      }
      permissionPending = false
      if (!cancelled) publishControl()
    }
    controlAction.current = activate
    const onKey = event => {
      if (event.key === 'Escape' && simulated && !event.defaultPrevented) {
        event.preventDefault()
        setSimulated(false)
      }
    }
    const onVisibility = () => {
      resetHold()
      nativeSampleAt = undefined
      deviceUpsideDown = false
      if (!foreground() && simulated) setSimulated(false)
    }
    const onPageHide = () => {
      resetHold()
      nativeSampleAt = undefined
      deviceUpsideDown = false
      if (simulated) setSimulated(false)
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', onPageHide)
    window.addEventListener('keydown', onKey)
    window.addEventListener('deviceorientation', onMotion)
    window.addEventListener('orientationchange', onDisplay)
    const orientation = window.screen?.orientation
    orientation?.addEventListener?.('change', onDisplay)
    let reading = false
    const tick = async () => {
      if (!foreground()) return resetHold()
      if (!NativeOrientation) return onDisplay()
      if (nativeSample && (completed || latest.current.earned)) return
      if (reading) return sample()
      reading = true
      try {
        const next = await NativeOrientation.read()
        if (cancelled || !foreground()) return
        const now = performance.now()
        if (nativeSampleAt === undefined || now - nativeSampleAt > 750) resetHold()
        const changed = !nativeSample || next.strictDisplay !== nativeSample.strictDisplay || next.motionAvailable !== nativeSample.motionAvailable
        nativeSample = next
        nativeSampleAt = now
        if (changed) {
          if (simulated && (next.strictDisplay || next.motionAvailable)) setSimulated(false)
          publishControl()
        }
        sample()
      } catch {
        resetHold()
      } finally {
        reading = false
      }
    }
    publishControl()
    tick()
    const timer = setInterval(tick, 200)
    return () => {
      cancelled = true
      controlAction.current = null
      clearInterval(timer)
      clearTimeout(probeTimer)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', onPageHide)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('deviceorientation', onMotion)
      window.removeEventListener('orientationchange', onDisplay)
      orientation?.removeEventListener?.('change', onDisplay)
      if (NativeOrientation) NativeOrientation.stop().catch(() => {})
    }
  }, [visible, epoch])

  return {
    flipped: visible && flipped,
    control: visible ? control : null,
    toggle: () => controlAction.current?.(),
  }
}
