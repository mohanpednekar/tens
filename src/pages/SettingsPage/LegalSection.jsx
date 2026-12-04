import { SECRET_TERMS_SKIM_MS } from 'game/layers'
import { useEffect, useRef } from 'react'
import { PRIVACY_POLICY_URL, TERMS_URL } from 'services/config'
import styled from 'styled-components'
import { Section } from './styles'

const LinkRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  a {
    color: ${props => props.theme.color.accent};
    border-radius: ${props => props.theme.radius.sm};

    &:focus-visible {
      outline: 2px solid ${props => props.theme.color.accent};
      outline-offset: 2px;
    }
  }
`

// Store-required policy links. Absolute URLs to the GitHub Pages copies, so the native apps open
// the live documents in the system browser. "I have read and agree to the Terms" (secret): the game is hidden
// after the Terms link opens and visible again within SECRET_TERMS_SKIM_MS of the tap.
const LegalSection = ({ onTermsSkimmed }) => {
  const termsOpenedAt = useRef(null)
  const wentAway = useRef(false)
  const skimmed = useRef(onTermsSkimmed)
  skimmed.current = onTermsSkimmed
  useEffect(() => {
    const onVisibility = () => {
      if (termsOpenedAt.current === null) return
      if (document.visibilityState === 'hidden') {
        wentAway.current = true
        return
      }
      if (wentAway.current && Date.now() - termsOpenedAt.current <= SECRET_TERMS_SKIM_MS) skimmed.current?.()
      termsOpenedAt.current = null
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])
  const openTerms = () => {
    termsOpenedAt.current = Date.now()
    wentAway.current = false
  }
  return (
    <Section aria-label="legal section">
      <h2>Legal</h2>
      <LinkRow>
        <a href={PRIVACY_POLICY_URL} rel="noopener noreferrer" target="_blank">Privacy Policy</a>
        <a href={TERMS_URL} onClick={openTerms} rel="noopener noreferrer" target="_blank">Terms of Use</a>
      </LinkRow>
    </Section>
  )
}

export default LegalSection
