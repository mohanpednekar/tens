import styled from 'styled-components'
import Button from 'components/Button'
import FactoryFundingFlow from 'components/FactoryFundingFlow'
import { Footer, Hero, Lead, Status, Title } from './ChapterLayout'

const Body = styled.div`
  display: grid;
  gap: 0.75rem;
`

const DiskStatus = styled(Status)`
  justify-self: start;
`

const CompactHero = styled(Hero)`
  margin: 0;
`

const CompactTitle = styled(Title)`
  font-size: clamp(1.375rem, 6.5vw, 1.875rem);
  margin-block-end: 0.375rem;
`

const HandoffActions = styled(Footer)`
  display: grid;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
`

const FactoryReveal = ({ copyId, heading, onAcknowledge, purchase, title, titleId }) => (
  <Body>
    <DiskStatus>First disk complete</DiskStatus>
    <CompactHero>
      <CompactTitle id={titleId} ref={heading} tabIndex={-1}>{title}</CompactTitle>
      <Lead id={copyId}>Your disk unlocked the Factory. KB units make Bytes for your next buy.</Lead>
    </CompactHero>
    <FactoryFundingFlow firstDisk />
    <HandoffActions>
      {purchase && (
        <Button disabled={!purchase.canBuy} onClick={purchase.onBuy} type="button" variant="primary">
          Buy 1 KB unit · {purchase.cost}
        </Button>
      )}
      <Button onClick={onAcknowledge} type="button" variant={purchase?.canBuy ? 'ghost' : 'primary'}>
        Open Byte Factory <span aria-hidden="true">→</span>
      </Button>
    </HandoffActions>
  </Body>
)

export default FactoryReveal
