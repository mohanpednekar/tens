import Button from 'components/Button'
import ChallengeExitButton from 'components/ChallengeExitButton'
import ConfirmDialog from 'components/ConfirmDialog'
import StatCard from 'components/StatCard'
import { formatChallengeGoal, formatChallengeTime, getChallengeBeneficiary, getChallengeTitle, getChallengeUnlockCondition, showF1Help } from 'game/challengeUi'
import { getActiveChallenge, getChallengeUnlockPurges, isChallengeCompleted, isChallengeUnlocked } from 'game/engine'
import { ACHIEVEMENTS_FEATURE, CHALLENGE_DEFINITIONS, LIVE_CHALLENGE_IDS, TIER_DEFINITIONS } from 'game/layers'
import { useState } from 'react'
import styled, { css } from 'styled-components'

const Legend = styled.p`
  color: ${props => props.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${props => props.theme.type.scale.xs.size};
  gap: ${props => props.theme.space.md};
  justify-content: center;
  margin: ${props => props.theme.space.xs} 0 ${props => props.theme.space.sm};
`

const ChallengeGuide = styled.details`
  margin-block: 0 .48rem;
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.md};
  background: ${p => p.theme.color.surfaceRaised};
  color: ${p => p.theme.color.text};
  font-size: ${p => p.theme.type.scale.sm.size};

  summary {
    display: flex;
    align-items: center;
    gap: .48rem;
    min-height: 44px;
    padding-inline: .62rem;
    cursor: pointer;
    list-style: none;
    font-weight: 700;
    border-radius: inherit;
    &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; outline-offset: 2px; }
    &::-webkit-details-marker { display: none; }
  }
  .guide-symbol { color: ${p => p.theme.color.accent}; flex: none; }
  .guide-arrow { margin-inline-start: auto; color: ${p => p.theme.color.textMuted}; }
  &[open] .guide-arrow { transform: rotate(180deg); }
  dl {
    margin: 0 .62rem;
    padding-block: .48rem .62rem;
    border-top: 1px solid ${p => p.theme.color.border};
    display: grid;
    gap: .42rem;
  }
  dt { font-weight: 700; }
  dd { margin: .1rem 0 0; color: ${p => p.theme.color.textMuted}; line-height: 1.4; }
`

const FactoryChallengeGuide = () => (
  <ChallengeGuide>
    <summary><span className="guide-symbol" aria-hidden="true">ⓘ</span>How challenges work
      <span className="guide-arrow" aria-hidden="true">⌄</span>
    </summary>
    <dl>
      <div><dt>Different rules</dt><dd>Play a separate Factory run with a twist, such as half-speed Kilobytes.</dd></div>
      <div><dt>Keep your run</dt><dd>Your main Factory pauses and picks up where you left off when you finish or exit.</dd></div>
      <div><dt>Unlock faster automation</dt><dd>Reach the target, then Purge. Your first clear unlocks speed upgrades for the automation shown under Reward.</dd></div>
    </dl>
  </ChallengeGuide>
)

