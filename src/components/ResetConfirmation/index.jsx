import { useEffect, useRef, useState } from 'react'
import styled, { css } from 'styled-components'
import ConfirmDialog from 'components/ConfirmDialog'
import { takeResetConfirmation } from 'game/resetConfirmation'

const Tradeoffs = styled.dl`
  display: grid;
  gap: 0.35rem;
  margin: 0;
  text-align: start;

  > div {
    padding: 0.45rem 0.55rem;
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 0.55rem;
    background: ${({ theme }) => theme.color.surfaceSunken};
  }
  dt { font-weight: 700; }
  dt[data-tone="gain"] { color: ${({ theme }) => theme.color.good}; }
  dt[data-tone="lose"] { color: ${({ theme }) => theme.color.warn}; }
  dd { margin: 0.12rem 0 0; overflow-wrap: anywhere; }

  ${p => p.$prestige && css`
    border-top: 1px solid ${q => q.theme.color.border};
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 8em), 1fr));
    gap: 0;
    padding-top: ${q => q.theme.space.sm};
    text-align: center;

    > div {
      padding: 0.2rem 0.45rem;
      border: 0;
      background: none;
      border-radius: 0;
    }
    dt {
      color: ${q => q.theme.color.textMuted};
      font-size: ${q => q.theme.type.scale.xs.size};
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    dd { color: ${q => q.theme.color.text}; font-size: ${q => q.theme.type.scale.sm.size}; }
  `}
`
const Reward = styled.div`
  padding: 0.15rem 0;
  color: ${p => p.theme.color.warn};
  font-family: ${p => p.theme.font.display};
  font-size: ${p => p.theme.type.scale.lg.size};
  font-variant-numeric: ${p => p.theme.type.numeric};
  font-weight: 700;
  line-height: ${p => p.theme.type.scale.lg.lineHeight};
  text-align: center;
  overflow-wrap: anywhere;

  .label { display: block; color: ${p => p.theme.color.textMuted}; font-size: 0.78rem; letter-spacing: 0.06em; text-transform: uppercase; }
`
const Remaining = styled.p`
  color: ${({ theme }) => theme.color.textMuted};
  margin: 0.65rem 0 0;
  font-size: 0.8rem;
  text-align: ${p => p.$prestige ? 'center' : 'start'};
`

// Scope changes invalidate the action rather than applying a stale confirmation to a new run.
export function useResetConfirmation(scope) {
  const [pending, setPending] = useState(null)
  const pendingRef = useRef(null)
  const active = pending?.scope === scope ? pending : null
  const dismiss = () => { pendingRef.current = null; setPending(null) }
  useEffect(() => {
    if (pendingRef.current && pendingRef.current.scope !== scope) {
      pendingRef.current = null
      setPending(null)
    }
  }, [scope])
  const requestReset = ({ key, automated = false, showOnly = false, run, ...tradeoffs }) => {
    if (pendingRef.current?.scope === scope) return
    const remaining = takeResetConfirmation(key, automated)
    if (remaining === null) {
      if (!showOnly) run()
      return
    }
    const next = { scope, run, remaining, ...tradeoffs }
    pendingRef.current = next
    setPending(next)
  }

  const dialog = active && (
    <ConfirmDialog open title={active.title} ariaLabel={active.ariaLabel} confirmLabel={active.confirmLabel} onCancel={dismiss}
      prestige={active.prestige} titleIcon={active.icon} subtitle={active.status}
      onConfirm={() => {
        if (pendingRef.current !== active) return
        dismiss()
        active.run()
      }}>
      {active.prestige && <Reward>
        <span className="label">Gain</span>
        <strong role="group" aria-label={active.rewardLabel}>{active.gain}</strong>
      </Reward>}
      <Tradeoffs $prestige={active.prestige}>
        {!active.prestige && <div><dt data-tone="gain">Gain</dt><dd>{active.gain}</dd></div>}
        <div><dt data-tone="lose">Lose</dt><dd>{active.lose}</dd></div>
        <div><dt>Keep</dt><dd>{active.keep}</dd></div>
      </Tradeoffs>
      <Remaining $prestige={active.prestige}>{active.remaining === 0 ? 'Last time this confirmation is shown.' :
        `${active.remaining} more confirmation${active.remaining === 1 ? '' : 's'} after this one.`}</Remaining>
    </ConfirmDialog>
  )

  return { requestReset, dialog }
}
