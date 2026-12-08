import { useEffect, useState } from 'react'
import Button, { ButtonContent } from 'components/Button'
import { PAID_THEME_STYLES, themeProductKey } from 'services/config'
import { getMonetizationService } from 'services/monetization'
import styled from 'styled-components'
import { THEME_STYLES } from 'theme/tokens'
import { Row, StatusText } from './styles'

// Paid theme styles (native IAP builds only — services/themeShop.js). A locked style tapped in the
// picker is previewed live across the app; this panel then offers that style on its own, All themes
// (every style, later ones included, and no ads, for one price) and restore.

export const THEME_SHOP_PRODUCT_KEYS = Object.freeze([...PAID_THEME_STYLES.map(themeProductKey), 'themeBundle'])

/** The store's localized prices for every theme product, fetched once while `enabled`. */
export const useThemePrices = (enabled, service = getMonetizationService()) => {
  const [prices, setPrices] = useState({})
  useEffect(() => {
    if (!enabled) return undefined
    let live = true
    Promise.resolve(service.getPrices?.(THEME_SHOP_PRODUCT_KEYS)).then(next => { if (live) setPrices(next ?? {}) }).catch(() => {})
    return () => { live = false }
  }, [enabled, service])
  return prices
}

const Panel = styled.div`
  border: 1px solid ${props => props.theme.color.accent};
  border-radius: ${props => props.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`

const FAILED = 'The store could not complete that. Please try again.'
const ALL_THEMES_NOTE = 'All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.'

const allThemesLabel = price => (price ? `All themes · ${price}` : 'All themes')

const useStoreAction = (onUnlocked, isUnlocked) => {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null)
  const run = async action => {
    setBusy(true)
    setStatus(null)
    try {
      const result = await action()
      if (result.ok && isUnlocked(result.entitlements)) onUnlocked?.()
      else if (result.ok) setStatus({ error: false, text: 'No purchase of this was found.' })
      else if (!result.cancelled) setStatus({ error: true, text: FAILED })
    } catch {
      setStatus({ error: true, text: FAILED })
    } finally {
      setBusy(false)
    }
  }
  return { busy, status, setStatus, run }
}

export const ThemeShopPanel = ({ style, prices = {}, onBought, onStop, service = getMonetizationService() }) => {
  const owns = entitlements => Boolean(entitlements?.themeBundle || entitlements?.themes?.includes(style))
  const { busy, status, setStatus, run } = useStoreAction(() => onBought?.(style), owns)
  const { label } = THEME_STYLES[style]
  const stylePrice = prices[themeProductKey(style)]

  useEffect(() => { setStatus(null) }, [style, setStatus])

  return (
    <Panel aria-label="theme shop">
      <StatusText>Previewing {label}. Buy it to keep it, or get every style with All themes.</StatusText>
      <Row>
        <Button
          aria-label={`buy ${label} style`}
          disabled={busy}
          onClick={() => run(() => service.purchase(themeProductKey(style)))}
          type="button"
          variant="primary"
        >
          <ButtonContent>{stylePrice ? `Buy ${label} · ${stylePrice}` : `Buy ${label}`}</ButtonContent>
        </Button>
        <Button
          aria-label="buy all themes"
          disabled={busy}
          onClick={() => run(() => service.purchase('themeBundle'))}
          type="button"
          variant="neutral"
        >
          <ButtonContent>{allThemesLabel(prices.themeBundle)}</ButtonContent>
        </Button>
      </Row>
      <Row>
        <Button aria-label="restore purchases" disabled={busy} onClick={() => run(() => service.restore())} type="button" variant="ghost">
          <ButtonContent>Restore purchases</ButtonContent>
        </Button>
        <Button aria-label="stop preview" disabled={busy} onClick={() => onStop?.()} type="button" variant="ghost">
          <ButtonContent>Stop preview</ButtonContent>
        </Button>
      </Row>
      <StatusText>{ALL_THEMES_NOTE}</StatusText>
      {status && <StatusText $error={status.error} role="status">{status.text}</StatusText>}
    </Panel>
  )
}

/** All themes on its own, under the picker, for players who want every style without previewing. */
export const AllThemesOffer = ({ price, service = getMonetizationService() }) => {
  const owns = entitlements => Boolean(entitlements?.themeBundle)
  const [done, setDone] = useState(false)
  const { busy, status, run } = useStoreAction(() => setDone(true), owns)
  if (done) return <StatusText role="status">Every style is yours, and ads are gone. Thank you!</StatusText>
  return (
    <Panel aria-label="all themes">
      <Row>
        <Button aria-label="buy all themes" disabled={busy} onClick={() => run(() => service.purchase('themeBundle'))} type="button" variant="primary">
          <ButtonContent>{allThemesLabel(price)}</ButtonContent>
        </Button>
      </Row>
      <StatusText>{ALL_THEMES_NOTE}</StatusText>
      {status && <StatusText $error={status.error} role="status">{status.text}</StatusText>}
    </Panel>
  )
}
