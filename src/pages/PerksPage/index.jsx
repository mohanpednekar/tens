import { SPRINTS_ENABLED } from 'services/config'
import { getFactoryTuningCost, getFactoryTuningLevel } from 'game/factoryTuning'
import BuyMaxToggle from 'components/BuyMaxToggle'
import BuyModeToggle from 'components/BuyModeToggle'
import Button, { ButtonIcon, ButtonLabel, VisuallyHidden } from 'components/Button'
import AutoBoostPresetPicker from 'components/AutoBoostPresetPicker'
import { SidePanelLayout, useSidePanelItem } from 'components/SidePanel'
import StatCard from 'components/StatCard'
import ItemDetails from 'components/ItemDetails'
import TrialRewardToggle from 'components/TrialRewardToggle'
import { getRewardChoice } from 'game/dailyChallenges'
import { getPurgeDividendNextCost, getPurgeDividendTerms } from 'game/purgeDividend.js'
import { ChallengeStartDialog } from 'pages/ChallengesPage/FactoryTab'
import { getChallengeTitle, getChallengeUnlockCondition } from 'game/challengeUi'
import Switch from 'components/Switch'
import {
  formatAmount,
  formatOfflineDuration,
  canBuyPurgeDividend,
  canBuyAutobuyerJumpStart,
  canBuyFactoryTuning,
  getScaleUpTunedBase,
  getOverclockTunedBase,
  canBuyScaleUpHeadStart,
  getScaleUpHeadStartCost,
  getScaleUpHeadStartLevel,
  getAutobuyerIntervalMaxLevel,
  getAutobuyerSpeedUpgradeMaxLevel,
  getAutobuyerBulkLevels,
  getAutomationIntervalMaxLevel,
  getAutomationIntervalSeconds,
  getAutomationIntervalUpgradeCost,
  getTierTickspeedIntervalMaxLevel,
  getTierTickspeedIntervalSeconds,
  getTierTickspeedIntervalUpgradeCost,
  isAutomationIntervalChainUnlocked,
  getAutobuyerIntervalSeconds,
  getAutobuyerIntervalUpgradeCost,
  getAutobuyerUnlockMilestone,
  getGlobalAutomationUnlockMilestone,
  getFlopsAutobuyerUnlockEra,
  getPrestigeDoublePpUpgradeCost,
  getPrestigePowersPerPp,
  getPrestigePpPerPower,
  getTierTickspeedAutobuyerMilestone,
  getLiveChallengeForAutomation,
  isChallengeCompleted,
  getActiveChallenge,
  getMaxOfflineSeconds,
  getSleepModeCapLevel,
  getSleepModeCapUpgradeCost,
  isBuyMaxUnlocked,
  isProductionFrozen,
  isOverflowModeUnlocked,
  getPrestigeProductionMultiplier,
  getPlaytimeProductionMultiplier,
  getCacheWarmTier,
  isChallengeUnlocked,
  canBuyAutoHyperscaler,
  canBuyEonUpgrade,
  canBuyHyperscaler,
  getEonUpgradeCost,
  getEonUpgradeLevel,
  getEonsAwarded,
  getHyperscalerEonCost,
  isEonUpgradeMaxed,
  getAutoPurgeSettings,
  isComputeCoreConversionUnlocked,
  isDailyChallengesAvailable,
} from 'game/engine'
import {
  AUTO_HYPERSCALER_EON_COST,
  AUTOBUYER_JUMP_START_COST,
  AUTO_PURGE_BEST_MULTIPLIER_OPTIONS,
  AUTO_PURGE_MAX_PP_EXPONENT,
  AUTO_PURGE_MIN_SECONDS_OPTIONS,
  COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC,
  EON_UPGRADE_BY_ID,
  HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL,
  CHALLENGE_DEFINITIONS,
  COMPUTE_MERGE_BOUNDARIES,
  COMPUTE_FLOPS_TIER_DEFINITIONS,
  OVERFLOW_MODE_MAX_INTERVAL_SECONDS,
  TIER_DEFINITIONS,
  CACHE_WARM_UNLOCK_COST,
  PURGE_DIVIDEND_MAX_LEVEL,
  MAX_OFFLINE_SECONDS,
  OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS,
  OFFLINE_PROGRESS_SPEED_MULTIPLIER,
  PLAYTIME_BONUS_PER_HOUR,
  PLAYTIME_BONUS_UNLOCK_COST,
  PRESTIGE_SPEED_BONUS_UNLOCK_COST,
  SLEEP_MODE_CAP_STEP_SECONDS,
} from 'game/layers'
import { getFirmwareAttentionDetails, mergeNavAttention, hasAffordableAutomationPerk, hasAffordablePrestigePerk } from 'game/navAttention'
import { useEffect, useImperativeHandle, useState } from 'react'
import styled, { useTheme } from 'styled-components'
import PageHeader, { PageNeighborContext, PageSubtitle, PageTabs } from 'components/PageHeader'
import { SwipeStage } from 'components/SwipeViews/SwipeStage'
import { PageIndicator } from 'components/SwipeViews/PageIndicator.jsx'
import { adjacentSwipeView, useSwipeViews } from 'components/SwipeViews/useSwipeViews'

// Firmware (formerly Perks) — its own AppNav destination (page id 'perks', revealed by isPerksPageRevealed), grouped by
// feature rather than by purchase kind, in two icon tabs:
// - 🤖 Automation: ONE row per automation covering its whole lifecycle — locked (🔒 milestone badge
//   or 🔓 PP unlock button) → owned (pause/resume Switch in the lead cell, `every <interval>` subtext,
//   ⏫ speed upgrade button). Global automations, tier autobuyers, tier tickspeed autobuyers, Auto
//   Boost, and Reboot-unlocked Compute autobuyers. Each milestone is shown exactly once, here.
// - ✦ Prestige: non-automation perks that stand on their own — Compression (leveled), Playtime
//   bonus (one-time PP), Overflow mode (milestone), and the Buy max purchasing toggle.

const RootDiv = styled.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`

// Affordability cue on the Automation/Prestige tabs — same green as AppNav attention dots.
const NavDot = styled.span`
  background: ${props => props.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`

// Each tab groups its rows into a handful of labeled categories — one StatCard per category with
// lean, unboxed rows separated by a thin divider, so N rows cost one card's worth of chrome.
const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`

const Category = styled(StatCard)`
  gap: 0.4rem;
`

const CategoryHeading = styled.h2`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`

// Every Prestige row is a CSS grid (label | action) so columns line up row-to-row regardless of
// content width. Fits a 320px phone.
const Row = styled.div`
  align-items: center;
  column-gap: 0.6rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  min-height: 2.75rem;
  padding: 0.35rem 0;
  /* The upgrade shown in the side panel on a wide iPad. */
  ${props => props.$selected && `box-shadow: inset 3px 0 0 ${props.theme.color.accent}; margin-left: -0.6rem; padding-left: 0.6rem;`}

  & + & {
    border-top: 1px solid ${props => props.theme.color.border};
  }

  & > :last-child {
    justify-self: end;
  }
`

// Automation categories lay their entries out as a grid of compact cells, optimised for the end
// state: a capped (maxed) automation is just "label + Switch" on one line — Flops cells go
// three-up on a phone, global cells one per row (tiers use TierPair below). Before the cap a terse interval sits inline in
// the head and the cell grows one line for its full-width upgrade/unlock button — an accepted trade-off.
const CellGrid = styled.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${props => (props.$narrow ? '4.75rem' : '18.5rem')}), 1fr));
`

// A tier's compact label: visible symbol, full name for assistive tech and the tooltip.
const TierSymbol = ({ tier }) => (
  <span title={tier.name} style={{ flexShrink: 0 }}>
    <VisuallyHidden>{tier.name}</VisuallyHidden>
    <span aria-hidden="true">{tier.symbol}</span>
  </span>
)

const Cell = styled.div`
  background: ${props => (props.$bare ? 'transparent' : props.theme.color.surfaceSunken)};
  border: ${props => (props.$bare ? 'none' : `1px solid ${props.theme.color.border}`)};
  border-radius: ${props => props.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
  font-size: ${props => (props.$narrow ? '0.88em' : '1em')};

  /* Narrow cells use a shorter track, not a scaled-down touch target. */
  ${props => props.$narrow && `
    & button[aria-pressed] {
      flex-shrink: 0;
      width: 2.2rem;
    }
  `}
  padding: ${props => (props.$bare ? '0' : '0.35rem 0.3rem 0.35rem 0.4rem')};
`

// One tier's two autobuyers, laid out like that tier's Factory row: symbol, then the ⚙ tickspeed
// autobuyer on the left half (the row's tickspeed button sits bottom-left) and the 🤖 autobuyer on the
// right half (the Buy button sits bottom-right). Same accent stripe as the Factory row. With both
// capped a tier is one line.
const TierPair = styled.div`
  align-items: start;
  background: ${props => props.theme.color.surfaceSunken};
  border: 1px solid ${props => props.theme.color.border};
  border-left: 3px solid ${props => props.$accent};
  border-radius: ${props => props.theme.radius.sm};
  column-gap: 0.3rem;
  display: grid;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  padding: 0.35rem 0.25rem 0.35rem 0.45rem;

  & > :first-child {
    align-items: center;
    display: flex;
    font-size: 0.88em;
    font-weight: 600;
    min-height: 1.9rem;
  }
`

const TierPairList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`

// Column headers over the tier table (same tracks as TierPair).
const TierTableHead = styled.div`
  color: ${props => props.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;

  & > :not(:first-child) { text-align: center; }
`

// Five-up tile grid (Challenges-style): fully upgraded tier autobuyers and every Compute autobuyer.
const TileGrid = styled.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${props => props.$paired
      ? 'repeat(auto-fill, minmax(min(100%, 4rem), 1fr))'
      : 'repeat(5, minmax(0, 1fr))'};
  }
