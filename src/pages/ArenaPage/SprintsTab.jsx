import { canStartOnlineSprint } from 'game/onlineSprint'
import Button from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import StatCard from 'components/StatCard'
import Switch from 'components/Switch'
import {
  isTrialAutoPauseOn,
  DAILY_AUTOMATIONS,
  DAILY_FORMATS,
  canRestartDailyRun,
  getMsUntilNextPeriod,
  getPeriodId,
  DAILY_REWARDS,
  getDailyStreak,
  getDailyStreakDays,
  getPendingRewards,
  getRewardTier,
  getRunProgress,
  generateDailyChallenge,
  getSprintStartingAutomation,
  getSprintTeaser,
  isDailyAutomationOn,
  isDailyRunPaused,
} from 'game/dailyChallenges'
import { markSprintOpened, readOpenedSprints } from 'game/sprintOpenedStorage'
import { formatAmount, isComputeCoreConversionUnlocked } from 'game/engine'
import { COMPUTE_TIER_SINGULAR_LABELS, DAILY_CHECKPOINT_BONUS, DAILY_STREAK_BONUS_PER_DAY, DAILY_STREAK_CHECKPOINT_RUN, MONTHLY_SPRINT_SPEED_BONUS } from 'game/layers'
import { SidePanelItem, useSidePanelWide } from 'components/SidePanel'
import MainPage from 'pages/MainPage'
import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import styled from 'styled-components'

const Heading = styled.h2`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`

const DailyHeader = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`

const StreakHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`

const STREAK_SYMBOLS = {
  won: ['🔥', 'Won', 'good'],
  repaired: ['✚', 'Repaired', 'info'],
  pending: ['◐', 'In progress', 'accent'],
  repairable: ['×', 'Missed, repair available', 'warn'],
  missed: ['×', 'Missed, cannot be repaired', 'textMuted'],
  empty: ['·', 'No streak yet', 'textMuted'],
}

const StreakStrip = styled.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`

const StreakDay = styled.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${props => props.theme.radius.sm};
  color: ${props => props.theme.color[props.$tone]};
  font-size: ${props => props.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${props => props.theme.color[props.$tone]} 11%, transparent);
`

const StreakGlyph = styled.span`
  line-height: 1;
  font-size: ${props => props.$small ? '0.72em' : '1em'};
  text-decoration: ${props => props.$repairable ? 'underline dotted' : 'none'};
  text-underline-offset: 0.14em;
`

const CheckpointPin = styled.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`

const StreakRepair = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`

const RepairButton = styled(Button)`
  font-size: ${props => props.theme.type.scale.xs.size};
  min-height: 2.75rem;
`

const AutoPause = styled.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${props => props.theme.space.sm};
`

const RewardRow = styled(DailyHeader).attrs({ as: 'div' })`
  display: grid;
  gap: 0.25rem;
  justify-items: start;
  margin: 0.6rem 0 0;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.25;
  overflow-wrap: anywhere;
