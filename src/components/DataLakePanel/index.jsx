import { useResetConfirmation } from 'components/ResetConfirmation'
import Button, { ButtonContent, VisuallyHidden } from 'components/Button'
import { COST_ICON, POWER_ENTITY_ICONS } from 'components/icons'
import { getLakeAction, ATTENTION_HIGH } from 'game/navAttention'
import LeadIcon from 'components/LeadIcon'
import StatCard from 'components/StatCard'
import {
  formatDiskSize,
  formatDiskSizeInPoolUnit,
  formatPoolBalance,
  formatSpeedText,
  formatBitrate,
  formatOfflineDuration,
  getBoosterPurchaseCost,
  getDataLakeCapacity,
  getDataLakeCapacityDoublingCost,
  getDataLakeCapacityLevel,
  getDataLakeBalanceUnits,
  getDataLakeBoosterProgressPercent,
  getDataLakeBufferFillFraction,
  getDataLakeTransfer,
  getDataLakeTransferFraction,
  isDataLakeBoosterCostReachable,
  isDataLakeBufferAccepting,
  getDataLakeDiskCounts,
  getDataLakeDiskSlotCounts,
  getDataLakeFillBits,
  getDataLakeTier,
  getDataLakeTierLabel,
  getDataLakeUnitBits,
  getPoolBufferBits,
  getPoolBufferCapacity,
  getDataLakeSpeedMultiplier,
  getStoragePoolBandwidth,
  getPoolTapMultiplier,
  isBoosterEntityAtCap,
  isBoosterPurchaseAvailable,
  isDataLakeAutoConvertActive,
  isDataLakeCapacityDoublingAvailable,
  isDataLakeCapacityMaxed,
  isDataLakePoolDrainAvailable,
  isDataLakePoolReady,
  isDataLakeBoosterAuto,
  isStoragePoolFullyBuilt,
  isStoragePoolFlushAvailable,
} from 'game/engine'
import { COMPUTE_TIER_LABELS, COMPUTE_TIER_SINGULAR_LABELS, DATA_LAKE_CAPACITY_BY_LEVEL, DATA_LAKE_CONSOLIDATION_SIZES, DATA_LAKE_SUB_SIZES, DATA_LAKE_THOUSAND_SIZE, DATA_LAKE_TAPE_DRIVE_SIZES, DATA_LAKE_TIER_COUNT } from 'game/layers'
import styled from 'styled-components'

// Stacks multiple lake blocks (list mode — see getVisibleLakeTierIndexes below) with breathing
// room between them; a no-op single-child wrapper in the common tierIndex-scoped mode.
const LakesList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${props => props.theme.space.md};
  width: 100%;
`

// One lake's own block — title row, disk-array fill display, action row — deliberately mirroring
// ByteFoundryPage's PoolCard-internal layout (PoolHeaderRow + disk rows) rather than a dense
// label/value grid, so a lake reads the same "big number, few words" way every other panel on this
// page already does.
const LakeBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`

const LakeHeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${props => props.theme.space.sm};
`

const LakeTitle = styled.h4`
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

const LakeTitleButton = styled.button`
  display: inline-flex;
  align-items: baseline;
  gap: inherit;
  padding: 0;
  border: 0;
  border-radius: 0.25rem;
  min-block-size: 24px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`

const LakeTitleSymbol = styled.span`
  flex-shrink: 0;
`

// One lake's header laid out like a pool / Data Stream tile: name + target price on the left, fill
// speed on the right, the filled amount centered on the title row.
const LakeHeader = styled.div`
  position: relative;
  width: 100%;
  /* Insets the text to the same left/right edges as the pool tile above; a header-only render's
     container (a collapsed pool card's lake row) supplies its own padding instead. */
  padding: ${props => (props.$flush ? '0' : '0 0.25rem')};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`

const LakeAttentionDot = styled.span`
  display:inline-block;
  flex:none;
  width:.42rem;
  height:.42rem;
  margin-inline-start:.35rem;
  border-radius:50%;
  background:${p=>p.$important ? p.theme.color.warn : p.theme.color.good};
`
const LakeSubRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${props => props.theme.space.sm};
  font-variant-numeric: tabular-nums;
  font-size: ${props => props.theme.type.scale.xs.size};
  color: ${props => props.theme.color.textMuted};
  white-space: nowrap;

  & > p {
    text-align: left;
  }