`

const Tile = styled.div`
  align-items: center;
  aspect-ratio: 1.25;
  background: ${props => (props.$on ? `color-mix(in srgb, ${props.theme.color.good} 14%, ${props.theme.color.surface})` : props.theme.color.surface)};
  border: 1px solid ${props => (props.$on ? props.theme.color.good : props.theme.color.border)};
  border-radius: ${props => props.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 2px;
  justify-content: center;
  min-width: 0;
  padding: 2px;
`

const TileSymbol = styled.span`
  color: ${props => props.$color ?? props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${props => (props.$dimmed ? 0.55 : 1)};
`

const TileToggles = styled.span`
  display: flex;
  gap: 4px;
`

// Small on/paused toggle inside a tile — same accessible name and aria-pressed contract as Switch.
const TileToggle = styled.button`
  align-items: center;
  background: none;
  border: 0;
  border-radius: ${props => props.theme.radius.sm};
  color: ${props => props.theme.color.textMuted};
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 0.72rem;
  gap: 2px;
  justify-content: center;
  min-height: 28px;
  min-width: 28px;
  padding: 0 2px;

  &::after {
    // Filled when on, a hollow ring when off: the state reads by shape too, not by colour alone.
    background: ${props => (props.$on ? props.theme.color.good : 'transparent')};
    border-radius: 50%;
    box-shadow: ${props => (props.$on ? 'none' : `inset 0 0 0 1.5px ${props.theme.color.borderStrong}`)};
    content: '';
    display: inline-block;
    height: 8px;
    width: 8px;
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 1px;
  }
`

const TileLock = styled.span`
  color: ${props => props.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`

const CellHead = styled.div`
  align-items: center;
  display: flex;
  /* $wrap (inline-action cells): when a long cost won't fit, the button drops to its own line
     instead of the name collapsing to an ellipsis — one line whenever it fits. */
  flex-wrap: ${props => (props.$wrap ? 'wrap' : 'nowrap')};
  gap: 0.15rem;
  row-gap: 0.3rem;
  justify-content: space-between;
  min-height: 1.9rem;

  ${props => props.$wrap && `
    display: grid;
    grid-template-columns: ${props.$narrow ? 'minmax(0, 1fr)' : 'minmax(0, 45fr) minmax(0, 55fr)'};
    column-gap: 0.4rem;
    ${props.$narrow ? '& > span:first-child { position: absolute; }' : ''}
  `}

  & > span:first-child {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    ${props => props.$wrap && !props.$narrow && `
      overflow: visible;
      text-overflow: clip;
      white-space: normal;
      overflow-wrap: anywhere;
    `}
  }
`

// Current interval (or bulk) inline in a cell's head, between label and Switch — never its own line.
const AutomationControls = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  justify-content: center;
  min-width: 0;

  & > span {
    margin-inline: 0;
  }
`

const InlineMeta = styled.span`
  color: ${props => props.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.8em;
  font-weight: 400;
  margin-left: auto;
  white-space: nowrap;

  ${props => props.$wide && `
    margin-left: 0;
    min-width: 2.9em;
    text-align: right;
  `}
`

// Wide (global) cells keep their upgrade/unlock button on the head line itself, right-aligned.
// Narrow tier cells use it too: the 🏁/🔒 challenge chip or ⏫ cost sits on the same line as the
// Switch and only drops below when it genuinely doesn't fit.
const InlineAction = styled.span`
  flex-shrink: 0;

  /* Wide rows: a fixed-width action column keeps the Switch at the same x on every row. */
  ${props => !props.$narrow && `
    min-width: 4.2rem;

    & > button {
      width: 100%;
    }
  `}

  & > button {
    min-width: 3.75rem;
    padding: 0.35em 0.5em;
  }

  /* Glyph dropped inline (colour already says upgrade vs unlock) so the name keeps its width. */
  & > button > :first-child {
    display: none;
  }

  ${props => props.$narrow && `
    flex-shrink: 0;
    margin-left: auto;
    /* Common minimum so a wide cost (1,000 PP) doesn't shift its row's interval/Switch columns. */
    min-width: 4.4rem;

    && > button {
      white-space: nowrap;
      width: 100%;
      font-size: 0.78rem;
      min-height: 28px;
      min-width: 0;
      padding: 0.15em 0.45em;
    }
  `}
`

// Full-width action under a cell's head (upgrade or unlock button). Narrow cells drop the button's
// leading glyph (its colour already says upgrade vs unlock) so the PP cost keeps the whole width.
const CellAction = styled.div`
  & > button {
    min-width: 0;
    padding-left: 0.4em;
    padding-right: 0.4em;
    width: 100%;
  }

  ${props => props.$narrow && `
    & > button > :first-child {
      display: none;
    }

    /* Long costs (1.6e15 PP) wrap rather than ellipsize, so the price is never hidden. */
    & > button > span {
      overflow: visible;
      overflow-wrap: anywhere;
      white-space: normal;
    }
  `}
`

const RowLabel = styled.span`
  font-weight: 600;
  min-width: 0;
`

// Leading icon in a fixed-width, centered cell so every row's name starts at the same x, whether
// the glyph is a wide emoji or a narrow text symbol (✦, ♾, ⚙).
const RowIcon = styled.span.attrs({ 'aria-hidden': true })`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`

// The automation's icon doubling as its live status ("<name> active|paused"), dimmed while paused.
const StatusIcon = styled.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${props => (props.$dimmed ? 0.55 : 1)};
  text-align: center;
  width: 1.5em;
`

const RowLabelStack = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`

const NameButton = styled.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  min-block-size: 44px;
  min-inline-size: 44px;
  overflow-wrap: anywhere;
  padding: 0;
  text-align: left;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

// Expanded upgrade description: full row width under the label/action pair.
const Details = styled.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`

const RowControls = styled.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`

// Indented past the label's RowIcon cell (1.5em of the label's font + its margin) so it lines up
// with the name above it.
const SubText = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`

const PpButton = styled(Button)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`

// $dimmed is the "paused"/"locked" signal — icon-only content, state spelled out in aria-label/title.
const Badge = styled.span`
  align-items: center;
  color: ${props => props.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${props => (props.$dimmed ? 0.55 : 1)};
  white-space: nowrap;
`

const progressPercent = (numerator, denominator) => Math.min(100, Math.round((numerator / denominator) * 100))

// A free milestone unlock (prestige- or era-count based) not reached yet: 🔒 + target with a hidden
// progressbar (aria-label "<subject> unlocks at <unit> N"). Once reached, the row shows its Switch.
const MilestoneBadge = ({ icon, subject, unit, milestone, current, progressLabel, display }) => {
  const theme = useTheme()
  return (
    <RowControls>
      <Badge
        $color={theme.color.disabled}
        $dimmed
        aria-label={`${subject} unlocks at ${unit} ${milestone}`}
        title={`${subject} — unlocks at ${unit} ${milestone} (you're at ${unit} ${current})`}
      >
        {display ?? <>{icon && `${icon} `}🔒 {milestone}</>}
      </Badge>
      <VisuallyHidden
        role="progressbar"
        aria-label={progressLabel}
        aria-valuenow={Math.min(current, milestone)}
        aria-valuemin={0}
        aria-valuemax={milestone}
      />
    </RowControls>
  )
}

// Static "already owned" marker for a one-time unlock with nothing further to control here.
const UnlockedBadge = ({ name, icon, title }) => {
  const theme = useTheme()
  return (
    <Badge $color={theme.color.good} aria-label={`${name} unlocked`} title={title ?? `${name} unlocked`}>
      {icon} ✓
    </Badge>
  )
}

// PP-costed purchase button with the shared live progress fill + hidden progressbar.
const PpPurchaseButton = ({ ariaLabel, color, cost, points, disabled, onClick, title, icon, label, progressLabel }) => (
  <PpButton
    aria-label={ariaLabel}
    color={disabled ? 'darkgrey' : color}
    disabled={disabled}
    onClick={onClick}
    title={title}
    type="button"
    $progress={progressPercent(points, cost)}
    $progressColor={color}
  >
    <ButtonIcon>{icon}</ButtonIcon>
    <ButtonLabel>{label}</ButtonLabel>
    <VisuallyHidden
      role="progressbar"
      aria-label={progressLabel}
      aria-valuenow={Math.min(points, cost)}
      aria-valuemin={0}
      aria-valuemax={cost}
    />
  </PpButton>
)

// Raise the touchable track above the platform minimum without zooming down its hit area.
const AutomationSwitch = styled(Switch)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`

// One automation's whole lifecycle in a single compact cell (see CellGrid).
// Head: label + (Switch once owned and pausable | `ownedBadge` | 🔒 `lockedBadge` milestone).
// `subText` (compact interval, e.g. `2.9s` / `×8`) sits inline in the head. Below the head, only while
// there's something left to buy: the full-width `ownedAction` (⏫ speed upgrade) or `lockedAction`
// (🔓 PP unlock) — or, with `inlineAction` (wide global cells), the same button at the end of the head
// line — one line whenever it fits (the head wraps rather than ellipsizing the name). Capped → head only.
const AutomationRow = ({ ariaLabel, narrow = false, bare = false, inlineAction = false, upgrades = false, icon, name, label = name, owned, enabled = true, onToggle, toggleLabel, statusTitle, title, subText, lockedBadge, lockedAction, ownedBadge, ownedAction }) => {
  const status = `${name} ${enabled ? 'active' : 'paused'}`
  const action = upgrades || !inlineAction ? (owned ? ownedAction : lockedAction) : null
  const toggle = upgrades ? null : onToggle
  const controls = (
    <>
      {owned && subText && <InlineMeta $wide={!narrow}>{subText}</InlineMeta>}
      {/* Action remains to the left of the Switch. */}
      {inlineAction && action && <InlineAction $narrow={narrow}>{action}</InlineAction>}
      {owned && toggle && (
        <AutomationSwitch
          $on={enabled}
          aria-label={toggleLabel}
          aria-pressed={enabled}
          onClick={toggle}
          title={`${enabled ? 'Pause' : 'Resume'} ${toggleLabel}`}
        />
      )}
      {owned && !toggle && ownedBadge}
      {upgrades && !owned && lockedBadge}
    </>
  )
  return (
    <Cell $bare={bare} $narrow={narrow} aria-label={ariaLabel} title={title}>
      <CellHead $narrow={narrow} $wrap={inlineAction}>
        <RowLabel>
          {/* Icon-less cells (tier/Flops lists, whose category heading names the kind) keep the
              status for assistive tech only — the Switch already shows it visually. */}
          {owned && toggle && !icon && (
            <VisuallyHidden role="img" aria-label={status}>{enabled ? 'active ' : 'paused '}</VisuallyHidden>
          )}
          {icon && (owned && toggle ? (
            <StatusIcon $dimmed={!enabled} role="img" aria-label={status} title={statusTitle}>{icon}</StatusIcon>
          ) : (
            <RowIcon>{icon}</RowIcon>
          ))}
          {label}
        </RowLabel>
        {inlineAction ? <AutomationControls data-automation-controls>{controls}</AutomationControls> : controls}
      </CellHead>
      {!inlineAction && action && <CellAction $narrow={narrow}>{action}</CellAction>}
    </Cell>
  )
}

export const PERKS_TABS = [
  { id: 'automation', icon: '🤖', label: 'Automation', ariaLabel: 'open automation', title: 'Automation — unlock, pause/resume and speed up every automation' },
  { id: 'upgrades', icon: '⏫', label: 'Upgrades', ariaLabel: 'open upgrade controls', title: 'Unlock and upgrade automations' },
  { id: 'prestige', icon: '✦', label: 'Prestige', ariaLabel: 'open prestige', title: 'Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max' },
]

const StepperGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${props => props.theme.color.text};
`
const StepperValue = styled.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`
const StepperButton = styled(Button)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`

// The Hyperscale page uses the same upgrade rows as Firmware.
export function KernelUpgrades({ game }) {
  const { state, actions } = game
  const theme = useTheme()
  const kernelBalance = state.eons?.balance ?? 0
  const kernelCostButton = ({ ariaLabel, cost, disabled, onClick, progressLabel }) => (
    <PpPurchaseButton
      ariaLabel={ariaLabel}
      color={theme.mode === 'dark' ? '#a78bfa' : '#6d28d9'}
      cost={cost}
      disabled={disabled}
      icon="🏷️"
      label={`${formatAmount(cost)} ${cost === 1 ? 'Kernel' : 'Kernels'}`}
      onClick={onClick}
      points={kernelBalance}
      progressLabel={progressLabel}
    />
  )

  const pctPerSecond = rate => `${formatAmount(rate * 100)}%/s`
  const hyperscalers = state.hyperscalerCount ?? 0
  const efficiencyLevel = getEonUpgradeLevel(state, 'hyperscalerEfficiency')
  const efficiencyMaxed = isEonUpgradeMaxed(state, 'hyperscalerEfficiency')
  const baseRate = COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC
  const rateAt = level => baseRate + level * HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL
  const efficiencyCost = getEonUpgradeCost('hyperscalerEfficiency', efficiencyLevel)
  const amplifierLevel = getEonUpgradeLevel(state, 'eonAmplifier')
  const amplifierMaxed = isEonUpgradeMaxed(state, 'eonAmplifier')
  const amplifierCost = getEonUpgradeCost('eonAmplifier', amplifierLevel)
  const autoUnlocked = Boolean(state.eonsUpgrades?.autoHyperscalerUnlocked)
  const autoEnabled = state.eonsUpgrades?.autoHyperscalerEnabled ?? true
  const hyperscalerCost = getHyperscalerEonCost(hyperscalers)
  return (
    <Category aria-label="kernels category">
      <CategoryHeading>Kernel upgrades</CategoryHeading>
      <UpgradeRow
        onOpen={actions?.recordTitleDescriptionOpened}
        ariaLabel="hyperscaler upgrade"
        details={{ stats: [['Flops per second', pctPerSecond(rateAt(efficiencyLevel)), 'Per hyperscaler']], note: 'Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.' }}
        icon="☁"
        name="Hyperscaler"
        value={`${hyperscalers} owned · +${pctPerSecond(rateAt(efficiencyLevel))} each`}
      >
        {kernelCostButton({ ariaLabel: `Buy hyperscaler for ${formatAmount(hyperscalerCost)} Kernels`, cost: hyperscalerCost, disabled: !canBuyHyperscaler(state), onClick: actions.buyHyperscaler, progressLabel: 'Hyperscaler Kernel progress' })}
      </UpgradeRow>
      <UpgradeRow
        onOpen={actions?.recordTitleDescriptionOpened}
        ariaLabel="hyperscaler efficiency upgrade"
        details={{ stats: [['Per level', pctPerSecond(HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL), 'Flops per second'], ['Level', `${efficiencyLevel} / ${EON_UPGRADE_BY_ID.hyperscalerEfficiency.maxLevel}`]] }}
        icon="⚙"
        name="Hyperscaler efficiency"
        value={efficiencyMaxed ? `Level ${efficiencyLevel} (max)` : `+${pctPerSecond(rateAt(efficiencyLevel))} → +${pctPerSecond(rateAt(efficiencyLevel + 1))} each`}
      >
        {efficiencyMaxed ? <UnlockedBadge icon="⚙" name="Hyperscaler efficiency" /> : kernelCostButton({ ariaLabel: `Buy hyperscaler efficiency for ${formatAmount(efficiencyCost)} Kernels`, cost: efficiencyCost, disabled: !canBuyEonUpgrade(state, 'hyperscalerEfficiency'), onClick: () => actions.buyEonUpgrade('hyperscalerEfficiency'), progressLabel: 'Hyperscaler efficiency Kernel progress' })}
      </UpgradeRow>
      <UpgradeRow
        onOpen={actions?.recordTitleDescriptionOpened}
        ariaLabel="kernel amplifier upgrade"
        details={{ stats: [['Per level', '×10', 'Kernels per Reboot'], ['Level', `${amplifierLevel} / ${EON_UPGRADE_BY_ID.eonAmplifier.maxLevel}`]] }}
        icon="🔆"
        name="Kernel amplifier"
        value={amplifierMaxed ? `${formatAmount(getEonsAwarded(state))} Kernels per Reboot (max)` : `${formatAmount(getEonsAwarded(state))} → ${formatAmount(getEonsAwarded({ ...state, eonsUpgrades: { ...state.eonsUpgrades, eonAmplifierLevel: amplifierLevel + 1 } }))} Kernels per Reboot`}
      >
        {amplifierMaxed ? <UnlockedBadge icon="🔆" name="Kernel amplifier" /> : kernelCostButton({ ariaLabel: `Buy kernel amplifier for ${formatAmount(amplifierCost)} Kernels`, cost: amplifierCost, disabled: !canBuyEonUpgrade(state, 'eonAmplifier'), onClick: () => actions.buyEonUpgrade('eonAmplifier'), progressLabel: 'Kernel amplifier Kernel progress' })}
      </UpgradeRow>
      <UpgradeRow
        onOpen={actions?.recordTitleDescriptionOpened}
        ariaLabel="auto hyperscaler upgrade"
        details={{ stats: [['Auto-buy', 'When affordable'], ['Purchase', 'Permanent']], note: 'Pause to save Kernels for other upgrades.' }}
        icon="🤖"
        name="Auto Hyperscaler"
        value={autoUnlocked ? null : 'Buys hyperscalers for you'}
      >
        {autoUnlocked ? (
          <AutomationSwitch
            $on={autoEnabled}
            aria-label="Auto Hyperscaler"
            aria-pressed={autoEnabled}
            onClick={() => actions.setAutoHyperscalerEnabled(!autoEnabled)}
            title={`${autoEnabled ? 'Pause' : 'Resume'} Auto Hyperscaler`}
          />
        ) : kernelCostButton({ ariaLabel: `Unlock Auto Hyperscaler for ${AUTO_HYPERSCALER_EON_COST} Kernels`, cost: AUTO_HYPERSCALER_EON_COST, disabled: !canBuyAutoHyperscaler(state), onClick: actions.buyAutoHyperscaler, progressLabel: 'Auto Hyperscaler Kernel progress' })}
      </UpgradeRow>
    </Category>
  )
}

const formatInterval = ms => (ms >= 1000 ? `${Math.round(ms) / 1000} s` : `${Math.round(ms * 10) / 10} ms`)
// Terse inline form for cell heads: `64s`, `2.9s`, `212ms`.
const formatIntervalShort = ms => (ms >= 1000 ? `${Number((ms / 1000).toFixed(ms >= 10000 ? 0 : 1))}s` : `${Math.round(ms)}ms`)

const formatMultiplier = value => String(Number(value.toFixed(2)))
const formatHours = seconds => `${Number((seconds / 3600).toFixed(1))}h`
// Compression in digits past 1 Googol (one power of ten = one more digit): "1 PP per 64 → 32 extra digits",
// then "2 → 4 PP per extra digit".
const compressionStep = level => {
  const nextPpPerPower = getPrestigePpPerPower(level + 1)
  if (nextPpPerPower > 1) return `${formatAmount(getPrestigePpPerPower(level))} → ${formatAmount(nextPpPerPower)} PP per extra digit`
  const [now, next] = [getPrestigePowersPerPp(level), getPrestigePowersPerPp(level + 1)]
  return `1 PP per ${formatAmount(now)} → ${formatAmount(next)} extra digit${next === 1 ? '' : 's'}`
}

// One upgrade: the name (the only toggle) opens its details; the line under it is one short, plain
// summary — usually now → after buying, or the current effect once owned/maxed. On a wide single-screen
// iPad the details open in the side panel instead (components/SidePanel); the panel body is a column so
// more sections can join it later.
const UpgradeRow = ({ ariaLabel, icon, name, value, details, onOpen, children }) => {
  const item = useSidePanelItem(ariaLabel ?? name, { title: name })
  return (
    <Row $selected={item.wide && item.open} aria-label={ariaLabel}>
      <RowLabelStack>
        <RowLabel>
          <NameButton aria-controls={item.controls} aria-expanded={item.open} aria-label={`${name} details`} onClick={event => {
            if (!item.open) onOpen?.()
            item.toggle(event)
          }} type="button">
            <RowIcon>{icon}</RowIcon>{name}
          </NameButton>
        </RowLabel>
        {value && <SubText aria-label={`${name} value`}>{value}</SubText>}
      </RowLabelStack>
      {children}
      {item.render(item.wide ? (
        <PanelBody aria-label={`${name} description`}>
          {value && <PanelSummary>{value}</PanelSummary>}
          <ItemDetails {...details} />
        </PanelBody>
      ) : <Details aria-label={`${name} description`}><ItemDetails {...details} /></Details>)}
    </Row>
  )
}

const PanelBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`
// The row's one-line summary (now → after buying, or what it does once owned), in full.
const PanelSummary = styled.p`
  font-weight: 600;
  margin: 0;
`
const GLOBAL_AUTOMATIONS = [
  { key: 'speedUp', name: 'Auto Accelerate', icon: '🌐', owned: s => s.autoGlobalTickspeed ?? false, enabled: s => s.autoGlobalTickspeedEnabled ?? true, setEnabled: 'setAutoGlobalTickspeedEnabled' },
  { key: 'scaleUp', name: 'Auto Scale Up', icon: '⏩', owned: s => s.autoScaleUp ?? false, enabled: s => s.autoScaleUpEnabled ?? true, setEnabled: 'setAutoScaleUpEnabled', statusTitle: enabled => (enabled ? "Scale Up triggers automatically the instant it's eligible" : 'Auto Scale Up is paused — it will not trigger until resumed') },
  { key: 'restage', name: 'Auto Restage', icon: '🧬', owned: s => s.autoXpTickspeed ?? false, enabled: s => s.autoXpTickspeedEnabled ?? true, setEnabled: 'setAutoXpTickspeedEnabled' },
  { key: 'overclock', name: 'Auto Overclock', icon: '🚀', owned: s => s.autoOverclock ?? false, enabled: s => s.autoOverclockEnabled ?? true, setEnabled: 'setAutoOverclockEnabled' },
  { key: 'purge', name: 'Auto Purge', icon: '✦', owned: s => (s.autoPurge ?? null) !== null, enabled: s => s.autoPurgeEnabled ?? true, setEnabled: 'setAutoPurgeEnabled' },
]

const PerksPage = ({ game, ref, onTabChange, tabletSinglePage = false, fullScreens = false }) => {
  const { state, actions } = game
  const theme = useTheme()
  const { purge } = state
  const points = purge.points ?? 0
  const purgeCount = purge.count ?? 0
  const eraCount = state.era?.count ?? 0
  const isFirstRun = purgeCount === 0
  const isFrozen = isProductionFrozen(state)

  const [tabChoice, setTab] = useState('automation')
  const [pendingChallengeId, setPendingChallengeId] = useState(null)
  const activeChallenge = getActiveChallenge(state)

  const doublePpLevel = state.prestigeDoublePpLevel ?? 0
  const doublePpCost = getPrestigeDoublePpUpgradeCost(doublePpLevel)
  const canBuyDoublePp = !isFirstRun && points >= doublePpCost

  const canBuySpeedBonus = !state.prestigeSpeedBonusUnlocked && points >= PRESTIGE_SPEED_BONUS_UNLOCK_COST
  const speedBonusMultiplier = getPrestigeProductionMultiplier(purgeCount, true)
  const canBuyPlaytimeBonus = !state.playtimeBonusUnlocked && points >= PLAYTIME_BONUS_UNLOCK_COST
  const sleepCapLevel = getSleepModeCapLevel(state)
  const sleepCapCost = getSleepModeCapUpgradeCost(sleepCapLevel)
  const sleepCapLabel = formatHours(getMaxOfflineSeconds(state))
  const sleepCapNextLabel = formatHours(getMaxOfflineSeconds({ ...state, sleepModeCapLevel: sleepCapLevel + 1 }))
  const sleepCapStepLabel = formatHours(SLEEP_MODE_CAP_STEP_SECONDS)
  const canBuyCacheWarm = !state.cacheWarmUnlocked && points >= CACHE_WARM_UNLOCK_COST
  const cacheWarmTier = getCacheWarmTier(state)
  const headStartLevel = getScaleUpHeadStartLevel(state)
  const headStartCost = getScaleUpHeadStartCost(state)
  const dividendLevel = purge.dividend?.level ?? 0
  const dividendNextCost = getPurgeDividendNextCost(purge.dividend)
  const dividendNextLevel = dividendNextCost === null ? dividendLevel : dividendLevel + 1
  const { amount: dividendAmount, interval: dividendInterval } = getPurgeDividendTerms(purge.dividend, Math.max(1, dividendLevel))
  const percentFor = level => Math.round(level * 100 / PURGE_DIVIDEND_MAX_LEVEL)
  const dividendStatus = activeChallenge ? 'Paused in Challenge' : dividendInterval > 0
    ? `+${formatAmount(dividendAmount)} PP every ${dividendInterval < 60 ? `${formatAmount(dividendInterval)}s` : formatOfflineDuration(dividendInterval)}`
    : 'Complete a timed Purge'

  const playtimeMultiplierIfOwned = getPlaytimeProductionMultiplier({ ...state, playtimeBonusUnlocked: true })

  // Auto-charge itself is bought per boundary on Power; Firmware holds its pause switch. Auto Boost is automatic once any
  // boundary is automated (no purchase); its on/off switch and preset live here too.
  const isAnyAutoChargeUnlocked = COMPUTE_MERGE_BOUNDARIES.some(boundary => Boolean(state.intro?.[boundary.autoFlagField]))
  const autoChargeEnabled = state.computeAutoChargeEnabled ?? true
  const autoBoostEnabled = state.intro?.computeAutoBoostEnabled ?? true

  // Progressive reveal: owned automations plus the next one to unlock (lists are in prerequisite order);
  // later locked rows stay hidden.
  const revealUpToNext = (items, isOwned) => {
    const firstLocked = items.findIndex(item => !isOwned(item))
    return firstLocked === -1 ? items : items.filter((item, index) => index <= firstLocked || isOwned(item))
  }
  const visibleGlobalAutomations = revealUpToNext(GLOBAL_AUTOMATIONS, auto => auto.owned(state))
  const visibleAutobuyerTiers = revealUpToNext(
    TIER_DEFINITIONS,
    tier => (state.autobuyers?.[tier.id] ?? null) !== null || Boolean(state.tierTickspeedAutobuyer?.[tier.id]),
  )
  // Each tab shows only once it holds something usable: Automation after the first Purge (or with a Power automation),
  // Prestige after the first Purge (or with an unlocked Buy max). The chosen tab falls back to the first visible one.
  const hasPurged = purgeCount >= 1 || eraCount >= 1
  const buyMaxOwned = isBuyMaxUnlocked(state)
  const tabs = [
    ...PERKS_TABS.filter(item => (item.id === 'automation' ? hasPurged || isAnyAutoChargeUnlocked : item.id === 'upgrades' ? hasPurged : hasPurged || buyMaxOwned)),
  ]
  const tab = tabs.some(item => item.id === tabChoice) ? tabChoice : tabs[0]?.id
  useEffect(() => { onTabChange?.(tab); return () => onTabChange?.(null) }, [onTabChange, tab])
  const swipe = useSwipeViews(tabs, tab, setTab, { inner: true, dark: theme.mode === 'dark' })
  useImperativeHandle(ref, () => ({
    cycleTab() {
      if (tabs.length < 2) return
      setTab(current => {
        const index = tabs.findIndex(item => item.id === current)
        return tabs[(Math.max(index, 0) + 1) % tabs.length].id
      })
    },
  }))

  const tabDots = {
    upgrades: hasAffordableAutomationPerk(state) && 'automation upgrade available',
    prestige: hasAffordablePrestigePerk(state) && 'prestige perk available',
  }

  // ⏫ speed-upgrade button shared by every owned automation's row (hidden once maxed).
  const speedUpgradeButton = ({ maxed, cost, ariaLabel, label, onClick, progressLabel, title }) => (maxed ? null : (
    <PpPurchaseButton
      ariaLabel={ariaLabel}
      color="#34d399"
      cost={cost}
      disabled={isFrozen || points < cost}
      icon="⏫"
      label={label ?? `${formatAmount(cost)} PP`}
      onClick={onClick}
      points={points}
      progressLabel={progressLabel}
      title={title}
    />
  ))

  // Inline start control standing where the speed upgrade will go, until the challenge is completed.
  const challengeStartButton = def => (!isChallengeUnlocked(state, def.id) ? (
    <Button
      aria-label={`Challenge ${def.id} ${getChallengeUnlockCondition(def).toLowerCase()}`}
      disabled
      title={getChallengeUnlockCondition(def)}
      type="button"
      variant="prestige"
    >
      🔒 {def.id}
    </Button>
  ) : (
    <Button
      aria-label={`Start challenge ${getChallengeTitle(def)} to unlock ${def.target} speed upgrades${activeChallenge ? ' (disabled: another challenge is active)' : ''}`}
      disabled={Boolean(activeChallenge)}
      onClick={() => setPendingChallengeId(def.id)}
      title={`Complete challenge ${def.id} to unlock this automation's speed upgrades`}
      type="button"
      variant="prestige"
    >
      🏁 {def.id}
    </Button>
  ))

  // The live, not-yet-completed challenge standing in for an automation's speed upgrade, if any.
  const gateChallengeFor = (kind, key) => {
    const def = getLiveChallengeForAutomation(kind, key)
    return def && !isChallengeCompleted(state, def.id) ? def : null
  }

  // Once every tier's tickspeed autobuyer and autobuyer is owned and fully upgraded (no gate challenge
  // left), the tier table collapses to a Challenges-style tile grid of pause toggles.
  const tierAutomationFullyUpgraded = TIER_DEFINITIONS.every(tier => {
    const level = state.autobuyerIntervalLevels?.[tier.id] ?? 0
    const tickLevel = state.tierTickspeedIntervalLevels?.[tier.id] ?? 0
    return (state.autobuyers[tier.id] ?? null) !== null
      && Boolean(state.tierTickspeedAutobuyer?.[tier.id])
      && level >= getAutobuyerSpeedUpgradeMaxLevel(tier.id)
      && tickLevel >= getTierTickspeedIntervalMaxLevel()
      && !gateChallengeFor('tierTickspeed', tier.id)
      && !gateChallengeFor('tierAutobuyer', tier.id)
  })

  // Auto Purge conditions (optional; every one narrows WHEN it fires after Money reaches the Purge goal).
  const renderAutoPurgeConditions = () => {
    const settings = getAutoPurgeSettings(state)
    const step = (options, current, dir) => {
      const index = Math.max(0, options.indexOf(current))
      return options[Math.min(options.length - 1, Math.max(0, index + dir))]
    }
    const formatSeconds = seconds => (seconds === 0 ? 'Off' : seconds >= 3600 ? `${seconds / 3600} h` : seconds >= 60 ? `${seconds / 60} min` : `${seconds} s`)
    const ppOptions = Array.from({ length: AUTO_PURGE_MAX_PP_EXPONENT + 1 }, (_, i) => i)
    const rows = [
      { key: 'targetPpExponent', icon: '✦', name: 'Purge at PP', options: ppOptions, label: v => (v === 0 ? 'Off' : `10^${v} PP`), details: { stats: [['Trigger', 'Reach the selected PP'], ['Needs', 'Overflow']], note: 'Manual Purge still works.' } },
      { key: 'minSeconds', icon: '⏳', name: 'Minimum time', options: AUTO_PURGE_MIN_SECONDS_OPTIONS, label: formatSeconds, details: { stats: [['Trigger', 'Selected time since last Purge'], ['Also needs', '1 Googol Bytes']] } },
      { key: 'bestMultiplier', icon: '📈', name: 'Best PP multiple', options: AUTO_PURGE_BEST_MULTIPLIER_OPTIONS, label: v => (v === 0 ? 'Off' : `×${v}`), details: { stats: [['Trigger', 'Selected multiple of best PP'], ['Needs', 'Overflow']], note: 'Only Purges since the last Reboot count toward the record.' } },
    ]
    return (
      <>
        {rows.map(row => {
          const current = settings[row.key]
          const prev = step(row.options, current, -1)
          const next = step(row.options, current, 1)
          return (
            <UpgradeRow onOpen={actions?.recordTitleDescriptionOpened} ariaLabel={`auto purge ${row.name.toLowerCase()} setting`} details={row.details} icon={row.icon} key={row.key} name={row.name}>
              <StepperGroup role="group" aria-label={`${row.name} stepper`}>
                <StepperButton aria-label={`Decrease ${row.name}`} disabled={prev === current} onClick={() => actions.setAutoPurgeSetting(row.key, prev)} type="button">−</StepperButton>
                <StepperValue aria-label={`${row.name} value`}>{row.label(current)}</StepperValue>
                <StepperButton aria-label={`Increase ${row.name}`} disabled={next === current} onClick={() => actions.setAutoPurgeSetting(row.key, next)} type="button">+</StepperButton>
              </StepperGroup>
            </UpgradeRow>
          )
        })}
      </>
    )
  }

  const renderAutomation = (upgrades = false) => (
    <List aria-label={upgrades ? 'upgrades firmware page' : 'automation firmware page'}>
      {!upgrades && hasPurged && <Button type="button" onClick={() => setTab('upgrades')}>Automation upgrades</Button>}
      {hasPurged && (
      <Category aria-label="global automation category">
        <CategoryHeading>Global Automation</CategoryHeading>
        <CellGrid>
        {/* Owned rows + the next one, in prerequisite order; the engine re-checks every gate. */}
        {visibleGlobalAutomations.filter(auto => upgrades || auto.owned(state)).map(auto => {
          const owned = auto.owned(state)
          const enabled = auto.enabled(state)
          const chainUnlocked = isAutomationIntervalChainUnlocked(state, auto.key)
          const level = state.automationIntervalLevels?.[auto.key] ?? 0
          const maxed = level >= getAutomationIntervalMaxLevel(auto.key)
          const cost = getAutomationIntervalUpgradeCost(auto.key, level)
          const liveChallenge = getLiveChallengeForAutomation('global', auto.key)
          const gateChallenge = liveChallenge && !isChallengeCompleted(state, liveChallenge.id) ? liveChallenge : null
          return (
            <AutomationRow
              key={auto.key}
              ariaLabel={`${auto.name.toLowerCase()} row`}
              enabled={enabled}
              icon={auto.icon}
              inlineAction
              upgrades={upgrades}
              // The category heading already says "Automation", so the visible name drops "Auto";
              // every accessible name (status, Switch, buttons) keeps the full "Auto <feature>".
              label={auto.name.replace(/^Auto /, '')}
              lockedBadge={(
                <MilestoneBadge
                  current={purgeCount}
                  milestone={getGlobalAutomationUnlockMilestone(auto.key)}
                  progressLabel={`${auto.name} unlock milestone progress`}
                  subject={auto.name}
                  unit="Purge"
                />
              )}
              name={auto.name}
              onToggle={() => actions[auto.setEnabled](!enabled)}
              owned={owned}
              ownedAction={chainUnlocked ? (gateChallenge ? challengeStartButton(gateChallenge) : speedUpgradeButton({
                maxed,
                cost,
                ariaLabel: `Upgrade ${auto.name} speed to level ${level + 1} for ${formatAmount(cost)} Purge Points — interval ×0.9`,
                onClick: () => actions.buyAutomationIntervalUpgrade(auto.key),
                progressLabel: `${auto.name} speed PP progress`,
                title: "Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level",
              })) : null}
              statusTitle={auto.statusTitle?.(enabled)}
              subText={owned ? formatIntervalShort(getAutomationIntervalSeconds(state, auto.key) * 1000) : null}
              title={chainUnlocked && maxed ? `${auto.name}: every ${formatInterval(getAutomationIntervalSeconds(state, auto.key) * 1000)} (max)` : undefined}
              toggleLabel={`${auto.name} automation`}
            />
          )
        })}
        </CellGrid>
        {!upgrades && state.autoPurge != null && renderAutoPurgeConditions()}
      </Category>
      )}

      {hasPurged && (!upgrades || !tierAutomationFullyUpgraded) && (
      <Category aria-label="tier autobuyers category">
        <CategoryHeading>Tier Autobuyers</CategoryHeading>
        {tierAutomationFullyUpgraded ? (
          <TileGrid $paired aria-label="tier autobuyer tiles" role="group">
            {TIER_DEFINITIONS.map((tier, tierIndex) => {
              const enabled = state.autobuyersEnabled?.[tier.id] ?? true
              const tickEnabled = state.tierTickspeedAutobuyerEnabled?.[tier.id] ?? true
              const tickName = `${tier.name}'s tickspeed autobuyer`
              const unitName = `${tier.name}'s autobuyer`
              return (
                <Tile $on={enabled && tickEnabled} aria-label={`${tier.name} automation`} key={tier.id} title={`${tier.name}: tickspeed autobuyer and autobuyer fully upgraded`}>
                  <TileSymbol $color={theme.tierAccents[tierIndex % theme.tierAccents.length]}>
                    <TierSymbol tier={tier} />
                  </TileSymbol>
                  <TileToggles>
                    <VisuallyHidden role="img" aria-label={`${tickName} ${tickEnabled ? 'active' : 'paused'}`} />
                    <TileToggle $on={tickEnabled} aria-label={tickName} aria-pressed={tickEnabled} onClick={() => actions.setTierTickspeedAutobuyerEnabled(tier.id, !tickEnabled)} title={`${tickEnabled ? 'Pause' : 'Resume'} ${tickName}`} type="button">⚙</TileToggle>
                    <VisuallyHidden role="img" aria-label={`${unitName} ${enabled ? 'active' : 'paused'}`} />
                    <TileToggle $on={enabled} aria-label={unitName} aria-pressed={enabled} onClick={() => actions.setAutobuyerEnabled(tier.id, !enabled)} title={`${enabled ? 'Pause' : 'Resume'} ${unitName}`} type="button">🤖</TileToggle>
                  </TileToggles>
                </Tile>
              )
            })}
          </TileGrid>
        ) : (
        <TierPairList>
        <TierTableHead aria-hidden="true">
          <span>Tier</span>
          <span>⚙ Tickspeed</span>
          <span>🤖 Buy</span>
        </TierTableHead>
        {/* Owned tiers stay listed (unlock history is never lost) plus the next one to unlock. */}
        {visibleAutobuyerTiers.map((tier, tierIndex) => {
          const owned = (state.autobuyers[tier.id] ?? null) !== null
          const enabled = state.autobuyersEnabled?.[tier.id] ?? true
          const milestone = getAutobuyerUnlockMilestone(tier.id)
          const level = state.autobuyerIntervalLevels?.[tier.id] ?? 0
          const maxed = level >= getAutobuyerSpeedUpgradeMaxLevel(tier.id)
          const atFloor = level >= getAutobuyerIntervalMaxLevel(tier.id)
          const bulkLevels = owned ? getAutobuyerBulkLevels(state, tier.id) : 1
          const cost = getAutobuyerIntervalUpgradeCost(level, tier.id)

          const tickOwned = state.tierTickspeedAutobuyer?.[tier.id] ?? false
          const tickEnabled = state.tierTickspeedAutobuyerEnabled?.[tier.id] ?? true
          const tickLevel = state.tierTickspeedIntervalLevels?.[tier.id] ?? 0
          const tickMaxed = tickLevel >= getTierTickspeedIntervalMaxLevel()
          const tickCost = getTierTickspeedIntervalUpgradeCost(tickLevel, tier.id)
          const tickChallenge = gateChallengeFor('tierTickspeed', tier.id)
          const unitChallenge = gateChallengeFor('tierAutobuyer', tier.id)
          if (!upgrades && !tickOwned && !owned) return null
          return (
            <TierPair key={tier.id} $accent={theme.tierAccents[tierIndex % theme.tierAccents.length]} aria-label={`${tier.name} automation`}>
                <TierSymbol tier={tier} />
                {upgrades || tickOwned ? <AutomationRow
                  upgrades={upgrades}
                  ariaLabel={`${tier.name} tickspeed autobuyer`}
                  enabled={tickEnabled}
                  bare
                  inlineAction
                  label=""
                  narrow
                  lockedBadge={(
                    <MilestoneBadge
                      current={purgeCount}
                      milestone={getTierTickspeedAutobuyerMilestone(tier.id)}
                      progressLabel={`${tier.name} tickspeed autobuyer milestone progress`}
                      subject={`${tier.name}'s tickspeed autobuyer`}
                      unit="Purge"
                    />
                  )}
                  name={`${tier.name}'s tickspeed autobuyer`}
                  onToggle={() => actions.setTierTickspeedAutobuyerEnabled(tier.id, !tickEnabled)}
                  owned={tickOwned}
                  ownedAction={tickChallenge ? challengeStartButton(tickChallenge) : speedUpgradeButton({
                    maxed: tickMaxed,
                    cost: tickCost,
                    ariaLabel: `Upgrade ${tier.name}'s tickspeed autobuyer speed to level ${tickLevel + 1} for ${formatAmount(tickCost)} Purge Points — interval ×0.9`,
                    onClick: () => actions.buyTierTickspeedIntervalUpgrade(tier.id),
                    progressLabel: `${tier.name} tickspeed autobuyer speed PP progress`,
                    title: "Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level",
                  })}
                  subText={tickOwned ? formatIntervalShort(getTierTickspeedIntervalSeconds(state, tier.id) * 1000) : null}
                  title={tickOwned && tickMaxed ? `${tier.name} tickspeed autobuyer: every ${formatInterval(getTierTickspeedIntervalSeconds(state, tier.id) * 1000)} (max)` : undefined}
                  toggleLabel={`${tier.name}'s tickspeed autobuyer`}
                /> : <span />}
                {upgrades || owned ? <AutomationRow
                  upgrades={upgrades}
                  ariaLabel={`${tier.name} autobuyer`}
                  enabled={enabled}
                  bare
                  inlineAction
                  label=""
                  narrow
                  lockedBadge={(
                    <MilestoneBadge
                      current={purgeCount}
                      milestone={milestone}
                      progressLabel={`${tier.name} autobuyer unlock milestone progress`}
                      subject={`${tier.name}'s autobuyer`}
                      unit="Purge"
                    />
                  )}
                  name={`${tier.name}'s autobuyer`}
                  onToggle={() => actions.setAutobuyerEnabled(tier.id, !enabled)}
                  owned={owned}
                  ownedAction={unitChallenge ? challengeStartButton(unitChallenge) : speedUpgradeButton({
                    maxed,
                    cost,
                    ariaLabel: atFloor
                      ? `Upgrade ${tier.name}'s autobuyer to level ${level + 1} for ${formatAmount(cost)} Purge Points — doubles levels bought per attempt to up to ${bulkLevels * 2}`
                      : `Upgrade ${tier.name}'s autobuyer speed to level ${level + 1} for ${formatAmount(cost)} Purge Points — interval ×0.9`,
                    // Narrow cell: cost only — the subtext already shows the current N/buy, and the
                    // aria-label/title spell out the doubling.
                    label: undefined,
                    onClick: () => actions.buyAutobuyerIntervalUpgrade(tier.id),
                    progressLabel: `${tier.name} autobuyer speed PP progress`,
                    title: atFloor
                      ? 'At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising'
                      : "Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt",
                  })}
                  // At the 10 ms floor the interval never changes, so only the bulk (×N) is worth the space.
                  subText={owned ? formatIntervalShort(getAutobuyerIntervalSeconds(state, tier.id) * 1000) + (bulkLevels > 1 ? ` · ×${bulkLevels}` : '') : null}
                  title={owned && maxed ? `${tier.name} autobuyer: every ${formatInterval(getAutobuyerIntervalSeconds(state, tier.id) * 1000)} · ${bulkLevels}/buy (max)` : undefined}
                  toggleLabel={`${tier.name}'s autobuyer`}
                /> : <span />}
            </TierPair>
          )
        })}
        </TierPairList>
        )}
      </Category>
      )}

      {!upgrades && isAnyAutoChargeUnlocked && (
        <Category aria-label="power automation category">
          <CategoryHeading>Power Automation</CategoryHeading>
          <CellGrid>
          {isAnyAutoChargeUnlocked && (
            <AutomationRow
              ariaLabel="auto-charge row"
              enabled={autoChargeEnabled}
              icon="🔌"
              inlineAction
              label="Charge"
              name="Auto-charge"
              onToggle={() => actions.setComputeAutoChargeEnabled(!autoChargeEnabled)}
              owned
              statusTitle={autoChargeEnabled ? 'Auto-charge starts timed reserve charges on its own' : 'Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)'}
              title="Bought per tier on Power; pause or resume all of them here"
              toggleLabel="Auto-charge"
            />
          )}
          <AutomationRow
            ariaLabel="auto boost row"
            enabled={autoBoostEnabled}
            icon="🤖"
            inlineAction
            label="Boost"
            name="Auto Boost"
            onToggle={() => actions.setComputeAutoBoostEnabled(!autoBoostEnabled)}
            owned
            statusTitle={autoBoostEnabled ? 'Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier' : 'Auto Boost is paused'}
            title="Automatic once any tier's Auto-charge is bought on Power; pause it here"
            toggleLabel="Auto Boost"
          />
          <Cell aria-label="compute auto boost" style={{ gridColumn: '1 / -1' }}>
              <CellHead>
                <RowLabel>Preset for spent Sprint rewards</RowLabel>
              </CellHead>
              <AutoBoostPresetPicker
                onChange={actions.setComputeAutoBoostType}
                value={state.intro.computeAutoBoostType ?? 'standard'}
              />
            </Cell>
          </CellGrid>
        </Category>
      )}

      {state.computeFlops?.pageUnlocked && (
        <Category aria-label="compute autobuyers category">
          <CategoryHeading>Compute Autobuyers</CategoryHeading>
          <TileGrid aria-label="compute autobuyer tiles" role="group">
          {COMPUTE_FLOPS_TIER_DEFINITIONS.map(flopTier => {
            const owned = (state.computeFlopsAutobuyers?.[flopTier.id] ?? null) !== null
            if (upgrades === owned) return null
            const enabled = state.computeFlopsAutobuyersEnabled?.[flopTier.id] ?? true
            const name = `${flopTier.name} (${flopTier.outputLabel}) autobuyer`
            const milestone = getFlopsAutobuyerUnlockEra(flopTier.id)
            return (
              <Tile $on={owned && enabled} aria-label={`${flopTier.name} · ${flopTier.outputLabel} autobuyer`} key={flopTier.id}>
                <TileSymbol $dimmed={!owned}><TierSymbol tier={flopTier} /></TileSymbol>
                {owned ? (
                  <>
                    <VisuallyHidden role="img" aria-label={`${name} ${enabled ? 'active' : 'paused'}`} />
                    <TileToggle $on={enabled} aria-label={name} aria-pressed={enabled} onClick={() => actions.setComputeFlopsAutobuyerEnabled(flopTier.id, !enabled)} title={`${enabled ? 'Pause' : 'Resume'} ${name}`} type="button">
                      {enabled ? 'on' : 'paused'}
                    </TileToggle>
                  </>
                ) : (
                  <TileLock>
                    <MilestoneBadge
                      current={eraCount}
                      display={`🔒 R${milestone}`}
                      milestone={milestone}
                      progressLabel={`${flopTier.name} (${flopTier.outputLabel}) autobuyer unlock milestone progress`}
                      subject={`${flopTier.name} (${flopTier.outputLabel}) autobuyer`}
                      unit="Reboot"
                    />
                  </TileLock>
                )}
              </Tile>
            )
          })}
          </TileGrid>
        </Category>
      )}
    </List>
  )

  const renderPrestige = () => (
    <List aria-label="prestige firmware page">
      {hasPurged && (
      <Category aria-label="purge points category">
        <CategoryHeading>Purge Points</CategoryHeading>
        {[
          [state.prestigeSpeedBonusUnlocked ? null : PRESTIGE_SPEED_BONUS_UNLOCK_COST, (
            <UpgradeRow key="speed"
              onOpen={actions?.recordTitleDescriptionOpened}
              ariaLabel="speed bonus upgrade"
              details={{ stats: [['Base production', '+10% per Purge'], ['Purchase', 'Permanent']] }}
              icon="🚀"
              name="Speed bonus"
              value={state.prestigeSpeedBonusUnlocked ? `Production ×${formatMultiplier(speedBonusMultiplier)}` : `Production ×1 → ×${formatMultiplier(speedBonusMultiplier)}`}
            >
              {state.prestigeSpeedBonusUnlocked ? (
                <UnlockedBadge icon="🚀" name="Speed bonus" />
              ) : (
                <PpPurchaseButton
                  ariaLabel={`Unlock speed bonus for ${PRESTIGE_SPEED_BONUS_UNLOCK_COST} Purge Points`}
                  color="#38bdf8"
                  cost={PRESTIGE_SPEED_BONUS_UNLOCK_COST}
                  disabled={!canBuySpeedBonus}
                  icon="🔓"
                  label={`${formatAmount(PRESTIGE_SPEED_BONUS_UNLOCK_COST)} PP`}
                  onClick={actions.buyPrestigeSpeedBonus}
                  points={points}
                  progressLabel="Speed bonus unlock PP progress"
                />
              )}
            </UpgradeRow>
          )],
          [sleepCapCost, (
            <UpgradeRow key="sleep"
              onOpen={actions?.recordTitleDescriptionOpened}
              ariaLabel="sleep mode upgrade"
              details={{ stats: [['Per level', `+${sleepCapStepLabel} away`], ['Cap', formatHours(MAX_OFFLINE_SECONDS)]], note: `Offline progress runs at ${OFFLINE_PROGRESS_SPEED_MULTIPLIER * 100}% speed after ${OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS / 60} min.` }}
              icon="😴"
              name="Sleep mode"
              value={sleepCapCost === null ? `Time away: up to ${sleepCapLabel}` : `Time away: up to ${sleepCapLabel} → ${sleepCapNextLabel}`}
            >
              {sleepCapCost === null ? (
                <UnlockedBadge icon="😴" name="Sleep mode" title="Sleep mode at its maximum" />
              ) : (
                <PpPurchaseButton
                  ariaLabel={`Buy Sleep mode level ${sleepCapLevel + 1} for ${formatAmount(sleepCapCost)} Purge Points — +${sleepCapStepLabel} of time away`}
                  color="#a78bfa"
                  cost={sleepCapCost}
                  disabled={points < sleepCapCost}
                  icon="⏫"
                  label={`${formatAmount(sleepCapCost)} PP`}
                  onClick={actions.buySleepModeCapUpgrade}
                  points={points}
                  progressLabel="Sleep mode upgrade PP progress"
                />
              )}
            </UpgradeRow>
          )],
          [doublePpCost, (
            <UpgradeRow key="compression"
              onOpen={actions?.recordTitleDescriptionOpened}
              ariaLabel="compression upgrade"
              details={{ stats: [['Until 1 digit per PP', '½ digits needed'], ['After that', '×2 PP per digit']], note: 'Applies to extra digits past 1 Googol Bytes.' }}
              icon="✦"
              name="Compression"
              value={compressionStep(doublePpLevel)}
            >
              <PpPurchaseButton
                ariaLabel={`Buy Compression level ${doublePpLevel + 1} for ${formatAmount(doublePpCost)} Purge Points — ${doublePpLevel < 6 ? 'halves powers needed per PP' : 'doubles PP per power'}`}
                color="#fbbf24"
                cost={doublePpCost}
                disabled={!canBuyDoublePp}
                icon="⏫"
                label={`${formatAmount(doublePpCost)} PP`}
                onClick={actions.buyPrestigeDoublePp}
                points={points}
                progressLabel="Compression upgrade PP progress"
              />
            </UpgradeRow>
          )],
          ...[
            ['scaleUp', 'Scale Up Tuning', '↗', getScaleUpTunedBase, [['Per upgrade', '+0.5× per Scale Up'], ['Cap', '×5']]],
            ['overclock', 'Overclock Tuning', '⚡', getOverclockTunedBase, [['Per upgrade', '+1% per Overclock level'], ['Cap', '+20%'], ['Effect', 'Stronger Accelerate']]],
          ].map(([key, name, icon, getBase, details]) => {
            const level = getFactoryTuningLevel(state, key)
            const cost = getFactoryTuningCost(state, key)
            const formatBase = n => key === 'overclock' ? `+${Math.round((getBase(n) - 1) * 100)}%` : `×${getBase(n)}`
            const value = cost === null ? formatBase(level) : `${formatBase(level)} → ${formatBase(level + 1)}`
            return [cost, (
              <UpgradeRow key={key} onOpen={actions?.recordTitleDescriptionOpened}
                ariaLabel={`${name} upgrade`} icon={icon} name={name} value={value}
                details={{ stats: details, note: `Does not apply in Challenges${SPRINTS_ENABLED ? ' or Sprints' : ''}.` }}>
                {cost === null ? <UnlockedBadge icon={icon} name={name} title={`${name} at its maximum`} /> : (
                  <PpPurchaseButton
                    ariaLabel={`Buy ${name} level ${level + 1} for ${formatAmount(cost)} Purge Points`}
                    color="#38bdf8" cost={cost} disabled={!canBuyFactoryTuning(state, key)} icon="⏫"
                    label={`${formatAmount(cost)} PP`} onClick={() => actions.buyFactoryTuning(key)}
                    points={points} progressLabel={`${name} PP progress`} />
                )}
              </UpgradeRow>
            )]
          }),
          [headStartCost, (
            <UpgradeRow key="head-start"
              onOpen={actions?.recordTitleDescriptionOpened}
              ariaLabel="scale up head start upgrade"
              details={{ stats: [['Per level', '1 Scale Up done'], ['Cap', '10 Scale Ups']], note: `Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges${SPRINTS_ENABLED ? ' or Sprints' : ''}.` }}
              icon="⏩"
              name="Scale Up Head Start"
              value={headStartLevel ? `${headStartLevel} completed at start` : 'Skip the first Scale Up'}
            >
              {headStartCost === null ? (
                <UnlockedBadge icon="⏩" name="Scale Up Head Start" />
              ) : (
                <PpPurchaseButton
                  ariaLabel={`Buy Scale Up Head Start level ${headStartLevel + 1} for ${formatAmount(headStartCost)} Purge Points`}
                  color={theme.mode === 'dark' ? '#a78bfa' : '#6d28d9'}
                  cost={headStartCost}
                  disabled={!canBuyScaleUpHeadStart(state)}
                  icon="⏩"
                  label={`${formatAmount(headStartCost)} PP`}
                  onClick={actions.buyScaleUpHeadStart}
                  points={points}
                  progressLabel="Scale Up Head Start PP progress"
                />
              )}
            </UpgradeRow>
          )],
          [dividendNextCost, dividendLevel > 0 && (
            <UpgradeRow key="dividend"
              onOpen={actions?.recordTitleDescriptionOpened}
              ariaLabel="purge dividend upgrade"
              details={{ stats: [['Free first level', '16 lifetime Purges'], ['Per level', '+10 percentage points', 'Up to 100%'], ['Payday', 'Every shortest Purge interval']], note: 'Pays a share of your best Purge PP rate. Manual, automatic and offline-assisted Purges count; Challenges and events do not.' }}
              icon="📈"
              name="Purge Dividend"
              value={`${percentFor(Math.max(1, dividendLevel))}% · ${dividendStatus}`}
            >
              {dividendNextCost === null ? (
                <UnlockedBadge icon="📈" name="Purge Dividend" />
              ) : (
                <PpPurchaseButton
                  ariaLabel={`Buy Purge Dividend ${percentFor(dividendNextLevel)}% for ${formatAmount(dividendNextCost)} Purge Points`}
                  color="#22c55e"
                  cost={dividendNextCost}
                  disabled={!canBuyPurgeDividend(state)}
                  icon="🔓"
                  label={`${formatAmount(dividendNextCost)} PP`}
                  onClick={actions.buyPurgeDividend}
                  points={points}
                  progressLabel="Purge Dividend unlock PP progress"
                />
              )}
            </UpgradeRow>
          )],
          [state.autobuyerJumpStartUnlocked ? null : AUTOBUYER_JUMP_START_COST, (
            <UpgradeRow key="jump-start"
              onOpen={actions?.recordTitleDescriptionOpened}
              ariaLabel="autobuyer jump start upgrade"
              details={{ stats: [['First generator', 'No autobuyer wait'], ['Later buys', 'Normal interval']], note: `Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges${SPRINTS_ENABLED ? ' or Sprints' : ''}.` }}
              icon="⚡"
              name="Autobuyer Jump Start"
              value="Instant first autobuy"
            >
              {state.autobuyerJumpStartUnlocked ? (
                <UnlockedBadge icon="⚡" name="Autobuyer Jump Start" />
              ) : (
                <PpPurchaseButton
                  ariaLabel={`Unlock Autobuyer Jump Start for ${AUTOBUYER_JUMP_START_COST} Purge Points`}
                  color={theme.mode === 'dark' ? '#fbbf24' : '#b45309'}
                  cost={AUTOBUYER_JUMP_START_COST}
                  disabled={!canBuyAutobuyerJumpStart(state)}
                  icon="🔓"
                  label={`${AUTOBUYER_JUMP_START_COST} PP`}
                  onClick={actions.buyAutobuyerJumpStart}
                  points={points}
                  progressLabel="Autobuyer Jump Start PP progress"
                />
              )}
            </UpgradeRow>
          )],
          [state.cacheWarmUnlocked ? null : CACHE_WARM_UNLOCK_COST, (
            <UpgradeRow key="cache"
              onOpen={actions?.recordTitleDescriptionOpened}
              ariaLabel="cache warm upgrade"
              details={{ stats: [['Starts at level 1', cacheWarmTier.name], ['Purchase', 'Permanent']], note: 'Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.' }}
              icon="🔥"
              name="Cache Warm"
              value={state.cacheWarmUnlocked ? `Runs start with ${cacheWarmTier.symbol} level 1 done` : `Start runs with ${cacheWarmTier.symbol} level 1 done`}
            >
              {state.cacheWarmUnlocked ? (
                <UnlockedBadge icon="🔥" name="Cache Warm" />
              ) : (
                <PpPurchaseButton
                  ariaLabel={`Unlock Cache Warm for ${CACHE_WARM_UNLOCK_COST} Purge Points`}
                  color="#f97316"
                  cost={CACHE_WARM_UNLOCK_COST}
                  disabled={!canBuyCacheWarm}
                  icon="🔓"
                  label={`${formatAmount(CACHE_WARM_UNLOCK_COST)} PP`}
                  onClick={actions.buyCacheWarm}
                  points={points}
                  progressLabel="Cache Warm unlock PP progress"
                />
              )}
            </UpgradeRow>
          )],
          [state.playtimeBonusUnlocked ? null : PLAYTIME_BONUS_UNLOCK_COST, (
            <UpgradeRow key="playtime"
              onOpen={actions?.recordTitleDescriptionOpened}
              ariaLabel="playtime bonus upgrade"
              details={{ stats: [['Production', `+${PLAYTIME_BONUS_PER_HOUR * 100}% per active hour`], ['Purchase', 'Permanent']], note: 'Offline, background and hidden-tab time do not count.' }}
              icon="⏱"
              name="Playtime bonus"
              value={state.playtimeBonusUnlocked ? `Production ×${formatMultiplier(playtimeMultiplierIfOwned)}` : `+${PLAYTIME_BONUS_PER_HOUR * 100}% production per hour played`}
            >
              {state.playtimeBonusUnlocked ? (
                <UnlockedBadge icon="⏱" name="Playtime bonus" />
              ) : (
                <PpPurchaseButton
                  ariaLabel={`Unlock playtime bonus for ${PLAYTIME_BONUS_UNLOCK_COST} Purge Points`}
                  color="#38bdf8"
                  cost={PLAYTIME_BONUS_UNLOCK_COST}
                  disabled={!canBuyPlaytimeBonus}
                  icon="🔓"
                  label={`${formatAmount(PLAYTIME_BONUS_UNLOCK_COST)} PP`}
                  onClick={actions.buyPlaytimeBonus}
                  points={points}
                  progressLabel="Playtime bonus unlock PP progress"
                />
              )}
            </UpgradeRow>
          )],
        ].sort(([a], [b]) => (a ?? Infinity) - (b ?? Infinity)).map(([, row]) => row)}
        {(state.autoPurge != null || isOverflowModeUnlocked(state)) && (
        <UpgradeRow
          onOpen={actions?.recordTitleDescriptionOpened}
          ariaLabel="overflow mode unlock"
          details={{ stats: [['Production', 'Continues past 1 Googol Bytes'], ['Unlock', `Auto Purge ≤ ${OVERFLOW_MODE_MAX_INTERVAL_SECONDS}s`]], note: 'Purge manually whenever you want to claim PP.' }}
          icon="♾"
          name="Overflow mode"
          value={isOverflowModeUnlocked(state) ? null : 'Keep producing past 1 Googol Bytes'}
        >
          {isOverflowModeUnlocked(state) ? (
            <UnlockedBadge icon="♾" name="Overflow mode" />
          ) : (
            <Badge $color={theme.color.disabled} $dimmed aria-label="Overflow mode locked" title="Unlocks when Auto Purge's interval reaches 1 s or less">
              ♾ 🔒
            </Badge>
          )}
        </UpgradeRow>
        )}
      </Category>
      )}
      <Category aria-label="purchasing category">
        <CategoryHeading>Purchasing</CategoryHeading>
        <UpgradeRow
          onOpen={actions?.recordTitleDescriptionOpened}
          ariaLabel="buy mode toggle"
          details={{ stats: [['Bytes', 'Buy up to the end of this level', 'Default'], ['Bits', 'Buy 1 unit at a time', 'Overrides Buy Max']], note: 'Autobuyers follow this mode without changing their interval. Set per device.' }}
          icon="🛒"
          name="Buy mode"
        >
          <BuyModeToggle game={game} />
        </UpgradeRow>
        {(buyMaxOwned || hasPurged) && (
        <UpgradeRow
          onOpen={actions?.recordTitleDescriptionOpened}
          ariaLabel="buy max toggle"
          details={{ stats: [['Per purchase', 'Max affordable levels'], ['Setting', 'Per device']], note: 'Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.' }}
          icon="⏭"
          name="Buy max"
          value={isBuyMaxUnlocked(state) ? null : 'Locked: earn the Click fast, buy max achievement'}
        >
          {isBuyMaxUnlocked(state) ? <BuyMaxToggle game={game} /> : null}
        </UpgradeRow>
        )}
      </Category>
      {SPRINTS_ENABLED && isComputeCoreConversionUnlocked(state) && isDailyChallengesAvailable(state) && (
        <Category aria-label="sprint rewards category">
          <CategoryHeading>Sprints</CategoryHeading>
          <UpgradeRow
            onOpen={actions?.recordTitleDescriptionOpened}
            ariaLabel="sprint reward choice row"
            details={{ stats: [['Ask', 'Choose each time'], ['Store', 'Keep the booster'], ['Spend', 'Apply your Auto Boost preset']], note: 'For Daily and Weekly rewards. A full tier always spends the booster.' }}
            icon="🎁"
            name="Rewards"
          >
            <TrialRewardToggle onChange={actions.setTrialRewardChoice} value={getRewardChoice(state)} />
          </UpgradeRow>
        </Category>
      )}
    </List>
  )

  // The side panel only shows on tabs made of upgrade rows. Automation stays full width for its cell grid
  // and tier table (its few Auto Purge condition rows open in place). Turning it off keeps the page mounted.
  const tabHasDetails = tab === 'prestige'

  const renderTab = view => ({
    automation: () => renderAutomation(false),
    upgrades: () => renderAutomation(true),
    prestige: renderPrestige,
  }[view]?.())

  const firmwareAttention = fullScreens ? getFirmwareAttentionDetails(state) : null
  const renderScreen = (view, preview = false) => {
    const screen = tabs.find(item => item.id === view)
    if (!screen) return null
    const neighbor = direction => {
      const adjacent = adjacentSwipeView(tabs, view, direction)
      return adjacent && { ...adjacent, title: adjacent.label }
    }
    const index = tabs.findIndex(item => item.id === view)
    const neighbors = {
      currentAttention: firmwareAttention[view],
      previousAttention: mergeNavAttention(firmwareAttention, tabs.slice(0, index).map(item => item.id)),
      nextAttention: mergeNavAttention(firmwareAttention, tabs.slice(index + 1).map(item => item.id)),
      previous: neighbor(-1),
      next: neighbor(1),
      onNavigate: preview ? undefined : swipe.navigateAdjacent,
      focusSource: !preview && swipe.keyboardLanding?.id === view ? swipe.keyboardLanding.source : null,
      clearFocus: swipe.clearKeyboardLanding,
    }
    return (
      <PageNeighborContext.Provider value={neighbors}><div data-firmware-screen>
        <PageHeader title={screen.label} icon={screen.icon}>
          {hasPurged && <PageSubtitle aria-label="purge points display">✦ {formatAmount(points)} PP</PageSubtitle>}
        </PageHeader>
        {renderTab(view)}
        {preview && <span hidden data-swipe-preview-ready />}
      </div></PageNeighborContext.Provider>
    )
  }

  return (
    <SidePanelLayout enabled={tabletSinglePage && tabHasDetails} label="Upgrade details" placeholder="Pick an upgrade to see its details.">
      <RootDiv ref={swipe.ref} data-swipe-views={swipe.enabled ? true : undefined}>
        {fullScreens ? (
          <SwipeStage swipe={swipe} renderPreview={view => renderScreen(view, true)}>{renderScreen(tab)}</SwipeStage>
        ) : <>
        <PageHeader title="Firmware Upgrades">
          {hasPurged && <PageSubtitle aria-label="purge points display">✦ {formatAmount(points)} PP</PageSubtitle>}
        </PageHeader>
        <PageTabs
          label="firmware view"
          onChange={setTab}
          tabs={tabs.map(item => ({ ...item, adornment: tabDots[item.id] && <NavDot aria-label={tabDots[item.id]} /> }))}
          value={tab}
        />
        <SwipeStage swipe={swipe} renderPreview={view => <>{renderTab(view)}<span hidden data-swipe-preview-ready /></>}>{renderTab(tab)}</SwipeStage>
        </>}
        <PageIndicator swipe={swipe} inset="var(--tens-page-indicator-bottom, 12px)" />
        <ChallengeStartDialog
          def={pendingChallengeId ? CHALLENGE_DEFINITIONS.find(def => def.id === pendingChallengeId) : null}
          onCancel={() => setPendingChallengeId(null)}
          onConfirm={() => {
            actions.enterChallenge(pendingChallengeId)
            setPendingChallengeId(null)
          }}
          state={state}
        />
      </RootDiv>
    </SidePanelLayout>
  )
}

export default PerksPage
