import { useEffect, useId, useRef, useState } from 'react'
import styled, { css } from 'styled-components'
import ConfirmDialog from 'components/ConfirmDialog'
import { takeResetConfirmation } from 'game/resetConfirmation'

const Tradeoffs = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  margin: 0;
  text-align: start;

  > .gain { grid-column: 1 / -1; }
  dt { font-weight: 700; }
  .symbol { margin-inline-end: 0.35em; }
  .gain dt, .keep dt { color: ${({ theme }) => theme.color.good}; }
  .lose dt { color: ${({ theme }) => theme.color.warn}; }
  dd { margin: 0.25rem 0 0; overflow-wrap: anywhere; }
  ul { display: grid; gap: 0.28rem; margin: 0; padding: 0; list-style: none; }
  .note { grid-column: 1 / -1; color: ${({ theme }) => theme.color.textMuted}; }
  > .disclosure {
    grid-column: 1 / -1;
    padding: 0;
    border: 0;
    background: none;
    text-align: center;
  }
  .disclosure dt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

  ${p => !p.$prestige && css`
    row-gap: ${q => q.theme.space.sm};
    column-gap: ${q => q.theme.space.md};
    font-size: ${q => q.theme.type.scale.sm.size};

    .gain {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.2em 0.55em;
      padding: ${q => q.theme.space.xs} 0 ${q => q.theme.space.sm};
      border-bottom: 1px solid ${q => q.theme.color.border};
    }
    .gain dd { margin: 0; flex: 1 1 10em; }
    dd { color: ${q => q.theme.color.text}; }
    .note dd { color: inherit; }
  `}

  ${p => p.$prestige && css`
    border-top: 1px solid ${q => q.theme.color.border};
    column-gap: ${q => q.theme.space.sm};
    padding-top: ${q => q.theme.space.sm};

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
const TradeoffDisclosure = styled.button`
  grid-column: 1 / -1;
  justify-self: center;
  min-height: 44px;
  padding: 0 0.7rem;
  border: 0;
  border-radius: 0.4rem;
  background: transparent;
  color: ${p => p.theme.color.text};
  font: inherit;
  font-size: ${p => p.theme.type.scale.sm.size};
  text-decoration: underline;
  cursor: pointer;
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

function TradeoffColumn({ label, symbol, items, listId }) {
  return <div className={label.toLowerCase()}>
    <dt><span className="symbol" aria-hidden="true">{symbol}</span><span>{label}</span></dt>
    <dd><ul id={listId} role="list" aria-label={label}>{items.map(item => <li key={item}>{item}</li>)}</ul></dd>
  </div>
}

function ResetTradeoffs({ prestige, gain, keep, lose, keepExtra = [], loseExtra = [], note }) {
  const [expanded, setExpanded] = useState(false)
  const id = useId()
  const keepId = `${id}-keep`
  const loseId = `${id}-lose`
  const hasExtras = keepExtra.length > 0 || loseExtra.length > 0
  return <Tradeoffs $prestige={prestige}>
    {!prestige && <div className="gain"><dt><span className="symbol" aria-hidden="true">+</span><span>Gain</span></dt><dd>{gain}</dd></div>}
    <TradeoffColumn label="Keep" symbol="✓" listId={keepId} items={expanded ? [...keep, ...keepExtra] : keep} />
    <TradeoffColumn label="Lose" symbol="−" listId={loseId} items={expanded ? [...lose, ...loseExtra] : lose} />
    {note && <div className="note"><dt>Note</dt><dd>{note}</dd></div>}
    {hasExtras && <div className="disclosure"><dt className="sr-only">Additional tradeoffs</dt><dd>
      <TradeoffDisclosure type="button" aria-expanded={expanded} aria-controls={`${keepId} ${loseId}`}
        onClick={() => setExpanded(value => !value)}>
        {expanded ? 'Fewer details' : 'More details'}
      </TradeoffDisclosure>
    </dd></div>}
  </Tradeoffs>
}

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
      prestige={active.prestige} compactReset={!active.prestige} titleIcon={active.icon} subtitle={active.status}
      onConfirm={() => {
        if (pendingRef.current !== active) return
        dismiss()
        active.run()
      }}>
      {active.prestige && <Reward>
        <span className="label">Gain</span>
        <strong role="group" aria-label={active.rewardLabel}>{active.gain}</strong>
      </Reward>}
      <ResetTradeoffs {...active} />
      <Remaining $prestige={active.prestige}>{active.remaining === 0 ? 'Last time this confirmation is shown.' :
        `${active.remaining} more confirmation${active.remaining === 1 ? '' : 's'} after this one.`}</Remaining>
    </ConfirmDialog>
  )

  return { requestReset, dialog }
}
