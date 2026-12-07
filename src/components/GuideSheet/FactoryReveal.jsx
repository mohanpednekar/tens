import styled from 'styled-components'
import Button from 'components/Button'
import { BITS_PER_BYTE, INTRO_BITS_PER_KILOBYTE_CONVERSION, INTRO_DISK_UNLOCK_CAPACITY } from 'game/layers'

const Layout = styled.div`
  display: flex;
  flex-direction: column;
  font-variant-numeric: tabular-nums;
  margin-inline: auto;
  max-width: 29rem;
  min-height: 100%;
  padding: calc(1.5rem + env(safe-area-inset-top))
    calc(1.1875rem + env(safe-area-inset-right))
    calc(1.25rem + env(safe-area-inset-bottom))
    calc(1.1875rem + env(safe-area-inset-left));
  width: 100%;
`

const Status = styled.span`
  align-items: center;
  align-self: flex-start;
  background: color-mix(in srgb, ${({ theme }) => theme.color.good} 10%, ${({ theme }) => theme.color.surface});
  border: 1px solid color-mix(in srgb, ${({ theme }) => theme.color.good} 30%, ${({ theme }) => theme.color.border});
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.color.good};
  display: inline-flex;
  font-size: 0.625rem;
  font-weight: 700;
  gap: 0.4375rem;
  letter-spacing: 0.12em;
  padding: 0.3125rem 0.6875rem;
  text-transform: uppercase;

  &::before {
    background: currentColor;
    border-radius: 50%;
    content: '';
    flex: 0 0 0.375rem;
    height: 0.375rem;
  }
`

const Hero = styled.header`
  margin-block: 1.75rem 1.375rem;
`

const Title = styled.h2`
  font: 700 clamp(1.875rem, 9.75vw, 2.375rem)/1.04 ${({ theme }) => theme.font.display};
  letter-spacing: -0.036em;
  margin: 0 0 0.75rem;
  outline: none;
`

const Lead = styled.p`
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
`

const Chain = styled.section`
  display: grid;
  gap: 0.5625rem;
`

const Card = styled.article`
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  column-gap: 0.6875rem;
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr);
  padding: 0.8125rem 0.75rem;

  h3 {
    font: 700 1.0625rem/1.2 ${({ theme }) => theme.font.display};
    margin: 0 0 0.1875rem;
  }

  p {
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 0.8125rem;
    line-height: 1.45;
    margin: 0;
  }

  strong { color: ${({ theme }) => theme.color.text}; }
`

const Tile = styled.span`
  background: ${({ theme }) => theme.color.surfaceSunken};
  border-radius: ${({ theme }) => theme.radius.md};
  display: grid;
  font-size: 1.1875rem;
  height: 2.375rem;
  place-items: center;
  width: 2.375rem;
`

const Connector = styled.div`
  align-items: center;
  color: ${({ theme }) => theme.color.accent};
  display: flex;
  font-size: 0.6875rem;
  font-weight: 700;
  gap: 0.625rem;
  padding-inline-start: 1.4375rem;
  text-transform: uppercase;

  span { font-size: 1rem; line-height: 1; }
`

const CapacityNote = styled.aside`
  background: ${({ theme }) => theme.color.surface};
  border-inline-start: 2px solid ${({ theme }) => theme.color.accent};
  border-radius: 0 ${({ theme }) => theme.radius.md} ${({ theme }) => theme.radius.md} 0;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.5;
  margin-top: 1.0625rem;
  padding: 0.6875rem 0.75rem;

  strong { color: ${({ theme }) => theme.color.text}; }
`

const Footer = styled.footer`
  margin-top: auto;
  padding-top: 1.1875rem;

  button { min-height: 2.9375rem; width: 100%; }
  small {
    color: ${({ theme }) => theme.color.textMuted};
    display: block;
    font-size: 0.625rem;
    margin-top: 0.4375rem;
    text-align: center;
  }
`

const format = value => value.toLocaleString('en-US')
const startingBits = format(INTRO_BITS_PER_KILOBYTE_CONVERSION)
const unlockKiB = format(INTRO_DISK_UNLOCK_CAPACITY / (BITS_PER_BYTE * 1024))

const FactoryReveal = ({ copyId, heading, onAcknowledge, title, titleId }) => (
  <Layout>
    <Status>Byte Factory unlocked</Status>
    <Hero>
      <Title id={titleId} ref={heading} tabIndex={-1}>{title}</Title>
      <Lead id={copyId}>Your first production chain starts here. The two screens do different jobs.</Lead>
    </Hero>
    <Chain aria-label="How data becomes Factory production">
      <Card>
        <Tile aria-hidden="true">🔥</Tile>
        <div><h3>Byte Foundry</h3><p>Your <strong>Data Stream</strong> makes bits and holds them in its own buffer.</p></div>
      </Card>
      <Connector><span aria-hidden="true">↓</span>Automatic transfer</Connector>
      <Card>
        <Tile aria-hidden="true">🔁</Tile>
        <div><h3>{startingBits} bits → 1 KB unit</h3><p>That’s the starting price. The game spends the bits for you. As the KB tier levels up, its price rises.</p></div>
      </Card>
      <Connector><span aria-hidden="true">↓</span>Starts producing</Connector>
      <Card>
        <Tile aria-hidden="true">🏭</Tile>
        <div><h3>Byte Factory</h3><p>KB units produce <strong>bits for the Factory balance</strong>, shown in Bytes as it grows. Spend that balance to build more units.</p></div>
      </Card>
    </Chain>
    <CapacityNote><strong>{unlockKiB} KiB unlocks the Factory.</strong> That’s Data Stream capacity. It isn’t the price of a KB unit.</CapacityNote>
    <Footer>
      <Button onClick={onAcknowledge} type="button" variant="primary">Open Byte Factory <span aria-hidden="true">→</span></Button>
      <small>You’ll see this intro only once.</small>
    </Footer>
  </Layout>
)

export default FactoryReveal
