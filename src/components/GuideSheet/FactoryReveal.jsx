import styled from 'styled-components'
import Button from 'components/Button'
import FactoryFundingFlow from 'components/FactoryFundingFlow'
import { Card, Footer, Hero, Layout, Lead, Status, Title } from './ChapterLayout'
import { BITS_PER_BYTE, INTRO_BITS_PER_KILOBYTE_CONVERSION, INTRO_DISK_UNLOCK_CAPACITY } from 'game/layers'

const CompactHero = styled(Hero)`
  margin-block: 1rem 0.75rem;
`

const Intro = styled(Card)`
  color: ${p => p.theme.color.textMuted};
  font-size: 0.8125rem;
  line-height: 1.45;
  margin-block-end: 0.625rem;

  strong { color: ${p => p.theme.color.text}; }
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
    <CompactHero>
      <Title id={titleId} ref={heading} tabIndex={-1}>{title}</Title>
      <Lead id={copyId}>Factory units earn bits for the Factory balance.</Lead>
    </CompactHero>
    <Intro>
      🔥 <strong>Data Stream → first KB unit:</strong> {startingBits} bits, transferred automatically.
      Tap Buy to spend the Factory balance instantly.
    </Intro>
    <FactoryFundingFlow />
    <CapacityNote><strong>{unlockKiB} KiB unlocks the Factory.</strong> That’s Data Stream capacity. It isn’t the price of a KB unit.</CapacityNote>
    <Footer>
      <Button onClick={onAcknowledge} type="button" variant="primary">Open Byte Factory <span aria-hidden="true">→</span></Button>
      <small>You’ll see this intro only once.</small>
    </Footer>
  </Layout>
)

export default FactoryReveal
