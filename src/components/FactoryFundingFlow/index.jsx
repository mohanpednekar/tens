import { useId, useState } from 'react'
import styled, { keyframes } from 'styled-components'

// One clock for debits, moving packets and credits. Route times are illustrative, not game rates.
const RUN_MS = 5350
const DISK_FILL_MS = 800
const DISK_FULL_HOLD_MS = 500
const DISK_LEAVE_MS = DISK_FILL_MS + DISK_FULL_HOLD_MS
const DISK_PACKET = { leave: DISK_LEAVE_MS, arrive: DISK_LEAVE_MS + 730 }
const CACHE_PACKETS = [
  { leave: DISK_PACKET.arrive + 1020, arrive: DISK_PACKET.arrive + 1450 },
  { leave: DISK_PACKET.arrive + 1590, arrive: DISK_PACKET.arrive + 2020 },
  { leave: DISK_PACKET.arrive + 2160, arrive: DISK_PACKET.arrive + 2590 },
]

const at = ms => `${(ms / RUN_MS * 100).toFixed(6)}%`
const frame = (ms, style) => `${at(ms)} { ${style} }`
const meter = (ms, fill, smooth = false) =>
  frame(ms, `transform: scaleX(${fill});${smooth ? ' animation-timing-function: linear;' : ''}`)

const packetTravel = packets => keyframes`
  0%, 100% { inset-inline-start: 0; opacity: 0; }
  ${packets.map(({ leave, arrive }) => [
    frame(leave - 1, 'inset-inline-start: 0; opacity: 0;'),
    frame(leave, 'inset-inline-start: 0; opacity: 1;'),
    frame(arrive, 'inset-inline-start: calc(100% - 0.5625rem); opacity: 1;'),
    frame(arrive + 1, 'inset-inline-start: calc(100% - 0.5625rem); opacity: 0;'),
  ].join('\n')).join('\n')}
`

const diskTravel = packetTravel([DISK_PACKET])
const cacheTravel = packetTravel(CACHE_PACKETS)
const diskSource = keyframes`
  ${meter(0, 0, true)}
  ${meter(DISK_FILL_MS, 1)}
  ${meter(DISK_PACKET.leave, 0)}
  ${meter(DISK_PACKET.arrive + 250, 0, true)}
  ${meter(DISK_PACKET.arrive + 800, 1)}
  ${meter(RUN_MS, 1)}
`
const diskTarget = keyframes`
  ${meter(0, 0)}
  ${meter(DISK_PACKET.arrive, 1)}
  ${meter(RUN_MS, 1)}
`
const diskCheck = keyframes`
  0% { opacity: 0; }
  ${frame(DISK_PACKET.arrive, 'opacity: 1;')}
  100% { opacity: 1; }
`

const cacheSourceLevels = [0.75, 0.57, 0.40, 0.23]
const cacheTargetLevels = [0, 0.18, 0.35, 0.52]
const cacheMeter = (edge, fills) => keyframes`
  ${meter(0, fills[0])}
  ${CACHE_PACKETS.map((packet, i) => meter(packet[edge], fills[i + 1])).join('\n')}
  ${meter(RUN_MS, fills.at(-1))}
`
const cacheSource = cacheMeter('leave', cacheSourceLevels)
const cacheTarget = cacheMeter('arrive', cacheTargetLevels)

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
  --flow-delay: ${p => p.$firstDisk ? `-${DISK_FILL_MS}ms` : '0ms'};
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
      animation: ${p => p.$cache ? (p.$source ? cacheSource : cacheTarget) : (p.$source ? diskSource : diskTarget)}
        ${RUN_MS}ms steps(1, end) var(--flow-delay) both;
    }
  }
`

const Track = styled.span`
  align-items: center;
  color: var(--flow-color);
  display: flex;
  height: 1rem;
  margin-inline: -0.4375rem;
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
      animation: ${p => p.$cache ? cacheTravel : diskTravel} ${RUN_MS}ms linear var(--flow-delay) both;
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

const Check = styled.span`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${diskCheck} ${RUN_MS}ms steps(1, end) var(--flow-delay) both;
  }
`

const Rule = styled.p`
  color: ${p => p.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.4;
  && { margin: 0.375rem 0 0; }
`

const FlowRoute = ({ from, to, rule, fromIcon, firstDisk = false, cacheRoute = false }) => (
  <Route $firstDisk={firstDisk} $cache={cacheRoute} data-funding-route={cacheRoute ? 'cache' : 'disk'}>
    <Nodes>
      <Node>
        <strong><span aria-hidden="true">{fromIcon} </span>{from}</strong>
        <Meter aria-hidden="true" data-funding-source $source $cache={cacheRoute} style={{ '--level-fill': cacheRoute ? cacheSourceLevels.at(-1) : 1 }} />
      </Node>
      <Track aria-hidden="true" data-funding-track $cache={cacheRoute}><Arrow /></Track>
      <Node>
        <strong>{cacheRoute ? <span aria-hidden="true">+ </span> : <Check aria-hidden="true">✓ </Check>}{to}</strong>
        <Meter aria-hidden="true" data-funding-destination $cache={cacheRoute} style={{ '--level-fill': cacheRoute ? cacheTargetLevels.at(-1) : 1 }} />
      </Node>
    </Nodes>
    <Rule>{rule}</Rule>
  </Route>
)

export default function FactoryFundingFlow({ firstDisk = false }) {
  const captionId = useId()
  const [run, setRun] = useState(0)

  return (
    <Panel aria-labelledby={captionId}>
      <Header>
        <span id={captionId}>{firstDisk ? 'First disk → Byte Factory' : 'Storage → Factory'}</span>
        <Replay aria-label="Replay Factory funding animation" onClick={() => setRun(value => value + 1)} type="button">
          <span aria-hidden="true">↻ </span>Replay
        </Replay>
      </Header>
      <div key={run}>
        <FlowRoute
          firstDisk={firstDisk}
          from={firstDisk ? 'Completed disk' : 'Disk'}
          fromIcon="💾"
          to={firstDisk ? 'Byte Factory' : 'Matching level'}
          rule={firstDisk ? 'Full disks can build Factory levels automatically.' : 'Fills, completes the matching untouched level, then refills.'}
        />
        {!firstDisk && <FlowRoute
          cacheRoute
          from="Read Cache"
          fromIcon="▤"
          to="Level 1 units"
          rule="No disk ready? Cache adds units to Level 1 as it can afford them."
        />}
      </div>
    </Panel>
  )
}
