import { useId, useState } from 'react'
import Button from 'components/Button'
import { formatRunSeconds } from 'game/stats'
import styled, { css } from 'styled-components'

// Body of the Stats page's Reset trends card: pick a soft reset, see its newest two groups run against run, then how
// each bigger reset changed the pace. Data: `getResetTrends` (game/stats.js).

const Picker = styled.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(${props => props.$count}, minmax(0, 1fr));
`

// Selected option: styling alone, no tick (segmented-choice convention).
const PickerButton = styled(Button)`
  align-items: center;
  display: flex;
  flex-direction: column;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  gap: 0.15rem;
  line-height: 1.2;
  min-height: 2.75rem;
  min-width: 0;
  padding: 0.3rem 0.15rem;
  white-space: normal;
  width: 100%;

  ${props => props.$selected && css`
    background: color-mix(in srgb, ${props.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`

const Panels = styled.div`
  align-items: start;
  display: grid;
  gap: 0.55rem;

  @container stats (min-width: 38rem) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`

const Panel = styled.div`
  background: ${props => props.theme.color.surfaceSunken};
  border-radius: ${props => props.theme.radius.sm};
  display: grid;
  gap: 0.5rem;
  min-width: 0;
  padding: 0.6rem;
`

const Summary = styled.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr)) auto;
  margin: 0;

  div { min-width: 0; }

  dt {
    align-items: center;
    color: ${props => props.theme.color.textMuted};
    display: flex;
    font-size: 0.75rem;
    gap: 0.3rem;
  }

  dd {
    font-family: ${props => props.theme.font.display};
    font-size: 1.05rem;
    font-weight: 600;
    margin: 0.15rem 0 0;
    overflow-wrap: anywhere;
  }
`

const Key = styled.span`
  border-top: 2px ${props => (props.$earlier ? 'dashed' : 'solid')} ${props => (props.$earlier ? props.theme.color.textMuted : props.theme.color.accent)};
  flex: none;
  width: 0.9rem;
`

const TREND_TONES = { faster: 'good', slower: 'warn' }
const TREND_MARKS = { faster: '▲ ', slower: '▼ ' }
const TREND_WORDS = { faster: ' faster', slower: ' slower' }

const RatioText = styled.span`
  color: ${props => props.theme.color[TREND_TONES[props.$trend] ?? 'text']};
  font-weight: 600;
  position: relative;
  white-space: nowrap;
`

const ScreenReaderOnly = styled.span`
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`

const Ratio = ({ value }) => (
  <RatioText $trend={value.trend}>
    {TREND_MARKS[value.trend] && <span aria-hidden="true">{TREND_MARKS[value.trend]}</span>}
    {value.text}
    {TREND_WORDS[value.trend] && <ScreenReaderOnly>{TREND_WORDS[value.trend]}</ScreenReaderOnly>}
  </RatioText>
)

const Chart = styled.svg`
  display: block;
  height: auto;
  overflow: visible;
  width: 100%;

  path { fill: none; stroke-width: 2px; vector-effect: non-scaling-stroke; }
  .axis { stroke: ${props => props.theme.color.border}; stroke-width: 1px; }
  .earlier { stroke: ${props => props.theme.color.textMuted}; stroke-dasharray: 5 4; }
  .latest { stroke: ${props => props.theme.color.accent}; }
  circle.earlier { fill: ${props => props.theme.color.surfaceSunken}; stroke-dasharray: none; stroke-width: 2; }
  circle.latest { fill: ${props => props.theme.color.accent}; stroke: none; }
`

const Axis = styled.div`
  color: ${props => props.theme.color.textMuted};
  display: flex;
  font-size: 0.75rem;
  justify-content: space-between;
`

const Caption = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.75rem;
`

const Scroller = styled.div`
  overflow-x: auto;
`

const Table = styled.table`
  border-collapse: collapse;
  font-size: 0.85rem;
  width: 100%;

  th, td { padding: 0.35rem 0.2rem; text-align: right; vertical-align: top; }
  th:first-child, td:first-child { text-align: left; }
  thead th { color: ${props => props.theme.color.textMuted}; font-size: 0.75rem; font-weight: 500; }
  tbody th { font-weight: 600; }
  td { white-space: nowrap; }
  tbody tr { border-top: 1px solid ${props => props.theme.color.border}; }
  small { color: ${props => props.theme.color.textMuted}; display: block; font-size: 0.75rem; font-weight: 400; }
`

const Bar = styled.span`
  background: ${props => props.theme.color.accent};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin: 0.25rem 0 0 auto;
  min-width: 2px;
`

