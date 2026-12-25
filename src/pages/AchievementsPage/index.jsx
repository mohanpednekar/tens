import { Fragment, useLayoutEffect, useRef, useState } from 'react'
import StatCard from 'components/StatCard'
import { isAchievementConditionMet, getAchievementGroupStars, getAchievementProductionMultiplier, getAchievementProgress, getAchievementReward, getAchievementLongRequirement, getAchievementShortRequirement, getAchievementShortReward, getAchievementStars, getCompletedAchievementGroups, isAchievementEarned, isAchievementRevealed } from 'game/engine'
import { ACHIEVEMENT_DEFINITIONS, ACHIEVEMENT_GROUPS, ACHIEVEMENT_SERIES_BY_MEMBER } from 'game/layers'
import { MANUAL_SECTION_REVEALS } from 'game/manualReveals'
import PageHeader from 'components/PageHeader'
import Button from 'components/Button'
import { SidePanelItem, SidePanelLayout, useSidePanelWide } from 'components/SidePanel'
import { DARK_WEB_COLORS, withDarkWebMonospace } from 'theme/darkWeb'
import styled, { ThemeProvider, useTheme } from 'styled-components'

// Achievements screen (page id 'achievements') — a pure renderer of the registry in `game/layers`
// plus the earned set in state. Reachable from AppNav → Progress while ACHIEVEMENTS_FEATURE is on,
// including during the Foundry gate. Secret achievements read "???" until earned; spoiler ones (not yet
// `isAchievementRevealed`) show their name only — no requirement, reward or progress; platform-dependent
// ones this platform cannot earn are hidden (none registered yet — no platform probe exists, so the
// flag is honoured by hiding them all).

// Fictional address: the button is an in-game easter egg, not a link.
export const DARK_WEB_ADDRESS = 'tens2dkwebq7ylr3x.onion'

const OnionWindow = styled.div`
  background: linear-gradient(145deg, #1c122b, ${DARK_WEB_COLORS.surface});
  border: 2px dotted ${DARK_WEB_COLORS.accent};
  border-radius: ${props => props.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${DARK_WEB_COLORS.text};
  font-family: ${props => props.theme.font.mono};
  margin: var(--tens-grouped-dark-page-gap, var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`

const OnionAddress = styled.button`
  background: none;
  border: 0;
  cursor: pointer;
  font: inherit;
  min-height: 44px;
  max-width: 100%;
  overflow-wrap: anywhere;
  padding: 0 0.5rem;
  text-decoration: underline dotted;
  text-underline-offset: 0.2em;
  &:focus-visible { outline: 2px solid ${DARK_WEB_COLORS.accent}; }
  color: ${DARK_WEB_COLORS.textFaint};
  font-size: 0.75rem;
`

const OnionStatus = styled.span`
  color: ${DARK_WEB_COLORS.text};
  font-size: 0.75rem;
`

