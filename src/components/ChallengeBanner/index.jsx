import ChallengeExitButton from 'components/ChallengeExitButton'
import { getActiveChallenge } from 'game/engine'
import { formatChallengeGoal, formatChallengeTime, getChallengeReadouts } from 'game/challengeUi'
import { useId, useState } from 'react'
import styled from 'styled-components'

const Banner = styled.section`
  min-width: 0;
  --challenge-accent: ${p => p.theme.color.accent};
  padding: .12rem .72rem .55rem;
  background:
    linear-gradient(105deg, color-mix(in srgb, var(--challenge-accent) 11%, transparent), transparent 72%),
    ${p => p.theme.color.surfaceRaised};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.md};
  color: ${p => p.theme.color.text};
`

const Title = styled.button`
  display: flex;
  align-items: center;
  gap: .5rem;
  width: 100%;
  min-height: 44px;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
  font: inherit;
  font-size: ${p => p.theme.type.scale.md.size};
  font-weight: 750;
  padding: 0;
  text-align: start;
  overflow-wrap: anywhere;
  &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; outline-offset: 2px; }
`
const Code = styled.span`
  display: grid;
  place-items: center;
  flex: none;
  min-width: 2.3rem;
  min-height: 1.9rem;
  padding-inline: .22rem;
  border: 1px solid color-mix(in srgb, var(--challenge-accent) 44%, transparent);
  border-radius: .34rem;
  color: ${p => p.theme.color.text};
  background:
    repeating-linear-gradient(90deg, transparent 0 4px, color-mix(in srgb, var(--challenge-accent) 42%, transparent) 4px 5px) bottom 3px center / 70% 2px no-repeat,
    color-mix(in srgb, var(--challenge-accent) 15%, transparent);
  font-family: ${p => p.theme.font.mono};
  font-size: ${p => p.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`
const Chevron = styled.span`
  margin-inline-start: auto;
  color: ${p => p.theme.color.textMuted};
  flex: none;
`
const Metrics = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  column-gap: .75rem;
  row-gap: .15rem;
  color: ${p => p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.sm.size};
  font-variant-numeric: tabular-nums;
  span { display: inline-flex; flex-wrap: wrap; align-items: center; gap: .25rem; }
  svg { width: .9rem; height: .9rem; color: var(--challenge-accent); flex: none; }
  strong { color: ${p => p.theme.color.text}; font-weight: 650; }
`
const Readout = styled.p`
  margin: .3rem 0 0;
  color: ${p => p.$warning ? p.theme.color.warn : p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`
const Details = styled.div`
  &:not([hidden]) { display: grid; }
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: .6rem;
  margin-top: .55rem;
  padding-top: .55rem;
  border-top: 1px solid ${p => p.theme.color.border};
  color: ${p => p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
  p { margin: 0; }
  p + p { margin-top: .3rem; }
  @media (max-width: 23rem) { grid-template-columns: 1fr; justify-items: start; }
`

const HudIcon = ({ type }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    {type === 'goal' ? <><circle cx="8" cy="8" r="4.6" /><path d="M8 1v3m0 8v3M1 8h3m8 0h3" /></>
      : <><circle cx="8" cy="8" r="5.75" /><path d="M8 4.7V8l2 1.4" /></>}
  </svg>
)

const ChallengeBanner = ({ state, onExit, children }) => {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const challenge = getActiveChallenge(state)
  if (!challenge) return null
  const elapsed = formatChallengeTime(state.challenges.activeSeconds)
  const goal = formatChallengeGoal(challenge.goal)
  const writeLocked = challenge.effect === 'writeLock' && (state.challenges.run?.haltSeconds ?? 0) > 0
  const readouts = challenge.effect === 'writeLock' && !writeLocked ? [] : getChallengeReadouts(state)
  return (
    <Banner aria-label="active challenge banner">
      <Title aria-expanded={expanded} aria-controls={detailsId} aria-label={`${challenge.id} ${challenge.codename} details`}
        onClick={() => setExpanded(open => !open)} type="button">
        <Code>{challenge.id}</Code>{challenge.codename}
        <Chevron aria-hidden="true">{expanded ? '▴' : '▾'}</Chevron>
      </Title>
      <Metrics>
        <span><HudIcon type="goal" /> Goal <strong>{goal}</strong></span>
        <span role="timer" aria-label="Elapsed time"><HudIcon type="clock" /> {elapsed}</span>
      </Metrics>
      {readouts.map(line => <Readout key={line} $warning={writeLocked} aria-label={`challenge status: ${line}`}>{line}</Readout>)}
      {children}
      <Details id={detailsId} hidden={!expanded}>
        {expanded && <>
          <div><p>{challenge.rule}</p>
            {state.challenges.pausedFactory && <p>Your main Purge resumes when you leave this run.</p>}
          </div>
          <ChallengeExitButton challenge={challenge} hasPausedPurge={Boolean(state.challenges.pausedFactory)} onExit={onExit} />
        </>}
      </Details>
    </Banner>
  )
}

export default ChallengeBanner
