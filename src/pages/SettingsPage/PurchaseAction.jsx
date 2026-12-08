import { useState } from 'react'
import Button, { ButtonContent } from 'components/Button'
import { getMonetizationService } from 'services/monetization'
import { Row, StatusText } from './styles'

const PurchaseAction = ({ kind, service = getMonetizationService(), onRestored }) => {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null)
  if (!service.iapAvailable) return null

  const restore = kind === 'restore'
  const productKey = kind === 'sponsor' ? 'sponsorTip' : 'supportTip'
  const label = restore ? 'Restore purchases' : kind === 'sponsor' ? 'Sponsor' : 'Fund'
  const run = async () => {
    setBusy(true)
    setStatus(null)
    try {
      const result = await (restore ? service.restore() : service.purchase(productKey))
      if (result.ok) {
        if (restore) onRestored?.()
        const hasPurchases = Boolean(result.entitlements?.sandbox || result.entitlements?.removeAds || result.entitlements?.fullStack)
        setStatus({ text: restore ? (hasPurchases ? 'Purchases restored.' : 'No restorable purchases found.') : 'Thank you for supporting Tens!' })
      } else if (!result.cancelled) {
        setStatus({ error: true, text: restore ? 'Couldn’t restore purchases. Please try again.' : 'Couldn’t complete the tip. Please try again.' })
      }
    } catch {
      setStatus({ error: true, text: restore ? 'Couldn’t restore purchases. Please try again.' : 'Couldn’t complete the tip. Please try again.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Row>
        <Button disabled={busy} onClick={run} type="button" variant={restore ? 'ghost' : 'neutral'}>
          <ButtonContent>{busy ? (restore ? 'Restoring…' : 'Opening Store…') : label}</ButtonContent>
        </Button>
      </Row>
      {status && <StatusText $error={status.error} role="status">{status.text}</StatusText>}
    </>
  )
}

export default PurchaseAction
