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
  gap: 0.45rem;
  padding: 0.67rem 0.75rem;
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
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: 0.58rem;

  h2 { margin: 0.11rem 0 0; font: 700 1rem/1.18 ${props => props.theme.font.display}; }
`

const Emblem = styled.span`
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  align-self: center;
  border: 1px solid ${props => props.theme.color.borderStrong};
  border-radius: 0.42rem;
  color: var(--mission-accent);
  background: color-mix(in srgb, var(--mission-accent) 12%, ${props => props.theme.color.surface});
`

const Eyebrow = styled.span`
  display: block;
  color: ${props => props.theme.color.textMuted};
  font: 700 0.68rem/1.2 ${props => props.theme.font.mono};
  letter-spacing: 0.08em;
  text-transform: uppercase;
`

const Detail = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.81rem;
  line-height: 1.33;
`

const Progress = styled.div`
  display: grid;
  gap: 0.25rem;
`

const Readout = styled.div`
  font: 600 0.72rem/1.2 ${props => props.theme.font.mono};
`

const Track = styled.div`
  height: 0.46rem;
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
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  gap: 0.25rem 0.55rem;
  align-items: baseline;
  border-top: 1px dashed ${props => props.theme.color.borderStrong};
  margin: 0.04rem 0 0;
  padding-top: 0.38rem;
  color: ${props => props.theme.color.textMuted};
  font-size: 0.77rem;
  line-height: 1.25;

  dd { margin: 0; }
  dt {
    font: 700 0.66rem/1.2 ${props => props.theme.font.mono};
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
`

const Preview = ({ label, step }) => step && (
  <><dt>{label}</dt><dd>{step.title}{step.value && ` · ${step.value}`}</dd></>
)

const MissionCard = ({ mission, onContinue, continueLabel, onShown }) => {
  const id = useId()
  const missionId = mission?.id
  useEffect(() => { if (missionId) onShown?.(missionId) }, [missionId, onShown])
  if (!mission) return null
  const { now, next, later } = mission
  const score = now.progress
  const scoreText = score && `${formatAmount(score.current)} / ${formatAmount(score.target)} ${score.unit}`
  return (
    <Card aria-label="Current mission">
      <Header>
        <Emblem aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10 2 18 10 10 18 2 10Z M10 6.5 13.5 10 10 13.5 6.5 10Z" />
          </svg>
        </Emblem>
        <div>
          <Eyebrow>Mission · Now</Eyebrow>
          <h2 id={id}>{now.title}</h2>
        </div>
      </Header>
      {score && (
        <Progress>
          <Readout aria-hidden="true">{scoreText}</Readout>
          <Track
            role="progressbar" aria-label={score.label} aria-labelledby={score.label ? undefined : id}
            aria-valuemin={0} aria-valuemax={score.target}
            aria-valuenow={score.current} aria-valuetext={scoreText}
            style={{ '--mission-progress': `${100 * score.current / score.target}%` }}
          />
        </Progress>
      )}
      <Detail>{now.hint}</Detail>
      {now.tip && <Tip><span aria-hidden="true">⚡</span><span>{now.tip}</span></Tip>}
      {(next || later) && (
        <Route>
          <Preview label="Next" step={next} />
          <Preview label="Later" step={later} />
        </Route>
      )}
      {onContinue && <Button type="button" variant="primary" onClick={onContinue}>{now.action ?? continueLabel}</Button>}
    </Card>
  )
}

export default MissionCard
