import { useEffect, useId, useRef, useState } from 'react'
import styled, { css, keyframes } from 'styled-components'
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

  ul { display: grid; gap: 0.2rem; margin: 0; padding: 0; list-style: none; }
  li + li { font-size: ${p => p.theme.type.scale.sm.size}; line-height: 1.3; }
  .label { color: ${p => p.theme.color.textMuted}; font-size: 0.78rem; letter-spacing: 0.06em; text-transform: uppercase; }
`
const warnOnce = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.68; }
`
const Remaining = styled.div`
  color: ${({ theme, $final }) => $final ? theme.color.warn : theme.color.textMuted};
  margin: 0.65rem 0 0;
  font-size: 0.8rem;
  text-align: ${p => p.$prestige ? 'center' : 'start'};
  p { margin: 0; }
  p + p { margin-top: 0.16rem; }
  ${p => p.$final && css`
    font-weight: 700;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${warnOnce} 560ms ease-in-out 1;
    }
  `}
`

function GainRows({ items }) {
  return <ul role="list" aria-label="Gain">{[items].flat().map(item => <li key={item}>{item}</li>)}</ul>
}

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
    {!prestige && <div className="gain"><dt><span className="symbol" aria-hidden="true">+</span><span>Gain</span></dt><dd><GainRows items={gain} /></dd></div>}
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
  const requestReset = ({ key, automated = false, showOnly = false, summaryOnly = false, run, ...tradeoffs }) => {
    if (pendingRef.current?.scope === scope) return
    const remaining = summaryOnly ? null : takeResetConfirmation(key, automated, undefined, { deferLast: true })
    if (remaining === null && (!summaryOnly || automated)) {
      if (!showOnly) run()
      return
    }
    const next = { scope, resetKey: key, run, remaining, summaryOnly, ...tradeoffs }
    pendingRef.current = next
    setPending(next)
  }

  const last = active?.remaining === 0
  const confirmingLast = last && active.confirmingLast
  const dialog = active && (
    <ConfirmDialog key={confirmingLast ? 'confirm-last' : 'review'} open title={active.title} ariaLabel={active.ariaLabel} confirmLabel={last && !confirmingLast ? 'Continue' : active.confirmLabel} onCancel={dismiss} dismissible={!active.summaryOnly}
      prestige={active.prestige} compactReset={!active.prestige} titleIcon={active.icon} subtitle={active.status}
      onConfirm={() => {
        if (pendingRef.current !== active) return
        if (last && !confirmingLast) {
          const next = { ...active, confirmingLast: true }
          pendingRef.current = next
          setPending(next)
          return
        }
        if (last) takeResetConfirmation(active.resetKey, false)
        dismiss()
        active.run()
      }}>
      {confirmingLast ? <Remaining $prestige={active.prestige} $final>
        <p>You will never see this confirmation again.</p>
      </Remaining> : <>
        {active.prestige && <Reward>
          <span className="label">Gain</span>
          <div role="group" aria-label={active.rewardLabel ?? `${active.confirmLabel} reward`}><GainRows items={active.gain} /></div>
        </Reward>}
        <ResetTradeoffs {...active} />
        {!active.summaryOnly && <Remaining $prestige={active.prestige} $final={last}>
          <p>{active.remaining === 0 ? 'This is the last time you will see this confirmation.' :
            `You will see this confirmation only ${active.remaining} more ${active.remaining === 1 ? 'time' : 'times'}.`}</p>
          <p>Please read carefully</p>
        </Remaining>}
      </>}
    </ConfirmDialog>
  )

  return { requestReset, dialog }
}
