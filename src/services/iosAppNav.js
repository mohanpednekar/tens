import { Capacitor, registerPlugin } from '@capacitor/core'
import { useEffect, useEffectEvent, useState } from 'react'

const NativeAppNav = registerPlugin('NativeAppNav')
const OVERLAY = '[aria-modal="true"], dialog[open], [data-nav-overlay]'

export const useIosAppNav = (navigation, onSelect) => {
  const [connected, setConnected] = useState(false)
  const [visible, setVisible] = useState(false)
  const onNativeSelect = useEffectEvent(({ id }) => onSelect(id))
  const snapshot = JSON.stringify(navigation)

  useEffect(() => {
    if (Capacitor.getPlatform() !== 'ios' || !Capacitor.isPluginAvailable('NativeAppNav')) return
    let disposed = false
    let subscription
    NativeAppNav.addListener('select', event => onNativeSelect(event)).then(listener => {
      if (disposed) return listener.remove()
      subscription = listener
      setConnected(true)
    }).catch(() => {})

    return () => {
      disposed = true
      subscription?.remove().catch(() => {})
      NativeAppNav.hide().catch(() => {})
    }
  }, [])

  useEffect(() => {
    if (!connected) return
    let disposed = false
    let lastBlocked
    const sync = () => {
      const blocked = Boolean(document.querySelector(OVERLAY))
      if (blocked === lastBlocked) return
      lastBlocked = blocked
      if (blocked) setVisible(false)
      const rendering = blocked ? NativeAppNav.hide() : NativeAppNav.render({ snapshot })
      rendering.then(() => {
        if (!disposed && lastBlocked === blocked) setVisible(!blocked)
      }).catch(() => {
        if (!disposed) setVisible(false)
      })
    }

    sync()
    // Keep the native view below the web app's dialogs and other blocking overlays.
    // Normal game updates that only replace text don't require a bridge call.
    const observer = new MutationObserver(records => {
      const overlayChanged = records.some(record => record.type === 'attributes' ||
        [...record.addedNodes, ...record.removedNodes].some(node =>
          node instanceof Element && (node.matches(OVERLAY) || node.querySelector(OVERLAY)),
        ),
      )
      if (overlayChanged) sync()
    })
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['aria-modal', 'open', 'data-nav-overlay'],
    })
    return () => {
      disposed = true
      observer.disconnect()
    }
  }, [connected, snapshot])

  return visible
}
