import { useId, useLayoutEffect, useRef, useState } from 'react'
import styled, { css } from 'styled-components'
import Button from 'components/Button'
import FactoryReveal from './FactoryReveal'
import OpeningScene from './OpeningScene'
import MechanicVisual from './MechanicVisual'
import { MECHANIC_VISUALS } from './visuals'

const Sheet = styled.dialog`
  background: ${({ theme }) => theme.color.surfaceRaised};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  color: ${({ theme }) => theme.color.text};
  inset: auto 0 calc(${({ theme }) => theme.space.md} + env(safe-area-inset-bottom));
  margin: 0 auto;
  max-height: min(34rem, calc(100dvh - 2rem - env(safe-area-inset-bottom) - env(safe-area-inset-top)));
  max-width: calc(100% - 2rem - env(safe-area-inset-left) - env(safe-area-inset-right));
  overflow: auto;
  overscroll-behavior: contain;
  padding: ${({ theme }) => theme.space.lg};
  width: 27rem;

  ${({ $full, $chapter, theme }) => $full && css`
    background: ${$chapter ? theme.color.page : `radial-gradient(ellipse at 50% 0%, ${theme.color.surfaceRaised}, ${theme.color.page} 72%)`};
    border: 0;
    border-radius: 0;
    box-sizing: border-box;
    height: 100dvh;
    inset: 0;
    margin: 0;
    max-height: none;
    max-width: none;
    padding: 0;
    width: 100%;

    &[open] { display: flex; }
  `}

  ${({ $factoryChain }) => $factoryChain && css`
    box-sizing: border-box;
    height: fit-content;
    inset: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
    margin: auto;
  `}

  &::backdrop {
    background: color-mix(in srgb, ${({ theme }) => theme.color.page} 68%, transparent);
  }
`

const FullScene = styled.div`
  margin: auto;
  max-width: 36rem;
  padding: calc(clamp(1.5rem, 6vh, 4rem) + env(safe-area-inset-top))
    calc(1.25rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom))
    calc(1.25rem + env(safe-area-inset-left));
  width: 100%;
`

const SceneLabel = styled.div`
  color: ${({ theme }) => theme.color.textMuted};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  margin-bottom: 1rem;
  text-transform: uppercase;
`

const Terminal = styled.p`
  background: ${({ theme }) => theme.color.surfaceSunken};
  border-inline-start: 2px solid ${({ theme }) => theme.color.accent};
  color: ${({ theme }) => theme.color.text};
  font: 0.85rem/1.6 ${({ theme }) => theme.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  padding: 0.55rem 0.8rem;
  white-space: pre-line;
`

const SceneCopy = styled.div`
  display: grid;
  gap: 0.75rem;
`

const Icon = styled.span`
  align-items: center;
  background: ${({ theme }) => theme.color.surfaceSunken};
  border-radius: ${({ theme }) => theme.radius.md};
  display: inline-flex;
  font-size: ${({ theme }) => theme.type.scale.lg.size};
  height: 2.5rem;
  justify-content: center;
  width: 2.5rem;
`

const Title = styled.h2`
  font-family: ${({ theme }) => theme.font.display};
  font-size: ${({ $full, theme }) => $full ? 'clamp(1.65rem, 6vw, 2.7rem)' : theme.type.scale.lg.size};
  margin: ${({ theme }) => theme.space.md} 0 ${({ theme }) => theme.space.xs};
  outline: none;
`

const Copy = styled.p`
  color: ${({ theme }) => theme.color.textMuted};
  line-height: 1.5;
  margin: 0;
`

const ScreenReaderCopy = styled.p`
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`

const Dots = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space.xs};
  margin-top: ${({ theme }) => theme.space.md};
`

const Dot = styled.span`
  background: ${({ theme, $current }) => $current ? theme.color.accent : theme.color.border};
  border-radius: ${({ theme }) => theme.radius.pill};
  height: 0.375rem;
  width: ${({ $current }) => $current ? '1rem' : '0.375rem'};
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.xs};
  margin-top: ${({ theme }) => theme.space.md};

  > button:last-child {
    margin-inline-start: auto;
  }
