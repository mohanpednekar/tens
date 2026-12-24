import ChallengeExitButton from 'components/ChallengeExitButton'
import { getActiveChallenge } from 'game/engine'
import { PURGE_THRESHOLD } from 'game/layers'
import { formatChallengeGoal, formatChallengeTime, getChallengeReadouts, getF1HelpTip } from 'game/challengeUi'
import { useId, useState } from 'react'
import styled from 'styled-components'

const Banner = styled.section`
  min-width: 0;
  --challenge-accent: ${p => p.theme.color.accent};
  padding: .12rem .72rem;
  background:
    linear-gradient(105deg, color-mix(in srgb, var(--challenge-accent) 11%, transparent), transparent 72%),
    ${p => p.theme.color.surfaceRaised};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.md};
  color: ${p => p.theme.color.text};
`

const TopRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: .6rem;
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
  color: ${p => p.theme.color.textMuted};
  flex: none;
`
const Clock = styled.span`
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  white-space: nowrap;
  color: ${p => p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.sm.size};
  font-variant-numeric: tabular-nums;
  svg { width: .9rem; height: .9rem; color: var(--challenge-accent); flex: none; }
`
const Readout = styled.p`
  margin: .15rem 0 .4rem;
  color: ${p => p.$warning ? p.theme.color.warn : p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`
const Help = styled.details`
  padding: 0 .5rem;
  margin-block: 0 .4rem;
  border-inline-start: 2px solid var(--challenge-accent);
  background: color-mix(in srgb, var(--challenge-accent) 9%, transparent);
  border-radius: .34rem;
  font-size: ${p => p.theme.type.scale.sm.size};
  line-height: 1.35;
  summary {
    cursor: pointer; min-height: 44px; display: flex; align-items: center; gap: .5rem; list-style: none;
    &:focus-visible { outline: 2px solid var(--challenge-accent); }
    &::-webkit-details-marker { display: none; }
  }
  strong { flex: none; font-family: ${p => p.theme.font.mono}; color: ${p => p.theme.color.accent}; }
  .help-arrow { margin-inline-start: auto; }
  &[open] .help-arrow { transform: rotate(180deg); }
  p { margin: 0 0 .5rem; }
`

const Details = styled.div`
  &:not([hidden]) { display: grid; }
  gap: .42rem;
  margin-top: .55rem;
  padding: .55rem 0;
  border-top: 1px solid ${p => p.theme.color.border};
  color: ${p => p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
  .challenge-exit { justify-self: end; }
  .challenge-exit > button { min-width: 44px; min-height: 44px; }
`
const RuleList = styled.ul`
  display: grid;
  gap: .38rem;
  margin: 0;
  padding: 0;
  list-style: none;
  li {
    border-inline-start: 2px solid color-mix(in srgb, var(--challenge-accent) 45%, transparent);
    padding-inline-start: .5rem;
    line-height: 1.4;
  }
`

const ClockIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="8" cy="8" r="5.75" /><path d="M8 4.7V8l2 1.4" />
  </svg>
)

const ChallengeBanner = ({ state, onExit, children }) => {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const challenge = getActiveChallenge(state)
  if (!challenge) return null
  const elapsed = formatChallengeTime(state.challenges.activeSeconds)
  const customGoal = challenge.goal !== PURGE_THRESHOLD ? formatChallengeGoal(challenge.goal) : null
  const writeLocked = challenge.effect === 'writeLock' && (state.challenges.run?.haltSeconds ?? 0) > 0
  const helpTip = getF1HelpTip(state)
  const readouts = challenge.effect === 'writeLock' && !writeLocked ? [] : getChallengeReadouts(state)
  return (
    <Banner aria-label="active challenge banner">
      <TopRow>
        <Title aria-expanded={expanded} aria-controls={detailsId} aria-label={`${challenge.id} ${challenge.codename} details`}
          onClick={() => setExpanded(open => !open)} type="button">
          <Code>{challenge.id}</Code>{challenge.codename}
          <Chevron aria-hidden="true">{expanded ? '▴' : '▾'}</Chevron>
        </Title>
        <Clock role="timer" aria-label="Elapsed time"><ClockIcon /> {elapsed}</Clock>
      </TopRow>
      {helpTip && <Help key={helpTip.cue}><summary aria-label={`F1 for help: ${helpTip.cue}`}><strong aria-hidden="true">F1?</strong><span>{helpTip.cue}</span><span className="help-arrow" aria-hidden="true">⌄</span></summary><p>{helpTip.detail}</p></Help>}
      {customGoal && <Readout>Purge target: <strong>{customGoal}</strong></Readout>}
      {readouts.map(line => <Readout key={line} $warning={writeLocked} aria-label={`challenge status: ${line}`}>{line}</Readout>)}
      {children}
      <Details id={detailsId} hidden={!expanded}>
        {expanded && <>
          <RuleList role="list" aria-label="Challenge rules">
            {challenge.rules.map(rule => <li key={rule}>{rule}</li>)}
          </RuleList>
          <div className="challenge-exit">
            <ChallengeExitButton challenge={challenge} hasPausedPurge={Boolean(state.challenges.pausedFactory)} onExit={onExit} />
          </div>
        </>}
      </Details>
    </Banner>
  )
}

export default ChallengeBanner
