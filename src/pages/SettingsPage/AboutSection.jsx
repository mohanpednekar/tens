import { useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Capacitor } from '@capacitor/core'
import { getMonetizationService } from 'services/monetization'
import { SITE_URL } from 'services/config'
import styled from 'styled-components'
import WhatsNewDialog from 'components/WhatsNew/WhatsNewDialog'
import PurchaseAction from './PurchaseAction'
import { Section } from './styles'
import { version as APP_VERSION } from '../../../package.json'

const PROJECT_URL = 'https://www.mohanpednekar.com/projects/tens/'
const TRAILER_URL = `${PROJECT_URL}just-one-more-upgrade.mp4`

const Masthead = styled.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`

const Mark = styled.span`
  align-items: center;
  background: ${props => props.theme.color.surfaceSunken};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.md};
  color: ${props => props.theme.color.accent};
  display: inline-flex;
  flex: 0 0 2.65rem;
  font: 700 1.15rem ${props => props.theme.font.mono};
  height: 2.65rem;
  justify-content: center;
`

const Wordmark = styled.strong`
  display: block;
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  line-height: 1.15;
`

const Credit = styled.small`
  display: block;
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.sm.size};
`

const Intro = styled.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;

  a, button {
    align-items: center;
    background: transparent;
    border: 1px solid ${props => props.theme.color.border};
    border-radius: ${props => props.theme.radius.sm};
    color: ${props => props.theme.color.accent};
    display: inline-flex;
    font: inherit;
    font-size: ${props => props.theme.type.scale.sm.size};
    min-height: 2.75rem;
    padding-inline: 0.7rem;
    text-decoration: none;

    &:focus-visible { outline: 2px solid currentColor; }
  }

  button { cursor: pointer; }
`

const TrailerVideo = styled.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${props => props.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`

const Support = styled.div`
  border-top: 1px solid ${props => props.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${props => props.theme.type.scale.md.size};
    margin: 0;
  }
`

const TipGrid = styled.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`

const AboutSection = ({ service = getMonetizationService(), version = APP_VERSION }) => {
  const [offers, setOffers] = useState([])
  const [changelogOpen, setChangelogOpen] = useState(false)
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [trailerError, setTrailerError] = useState(false)
  const trailerId = useId()
  const videoRef = useRef(null)
  const toggleTrailer = () => {
    if (trailerOpen) {
      setTrailerOpen(false)
      return
    }
    // Attach the remote media only on request and keep play() in iOS's tap activation.
    flushSync(() => {
      setTrailerError(false)
      setTrailerOpen(true)
    })
    videoRef.current?.play()?.catch(() => {}) // Native controls remain usable if playback is blocked.
  }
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
      <Masthead>
        <Mark aria-hidden="true">10</Mark>
        <div>
          <Wordmark>TENS</Wordmark>
          <Credit>The Exponential Number Sequence</Credit>
          <Credit>Made by Mohan Pednekar · Version {version}</Credit>
        </div>
      </Masthead>
      <Intro>
        <strong>See how far a bit can go.</strong>
        <p>One tap starts an incremental game built around powers of ten.</p>
      </Intro>
      <Links>
        <button type="button" onClick={() => setChangelogOpen(true)}>What’s new</button>
        <a href={PROJECT_URL} target="_blank" rel="noopener noreferrer">Project website</a>
        <a href={`${SITE_URL}support`} target="_blank" rel="noopener noreferrer">Get help</a>
        {Capacitor.getPlatform() === 'ios' && (
          <button type="button" aria-expanded={trailerOpen} aria-controls={trailerId} onClick={toggleTrailer}>
            {trailerOpen ? 'Close trailer' : 'Watch trailer'}
          </button>
        )}
      </Links>
      <div id={trailerId} hidden={!trailerOpen}>
        {trailerOpen && (
          <TrailerVideo
            ref={videoRef}
            aria-label="TENS trailer"
            src={TRAILER_URL}
            controls
            playsInline
            preload="none"
            hidden={trailerError}
            onError={() => setTrailerError(true)}
          />
        )}
        {trailerOpen && trailerError && <p role="status">Trailer unavailable. Try again or watch on the project website.</p>}
      </div>
      {offers.length > 0 && (
        <Support aria-label="Support TENS" role="group">
          <h3>Support TENS</h3>
          <p>A one-time tip. No in-game perks, just a thank-you.</p>
          <TipGrid>
            {offers.map(({ key, price }) => (
              <PurchaseAction key={key} kind={key === 'sponsorTip' ? 'sponsor' : 'fund'} price={price} service={service} />
            ))}
          </TipGrid>
        </Support>
      )}
      {changelogOpen && <WhatsNewDialog version={version} initialView="full" onClose={() => setChangelogOpen(false)} />}
    </Section>
  )
}

export default AboutSection
