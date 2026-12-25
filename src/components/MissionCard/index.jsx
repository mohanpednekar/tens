import { useEffect, useId } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'
import { formatAmount } from 'game/engine'

const Card = styled.section`
  --mission-accent: ${props => props.theme.color.accent};
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  display: grid;
  gap: 0.3rem;
  padding: 0.48rem 0.65rem;
  border: 1px solid ${props => props.theme.color.borderStrong};
  border-radius: 0.65rem;
  background: ${props => props.theme.color.surface};
  background:
    linear-gradient(112deg, color-mix(in srgb, var(--mission-accent) 13%, transparent), transparent 65%),
    ${props => props.theme.color.surface};
  color: ${props => props.theme.color.text};
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;

  p { margin: 0; }
`

const Header = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 0.42rem;

  h2 { margin: 0; font: 700 0.93rem/1.2 ${props => props.theme.font.display}; }
`

const Emblem = styled.span`
  display: grid;
  place-items: center;
  width: 1.25em;
  height: 1.25em;
  align-self: center;
  color: var(--mission-accent);

`

const Detail = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.81rem;
  line-height: 1.33;
`

const Readout = styled.span`
  white-space: nowrap;
  font: 600 0.72rem/1.2 ${props => props.theme.font.mono};
`

const Track = styled.div`
  height: 0.34rem;
  border-radius: 0.12rem;
  background: ${props => props.theme.color.borderStrong};
  overflow: hidden;
  /* Ten visible segments; the actual fill stays continuous and exact. */
  mask-image: repeating-linear-gradient(to right, #000 0 calc(10% - 2px), transparent calc(10% - 2px) 10%);

  &::before {
    content: '';
    display: block;
    width: var(--mission-progress);
    height: 100%;
    background: var(--mission-accent);
  }
`

const Tip = styled(Detail)`
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
`

const Route = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem 0.8rem;
  margin: 0;
  color: ${props => props.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.25;

  > div { display: flex; gap: 0.3rem; align-items: baseline; min-width: 0; }
  dd { margin: 0; min-width: 0; }
  dt {
    flex: none;
    font: 700 0.66rem/1.2 ${props => props.theme.font.mono};
    text-transform: uppercase;
  }
`

const Preview = ({ label, step }) => step && (
  <div><dt>{label}</dt><dd>{step.title}{step.value && ` · ${step.value}`}</dd></div>
)

const MissionCard = ({ mission, onContinue, continueLabel, onShown }) => {
  const id = useId()
  const missionId = mission?.id
  useEffect(() => { if (missionId) onShown?.(missionId) }, [missionId, onShown])
  if (!mission) return null
  const { now, next, later } = mission
  const score = now.progress
  const current = score ? Math.max(0, Math.min(score.current, score.target)) : 0
  const count = score && `${formatAmount(current)} / ${formatAmount(score.target)}`
  const scoreText = score && `${count} ${score.unit}`
  const distinct = step => step && step.title !== now.title && step.title !== now.action
  const showNext = distinct(next)
  const showLater = distinct(later) && (!showNext || next.title !== later.title || next.value !== later.value)
  return (
    <Card aria-label="Current mission">
      <Header>
        <Emblem aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10 2 18 10 10 18 2 10Z M10 6.5 13.5 10 10 13.5 6.5 10Z" />
          </svg>
        </Emblem>
        <h2 id={id}>{now.title}</h2>
        {score && <Readout aria-hidden="true">{count}</Readout>}
      </Header>
      {score && (
        <Track
          role="progressbar" aria-label={score.label} aria-labelledby={score.label ? undefined : id}
          aria-valuemin={0} aria-valuemax={score.target}
          aria-valuenow={current} aria-valuetext={scoreText}
          style={{ '--mission-progress': `${score.target > 0 ? 100 * current / score.target : 0}%` }}
        />
      )}
      {now.hint && now.hint !== now.title && <Detail>{now.hint}</Detail>}
      {now.tip && <Tip><span aria-hidden="true">📶</span><span>{now.tip}</span></Tip>}
      {(showNext || showLater) && (
        <Route>
          {showNext && <Preview label="Next" step={next} />}
          {showLater && <Preview label="Later" step={later} />}
        </Route>
      )}
      {onContinue && <Button type="button" variant="primary" onClick={onContinue}>{now.action ?? continueLabel}</Button>}
    </Card>
  )
}

export default MissionCard
