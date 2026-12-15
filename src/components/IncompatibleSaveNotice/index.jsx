import Button from 'components/Button'
import StatCard from 'components/StatCard'
import { useModalFocus } from 'components/ConfirmDialog/useModalFocus'
import { useId, useRef } from 'react'
import styled from 'styled-components'

const Overlay = styled.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.82);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 960;
`

const Card = styled(StatCard)`
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.md};
  max-block-size: 100%;
  max-inline-size: 26rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
`

const Title = styled.h2`
  color: ${props => props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  margin: 0;
`

const Body = styled.p`
  color: ${props => props.theme.color.textMuted};
  margin: 0;
  text-align: left;
`

/** Blocking notice after an older save was cleared on load — single acknowledge action only. */
const IncompatibleSaveNotice = ({ onDismiss }) => {
  const modalRef = useRef(null)
  const titleRef = useRef(null)
  const titleId = useId()
  const descriptionId = useId()
  // There is nothing to cancel: the notice explains a decision already made when loading.
  useModalFocus({ active: true, modalRef, initialFocusRef: titleRef })

  return (
    <Overlay ref={modalRef} data-modal-viewport role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId} tabIndex={-1}>
      <Card $raised>
        <Title id={titleId} ref={titleRef} tabIndex={-1}>Progress not compatible</Title>
        <Body id={descriptionId}>
          This progress is from an older version of TENS and can no longer be loaded. It has been
          cleared so you can start fresh from the Byte Foundry.
        </Body>
        <Button
          type="button"
          variant="prestige"
          aria-label="Start fresh"
          onClick={onDismiss}
        >
          Start fresh
        </Button>
      </Card>
    </Overlay>
  )
}

export default IncompatibleSaveNotice
