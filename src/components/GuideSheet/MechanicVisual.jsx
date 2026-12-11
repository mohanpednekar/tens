import { useState } from 'react'
import styled, { keyframes } from 'styled-components'

const packet = keyframes`
  0% { inset-inline-start: 0; opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { inset-inline-start: calc(100% - 0.375rem); opacity: 0; }
`

const arrive = keyframes`
  0%, 100% { box-shadow: none; }
  25% { box-shadow: inset 0 0 0 1px var(--guide-signal); }
`

const fill = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(var(--guide-fill)); }
`

const Frame = styled.div`
  background: ${p => p.theme.color.surface};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.lg};
  margin-top: 0.75rem;
  overflow: hidden;
  padding: 0.5rem;
  --guide-signal: ${p => p.theme.color.accent};
`

const Toolbar = styled.div`
  display: flex;
  justify-content: flex-end;
`

const Replay = styled.button`
  background: none;
  border: 0;
  border-radius: ${p => p.theme.radius.md};
  color: ${p => p.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.75rem;
  min-height: 2.75rem;
  padding-inline: 0.625rem;
  &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; }
  @media (prefers-reduced-motion: reduce) { display: none; }
`

const Board = styled.div`
  display: grid;
  gap: 0.5rem;
`

const Row = styled.div`
  display: grid;
  gap: ${p => p.$choices ? '0.375rem' : 0};
  grid-template-columns: ${p => p.$choices
    ? `repeat(${p.$count}, minmax(0, 1fr))`
    : Array.from({ length: p.$count * 2 - 1 }, (_, i) => i % 2 ? 'clamp(0.75rem, 5vw, 2rem)' : 'minmax(0, 1fr)').join(' ')};
`

const Tile = styled.div`
  align-content: start;
  background: ${p => p.theme.color.surfaceSunken};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.md};
  display: grid;
  gap: 0.25rem;
  min-width: 0;
  overflow-wrap: anywhere;
  padding: 0.4375rem 0.375rem;
  text-align: center;

  > span:first-child { font-size: 1.125rem; line-height: 1.2; }
  strong { font-size: 0.75rem; line-height: 1.15; }
  small { color: ${p => p.theme.color.textMuted}; font-size: 0.6875rem; line-height: 1.25; }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${arrive} 0.55s ease-out var(--guide-beat) both;
  }
`

const Meter = styled.span`
  background: ${p => p.theme.color.surface};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.pill};
  display: block;
  height: 0.375rem;
  margin-top: 0.1875rem;
  overflow: hidden;

  &::before {
    background: var(--guide-signal);
    content: '';
    display: block;
    height: 100%;
    transform: scaleX(var(--guide-fill));
    transform-origin: left;
    [dir='rtl'] & { transform-origin: right; }
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before { animation: ${fill} 0.35s ease-out var(--guide-beat) both; }
  }
`

const Connector = styled.span`
  align-self: center;
  color: var(--guide-signal);
  position: relative;
  text-align: center;

  &::after {
    background: currentColor;
    border-radius: 0.0625rem;
    content: '';
    height: 0.375rem;
    inset-block-start: 35%;
    opacity: 0;
    position: absolute;
    width: 0.375rem;
  }
  @media (prefers-reduced-motion: no-preference) {
    &::after { animation: ${packet} 0.5s linear var(--guide-beat) both; }
  }
`

const STEP_MS = 630
const LINK_MS = 500

export default function MechanicVisual({ rows }) {
  const [run, setRun] = useState(0)
  return (
    <Frame data-mechanic-visual>
      <Toolbar>
        <Replay type="button" aria-label="Replay mechanic animation" onClick={() => setRun(value => value + 1)}>
          <span aria-hidden="true">↻ </span>Replay
        </Replay>
      </Toolbar>
      <Board aria-hidden="true" key={run}>
        {rows.map(({ nodes, choices }, rowIndex) => (
          <Row $choices={choices} $count={nodes.length} key={rowIndex}>
            {nodes.flatMap(({ icon, title, detail, fill: amount }, index) => {
              const arrival = 250 + rowIndex * 300 + (choices ? 0 : index * STEP_MS)
              const tile = (
                <Tile key={title} style={{ '--guide-beat': `${arrival}ms` }}>
                  <span>{icon}</span>
                  <strong>{title}</strong>
                  {detail && <small>{detail}</small>}
                  {amount != null && <Meter style={{ '--guide-fill': amount }} />}
                </Tile>
              )
              return index && !choices ? [
                <Connector key={`link-${title}`} style={{ '--guide-beat': `${arrival - LINK_MS}ms` }}>→</Connector>,
                tile,
              ] : [tile]
            })}
          </Row>
        ))}
      </Board>
    </Frame>
  )
}
