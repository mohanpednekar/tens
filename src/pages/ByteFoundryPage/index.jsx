import { useResetConfirmation } from 'components/ResetConfirmation'
import FoundrySpeed from './FoundrySpeed.jsx'
import {
  getFoundrySpeed, getPoolFoundrySpeed, getPoolFoundrySpeedOverride, getTimedBitrateUpgradeCostBits,
  getTimedCapacityUpgradeCostBits,
} from 'game/engine'
import { boostGlow, isDataStreamBoosted, isPoolBoosted } from 'components/BoostBadge'
import Button, { ButtonContent, progressFill, VisuallyHidden, withProgressVars } from 'components/Button'
import { COST_ICON } from 'components/icons'
import DiskArrayRow from 'components/DiskArrayRow'
import LeadIcon from 'components/LeadIcon'
import { skipTapHaptic } from 'components/ManualGameFeedback/haptics.js'
import ComputePage from 'pages/ComputePage'
import { COMPUTE_BOOST_DISPLAY, formatPresetDuration } from 'components/BoostTimerBar'
import { getChargerUnlockProgress, getComputeBoostLanes, isDataLakePoolReady } from 'game/engine'
import { COMPUTE_BOOST_TIER_FIELDS, COMPUTE_MERGE_BOUNDARIES } from 'game/layers'
import DataLakePanel, { ThinProgressBar } from 'components/DataLakePanel'
import OfflineProgressNotice from 'components/OfflineProgressNotice'
import SpeedDetailsPopover from 'components/SpeedDetailsPopover'
import StatCard from 'components/StatCard'
import { SidePanelItem, SidePanelLayout, SidePanelTop, useSidePanelWide } from 'components/SidePanel'
import { getDataStreamSpeedExponent, getDiskLadderSizeBits, getUnlockedDiskSteps, isDiskSizeUnlockAvailable, formatBitsInNearestUnit, formatOfflineDuration, formatDiskSize, formatDiskSizeInPoolUnit, formatMemoryAmount, formatMemoryAmountStable, formatPoolBalance, formatSpeedText, formatThreeSignificant, formatPoolBalanceStable, getDataStreamBaseMultiplierPercent, getDataStreamDeliveredRate, getDataStreamMultiplierPercent, getDataStreamTapMultiplier, getComputeBoostMultiplier, getComputeBoostPoolMultiplier, getFillCurveSeconds, getRunningUpgradeDraw, getDiskCost, getDiskProvisionPassesCollected, getDiskProvisionPassesRequired, getDiskRedeemTierName, getDiskSize, getDiskSizesToShow, getPresentedDiskSize, isLowerDiskSizePending, getIntroProductionRate, getMemoryUnit, getSpeedUnit, formatBitrate, getPoolBufferBits, getPoolBufferCapacity, getPoolCacheReservationBits, getPoolIndexForDiskSize, getPoolMultiplierPercent, getPoolEffectMultiplier, getPoolBaseMultiplierPercent, getPoolTapBonusPercent, getPoolTapMultiplier, getPoolAvailableFillRate, getStoragePoolBandwidth, isStoragePoolRebuilding, getStoragePoolCount, getVisibleStoragePoolCount, isDataLakePoolDrainAvailable, isFoundryBufferChurningAtCapacity, isDiskLadderExhaustedForActivePools, isMemoryCapacityUpgradeArmable, isSpeedUpgradeArmable, isBitrateSyncedToCapacity, isProvisionDiskAvailable, isProvisionDiskTurnAvailable, isStorageUnlocked, isLaterPoolProvisioningLocked, isSleepModeCapRaisable, getNextIntroCapacity, isStarterDiskAvailable, isAchievementConditionMet, isIntroUpgradePacingActive, isCapacityUpgradeHeldForBitrate, getNextSpeedBasisBits } from 'game/engine'
import { DISK_ARRAY_LADDER_CAP, FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT, INTRO_BYTE_COMBINE_COST, TIER_DEFINITIONS } from 'game/layers'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import styled, { css, keyframes } from 'styled-components'
import MissionCard from 'components/MissionCard'
import { getProgressionMission } from 'game/missions'
import PageHeader, { HelpDisclosure } from 'components/PageHeader'
import { isGuideSeen } from 'game/guides'
import PoolFlushRecovery from 'components/PoolFlushRecovery'

const RootDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${props => props.theme.space.md};
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))
    ${props => props.theme.space.md} ${props => props.theme.space.lg};
  color: ${props => props.theme.color.text};

  ${props => props.$tabletSinglePage && css`
    /* Keep portrait comfortable to read and leave narrow or split panes on the
       compact layout. Width is measured inside the rail/safe-area, not at the screen. */
    @container game-pane (min-width: 640px) {
      max-width: 620px;
    }

    @media (orientation: landscape) {
      @container game-pane (min-width: 900px) {
        align-items: start;
        box-sizing: border-box;
        display: grid;
        grid-template-columns: repeat(${props.$multiplePools ? 2 : 1}, minmax(0, 1fr));
        gap: 0.8rem;
        max-width: min(970px, calc(100% - 3rem));
        padding-inline: 0;

        > * {
          grid-column: 1 / -1;
          min-width: 0;
        }

        /* The cards SidePanelTop keeps in the page's column span it, as before. */
        > [data-side-panel-top-slot] > * > * {
          grid-column: 1 / -1;
          min-width: 0;
        }

        ${props.$multiplePools && css`
          > [data-foundry-pool] {
            grid-column: auto;
          }
        `}
      }
    }
  `}
`

// The surface-colored halo keeps the value legible where the fill edge crosses it.
const BalanceText = styled.p`
  grid-area: 1 / 2 / ${props => props.$bonusActive ? 2 : -1} / 3;
  min-width: 0;
  margin: 0;
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.$bonusActive ? props.theme.type.scale.md.size : props.theme.type.scale.xl.size};
  line-height: 1;
  font-weight: 700;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: 0 0 2px ${props => props.theme.color.surface};

  @container game-pane (max-width: 360px) {
    ${props => props.$bonusActive && css`font-size: ${props.theme.type.scale.sm.size};`}
  }
`

// Before Compile, the standalone Ping supplies one bit per tap, including after Reformat.
export const IntroPingButton = styled.button`
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 2;
  border: 1.5px solid ${props => props.theme.color.accent};
  border-radius: ${props => props.theme.radius.lg};
  background: ${props => props.theme.color.surfaceSunken};
  color: ${props => (props.disabled ? props.theme.color.disabled : props.theme.color.accent)};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.xl.size};
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled):not([aria-disabled='true']) {
    filter: brightness(1.2);
  }

  &:active:not(:disabled):not([aria-disabled='true']) {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
  }
`

// Contrast hierarchy: cards stand out from the page (stronger edge + shadow) while the tiles and
// buttons inside them sit closer to the card's own surface (softened sunken fill).
const cardEdge = ({ theme }) => css`
  border: 1.5px solid color-mix(in srgb, ${theme.color.borderStrong} 65%, ${theme.color.text});
  box-shadow: ${theme.shadow.md};
