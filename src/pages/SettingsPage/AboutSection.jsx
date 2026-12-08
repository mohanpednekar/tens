import { SITE_URL } from 'services/config'
import styled from 'styled-components'
import PurchaseAction from './PurchaseAction'
import { Section } from './styles'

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

const AboutSection = ({ canTip }) => (
  <Section aria-label="about section">
    <h2>About</h2>
    <Wordmark>TENS</Wordmark>
    <p>Start with one tap. See how far a bit can go.</p>
    <p>An incremental game built around powers of ten, by Mohan Pednekar.</p>
    <Links>
      <a href="https://www.mohanpednekar.com/projects/tens/" target="_blank" rel="noopener noreferrer">Project website</a>
      <a href={`${SITE_URL}support`} target="_blank" rel="noopener noreferrer">Get help</a>
    </Links>
    {canTip && (
      <Support>
        <p>Like TENS? Leave an optional tip. It doesn’t unlock anything.</p>
        <PurchaseAction kind="support" />
      </Support>
    )}
  </Section>
)

export default AboutSection