`

const GuideSheet = ({ guide, factoryPurchase, initialIndex = 0, onAcknowledge, onAdvance }) => {
  const dialog = useRef(null)
  const heading = useRef(null)
  const titleId = useId()
  const copyId = useId()
  const [index, setIndex] = useState(initialIndex)
  const { title, body, icon, openingFinale } = guide.steps[index]
  const chapter = Boolean(guide.firstRunOnly || openingFinale)
  const factoryChain = guide.layout === 'factoryChain'
  const full = guide.presentation === 'full' && !factoryChain
  const finalStep = index === guide.steps.length - 1
  const visual = MECHANIC_VISUALS[guide.id]?.[index]

  useLayoutEffect(() => {
    const sheet = dialog.current
    const returnFocus = document.activeElement
    if (typeof sheet.showModal === 'function') sheet.showModal()
    else sheet.setAttribute('open', '')
    return () => {
      if (typeof sheet.close === 'function') sheet.close()
      else sheet.removeAttribute('open')
      if (returnFocus?.isConnected &&
        (sheet.contains(document.activeElement) || document.activeElement === document.body)) returnFocus.focus()
    }
  }, [])

  useLayoutEffect(() => {
    dialog.current.scrollTop = 0
    heading.current.focus()
  }, [index])

  const handleKey = event => {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
    }
    if (event.key !== 'Tab') return
    const buttons = Array.from(dialog.current.querySelectorAll('button:not(:disabled)'))
      .filter(button => button.getClientRects().length > 0)
    const first = buttons[0]
    const last = buttons.at(-1)
    if (event.shiftKey && (document.activeElement === first || document.activeElement === heading.current)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const advance = () => {
    const next = index + 1
    setIndex(next)
    onAdvance?.(next)
  }

  const contents = !factoryChain && !chapter && (
    <>
      {full && <SceneLabel>TENS / Field guide</SceneLabel>}
      <Icon aria-hidden="true">{icon}</Icon>
      <Title $full={full} id={titleId} ref={heading} tabIndex={-1}>{title}</Title>
      {visual ? (
        <>
          <ScreenReaderCopy id={copyId}>{body}</ScreenReaderCopy>
          <MechanicVisual key={index} rows={visual} />
        </>
      ) : full ? (
        <SceneCopy id={copyId}>
          {body.split('\n\n').map((paragraph, i) =>
            paragraph.includes('\n') ? <Terminal key={i}>{paragraph}</Terminal> : <Copy key={i}>{paragraph}</Copy>)}
        </SceneCopy>
      ) : <Copy id={copyId}>{body}</Copy>}
      {guide.steps.length > 1 && (
        <Dots aria-label={`Step ${index + 1} of ${guide.steps.length}`} role="img">
          {guide.steps.map((entry, stepIndex) => <Dot key={entry.title} $current={index === stepIndex} />)}
        </Dots>
      )}
      <Actions>
        <Button onClick={finalStep ? onAcknowledge : advance} type="button" variant="primary">
          {finalStep ? guide.finishLabel ?? 'Got it' : 'Next'}
        </Button>
      </Actions>
    </>
  )

  return (
    <Sheet
      $chapter={chapter}
      $factoryChain={factoryChain}
      $full={full}
      aria-describedby={copyId}
      aria-labelledby={titleId}
      aria-modal="true"
      data-guide-sheet
      data-guide-presentation={full ? 'full' : 'sheet'}
      onCancel={event => event.preventDefault()}
      onKeyDown={handleKey}
      ref={dialog}
      role="dialog"
    >
      {factoryChain ? <FactoryReveal copyId={copyId} heading={heading} onAcknowledge={onAcknowledge} purchase={factoryPurchase} title={title} titleId={titleId} />
        : chapter ? <OpeningScene {...{ body, copyId, heading, icon, index, openingFinale, title, titleId }}
          finishLabel={guide.finishLabel} onAction={finalStep ? onAcknowledge : advance} total={guide.steps.length} />
          : full ? <FullScene>{contents}</FullScene> : contents}
    </Sheet>
  )
}

export default GuideSheet