`
const softInnerFill = ({ theme }) =>
  `color-mix(in srgb, ${theme.color.surfaceSunken} 45%, ${theme.color.surface})`

const softInnerButtons = props => css`
  button {
    background-color: ${softInnerFill(props)};
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`

const ActionsRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
  width: 100%;
  padding: ${props => props.theme.space.sm} 0.5rem 0.5rem;

  ${softInnerButtons}
`

// Provision Disk is its own card, independent of the Data Stream card above it.
// Its button fills the card flush. The first build also gets a short purpose note.
const ProvisionCard = styled(StatCard)`
  width: 100%;
  padding: 0;
  overflow: hidden;
  ${cardEdge}
  ${props => props.$showDiskPasses && css`gap: 0;`}

  button {
    background-color: ${softInnerFill};
    border: 0;
    border-radius: 0;
    min-block-size: ${props => props.$showDiskPasses ? '3rem' : 'auto'};
  }
`

const FirstDiskHint = styled.p`
  margin: 0;
  padding: 0.42rem 0.68rem;
  color: ${props => props.theme.color.textMuted};
  font-size: 0.78rem;
  line-height: 1.35;
  border-top: 1px solid ${props => props.theme.color.border};
`

// "Upgrade Data Stream" is the single recurring upgrade — placing it in MilestonesRow keeps the
// same flex layout the old Speed+Capacity pair used. `min-width: 0` lets each button's own label
// ellipsis-truncate (see ButtonLabel in components/Button) instead of forcing the row wider than
// its container at narrow viewports.
// "45s" / "12m 5s" / "3h 20m" / "2d 4h" — remaining time of a running Data Stream upgrade.
const formatUpgradeTimeLeft = totalSeconds => {
  if (!Number.isFinite(totalSeconds)) return '—'
  const seconds = Math.max(1, Math.ceil(totalSeconds))
  const days = Math.floor(seconds / 86400)
  if (days > 0) return `${days}d ${Math.floor((seconds % 86400) / 3600)}h`
  return formatOfflineDuration(seconds)
}

// Seconds until a buffer is full (null when already full or not filling). Wrapper around
// engine.getFillCurveSeconds so tile ETAs share the same closed form as production/pool fill.
// Tiles only — the upgrade bar draws at a constant 1×. `baseRate` is Speed/Bandwidth before the
// fill multiplier; assumes nothing else draws from the buffer.
export const getBufferSecondsToFull = (bits, capacity, baseRate, speed) =>
  getFillCurveSeconds(bits, capacity, capacity, baseRate, speed)

// Refill and the disk draw happen concurrently. The ETA is bounded by both how fast
// the disk can draw its remaining bytes and how fast the not-yet-banked bytes arrive.
export const getReprovisionSeconds = (remaining, banked, drawRate, inflowRate) => {
  if (!(drawRate > 0)) return Infinity
  const shortage = Math.max(0, remaining - banked)
  if (shortage === 0) return remaining / drawRate
  if (!(inflowRate > 0)) return Infinity
  return Math.max(remaining / drawRate, shortage / inflowRate)
}

const formatBufferTimeToFull = (bits, capacity, baseRate, speed) => {
  const seconds = getBufferSecondsToFull(bits, capacity, baseRate, speed)
  return seconds === null ? null : formatUpgradeTimeLeft(seconds)
}

const MilestonesRow = styled.div`
  display: flex;
  gap: ${props => props.theme.space.sm};
  width: 100%;

  > button {
    flex: 1;
    min-width: 0;
  }
`

// Upgrade Data Stream's two-line content: the label on top, its cost — what it actually
// spends — on its own line below, in smaller/muted text, rather than crammed
// inline in parentheses. A plain column flex wrapper (not components/Button's own `ButtonContent`,
// which only ever lays out a single icon+label row) so `Button`'s own `display: flex; align-items:
// center; justify-content: center` still centers this whole block as one flex child.
const MilestoneButtonContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 0;
`

// The "…" in "Upgrading …" reveals its dots one at a time (clip-path steps), so the label reads as in
// progress while keeping the real "…" character in the text. Static under reduced motion.
const revealDots = keyframes`
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
`

const UpgradingDots = styled.span`
  display: inline-block;
  animation: ${revealDots} 1.2s steps(4, jump-none) infinite;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

// Running-upgrade layout: "⏫ Upgrading…" top-left with the from → to on one line below it, the percent
// centred in the middle, and the ⚡ draw rate top-right with the ⏳ time left directly under it (like every
// other timer). Columns size to content (centre takes the rest) so nothing overlaps on narrow screens.
const RunningUpgradeContent = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  grid-template-rows: auto auto;
  column-gap: ${props => props.theme.space.md};
  width: 100%;
  min-width: 0;
  text-align: left;
`

// Corner labels hug their own corners (top row to the top, bottom row to the bottom) so the extra
// height the 4 rows share is spread between them instead of the tile growing.
const RunningTitle = styled.span`
  grid-column: 1;
  grid-row: 1;
  align-self: start;
  justify-self: start;
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.sm.size};
  line-height: ${props => props.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

// One line under the title: "current → next".
const RunningChange = styled.span`
  grid-column: 1;
  grid-row: 2;
  align-self: end;
  justify-self: start;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  @container game-pane (max-width: 360px) {
    font-size: 0.62rem;
  }
`

const RunningPercent = styled.span`
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  justify-self: center;
  font-family: ${props => props.theme.font.display};
  /* Same size as the Data Lake's filled balance (LakeFilledText). */
  font-size: ${props => props.theme.type.scale.lg.size};
  /* Like the pool/stream balance, the figure must not make the tile taller than its two text rows. */
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  @container game-pane (max-width: 360px) {
    font-size: ${props => props.theme.type.scale.md.size};
  }
`

const RunningTime = styled.span`
  grid-column: 3;
  grid-row: 2;
  align-self: end;
  justify-self: end;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`

// Top-right ⚡ figure on the Provision Disk button (plain text — a nested button inside the button is invalid).
const ProvisionSpeed = styled.span`
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  font-size: ${props => props.theme.type.scale.sm.size};
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`

// The tile's own column gap already spaces the bar from the labels (as the lake header's margin does).
const UpgradeBar = styled(ThinProgressBar)`
  margin-top: 0;
`

const MilestoneCostLine = styled.span`
  font-size: 0.75em;
  font-weight: 500;
  opacity: 0.85;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

// Data Stream has one shared control surface; each unlocked storage pool gets its own compact
// derived Bandwidth/Capacity card with its three disk-array rows below it.
// The summary tile sits flush in its card (no card padding); only the expanded disk/lake content
// below it (PoolBody) is padded.
const PoolCard = styled(StatCard)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${cardEdge}
  ${props => props.$boosted && boostGlow}
`

// The lake's title/action row, shown on a collapsed pool card (an expanded one renders the full lake).
// Flush under the pool tile with the same divider and padding as the Data Stream's UpgradeStatusTile.
const JoinedTierCard = styled(StatCard)`
  width: 100%;
  display: grid;
  align-items: stretch;
  padding:0;
  gap:0;
  overflow:hidden;
  ${cardEdge}
  ${p=>p.$boosted && boostGlow}
  & > * {min-width:0}
  & > :first-child {border:0;border-radius:0;box-shadow:none;background:none}
  & > :not(:first-child) {border-top:1px solid ${p=>p.theme.color.border}}
  ${p=>p.$selected && css`border-color:${p=>p.theme.color.accent};`}
`
const TierSection = styled.section`
  display:flex;
  flex-direction:column;
  padding:${p=>p.$power ? '.35rem .75rem .5rem' : '.55rem .75rem'};
  gap:.4rem;
  min-width:0;
`
const PoolLakeHeader = styled.div`
  padding: calc(0.6rem - 1px) 0.75rem 0.6rem;
  border-top: 1px solid ${props => props.theme.color.border};
  &:empty {
    display: none;
  }
`

const PoolBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
  padding: ${props => props.theme.space.sm} 0.5rem 0.5rem;
`

// An open pool's speed, disks and Data Lake: part of the card in place, or the side panel's body on a
// wide landscape iPad.
const PoolExpanded = styled.div`
  ${props => (props.$panel ? css`padding-top: ${props.theme.space.xs};` : css`display: contents;`)}
`

// The Data Stream tile sits flush in its card; the action buttons below it (ActionsRow) are padded.
const DataStreamCard = styled(StatCard)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${cardEdge}
  ${props => props.$boosted && boostGlow}

  > :first-child {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
`

// A pool's summary tile: FillableStatCard supplies the fill background, PoolTapButton is a
// transparent "stretched" button covering it (so the tap target is never an ancestor of the title
// button — no nested interactive elements, and a disabled tap can't swallow the title's clicks), and
// PoolTileContent floats the readouts above it with pointer-events off so clicks fall through to the
// tap button; the title and speed controls opt back in.
const PoolTapButton = styled.button`
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: transparent;
  cursor: pointer;

  transition: background 0.15s ease;

  &:hover:not(:disabled) {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }

  &:active:not(:disabled) {
    background: color-mix(in srgb, currentColor 18%, transparent);
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
  }
`

const PoolTileContent = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  pointer-events: none;
`

// The title toggles the card details independently of Ping.
const TitleToggle = styled.button`
  display: flex;
  align-items: baseline;
  gap: ${props => props.theme.space.xs};
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  pointer-events: auto;
  border-radius: ${props => props.theme.radius.sm};

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

// The side tracks must have equal widths even when the title and speed differ.
// Idle balance spans both rows, so its center is also the tile's vertical center.
const BufferSummary = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) fit-content(42%) minmax(0, 1fr);
  grid-template-rows: minmax(1.25rem, auto) auto;
  align-items: center;
  column-gap: ${props => props.theme.space.xs};
  row-gap: 0.15rem;
  width: 100%;

  > h3 {
    grid-area: 1 / 1;
    min-width: 0;

    > button, > span {
      min-width: 0;
      max-width: 100%;
    }
  }

  > button {
    grid-area: 1 / 3;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container game-pane (max-width: 360px) {
    column-gap: 0.125rem;
  }
`

const SectionTitle = styled.h3`
  display: flex;
  align-items: baseline;
  gap: ${props => props.theme.space.xs};
  margin: 0;
  min-width: 0;
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.sm.size};
  line-height: ${props => props.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  color: ${props => props.theme.color.text};
`

const PoolTitleSymbol = styled.span`
  flex-shrink: 0;
`

const SpeedText = styled.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${props => props.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${props => props.$color ?? props.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`

// A pool's speed figure as its own button (above the tile's stretched PoolTapButton), opening
// SpeedDetailsPopover with every speed-related number for that pool.
const SpeedButton = styled(SpeedText).attrs({ as: 'button', type: 'button' })`
  margin: 0 0 0 auto;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  line-height: inherit;
  cursor: pointer;
  pointer-events: auto;
  border-radius: ${props => props.theme.radius.sm};

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

// Reuses Button's own progressFill gradient (see components/Button) so Memory's tile fills toward
// its capacity the same visual way every actionable control on this page already does, rather
// than introducing a second, differently-styled meter convention. Deliberately a plain div, not
// `styled(StatCard)` — it renders inside DataStreamCard, which supplies the outer border/shadow/
// background.
// A pool's Staging readout can carry a stretched PoolTapButton for its fill multiplier.
// The Data Stream is a readout; only the standalone Ping below it credits bits, before Compile.
const FillableStatCard = styled.div.attrs(withProgressVars)`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 0.75rem;
  border: 0;
  border-radius: ${props => props.theme.radius.sm};
  color: ${props => props.theme.color.text};
  ${progressFill}
  background-color: ${softInnerFill};
`

// The Data Stream tile is a readout; its title and Bitrate buttons still open their own controls.
const DataStreamTile = styled(FillableStatCard)`
  position: relative;
`

// Running Data Stream upgrade: a full-width status tile flush under the stream tile (same fill
// convention as the tile above and the pool tiles), not a button-like control.
// The top padding gives back the divider's 1px.
const UpgradeStatusTile = styled(FillableStatCard)`
  align-items: stretch;
  padding-top: calc(0.6rem - 1px);
  border-top: 1px solid ${props => props.theme.color.border};
  border-radius: 0;
`

const ProvisionPassDividers = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  pointer-events: none;

  > span {
    flex: 1 1 0;
    box-shadow: inset -2px 0 ${props => props.theme.color.surfaceSunken};
  }

  > span:last-child {
    box-shadow: none;
  }
`

// A readout, not a second action. Use the same full-height fill as the other Foundry tiles.
const ProvisionPasses = styled(FillableStatCard).attrs(props => ({ $progressColor: props.theme.color.accent }))`
  position: relative;
  min-block-size: 3rem;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  border-top: 1px solid ${props => props.theme.color.border};
  border-radius: 0;
  padding-block: 0.35rem;

  > strong {
    position: relative;
    font-family: ${props => props.theme.font.display};
    font-size: ${props => props.theme.type.scale.lg.size};
    line-height: 1;
    font-variant-numeric: tabular-nums;

    @container game-pane (max-width: 360px) {
      font-size: ${props => props.theme.type.scale.md.size};
    }
  }
`

// Square bottom corners whether collapsed (lake header below) or expanded (pool body below); the
// card's own radius + overflow clips the outer corners.
const PoolTile = styled(FillableStatCard)`
  position: relative;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
`

// The balance and Capacity figures use compact formatting (see
// getMemoryUnit in game/engine) — UNLESS that would put the balance below 1 (e.g. "0.234 MiB"
// alongside a "1 MiB" capacity) — in that case the balance self-sizes into its own finer unit
// instead (e.g. "30.031 KiB" alongside "1 MiB"), which still reads as a real magnitude rather than
// falling all the way back to a raw bit count. Only a genuinely sub-Byte balance (no named unit
// finer than a Byte exists) still falls back to raw bits, via formatMemoryAmount's own bottom-rung
// handling — see docs/DESIGN_HISTORY.md. `stable` picks the fixed-3-decimal formatter (the ticking
// default) or the ordinary trimmed one — see useTrimBalanceWhenSettled below for why a caller would
// ever want the trimmed form here.
const formatMemoryBalanceValue = (bits, capacityBits, byteCreated, stable = true) => {
  const capacityUnit = getMemoryUnit(capacityBits, byteCreated)
  const balanceUnit = capacityUnit && bits > 0 && bits < capacityUnit.divisor
    ? getMemoryUnit(bits, byteCreated)
    : capacityUnit
  return stable ? formatMemoryAmountStable(bits, balanceUnit) : formatMemoryAmount(bits, balanceUnit)
}

// "from → to" for the running-upgrade bar: both numbers in the FROM value's binary unit (so a larger
// to-value can exceed 1,000, e.g. "512 → 1,024 B/s"), max 3 significant digits, and the unit (plus
// `suffix`) shown once, on the right-hand number only.
export const formatBitsTransition = (fromBits, toBits, suffix = '') => {
  const unit = suffix === '/s' ? getSpeedUnit(fromBits) : getMemoryUnit(fromBits, true)
  return `${formatThreeSignificant(fromBits / unit.divisor)} → ${formatThreeSignificant(toBits / unit.divisor)} ${unit.symbol}${suffix}`
}

const formatMemoryCapacityValue = (capacityBits, byteCreated) =>
  formatMemoryAmount(capacityBits, getMemoryUnit(capacityBits, byteCreated))

// A balance's fixed decimal padding (formatMemoryAmountStable/formatDiskSizeStable — see either's
// own doc comment) exists only to stop its displayed WIDTH from jittering tick to tick while the
// value is actually changing. Once the padded text is an integer (all-zero decimals) and has been
// unchanged for SETTLED_BALANCE_TRIM_DELAY_MS of real wall-clock time, the padding is pure noise
// ("8.000 KB" forever), so the balance switches to the ordinary trimmed formatter. Any user action
// (pointer/key press) restarts the wait and restores the padded form. The settled text is stored
// alongside the flag so a text change reads as untrimmed on the very same render (no flash).
const SETTLED_BALANCE_TRIM_DELAY_MS = 5000
const isIntegerValueText = text => /^[\d,]+(\.0+)?(\s|$)/.test(text)
const useTrimBalanceWhenSettled = text => {
  const [settledText, setSettledText] = useState(null)
  const [actionNonce, setActionNonce] = useState(0)
  useEffect(() => {
    const onAction = () => setActionNonce(n => n + 1)
    window.addEventListener('pointerdown', onAction)
    window.addEventListener('keydown', onAction)
    return () => {
      window.removeEventListener('pointerdown', onAction)
      window.removeEventListener('keydown', onAction)
    }
  }, [])
  useEffect(() => {
    setSettledText(null)
    if (!isIntegerValueText(text)) return undefined
    const timer = setTimeout(() => setSettledText(text), SETTLED_BALANCE_TRIM_DELAY_MS)
    return () => clearTimeout(timer)
  }, [text, actionNonce])
  return settledText === text
}

// A pool's own Memory balance, as its own tiny component (rather than inline in the pool-card
// loop below) purely so useTrimBalanceWhenSettled gets its own hook instance per pool — a hook
// can't be called a variable number of times inside a single component's own render.
const PoolBalanceText = ({ bits, capacity, poolIndex, bonusActive, fullForDisplay }) => {
  const stableText = fullForDisplay ? formatDiskSizeInPoolUnit(capacity, poolIndex) : formatPoolBalanceStable(bits, poolIndex)
  const trimmed = useTrimBalanceWhenSettled(stableText)
  // The balance self-sizes below this pool's own fixed unit (see formatPoolBalance's own doc
  // comment in engine.js) — capacity itself stays fixed to the pool's own unit (never auto-
  // converting up to the next one), per formatDiskSizeInPoolUnit's own doc comment.
  const balance = trimmed && !fullForDisplay ? formatPoolBalance(bits, poolIndex) : stableText
  return <BalanceText $bonusActive={bonusActive}>{balance}</BalanceText>
}

const clampPercent = value => Math.min(100, Math.max(0, value))

// The pool tile is itself a button; say what tapping it does.
const TapHint = styled.span`
  font-size: 0.7rem;
  color: ${props => props.theme.color.textMuted};
`

const BAR_HEIGHT = 8

// Three columns (side text | bar | side text) so the bar is truly centered whatever the side widths.
const SubRow = styled.div`
  display: grid;
  grid-area: 2 / 1 / 3 / -1;
  grid-template-columns: 1fr 40% 1fr;
  align-items: center;
  gap: ${props => props.theme.space.sm};
  width: 100%;
  font-size: 0.7rem;
  font-variant-numeric: tabular-nums;

  ${props => !props.$hasBonus && css`
    display: contents;

    > span {
      grid-row: 2;
      min-width: 0;
      white-space: normal;
      overflow-wrap: anywhere;
      line-height: 1.1;
    }

    > :first-child {
      grid-column: 1;
    }
  `}
`

const CapacityText = styled.span`
  justify-self: start;
  text-align: left;
  color: ${props => props.theme.color.textMuted};
  white-space: nowrap;
`

const BonusText = styled.span`
  justify-self: end;
  font-weight: 600;
  color: ${props => props.theme.color.warn};
  white-space: nowrap;
`

// Shown in the bonus slot (right column, under the Speed figure) while no tap bonus is active — the
// bonus takes the slot over whenever it is.
const TimeText = styled.span`
  grid-column: 3;
  justify-self: end;
  text-align: right;
  color: ${props => props.theme.color.textMuted};
  white-space: nowrap;
`

const BarTrack = styled.div`
  position: relative;
  min-width: 0;
  height: ${BAR_HEIGHT}px;
  border-radius: ${props => props.theme.radius.pill};
  background: transparent;
  overflow: hidden;
`

// Centered via left: 50% + translateX(-50%) — the growth anchor that makes the bar expand and
// contract from the middle rather than from either edge, the way an ordinary progress bar would.
const BarFillBase = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: ${props => props.$widthPercent}%;
  border-radius: inherit;
  background: ${props => props.theme.color.accent};
`

const BarFillBonus = styled(BarFillBase)`
  background: ${props => props.theme.color.warn};
`

// The tap emoji is yellow, the same hue as the bonus bar it sits on in the dark theme; a thin dark
// outline (the same in both themes — a light halo would glow on the light theme's brown bar) keeps
// it legible there.
const TapIcon = styled.span`
  filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.85));