// Five tiles per row: F1–F10 (tier autobuyers), F11–F20 (tier tickspeed), F21–F25 (global).
const TileGrid = styled.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`

const tileTone = {
  completed: css`
    background: color-mix(in srgb, ${props => props.theme.color.good} 14%, ${props => props.theme.color.surface});
    border-color: ${props => props.theme.color.good};
  `,
  available: css`
    border-color: ${props => props.theme.color.warn};
  `,
  active: css`
    background: color-mix(in srgb, ${props => props.theme.color.warn} 18%, ${props => props.theme.color.surface});
    border-color: ${props => props.theme.color.warn};
    border-width: 2px;
  `,
  locked: css``,
}

const statusColor = (theme, status) =>
  status === 'completed' ? theme.color.good : status === 'locked' ? theme.color.textFaint : theme.color.warn

const Tile = styled.button`
  align-items: center;
  aspect-ratio: 1.25;
  background: ${props => props.theme.color.surface};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.md};
  color: ${props => props.theme.color.text};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  font: inherit;
  gap: 1px;
  inline-size: 100%;
  justify-content: center;
  min-block-size: 2.75rem;
  min-width: 0;
  padding: 2px;
  ${props => tileTone[props.$status]}
  ${props => props.$selected && css`
    outline: 2px solid ${props.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

const TileId = styled.span`
  color: ${props => (props.$status === 'locked' ? props.theme.color.textFaint : props.theme.color.text)};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`

const TileStatus = styled.span`
  color: ${props => statusColor(props.theme, props.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

// The board stays compact; the selected challenge has room to explain the run.
const Panel = styled.section`
  background: color-mix(in srgb, ${p => p.theme.color.accent} 7%, ${p => p.theme.color.surface});
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.md};
  display: grid;
  gap: 0.55rem;
  margin-top: ${p => p.theme.space.lg};
  padding: clamp(0.65rem, 3vw, 1rem);
  min-width: 0;
  overflow-wrap: anywhere;
  & > :is(button, div:last-child button) { min-height: 44px; }
`

const DetailHeader = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
  h2 { font-size: 1.18em; line-height: 1.18; margin: 0; }
`

const DetailIcon = styled.span`
  display: grid;
  place-items: center;
  inline-size: 2.4em;
  block-size: 2.4em;
  border-radius: ${p => p.theme.radius.md};
  background: ${p => p.theme.color.surface};
  border: 1px solid ${p => p.theme.color.border};
  color: ${p => p.theme.color.accent};
`

const DetailStatus = styled.span`
  display: block;
  color: ${p => p.$status === 'locked' ? p.theme.color.textMuted : statusColor(p.theme, p.$status)};
  font-size: 0.74em;
  font-weight: 650;
`

const Rule = styled.p`
  margin: 0;
  color: ${p => p.theme.color.text};
  font-size: 0.9em;
  line-height: 1.4;
`

const DetailFacts = styled.div`
  display: grid;
  row-gap: 0.28rem;
  border-top: 1px solid ${p => p.theme.color.border};
  padding-top: 0.45rem;
`

const Meta = styled.div`
  color: ${p => p.theme.color.textMuted};
  display: grid;
  grid-template-columns: 1.25em minmax(0, 1fr);
  align-items: start;
  gap: 0.35rem;
  font-size: 0.85em;
`

const tierSymbolByName = Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.name, tier.symbol]))
const GLOBAL_GLYPH = { speedUp: '🌐', scaleUp: '⏩', restage: '🧬', overclock: '🚀', purge: '✦' }

// Short tile tag: tier symbol (⚙-prefixed for tickspeed challenges) or the automation's glyph.
export const getChallengeTag = def => {
  if (def.automation?.kind === 'global') return GLOBAL_GLYPH[def.automation.key] ?? def.target
  const tickspeed = def.target.startsWith('⚙ ')
  const name = tickspeed ? def.target.slice(2) : def.target
  return `${tickspeed ? '⚙' : ''}${tierSymbolByName[name] ?? name}`
}

const STATUS_WORD = { active: 'active', completed: 'completed', available: 'ready', locked: 'locked' }

export const getChallengeStatus = (state, def) => {
  if (getActiveChallenge(state)?.id === def.id) return 'active'
  if (isChallengeCompleted(state, def.id)) return 'completed'
  return 'available'
}

// Start/repeat confirm; the caller owns which challenge is pending.
export const ChallengeStartDialog = ({ def, state, onCancel, onConfirm }) => {
  if (!def) return null
  const repeat = isChallengeCompleted(state, def.id)
  const canEarnBrokenPencil = ACHIEVEMENTS_FEATURE.enabled && repeat &&
    Number.isFinite(state.challenges.bestSeconds?.[def.id]) && !state.achievements?.earned?.brokenPencil
  return (
    <ConfirmDialog
      confirmLabel={repeat ? 'Start repeat' : 'Start challenge'}
      onCancel={onCancel}
      onConfirm={onConfirm}
      open
      title={`Start ${getChallengeTitle(def)}?`}
    >
      <p>{def.rule}</p>
      <p>Goal: {formatChallengeGoal(def.goal)}, then Purge.</p>
      <p>Your current Purge pauses while you play and resumes when the challenge ends.{repeat ? ' Repeats award no PP.' : ''}</p>
      {canEarnBrokenPencil && <p>Win the repeat to earn Broken Pencil.</p>}
    </ConfirmDialog>
  )
}

// Challenges page (Factory challenges): a 5-column tile grid of every live challenge (registry order) plus one
// detail panel for the selected tile — rule text and the Start / Repeat / Exit control live there.
const ChallengesTab = ({ state, onStart, onExit }) => {
  const active = getActiveChallenge(state)
  const live = CHALLENGE_DEFINITIONS.filter(def => LIVE_CHALLENGE_IDS.has(def.id))
  const entries = live.map(def => {
    const unlocked = isChallengeUnlocked(state, def.id)
    return { def, unlocked, status: unlocked ? getChallengeStatus(state, def) : 'locked' }
  })
  const [selectedId, setSelectedId] = useState(null)
  const fallback = entries.find(entry => entry.status === 'active') ?? entries.find(entry => entry.status === 'available')
  const selected = entries.find(entry => entry.def.id === selectedId) ?? fallback
  const counts = entries.reduce((acc, entry) => ({ ...acc, [entry.status]: (acc[entry.status] ?? 0) + 1 }), {})

  const tileStatusText = ({ def, unlocked, status }) => {
    if (!unlocked) return `🔒 P${getChallengeUnlockPurges(def)}`
    if (status === 'active') return 'active'
    const best = state.challenges?.bestSeconds?.[def.id]
    if (status === 'completed') return best !== undefined ? `✓${formatChallengeTime(best).replace(' ', '')}` : '✓'
    return getChallengeTag(def)
  }

  return (
    <div aria-label="challenges firmware page">
      <StatCard>
        <FactoryChallengeGuide />
        <Legend aria-label="challenge counts">
          <TileStatus $status="completed">● done {counts.completed ?? 0}</TileStatus>
          <TileStatus $status="available">● ready {(counts.available ?? 0) + (counts.active ?? 0)}</TileStatus>
          <TileStatus $status="locked">● locked {counts.locked ?? 0}</TileStatus>
        </Legend>
        <TileGrid role="group" aria-label="factory challenge tiles">
          {entries.map(entry => {
            const { def, unlocked, status } = entry
            return (
              <Tile
                $selected={selected?.def.id === def.id}
                $status={status}
                aria-label={`${def.id} ${def.codename}, ${STATUS_WORD[status]}`}
                aria-pressed={selected?.def.id === def.id}
                key={def.id}
                onClick={() => setSelectedId(def.id)}
                title={unlocked ? getChallengeTitle(def) : `${getChallengeTitle(def)} · ${getChallengeUnlockCondition(def)}`}
                type="button"
              >
                <TileId $status={status}>{def.id}</TileId>
                <TileStatus $status={status}>{tileStatusText(entry)}</TileStatus>
              </Tile>
            )
          })}
        </TileGrid>
        {selected && (
          <Panel aria-label={`challenge ${selected.def.id}`}>
            <DetailHeader>
              <DetailIcon aria-hidden="true">{selected.unlocked ? '🏁' : '🔒'}</DetailIcon>
              <div>
                <DetailStatus $status={selected.status}>
                  {selected.unlocked ? { active: 'In progress', available: 'Ready to play', completed: 'Cleared' }[selected.status] :
                    getChallengeUnlockCondition(selected.def)}
                </DetailStatus>
                <h2>{getChallengeTitle(selected.def)}</h2>
                {selected.unlocked && showF1Help(state, selected.def.id) && <DetailStatus>Guided challenge</DetailStatus>}
              </div>
            </DetailHeader>
            {selected.unlocked && <Rule>{selected.def.rule}</Rule>}
            <DetailFacts>
              <Meta role="group" aria-label="Reward"><span aria-hidden="true">🎁</span>
                <span>{getChallengeBeneficiary(selected.def)} speed upgrades</span>
              </Meta>
              {selected.unlocked && <Meta role="group" aria-label="Goal"><span aria-hidden="true">◎</span>
                <span>{formatChallengeGoal(selected.def.goal)}, then Purge</span>
              </Meta>}
            </DetailFacts>
            {selected.unlocked && selected.status === 'active' && onExit && (
              <ChallengeExitButton challenge={selected.def} hasPausedPurge={Boolean(state.challenges?.pausedFactory)} onExit={onExit} />
            )}
            {selected.unlocked && selected.status !== 'active' && (
              <Button
                aria-label={`${selected.status === 'completed' ? 'Repeat' : 'Start'} challenge ${getChallengeTitle(selected.def)}${active ? ' (disabled: another challenge is active)' : ''}`}
                disabled={Boolean(active)}
                onClick={() => onStart(selected.def.id)}
                title={active ? `Finish or exit ${active.id} first` : 'Start this challenge'}
                type="button"
                variant="prestige"
              >
                {selected.status === 'completed' ? '↻ Repeat' : '🏁 Start'}
              </Button>
            )}
          </Panel>
        )}
      </StatCard>
    </div>
  )
}

export default ChallengesTab
