import { useState } from 'react'
import styled from 'styled-components'
import Button, { ButtonContent } from 'components/Button'
import DevControls, { DevSaveToggle } from 'pages/DevModePage/DevControls'

// Floating Dev Mode controls over every game screen (dev builds only: exported through
// virtual:tens-dev-page like DevModePage, so a store build never bundles it). Collapsed it is one
// small "🧪 Dev" button; open, it turns the dev save on or off and offers DevControls' one-tap
// buttons, so a tester stays on the real screen instead of going back and forth to the Dev Mode page.

const Dock = styled.div`
  inset-block-end: calc(${p => p.$bottomClearance ?? 'env(safe-area-inset-bottom)'} + 0.65rem);
  inset-inline-end: 0.65rem;
  position: fixed;
  z-index: 860;
`

const Panel = styled.div`
  background: ${props => props.theme.color.surface};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.md ?? '0.75rem'};
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  max-block-size: min(70vh, 34rem);
  overflow-y: auto;
  padding: 0.7rem;
  width: min(20rem, calc(100vw - 1.3rem));
`

const Header = styled.div`
  align-items: center;
  display: flex;
  gap: 0.4rem;
  justify-content: space-between;

  strong {
    color: ${props => props.theme.color.text};
    font-size: 0.9rem;
  }
`

const Footer = styled.div`
  display: flex;
  gap: 0.35rem;
  justify-content: flex-end;
`

const DevDock = ({ game, bottomClearance, onOpenDevPage }) => {
  const [open, setOpen] = useState(false)

  if (!open) {
    return (
      <Dock $bottomClearance={bottomClearance}>
        <Button aria-expanded={false} aria-label="open dev controls" onClick={() => setOpen(true)} type="button" variant={game.devModeActive ? 'primary' : 'neutral'}>
          <ButtonContent>{game.devModeActive ? '🧪 Dev save' : '🧪 Dev'}</ButtonContent>
        </Button>
      </Dock>
    )
  }

  return (
    <Dock $bottomClearance={bottomClearance}>
      <Panel aria-label="dev controls" role="region">
        <Header>
          <strong>🧪 Dev controls</strong>
          <Button aria-expanded aria-label="close dev controls" onClick={() => setOpen(false)} type="button" variant="neutral">
            <ButtonContent>✕</ButtonContent>
          </Button>
        </Header>
        <DevSaveToggle game={game} label="dev save" />
        <DevControls game={game} />
        {onOpenDevPage && (
          <Footer>
            <Button
              aria-label="open all dev tools"
              onClick={() => {
                setOpen(false)
                onOpenDevPage()
              }}
              type="button"
              variant="neutral"
            >
              <ButtonContent>All dev tools ›</ButtonContent>
            </Button>
          </Footer>
        )}
      </Panel>
    </Dock>
  )
}

export default DevDock
