import { useEffect, useState } from 'react'
import { getMonetizationService } from 'services/monetization'
import { SITE_URL } from 'services/config'
import styled from 'styled-components'
import PurchaseAction from './PurchaseAction'
import { Row, Section } from './styles'

const Wordmark = styled.strong`
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
`

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 1rem;

  a {
    color: ${props => props.theme.color.accent};
    &:focus-visible { outline: 2px solid currentColor; }
  }
`

const Support = styled.div`
  border-top: 1px solid ${props => props.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.25rem;
  padding-top: 0.65rem;
`

const AboutSection = ({ service = getMonetizationService() }) => {
  const [offers, setOffers] = useState([])
  useEffect(() => {
    if (!service.iapAvailable) return undefined
    let live = true
    let revision = 0
    const refresh = () => {
      const request = ++revision
      service.getSupportOffers().then(next => {
        if (live && request === revision) setOffers(next)
      }).catch(() => {})
    }
    const unsubscribe = service.subscribeEntitlements(refresh)
    refresh()
    return () => {
      live = false
      unsubscribe()
    }
  }, [service])

  return (
    <Section aria-label="about section">
      <h2>About</h2>
      <Wordmark>TENS</Wordmark>
      <p>Start with one tap. See how far a bit can go.</p>
      <p>An incremental game built around powers of ten, by Mohan Pednekar.</p>
      <Links>
        <a href="https://www.mohanpednekar.com/projects/tens/" target="_blank" rel="noopener noreferrer">Project website</a>
        <a href={`${SITE_URL}support`} target="_blank" rel="noopener noreferrer">Get help</a>
      </Links>
      {offers.length > 0 && (
        <Support aria-label="Support TENS" role="group">
          <strong>Support TENS</strong>
          <p>Fund or Sponsor TENS with an optional tip. Neither unlocks anything.</p>
          <Row>
            {offers.includes('supportTip') && <PurchaseAction kind="fund" service={service} />}
            {offers.includes('sponsorTip') && <PurchaseAction kind="sponsor" service={service} />}
          </Row>
        </Support>
      )}
    </Section>
  )
}

export default AboutSection
