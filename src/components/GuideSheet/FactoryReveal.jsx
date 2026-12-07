import styled from 'styled-components'
import Button from 'components/Button'
import { Card, Footer, Hero, Layout, Lead, Status, Tile, Title } from './ChapterLayout'
import { BITS_PER_BYTE, INTRO_BITS_PER_KILOBYTE_CONVERSION, INTRO_DISK_UNLOCK_CAPACITY } from 'game/layers'

const Chain = styled.section`
  display: grid;
  gap: 0.5625rem;
`

const ChainCard = styled(Card)`
  column-gap: 0.6875rem;
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr);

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
      <ChainCard>
        <Tile aria-hidden="true">🔥</Tile>
        <div><h3>Byte Foundry</h3><p>Your <strong>Data Stream</strong> makes bits and holds them in its own buffer.</p></div>
      </ChainCard>
      <Connector><span aria-hidden="true">↓</span>Automatic transfer</Connector>
      <ChainCard>
        <Tile aria-hidden="true">🔁</Tile>
        <div><h3>{startingBits} bits → 1 KB unit</h3><p>That’s the starting price. The game spends the bits for you. As the KB tier levels up, its price rises.</p></div>
      </ChainCard>
      <Connector><span aria-hidden="true">↓</span>Starts producing</Connector>
      <ChainCard>
        <Tile aria-hidden="true">🏭</Tile>
        <div><h3>Byte Factory</h3><p>KB units produce <strong>bits for the Factory balance</strong>, shown in Bytes as it grows. Tap Buy to spend that balance immediately.</p></div>
      </ChainCard>
    </Chain>
    <CapacityNote><strong>{unlockKiB} KiB unlocks the Factory.</strong> That’s Data Stream capacity. It isn’t the price of a KB unit.</CapacityNote>
    <Footer>
      <Button onClick={onAcknowledge} type="button" variant="primary">Open Byte Factory <span aria-hidden="true">→</span></Button>
      <small>You’ll see this intro only once.</small>
    </Footer>
  </Layout>
)

export default FactoryReveal