const RootDiv = styled.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`

// Centered like Settings and Firmware: the title, then stars and their production bonus, then the star bar.
const Header = styled.div`
  color: ${props => props.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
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

const UpNextCard = styled(StatCard)`
  gap: 0.4rem;
`

// Groups are cards like Firmware's categories: the small-caps heading inside toggles the rows, which are split by hairlines.
const Group = styled(StatCard)`
  gap: 0.35rem;
`

const GroupHeading = styled.h2`
  align-items: baseline;
  color: ${props => props.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`

const UpNextHeading = styled.h2`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`

// The heading's right side: the latest earned witty name (not on a collapsed finished group) and the n/m count, in running-text case.
// Only the latest name gives way (ellipsis) when space is short; the count and chevron always show in full.
const GroupMeta = styled.span`
  align-items: baseline;
  color: ${props => props.theme.color.textMuted};
  display: flex;
  font-family: ${props => props.theme.font.body};
  font-size: 0.82rem;
  font-weight: 400;
  justify-content: flex-end;
  letter-spacing: 0;
  min-width: 0;
  text-transform: none;
  white-space: nowrap;

  & > * {
    flex-shrink: 0;
  }
`

const LatestName = styled.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`

// Only the name toggles a disclosure (convention); no link styling.
const NameButton = styled.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  letter-spacing: inherit;
  min-height: 1.5rem;
  min-width: 1.5rem;
  padding: 0;
  text-align: left;
  text-transform: inherit;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

// The whole heading is the group's disclosure: no box, no button chrome — a small chevron at the end turns when open.
const HeadingButton = styled(NameButton)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`

const GroupName = styled.span`
  min-width: 0;
  overflow-wrap: anywhere;
`

const Chevron = styled.span`
  color: ${props => props.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${props => (props.$open ? '90deg' : '0deg')});
  transition: transform ${props => props.theme.motion.duration.base} ${props => props.theme.motion.easing.standard};
`

const Row = styled.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;
  /* The row whose details show in the side panel (wide iPad). */
  ${props => props.$selected && `box-shadow: inset 3px 0 0 ${props.theme.color.accent}; margin-left: -0.6rem; padding-left: 0.6rem;`}

  & + & {
    border-top: 1px solid ${props => props.theme.color.border};
  }
`

// The row's status in a small tile at its start, like Settings' icon tiles: ✓ earned, 🔒 not revealed yet,
// ? a hidden secret, ○ not yet earned; a merged series (no n/m badge of its own) shows how many levels it has reached.
const StatusTile = styled.span`
  align-items: center;
  background: ${props => props.theme.color.surfaceSunken};
  border-radius: ${props => props.theme.radius.sm};
  color: ${props => (props.$earned ? props.theme.color.good : props.theme.color.textMuted)};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.85rem;
  font-weight: ${props => (props.$earned ? 700 : 500)};
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`

const Text = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${props => (props.$earned ? 1 : 0.85)};
`

// Every row has one anatomy: the bold name (tap for the full text), then a muted ◎ requirement line and a 🎁 reward line
// (in the good colour once earned). Collapsed, each line is cut to one line with an ellipsis; expanded, it shows the full text.
const Detail = styled.span`
  color: ${props => (props.$tone ? props.theme.color[props.$tone] : props.theme.color.textMuted)};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${props => (props.$oneLine ? 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;' : 'padding-left: 1.5em; text-indent: -1.5em;')}
`

const RewardDetail = styled(Detail)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`

// A fixed-width symbol column, so requirement and reward text line up under each other.
const Sym = styled.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`

// The same symbols inside a one-line run of text (Up next, long series), where they also separate the parts.
const InlineSym = styled(Sym)`
  margin-left: 0.5em;
`

const SYMBOLS = { requirement: { glyph: '◎', label: 'requirement' }, reward: { glyph: '🎁', label: 'reward' } }
const Line = ({ kind, full = false, earned = false, label, style, children }) => {
  const isReward = kind === 'reward'
  const Row = isReward ? RewardDetail : Detail
  return (
    <Row $oneLine={!full} $tone={isReward ? (earned ? 'good' : 'text') : undefined}
      role={isReward ? 'group' : undefined} aria-label={label} style={style}>
      <Sym aria-hidden={isReward || undefined} aria-label={isReward ? undefined : SYMBOLS[kind].label}
        role={isReward ? undefined : 'img'}>{SYMBOLS[kind].glyph}</Sym>{children}
    </Row>
  )
}

// Level status: ✓ earned, ○ not yet, 🔒 not revealed yet — the same column as the ◎/🎁 symbols.
const STATUS = { earned: '✓', open: '○', hidden: '🔒' }
const StatusSym = styled(Sym)`
  color: ${props => (props.$earned ? props.theme.color.good : 'inherit')};
  font-weight: ${props => (props.$earned ? 700 : 400)};
`
const Status = ({ state }) => <StatusSym $earned={state === 'earned'} aria-hidden="true">{STATUS[state]}</StatusSym>

const Level = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`

const LevelLine = styled.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`

// A tiny ⓘ after a name whose achievement has fine print (`details`): opens that entry in the Manual.
const InfoButton = styled(NameButton)`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`

const Muted = styled.span`
  color: ${props => props.theme.color.textMuted};
`

const Good = styled.span`
  color: ${props => props.theme.color.good};
  font-weight: 600;
`

// A level's expanded full text, indented under its name (past the status column).
const LevelDetails = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`

// Progress rides at the end of the requirement line: "· 3/10" (or "· Best: 6/10").
// A series level's reward that a later level replaces (`rewardReplaces`, e.g. Disk step 2% → 3%) is not repeated once
// that later level is earned. Stacking rewards (e.g. Lake speed +5% twice) are never superseded.
const isRewardSuperseded = (state, levels, index) => Boolean(levels[index].rewardReplaces)
  && levels.slice(index + 1).some(later => later.rewardReplaces === levels[index].rewardReplaces && isAchievementEarned(state, later.id))
// Identical rewards in force are counted, not repeated: "Lake speed +5% ×2".
const countRewards = texts => [...texts.reduce((counts, text) => counts.set(text, (counts.get(text) ?? 0) + 1), new Map())]
  .map(([text, count]) => (count > 1 ? `${text} ×${count}` : text))

const withProgress = (text, progress, progressLabel) => {
  if (!progress) return text
  const value = `${progressLabel ? `${progressLabel}: ` : ''}${progress}`
  return text ? `${text} · ${value}` : value
}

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


const UpNextItem = styled(NameButton)`
  align-items: stretch;
  color: ${props => props.theme.color.text};
  display: flex;
  min-height: 44px;
  min-width: 0;
  width: 100%;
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
  .filter(({ progress }) => progress && progress.target > 1 && Math.floor(progress.current) > 0)
  .map(({ def, progress }) => ({ def, current: Math.min(Math.floor(progress.current), progress.target), target: progress.target }))
  .sort((a, b) => b.current / b.target - a.current / a.target)
  .slice(0, UP_NEXT_COUNT)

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

// An achievement's details in the side panel on a wide iPad: always the full text, one block per fact,
// so more facts can be added under the same anatomy.
const PanelBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`

const PanelStatus = styled.span`
  color: ${props => (props.$earned ? props.theme.color.good : props.theme.color.textMuted)};
  font-size: 0.85rem;
  font-weight: ${props => (props.$earned ? 700 : 500)};
`

const PanelLevel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${props => props.theme.color.border};
    padding-top: 0.6rem;
  }
`

const PanelLevelName = styled.span`
  color: ${props => props.theme.color.text};
  overflow-wrap: anywhere;
`

const ManualLink = ({ def, onOpenManual }) => (
  <Button aria-label={`${def.name} in the Manual`} onClick={() => onOpenManual(def.id)} type="button" variant="plain">ⓘ Read more in the Manual</Button>
)

const AchievementPanel = ({ def, state, groupName, manualOpen, onOpenManual }) => {
  const earned = isAchievementEarned(state, def.id)
  const progress = earned ? null : formatProgress(state, def, false)
  const reward = getAchievementReward(def)
  return (
    <PanelBody aria-label={`${def.name} details`}>
      <PanelStatus $earned={earned}>{earned ? '✓ Earned' : '○ Not yet earned'} · {groupName}</PanelStatus>
      <Line full kind="requirement" label={`${def.name} requirement`}>{withProgress(getAchievementLongRequirement(def), progress, def.progressLabel)}</Line>
      {reward && <Line earned={earned} full kind="reward" label={`${def.name} reward ${earned ? 'earned' : 'pending'}`}>{reward}</Line>}
      {def.details && manualOpen && <ManualLink def={def} onOpenManual={onOpenManual} />}
    </PanelBody>
  )
}

const SeriesPanel = ({ entry, state, sharedBonus, sharedText, manualOpen, onOpenManual }) => {
  const reached = entry.levels.filter(def => isAchievementEarned(state, def.id)).length
  return (
    <PanelBody aria-label={`${entry.name} details`}>
      <PanelStatus $earned={reached === entry.levels.length}>{reached}/{entry.levels.length} levels</PanelStatus>
      <SeriesSegments entry={entry} state={state} />
      {entry.levels.map((def, i) => {
        const earned = isAchievementEarned(state, def.id)
        const revealed = isAchievementRevealed(state, def)
        const progress = earned ? null : formatProgress(state, def, false)
        const reward = !sharedBonus && getAchievementReward(def)
        return (
          <PanelLevel aria-label={`${entry.name} level ${i + 1} ${!revealed ? 'not yet revealed' : earned ? 'earned' : 'not yet earned'}`} key={def.id}>
            <PanelLevelName>
              <Status state={!revealed ? 'hidden' : earned ? 'earned' : 'open'} />
              <strong>{i + 1}. {def.name}</strong>
            </PanelLevelName>
            {revealed && <Line full kind="requirement" label={`${def.name} requirement`}>{withProgress(getAchievementLongRequirement(def), progress, def.progressLabel)}</Line>}
            {revealed && reward && <Line earned={earned} full kind="reward" label={`${def.name} reward ${earned ? 'earned' : 'pending'}`}>{reward}</Line>}
            {revealed && def.details && manualOpen && <ManualLink def={def} onOpenManual={onOpenManual} />}
          </PanelLevel>
        )
      })}
      {sharedBonus && <Line earned={reached > 0} full kind="reward" label={`${entry.name} reward each level`}>Each level: {sharedText}</Line>}
    </PanelBody>
  )
}

// Tells the page when its side panel layout turns wide or back (the page sits outside the layout's context).
const WideProbe = ({ onChange }) => {
  const wide = useSidePanelWide()
  const report = useRef(onChange)
  report.current = onChange
  useLayoutEffect(() => { report.current(wide) }, [wide])
  return null
}

// `darkWeb`: Progress → Dark web lists only the secret group; the Achievements tab lists every other group.
const AchievementsPage = ({ game, onOpenManual, onOpenLeak, darkWeb = false, tabletSinglePage = false }) => {
  const { state, actions } = game
  // Groups in progress start open; untouched and finished groups start collapsed (tap the heading). Each row's details are its own disclosure.
  const [openGroups, setOpenGroups] = useState({})
  // Each group's default is fixed when first shown, so earning an achievement never opens or closes a group under the player.
  const defaultOpen = useRef({})
  const [openRows, setOpenRows] = useState({})
  const [jump, setJump] = useState(null)
  const pageRef = useRef(null)
  useLayoutEffect(() => {
    if (!jump) return
    // On a wide iPad a series stays collapsed in the list (its levels show in the side panel), so focus its row.
    const series = ACHIEVEMENT_SERIES_BY_MEMBER[jump.id]
    const target = pageRef.current?.querySelector(`[data-achievement-target="${jump.id}"]`)
      ?? (series && pageRef.current?.querySelector(`[data-achievement-series="${series.id}"]`))
    target?.focus({ preventScroll: true })
    target?.scrollIntoView?.({ block: 'center', behavior: 'instant' })
  }, [jump])
  const openUpNextEntry = def => {
    const series = ACHIEVEMENT_SERIES_BY_MEMBER[def.id]
    setOpenGroups(prev => ({ ...prev, [def.group]: true }))
    // Navigation opens the disclosures without counting as a deliberate title tap.
    setOpenRows(prev => ({ ...prev, ...(series && { [series.id]: true }), [def.id]: true }))
    setJump({ id: def.id })
  }
  const [attemptedOnionAddress, setAttemptedOnionAddress] = useState(false)
  const toggle = (setter, id) => setter(prev => ({ ...prev, [id]: !prev[id] }))
  // A row's details: in place, or in the side panel on a wide single-screen iPad (components/SidePanel).
  // Only a player's own open counts toward Title Deed and Dark web leaks, never the panel filling itself.
  // In the wide layout only the panel's row is open: a row hidden in a collapsed group must not take
  // the panel back when its group opens again. Series levels keep their own open state.
  const wide = useRef(false)
  const rowOpenChange = (id, earned = false) => (next, { byPlayer }) => {
    if (next && byPlayer && !openRows[id]) {
      actions?.recordTitleDescriptionOpened?.()
      if (darkWeb && earned) onOpenLeak?.(id)
    }
    setOpenRows(prev => {
      if (!next || !wide.current) return { ...prev, [id]: next }
      const rows = Object.fromEntries(Object.entries(prev).filter(([key]) => ACHIEVEMENT_SERIES_BY_MEMBER[key]))
      return { ...rows, [id]: true }
    })
  }
  const toggleDescription = (id, earned = false) => {
    if (!openRows[id]) {
      actions?.recordTitleDescriptionOpened?.()
      if (darkWeb && earned) onOpenLeak?.(id)
    }
    toggle(setOpenRows, id)
  }
  const theme = useTheme()
  // ⓘ only once the Manual's Achievements topic is revealed — it must have somewhere to land.
  const manualOpen = Boolean(onOpenManual) && isAchievementConditionMet(state, MANUAL_SECTION_REVEALS['achievements section'])
  const completed = new Set(getCompletedAchievementGroups(state))
  const groups = ACHIEVEMENT_GROUPS.map(group => ({
    ...group,
    // Platform-dependent achievements are hidden — no platform can earn them yet.
    members: ACHIEVEMENT_DEFINITIONS.filter(def => def.group === group.id && !def.platformDependent),
  })).filter(group => group.members.length > 0 && (group.id === 'secrets') === darkWeb)
    // Spoilers: a group whose layer is not reached yet (and none of its achievements is revealed or earned) is not listed at all — not even its name,
    // its achievement names or its share of the star total.
    .filter(group => !group.reveal || isAchievementConditionMet(state, group.reveal) || group.members.some(def => isAchievementRevealed(state, def)))

  const secretsTotal = darkWeb ? groups.reduce((sum, group) => sum + group.members.length, 0) : 0
  const secretsEarned = darkWeb ? groups.reduce((sum, group) => sum + group.members.filter(def => isAchievementEarned(state, def.id)).length, 0) : 0
  const upNext = getUpNext(state, groups.flatMap(group => group.members))
  const totalStars = getAchievementStars(state)
  const bonusStars = groups.reduce((sum, group) => sum + getAchievementGroupStars(state, group.id).bonus, 0)
  const maxStars = groups.reduce((sum, group) => sum + getAchievementGroupStars(state, group.id).total, 0)

  const page = (
    <RootDiv ref={pageRef}>
      {darkWeb ? (
        <Header>
          <PageHeader title="Dark web">
            <OnionAddress
              type="button"
              onClick={() => {
                actions?.recordEasterEgg?.('darkWebAddressTapped')
                setAttemptedOnionAddress(true)
              }}
            >
              {DARK_WEB_ADDRESS}
            </OnionAddress>
            <OnionStatus role="status">{attemptedOnionAddress ? '404 · Address not found.' : ''}</OnionStatus>
            <StarSummary aria-label={`secrets ${secretsEarned} of ${secretsTotal}`}>
              {secretsEarned}/{secretsTotal} leaks
            </StarSummary>
          </PageHeader>
          <ProgressTrack $percent={secretsTotal > 0 ? Math.round((secretsEarned / secretsTotal) * 100) : 0} $tone="warn" aria-hidden="true" />
        </Header>
      ) : (
      <Header>
        <PageHeader title="Achievements">
          <StarSummary>
            <span aria-label={`total stars ${totalStars} of ${maxStars}${bonusStars > 0 ? `, including ${bonusStars} bonus` : ''}`}>{totalStars}/{maxStars} stars</span>
            {' · '}
            <span aria-label="star production bonus">+{Math.round((getAchievementProductionMultiplier(state) - 1) * 100)}%</span>
          </StarSummary>
        </PageHeader>
        <ProgressTrack $percent={maxStars > 0 ? Math.round((totalStars / maxStars) * 100) : 0} $tone="warn" aria-hidden="true" />
      </Header>
      )}

      {upNext.length > 0 && (
        <UpNextCard aria-label="up next">
          <UpNextHeading>Up next</UpNextHeading>
          {upNext.map(({ def, current, target }) => (
            <UpNextItem aria-label={`${def.name} up next ${current} of ${target}`} key={def.id} onClick={() => openUpNextEntry(def)} type="button">
              <UpNextTitle><strong>{def.name}</strong><Badge $color={theme.color.textMuted}>{def.progressLabel ? `${def.progressLabel}: ` : ''}{current}/{target}<Chevron aria-hidden="true">›</Chevron></Badge></UpNextTitle>
              <ProgressTrack $percent={Math.round((current / target) * 100)} />
              <Line kind="requirement" label={`${def.name} up next details`}>{getAchievementShortRequirement(def)}</Line>
            </UpNextItem>
          ))}
        </UpNextCard>
      )}

      <List aria-label="achievements page">
        {groups.map(group => {
          const earnedCount = group.members.filter(def => isAchievementEarned(state, def.id)).length
          const isComplete = completed.has(group.id)
          const stars = getAchievementGroupStars(state, group.id)
          const entries = buildEntries(group.members)
          // A group that is one series (e.g. Level power) merges with it: the section's one row is that series.
          const merged = entries.length === 1 && entries[0].levels ? entries[0] : null
          defaultOpen.current[group.id] ??= earnedCount > 0 && !isComplete
          // The Dark web tab holds one group under the page's own title: no heading, always open.
          const open = darkWeb || (openGroups[group.id] ?? defaultOpen.current[group.id])
          // The group's latest earned witty name (definition order) rides at the right of its heading — except on a collapsed
          // finished group, whose heading keeps only its count.
          const latest = isComplete && !open ? null : [...group.members].reverse().find(def => isAchievementEarned(state, def.id))
          const countText = `${earnedCount}/${group.members.length}${isComplete && stars.bonus > 0 ? ` · +${stars.bonus} star${stars.bonus === 1 ? '' : 's'}` : ''}`
          return (
            <Group aria-label={`${group.name} achievement group`} key={group.id}>
              {!darkWeb && (
              <GroupHeading>
                <HeadingButton
                  aria-expanded={open}
                  aria-label={`${group.name}${latest ? ` · ${latest.name}` : ''} · ${countText} group`}
                  onClick={() => setOpenGroups(prev => ({ ...prev, [group.id]: !open }))}
                  type="button"
                >
                <GroupName>{group.name}</GroupName>
                <GroupMeta>
                  {latest && <LatestName aria-label={`${group.name} latest ${latest.name}`}>{latest.name}</LatestName>}
                  {latest && <span>&nbsp;·&nbsp;</span>}
                  <Badge
                    $color={isComplete ? theme.color.good : theme.color.textMuted}
                    aria-label={`${group.name} ${earnedCount} of ${group.members.length} earned${isComplete ? ', group complete' : ''}`}
                    style={{ fontSize: 'inherit' }}
                  >
                    {countText}
                  </Badge>
                  <Chevron $open={open} aria-hidden="true">›</Chevron>
                </GroupMeta>
                </HeadingButton>
              </GroupHeading>
              )}
              {/* A collapsed group shows its progress as a bar under its heading, so each group stands out at a glance. */}
              {!open && earnedCount > 0 && <ProgressTrack $percent={Math.round((earnedCount / group.members.length) * 100)} $tone="good" aria-hidden="true" style={{ height: 4 }} />}
              {/* Rows keep definition order; an earned row stays in place, marked ✓. */}
              {open && entries.map(entry => {
                if (entry.levels) {
                  const reached = entry.levels.filter(def => isAchievementEarned(state, def.id)).length
                  const total = entry.levels.length
                  const done = reached === total
                  const next = entry.levels.find(def => !isAchievementEarned(state, def.id))
                  const nextRevealed = isAchievementRevealed(state, next)
                  // The row's title is a witty achievement name: the latest earned level's, else the first level's.
                  const titleDef = [...entry.levels].reverse().find(def => isAchievementEarned(state, def.id)) ?? entry.levels[0]
                  // A merged series has no title of its own (the heading names the group), so its name button reads the Next step.
                  const toggleText = merged ? (next ? `Next: ${next.name}` : `All ${total} levels`) : titleDef.name
                  // Collapsed, before the series is done: the next step's short requirement (its name unless the title already says it).
                  const nextLabel = !merged && next && next !== titleDef ? `Next: ${next.name}` : !merged && next ? 'Next' : ''
                  const nextRequirement = next && nextRevealed ? withProgress(getAchievementShortRequirement(next), formatProgress(state, next, false)) : ''
                  const requirementLine = next && (nextRequirement || nextLabel !== 'Next')
                    ? [nextLabel, nextRequirement].filter(Boolean).join(nextLabel === 'Next' ? ': ' : ' · ')
                    : null
                  // One identical reward on every level (e.g. Level power) is stated once, not per level.
                  const sharedBonus = getAchievementShortReward(entry.levels[0]) && entry.levels.every(def => getAchievementShortReward(def) === getAchievementShortReward(entry.levels[0])) ? entry.levels[0] : null
                  const sharedText = sharedBonus && (entry.levels.every(def => getAchievementReward(def) === getAchievementReward(sharedBonus)) ? getAchievementReward(sharedBonus) : getAchievementShortReward(sharedBonus))
                  // Once done, the rewards in force: each level's unless a later level supersedes it.
                  const doneRewards = done
                    ? (sharedBonus ? [`Each level: ${getAchievementShortReward(sharedBonus)}`] : countRewards(entry.levels.filter((_, i) => !isRewardSuperseded(state, entry.levels, i)).map(getAchievementShortReward).filter(Boolean)))
                    : []
                  return (
                    <SidePanelItem id={entry.key} key={entry.key} onOpenChange={rowOpenChange(entry.key)} open={!!openRows[entry.key]} title={merged ? group.name : entry.name}>
                    {item => {
                    // On a wide iPad the row stays collapsed and its levels show in the side panel.
                    const open = !item.wide && item.open
                    return (
                    <Row $selected={item.wide && item.open} aria-label={`${entry.name} achievement level ${reached} of ${total}`}>
                      <StatusTile $earned={done} aria-hidden="true">{done ? '✓' : merged ? reached : '○'}</StatusTile>
                      <Text $earned={reached > 0} style={{ flex: 1, minWidth: 0 }}>
                        <SeriesHeader>
                          <span style={{ minWidth: 0 }}>
                            <NameButton
                              aria-controls={item.controls}
                              aria-expanded={item.open}
                              aria-label={`${toggleText}, ${entry.name} details`}
                              data-achievement-series={entry.key}
                              onClick={item.toggle}
                              type="button"
                            >
                              <strong>{toggleText}</strong>
                            </NameButton>
                          </span>
                          <HeadingEnd>
                            {!open && <SeriesSegments compact entry={entry} state={state} />}
                            {!merged && !done && <Badge $color={theme.color.textMuted}>{reached}/{total}</Badge>}
                          </HeadingEnd>
                        </SeriesHeader>
                        {open && <SeriesSegments entry={entry} state={state} />}
                        {!open && requirementLine && <Line kind="requirement" label={`${entry.name} next requirement`}>{requirementLine}</Line>}
                        {!open && doneRewards.length > 0 && <Line earned kind="reward" label={`${entry.name} reward`}>{doneRewards.join(', ')}</Line>}
                        {/* Every level is a mini-row with the same anatomy as a single achievement; only its status differs. */}
                        {open && entry.levels.map((def, i) => {
                          const lvlEarned = isAchievementEarned(state, def.id)
                          const revealed = isAchievementRevealed(state, def)
                          const lvlOpen = !!openRows[def.id]
                          const status = !revealed ? 'hidden' : lvlEarned ? 'earned' : 'open'
                          const progress = lvlEarned ? null : formatProgress(state, def, false)
                          const showReward = !sharedBonus && (lvlOpen || !isRewardSuperseded(state, entry.levels, i))
                          return (
                            <Level aria-label={`${entry.name} level ${i + 1} ${!revealed ? 'not yet revealed' : lvlEarned ? 'earned' : 'not yet earned'}`} key={def.id}>
                              <LevelLine>
                              <Detail $oneLine style={{ color: theme.color.text, minWidth: 0 }}>
                                <Status state={status} />
                                {revealed ? (
                                  <NameButton data-achievement-target={def.id} aria-expanded={lvlOpen} aria-label={`${def.name} details`} onClick={() => toggleDescription(def.id)} type="button">{i + 1}. {def.name}</NameButton>
                                ) : `${i + 1}. ${def.name}`}
                                {revealed && def.details && manualOpen && (
                                  <InfoButton aria-label={`${def.name} in the Manual`} onClick={() => onOpenManual(def.id)} type="button">ⓘ</InfoButton>
                                )}
                                {revealed && !lvlOpen && (!lvlEarned || !getAchievementShortReward(def)) && <Muted><InlineSym aria-label="requirement" role="img">◎</InlineSym>{withProgress(getAchievementShortRequirement(def), progress, def.progressLabel)}</Muted>}
                                {revealed && !lvlOpen && lvlEarned && showReward && getAchievementShortReward(def) && <Good role="group" aria-label={`${def.name} reward earned`}><InlineSym aria-hidden="true">🎁</InlineSym>{getAchievementShortReward(def)}</Good>}
                              </Detail>
                              </LevelLine>
                              {revealed && lvlOpen && (
                                <LevelDetails>
                                  <Line full kind="requirement" label={`${def.name} requirement`}>{withProgress(getAchievementLongRequirement(def), progress, def.progressLabel)}</Line>
                                  {getAchievementReward(def) && <Line earned={lvlEarned} full kind="reward" label={`${def.name} reward ${lvlEarned ? 'earned' : 'pending'}`}>{getAchievementReward(def)}</Line>}
                                </LevelDetails>
                              )}
                            </Level>
                          )
                        })}
                        {open && sharedBonus && <Line earned={reached > 0} full kind="reward" label={`${entry.name} reward each level`} style={{ marginTop: '0.3rem' }}>Each level: {sharedText}</Line>}
                      </Text>
                      {item.wide && item.render(
                        <SeriesPanel entry={entry} manualOpen={manualOpen} onOpenManual={onOpenManual} sharedBonus={sharedBonus} sharedText={sharedText} state={state} />,
                      )}
                    </Row>
                    )
                    }}
                    </SidePanelItem>
                  )
                }
                const { def } = entry
                const earned = isAchievementEarned(state, def.id)
                const masked = def.secret && !earned
                // Spoiler: name shown, requirement/reward/progress hidden until revealed (unlike a secret, which hides the name too).
                const spoiler = !masked && !isAchievementRevealed(state, def)
                const renderRow = (item = null) => {
                const full = !item?.wide && Boolean(item?.open)
                const progressText = masked || spoiler || earned ? null : formatProgress(state, def, false)
                const label = masked ? '???' : def.name
                const reward = masked || spoiler ? null : full ? getAchievementReward(def) : getAchievementShortReward(def)
                // Before completion the requirement shows; after it the reward does (the requirement too if there is no reward). Expanded shows both, in full.
                const requirement = masked || spoiler || (earned && !full && reward)
                  ? ''
                  : withProgress(full ? getAchievementLongRequirement(def) : getAchievementShortRequirement(def), progressText, def.progressLabel)
                const showReward = reward && (earned || full)
                return (
                  <Row $selected={Boolean(item?.wide && item.open)} aria-label={`${label} achievement ${earned ? 'earned' : 'not yet earned'}`}>
                    {earned ? <StatusTile $earned aria-label="done" role="img">✓</StatusTile>
                      : spoiler ? <StatusTile aria-label="not yet revealed" role="img">🔒</StatusTile>
                      : <StatusTile aria-hidden="true">{masked ? '?' : '○'}</StatusTile>}
                    <Text $earned={earned} style={{ flex: 1, minWidth: 0 }}>
                      {masked || spoiler ? (
                        <strong>{label}</strong>
                      ) : (
                        <span>
                          <NameButton
                            data-achievement-target={def.id}
                            aria-controls={item.controls}
                            aria-expanded={item.open}
                            aria-label={`${def.name} details`}
                            onClick={item.toggle}
                            type="button"
                          >
                            <strong>{label}</strong>
                          </NameButton>
                          {def.details && manualOpen && <InfoButton aria-label={`${def.name} in the Manual`} onClick={() => onOpenManual(def.id)} type="button">ⓘ</InfoButton>}
                        </span>
                      )}
                      {requirement && <Line full={full} kind="requirement" label={`${def.name} requirement`}>{requirement}</Line>}
                      {showReward && <Line earned={earned} full={full || darkWeb} kind="reward" label={`${def.name} reward ${earned ? 'earned' : 'pending'}`}>{reward}</Line>}
                    </Text>
                    {item?.wide && item.render(
                      <AchievementPanel def={def} groupName={group.name} manualOpen={manualOpen} onOpenManual={onOpenManual} state={state} />,
                    )}
                  </Row>
                )
                }
                // A secret or spoiler row has nothing to open, so it is not a panel item.
                if (masked || spoiler) return <Fragment key={def.id}>{renderRow()}</Fragment>
                return (
                  <SidePanelItem id={def.id} key={def.id} onOpenChange={rowOpenChange(def.id, earned)} open={!!openRows[def.id]} title={def.name}>
                    {renderRow}
                  </SidePanelItem>
                )
              })}
            </Group>
          )
        })}
      </List>
    </RootDiv>
  )
  if (darkWeb) return <ThemeProvider theme={withDarkWebMonospace}><OnionWindow data-dark-web-frame>{page}</OnionWindow></ThemeProvider>
  // Turning wide with no row open starts the panel on the closest Up next achievement (its series row if
  // it has one), opening its group unless the player set that group. Not a player's open: no Title Deed.
  const upNextId = upNext[0] && (ACHIEVEMENT_SERIES_BY_MEMBER[upNext[0].def.id]?.id ?? upNext[0].def.id)
  const upNextGroup = upNext[0]?.def.group
  const onWideChange = isWide => {
    wide.current = isWide
    if (!isWide || !upNextId) return
    if (openGroups[upNextGroup] === false) return
    if (Object.entries(openRows).some(([key, isOpen]) => isOpen && !ACHIEVEMENT_SERIES_BY_MEMBER[key])) return
    setOpenGroups(prev => (upNextGroup in prev ? prev : { ...prev, [upNextGroup]: true }))
    setOpenRows(prev => ({ ...prev, [upNextId]: true }))
  }
  return (
    <SidePanelLayout defaultId={upNextId ?? null} enabled={tabletSinglePage} label="Achievement details" mainWidth="32rem" placeholder="Pick an achievement to see its details.">
      <WideProbe onChange={onWideChange} />
      {page}
    </SidePanelLayout>
  )
}

export default AchievementsPage