`

// Second row under the title row: Capacity under the section name (left), the tap bonus under the
// Speed/Bandwidth figure (right, "+x% 👆" — or, while no bonus is active, the time until the buffer is full), and between them a narrow bonus bar that only shows
// while a bonus is active (the fill-based multiplier itself is the tinted Speed figure, see
// getSpeedColor/formatSpeedText).
const CapacityBonusRow = ({ capacityText, bonusPercent = 0, ariaLabel, timeLeftText = null, bufferNoun = 'buffer' }) => {
  const clampedBonus = Math.min(FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT, Math.max(0, bonusPercent))
  const hasBonus = clampedBonus > 0
  return (
    <SubRow $hasBonus={hasBonus}>
      <CapacityText>max {capacityText}</CapacityText>
      {hasBonus && (
        <BarTrack
          role="progressbar"
          aria-label={`${ariaLabel} ping bonus`}
          aria-valuenow={Math.round(clampedBonus)}
          aria-valuetext={`+${Math.round(clampedBonus)}%`}
          aria-valuemin={0}
          aria-valuemax={FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT}
        >
          <BarFillBonus $widthPercent={(clampedBonus / FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT) * 100} />
        </BarTrack>
      )}
      {hasBonus && <BonusText>+{Math.round(clampedBonus)}% <TapIcon>👆</TapIcon></BonusText>}
      {!hasBonus && timeLeftText && <TimeText title={`Estimated time until this ${bufferNoun} is full, following the fill multiplier and assuming nothing else draws from it`}>⏳ {timeLeftText}</TimeText>}
    </SubRow>
  )
}

// Red (10%) → blue (100%) → green (1000%).
const SPEED_COLOR_STOPS = [
  [10, [229, 72, 77]],
  [100, [59, 130, 246]],
  [1000, [48, 164, 108]],
]

const getSpeedColor = percent => {
  const last = SPEED_COLOR_STOPS.length - 1
  if (percent <= SPEED_COLOR_STOPS[0][0]) return `rgb(${SPEED_COLOR_STOPS[0][1].join(',')})`
  if (percent >= SPEED_COLOR_STOPS[last][0]) return `rgb(${SPEED_COLOR_STOPS[last][1].join(',')})`
  const upper = SPEED_COLOR_STOPS.findIndex(([stop]) => percent <= stop)
  const [fromStop, fromRgb] = SPEED_COLOR_STOPS[upper - 1]
  const [toStop, toRgb] = SPEED_COLOR_STOPS[upper]
  const t = Math.log(percent / fromStop) / Math.log(toStop / fromStop)
  return `rgb(${fromRgb.map((c, i) => Math.round(c + (toRgb[i] - c) * t)).join(',')})`
}

// Before intro.mainGameUnlocked this page is a mandatory gate with no way out via Tiers (AppNav
// still shows the utilities). Once unlocked, AppNav's Foundry item reopens it at any time — nothing
// here is read-only. Data Stream + per-pool Memory/Storage are continuous sections on this one
// screen (no second-level tabs). Forced priority: Disk Fill > Speed > Provision Disk > Compute.
// focusNonce is accepted for App.jsx parity with MainPage; Foundry no longer has a tab to reset.
// The pool whose disk is being provisioned (or rebuilt) right now, else null.
export const getProvisioningPoolIndex = state => {
  const { intro } = state
  const exhausted = isDiskLadderExhaustedForActivePools(state)
  const lowerPending = isLowerDiskSizePending(state)
  if (lowerPending && !intro.diskBuild && !isDiskSizeUnlockAvailable(state) && !exhausted) return getPoolIndexForDiskSize(getDiskSize(state))
  if (intro.diskBuild) return getPoolIndexForDiskSize(intro.diskBuild.size)
  if (intro.diskBuildQueued && !exhausted && !lowerPending) return getPoolIndexForDiskSize(getPresentedDiskSize(state))
  return null
}

// An outbound Charger can unlock its output before Foundry Capacity reveals the corresponding Pool.
const getHighestEarnedPowerTier = state => {
  const intro = state.intro
  return Math.max(
    0,
    ...COMPUTE_BOOST_TIER_FIELDS.map((field, i) => (intro[field] ?? 0) > 0 ? i + 1 : 0),
    ...COMPUTE_MERGE_BOUNDARIES.map(({ autoFlagField }, i) =>
      intro[autoFlagField] || getChargerUnlockProgress(state, autoFlagField) > 0 ? i + 2 : 0),
    ...getComputeBoostLanes(intro).flatMap(lane => lane.queue),
  )
}

const getInlinePowerStatus = (lanes, tier) => {
  const running = lanes.filter(lane => lane.queue[0] >= tier)
  const waiting = lanes.some(lane => lane.queue[0] !== tier && lane.queue.includes(tier))
  const active = running.length > 1 ? `${running.length} boosts active` : running[0]
    ? `${COMPUTE_BOOST_DISPLAY[running[0].type].label} · ${formatPresetDuration(running[0].remainingSeconds)}` : null
  return [active, waiting ? 'Boost queued' : null].filter(Boolean).join(' · ')
}

// On a wide landscape iPad (single screen) the open pool's disks and Data Lake read in a side panel.
// One pool is always open there: the one the player picked, else the pool whose disk is being
// provisioned, else the largest pool (the same default the in-place layout uses).
const ByteFoundryPage = props => {
  const { state } = props.game
  const visiblePoolCount = getVisibleStoragePoolCount(state)
  const highestPowerTier = props.inlinePower && props.showPower ? getHighestEarnedPowerTier(state) : 0
  const lastTier = Math.max(visiblePoolCount, highestPowerTier)
  // Null follows the largest unlocked pool by default; 0 is an explicit "all collapsed" choice.
  const [expandedPoolIndex, setExpandedPoolIndex] = useState(null)
  // The pool the player opened themselves; a pool the layout opened (on rotation, or by default)
  // doesn't count, so the panel keeps following the provisioning pool until the player picks one.
  const [pickedPoolIndex, setPickedPoolIndex] = useState(null)
  const [openCards, setOpenCards] = useState({ tier: 0 })
  const requestedTier = props.powerEntry && props.inlinePower && visiblePoolCount > 0
    ? Math.max(1, Math.min(lastTier, props.powerEntry.tierIndex ?? 1)) : null
  useEffect(() => {
    if (requestedTier == null) return
    setOpenCards({ tier: requestedTier, power: true })
    setPickedPoolIndex(requestedTier)
  }, [props.powerEntry, requestedTier])
  useEffect(() => {
    setExpandedPoolIndex(null)
    // A pick holds while its pool is shown, also when another pool appears or goes.
    setPickedPoolIndex(current => (current > lastTier ? null : current))
  }, [visiblePoolCount, lastTier])
  const provisioning = getProvisioningPoolIndex(state)
  // Read every render, so the wide panel moves with provisioning as soon as it moves.
  const panelPool = pickedPoolIndex >= 1 && pickedPoolIndex <= lastTier
    ? pickedPoolIndex
    : provisioning >= 1 && provisioning <= visiblePoolCount ? provisioning : visiblePoolCount
  const enabled = Boolean(props.tabletSinglePage && state.intro.mainGameUnlocked && (isStorageUnlocked(state) || highestPowerTier > 0) && lastTier > 0)
  return (
    <SidePanelLayout bare={props.inlinePower} closable={false} defaultId={`pool-${panelPool}`} requestedId={requestedTier == null ? null : `pool-${requestedTier}`} enabled={enabled} label={props.inlinePower ? "Tier details" : "Pool details"} mainWidth={props.inlinePower ? "25rem" : "30rem"} preferDefault>
      <ByteFoundryContent {...props} highestPowerTier={highestPowerTier} openCards={openCards} setOpenCards={setOpenCards} expandedPoolIndex={expandedPoolIndex} panelPool={panelPool} setExpandedPoolIndex={setExpandedPoolIndex} setPickedPoolIndex={setPickedPoolIndex} />
    </SidePanelLayout>
  )
}

const ByteFoundryContent = ({ game, focusNonce: _focusNonce = 0, showOfflineProgress = true, tabletSinglePage = false, showMission = true, onIntroPingMount, onOpenFactory, onOpenPower, expandedPoolIndex, panelPool, setExpandedPoolIndex, setPickedPoolIndex, openCards, setOpenCards, showPower, iPadLayout, inlinePower = false, highestPowerTier = 0 }) => {
  const { actions, claimOfflineAdReward, dismissOfflineProgress, offlineProgress, state } = game
  const { intro } = state
  const sidePanelWide = useSidePanelWide()
  const provisioningNow = getProvisioningPoolIndex(state) != null
  const candidate = showMission ? getProgressionMission(state) : null
  const mission = candidate?.page === 'foundry' || candidate?.now.action === 'Open the Factory' ? candidate : null

  const isFull = intro.bits >= intro.capacity
  const dataStreamBalanceTrimmed = useTrimBalanceWhenSettled(
    formatMemoryBalanceValue(intro.bits, intro.capacity, intro.byteCreated, true),
  )
  const canCombine = !intro.byteCreated && intro.bits >= INTRO_BYTE_COMBINE_COST
  const storageRevealed = isStorageUnlocked(state)
  // Legacy saves can hold full disks without build totals; Flush temporarily wipes those totals.
  const showFirstDiskHint = storageRevealed && ![intro.disksBuiltTotal, intro.disks, intro.poolExponentBonuses]
    .some(counts => Object.values(counts ?? {}).some(count => count > 0))
  const visiblePoolCount = getVisibleStoragePoolCount(state)
  const foundrySpeed = getFoundrySpeed(intro, visiblePoolCount)
  const canAdjustFoundrySpeed = visiblePoolCount >= 2 && intro.byteCreated
  const [dataStreamExpanded, setDataStreamExpanded] = useState(false)
  const foundrySpeedId = useId()
  // In the wide panel the open pool is the page's panelPool (the pick, else provisioning, else the
  // largest), so a change to any of them moves the panel; in place, the player's expand/collapse.
  const visibleExpandedPool = sidePanelWide ? panelPool : expandedPoolIndex === 0 ? null : expandedPoolIndex ?? visiblePoolCount
  // Which speed-details popover is open: 'stream', 'upgrade', `pool-<n>`, or null; the anchor ref
  // follows that speed's button.
  const [speedDetailsKey, setSpeedDetailsKey] = useState(null)
  const speedDetailsAnchorRef = useRef(null)
  const closeSpeedDetails = useCallback(() => setSpeedDetailsKey(null), [])
  const toggleSpeedDetails = key => setSpeedDetailsKey(current => (current === key ? null : key))
  const formatStreamRate = bits => `${formatSpeedText(formatBitrate(bits))}/s`
  const productionRate = getIntroProductionRate(intro)
  const boostMultiplier = getComputeBoostMultiplier(intro)
  // Bottom-left-half figure (see "Speed/Bandwidth at bottom centre of left half" in CLAUDE.md) —
  // plain text, same convention a pool's own Bandwidth figure uses in its own footer row. Reuses
  // formatBitsInNearestUnit (the same binary B/KiB/MiB/… ladder the balance line above it already
  // renders in) rather than a bespoke bit-vs-Byte branch, so a large rate reads as "2 KiB/s" instead
  // of an unscaled "2048 B/s" — consistent short "B"/"KiB" unit symbols throughout, matching the
  // pool's own Bandwidth figure's "/s" convention rather than the
  // longer "bytes/sec" this used to spell out.
  // Shows what the stream actually delivers (getDataStreamDeliveredRate: base Speed × Compute Boost
  // × fill multiplier × Ping), not the theoretical base Speed.
  const dataStreamRateText = !intro.byteCreated ? null : formatStreamRate(getDataStreamDeliveredRate(intro))
  const dataStreamMultiplierPercent = getDataStreamMultiplierPercent(intro)
  const streamTapPercent = intro.dataStreamTapBonusPercent ?? 0
  // No estimate before the first Byte: nothing fills the stream on its own until then, only Ping does.
  const dataStreamTimeLeftText = intro.byteCreated
    ? formatBufferTimeToFull(intro.bits, intro.capacity, productionRate * boostMultiplier * getDataStreamTapMultiplier(intro), foundrySpeed)
    : null
  // Matches tapIntroBit's own post-reveal no-op guard (engine.js) — only relevant once Storage
  // pools are revealed (visiblePoolCount >= 1), the same condition that switches the tap itself
  // from a direct bit credit into a multiplier-bonus tap.
  // Every size ever reached (plus the ladder's current offer) — continuous Storage section on
  // this same screen, ascending via getDiskSizesToShow.

  // Starting the next disk's build stays on this page (the Byte Foundry's own core loop). Ranked
  // third in the forced priority order — see isProvisionDiskTurnAvailable. Every shown size's
  // DiskArrayRow (Cache then Disks per size, ascending) renders below as continuous sections.
  // Only the newest unlocked size is ever presented; smaller incomplete sizes (after a Foundry reset)
  // rebuild themselves automatically (tickAutoProvisionLowerDiskSizes).
  const lowerDiskSizePending = isLowerDiskSizePending(state)
  const autoDiskSize = getDiskSize(state)
  const diskSize = getPresentedDiskSize(state)
  const diskCost = getDiskCost(state, diskSize)
  const diskPassesRequired = getDiskProvisionPassesRequired(state, diskSize)
  const diskPoolIndex = getPoolIndexForDiskSize(diskSize)
  // Provisioning draws from this pool's buffer (minus the read cache's own claim) at the pool's fixed base Bandwidth.
  const diskPoolSpendableBufferBits = Math.max(0, getPoolBufferBits(state, diskPoolIndex) - getPoolCacheReservationBits(state, diskPoolIndex))
  const diskLadderExhausted = isDiskLadderExhaustedForActivePools(state)
  // A full array whose next size is reachable but locked: only Reformat unlocks it (and raises
  // the speed exponent via that pool/disk-size step's current achievement-adjusted rule).
  const diskUnlockAvailable = isDiskSizeUnlockAvailable(state)
  const speedExponent = getDataStreamSpeedExponent(intro)
  const speedExponentText = speedExponent.toFixed(3)
  const nextSpeedExponentText = getDataStreamSpeedExponent({ ...intro, unlockedDiskSteps: getUnlockedDiskSteps(intro) + 1 }).toFixed(3)
  const nextUnlockDiskSizeText = formatDiskSize(getDiskLadderSizeBits(getUnlockedDiskSteps(intro) + 1))
  const { requestReset, dialog: resetDialog } = useResetConfirmation(
    [game.savesMeta?.activeSlotId, game.sandboxActive, state.era?.count, getUnlockedDiskSteps(intro), diskUnlockAvailable].join(':'),
  )
  const handleUnlockDiskSizeClick = () => {
    if (!diskUnlockAvailable) return
    requestReset({
      key: 'reformat', prestige: true, icon: '💿', title: `Unlock ${nextUnlockDiskSizeText} disks?`, confirmLabel: 'Reformat',
      gain: [`${nextUnlockDiskSizeText} disks`, `Bitrate exponent ${speedExponentText} → ${nextSpeedExponentText}`],
      lose: ['Live Foundry balances', 'Pool compactions', 'Power units in automated tiers'],
      keep: ['Factory', 'Manual Power units', 'Previous upgrade levels for Data Stream, disks and lakes'],
      run: actions.unlockNextDiskSize,
    })
  }
  const diskSizesToShow = storageRevealed ? getDiskSizesToShow(state) : []
  const canStartDiskBuild = !lowerDiskSizePending && isProvisionDiskTurnAvailable(state)
  const diskBuildInProgress = intro.diskBuild
  // Provisioning is buffer-funded at the pool's fixed BASE Bandwidth (no fill multiplier): its cost is
  // diskPassesRequired passes of the disk's face-value size, drawn from the pool buffer each tick, and the
  // progress (fractional passes in diskProvisionPasses) is never lost — see provisionDisk/tickQueuedDiskBuild.
  // "Blocked by priority" = startable in principle but Disk Fill (higher priority) is pending.
  const diskBuildBlockedByPriority = !lowerDiskSizePending && !diskLadderExhausted && isProvisionDiskAvailable(state) && !canStartDiskBuild && !diskBuildInProgress
  // Clamped at diskPassesRequired so a stale over-required entry can't read as N/M with N > M.
  const diskPassesExact = Math.min(diskPassesRequired, getDiskProvisionPassesCollected(state, diskSize))
  const diskPassesCollected = Math.min(diskPassesRequired, Math.floor(diskPassesExact + 1e-9))
  const currentDiskPassPercent = diskPassesCollected === diskPassesRequired
    ? 100
    : clampPercent((diskPassesExact - diskPassesCollected) * 100)
  const currentDiskPassLabel = currentDiskPassPercent === 100 ? 100 : Math.min(99, Math.floor(currentDiskPassPercent + 1e-9))
  const diskBuildEngaged = diskPassesExact > 0 || intro.diskBuildQueued
  const diskBuildProgress = diskBuildInProgress
    ? clampPercent(100 - (diskBuildInProgress.remainingSeconds / diskBuildInProgress.totalSeconds) * 100)
    : diskLadderExhausted
      ? 100
      : !diskBuildEngaged
        ? 0
        : clampPercent((diskPassesExact / diskPassesRequired) * 100)
  const diskRedeemTierName = getDiskRedeemTierName(state, diskSize)
  const capacityHeld = isCapacityUpgradeHeldForBitrate(state)
  const capacityUpgradeArmable = !capacityHeld && isMemoryCapacityUpgradeArmable(state)
  const speedUpgradeArmable = isSpeedUpgradeArmable(state)
  const capacityUpgradeQueued = Boolean(intro.capacityUpgradeQueued)
  const speedUpgradeQueued = Boolean(intro.speedUpgradeQueued)
  const upgradeRunning = capacityUpgradeQueued || speedUpgradeQueued
  const capacityUpgradeCost = getTimedCapacityUpgradeCostBits(intro)
  const speedUpgradeCost = getTimedBitrateUpgradeCostBits(intro)
  // Capacity doubles on its own button; Speed (derived from its own basis, which trails Capacity)
  // grows ×2^exponent per upgrade (see getDataStreamSpeedBytesPerSecond / getDataStreamSpeedExponent).
  const nextCapacity = getNextIntroCapacity(intro.capacity)
  const capacityStepText = `×${formatThreeSignificant(nextCapacity / intro.capacity)}`
  const nextCapacityText = formatMemoryCapacityValue(nextCapacity, true)
  // Reclamation V syncs Bitrate to Capacity: the one Upgrade raises both and there is no Upgrade Bitrate.
  const bitrateSynced = isBitrateSyncedToCapacity(intro)
  const nextRate = bitrateSynced
    ? getIntroProductionRate({ ...intro, capacity: nextCapacity })
    : getIntroProductionRate({ ...intro, speedCapacity: getNextSpeedBasisBits(intro) })
  const nextRateText = `${formatBitrate(nextRate)}/s`
  const speedGainText = productionRate > 0 ? `×${Number((nextRate / productionRate).toFixed(2))}` : ''

  const combineProgress = clampPercent((intro.bits / INTRO_BYTE_COMBINE_COST) * 100)
  const capacityUpgradeProgress = clampPercent(((intro.capacityUpgradeProgress ?? 0) / capacityUpgradeCost) * 100)
  const speedUpgradeProgress = clampPercent(((intro.speedUpgradeProgress ?? 0) / speedUpgradeCost) * 100)
  const runningProgress = speedUpgradeQueued ? speedUpgradeProgress : capacityUpgradeProgress
  // The bar draws at base Speed × the Data Stream tap bonus (getRunningUpgradeDraw), so the time left is linear.
  const runningDraw = getRunningUpgradeDraw(intro)
  const runningCost = runningDraw?.cost ?? 0
  const runningDone = runningDraw?.progress ?? 0
  const runningMultiplierPercent = runningDraw?.multiplierPercent ?? 100
  const runningRateText = formatStreamRate(runningDraw?.rate ?? 0)
  const runningRate = runningDraw?.rate ?? 0
  const runningTimeLeftText = formatUpgradeTimeLeft(runningRate > 0 && runningCost > 0
    ? Math.max(0, runningCost - runningDone) / runningRate
    : Infinity)
  const fullProgress = clampPercent((intro.bits / intro.capacity) * 100)

  // The shared Provision Disk control (one ladder spanning every pool, not per-pool) — rendered
  // in the Data Stream card's own actions, directly below Upgrade Data Stream; hidden only while
  // the pool its current offer belongs to is rebuilding after a pool-local reset.
  // Clicking arms the build (provisionDisk when it is Provision Disk's turn, otherwise queueDiskBuild so it starts the
  // instant it can); an armed build then draws from the pool staging at the pool's fixed bandwidth on every tick.
  const handleProvisionDiskClick = () => {
    if (canStartDiskBuild) {
      actions.provisionDisk()
    } else {
      actions.queueDiskBuild()
    }
  }
  const diskBuildQueued = intro.diskBuildQueued
  // One explicit status per state, so the button never reads the same while ready, queued, or
  // waiting. Pass count shows whenever it carries information (multi-pass, or any pass banked).
  const diskPassesFraction = `${diskPassesCollected}/${diskPassesRequired}`
  const diskPassesText = !diskBuildEngaged && diskPassesRequired > 1 ? ` · ${diskPassesFraction}` : ''
  const diskOfferLabel = `Build ${formatDiskSize(diskSize)} Disk`
  // An armed build is the only state where provisioning is actually progressing (it draws as
  // the buffer allows), so it alone gets the progressive title, the pulse and the hourglass — idle
  // states keep the imperative "Provision …" so the two never read alike.
  const diskProvisioningActive = Boolean(diskBuildQueued) && !diskBuildInProgress && !diskLadderExhausted && !lowerDiskSizePending
  const showDiskPasses = diskBuildEngaged && !diskBuildInProgress && !diskLadderExhausted && !lowerDiskSizePending && !diskUnlockAvailable
  const queuedDiskPhase = canStartDiskBuild ? (diskPoolSpendableBufferBits > 0 ? 'building' : 'waiting for staging') : diskBuildBlockedByPriority ? 'after disk fill' : 'waiting for pool'
  // Reformat restores the smaller sizes one full disk at a time, not in paid passes.
  const showDiskReprovision = lowerDiskSizePending && !diskBuildInProgress && !diskUnlockAvailable && !diskLadderExhausted
  const rebuildPoolIndex = getPoolIndexForDiskSize(autoDiskSize)
  const rebuildDrawRate = showDiskReprovision
    ? getStoragePoolBandwidth(state, rebuildPoolIndex) * getPoolTapMultiplier(state, rebuildPoolIndex)
    : 0
  const rebuildSpendable = showDiskReprovision
    ? Math.max(0, getPoolBufferBits(state, rebuildPoolIndex) - getPoolCacheReservationBits(state, rebuildPoolIndex))
    : 0
  // Match the engine’s eligibility, and preserve the saved fill while any block is active.
  const lowerRebuildWaitReason = !lowerDiskSizePending ? null
    : intro.diskBuild ? 'waiting for build'
      : isLaterPoolProvisioningLocked(state, rebuildPoolIndex) ? 'waiting for earlier pool'
      : isStoragePoolRebuilding(state, rebuildPoolIndex) ? 'waiting for pool'
      : getPoolBufferCapacity(state, rebuildPoolIndex) < autoDiskSize || !(rebuildDrawRate > 0) ? 'waiting for pool capacity'
      : rebuildSpendable <= 0 ? 'waiting for staging'
      : null
  const currentReprovisionPercent = intro.lowerRebuild?.size === autoDiskSize
    ? clampPercent(intro.lowerRebuild.progress * 100)
    : 0
  const lastReprovisionSize = showDiskReprovision ? getDiskLadderSizeBits(getUnlockedDiskSteps(intro) - 1) : autoDiskSize
  const reprovisionRange = lastReprovisionSize > autoDiskSize
    ? `${formatDiskSize(autoDiskSize)} → ${formatDiskSize(lastReprovisionSize)}`
    : `${formatDiskSize(autoDiskSize)} disks`
  const currentReprovisionLabel = Math.min(99, Math.floor(currentReprovisionPercent))
  // Reformat only increments built after a disk fills. The live full count may drop when Factory spends it.
  const restoredDiskCount = Math.min(DISK_ARRAY_LADDER_CAP, intro.disksBuiltTotal?.[autoDiskSize] ?? 0)
  const reprovisionRemaining = Math.max(0, (1 - currentReprovisionPercent / 100) * autoDiskSize)
  const reprovisionBanked = Math.min(reprovisionRemaining, rebuildSpendable)
  const reprovisionInflow = showDiskReprovision && !lowerRebuildWaitReason
    ? getPoolAvailableFillRate(state, rebuildPoolIndex) * getPoolEffectMultiplier(state, rebuildPoolIndex)
    : 0
  const reprovisionNeedsInflow = reprovisionRemaining > reprovisionBanked
  const reprovisionSeconds = lowerRebuildWaitReason
    ? Infinity
    : getReprovisionSeconds(reprovisionRemaining, reprovisionBanked, rebuildDrawRate, reprovisionInflow)
  const diskBuildStatus = diskBuildInProgress
    ? { icon: '🏗', label: `Building ${formatDiskSize(diskBuildInProgress.size)} Disk`, status: `${Math.ceil(diskBuildInProgress.remainingSeconds)}s left` }
    : diskLadderExhausted
      ? { icon: '✅', label: `All Pools Complete (${formatDiskSize(diskSize)})`, status: null }
      : lowerDiskSizePending
        ? { icon: '🔁', label: diskOfferLabel, status: `Rebuilding ${formatDiskSize(autoDiskSize)} first · ${lowerRebuildWaitReason ?? 'automatic'}` }
      : diskBuildQueued
        ? {
            icon: '⏳',
            label: `Building ${formatDiskSize(diskSize)} Disk`,
            status: `Queued · ${queuedDiskPhase}`,
          }
        : canStartDiskBuild
          ? { icon: '🏦', label: diskOfferLabel, status: `Ready · ${COST_ICON} ${formatDiskSize(diskCost)}${diskPassesText}` }
          : {
              icon: '🏦',
              label: diskOfferLabel,
              status: `${COST_ICON} ${formatDiskSize(diskCost)}${diskPassesText} · tap to queue`,
              reason: diskBuildBlockedByPriority ? 'disk fill comes first' : 'pool not ready (offline, rebuilding or too small)',
            }
  const diskFundingTapMultiplier = getPoolTapMultiplier(state, lowerDiskSizePending ? rebuildPoolIndex : diskPoolIndex)
  const diskFundingMultiplierPercent = 100 * diskFundingTapMultiplier
  const diskFundingRate = lowerDiskSizePending ? rebuildDrawRate : getStoragePoolBandwidth(state, diskPoolIndex) * diskFundingTapMultiplier
  const diskFundingSpeedText = `${formatSpeedText(formatBitrate(diskFundingRate))}/s`
  const diskDisplayedProgress = showDiskReprovision ? currentReprovisionPercent : diskBuildProgress
  // Provisioning draws the remaining bits at base Bandwidth × tap bonus; whatever the buffer can't cover yet arrives
  // at the (fill-multiplied) buffer pace, capped by that same fixed speed.
  const provisionRemainingBits = Math.max(0, (diskPassesRequired - diskPassesExact) * diskSize)
  const provisionDeliveredRate = getPoolAvailableFillRate(state, diskPoolIndex) * getPoolEffectMultiplier(state, diskPoolIndex)
  const provisionFromBuffer = Math.min(provisionRemainingBits, diskPoolSpendableBufferBits)
  const provisionSeconds = diskFundingRate > 0
    ? provisionFromBuffer / diskFundingRate + (provisionRemainingBits - provisionFromBuffer) / Math.max(Math.min(diskFundingRate, provisionDeliveredRate), Number.MIN_VALUE)
    : Infinity
  const diskFundingTimeText = lowerDiskSizePending
    ? formatUpgradeTimeLeft(reprovisionSeconds)
    : diskBuildBlockedByPriority
      ? '—'
      : formatUpgradeTimeLeft(provisionSeconds)
  const diskShowsFundingStats = showDiskReprovision || (storageRevealed && !diskLadderExhausted && !diskBuildInProgress && diskFundingRate > 0 && diskBuildQueued)
  const unlockDiskSizeButton = (
    <Button
      aria-label="reformat to unlock disk size"
      onClick={handleUnlockDiskSizeClick}
      title={`Reformat the Byte Foundry to unlock ${nextUnlockDiskSizeText} disks. The Foundry rebuilds automatically up to its previous upgrade levels. Power tiers with Auto-charge and pool compactions restart. The bitrate exponent rises ${speedExponentText} → ${nextSpeedExponentText}.`}
      type="button"
      variant="prestige"
    >
      <MilestoneButtonContent>
        <span>🔁 Reformat: unlock {nextUnlockDiskSizeText} Disks</span>
        <MilestoneCostLine>{`Bitrate exponent ${speedExponentText} → ${nextSpeedExponentText} · auto-rebuilds to your highs`}</MilestoneCostLine>
      </MilestoneButtonContent>
    </Button>
  )
  const starterDisk = isStarterDiskAvailable(state)
  const starterDiskButton = (
    <Button aria-label="install first disk" onClick={actions.installStarterDisk} type="button" variant="info" $pulse>
      <MilestoneButtonContent>
        <span>💾 Install {formatDiskSize(diskSize)} Disk</span>
        <MilestoneCostLine>Free · ready at once</MilestoneCostLine>
      </MilestoneButtonContent>
    </Button>
  )
  const provisionDiskButton = diskUnlockAvailable ? unlockDiskSizeButton : starterDisk ? starterDiskButton : (
    <Button
      aria-label={diskBuildInProgress ? 'disk array rebuilding' : diskLadderExhausted ? 'disk ladder complete' : 'build disk'}
      aria-description={diskBuildStatus.reason ? `${diskBuildStatus.status} (${diskBuildStatus.reason})` : diskBuildStatus.status ?? undefined}
      disabled={!!diskBuildInProgress || diskLadderExhausted || lowerDiskSizePending}
      onClick={handleProvisionDiskClick}
      title={
        diskBuildInProgress
          ? `Building ${formatDiskSize(diskBuildInProgress.size)} — ${Math.ceil(diskBuildInProgress.remainingSeconds)}s (array offline)`
          : diskLadderExhausted
            ? `All ${getStoragePoolCount()} storage pools are complete through ${formatDiskSize(diskSize)}`
            : lowerDiskSizePending
              ? `Smaller sizes are rebuilt first (one staging fill per disk, no provisioning cost) (${formatDiskSize(autoDiskSize)} now); ${formatDiskSize(diskSize)} unlocks for provisioning once they are done`
            : diskBuildQueued
              ? `Armed — draws from the pool staging at the pool's fixed bandwidth${diskBuildBlockedByPriority ? ' once Disk Fill is done' : ''} (${diskPassesCollected}/${diskPassesRequired} passes so far)`
              : canStartDiskBuild
                ? (!intro.mainGameUnlocked
                  ? `Uses ${formatDiskSize(diskCost)} from this Storage Pool. The disk starts empty and fills on its own.`
                  : diskRedeemTierName
                  ? `Costs ${formatDiskSize(diskCost)}, paid in ${diskPassesRequired} pass${diskPassesRequired === 1 ? '' : 'es'} of ${formatDiskSize(diskSize)} each (${diskPassesCollected}/${diskPassesRequired} collected) — creates an empty ${formatDiskSize(diskSize)} container; its cache fills it automatically, and once full it is pulled right away to complete a ${diskRedeemTierName} level`
                  : `Costs ${formatDiskSize(diskCost)}, paid in ${diskPassesRequired} pass${diskPassesRequired === 1 ? '' : 'es'} of ${formatDiskSize(diskSize)} each (${diskPassesCollected}/${diskPassesRequired} collected) — creates an empty ${formatDiskSize(diskSize)} container; its cache fills it automatically; it is pulled once its matching tier reaches the matching level`)
                : diskBuildBlockedByPriority
                  ? 'Disk Fill comes first — click to arm this build so it starts the instant it is your turn'
                  : `The pool isn't ready yet (offline, rebuilding or too small) — click to arm this build so it starts as soon as it is (${diskPassesCollected}/${diskPassesRequired} passes so far)`
      }
      type="button"
      variant={diskLadderExhausted || lowerDiskSizePending ? 'neutral' : diskBuildQueued ? 'smart' : canStartDiskBuild ? 'info' : 'neutral'}
      $progress={showDiskPasses ? currentDiskPassPercent : diskDisplayedProgress}
      $pulse={diskProvisioningActive}
    >
      {diskShowsFundingStats ? (
        <RunningUpgradeContent>
          <RunningTitle>{diskBuildStatus.icon} {showDiskReprovision ? reprovisionRange : `${formatDiskSize(diskSize)} Disk…`}</RunningTitle>
          <RunningChange>{showDiskReprovision
            ? lowerRebuildWaitReason ? lowerRebuildWaitReason[0].toUpperCase() + lowerRebuildWaitReason.slice(1) : 'Reprovisioning'
            : queuedDiskPhase[0].toUpperCase() + queuedDiskPhase.slice(1)}</RunningChange>
          <RunningPercent>{showDiskReprovision ? currentReprovisionLabel : showDiskPasses ? currentDiskPassLabel : Math.floor(diskDisplayedProgress)}%</RunningPercent>
          {(!showDiskReprovision || !lowerRebuildWaitReason) && (
            <ProvisionSpeed style={{ color: getSpeedColor(diskFundingMultiplierPercent) }} title="Pool fill bandwidth funding this disk">📶 {diskFundingSpeedText}</ProvisionSpeed>
          )}
          {diskFundingTimeText !== '—' && (
            <RunningTime title={showDiskReprovision ? 'Estimated time to fill the current disk at the present rate' : undefined}>
              ⏳ {showDiskReprovision && reprovisionNeedsInflow ? '~' : ''}{diskFundingTimeText}
            </RunningTime>
          )}
        </RunningUpgradeContent>
      ) : (
        <MilestoneButtonContent>
          <span>{diskBuildStatus.icon} {diskBuildStatus.label}{diskProvisioningActive ? '…' : ''}</span>
          {(diskBuildStatus.status || showDiskPasses) && (
            <MilestoneCostLine>{[diskBuildStatus.status, showDiskPasses ? `${currentDiskPassLabel}% this pass` : null].filter(Boolean).join(' · ')}</MilestoneCostLine>
          )}
        </MilestoneButtonContent>
      )}
      {!showDiskPasses && !showDiskReprovision && (
        <VisuallyHidden
          role="progressbar"
          aria-label="byte foundry disk build progress"
          aria-valuenow={Math.round(diskDisplayedProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      )}
    </Button>
  )

  // Drop an open key whose speed button has gone (an upgrade finished, a pool hidden by a reset), so
  // it can't silently reopen when that speed comes back.
  const speedDetailsKeyAvailable = speedDetailsKey === null ||
    (speedDetailsKey === 'stream' && Boolean(dataStreamRateText)) ||
    (speedDetailsKey === 'upgrade' && intro.byteCreated && upgradeRunning && Boolean(runningDraw)) ||
    (storageRevealed && Array.from({ length: visiblePoolCount }, (_, offset) => `pool-${offset + 1}`).some(key => speedDetailsKey === key || speedDetailsKey?.startsWith(`${key}-`)))
  useEffect(() => {
    if (!speedDetailsKeyAvailable) setSpeedDetailsKey(null)
  }, [speedDetailsKeyAvailable])
  const streamSpeedDetailsOpen = speedDetailsKey === 'stream'
  let streamSpeedDetailRows = null
  if (streamSpeedDetailsOpen) {
    const streamBasePercent = getDataStreamBaseMultiplierPercent(intro)
    let poolsBandwidth = 0
    for (let index = 1; index <= visiblePoolCount; index += 1) poolsBandwidth += getStoragePoolBandwidth(state, index)
    streamSpeedDetailRows = [
      { label: 'Bitrate now', value: dataStreamRateText },
      { label: 'Base Bitrate', value: formatStreamRate(productionRate) },
      ...(boostMultiplier !== 1 ? [{ label: 'Compute Boost', value: `×${boostMultiplier}` }] : []),
      { label: 'Fill multiplier', value: `${Math.round(streamBasePercent)}%` },
      ...(streamTapPercent > 0 ? [{ label: 'Remaining Ping bonus', value: `+${Math.round(streamTapPercent)}%` }] : []),
      { label: 'Bitrate exponent', value: speedExponentText },
      ...(storageRevealed && visiblePoolCount > 0
        ? [{ label: 'Reserved by pools', value: formatStreamRate(Math.min(productionRate, poolsBandwidth)) }]
        : []),
      ...(runningDraw ? [{ label: 'Upgrade bar drawing', value: runningRateText }] : []),
      { label: 'Buffer', value: `${Math.floor(fullProgress * 10) / 10}% full` },
      { label: 'Time to full', value: dataStreamTimeLeftText ?? (isFull ? 'Full' : '—') },
      ...(speedUpgradeArmable && !upgradeRunning ? [{ label: 'After Upgrade Bitrate', value: `${nextRateText} (${speedGainText})` }] : []),
    ]
  }
  const upgradeSpeedDetailsOpen = speedDetailsKey === 'upgrade' && Boolean(runningDraw)
  const upgradeSpeedDetailRows = upgradeSpeedDetailsOpen
    ? [
        { label: 'Draw now', value: runningRateText },
        { label: 'Base Bitrate', value: formatStreamRate(productionRate) },
        { label: 'Data Stream delivers', value: dataStreamRateText },
        { label: 'Progress', value: `${formatBitsInNearestUnit(runningDone)} / ${formatBitsInNearestUnit(runningCost)}` },
        { label: 'Time left', value: runningTimeLeftText },
        ...(runningDraw.kind === 'speed'
          ? [{ label: 'Bitrate after', value: formatBitsTransition(productionRate, nextRate, '/s') }]
          : [
              { label: 'Capacity after', value: formatBitsTransition(intro.capacity, nextCapacity) },
              ...(bitrateSynced ? [{ label: 'Bitrate after', value: formatBitsTransition(productionRate, nextRate, '/s') }] : []),
            ]),
      ]
    : null

  const diskWork = intro.byteCreated && storageRevealed ? (
        <ProvisionCard aria-label="Disks" $showDiskPasses={showDiskPasses || showDiskReprovision} data-side-panel-top-pair>
          {provisionDiskButton}
          {showDiskPasses && (
            <>
              <VisuallyHidden
                role="progressbar"
                aria-label="Current disk build pass"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={currentDiskPassLabel}
              />
              <ProvisionPasses
                role="progressbar"
                aria-label="Disk build passes completed"
                aria-valuemin={0}
                aria-valuemax={diskPassesRequired}
                aria-valuenow={diskPassesCollected}
                aria-valuetext={`${diskPassesCollected} of ${diskPassesRequired} passes`}
                $progress={diskPassesCollected / diskPassesRequired * 100}
              >
                <ProvisionPassDividers aria-hidden="true" data-provision-pass-segments>
                  {Array.from({ length: diskPassesRequired }, (_, index) => <span key={index} />)}
                </ProvisionPassDividers>
                <strong aria-hidden="true">{diskPassesFraction}</strong>
              </ProvisionPasses>
            </>
          )}
          {showDiskReprovision && (
            <>
              <VisuallyHidden
                role="progressbar"
                aria-label="Current disk refill during reprovisioning"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={currentReprovisionLabel}
              />
              <ProvisionPasses
                role="progressbar"
                aria-label={`${formatDiskSize(autoDiskSize)} disks restored`}
                aria-valuemin={0}
                aria-valuemax={DISK_ARRAY_LADDER_CAP}
                aria-valuenow={restoredDiskCount}
                aria-valuetext={`${restoredDiskCount} of ${DISK_ARRAY_LADDER_CAP} disks restored`}
                $progress={restoredDiskCount / DISK_ARRAY_LADDER_CAP * 100}
              >
                <ProvisionPassDividers aria-hidden="true" data-reprovision-disk-segments>
                  {Array.from({ length: DISK_ARRAY_LADDER_CAP }, (_, index) => <span key={index} />)}
                </ProvisionPassDividers>
                <strong aria-hidden="true">{restoredDiskCount}/{DISK_ARRAY_LADDER_CAP}</strong>
              </ProvisionPasses>
            </>
          )}
          {showFirstDiskHint && !starterDisk && (
            <FirstDiskHint>
              {intro.mainGameUnlocked
                ? 'Disks fill with Foundry data and automatically complete matching Factory levels. Then they refill.'
                : 'Building uses data from this Storage Pool. A finished disk fills and refills.'}
            </FirstDiskHint>
          )}
        </ProvisionCard>
  ) : null

  return (
    <RootDiv $tabletSinglePage={tabletSinglePage && intro.mainGameUnlocked && !sidePanelWide} $multiplePools={visiblePoolCount > 1}>
      {/* While a disk is provisioning, the wide iPad layout lifts the page's top into a full-width row
          with the Data Stream and Provision Disk side by side above the pools and the pool panel. The
          offline notice (a fixed overlay, so it takes no room in the row) stays first in reading order. */}
      <SidePanelTop show={!inlinePower && provisioningNow}>
      {showOfflineProgress && (
        <OfflineProgressNotice
          capRaisable={isSleepModeCapRaisable(state)}
          claimOfflineAdReward={claimOfflineAdReward}
          dismissOfflineProgress={dismissOfflineProgress}
          offlineProgress={offlineProgress}
        />
      )}
      <PageHeader title="Byte Foundry" />
      <MissionCard mission={mission} onShown={game.actions?.recordMissionShown} onContinue={intro.mainGameUnlocked && mission?.now.action ? onOpenFactory : undefined} />
      {/* Power lives behind the Data tab, which is easy to miss: offer it until its guide has been read. */}
      {onOpenPower && showPower && !isGuideSeen(state, 'power') && isAchievementConditionMet(state, { kind: 'powerPageUnlocked' }) && (
        <Button type="button" variant="primary" onClick={() => onOpenPower()}>⚡ Power is unlocked: open it</Button>
      )}

      <DataStreamCard aria-label="Data Stream" $boosted={isDataStreamBoosted(intro)} data-side-panel-top-pair>
        <DataStreamTile
          as={intro.mainGameUnlocked ? 'div' : 'section'}
          aria-label={intro.mainGameUnlocked ? undefined : 'data stream balance'}
          $progress={fullProgress}
        >
          <PoolTileContent>
            <BufferSummary>
              <SectionTitle>
                {canAdjustFoundrySpeed ? (
                  <TitleToggle
                    type="button"
                    aria-expanded={dataStreamExpanded}
                    aria-controls={foundrySpeedId}
                    onClick={() => setDataStreamExpanded(expanded => !expanded)}
                  >
                    <span><LeadIcon>🌊</LeadIcon>Data Stream</span>
                  </TitleToggle>
                ) : <span><LeadIcon>🌊</LeadIcon>Data Stream</span>}
              </SectionTitle>
              <BalanceText $bonusActive={streamTapPercent > 0}>
                {isFoundryBufferChurningAtCapacity(state)
                  ? formatMemoryCapacityValue(intro.capacity, intro.byteCreated)
                  : formatMemoryBalanceValue(intro.bits, intro.capacity, intro.byteCreated, !dataStreamBalanceTrimmed)}
              </BalanceText>
              {dataStreamRateText && (
                <SpeedButton
                  ref={streamSpeedDetailsOpen ? speedDetailsAnchorRef : undefined}
                  $color={getSpeedColor(dataStreamMultiplierPercent)}
                  title={`Delivered bitrate at ${Math.round(dataStreamMultiplierPercent)}% fill multiplier`}
                  aria-label={`data stream bitrate ${dataStreamRateText}, show bitrate details`}
                  aria-haspopup="dialog"
                  aria-expanded={streamSpeedDetailsOpen}
                  aria-controls={streamSpeedDetailsOpen ? 'data-stream-speed-details' : undefined}
                  onClick={() => toggleSpeedDetails('stream')}
                >
                  📶 {dataStreamRateText}
                </SpeedButton>
              )}
              {streamSpeedDetailsOpen && (
                <SpeedDetailsPopover
                  anchorRef={speedDetailsAnchorRef}
                  id="data-stream-speed-details"
                  onClose={closeSpeedDetails}
                  title="Data Stream bitrate"
                  rows={streamSpeedDetailRows}
                />
              )}
              <CapacityBonusRow
                capacityText={formatMemoryCapacityValue(intro.capacity, intro.byteCreated)}
                bonusPercent={streamTapPercent}
                timeLeftText={dataStreamTimeLeftText}
                ariaLabel="data stream fill-based bitrate multiplier"
              />
            </BufferSummary>
            <VisuallyHidden
              role="progressbar"
              aria-label="data stream bit balance"
              aria-valuenow={intro.bits}
              aria-valuemin={0}
              aria-valuemax={intro.capacity}
            />
          </PoolTileContent>
        </DataStreamTile>

        {intro.byteCreated && upgradeRunning && (
          <UpgradeStatusTile
            aria-label={speedUpgradeQueued ? 'upgrade bitrate' : 'upgrade capacity'}
            as="section"
            title={speedUpgradeQueued
              ? 'Upgrading Bitrate — pulling the Data Stream\'s Bitrate into the bar'
              : `Upgrading to ${nextCapacityText} — pulling the Data Stream's base Bitrate into the bar`}
          >
            <RunningUpgradeContent>
              <RunningTitle><LeadIcon>⏫</LeadIcon>Upgrading<UpgradingDots>…</UpgradingDots></RunningTitle>
              <RunningChange>
                <LeadIcon>{speedUpgradeQueued ? '📶' : '🌊'}</LeadIcon>
                {speedUpgradeQueued
                  ? formatBitsTransition(productionRate, nextRate, '/s')
                  : formatBitsTransition(intro.capacity, nextCapacity)}
              </RunningChange>
              <RunningPercent>{Math.floor(runningProgress)}%</RunningPercent>
              <SpeedButton
                ref={upgradeSpeedDetailsOpen ? speedDetailsAnchorRef : undefined}
                $color={getSpeedColor(runningMultiplierPercent)}
                style={{ gridColumn: 3, gridRow: 1, alignSelf: 'start', justifySelf: 'end' }}
                title="Upgrade draw at a constant 1x Bitrate"
                aria-label={`upgrade draw bitrate ${runningRateText}, show bitrate details`}
                aria-haspopup="dialog"
                aria-expanded={upgradeSpeedDetailsOpen}
                aria-controls={upgradeSpeedDetailsOpen ? 'upgrade-speed-details' : undefined}
                onClick={() => toggleSpeedDetails('upgrade')}
              >
                📶 {runningRateText}
              </SpeedButton>
              {upgradeSpeedDetailsOpen && (
                <SpeedDetailsPopover
                  anchorRef={speedDetailsAnchorRef}
                  id="upgrade-speed-details"
                  onClose={closeSpeedDetails}
                  title={runningDraw.kind === 'speed' ? 'Upgrade Bitrate draw' : 'Upgrade Capacity draw'}
                  rows={upgradeSpeedDetailRows}
                />
              )}
              <RunningTime>⏳ {runningTimeLeftText}</RunningTime>
            </RunningUpgradeContent>
            <UpgradeBar $fill={Math.min(1, Math.max(0, runningProgress / 100))} aria-hidden="true" />
            <VisuallyHidden
              role="progressbar"
              aria-label="data stream upgrade progress"
              aria-valuenow={Math.round(runningProgress)}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </UpgradeStatusTile>
        )}

        {(canCombine || (intro.byteCreated && !upgradeRunning)) && (
        <ActionsRow>
          {canCombine && (
            <Button
              aria-label="compile 8 bits into a Byte"
              onClick={actions.combineIntroByte}
              type="button"
              variant="primary"
              $progress={combineProgress}
            >
              <ButtonContent>🔗 Compile into a Byte</ButtonContent>
              <VisuallyHidden
                role="progressbar"
                aria-label="byte foundry compile progress"
                aria-valuenow={intro.bits}
                aria-valuemin={0}
                aria-valuemax={INTRO_BYTE_COMBINE_COST}
              />
            </Button>
          )}

          {/* Two upgrade buttons; while either runs they are replaced by one inert status bar (aria-disabled,
              not `disabled`, so it keeps its colors and pulse) filled by the running upgrade's progress.
              No cancel — the buttons return when the upgrade completes. */}
          {intro.byteCreated && !upgradeRunning && (
            <MilestonesRow>
              {!upgradeRunning && (
                <>
                  <Button
                    aria-label="upgrade data stream capacity"
                    disabled={!capacityUpgradeArmable}
                    onClick={actions.pickIntroCapacityMilestone}
                    title={capacityUpgradeArmable
                      ? `Pull the Data Stream's base Bitrate into the upgrade; its bar filling makes Capacity ten times bigger${bitrateSynced ? ' and raises Bitrate with it' : ''}`
                      : capacityHeld ? 'Upgrade Bitrate first: it is much quicker' : 'Capacity is already at its maximum'}
                    aria-description={capacityUpgradeArmable ? `Costs ${formatBitsInNearestUnit(capacityUpgradeCost)}; capacity ${nextCapacityText}${bitrateSynced ? ` and bitrate ${nextRateText}` : ''} after upgrading` : undefined}
                    type="button"
                    variant={capacityUpgradeArmable ? 'prestige' : 'neutral'}
                  >
                    <MilestoneButtonContent>
                      <span>{bitrateSynced ? 'Upgrade' : 'Upgrade Capacity'}</span>
                      <MilestoneCostLine>
                        {capacityUpgradeArmable
                          ? `${COST_ICON} ${formatBitsInNearestUnit(capacityUpgradeCost)} · holds ${capacityStepText}${bitrateSynced ? ` · 📶 ${speedGainText}` : ''}`
                          : capacityHeld ? 'Upgrade Bitrate first' : 'Max capacity'}
                      </MilestoneCostLine>
                    </MilestoneButtonContent>
                  </Button>
                  {!bitrateSynced && (
                  <Button
                    aria-label="upgrade data stream bitrate"
                    disabled={!speedUpgradeArmable}
                    onClick={actions.queueIntroSpeedUpgrade}
                    title={speedUpgradeArmable
                      ? 'Pull the Data Stream\'s base Bitrate into the upgrade; its bar filling raises Bitrate'
                      : `Base Bitrate cannot exceed Capacity^${speedExponentText} — upgrade Capacity first`}
                    aria-description={speedUpgradeArmable ? `Costs ${formatBitsInNearestUnit(speedUpgradeCost)}; bitrate ${nextRateText} after upgrading` : undefined}
                    type="button"
                    variant={speedUpgradeArmable ? 'prestige' : 'neutral'}
                  >
                    <MilestoneButtonContent>
                      <span>Upgrade Bitrate</span>
                      <MilestoneCostLine>
                        {speedUpgradeArmable
                          ? `${COST_ICON} ${formatBitsInNearestUnit(speedUpgradeCost)} · ${speedGainText} faster`
                          : 'Needs Capacity'}
                      </MilestoneCostLine>
                    </MilestoneButtonContent>
                  </Button>
                  )}
                </>
              )}
            </MilestonesRow>
          )}

        </ActionsRow>
        )}
        {canAdjustFoundrySpeed && (
          <FoundrySpeed key={`${visiblePoolCount}:${foundrySpeed}`} state={state}
            speed={foundrySpeed} maximum={visiblePoolCount} id={foundrySpeedId} hidden={!dataStreamExpanded}
            onSave={actions.saveFoundrySpeed} />
        )}
      </DataStreamCard>

      {/* Reformat keeps the Factory unlocked but clears the Byte; Ping must return until Compile. */}
      {!intro.byteCreated && (
        <IntroPingButton
          ref={onIntroPingMount}
          aria-label="ping to generate a bit"
          disabled={isFull}
          onClick={actions.tapIntroBit}
          type="button"
        >
          👆 Ping
        </IntroPingButton>
      )}
      {(!inlinePower || !sidePanelWide) && diskWork}
      </SidePanelTop>

      {Array.from({ length: Math.max(storageRevealed ? visiblePoolCount : 0, highestPowerTier) }, (_, offset) => {
        const poolIndex = offset + 1
        if (!storageRevealed || poolIndex > visiblePoolCount) {
          const tierLabel = TIER_DEFINITIONS[offset].symbol
          return (
            <SidePanelItem id={`pool-${poolIndex}`} key={poolIndex} title={`${tierLabel} Power`}
              onOpenChange={(next, { byPlayer } = {}) => { if (next && byPlayer) setPickedPoolIndex(poolIndex) }}>
              {pool => {
                const open = event => {
                  if (pool.wide) { pool.show(event); return }
                  setOpenCards(previous => previous.tier === poolIndex
                    ? { ...previous, power: iPadLayout || !previous.power }
                    : { tier: poolIndex, power: true })
                }
                const renderPower = (detail = false) => (
                  <JoinedTierCard $selected={pool.wide && !detail && pool.open} data-tier-stack={poolIndex} data-tier-detail={detail || undefined}>
                    <TierSection $power aria-label={`${tierLabel} Power card`}>
                      <ComputePage game={game} requestedBoostTierIndex={poolIndex} embedded
                        collapsed={!detail && (pool.wide || !(iPadLayout || (openCards.tier === poolIndex && openCards.power)))}
                        onOpen={detail ? undefined : open} phoneToggle={!pool.wide && !iPadLayout}
                        boostStatus={getInlinePowerStatus(getComputeBoostLanes(intro), poolIndex)} tierLabel={tierLabel} />
                    </TierSection>
                  </JoinedTierCard>
                )
                return <>{renderPower()}{pool.wide && pool.render(<div style={{ display: 'grid', gap: '.65rem' }}>{diskWork}{renderPower(true)}</div>)}</>
              }}
            </SidePanelItem>
          )
        }
        // What can actually reach this buffer: Bandwidth limited by the Data Stream's leftover
        // production after earlier pools (getPoolAvailableFillRate) — never the theoretical cap.
        const poolFillRate = getPoolAvailableFillRate(state, poolIndex)
        const poolBufferBits = getPoolBufferBits(state, poolIndex)
        const poolBufferCapacity = getPoolBufferCapacity(state, poolIndex)
        const poolBufferPercent = poolBufferCapacity > 0 ? clampPercent((poolBufferBits / poolBufferCapacity) * 100) : 0
        const poolBufferFull = poolBufferBits >= poolBufferCapacity
        // Fill-based multiplier (see FILL_MULTIPLIER_* in game/layers.js): poolFillRate above
        // stays exactly what applies at 100% of this — the real per-tick buffer fill scales by
        // this percent, Compute Boost and the pool’s local Ping bonus (getPoolEffectMultiplier).
        const poolMultiplierPercent = getPoolMultiplierPercent(state, poolIndex)
        const poolTapBonusPercent = getPoolTapBonusPercent(state, poolIndex)
        const poolFoundrySpeed = getPoolFoundrySpeed(intro, poolIndex, visiblePoolCount)
        const poolSpeedOverride = getPoolFoundrySpeedOverride(intro, poolIndex)
        const poolSpeedId = `${foundrySpeedId}-pool-${poolIndex}`
        const poolTimeLeftText = formatBufferTimeToFull(poolBufferBits, poolBufferCapacity, poolFillRate * getComputeBoostPoolMultiplier(intro, poolIndex) * getPoolTapMultiplier(state, poolIndex), poolFoundrySpeed)
        // tickDataLakePoolDrain (engine.js) feeds the lake straight from this pool's buffer whenever
        // isDataLakePoolDrainAvailable (listed in the speed details below).
        const lakeDraining = isDataLakePoolDrainAvailable(state, poolIndex)
        const poolSizes = diskSizesToShow.filter(size => getPoolIndexForDiskSize(size) === poolIndex)
        const poolOpen = visibleExpandedPool === poolIndex
        const onPoolOpenChange = (next, { byPlayer } = {}) => {
          setExpandedPoolIndex(current => (
            next ? poolIndex : (current ?? visiblePoolCount) === poolIndex ? 0 : current
          ))
          if (byPlayer) setPickedPoolIndex(current => (next ? poolIndex : current === poolIndex ? null : current))
        }
        const poolSymbol = TIER_DEFINITIONS[poolIndex - 1]?.symbol ?? `#${poolIndex}`
        const formatPoolRate = bits => `${formatSpeedText(formatBitrate(bits))}/s`
        const poolSpeedText = formatPoolRate(poolFillRate * getPoolEffectMultiplier(state, poolIndex))
        const hasPoolSpeedDetails = speedDetailsKey === `pool-${poolIndex}` || speedDetailsKey?.startsWith(`pool-${poolIndex}-`)
        let poolSpeedDetailRows = null
        const poolBandwidth = getStoragePoolBandwidth(state, poolIndex)
        if (hasPoolSpeedDetails) {
          let earlierBandwidth = 0
          for (let index = 1; index < poolIndex; index += 1) earlierBandwidth += getStoragePoolBandwidth(state, index)
          const poolBaseMultiplierPercent = getPoolBaseMultiplierPercent(state, poolIndex)
          poolSpeedDetailRows = [
            { label: 'Fill bandwidth now', value: poolSpeedText },
            { label: 'Available (before multiplier)', value: formatPoolRate(poolFillRate) },
            { label: 'Bandwidth (theoretical)', value: formatPoolRate(poolBandwidth) },
            { label: 'Data Stream bitrate', value: formatPoolRate(productionRate) },
            ...(poolIndex > 1
              ? [{ label: 'Taken by earlier pools', value: formatPoolRate(Math.min(productionRate, earlierBandwidth)) }]
              : []),
            { label: 'Fill multiplier', value: `${Math.round(poolBaseMultiplierPercent)}%` },
            { label: 'Ping bonus (refill and transfers)', value: `+${Math.round(poolTapBonusPercent)}%` },
            { label: 'Staging', value: `${Math.floor(poolBufferPercent * 10) / 10}% full` },
            { label: 'Time to full', value: poolTimeLeftText ?? (poolBufferFull ? 'Full' : '—') },
            ...(lakeDraining ? [{ label: 'Draining to Data Lake', value: formatPoolRate(poolBandwidth * getPoolTapMultiplier(state, poolIndex)) }] : []),
          ]
        }
        return (
          <SidePanelItem id={`pool-${poolIndex}`} key={poolIndex} onOpenChange={onPoolOpenChange} open={poolOpen} title={`${poolSymbol} Pool`}>
          {pool => {
          const renderTier = (detail = false) => {
          const speedKey = inlinePower && pool.wide
            ? `pool-${poolIndex}-${detail ? 'detail' : 'list'}` : `pool-${poolIndex}`
          const speedDetailsOpen = speedDetailsKey === speedKey
          const isOpen = kind => detail || (!pool.wide && (iPadLayout || (openCards.tier === poolIndex && Boolean(openCards[kind]))))
          const lanes = getComputeBoostLanes(intro)
          const inlineTierPower = inlinePower && showPower &&
            (isDataLakePoolReady(state, poolIndex) || highestPowerTier >= poolIndex)
          const toggleSection = (kind, event) => {
            if (pool.wide) { if (!detail) pool.show(event); return }
            setOpenCards(previous => previous.tier === poolIndex
              ? { ...previous, [kind]: iPadLayout || !previous[kind] }
              : { tier: poolIndex, [kind]: true })
          }
          const isExpanded = inlinePower ? isOpen('pool') : pool.open
          const lakeOpen = isOpen('lake')
          const powerOpen = isOpen('power')
          const status = getInlinePowerStatus(lanes, poolIndex)
          const body = (
          <PoolExpanded $panel={!inlinePower && pool.wide}>
            {canAdjustFoundrySpeed && <FoundrySpeed
              key={`${visiblePoolCount}:${poolFoundrySpeed}:${poolSpeedOverride}`}
              id={poolSpeedId}
              label="Pool speed"
              state={state}
              speed={poolFoundrySpeed}
              maximum={visiblePoolCount}
              followsDataStream={poolSpeedOverride === null}
              onSave={speed => actions.savePoolFoundrySpeed(poolIndex, speed)}
              onFollowDataStream={poolSpeedOverride === null ? undefined : () => actions.savePoolFoundrySpeed(poolIndex, null)}
            />}
            <PoolBody>
              {poolSizes.map(size => <DiskArrayRow key={size} actions={actions} size={size} state={state} />)}
              {!inlinePower && <DataLakePanel actions={actions} onOpenPower={onOpenPower} state={state} bare tierIndex={poolIndex} />}
            </PoolBody>
          </PoolExpanded>
          )
          const contents = (<>
          <PoolCard data-foundry-pool={poolIndex} aria-label={`pool ${poolIndex}`} $boosted={!inlinePower && isPoolBoosted(intro, poolIndex)}>
            {/* One tile: a stretched PoolTapButton (tapPoolBuffer/FILL_MULTIPLIER_* in game/engine and
                game/layers) sits behind the readouts, and the "<symbol> Pool" title is its own
                sibling TitleToggle button (expand/collapse) — never nested in the tap button. */}
            <PoolTile $progress={poolBufferPercent}>
              <PoolTapButton
                type="button"
                // A full buffer can still benefit from Ping, but the engine rejects capped bonuses.
                onClick={() => {
                  if (poolTapBonusPercent >= FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT) skipTapHaptic()
                  actions.tapPoolBuffer(poolIndex)
                }}
                aria-label={`ping pool ${poolIndex} staging`}
              />
              <PoolTileContent>
                <BufferSummary>
                  <SectionTitle>
                    <TitleToggle
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={pool.wide ? pool.controls : isExpanded && canAdjustFoundrySpeed ? poolSpeedId : undefined}
                      aria-label={inlinePower ? `${poolSymbol} Pool` : pool.wide ? `pool ${poolIndex} details` : `${isExpanded ? 'collapse' : 'expand'} pool ${poolIndex}`}
                      onClick={inlinePower ? event => toggleSection('pool', event) : pool.toggle}
                    >
                      <PoolTitleSymbol aria-hidden="true"><LeadIcon>💧</LeadIcon>{poolSymbol}</PoolTitleSymbol>
                      <span>Pool</span>
                    </TitleToggle>
                  </SectionTitle>
                  <PoolBalanceText
                    bits={poolBufferBits}
                    capacity={poolBufferCapacity}
                    poolIndex={poolIndex}
                    bonusActive={poolTapBonusPercent > 0}
                    fullForDisplay={poolBufferFull || isFoundryBufferChurningAtCapacity(state, poolIndex)}
                  />
                  <SpeedButton
                    ref={speedDetailsOpen ? speedDetailsAnchorRef : undefined}
                    $color={getSpeedColor(poolMultiplierPercent)}
                    title={`Available fill bandwidth at ${Math.round(poolMultiplierPercent)}% fill multiplier`}
                    aria-label={`pool ${poolIndex} bandwidth ${poolSpeedText}, show bandwidth details`}
                    aria-haspopup="dialog"
                    aria-expanded={speedDetailsOpen}
                    aria-controls={speedDetailsOpen ? `pool-${poolIndex}-speed-details` : undefined}
                    onClick={() => toggleSpeedDetails(speedKey)}
                  >
                    📶 {poolSpeedText}
                  </SpeedButton>
                  {speedDetailsOpen && (
                    <SpeedDetailsPopover
                      anchorRef={speedDetailsAnchorRef}
                      id={`pool-${poolIndex}-speed-details`}
                      onClose={closeSpeedDetails}
                      title={`${poolSymbol} Pool bandwidth`}
                      rows={poolSpeedDetailRows}
                      note={poolFillRate >= poolBandwidth
                        ? undefined
                        : poolIndex > 1
                          ? 'Limited by the Data Stream: earlier pools take their Bandwidth first.'
                          : 'Limited by the Data Stream\'s own bitrate.'}
                    />
                  )}
                  <CapacityBonusRow
                    capacityText={formatDiskSizeInPoolUnit(poolBufferCapacity, poolIndex)}
                    bonusPercent={poolTapBonusPercent}
                    timeLeftText={poolTimeLeftText}
                    bufferNoun="staging"
                    ariaLabel={`pool ${poolIndex} fill-based bandwidth multiplier`}
                  />
                </BufferSummary>
                <TapHint aria-hidden="true">👆 Tap to speed up</TapHint>
                <VisuallyHidden
                  role="progressbar"
                  aria-label={`pool ${poolIndex} staging`}
                  aria-valuenow={Math.round(poolBufferPercent)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </PoolTileContent>
            </PoolTile>
            <PoolFlushRecovery poolIndex={poolIndex} state={state} />
            {!inlinePower && !isExpanded && <PoolLakeHeader>
              <DataLakePanel actions={actions} onOpenPower={onOpenPower} state={state} bare section="header" tierIndex={poolIndex} />
            </PoolLakeHeader>}
            {inlinePower ? isExpanded && body : pool.render(body)}
          </PoolCard>
          {inlinePower && <TierSection aria-label={`${poolSymbol} Lake card`}>
            <DataLakePanel actions={actions} state={state} bare section={lakeOpen ? undefined : 'header'} tierIndex={poolIndex} expanded={lakeOpen} onToggle={event => toggleSection('lake', event)} />
          </TierSection>}
          {inlineTierPower && <TierSection $power aria-label={`${poolSymbol} Power card`}>
            <ComputePage game={game} requestedBoostTierIndex={poolIndex} embedded
              collapsed={!powerOpen} onOpen={detail ? undefined : event => toggleSection('power', event)} phoneToggle={!pool.wide && !iPadLayout}
              boostStatus={status} tierLabel={poolSymbol} />
          </TierSection>}
          </>)
          return inlinePower ? <JoinedTierCard $selected={pool.wide && !detail && pool.open} $boosted={isPoolBoosted(intro, poolIndex)} data-tier-stack={poolIndex} data-tier-detail={detail || undefined}>{contents}</JoinedTierCard> : contents
          }
          return <>{renderTier()}{inlinePower && pool.wide && pool.render(<div style={{display:'grid',gap:'.65rem'}}>{diskWork}{renderTier(true)}</div>)}</>
          }}
          </SidePanelItem>
        )
      })}
      {intro.byteCreated && (
        <HelpDisclosure items={[
          ['Bits', 'Your money. The Data Stream collects them on its own.'],
          ['Max', 'The most bits the stream can hold. Upgrade Capacity raises it.'],
          ['📶 Bitrate', 'How fast bits arrive. Upgrade Bitrate raises it.'],
          ['Upgrades', isIntroUpgradePacingActive(intro) ? 'They take your stored bits at once, then new ones as they arrive.' : 'They draw bits from the stream until their bar fills.'],
          ...(storageRevealed ? [
            ['Storage Pool', 'Collects bits from the stream to build disks. Tap it to speed it up for a while.'],
            ['Disks', intro.mainGameUnlocked ? 'Built from pool data. Each fills itself, then completes a Factory level for free.' : 'Built from pool data. Each fills itself.'],
          ] : []),
          ...(intro.mainGameUnlocked ? [['Factory', 'KB units make Bytes. Spend Bytes on more units.']] : []),
        ]} />
      )}
      {resetDialog}
    </RootDiv>
  )
}

export default ByteFoundryPage
