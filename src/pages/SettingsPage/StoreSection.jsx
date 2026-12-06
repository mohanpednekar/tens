import { useEffect, useState } from 'react'
import Button, { ButtonContent } from 'components/Button'
import { getMonetizationService } from 'services/monetization'
import { Row, Section, StatusText } from './styles'

const PURCHASE_MESSAGES = {
  removeAds: 'Ads removed. Optional video rewards are now instant.',
  supportTens: 'Thank you for supporting TENS!',
  supportTip: 'Thank you for the extra support!'
}

// Optional purchases (IAP_ENABLED native builds only — the no-op service hides this section).
// Nothing here unlocks game content: remove-ads only skips the opt-in rewarded videos.
const StoreSection = ({ service = getMonetizationService() }) => {
  const [entitlements, setEntitlements] = useState(null)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    if (!service.iapAvailable) return undefined
    let live = true
    service.getEntitlements().then(next => { if (live) setEntitlements(next) })
    return () => { live = false }
  }, [service])

  if (!service.iapAvailable) return null

  const run = async (action, successText) => {
    setBusy(true)
    setStatus(null)
    const result = await action()
    setBusy(false)
    if (result.entitlements) setEntitlements(result.entitlements)
    if (result.ok) setStatus({ error: false, text: successText })
    else if (result.reason === 'already_ad_free') setStatus({ error: false, text: 'You already have ad removal.' })
    else if (result.reason === 'entitlement_unavailable') {
      setStatus({ error: true, text: 'Your purchase benefit is not available yet. Try Restore purchases.' })
    } else if (!result.cancelled) setStatus({ error: true, text: 'The store could not complete that. Please try again.' })
  }

  return (
    <Section aria-label="store section">
      <h2>Store</h2>
      <p>{entitlements?.removeAds
        ? 'Extra tips are optional.'
        : `Support TENS with a one-time purchase.${service.adsAvailable ? ' It includes ad removal.' : ''}`}</p>
      {service.adsAvailable && entitlements?.removeAds && (
        <p>Ads removed. Optional video rewards are granted instantly.</p>
      )}
      <Row>
        {entitlements && !entitlements.removeAds && (
          <>
            <Button disabled={busy} onClick={() => run(() => service.purchase('supportTens'), PURCHASE_MESSAGES.supportTens)} type="button" variant="primary">
              <ButtonContent>Support TENS</ButtonContent>
            </Button>
            {service.adsAvailable && (
              <Button disabled={busy} onClick={() => run(() => service.purchase('removeAds'), PURCHASE_MESSAGES.removeAds)} type="button" variant="neutral">
                <ButtonContent>Remove ads</ButtonContent>
              </Button>
            )}
          </>
        )}
        {entitlements?.removeAds && (
          <Button disabled={busy} onClick={() => run(() => service.purchase('supportTip'), PURCHASE_MESSAGES.supportTip)} type="button" variant="neutral">
            <ButtonContent>Leave a tip</ButtonContent>
          </Button>
        )}
        <Button
          aria-label="restore purchases"
          disabled={busy}
          onClick={() => run(() => service.restore(), 'Purchases restored.')}
          type="button"
          variant="ghost"
        >
          <ButtonContent>Restore purchases</ButtonContent>
        </Button>
      </Row>
      {status && <StatusText $error={status.error}>{status.text}</StatusText>}
    </Section>
  )
}

export default StoreSection