`

// Placed like a pool tile's own balance (ByteFoundryPage's BalanceText, large form) — vertically
// centered across the title and sub rows — but a step smaller so it reads below the pool's.
const LakeFilledText = styled.span`
  position: absolute;
  left: 50%;
  /* With the collapsed header's bar below, center on the title + sub rows only (bar = 4px + 0.3rem margin). */
  top: ${props => (props.$withBar ? 'calc(50% - 2px - 0.15rem)' : '50%')};
  transform: translate(-50%, -50%);
  pointer-events: none;
  color: ${props => props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  line-height: ${props => props.theme.type.scale.lg.lineHeight};
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-shadow: 0 0 2px ${props => props.theme.color.surface};
`

// Thin progress bar under the balance, shown on every lake header (collapsed or expanded, #1142): progress toward the next
// disk. `ThinProgressBar` is reused by
// ByteFoundryPage's running-upgrade tile so both read the same. Default top margin spaces the bar
// under the lake title/sub rows (LakeHeader has no flex gap); the upgrade tile zeroes it via a
// local wrapper so it does not stack on FillableStatCard's gap.
export const ThinProgressBar = styled.div`
  position: relative;
  width: 100%;
  height: 4px;
  margin-top: 0.3rem;
  border-radius: 2px;
  overflow: hidden;
  background: color-mix(in srgb, ${props => props.theme.color.surfaceSunken} 70%, ${props => props.theme.color.surface});

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: ${props => props.theme.color.accent};
    transform-origin: left center;
    transform: scaleX(${props => props.$fill ?? 0});
  }
`

const LakeSpeedText = styled.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${props => props.theme.type.scale.xs.size};
  font-weight: 600;
  color: ${props => props.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`

