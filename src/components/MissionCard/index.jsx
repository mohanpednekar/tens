import { useId } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'
import { formatAmount } from 'game/engine'

const Card = styled.section`
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  display: grid;
  gap: 0.32rem;
  padding: 0.65rem 0.8rem;
  border: 1px solid ${props => props.theme.color.border};
  border-inline-start: 3px solid ${props => props.theme.color.accent};
  border-radius: 0.65rem;
  background: ${props => props.theme.color.surface};
  color: ${props => props.theme.color.text};
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;

  p { margin: 0; }
`

const Header = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.12rem 0.7rem;

  h2 { margin: 0; font-size: 1rem; }
`

const Label = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.78rem;
  font-weight: 600;
`

const Detail = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.84rem;
`

const Track = styled.div`
  height: 0.2rem;
  border-radius: 999px;
  background: ${props => props.theme.color.borderStrong};
  overflow: hidden;

  &::before {
    content: '';
    display: block;
    width: var(--mission-progress);
    height: 100%;
    background: ${props => props.theme.color.accent};
  }
`

const Preview = ({ label, step }) => step && (
  <Detail><Label>{label}:</Label> {step.title}{step.value && ` · ${step.value}`}</Detail>
)

const MissionCard = ({ mission, onContinue, continueLabel }) => {
  const id = useId()
  if (!mission) return null
  const { now, next, later } = mission
  const score = now.progress
  const scoreText = score && `${formatAmount(score.current)} / ${formatAmount(score.target)} ${score.unit}`
  return (
    <Card aria-label="Current mission">
      <Label>Mission · Now</Label>
      <Header>
        <h2 id={id}>{now.title}</h2>
        {scoreText && <Label aria-hidden="true">{scoreText}</Label>}
      </Header>
      {score && (
        <Track
          role="progressbar" aria-labelledby={id} aria-valuemin={0} aria-valuemax={score.target}
          aria-valuenow={score.current} aria-valuetext={scoreText}
          style={{ '--mission-progress': `${100 * score.current / score.target}%` }}
        />
      )}
      <Detail>{now.hint}</Detail>
      <Preview label="Next" step={next} />
      <Preview label="Later" step={later} />
      {onContinue && <Button type="button" variant="primary" onClick={onContinue}>{now.action ?? continueLabel}</Button>}
    </Card>
  )
}

export default MissionCard