const Disclosure = styled.button`
  background: none;
  border: 0;
  color: ${props => props.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  justify-self: start;
  min-height: 2.75rem;
  padding: 0.25rem 0;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

const CHART_WIDTH = 640
const CHART_HEIGHT = 170
const CHART_PADDING = 8

const RunChart = ({ series, label }) => {
  const points = series.flat()
  const numbers = points.map(([number]) => number)
  const first = Math.min(...numbers)
  const last = Math.max(...numbers)
  const slowest = Math.max(...points.map(([, seconds]) => seconds))
  const x = number => (last === first
    ? CHART_WIDTH / 2
    : CHART_PADDING + (number - first) / (last - first) * (CHART_WIDTH - CHART_PADDING * 2))
  const y = seconds => CHART_HEIGHT - CHART_PADDING - (slowest > 0 ? seconds / slowest : 0) * (CHART_HEIGHT - CHART_PADDING * 2)
  const line = runs => runs.map(([number, seconds], index) => `${index === 0 ? 'M' : 'L'}${x(number).toFixed(1)} ${y(seconds).toFixed(1)}`).join('')
  // The newest group is drawn last, on top.
  const layers = [['earlier', series[1]], ['latest', series[0]]]
  return (
    <div>
      <Axis aria-hidden="true"><span>{formatRunSeconds(slowest)}</span></Axis>
      <Chart aria-label={label} role="img" viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}>
        <path className="axis" d={`M0 ${CHART_HEIGHT - CHART_PADDING}H${CHART_WIDTH}`} />
        {layers.map(([name, runs]) => (
          <g key={name}>
            <path className={name} d={line(runs)} />
            {runs.map(([number, seconds]) => <circle className={name} cx={x(number)} cy={y(seconds)} key={number} r="6" />)}
          </g>
        ))}
      </Chart>
      <Axis aria-hidden="true"><span>#{first}</span>{last !== first && <span>#{last}</span>}</Axis>
    </div>
  )
}

const ResetTrends = ({ trends }) => {
  const [picked, setPicked] = useState(null)
  const [runsOpen, setRunsOpen] = useState(false)
  const runsId = useId()
  const view = trends.find(trend => trend.kind === picked) ?? trends[trends.length - 1]
  const { latest, groups, name, parent } = view
  const [newest, previous] = groups
  const hasPoints = latest.series.some(runs => runs.length > 0)
  const slowest = Math.max(0, ...groups.map(group => group.averageSeconds ?? 0))
  // Two groups can share a number across Purges, so the headings name the bigger reset too when they do.
  const title = group => (newest.label === previous?.label && group.within ? `${group.label}, ${group.within}` : group.label)

  return (
    <>
      <Picker $count={trends.length} aria-label="reset trends choice" role="group">
        {trends.map(trend => (
          <PickerButton $selected={trend.kind === view.kind} aria-label={`show ${trend.name} trends`} aria-pressed={trend.kind === view.kind}
            key={trend.kind} onClick={() => setPicked(trend.kind)} type="button" variant={trend.kind === view.kind ? 'prestige' : 'neutral'}>
            <span aria-hidden="true">{trend.icon}</span>
            <span>{trend.name}</span>
          </PickerButton>
        ))}
      </Picker>

      <Panels>
        <Panel>
          <Summary aria-label={`${name} comparison`}>
            <div>
              <dt><Key aria-hidden="true" />{title(newest)}</dt>
              <dd>{latest.average}</dd>
            </div>
            {previous && <>
              <div>
                <dt><Key $earlier aria-hidden="true" />{title(previous)}</dt>
                <dd>{latest.earlierAverage}</dd>
              </div>
              <div>
                <dt>Improvement</dt>
                <dd><Ratio value={latest.improvement} /></dd>
              </div>
            </>}
          </Summary>
          {latest.matched > 0 && <Caption>{latest.matched === 1 ? '1 matching run' : `${latest.matched} matching runs`}</Caption>}
          {hasPoints && <RunChart label={`Time per ${name}, by run`} series={latest.series} />}
          {latest.runs.length > 0 && <>
            <Disclosure aria-controls={runsId} aria-expanded={runsOpen} onClick={() => setRunsOpen(open => !open)} type="button">
              <span aria-hidden="true">{runsOpen ? '▾' : '▸'}</span> Run by run
            </Disclosure>
            <Scroller hidden={!runsOpen} id={runsId}>
              {runsOpen && (
                <Table aria-label={`${name} run by run`}>
                  <thead><tr><th scope="col">{name}</th><th scope="col">{title(newest)}</th>{previous && <><th scope="col">{title(previous)}</th><th scope="col">Improvement</th></>}</tr></thead>
                  <tbody>
                    {latest.runs.map(run => (
                      <tr key={run.number}><th scope="row">#{run.number}</th><td>{run.time}</td>{previous && <><td>{run.earlier}</td><td><Ratio value={run.improvement} /></td></>}</tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Scroller>
          </>}
        </Panel>
        <Panel>
          <Scroller>
            <Table aria-label={`${name} trend by ${parent}`}>
              <thead><tr><th scope="col">{parent}</th><th scope="col">Runs</th><th scope="col">Average</th><th scope="col">Improvement</th></tr></thead>
              <tbody>
                {groups.map(group => (
                  <tr key={group.id}>
                    <th scope="row">{group.shortLabel}{group.within && <small>{group.within}</small>}</th>
                    <td>{group.count}</td>
                    <td>
                      {group.average}
                      {group.averageSeconds !== null && slowest > 0 && <Bar aria-hidden="true" style={{ width: `${group.averageSeconds / slowest * 100}%` }} />}
                    </td>
                    <td><Ratio value={group.improvement} /></td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Scroller>
        </Panel>
      </Panels>
    </>
  )
}

export default ResetTrends
