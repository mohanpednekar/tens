import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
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
`
const Reward = styled.div`
  padding: 0.6rem;
  margin-bottom: 0.55rem;
  color: ${({ theme }) => theme.color.good};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 0.7rem;
  background: ${({ theme }) => theme.color.surfaceSunken};
  font-weight: 700;
  font-size: 1.25rem;
  overflow-wrap: anywhere;

  .label { display: block; font-size: 0.8rem; margin-bottom: 0.15rem; }
`
const Remaining = styled.p`
  color: ${({ theme }) => theme.color.textMuted};
  margin: 0.65rem 0 0;
  font-size: 0.8rem;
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
      onConfirm={() => {
        if (pendingRef.current !== active) return
        dismiss()
        active.run()
      }}>
      {active.status && <h3>{active.status}</h3>}
      {active.hero && <Reward>
        <span className="label">Gain</span>
        {active.icon && <span aria-hidden="true">{active.icon} </span>}
        <strong role="group" aria-label={active.rewardLabel}>{active.gain}</strong>
      </Reward>}
      <Tradeoffs>
        {!active.hero && <div><dt data-tone="gain">Gain</dt><dd>{active.gain}</dd></div>}
        <div><dt data-tone="lose">Lose</dt><dd>{active.lose}</dd></div>
        <div><dt>Keep</dt><dd>{active.keep}</dd></div>
      </Tradeoffs>
      <Remaining>{active.remaining === 0 ? 'Last time this confirmation is shown.' :
        `${active.remaining} more confirmation${active.remaining === 1 ? '' : 's'} after this one.`}</Remaining>
    </ConfirmDialog>
  )

  return { requestReset, dialog }
}
