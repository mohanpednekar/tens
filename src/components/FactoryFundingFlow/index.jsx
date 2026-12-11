import { useId, useState } from 'react'
import styled, { keyframes } from 'styled-components'

const travel = keyframes`
  0% { inset-inline-start: 0; opacity: 0; }
  14% { opacity: 1; }
  85% { opacity: 1; }
  100% { inset-inline-start: calc(100% - 0.5625rem); opacity: 0; }
`

const level = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(var(--level-fill)); }
`

const disk = keyframes`
  0%, 12% { transform: scaleX(1); }
  40%, 63% { transform: scaleX(0); }
  100% { transform: scaleX(1); }
`

const cache = keyframes`
  from { transform: scaleX(0.75); }
  to { transform: scaleX(0.35); }
`

const Panel = styled.figure`
  background: ${p => p.theme.color.surface};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.lg};
  color: ${p => p.theme.color.text};
  margin: 0;
  padding: 0.75rem;
`

const Header = styled.figcaption`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  justify-content: space-between;
  margin-bottom: 0.1875rem;

  > span {
    font: 700 0.9375rem/1.15 ${p => p.theme.font.display};
  }
`

const Replay = styled.button`
  background: ${p => p.theme.color.surfaceSunken};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.md};
  color: ${p => p.theme.color.text};
  cursor: pointer;
  font: inherit;
  font-size: 0.75rem;
  min-height: 2.75rem;
  padding-inline: 0.625rem;
  &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; outline-offset: 2px; }

  @media (prefers-reduced-motion: reduce) { display: none; }
`

const Route = styled.div`
  --flow-color: ${p => p.$cache ? p.theme.color.accent : p.theme.color.good};

  & + & {
    border-top: 1px solid ${p => p.theme.color.border};
    margin-top: 0.625rem;
    padding-top: 0.625rem;
  }
`

const Nodes = styled.div`
  align-items: center;
  display: grid;
  gap: 0.4375rem;
  grid-template-columns: minmax(0, 1fr) minmax(1.5rem, 0.45fr) minmax(0, 1fr);
`

const Node = styled.div`
  background: ${p => p.theme.color.surfaceSunken};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.md};
  display: grid;
  gap: 0.375rem;
  min-width: 0;
  padding: 0.4375rem;

  strong {
    font-size: 0.75rem;
    line-height: 1.18;
  }
`

const Meter = styled.span`
  background: ${p => p.theme.color.surface};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.pill};
  display: block;
  height: 0.5rem;
  overflow: hidden;
  position: relative;

  &::before {
    background: var(--flow-color);
    border-radius: inherit;
    content: '';
    inset: 0;
    position: absolute;
    transform: scaleX(var(--level-fill));
    transform-origin: left;
    [dir='rtl'] & { transform-origin: right; }
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before {
      animation: ${p => p.$source ? (p.$cache ? cache : disk) : level}
        ${p => p.$source ? (p.$cache ? '1.1s' : '1.45s') : (p.$cache ? '1.65s' : '0.22s')}
        ${p => p.$cache && !p.$source ? 'steps(3, end)' : 'ease-out'}
        ${p => p.$cache ? '2.05s' : (p.$source ? '0.25s' : '1.02s')} both;
    }
  }
`

const Track = styled.span`
  align-items: center;
  color: var(--flow-color);
  display: flex;
  height: 1rem;
  position: relative;

  &::before { border-top: 1px dashed currentColor; content: ''; flex: 1; }
  &::after {
    background: currentColor;
    border-radius: 0.125rem;
    content: '';
    height: 0.4375rem;
    inset-inline-start: 0;
    opacity: 0;
    position: absolute;
    width: 0.5625rem;
  }

  @media (prefers-reduced-motion: no-preference) {
    &::after {
      animation: ${travel} ${p => p.$cache ? '0.55s linear 2.05s 3' : '0.72s ease-in-out 0.31s'} both;
    }
  }
`

const Arrow = styled.span`
  border-bottom: 1px solid currentColor;
  border-inline-end: 1px solid currentColor;
  height: 0.375rem;
  transform: rotate(-45deg);
  width: 0.375rem;

  [dir='rtl'] & { transform: rotate(45deg); }
`

const Rule = styled.p`
  color: ${p => p.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.4;
  && { margin: 0.375rem 0 0; }
`

const FlowRoute = ({ from, to, rule, fromIcon, toIcon, cacheRoute = false }) => (
  <Route $cache={cacheRoute} data-funding-route={cacheRoute ? 'cache' : 'disk'}>
    <Nodes>
      <Node>
        <strong><span aria-hidden="true">{fromIcon} </span>{from}</strong>
        <Meter aria-hidden="true" data-funding-source $source $cache={cacheRoute} style={{ '--level-fill': cacheRoute ? 0.35 : 1 }} />
      </Node>
      <Track aria-hidden="true" data-funding-track $cache={cacheRoute}><Arrow /></Track>
      <Node>
        <strong><span aria-hidden="true">{toIcon} </span>{to}</strong>
        <Meter aria-hidden="true" data-funding-destination $cache={cacheRoute} style={{ '--level-fill': cacheRoute ? 0.52 : 1 }} />
      </Node>
    </Nodes>
    <Rule>{rule}</Rule>
  </Route>
)

export default function FactoryFundingFlow() {
  const captionId = useId()
  const [run, setRun] = useState(0)

  return (
    <Panel aria-labelledby={captionId}>
      <Header>
        <span id={captionId}>Storage → Factory</span>
        <Replay aria-label="Replay Factory funding animation" onClick={() => setRun(value => value + 1)} type="button">
          <span aria-hidden="true">↻ </span>Replay
        </Replay>
      </Header>
      <div key={run}>
        <FlowRoute
          from="Full disk"
          fromIcon="💾"
          to="Level complete"
          toIcon="✓"
          rule="Completes the matching untouched level. The disk refills."
        />
        <FlowRoute
          cacheRoute
          from="Read Cache"
          fromIcon="▤"
          to="Level 1 units"
          toIcon="+"
          rule="No disk ready? Cache adds units to Level 1 as it can afford them."
        />
      </div>
    </Panel>
  )
}
