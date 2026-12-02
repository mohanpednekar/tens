import { useId, useLayoutEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'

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

  &::backdrop {
    background: color-mix(in srgb, ${({ theme }) => theme.color.page} 68%, transparent);
  }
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
  font-size: ${({ theme }) => theme.type.scale.lg.size};
  margin: ${({ theme }) => theme.space.md} 0 ${({ theme }) => theme.space.xs};
  outline: none;
`

const Copy = styled.p`
  color: ${({ theme }) => theme.color.textMuted};
  line-height: 1.5;
  margin: 0;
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

const GuideSheet = ({ guide, onDismiss, onSkipAll }) => {
  const dialog = useRef(null)
  const heading = useRef(null)
  const titleId = useId()
  const copyId = useId()
  const [index, setIndex] = useState(0)
  const { title, body, icon } = guide.steps[index]
  const finalStep = index === guide.steps.length - 1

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

  useLayoutEffect(() => { heading.current.focus() }, [index])

  const handleKey = event => {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      onDismiss()
    }
    if (event.key !== 'Tab') return
    const buttons = Array.from(dialog.current.querySelectorAll('button:not(:disabled)'))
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

  return (
    <Sheet
      aria-describedby={copyId}
      aria-labelledby={titleId}
      aria-modal="true"
      data-guide-sheet
      onCancel={event => { event.preventDefault(); onDismiss() }}
      onKeyDown={handleKey}
      ref={dialog}
      role="dialog"
    >
      <Icon aria-hidden="true">{icon}</Icon>
      <Title id={titleId} ref={heading} tabIndex={-1}>{title}</Title>
      <Copy id={copyId}>{body}</Copy>
      {guide.steps.length > 1 && (
        <Dots aria-label={`Step ${index + 1} of ${guide.steps.length}`} role="img">
          {guide.steps.map((entry, stepIndex) => <Dot key={entry.title} $current={index === stepIndex} />)}
        </Dots>
      )}
      <Actions>
        <Button onClick={onDismiss} type="button" variant="ghost">Skip</Button>
        {onSkipAll && <Button onClick={onSkipAll} type="button" variant="ghost">Skip all guides</Button>}
        <Button
          onClick={finalStep ? onDismiss : () => setIndex(prev => prev + 1)}
          type="button"
          variant="primary"
        >
          {finalStep ? 'Got it' : 'Next'}
        </Button>
      </Actions>
    </Sheet>
  )
}

export default GuideSheet
