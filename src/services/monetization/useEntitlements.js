import { useEffect, useState } from 'react'
import { getMonetizationService } from 'services/monetization'

/**
 * Live store entitlements: null until the service first answers, then every change (purchase,
 * restore, or one made on another device) re-renders the caller.
 */
export const useEntitlements = (service = getMonetizationService()) => {
  const [entitlements, setEntitlements] = useState(null)
  useEffect(() => {
    let live = true
    const unsubscribe = service.subscribeEntitlements(next => { if (live) setEntitlements(next) })
    service.getEntitlements().then(next => { if (live) setEntitlements(next) }).catch(() => {})
    return () => {
      live = false
      unsubscribe()
    }
  }, [service])
  return entitlements
}
