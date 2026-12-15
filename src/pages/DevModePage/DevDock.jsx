import { useCallback, useRef, useState } from 'react'
import styled from 'styled-components'
import Button, { ButtonContent, ButtonLabel } from 'components/Button'
import { formatOfflineDuration } from 'game/engine'
import { DevSaveToggle } from './DevControls'
import { getDevDockContext } from './dockContext'

const Dock = styled.div`
  inset-block-end: calc(${p => p.$bottomClearance ?? 'env(safe-area-inset-bottom)'} + 0.65rem);
  inset-inline-end: calc(${p => p.$rightInset ?? '0px'} + 0.65rem);
  position: fixed;
  z-index: 860;
`

const Panel = styled.div`
  background: ${p => p.theme.color.surface};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.md ?? '0.75rem'};
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.3);
  display: grid;
  gap: 0.55rem;
  max-block-size: min(68vh, 28rem);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0.75rem;
  width: min(20rem, calc(100vw - 1.3rem));
`

const Header = styled.div`
  align-items: center;
  display: flex;
  gap: 0.4rem;
  justify-content: space-between;
  min-width: 0;
`

const HeaderText = styled.div`
  display: grid;
  gap: 0.12rem;
  strong { color: ${p => p.theme.color.text}; font-size: 1rem; }
`

const Eyebrow = styled.span`
  color: ${p => p.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
`

const SeedGrid = styled.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  & > :only-child { grid-column: 1 / -1; }
`

const DockButton = styled(Button)`
  min-block-size: 2.75rem;
  min-inline-size: 2.75rem;
`

const SeedButton = styled(DockButton)`
  min-inline-size: 0;
  white-space: normal;
`

const SeedLabel = styled(ButtonLabel)`
  display: grid;
  gap: 0.12rem;
  justify-items: center;
  overflow: visible;
  text-overflow: clip;
  white-space: normal;
  small { font-size: .69rem; font-weight: 400; }
`

const Caption = styled.p`
  color: ${p => p.theme.color.textMuted};
  font-size: 0.76rem;
  margin: 0;
`

const Footer = styled.div`
  border-top: 1px solid ${p => p.theme.color.border};
  display: flex;
  justify-content: flex-end;
  padding-top: 0.45rem;
`

const QuickSeeds = ({ game, actions, message, onBeforeSeed }) => {
  const [status, setStatus] = useState('')
  if (!game.devModeActive) return <Caption>Turn on the isolated save to use presets.</Caption>
  const run = item => {
    onBeforeSeed?.()
    if (item.seconds) {
      const result = game.skipDevTime(item.seconds)
      setStatus(result?.ok
        ? `Slept ${item.label.replace('Skip ', '')}: ${formatOfflineDuration(result.effectiveSeconds)} of progress.`
        : 'Nothing to catch up.')
      return
    }
    game.setDevState(state => item.done?.(state) ? state : item.apply(state))
    setStatus(item.success ?? `${item.label} · applied`)
  }
  const firstEnabled = actions.find(item => !item.done?.(game.state))?.id
  return (
    <>
      {actions.length > 0 && <SeedGrid role="group" aria-label="Quick presets">
        {actions.map(item => {
          const done = Boolean(item.done?.(game.state))
          return <SeedButton key={item.id} type="button" aria-label={`dev ${item.label.toLowerCase()}`}
            disabled={done} variant={item.id === firstEnabled ? 'primary' : 'neutral'} onClick={() => run(item)}>
            <SeedLabel>{item.label}{done ? <small>Ready ✓</small> : item.hint ? <small>{item.hint}</small> : null}</SeedLabel>
          </SeedButton>
        })}
      </SeedGrid>}
      <Caption role="status">{message ?? (status || (!actions.length ? 'No quick presets for this screen.' : ''))}</Caption>
    </>
  )
}

const DevDock = ({ game, bottomClearance, rightInset, page, firmwareTab, onBeforeSeed, onOpenDevPage }) => {
  const [open, setOpen] = useState(false)
  const returnFocus = useRef(false)
  const context = getDevDockContext(page, firmwareTab, game.state)
  const close = () => { returnFocus.current = true; setOpen(false) }
  const bindOpener = useCallback(node => {
    if (node && returnFocus.current) { returnFocus.current = false; node.focus() }
  }, [])
  const bindCloseButton = useCallback(node => { node?.focus() }, [])

  return (
    <Dock $bottomClearance={bottomClearance} $rightInset={rightInset}>
      {!open ? (
        <DockButton ref={bindOpener} aria-expanded={false} aria-label="open dev controls" onClick={() => setOpen(true)} type="button" variant={game.devModeActive ? 'primary' : 'neutral'}>
          <ButtonContent>{game.devModeActive ? '🧪 Dev save' : '🧪 Dev'}</ButtonContent>
        </DockButton>
      ) : (
        <Panel aria-label="dev controls" role="region" onKeyDown={event => {
          if (event.key === 'Escape' && !event.defaultPrevented) { event.stopPropagation(); close() }
        }}>
          <Header>
            <HeaderText><Eyebrow>🧪 Quick dev</Eyebrow><strong>{context.title}</strong></HeaderText>
            <DockButton ref={bindCloseButton} aria-label="close dev controls" onClick={close} type="button" variant="neutral">
              <ButtonContent>✕</ButtonContent>
            </DockButton>
          </Header>
          <DevSaveToggle game={game} label="dev save" />
          <QuickSeeds key={`${context.topic}:${game.devModeActive}`} game={game} actions={context.actions} message={context.message} onBeforeSeed={onBeforeSeed} />
          {onOpenDevPage && (
            <Footer><DockButton aria-label="open all dev tools" onClick={() => { setOpen(false); onOpenDevPage() }} type="button" variant="neutral">
              <ButtonContent>All dev tools ›</ButtonContent>
            </DockButton></Footer>
          )}
        </Panel>
      )}
    </Dock>
  )
}

export default DevDock