`

const formatBonusPercent = fraction => `${Math.round(fraction * 100)}%`

const SHORT_LIMIT = { '10m': '10 min', '1h': '1 h', '10h': '10 h' }
const FORMAT_ACCENT = { '10m': 'good', '1h': 'info', '10h': 'violet' }
const accentOf = (theme, formatId) => theme.color[FORMAT_ACCENT[formatId]] ?? theme.color.accent

// One glanceable tile per cadence; the same details sheet is available from the list and the live Factory.
const Card = styled(StatCard)`
  border-left: 3px solid ${props => accentOf(props.theme, props.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
  padding: ${props => props.theme.space.md} ${props => props.theme.space.md} ${props => props.theme.space.md} calc(${props => props.theme.space.md} + 2px);
`

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
`

const CardHead = styled.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${props => props.theme.space.sm};
`

const Cadence = styled.span`
  color: ${props => accentOf(props.theme, props.$formatId)};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.md.size};
  font-weight: 700;
`

const Muted = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.xs.size};
`

const ResetCountdown = styled(Muted)`
  margin-inline-start: auto;
  white-space: nowrap;
`

const Objective = styled.p`
  color: ${props => props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`

const TileTitle = styled(Objective).attrs({ as: 'h3' })`
  font-size: ${props => props.theme.type.scale.lg.size};
  font-weight: 700;
`

const Teaser = styled(Muted).attrs({ as: 'p' })`
  font-size: ${props => props.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`

const TraitList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`

const Trait = styled.span`
  background: ${props => (props.$tone === 'rule'
    ? `color-mix(in srgb, ${props.theme.color.warn} 16%, ${props.theme.color.surface})`
    : 'transparent')};
  border: 1px solid ${props => (props.$tone === 'rule' ? props.theme.color.warn : props.theme.color.border)};
  border-radius: 999px;
  color: ${props => props.theme.color.text};
  font-size: ${props => props.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`

const TileRow = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.space.sm};
  justify-content: space-between;
`

const Status = styled.div`
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.sm.size};
  margin-top: ${props => props.theme.space.xs};
  min-width: 0;

  strong {
    color: ${props => props.theme.color[props.$won ? 'good' : 'text']};
  }
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.space.sm};
`

const TileActions = styled(Actions)`
  margin-inline-start: auto;
`

const ActionButton = styled(Button)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`

const SecondaryButton = styled(Button)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`

const RunActionButton = styled(Button)`
  font-size: ${props => props.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`

const CardBar = styled.div`
  background: ${props => props.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${props => accentOf(props.theme, props.$formatId)};
    display: block;
    height: 100%;
    width: ${props => props.$percent}%;
  }
`

const Meta = styled.span`
  color: ${props => props.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`

const BackBanner = styled.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`

const RunBack = styled(Button)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${props => props.theme.space.sm};
`

const RunShell = styled.div`
  display: flex;
  flex-direction: column;
`

const RunPopover = styled.section`
  background: ${props => props.theme.color.surfaceRaised};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.lg};
  box-shadow: ${props => props.theme.shadow.md};
  color: ${props => props.theme.color.text};
  position: absolute;
  inset: auto 0 calc(100% + 0.4rem);
  width: min(27rem, calc(100% - 2rem));
  max-height: min(65dvh, calc(100dvh - 10rem - env(safe-area-inset-top) - env(safe-area-inset-bottom)));
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0 auto;
  padding: ${props => props.theme.space.md};
`

const RunHeading = styled.h2`
  color: ${props => accentOf(props.theme, props.$formatId)};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`

const RunSummary = styled.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${props => props.theme.space.sm};
`

const RunActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${props => props.theme.space.md};
`

const CloseRunPopover = styled(Button)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`

export const formatDuration = seconds => {
  const total = Math.max(0, Math.ceil(seconds))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  if (h > 0) return `${h}h ${m}m`
  if (m > 0) return `${m}m ${s}s`
  return `${s}s`
}

// Time until a period resets: days + hours once it is over a day away, else the usual short form.
export const formatReset = seconds => {
  const hours = Math.floor(Math.max(0, seconds) / 3600)
  return hours >= 24 ? `${Math.floor(hours / 24)}d ${hours % 24}h` : formatDuration(seconds)
}

const AUTOMATION_GROUPS = [
  { id: 'buy', title: 'Auto-buy', manual: labels => `${labels.join(' ')} buying` },
  { id: 'tickspeed', title: 'Auto-tickspeed', manual: () => 'tickspeed' },
  { id: 'global', title: 'Auto', manual: labels => labels.join(', ') },
]

// What the player has to do by hand in this run: every automation the run does not have, grouped. '' when it has all.
export const describeManual = def => {
  if (!def.automations) return ''
  const has = new Set(def.automations)
  const parts = AUTOMATION_GROUPS
    .map(group => ({ group, missing: DAILY_AUTOMATIONS.filter(automation => automation.group === group.id && !has.has(automation.key)) }))
    .filter(({ missing }) => missing.length > 0)
    .map(({ group, missing }) => group.manual(missing.map(automation => automation.label)))
  return parts.length > 0 ? `Manual: ${parts.join(', ')}` : ''
}

const SwitchRow = styled.div`
  display: grid;
  grid-template-columns: repeat(${props => props.$global ? 2 : 5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`

const Chip = styled.button`
  background: ${props => (props.$on ? `color-mix(in srgb, ${props.theme.color.good} 18%, ${props.theme.color.surface})` : 'transparent')};
  border: 1px solid ${props => (props.$on ? props.theme.color.good : props.theme.color.border)};
  border-radius: 999px;
  color: ${props => (props.$on ? props.theme.color.good : props.theme.color.textMuted)};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-width: 0;
  min-height: 2.75rem;
  padding: 0.1rem 0.15rem;

  > svg {
    width: 0.64rem;
    height: 0.64rem;
    margin-inline-start: 0.13rem;
    vertical-align: -0.02rem;
  }

  &:not(:disabled):hover {
    border-color: ${props => props.theme.color.accent};
  }

  &:disabled {
    border-style: dashed;
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

// The run assigns its automation unlocks up front, even for tiers not yet reached.
// Unassigned controls stay visible but cannot be changed. Assigned controls can be paused before they start acting.
const AutomationSwitches = ({ def, isOn, onToggle }) => {
  const has = new Set(def.automations ?? [])
  return AUTOMATION_GROUPS.map(group => {
    const automations = DAILY_AUTOMATIONS.filter(automation => automation.group === group.id)
    return (
      <SwitchRow $global={group.id === 'global'} key={group.id} aria-label={`${group.title} switches`} role="group">
        <Meta as="span">{group.title}</Meta>
        {automations.map(automation => {
          const available = has.has(automation.key)
          const on = available && isOn(automation.key)
          const name = `${group.title} ${automation.label}`
          const status = !available ? 'unavailable in this Sprint' : on ? 'on' : 'paused'
          const hint = !available ? 'Manual · Locked' : on ? 'Automatic · Enabled' : 'Manual · Paused'
          return (
            <Chip
              key={automation.key}
              aria-label={`${name}: ${status}`}
              aria-pressed={available ? on : undefined}
              aria-description={hint}
              disabled={!available}
              onClick={available ? () => onToggle(automation.key, !on) : undefined}
              title={`${name} · ${hint}`}
              type="button"
              $on={on}
            >
              {automation.label}
              {!available && <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="2.5" y="5" width="7" height="5.5" rx="1" /><path d="M4 5V3a2 2 0 1 1 4 0v2" /></svg>}
            </Chip>
          )
        })}
      </SwitchRow>
    )
  })
}

const SprintPanels = ({ def, isOn, onToggle, formatId }) => {
  const traits = getChallengeTraits(def)
  return (
    <>
      {traits.length > 0 && (
        <DetailsBlock aria-label={`sprint ${formatId} conditions`}>
          <DetailsLabel>Conditions</DetailsLabel>
          <TraitList>
            {traits.map(trait => <Trait $tone={trait.tone} key={trait.text}>{trait.text}</Trait>)}
          </TraitList>
        </DetailsBlock>
      )}
      <AutomationSwitches def={def} isOn={isOn} onToggle={onToggle} />
    </>
  )
}

// The run's modified rules first, then its seeded head start.
export const getChallengeTraits = def => [
  ...(def.conditions ?? []).map(text => ({ text, tone: 'rule' })),
  def.startBytes > 0 && { text: `Start ${formatAmount(def.startBytes)} B`, tone: 'start' },
  def.headStart?.scaleUps > 0 && { text: `${def.headStart.scaleUps} Scale Up${def.headStart.scaleUps === 1 ? '' : 's'}`, tone: 'start' },
  def.headStart?.overclock > 0 && { text: `Overclock ${def.headStart.overclock}`, tone: 'start' },
].filter(Boolean)

const OUTCOME_LABELS = { won: '✓ Won', expired: 'Expired' }

// Follow the same native, theme-token bottom-sheet pattern as GuideSheet. The browser keeps focus
// inside the overlay, including when Challenges is displayed in a split pane or utility sheet.
const DetailsSheet = styled.dialog`
  background: ${props => props.theme.color.surfaceRaised};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.lg};
  color: ${props => props.theme.color.text};
  inset: auto 0 calc(${props => props.theme.space.md} + env(safe-area-inset-bottom));
  margin: 0 auto;
  max-height: calc(100dvh - 2rem - env(safe-area-inset-top) - env(safe-area-inset-bottom));
  max-width: calc(100% - 2rem - env(safe-area-inset-left) - env(safe-area-inset-right));
  overflow: auto;
  overscroll-behavior: contain;
  padding: clamp(0.7rem, 4vw, ${props => props.theme.space.lg});
  width: 27rem;

  &::backdrop {
    background: color-mix(in srgb, ${props => props.theme.color.page} 68%, transparent);
  }
`

// The same details, shown in the wide iPad side panel (the panel's header names the Sprint).
const PanelDetails = styled.div`
  background: ${props => props.theme.color.surfaceRaised};
  padding: ${props => props.theme.space.md} ${props => props.theme.space.md} 0;
`

const DetailsTitle = styled.h2`
  color: ${props => accentOf(props.theme, props.$formatId)};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`

const DetailsBlock = styled.section`
  border-top: 1px solid ${props => props.theme.color.border};
  display: grid;
  gap: ${props => props.theme.space.xs};
  margin-top: ${props => props.theme.space.md};
  padding-top: ${props => props.theme.space.md};
`

const DetailsLabel = styled(Heading).attrs({ as: 'h3' })`
  font-size: ${props => props.theme.type.scale.xs.size};
`

// Keep Start reachable on short phones without hiding the settings above it.
const StartFooter = styled(DetailsBlock)`
  background: ${props => props.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`

const TrialResult = ({ result }) => (
  <>
    <strong>{OUTCOME_LABELS[result.lastOutcome] ?? OUTCOME_LABELS.expired}</strong>
    {result.bestSeconds != null && ` · best ${formatDuration(result.bestSeconds)}`}
  </>
)

const getRemaining = run => formatDuration(run.def.limitSeconds - run.simSeconds)
const getPercent = run => Math.round(getRunProgress(run) * 100)

const TrialDetails = ({ format, def, period, current, reward, rewarded, now, result, run, autoPause, timePending = false, inPanel = false, onAutoPause, onClose, onStart, onRunAction, onToggle }) => {
  const dialog = useRef(null)
  const heading = useRef(null)
  const cancelButton = useRef(null)
  const restartFailed = useRef(null)
  const [pending, setPending] = useState(null)
  const [notice, setNotice] = useState('')
  const [draft, setDraft] = useState({})
  const defaults = !run && current ? getSprintStartingAutomation(period, format.id) : {}
  const isOn = key => run ? isDailyAutomationOn(run.game, key) : (draft[key] ?? defaults[key] ?? false)
  const toggle = (key, enabled) => {
    if (run) onToggle(key, enabled)
    else setDraft(previous => ({ ...previous, [key]: enabled }))
  }
  const confirming = Boolean(pending && run?.startedAt === pending.startedAt)
  const restarting = pending?.kind === 'restart'
  const paused = isDailyRunPaused(run, format.id, now)
  const actionLabel = restarting ? 'Restart' : 'Forfeit'

  useLayoutEffect(() => {
    if (inPanel) return undefined
    const sheet = dialog.current
    const returnFocus = document.activeElement
    if (typeof sheet.showModal === 'function') sheet.showModal()
    else sheet.setAttribute('open', '')
    heading.current.focus()

    return () => {
      if (typeof sheet.close === 'function') sheet.close()
      else sheet.removeAttribute('open')
      if (returnFocus?.isConnected &&
        (sheet.contains(document.activeElement) || document.activeElement === document.body)) returnFocus.focus()
    }
  }, [inPanel])

  useLayoutEffect(() => {
    if (confirming) cancelButton.current?.focus()
  }, [confirming])

  useLayoutEffect(() => {
    if (notice) restartFailed.current?.focus()
  }, [notice])

  const dismiss = () => {
    if (confirming) {
      setPending(null)
      heading.current.focus()
    } else onClose()
  }
  const confirm = () => {
    const outcome = onRunAction(pending)
    setPending(null)
    if (outcome) setNotice(outcome)
    // The sheet closes and gives focus back; the side panel stays, so focus goes to its heading. A
    // forfeit of an earlier period's run swaps these details for the current period's, so focus
    // moves to the panel's heading if this one has gone by then.
    else if (inPanel) {
      heading.current?.focus()
      const panel = panelRoot.current?.closest('aside')
      setTimeout(() => {
        if (panel?.isConnected && !panel.contains(document.activeElement)) panel.querySelector('h2[tabindex="-1"]')?.focus()
      }, 0)
    }
  }
  // In the side panel, Escape while a Restart or Forfeit waits for confirmation cancels only that,
  // as in the sheet. A native listener, so it answers before the panel's own (which closes it).
  const panelRoot = useRef(null)
  useEffect(() => {
    const node = panelRoot.current
    if (!inPanel || !confirming || !node) return undefined
    const onKeyDown = event => {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      event.preventDefault()
      setPending(null)
      heading.current?.focus()
    }
    node.addEventListener('keydown', onKeyDown)
    return () => node.removeEventListener('keydown', onKeyDown)
  }, [inPanel, confirming])

  const sheetProps = inPanel ? { ref: panelRoot } : {
    'aria-label': `${format.cadenceLabel} Sprint`,
    'aria-modal': 'true',
    'data-guide-blocker': true,
    onCancel: event => {
      event.preventDefault()
      event.stopPropagation()
      dismiss()
    },
    onClick: event => {
      if (event.target !== event.currentTarget) return
      const box = event.currentTarget.getBoundingClientRect()
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dismiss()
    },
    ref: dialog,
    role: 'dialog',
  }
  const Root = inPanel ? PanelDetails : DetailsSheet
  return (
    <Root {...sheetProps}>
      <BackBanner>
        <div>
          <DetailsTitle $formatId={format.id} ref={heading} tabIndex={-1}>{getSprintTeaser(def).title}</DetailsTitle>
          <Muted>{format.cadenceLabel} Sprint · {format.label}{!current && ` · from ${period}`}</Muted>
        </div>
        {!inPanel && <CloseRunPopover aria-label="Close Sprint details" onClick={onClose} type="button" variant="ghost">×</CloseRunPopover>}
      </BackBanner>
      <DetailsBlock>
        <DetailsLabel>Objective</DetailsLabel>
        <Objective>{def.objective.label}</Objective>
      </DetailsBlock>
      {(current || run) && <SprintPanels def={def} formatId={format.id} isOn={isOn} onToggle={toggle} />}
      {(reward || (current && run)) && (
        <DetailsBlock>
          {reward && <><DetailsLabel>Reward</DetailsLabel><div>{rewarded ? '✓ ' : ''}{reward}</div></>}
          {current && run && <Muted>Resets in {formatReset(getMsUntilNextPeriod(format.id, now) / 1000)}</Muted>}
        </DetailsBlock>
      )}
      <DetailsBlock>
        <AutoPause title="Pause when you leave this Sprint. After reset, it keeps running.">
          <DetailsLabel>Auto-pause</DetailsLabel>
          <Switch
            $on={autoPause}
            aria-label={`Auto-pause sprint ${format.id}`}
            aria-pressed={autoPause}
            onClick={() => onAutoPause(!autoPause)}
          />
        </AutoPause>
      </DetailsBlock>
      {run ? (
        <DetailsBlock>
          <DetailsLabel>This run</DetailsLabel>
          <Status><strong>{paused ? 'Paused · ' : ''}{getPercent(run)}% · {getRemaining(run)} left</strong></Status>
          {!current && <Muted>This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.</Muted>}
          {notice && <Meta ref={restartFailed} role="status" tabIndex={-1}>{notice}</Meta>}
          {confirming ? (
            <>
              <strong>{actionLabel} this Sprint?</strong>
              <Muted>This run’s progress is lost{restarting ? ' and a fresh run starts.' : '.'}</Muted>
              <Actions>
                <ActionButton ref={cancelButton} onClick={dismiss} type="button" variant="neutral">Cancel</ActionButton>
                <ActionButton onClick={confirm} type="button" variant={restarting ? 'prestige' : 'danger'}>{actionLabel}</ActionButton>
              </Actions>
            </>
          ) : (
            <Actions>
              {current && <RunActionButton aria-label={`restart sprint ${format.id}`} disabled={timePending} onClick={() => setPending({ kind: 'restart', startedAt: run.startedAt })} type="button" variant="plain">Restart</RunActionButton>}
              <RunActionButton aria-label={`forfeit sprint ${format.id}`} onClick={() => setPending({ kind: 'forfeit', startedAt: run.startedAt })} type="button" variant="danger">Forfeit</RunActionButton>
            </Actions>
          )}
        </DetailsBlock>
      ) : (
        <>
          {result && (
            <DetailsBlock>
              <DetailsLabel>Result</DetailsLabel>
              <Status $won={result.lastOutcome === 'won'}><TrialResult result={result} /></Status>
            </DetailsBlock>
          )}
          {current && (
            <StartFooter>
              <TileRow>
                <Muted>Resets in {formatReset(getMsUntilNextPeriod(format.id, now) / 1000)}</Muted>
                <ActionButton aria-label={`${result ? 'replay' : 'start'} sprint ${format.id}`} disabled={timePending} onClick={() => onStart(draft)} type="button" variant="prestige">
                  {result ? '↻ Replay' : 'Start'}
                </ActionButton>
              </TileRow>
              <Muted>{timePending ? 'Waiting for the new period.' : <>Your timer starts when you tap {result ? 'Replay' : 'Start'}.</>}</Muted>
            </StartFooter>
          )}
        </>
      )}
    </Root>
  )
}

// A run is played on the Factory page itself: the same component the main game uses, fed the run's own game state
// and actions that route to that run. Only the progress is separate.
const RunView = ({ format, run, actions, onBack, onDetails }) => {
  const { setTrialViewing } = actions
  const [popoverOpen, setPopoverOpen] = useState(false)
  const panelId = useId()
  const headingId = useId()
  const panelRef = useRef(null)
  const headingRef = useRef(null)
  const triggerRef = useRef(null)

  const closePopover = () => {
    if (panelRef.current?.contains(document.activeElement)) triggerRef.current?.focus({ preventScroll: true })
    setPopoverOpen(false)
  }

  useLayoutEffect(() => {
    if (popoverOpen) headingRef.current?.focus({ preventScroll: true })
  }, [popoverOpen])

  useEffect(() => {
    if (!popoverOpen) return undefined
    const outside = event => {
      if (panelRef.current?.contains(event.target) || triggerRef.current?.contains(event.target)) return
      if (panelRef.current?.contains(document.activeElement)) triggerRef.current?.focus({ preventScroll: true })
      setPopoverOpen(false)
    }
    const escape = event => {
      if (event.key !== 'Escape' || (!panelRef.current?.contains(event.target) && !triggerRef.current?.contains(event.target))) return
      event.preventDefault()
      event.stopPropagation()
      triggerRef.current?.focus({ preventScroll: true })
      setPopoverOpen(false)
    }
    document.addEventListener('pointerdown', outside, true)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape, true)
    return () => {
      document.removeEventListener('pointerdown', outside, true)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape, true)
    }
  }, [popoverOpen])
  useLayoutEffect(() => {
    setTrialViewing(format.id, true)
    return () => setTrialViewing(format.id, false)
  }, [format.id, setTrialViewing])

  const play = (name, arg) => actions.dailyPlay(format.id, name, arg)
  const percent = getPercent(run)
  const objective = run.def.objective ?? { label: '', target: 0 }
  const reached = run.metrics?.[objective.key] ?? 0
  const remaining = getRemaining(run)
  const panel = popoverOpen ? (
    <RunPopover
      aria-labelledby={headingId}
      data-no-view-swipe
      id={panelId}
      ref={panelRef}
      role="dialog"
    >
      <BackBanner>
        <div>
          <RunHeading $formatId={format.id} id={headingId} ref={headingRef} tabIndex={-1}>{format.cadenceLabel} Sprint controls</RunHeading>
          <Muted>{format.label}</Muted>
        </div>
        <CloseRunPopover aria-label="Close Sprint controls" onClick={closePopover} type="button" variant="ghost">×</CloseRunPopover>
      </BackBanner>
      <RunSummary>
        <Objective>{objective.label}</Objective>
        <Muted>Now {formatAmount(reached)} · {remaining} left</Muted>
      </RunSummary>
      <SprintPanels def={run.def} formatId={format.id} isOn={key => isDailyAutomationOn(run.game, key)}
        onToggle={(key, enabled) => play('automation', { key, enabled })} />
      <RunActions>
        <SecondaryButton
          aria-label={`sprint ${format.id} details`}
          onClick={() => {
            triggerRef.current?.focus({ preventScroll: true })
            setPopoverOpen(false)
            onDetails()
          }}
          type="button"
          variant="plain"
        >Details</SecondaryButton>
      </RunActions>
    </RunPopover>
  ) : null
  const runGame = {
    state: run.game,
    // The Factory page's pinned progress bar tracks the run's target instead of Purge.
    goal: {
      percent,
      label: `${percent}% · ${objective.label}`,
      timeLeft: remaining,
      ariaLabel: `progress toward the sprint objective: ${objective.label}`,
      panel,
      panelId: popoverOpen ? panelId : undefined,
      open: popoverOpen,
      onToggle: () => popoverOpen ? closePopover() : setPopoverOpen(true),
      triggerRef,
    },
    offlineProgress: null,
    buyMaxMode: false,
    buyUnitMode: false,
    actions: {
      recordTitleDescriptionOpened: actions.recordTitleDescriptionOpened,
      buyTierQuantity: tierId => play('buyTier', tierId),
      buyTickspeedMultiplier: tierId => play('tierTickspeed', tierId),
      buyGlobalTickspeedMultiplier: () => play('clockSpeed'),
      scaleUp: () => play('scaleUp'),
      overclock: () => play('overclock'),
      consumeXpForLastTierTickspeed: amount => play('restage', amount),
      purge: () => {},
      exitChallenge: () => {},
    },
  }
  return (
    <RunShell aria-label={`sprint run ${format.id}`} data-guide-blocker>
      <RunBack aria-label="back to sprints" onClick={onBack} type="button" variant="ghost">‹ Back</RunBack>
      <MainPage game={runGame} />
    </RunShell>
  )
}

// Only keep the current period keys. A new seed never shows an old teaser.
const useSprintTeasers = (daily, weekly, monthly) => {
  const [teasers, setTeasers] = useState({})
  useEffect(() => {
    if (typeof Worker === 'undefined') return undefined
    let worker
    try {
      worker = new Worker(new URL('../../game/dailyChallenges.js', import.meta.url), { type: 'module' })
    } catch {
      return undefined
    }
    let outstanding = 3
    worker.onmessage = ({ data: [period, id, teaser] }) => {
      setTeasers(previous => ({ ...previous, [id]: { period, ...teaser } }))
      if (--outstanding === 0) worker.terminate()
    }
    worker.onerror = () => worker.terminate()
    worker.postMessage([{ id: '10m', period: daily }, { id: '1h', period: weekly }, { id: '10h', period: monthly }])
    return () => worker.terminate()
  }, [daily, weekly, monthly])
  return teasers
}

// Arena → Sprints: the current Daily (10 min), Weekly (1 h) and Monthly (10 h) Factory challenges, played in parallel with the main game.
// Marks a Sprint as opened once its details show in the side panel, also when the panel picked it.
const MarkOpened = ({ formatId, period, onOpened }) => {
  useEffect(() => { onOpened(formatId, period) }, [formatId, period]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}

const SprintsTab = ({ state, actions, afterSprints, onPick, onRunViewChange, onlineTimeMs }) => {
  const [localNow, setNow] = useState(() => Date.now())
  const now = onlineTimeMs ?? localNow
  const currentTime = () => onlineTimeMs ?? Date.now()
  const [openFormat, setOpenFormat] = useState(null)
  const teasers = useSprintTeasers(getPeriodId('10m', now), getPeriodId('1h', now), getPeriodId('10h', now))
  const [details, setDetails] = useState(null)
  useEffect(() => {
    if (onlineTimeMs !== undefined) return undefined
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [onlineTimeMs !== undefined])

  const streakSnapshot = getDailyStreak(state, now)
  const { streak, repair, run: streakRun } = streakSnapshot
  const streakDays = getDailyStreakDays(state, now, streakSnapshot)
  const receiptLabel = count => `${count} Checkpoint${count === 1 ? '' : 's'} received`
  const powerRevealed = isComputeCoreConversionUnlocked(state)
  const pendingRewards = powerRevealed ? getPendingRewards(state) : []
  const checkpoints = state.daily.checkpoints ?? 0
  const rewardText = (formatId, period) => {
    if (DAILY_REWARDS[formatId] === 'monthlySpeed') {
      if (state.daily.rewarded?.[`${period}|${formatId}`] === true) return '🎁 1 Checkpoint'
      return `🎁 +${formatBonusPercent(MONTHLY_SPRINT_SPEED_BONUS)} Factory speed`
    }
    if (!powerRevealed) return null
    const tier = state.daily.rewardTiers?.[`${period}|${formatId}`] ?? getRewardTier(state, formatId)
    return `🎁 1 ${COMPUTE_TIER_SINGULAR_LABELS[tier - 1]}`
  }
  const openRun = openFormat ? state.daily.runs[openFormat] : null
  const openTrial = DAILY_FORMATS.find(format => format.id === openFormat)
  // A run plays the Factory full width: the iPad side panel is only for the Sprint list.
  useLayoutEffect(() => { onRunViewChange?.(Boolean(openRun)) }, [onRunViewChange, openRun])
  // The Sprint last picked in a portrait sheet or played; the panel shows it when the layout turns wide.
  const sheetPick = useRef(null)
  // Every way into a run goes through here, also a replay of the Sprint whose run just ended.
  const enterRun = formatId => {
    onPick?.(formatId)
    sheetPick.current = formatId
    setOpenFormat(formatId)
  }

  const [openedSprints, setOpenedSprints] = useState(readOpenedSprints)
  // The Monthly Sprint is a 10 h run, so its tile Replay asks first.
  const [pendingReplay, setPendingReplay] = useState(null)
  const replay = formatId => {
    const accepted = onlineTimeMs !== undefined
      ? actions.dailyStart(formatId, { period: getPeriodId(formatId, currentTime()) })
      : actions.dailyStart(formatId)
    if (onlineTimeMs !== undefined && accepted === false) return
    enterRun(formatId)
  }

  const showDetails = format => {
    const run = state.daily.runs[format.id]
    const period = run?.def.dateId ?? getPeriodId(format.id, currentTime())
    setOpenedSprints(markSprintOpened(format.id, period))
    setDetails({ format, period, def: run?.def })
    onPick?.(format.id)
    sheetPick.current = format.id
  }
  // On a wide iPad the Sprint list's Open and Details buttons show the details in the side panel.
  const openDetails = (format, item, event) => {
    if (!item.wide) {
      showDetails(format)
      return
    }
    const run = state.daily.runs[format.id]
    setOpenedSprints(markSprintOpened(format.id, run?.def.dateId ?? getPeriodId(format.id, currentTime())))
    item.show(event)
  }
  // A sheet opened in portrait gives way to the side panel once the iPad turns to landscape, and the
  // panel shows that sheet's Sprint (also when the sheet was closed before turning, unless a Sprint
  // was played since).
  const panelItems = useRef({})
  const sidePanelWide = useSidePanelWide()
  const detailsRef = useRef(details)
  detailsRef.current = details
  useEffect(() => {
    if (!sidePanelWide) return
    const handover = detailsRef.current?.format.id ?? sheetPick.current
    sheetPick.current = null
    if (handover) panelItems.current[handover]?.show()
    setDetails(null)
  }, [sidePanelWide])
  const markOpened = (formatId, period) => setOpenedSprints(markSprintOpened(formatId, period))
  const renderDetails = () => details && trialDetailsFor(details, { close: () => setDetails(null) })
  // `inPanel`: the side panel's copy, which stays open after a restart or forfeit (the sheet closes).
  const trialDetailsFor = (spec, { close, inPanel = false }) => {
    const { format, period } = spec
    const candidate = state.daily.runs[format.id]
    const run = candidate?.def.dateId === period ? candidate : null
    const current = period === getPeriodId(format.id, now) && !run?.pauseLocked
    const result = state.daily.results[period]?.[format.id]
    return (
      <TrialDetails
        key={`${format.id}|${period}`}
        inPanel={inPanel}
        autoPause={isTrialAutoPauseOn(state, format.id)}
        current={current}
        timePending={onlineTimeMs !== undefined && !canStartOnlineSprint(format.id, now, period)}
        def={run?.def ?? spec.def ?? generateDailyChallenge(period, format.id)}
        format={format}
        now={now}
        onAutoPause={enabled => actions.setTrialAutoPause(format.id, enabled)}
        onClose={close}
        onRunAction={({ kind, startedAt }) => {
          if (!run || run.startedAt !== startedAt) return 'This Sprint has already ended.'
          if (kind === 'restart' && !canRestartDailyRun(state, format.id, currentTime())) {
            setNow(currentTime())
            return 'This period ended. You can finish the Sprint or forfeit it.'
          }
          if (kind === 'restart') {
            const accepted = onlineTimeMs !== undefined ? actions.dailyRestart(format.id, period) : actions.dailyRestart(format.id)
            if (onlineTimeMs !== undefined && accepted === false) return 'Waiting for the current period to be confirmed.'
          }
          else {
            actions.dailyForfeit(format.id)
            if (openFormat === format.id) setOpenFormat(null)
          }
          close()
          return null
        }}
        onToggle={(key, enabled) => actions.dailyPlay(format.id, 'automation', { key, enabled })}
        onStart={draft => {
          const currentPeriod = getPeriodId(format.id, currentTime())
          if (currentPeriod !== period) {
            setNow(currentTime())
            if (!inPanel) setDetails({ format, period: currentPeriod })
            return
          }
          const accepted = (onlineTimeMs !== undefined || Object.keys(draft).length)
            ? actions.dailyStart(format.id, { period, automations: draft })
            : actions.dailyStart(format.id)
          if (onlineTimeMs !== undefined && accepted === false) return
          enterRun(format.id)
          close()
        }}
        period={period}
        result={result}
        reward={rewardText(format.id, period)}
        rewarded={Boolean(state.daily.rewarded?.[`${period}|${format.id}`])}
        run={run}
      />
    )
  }

  return (
    <div aria-label="sprints page">
      {openRun ? (
        <RunView
          actions={actions}
          format={openTrial}
          onBack={() => setOpenFormat(null)}
          onDetails={() => showDetails(openTrial)}
          run={openRun}
        />
      ) : (
        <>
          <StreakHeader>
            <span aria-label="sprint streak" title={`Next Checkpoint: ${streakRun}/${DAILY_STREAK_CHECKPOINT_RUN} unbroken Dailies`}>
              🔥 {streak}{streak > 0 ? ` (+${formatBonusPercent(streak * DAILY_STREAK_BONUS_PER_DAY)} speed)` : ''}
            </span>
            {(checkpoints > 0 || repair) && (
              <span aria-label="sprint checkpoint bonus" title={`${checkpoints} ${checkpoints === 1 ? 'Checkpoint' : 'Checkpoints'}`}>
                📍 {checkpoints}{checkpoints > 0 ? ` (+${formatBonusPercent(checkpoints * DAILY_CHECKPOINT_BONUS)} speed)` : ''}
              </span>
            )}
          </StreakHeader>
          <StreakStrip aria-label="Last 10 Daily Sprints">
            {streakDays.map(({ date, status, checkpoints: received }) => {
              const [glyph, description, tone] = STREAK_SYMBOLS[status]
              const label = `${date}: ${description}${received > 0 ? ` · ${receiptLabel(received)}` : ''}`
              return <StreakDay key={date} $tone={tone}
                aria-label={label} title={label}><StreakGlyph aria-hidden="true" $small={status === 'won'} $repairable={status === 'repairable'}>{glyph}</StreakGlyph>
                {received > 0 && <CheckpointPin aria-hidden="true">📍</CheckpointPin>}
              </StreakDay>
            })}
          </StreakStrip>
          {repair && (
            <StreakRepair aria-label="sprint checkpoints">
              <RepairButton aria-label={`repair ${repair.dates.length} missed ${repair.dates.length === 1 ? 'day' : 'days'} for ${repair.cost}`}
                title={checkpoints < repair.cost ? 'Not enough Checkpoints' : undefined}
                disabled={checkpoints < repair.cost} $pulse={checkpoints >= repair.cost}
                onClick={() => actions.dailyRepair()} type="button" variant="prestige">Repair · 📍 {repair.cost}</RepairButton>
            </StreakRepair>
          )}
          <CardList>
            {DAILY_FORMATS.map(format => {
              const run = state.daily.runs[format.id]
              const period = getPeriodId(format.id, now)
              const result = state.daily.results[period]?.[format.id]
              const reward = !run && !result && rewardText(format.id, period)
              const lastPeriod = run && (run.pauseLocked || run.def.dateId !== period)
              const paused = isDailyRunPaused(run, format.id, now)
              const verb = paused ? 'Resume' : 'Continue'
              const percent = run ? getPercent(run) : 0
              const hasDetails = Boolean(run || result)
              const teaser = run ? getSprintTeaser(run.def)
                : teasers[format.id]?.period === period ? teasers[format.id] : null
              return (
                <SidePanelItem id={format.id} key={format.id} title={`${format.cadenceLabel} Sprint`}>
                {item => { panelItems.current[format.id] = item; return (
                <Card $formatId={format.id} aria-label={`sprint ${format.id}`}>
                  <CardHead>
                    <Cadence $formatId={format.id}>{format.cadenceLabel}</Cadence>
                    <Muted>· {SHORT_LIMIT[format.id]}</Muted>
                    <ResetCountdown aria-label={`sprint ${format.id} reset`}>
                      Resets in {formatReset(getMsUntilNextPeriod(format.id, now) / 1000)}
                    </ResetCountdown>
                  </CardHead>
                  <TileTitle>{teaser?.title ?? `${format.cadenceLabel} Sprint`}</TileTitle>
                  <Teaser>{teaser?.hook ?? format.style}</Teaser>
                  <TileRow>
                    {(run || result || reward) && (
                      <Status $won={result?.lastOutcome === 'won' && !run}>
                        {run ? (
                          <>
                            {lastPeriod && <Muted>From {run.def.dateId} · </Muted>}
                            <strong>{paused ? 'Paused · ' : ''}{percent}% · {getRemaining(run)} left</strong>
                          </>
                        ) : result ? <TrialResult result={result} /> : (
                          <><strong>Not started</strong><br /><span aria-label={`sprint ${format.id} reward`} style={{ overflowWrap: 'anywhere' }}>{reward}</span></>
                        )}
                      </Status>
                    )}
                    {!run && !result && !reward && <Status>Not started</Status>}
                    <TileActions>
                      {hasDetails ? (
                        <SecondaryButton aria-controls={item.controls} aria-expanded={item.wide ? item.open : undefined} aria-label={`sprint ${format.id} details`} onClick={event => openDetails(format, item, event)} type="button" variant="plain">Details</SecondaryButton>
                      ) : (
                        <ActionButton $pulse={openedSprints[format.id] !== period} aria-controls={item.controls} aria-expanded={item.wide ? item.open : undefined} aria-label={`open sprint ${format.id}`} onClick={event => openDetails(format, item, event)} type="button" variant="prestige">Open</ActionButton>
                      )}
                      {!run && result && (
                        <ActionButton
                          aria-label={`reattempt sprint ${format.id}`}
                          disabled={onlineTimeMs !== undefined && !canStartOnlineSprint(format.id, now, period)}
                          onClick={() => (format.cadence === 'monthly' ? setPendingReplay(format) : replay(format.id))}
                          type="button"
                          variant="primary"
                        >
                          ↻ Replay
                        </ActionButton>
                      )}
                      {run && (
                        <ActionButton aria-label={`${verb.toLowerCase()} sprint ${format.id}`} onClick={() => enterRun(format.id)} type="button" variant="primary">▶ {verb}</ActionButton>
                      )}
                    </TileActions>
                  </TileRow>
                  {run && (
                    <CardBar
                      $formatId={format.id}
                      $percent={percent}
                      aria-label={`sprint ${format.id} progress`}
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={percent}
                      role="progressbar"
                    >
                      <span />
                    </CardBar>
                  )}
                  {item.wide && item.render(
                    <>
                      <MarkOpened formatId={format.id} onOpened={markOpened} period={run?.def.dateId ?? period} />
                      {trialDetailsFor({ format, period: run?.def.dateId ?? period }, { close: () => {}, inPanel: true })}
                    </>,
                  )}
                </Card>
                ) }}
                </SidePanelItem>
              )
            })}
          </CardList>
          {pendingRewards.length > 0 && (
            <RewardRow aria-label="pending Sprint rewards">
              <strong>Rewards pending</strong>
              <span>Stored or used automatically when there’s room.</span>
            </RewardRow>
          )}
          {afterSprints}
        </>
      )}
      {renderDetails()}
      <ConfirmDialog
        confirmLabel="Replay"
        onCancel={() => setPendingReplay(null)}
        onConfirm={() => {
          replay(pendingReplay.id)
          setPendingReplay(null)
        }}
        open={Boolean(pendingReplay)}
        title={pendingReplay ? `Replay ${pendingReplay.cadenceLabel} Sprint?` : ''}
      >
        {pendingReplay && `Starts a new run lasting ${pendingReplay.label}.`}
      </ConfirmDialog>
    </div>
  )
}

export default SprintsTab
