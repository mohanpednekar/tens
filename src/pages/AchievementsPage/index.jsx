import { useState } from 'react'
import StatCard from 'components/StatCard'
import { isAchievementConditionMet, getAchievementGroupStars, getAchievementProductionMultiplier, getAchievementProgress, getAchievementReward, getAchievementShortRequirement, getAchievementShortReward, getAchievementStars, getCompletedAchievementGroups, isAchievementEarned, isAchievementRevealed } from 'game/engine'
import { ACHIEVEMENT_DEFINITIONS, ACHIEVEMENT_GROUPS, ACHIEVEMENT_SERIES_BY_MEMBER } from 'game/layers'
import styled, { useTheme } from 'styled-components'

// Achievements screen (page id 'achievements') — a pure renderer of the registry in `game/layers`
// plus the earned set in state. Reachable from AppNav → Progress while ACHIEVEMENTS_FEATURE is on,
// including during the Foundry gate. Secret achievements read "???" until earned; spoiler ones (not yet
// `isAchievementRevealed`) show their name only — no requirement, reward or progress; platform-dependent
// ones this platform cannot earn are hidden (none registered yet — no platform probe exists, so the
// flag is honoured by hiding them all).

const RootDiv = styled.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`

// One line: title left, stars and their production bonus right; the star bar spans the width below.
const Header = styled.header`
  color: ${props => props.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  h1 {
    margin: 0;
    font-family: ${props => props.theme.font.display};
    font-size: 1.5rem;
  }
`

const HeaderLine = styled.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  justify-content: space-between;
`

const StarSummary = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.9rem;
`

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`

const Group = styled(StatCard)`
  gap: 0.4rem;
`

const GroupHeading = styled.h2`
  align-items: center;
  color: ${props => props.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`

// Only the name toggles a disclosure (convention); no link styling.
const NameButton = styled.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  letter-spacing: inherit;
  padding: 0;
  text-align: left;
  text-transform: inherit;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

const Row = styled.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.4rem 0;

  & + & {
    border-top: 1px solid ${props => props.theme.color.border};
  }
`

const Text = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${props => (props.$earned ? 1 : 0.8)};
`

const Detail = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.82em;
`

const Level = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`

// The series as flat segments: one per level (earned in the good colour, next in the accent, later muted). Collapsed,
// a short strip sits at the right of the title line; expanded, the bar spans the full row width under it.
const COMPACT_SEGMENT_PX = count => (count > 5 ? 10 : 14)
const Segments = styled.span`
  align-self: ${props => (props.$compact ? 'center' : 'stretch')};
  display: ${props => (props.$compact ? 'inline-grid' : 'grid')};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${props => props.$count}, ${props => (props.$compact ? `${COMPACT_SEGMENT_PX(props.$count)}px` : 'minmax(0, 1fr)')});
  margin: ${props => (props.$compact ? '0' : '0.3rem 0 0.15rem')};
`

const HeadingEnd = styled.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`

const Segment = styled.span`
  background: ${props => (props.$state === 'earned' ? props.theme.color.good : props.$state === 'next' ? props.theme.color.accent : props.theme.color.surfaceSunken)};
  border-radius: 3px;
  height: 6px;
`

const SeriesHeader = styled.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`


const UpNextItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`

const UpNextTitle = styled.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`

const ProgressTrack = styled.span`
  background: ${props => props.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
  overflow: hidden;

  &::after {
    background: ${props => props.theme.color[props.$tone ?? 'accent']};
    content: '';
    display: block;
    height: 100%;
    width: ${props => props.$percent}%;
  }
`

const Badge = styled.span`
  color: ${props => props.$color};
  font-size: 0.82em;
  white-space: nowrap;
`

// "x/y" for an unearned achievement's requirement; full once earned; null for one-shot events.
const formatProgress = (state, def, earned) => {
  const progress = getAchievementProgress(state, def.condition)
  if (!progress) return null
  const current = earned ? progress.target : Math.min(Math.floor(progress.current), progress.target)
  return `${current}/${progress.target}`
}

// Collapses ordered steps of one series into a single entry (at the position of its first step).
const buildEntries = members => {
  const entries = []
  const bySeries = {}
  members.forEach(def => {
    const series = ACHIEVEMENT_SERIES_BY_MEMBER[def.id]
    if (!series) { entries.push({ key: def.id, def }); return }
    if (!bySeries[series.id]) {
      bySeries[series.id] = { key: series.id, name: series.name, levels: [] }
      entries.push(bySeries[series.id])
    }
    bySeries[series.id].levels.push(def)
  })
  return entries
}

// Up next: the revealed, unearned achievements closest to done (partial progress toward a multi-step target), most complete first.
const UP_NEXT_COUNT = 3
const getUpNext = (state, members) => members
  .filter(def => !def.secret && !isAchievementEarned(state, def.id) && isAchievementRevealed(state, def))
  .map(def => ({ def, progress: getAchievementProgress(state, def.condition) }))
  .filter(({ progress }) => progress && progress.target > 1 && progress.current > 0)
  .map(({ def, progress }) => ({ def, current: Math.min(Math.floor(progress.current), progress.target), target: progress.target }))
  .sort((a, b) => b.current / b.target - a.current / a.target)
  .slice(0, UP_NEXT_COUNT)

// Earned single achievements without a reward have nothing more to say, so they fold into one line.
const isCondensed = (state, entry) => !entry.levels && isAchievementEarned(state, entry.def.id) && !getAchievementReward(entry.def)

const SeriesSegments = ({ entry, state, compact }) => {
  const next = entry.levels.find(def => !isAchievementEarned(state, def.id))
  const reached = entry.levels.filter(def => isAchievementEarned(state, def.id)).length
  return (
    <Segments $compact={compact} $count={entry.levels.length} aria-label={`${entry.name} levels ${reached} of ${entry.levels.length}`} role="img">
      {entry.levels.map(def => (
        <Segment $state={isAchievementEarned(state, def.id) ? 'earned' : def === next ? 'next' : 'later'} key={def.id} />
      ))}
    </Segments>
  )
}

const AchievementsPage = ({ game }) => {
  const { state } = game
  // Groups start collapsed; each row's description is its own disclosure.
  const [openGroups, setOpenGroups] = useState({})
  const [openRows, setOpenRows] = useState({})
  const toggle = (setter, id) => setter(prev => ({ ...prev, [id]: !prev[id] }))
  const theme = useTheme()
  const completed = new Set(getCompletedAchievementGroups(state))
  const groups = ACHIEVEMENT_GROUPS.map(group => ({
    ...group,
    // Platform-dependent achievements are hidden — no platform can earn them yet.
    members: ACHIEVEMENT_DEFINITIONS.filter(def => def.group === group.id && !def.platformDependent),
  })).filter(group => group.members.length > 0)
    // Spoilers: a group whose layer is not reached yet (and none of its achievements is revealed or earned) is not listed at all — not even its name,
    // its achievement names or its share of the star total.
    .filter(group => !group.reveal || isAchievementConditionMet(state, group.reveal) || group.members.some(def => isAchievementRevealed(state, def)))

  const upNext = getUpNext(state, groups.flatMap(group => group.members))
  const totalStars = getAchievementStars(state)
  const bonusStars = groups.reduce((sum, group) => sum + getAchievementGroupStars(state, group.id).bonus, 0)
  const maxStars = groups.reduce((sum, group) => sum + getAchievementGroupStars(state, group.id).total, 0)

  return (
    <RootDiv>
      <Header>
        <HeaderLine>
          <h1>Achievements</h1>
          <StarSummary>
            <span aria-label={`total stars ${totalStars} of ${maxStars}${bonusStars > 0 ? `, including ${bonusStars} bonus` : ''}`}>{totalStars}/{maxStars} stars</span>
            {' · '}
            <span aria-label="star production bonus">+{Math.round((getAchievementProductionMultiplier(state) - 1) * 100)}%</span>
          </StarSummary>
        </HeaderLine>
        <ProgressTrack $percent={maxStars > 0 ? Math.round((totalStars / maxStars) * 100) : 0} $tone="warn" aria-hidden="true" />
      </Header>

      {upNext.length > 0 && (
        <Group aria-label="up next">
          <GroupHeading as="h2">Up next</GroupHeading>
          {upNext.map(({ def, current, target }) => (
            <UpNextItem aria-label={`${def.name} up next ${current} of ${target}`} key={def.id}>
              <UpNextTitle><strong>{def.name}</strong><Badge $color={theme.color.textMuted}>{current}/{target}</Badge></UpNextTitle>
              <ProgressTrack $percent={Math.round((current / target) * 100)} />
              <Detail>{getAchievementShortRequirement(def)}{getAchievementShortReward(def) ? ` · ${getAchievementShortReward(def)}` : ''}</Detail>
            </UpNextItem>
          ))}
        </Group>
      )}

      <List aria-label="achievements page">
        {groups.map(group => {
          const earnedCount = group.members.filter(def => isAchievementEarned(state, def.id)).length
          const isComplete = completed.has(group.id)
          const stars = getAchievementGroupStars(state, group.id)
          const entries = buildEntries(group.members)
          // A group that is one series (e.g. Level power) merges with it: the heading toggles the series' levels.
          const merged = entries.length === 1 && entries[0].levels ? entries[0] : null
          const open = merged ? !!openRows[merged.key] : !!openGroups[group.id]
          // The group's latest earned witty name (definition order) rides beside its heading.
          const latest = [...group.members].reverse().find(def => isAchievementEarned(state, def.id))
          const subtitle = latest && (merged || !open) ? ` · ${latest.name}` : ''
          return (
            <Group aria-label={`${group.name} achievement group`} key={group.id}>
              <GroupHeading>
                <NameButton
                  style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                  aria-expanded={open}
                  aria-label={`${group.name}${subtitle} group toggle`}
                  onClick={() => (merged ? toggle(setOpenRows, merged.key) : toggle(setOpenGroups, group.id))}
                  type="button"
                >
                  {open ? '▾' : '▸'} {group.name}{subtitle}
                </NameButton>
                <HeadingEnd>
                {merged && !open && <SeriesSegments compact entry={merged} state={state} />}
                <Badge
                  $color={isComplete ? theme.color.good : theme.color.textMuted}
                  aria-label={`${group.name} ${earnedCount} of ${group.members.length} earned${isComplete ? ', group complete' : ''}`}
                >
                  {earnedCount}/{group.members.length}{isComplete && stars.bonus > 0 ? ` · +${stars.bonus} star${stars.bonus === 1 ? '' : 's'}` : ''}
                </Badge>
                </HeadingEnd>
              </GroupHeading>
              {(merged || openGroups[group.id]) && [
                ...entries.filter(entry => !isCondensed(state, entry)),
                ...(entries.some(entry => isCondensed(state, entry)) ? [{ key: 'condensed', condensed: entries.filter(entry => isCondensed(state, entry)).map(entry => entry.def) }] : []),
              ].map(entry => {
                if (entry.condensed) {
                  // Finished achievements with no reward fold into one line; each name still opens its requirement.
                  return (
                    <Row aria-label={`${group.name} finished achievements`} key={entry.key} style={{ alignItems: 'flex-start' }}>
                      <Text $earned style={{ flex: 1 }}>
                        <span>
                          {entry.condensed.map((def, i) => (
                            <span key={def.id}>
                              {i > 0 && <Detail> · </Detail>}
                              <NameButton aria-expanded={!!openRows[def.id]} aria-label={`${def.name} details`} onClick={() => toggle(setOpenRows, def.id)} type="button">
                                <Detail as="span" style={{ fontSize: 'inherit' }}>{def.name}</Detail>
                              </NameButton>
                            </span>
                          ))}
                        </span>
                        {entry.condensed.filter(def => openRows[def.id]).map(def => <Detail key={def.id}>{def.name}: {def.trigger}</Detail>)}
                      </Text>
                      <Badge $color={theme.color.good}>done</Badge>
                    </Row>
                  )
                }
                if (entry.levels) {
                  const reached = entry.levels.filter(def => isAchievementEarned(state, def.id)).length
                  const total = entry.levels.length
                  const done = reached === total
                  const next = entry.levels.find(def => !isAchievementEarned(state, def.id))
                  const nextRevealed = isAchievementRevealed(state, next)
                  // The row's title is a witty achievement name: the latest earned level's, else the first level's.
                  const titleDef = [...entry.levels].reverse().find(def => isAchievementEarned(state, def.id)) ?? entry.levels[0]
                  // A merged group's heading shows the latest earned name only, so its Next line always names the next step.
                  const nextName = next && (merged || next !== titleDef) ? `${next.name} · ` : ''
                  // Levels still behind the spoiler gate are listed by name only — never their requirement or reward.
                  const revealedLevels = entry.levels.filter(def => isAchievementRevealed(state, def))
                  // One identical bonus on every level (e.g. Level power) is stated once, not per level.
                  const sharedBonus = revealedLevels.length > 0 && entry.levels.every(def => def.bonus === entry.levels[0].bonus) ? entry.levels[0].bonus : null
                  // Long series (> 4 levels, e.g. First purchase) list one short line per level instead of repeating full text.
                  const compact = entry.levels.length > 4
                  // Compact lines carry only the short reward, so each distinct short → full explanation is stated once.
                  const distinctRewards = [...new Map(revealedLevels.filter(def => def.shortBonus && def.bonus).map(def => [def.shortBonus, def.bonus]))]
                  return (
                    <Row aria-label={`${entry.name} achievement level ${reached} of ${total}`} key={entry.key} style={{ alignItems: 'flex-start', ...(merged ? { paddingTop: 0 } : null) }}>
                      <Text $earned={reached > 0} style={{ flex: 1 }}>
                        {!merged && <SeriesHeader>
                          <NameButton
                            aria-expanded={!!openRows[entry.key]}
                            aria-label={`${titleDef.name}, ${entry.name} details`}
                            onClick={() => toggle(setOpenRows, entry.key)}
                            type="button"
                          >
                            <strong>{titleDef.name}</strong>
                          </NameButton>
                          <HeadingEnd>
                            {!openRows[entry.key] && <SeriesSegments compact entry={entry} state={state} />}
                            {!done && <Badge $color={theme.color.textMuted}>{reached}/{total}</Badge>}
                          </HeadingEnd>
                        </SeriesHeader>}
                        {openRows[entry.key] && <SeriesSegments entry={entry} state={state} />}
                        {!openRows[entry.key] && next && !nextRevealed && (merged || next !== titleDef) && <Detail>Next: {next.name}</Detail>}
                        {!openRows[entry.key] && next && nextRevealed && <Detail>Next: {nextName}{getAchievementShortRequirement(next)}{formatProgress(state, next, false) ? ` (${formatProgress(state, next, false)})` : ''}</Detail>}
                        {!openRows[entry.key] && next && nextRevealed && getAchievementShortReward(next) && <Detail aria-label={`${entry.name} next reward`}>Reward: {getAchievementShortReward(next)}</Detail>}
                        {openRows[entry.key] && sharedBonus && <Detail>Reward each level: {sharedBonus}</Detail>}
                        {openRows[entry.key] && compact && !sharedBonus && distinctRewards.map(([short, full]) => <Detail key={short}>{short}: {full}</Detail>)}
                        {openRows[entry.key] && entry.levels.map((def, i) => {
                          const lvlEarned = isAchievementEarned(state, def.id)
                          if (!isAchievementRevealed(state, def)) {
                            return (
                              <Detail aria-label={`${entry.name} level ${i + 1} not yet revealed`} key={def.id}>
                                🔒 {i + 1}. {def.name}
                              </Detail>
                            )
                          }
                          const lvlProgress = formatProgress(state, def, lvlEarned)
                          if (compact) {
                            const shortReward = sharedBonus ? null : getAchievementShortReward(def)
                            return (
                              <Detail aria-label={`${entry.name} level ${i + 1} ${lvlEarned ? 'earned' : 'not yet earned'}`} key={def.id}>
                                {lvlEarned ? '✅' : '🔒'} {i + 1}. {def.name} · {getAchievementShortRequirement(def)}{lvlProgress && !lvlEarned ? ` (${lvlProgress})` : ''}{shortReward ? ` · ${shortReward}` : ''}
                              </Detail>
                            )
                          }
                          return (
                            <Level key={def.id}>
                              <Detail aria-label={`${entry.name} level ${i + 1} ${lvlEarned ? 'earned' : 'not yet earned'}`}>
                                {lvlEarned ? '✅' : '🔒'} {i + 1}. {def.name} · {getAchievementShortRequirement(def)}{lvlProgress && !lvlEarned ? ` (${lvlProgress})` : ''}
                              </Detail>
                              {!sharedBonus && getAchievementReward(def) && (
                                <Detail aria-label={`${entry.name} level ${i + 1} reward ${lvlEarned ? 'earned' : 'pending'}`}>
                                  {lvlEarned ? 'Reward earned' : 'Reward'}: {getAchievementReward(def)}
                                </Detail>
                              )}
                            </Level>
                          )
                        })}
                      </Text>
                    </Row>
                  )
                }
                const { def } = entry
                const earned = isAchievementEarned(state, def.id)
                const masked = def.secret && !earned
                // Spoiler: name shown, requirement/reward/progress hidden until revealed (unlike a secret, which hides the name too).
                const spoiler = !masked && !isAchievementRevealed(state, def)
                const progressText = masked || spoiler ? null : formatProgress(state, def, earned)
                const label = masked ? '???' : def.name
                return (
                  <Row aria-label={`${label} achievement ${earned ? 'earned' : 'not yet earned'}`} key={def.id}>
                    <Text $earned={earned}>
                      {masked || spoiler ? (
                        <strong>{label}</strong>
                      ) : (
                        <NameButton
                          aria-expanded={!!openRows[def.id]}
                          aria-label={`${def.name} details`}
                          onClick={() => toggle(setOpenRows, def.id)}
                          type="button"
                        >
                          <strong>{label}</strong>
                        </NameButton>
                      )}
                      {/* Revealed rows always say something: the requirement until earned, then the reward (the requirement when there is none). */}
                      {/* A title that already says it (selfExplanatory) skips the requirement line; a reward line still shows. */}
                      {!masked && !spoiler && !openRows[def.id] && earned && getAchievementShortReward(def) && (
                        <Detail aria-label={`${def.name} summary`}>Reward earned: {getAchievementShortReward(def)}</Detail>
                      )}
                      {!masked && !spoiler && openRows[def.id] && <Detail>{def.trigger}{def.progressLabel && progressText && !earned ? ` · ${def.progressLabel}: ${progressText}` : ''}</Detail>}
                      {!masked && !spoiler && openRows[def.id] && getAchievementReward(def) && (
                        <Detail aria-label={`${def.name} reward ${earned ? 'earned' : 'pending'}`}>
                          {earned ? 'Reward earned' : 'Reward'}: {getAchievementReward(def)}
                        </Detail>
                      )}
                    </Text>
                    {earned && <Badge $color={theme.color.good}>done</Badge>}
                    {!earned && !masked && !spoiler && !openRows[def.id] && (!def.selfExplanatory || progressText) && (
                      <Badge $color={theme.color.textMuted} aria-label={`${def.name} summary`} style={{ textAlign: 'right', whiteSpace: 'normal' }}>
                        {def.selfExplanatory ? progressText : `${getAchievementShortRequirement(def)}${progressText ? (def.progressLabel ? ` · ${def.progressLabel}: ${progressText}` : ` (${progressText})`) : ''}`}
                      </Badge>
                    )}
                  </Row>
                )
              })}
            </Group>
          )
        })}
      </List>
    </RootDiv>
  )
}

export default AchievementsPage