// Shown in the sub-row's right slot (under the fill speed) while neither Flush Pool nor Scale Out is
// offered — those buttons take the slot over whenever they are.
const LakeTimeText = styled.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${props => props.theme.type.scale.xs.size};
  color: ${props => props.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`

// "45s" / "12m 5s" / "3h 20m" / "2d 4h" — time left until the lake has banked the next Cell's cost.
const formatLakeTimeLeft = totalSeconds => {
  const seconds = Math.max(1, Math.ceil(totalSeconds))
  const days = Math.floor(seconds / 86400)
  if (days > 0) return `${days}d ${Math.floor((seconds % 86400) / 3600)}h`
  return formatOfflineDuration(seconds)
}

const StatusText = styled.p`
  margin: 0;
  color: ${props => props.theme.color.textMuted};
  text-align: center;
  font-variant-numeric: tabular-nums;
`

// One row per sub-size (×1/×10/×100 disks and Tape Drives — see the lake sizes in
// layers.js), smallest first — the same "one unbroken row per size" shape Storage's own
// DiskArrayRow uses, just without the cache/redeem interactivity a lake disk doesn't have.
const LakeSizeRow = styled.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`

// Same labelled-row shape as DiskArrayRow (#1142): the size once, with its unit, then an unlabeled strip.
const LakeLabeledRow = styled.div`
  align-items: center;
  column-gap: ${props => props.theme.space.sm};
  display: grid;
  grid-template-columns: ${props => props.$tapeDrive ? "minmax(3.4rem, max-content)" : "3.4rem"} minmax(0, 1fr);
  width: 100%;
`

const LakeRowLabel = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const TapeDriveRowLabel = styled(LakeRowLabel)`
  line-height: 1.15;
  white-space: normal;

  > span {
    display: block;
    white-space: nowrap;
  }
`

const LakePoolTile = styled.div`
  position: relative;
  width: 100%;
  min-height: 1.8rem;
  border-radius: ${props => props.theme.radius.md};
  overflow: hidden;
  background: color-mix(in srgb, ${props => props.theme.color.surfaceSunken} 45%, ${props => props.theme.color.surface});
  display: flex;
  align-items: center;
  justify-content: center;
`

const LakePoolFill = styled.div`
  position: absolute;
  inset: 0;
  background: ${props => props.theme.color.accent};
  opacity: 0.35;
  transform-origin: left center;
  transform: scaleX(${props => props.$fill});
`

const LakePoolLabel = styled.span`
  position: relative;
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${props => props.theme.color.text};
  font-variant-numeric: tabular-nums;
`

// The in-flight disk transfer uses a caption over its thin progress bar.
const LakeCaption = styled.div`
  color: ${props => props.theme.color.textMuted};
  display: flex;
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  justify-content: space-between;
  margin-top: 0.15rem;
`

const LakeSquare = styled.div`
  position: relative;
  flex: 1 1 1.2rem;
  min-width: 0;
  max-width: 2rem;
  aspect-ratio: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 50%;
  border: 1.5px solid ${props => (props.$full ? props.theme.color.accent : props.theme.color.surfaceSunken)};
  background: ${props => (props.$full ? `color-mix(in srgb, ${props.theme.color.accent} 40%, transparent)` : 'transparent')};
`

// The one slot currently filling (a transfer under way, getDataLakeTransferFraction in
// engine.js) shows its own live progress as a left-to-right fill, same visual language
// DiskArrayRow's own cache-flush fills use.
const LakeSquareFill = styled.div`
  position: absolute;
  inset: 0;
  background: ${props => props.theme.color.accent};
  opacity: 0.8;
  transform-origin: left center;
  transform: scaleX(${props => props.$fill});
`



// A compact icon + amount → Power entity price. The title and accessible name provide the
// full purchase description without a second visible line.
// Compact pill: no taller than the pool tile's own second line, so the lake row matches the pool
// tile's height. The ::before extends the tap area to 24px without changing layout.
const ActionButton = styled(Button)`
  /* Left padding gives back the 1px border so the pill's text lines up with the title above. */
  padding: 0 0.5rem 0 calc(0.5rem - 1px);
  min-height: 0;
  border-width: 1px;
  font-size: ${props => props.theme.type.scale.xs.size};
  /* 12px line + 1px borders = the 14px of the pool tile's own second line. */
  line-height: 12px;

  &::before {
    content: '';
    position: absolute;
    inset: -6px -1px;
  }
  /* The pill's own padding must not shift its label off the lake's left/right text edges. */
  margin: 0 -0.5rem;
`

// Only rendered in `bare` mode, and only once there's actually a list below it to separate from
// whatever the host card rendered above (Storage's Provision Disk button/Disk rows) — mirrors the
// StatCard-wrapped mode, where that same visual break is just the card's own outer border.
const BareDivider = styled.hr`
  width: 100%;
  border: none;
  border-top: 1px solid ${props => props.theme.color.border};
  margin: 0;
`

const tapeDriveSizeLabel = (size, unit) => `${size.toLocaleString('en-US')} ${unit}`

const getVisibleLakeTierIndexes = state => {
  const tiers = []
  for (let tierIndex = 1; tierIndex <= DATA_LAKE_TIER_COUNT; tierIndex += 1) {
    const deposited = getDataLakeDepositedUnits(tierIndex)(state)
    const lake = getDataLakeTier(state, tierIndex)
    // A lake whose capacity was already grown at least once (before ever holding a deposit) is
    // just as worth showing as one with activity — its own level has moved off the starting value.
    const capacityGrown = getDataLakeCapacityLevel(state, tierIndex) > 0
    if (deposited > 0 || (lake?.purchased ?? 0) > 0 || (lake?.boostersUnlocked ?? false) || capacityGrown) {
      tiers.push(tierIndex)
    }
  }
  return tiers
}


// `bare` skips the own StatCard wrapper (background/border/shadow/padding) — used when a caller
// (e.g. ByteFoundryPage's own pool cards, via `tierIndex` below) already provides that chrome and
// nesting a second card here would double-box the same content. `actions` is only needed for the
// buy/auto-buy/capacity-upgrade buttons below.
// `tierIndex`, when set, scopes rendering to exactly that one lake — always shown regardless of
// activity (it's a permanent part of that pool's own card now, not a rarity-filtered global list
// entry) — instead of the default every-lake-with-activity behavior `getVisibleLakeTierIndexes`
// still drives when `tierIndex` is omitted.
// `section` splits one lake across two call sites: 'header' renders only the title + action row (the
// always-visible part of a collapsed pool card), 'body' only the fill tile / disk squares (the
// expanded part); omitted renders both.
const DataLakePanel = ({ actions, state, bare = false, tierIndex, section, onOpenPower, onToggle, expanded }) => {
  const showHeader = section !== 'body'
  const showBody = section !== 'header'
  const headerOnly = section === 'header'
  const { requestReset, dialog: resetDialog } = useResetConfirmation(
    [tierIndex, state.era?.count, state.purge?.count, JSON.stringify(state.intro?.poolResetCount ?? {})].join(':'),
  )
  const visibleTiers = tierIndex != null ? [tierIndex] : getVisibleLakeTierIndexes(state)
  if (visibleTiers.length === 0) return null

  const list = (
    <LakesList>
      {visibleTiers.map(tierIndex => {
        const label = getDataLakeTierLabel(tierIndex)
        const nextCost = getBoosterPurchaseCost(tierIndex)(state)
        const boosterLabels = COMPUTE_TIER_LABELS[tierIndex - 1] ?? 'Cells'
        const boosterLabel = COMPUTE_TIER_SINGULAR_LABELS[tierIndex - 1] ?? 'Cell'
        // Deposited/capacity/next-cost are all abstract unit counts internally, but every figure
        // shown here converts through unitBits into the same Byte-scale currency Disks themselves
        // display — per "Data lake uses the same currency as disks" — rather than a bare unit
        // count. Capacity/cost figures use formatDiskSizeInPoolUnit (this lake's own FIXED unit,
        // e.g. always "KB" for the KB lake) rather than formatDiskSize's auto-nearest-unit pick,
        // since a maxed lake's own capacity (1,000 units) legitimately reaches 1000x this lake's
        // own unit — formatDiskSize would misleadingly auto-convert that to the next unit up (e.g.
        // "1 MB") instead of staying "1000 KB". See formatDiskSizeInPoolUnit's own doc comment.
        const unitBits = getDataLakeUnitBits(tierIndex)
        const capacity = getDataLakeCapacity(state, tierIndex)
        const maxed = isDataLakeCapacityMaxed(state, tierIndex)
        // The ladder is a plain decade-power-of-10 step (1, 10, 100, 1,000 — see layers.js), not a
        // literal ×2, so the next value is read off the ladder directly rather than computed as
        // capacity * 2 (only accurate under the earlier SI-clean sequence's own doubling shape —
        // see docs/DESIGN_HISTORY.md). Only read while !maxed, so level + 1 always stays within
        // DATA_LAKE_CAPACITY_BY_LEVEL's bounds.
        const nextCapacity = !maxed && DATA_LAKE_CAPACITY_BY_LEVEL[getDataLakeCapacityLevel(state, tierIndex) + 1]
        const capacitySize = formatDiskSizeInPoolUnit(capacity * unitBits, tierIndex)
        const nextCostSize = formatDiskSizeInPoolUnit(nextCost * unitBits, tierIndex)

        const slotCounts = getDataLakeDiskSlotCounts(state, tierIndex)
        const diskCounts = getDataLakeDiskCounts(state, tierIndex)
        const fillBits = getDataLakeFillBits(state, tierIndex)
        const transfer = getDataLakeTransfer(state, tierIndex)
        const hasTapeDrives = (slotCounts[DATA_LAKE_THOUSAND_SIZE] ?? 0) > 0
        const isTapeTransfer = DATA_LAKE_TAPE_DRIVE_SIZES.includes(transfer?.target)
        // Show only completed staging data and the buffer: in-flight media cannot pay for a Booster.
        const tapeStagingUnits = hasTapeDrives ? Math.min(DATA_LAKE_THOUSAND_SIZE,
          DATA_LAKE_SUB_SIZES.reduce((sum, size) => sum + (diskCounts[size] ?? 0) * size, 0)
          + getDataLakeBufferFillFraction(state, tierIndex),
        ) : 0
        const boosterPercent = getDataLakeBoosterProgressPercent(state, tierIndex)
        const costReachable = isDataLakeBoosterCostReachable(state, tierIndex)

        // No longer mutually exclusive by construction (see isDataLakeCapacityDoublingAvailable in
        // engine.js, tied to real Storage array completion now, not the lake's own escalating
        // Booster cost) — a lake CAN simultaneously afford its next Booster and have its next array
        // already complete. The same button slot still repurposes between the two, preferring
        // Upgrade when both are true (see the ternary below). Availability alone also decides
        // actionability now — isDataLakeCapacityDoublingAvailable is no longer part of the forced
        // priority order (see its own doc comment in engine.js), so there's no separate "available
        // but not its turn" state left to represent.
        const upgradeAvailable = isDataLakeCapacityDoublingAvailable(state, tierIndex)
        const doublingCost = getDataLakeCapacityDoublingCost(state, tierIndex)
        // A legacy `boostersUnlocked` latch (see isDataLakeBoosterUnlocked's own doc comment) can
        // make Boosters purchasable while this pool has never built a real disk — but conversion
        // (the header control below) and the pool-fill tile both need the real thing, poolReady,
        // not that latch: isDataLakeAutoConvertStartAvailable/tickPoolBufferFill's overflow branch
        // both gate on poolReady alone, so a save carrying only the legacy latch can never actually
        // fund anything here (see docs/DESIGN_HISTORY.md).
        const poolReady = isDataLakePoolReady(state, tierIndex)
        const poolComplete = isStoragePoolFullyBuilt(state, tierIndex)
        const boosterAuto = isDataLakeBoosterAuto(state, tierIndex)
        const canBuy = isBoosterPurchaseAvailable(state, tierIndex)
        // Purchases pause once the matching compute-ladder entity is already at its own
        // COMPUTE_ENTITY_CAP — distinct from simply not having enough banked yet, so the disabled
        // Buy button's own title can say which one it actually is (see isBoosterPurchaseAvailable's
        // own doc comment in engine.js).
        const entityAtCap = !canBuy && isBoosterEntityAtCap(state, tierIndex)
        // While true, tickDataLakeAutoConvert (engine.js) is automatically drawing from this pool's
        // own staging every tick toward the next Booster, on its way to buying 1 and stopping — see
        // startDataLakeAutoConvert. The header's own cost control renders as an inert label rather
        // than a button for the whole duration (below).
        const converting = isDataLakeAutoConvertActive(state, tierIndex)
        const resetAvailable = isStoragePoolFlushAvailable(state, tierIndex)
        // Everything banked in this lake (full disks + the open slot's progress), self-sized below the
        // lake's own unit like a pool's buffer balance.
        const filledBits = getDataLakeBalanceUnits(state, tierIndex) * unitBits
        // The lake fills from its pool at the pool's Bandwidth, by draining the buffer directly or by
        // full-buffer overflow once the pool is entirely built (see tickDataLakePoolDrain /
        // tickPoolBufferFill); otherwise it is idle (or only filling via a manual conversion).
        // The direct drain is a pool consumer, so the pool tap bonus speeds it (getPoolTapMultiplier);
        // full-buffer overflow comes from the Data Stream and stays at base Bandwidth.
        const bufferAccepting = isDataLakeBufferAccepting(state, tierIndex)
        const draining = bufferAccepting && isDataLakePoolDrainAvailable(state, tierIndex)
        const fillingAutomatically = draining || (bufferAccepting &&
          poolComplete && getPoolBufferBits(state, tierIndex) >= getPoolBufferCapacity(state, tierIndex))
        const fillSpeed = !fillingAutomatically ? 0
          : getStoragePoolBandwidth(state, tierIndex) * (draining ? getPoolTapMultiplier(state, tierIndex) : 1) *
            getDataLakeSpeedMultiplier(state, tierIndex)
        const scaleOutShown = upgradeAvailable && !converting && !entityAtCap && !canBuy
        const rightSlotButton = resetAvailable || scaleOutShown
        const attention = onToggle && headerOnly ? getLakeAction(state, tierIndex) : null
        const availableAction = { flush: 'Flush Pool', scale: 'Scale Out', buy: `Buy ${boosterLabel}` }[attention?.kind]
        // Time until the next Cell's cost is banked at the current fill speed — only while it is still
        // short of that cost, the lake can actually hold it, Boosters can still be bought, and it is filling.
        const nextCostBits = nextCost * unitBits
        const timeLeftText = !rightSlotButton && poolReady && !entityAtCap && fillSpeed > 0 && nextCost <= capacity && filledBits < nextCostBits
          ? formatLakeTimeLeft((nextCostBits - filledBits) / fillSpeed)
          : null

        // Collapsed header (#1087): the next Booster's affordability — min(100, everything banked ÷ its
        // cost) — as a percentage and bar, instead of the raw balance. Locked lakes stay at 0.
        const headerFillFraction = poolReady ? boosterPercent / 100 : 0
        const costLabel = (
          <>
            <LeadIcon>{COST_ICON}</LeadIcon>{nextCostSize}
            <span aria-hidden="true">{` → ${POWER_ENTITY_ICONS[tierIndex - 1]}`}</span>
          </>
        )
        const titleContent = <><LakeTitleSymbol><LeadIcon>🏞️</LeadIcon>{label}</LakeTitleSymbol><span>Lake</span></>
        const barText = `${poolReady ? boosterPercent : 0}%`
        return (
          <LakeBlock aria-label={showHeader ? `${label} lake` : undefined} key={tierIndex}>
            {showHeader && (
              <LakeHeader $flush={headerOnly}>
                <LakeHeaderRow>
                  <LakeTitle title={`${label} Data Lake — funds ${boosterLabels}`}>
                    {onToggle ? (
                      <LakeTitleButton type="button" aria-label={`${label} Lake`} aria-description={headerOnly && availableAction ? `${availableAction} available` : undefined} aria-expanded={expanded} onClick={onToggle}>
                        {titleContent}
                        {headerOnly && availableAction && <LakeAttentionDot data-lake-attention={availableAction} aria-hidden="true" $important={attention?.level === ATTENTION_HIGH} />}
                      </LakeTitleButton>
                    ) : onOpenPower ? (
                      <LakeTitleButton type="button" aria-label={`${label} Lake: Go to Power`} onClick={() => onOpenPower(tierIndex)}>
                        {titleContent}
                      </LakeTitleButton>
                    ) : titleContent}
                  </LakeTitle>
                  <LakeSpeedText title="Current fill speed">⚡ {formatBitrate(fillSpeed)}/s</LakeSpeedText>
                </LakeHeaderRow>
                {/* Same layout as a pool/Data Stream tile: name top-left with the Booster target price
                    under it (that price is also the lake's Booster control — clicking it buys
                    immediately if already affordable, or starts the one-shot fill-then-buy automation,
                    see startDataLakeAutoConvert), fill speed on the right, and the amount filled big
                    centered on the title row. Flush Pool / Scale Out, when offered, sit under the speed. */}
                {onToggle && onOpenPower && !headerOnly && <LakeTitleButton type="button" aria-label={`${label} Lake: Go to Power`} style={{ minHeight: 44 }} onClick={() => onOpenPower(tierIndex)}>⚡ Power →</LakeTitleButton>}
                {(!onToggle || !headerOnly) && <LakeSubRow>
                  {converting ? (
                  <StatusText title={`Auto-converting toward the next ${boosterLabel} — drawing from this pool's own staging until ${nextCostSize} is banked, then buys 1 and stops`}>
                    {costLabel}
                  </StatusText>
                ) : entityAtCap ? (
                  <StatusText title={`${boosterLabels} are already at the max — spend or charge it up first`}>
                    {costLabel}
                  </StatusText>
                ) : boosterAuto ? (
                  <StatusText title={`Automatically buys the next ${boosterLabel} for ${nextCostSize} whenever this lake has enough stored`}>
                    {costLabel}
                  </StatusText>
                ) : canBuy ? (
                  <ActionButton
                    aria-label={`buy 1 ${boosterLabel} from the ${label} Data Lake`}
                    onClick={() => actions.startDataLakeAutoConvert(tierIndex)}
                    title={`Buy 1 ${boosterLabel} for ${nextCostSize}`}
                    type="button"
                    variant="success"
                  >
                    <ButtonContent>{costLabel}</ButtonContent>
                  </ActionButton>
                ) : poolReady ? (
                  <ActionButton
                    aria-label={`start converting toward 1 ${boosterLabel} from the ${label} Data Lake`}
                    onClick={() => actions.startDataLakeAutoConvert(tierIndex)}
                    title={`Draws from this pool's own staging automatically until ${nextCostSize} is banked, then buys 1 ${boosterLabel} and stops — automatic overflow fill takes over once this entire pool is built`}
                    type="button"
                    variant="success"
                  >
                    <ButtonContent>{costLabel}</ButtonContent>
                  </ActionButton>
                ) : (
                  <StatusText title={`Build a ${formatDiskSize(unitBits)} disk in Storage to unlock ${boosterLabels} here`}>
                    {costLabel}
                  </StatusText>
                )}
                  {resetAvailable ? (
                <ActionButton
                  aria-label={`flush the ${label} Storage Pool`}
                  onClick={() => requestReset({
                    key: 'compactPool', title: `Flush ${label} Storage Pool?`, confirmLabel: 'Flush Pool',
                    gain: [`+${tapeDriveSizeLabel(DATA_LAKE_THOUSAND_SIZE, label)} permanent Tape Drive capacity`, 'Free rebuild'],
                    lose: ['This pool’s live storage', 'This pool’s lake contents'],
                    keep: ['Other pools', 'Power', 'Earlier pool bonuses', 'Factory progress'],
                    run: () => actions.flushStoragePool(tierIndex),
                  })}
                  title={`Empty this pool and lake, add ${tapeDriveSizeLabel(DATA_LAKE_THOUSAND_SIZE, label)} of permanent Tape Drive capacity, and begin free automatic disk rebuilding`}
                  type="button"
                  variant="prestige"
                >
                  <ButtonContent>🗜 Flush Pool</ButtonContent>
                </ActionButton>
              ) : upgradeAvailable && !converting && !entityAtCap && !canBuy ? (
                <ActionButton
                  aria-label={`increase the ${label} Data Lake's capacity ×10`}
                  onClick={() => requestReset({
                    key: 'scaleOut', title: `Scale Out ${label}?`, confirmLabel: 'Scale Out',
                    gain: `Capacity: ${capacitySize} → ${formatDiskSizeInPoolUnit(nextCapacity * unitBits, tierIndex)}`,
                    lose: ['Deposits in this lake'],
                    keep: ['Storage Pool disks', 'Power', 'Other lakes'],
                    run: () => actions.doubleDataLakeCapacity(tierIndex),
                  })}
                  title={`Empties the lake (${formatDiskSize(doublingCost)} banked) to grow its capacity from ${capacitySize} to ${formatDiskSizeInPoolUnit(nextCapacity * unitBits, tierIndex)} — unlocked by completing that array in Storage`}
                  type="button"
                  variant="prestige"
                >
                  <ButtonContent>⚡ Scale Out</ButtonContent>
                </ActionButton>
              ) : timeLeftText ? (
                <LakeTimeText title="Time until the next Cell's cost is banked at the current fill speed">⏳ {timeLeftText}</LakeTimeText>
              ) : null}

                </LakeSubRow>}
                {headerOnly
                  ? <LakeFilledText $withBar title={costReachable ? `Banked toward the next ${boosterLabel} (${nextCostSize})` : `The next ${boosterLabel} costs more than this lake can hold (${nextCostSize}) — Scale Out or Flush Pool`}>{barText}</LakeFilledText>
                  : <LakeFilledText $withBar title="Currently filled">{formatSpeedText(formatPoolBalance(filledBits, tierIndex))}</LakeFilledText>}
                {/* Full-width thin progress bar under the lake header, collapsed or expanded (#1142). */}
                <ThinProgressBar
                  role="progressbar"
                  aria-label={`${label} lake fill progress`}
                  aria-valuenow={poolReady ? boosterPercent : 0}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  $fill={headerFillFraction}
                />
              </LakeHeader>
            )}

            {showBody && hasTapeDrives && (
              <LakePoolTile
                role="progressbar"
                aria-label={`${label} storage ready for Tape Drives`}
                aria-valuenow={Math.floor(tapeStagingUnits * 100) / 100}
                aria-valuemin={0}
                aria-valuemax={DATA_LAKE_THOUSAND_SIZE}
                aria-valuetext={`${formatDiskSizeInPoolUnit(Math.floor(tapeStagingUnits * 100) / 100 * unitBits, tierIndex)} of ${tapeDriveSizeLabel(DATA_LAKE_THOUSAND_SIZE, label)}`}
                title="Spend the data already stored on Boosters, or let it fill before consolidating into a Tape Drive"
              >
                <LakePoolFill $fill={tapeStagingUnits / DATA_LAKE_THOUSAND_SIZE} />
                <LakePoolLabel>
                  {formatDiskSizeInPoolUnit(Math.floor(tapeStagingUnits * 100) / 100 * unitBits, tierIndex)} / {tapeDriveSizeLabel(DATA_LAKE_THOUSAND_SIZE, label)}
                </LakePoolLabel>
              </LakePoolTile>
            )}

            {showBody && !hasTapeDrives && (() => {
              // The permanent 1-unit buffer (#1087). Always visible, even before the lake is unlocked
              // (poolReady): a static "Locked" tile rather than one that appears out of nowhere.
              const bufferFraction = poolReady ? getDataLakeBufferFillFraction(state, tierIndex) : 0
              const unitLabel = formatDiskSize(unitBits)
              return (
                <LakePoolTile
                  role="progressbar"
                  aria-label={`${label} lake pool — fills its ${unitLabel} buffer`}
                  aria-valuenow={Math.round(bufferFraction * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  title={
                    poolReady
                      ? `${label} Lake buffer — pool input fills this permanent ${unitLabel} buffer first; each full buffer is then moved into a ${unitLabel} disk (or consolidated with 9 disks of every smaller size into a larger one)`
                      : `${label} Lake pool — waiting on a ${unitLabel} disk to be built in Storage before this can start filling`
                  }
                >
                  <LakePoolFill $fill={bufferFraction} />
                  <LakePoolLabel>
                    {poolReady
                      ? `${formatDiskSize(fillBits)} / ${unitLabel} buffer`
                      : `Locked · 0 / ${unitLabel}`}
                  </LakePoolLabel>
                </LakePoolTile>
              )
            })()}

            {showBody && transfer && (!hasTapeDrives || isTapeTransfer) && (() => {
              const transferFraction = getDataLakeTransferFraction(state, tierIndex)
              const isTapeDrive = isTapeTransfer
              const targetLabel = isTapeDrive
                ? `${tapeDriveSizeLabel(transfer.target, label)} Tape Drive`
                : `${formatDiskSizeInPoolUnit(unitBits * transfer.target, tierIndex)} disk`
              return (
                <div title={`Moving the full buffer${transfer.target > 1 ? ' and all smaller storage' : ''} into one ${targetLabel}`}>
                  <LakeCaption>
                    <span>→ {targetLabel}</span>
                    <span>{Math.round(transferFraction * 100)}%</span>
                  </LakeCaption>
                  <ThinProgressBar
                    role="progressbar"
                    aria-label={isTapeDrive ? `Building a ${targetLabel}` : `${label} lake transfer — building a ${targetLabel}`}
                    aria-valuenow={Math.round(transferFraction * 100)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    $fill={transferFraction}
                    style={{ marginTop: '0.2rem' }}
                  />
                </div>
              )
            })()}

            {showBody && DATA_LAKE_CONSOLIDATION_SIZES.filter(subSize => (slotCounts[subSize] ?? 0) > 0 && (!hasTapeDrives || DATA_LAKE_TAPE_DRIVE_SIZES.includes(subSize))).map(subSize => {
              const full = diskCounts[subSize] ?? 0
              const totalSlots = slotCounts[subSize]
              // A disk square fills only while a transfer is building exactly this size (and only the
              // next open square of that size shows the progress).
              const isFillingThisSize = poolReady && transfer?.target === subSize
              const slotSizeBits = unitBits * subSize
              const fillFraction = isFillingThisSize ? getDataLakeTransferFraction(state, tierIndex) : 0
              // Fixed pool unit ("1000 KB", never an auto-converted "1 MB"), like the lake's capacity.
              const isTapeDrive = DATA_LAKE_TAPE_DRIVE_SIZES.includes(subSize)
              const sizeLabel = isTapeDrive ? tapeDriveSizeLabel(subSize, label) : formatDiskSizeInPoolUnit(slotSizeBits, tierIndex)
              const mediumLabel = isTapeDrive ? `${sizeLabel} Tape Drive` : `${sizeLabel} lake disk`
              return (
                <LakeLabeledRow key={subSize} $tapeDrive={isTapeDrive}>
                {isTapeDrive
                  ? <TapeDriveRowLabel aria-hidden="true"><span>Tape Drive</span><span>{sizeLabel}</span></TapeDriveRowLabel>
                  : <LakeRowLabel aria-hidden="true">{sizeLabel}</LakeRowLabel>}
                <LakeSizeRow role="group" aria-label={isTapeDrive ? `${mediumLabel}s` : `${label} lake ${sizeLabel} disks`}>
                  {Array.from({ length: totalSlots }, (_, index) => {
                    const isFull = index < full
                    const isFilling = !isFull && index === full && isFillingThisSize
                    return (
                      <LakeSquare
                        key={index}
                        $full={isFull}
                        aria-label={
                          isFull
                            ? `full ${mediumLabel}`
                            : isFilling
                              ? `filling ${mediumLabel}, ${Math.round(fillFraction * 100)}%`
                              : `empty ${mediumLabel}`
                        }
                      >
                        {isFilling && <LakeSquareFill $fill={fillFraction} />}
                      </LakeSquare>
                    )
                  })}
                </LakeSizeRow>
                </LakeLabeledRow>
              )
            })}
            {showBody && (
              <VisuallyHidden
                role="progressbar"
                aria-label={`${label} lake deposits`}
                aria-valuenow={Math.round((capacity > 0 ? Math.min(1, getDataLakeBalanceUnits(state, tierIndex) / capacity) : 0) * 100)}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            )}
          </LakeBlock>
        )
      })}
    </LakesList>
  )

  if (bare) {
    return (
      <>
        {/* A header-only render's container draws its own top border (see ByteFoundryPage's PoolLakeHeader). */}
        {showHeader && !headerOnly && <BareDivider />}
        {list}
        {resetDialog}
      </>
    )
  }

  return <StatCard aria-label="Data Lakes">{list}{resetDialog}</StatCard>
}

export default DataLakePanel
