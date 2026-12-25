import BoostTimerBar, { COMPUTE_BOOST_DISPLAY, describeCoveredTiers, formatPresetDuration } from 'components/BoostTimerBar'
import Button, { ButtonContent, VisuallyHidden } from 'components/Button'
import { formatAmount, formatOfflineDuration, getComputeBoostLane, getComputeBoostLanes, getComputeBoostTierDurationSeconds, getComputeBoostTierMultiplier, getComputeFieldEffectiveCap, getComputeMergeDurationSeconds, getChargerUnlockProgress, getComputeReserveHeld, getVisibleStoragePoolCount, isDataLakePoolReady, isComputeBoostTurnAvailable } from 'game/engine'
import { COMPUTE_BOOST_MAX_STACKS, COMPUTE_BOOST_PRESETS, COMPUTE_BOOST_TIER_FIELDS, COMPUTE_ENTITY_CAP, COMPUTE_MERGE_BOUNDARIES, COMPUTE_MERGE_RATIO, COMPUTE_MERGE_RESERVE_CAP, COMPUTE_TIER_SINGULAR_LABELS, TIER_DEFINITIONS } from 'game/layers'
import { Fragment, useId, useLayoutEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import PageHeader from 'components/PageHeader'
import { COST_ICON, POWER_ENTITY_ICONS } from 'components/icons'

const RootDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${props => props.theme.space.lg};
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(${props => props.theme.space.xl} + env(safe-area-inset-top))))
    ${props => props.theme.space.lg} ${props => props.theme.space.xl};
  color: ${props => props.theme.color.text};
`

const StatusText = styled.p`
  margin: 0;
  color: ${props => props.theme.color.textMuted};
  text-align: center;
`

// One node per compute-ladder entity (see TierHeaderRow below), joined by Connectors.
// The merge chain (#1141): tier nodes stacked top-to-bottom, joined by a dashed connector that
// carries that boundary's 8→1 Charge up / ⚡ Charge button, so a merge reads as flowing down the chain.
const TierBlocksGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
`

const Connector = styled.div`
  align-items: center;
  display: flex;
  justify-content: center;
  min-height: 1.9rem;
  position: relative;
  width: 100%;

  &::before {
    border-left: 2px dashed ${props => props.theme.color.borderStrong};
    bottom: 0;
    content: '';
    left: 50%;
    position: absolute;
    top: 0;
  }

  > * {
    position: relative;
  }
`

const ConnectorGap = styled.div`
  height: 0.6rem;
`

// The Charger (or its 🔓 unlock) sits on the node's own header line, right side.
const NodeSide = styled.div`
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  margin-left: auto;
  gap: 4px;
  ${p=>p.$inline ? "flex-direction: column; align-items:stretch; width:calc((100% - 2 * var(--power-gap, 6px)) / 3);" : ""}
`

const BoostsHint = styled.span`
  color: ${props => props.theme.color.textMuted};
  flex: 0 0 auto;
  font-size: 0.78em;
  font-weight: 400;
  white-space: nowrap;
`

const TierBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding: 0.45rem 0.6rem;
  border-radius: ${props => props.theme.radius.lg};
  background: ${props => props.theme.color.surface};
  border: 1px solid ${props => (props.$selected ? props.theme.color.warn : props.theme.color.border)};
  ${p=>p.$inline ? "border:0; padding:0; background:transparent; border-radius:0; gap:2px;" : ""}
`

// One card for everything that acts on a Boost (status, funding tier, presets, stack/forfeit,
// auto) so the tier list below reads as "pick what powers it".
const BoostCard = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${props => props.theme.space.sm};
  width: 100%;
  padding: ${props => props.theme.space.md};
  border-radius: ${props => props.theme.radius.md};
  background: ${props => props.theme.color.surface};
  border: 1px solid ${props => props.theme.color.border};
`

// Row 1: tier name/symbol plus a row of COMPUTE_ENTITY_CAP (10) normal slots — "First row shows 10
// slots ... also has Name and symbol of the tier" (issue #321).
// Wraps only when the node's Charger can't fit beside the dots (~320px phones): the Charger then
// drops to its own right-aligned line instead of overlapping them.
const TierHeaderRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: ${p=>p.$inline ? 'nowrap' : 'wrap'};
  gap: 4px ${props => props.theme.space.xs};
  width: 100%;
`

// The symbol/label/slots portion of row 1 is its own clickable button — issue #326: clicking any
// tier row selects it, showing the 3 Compute Boost presets inside that tier's own block (one tier
// at a time — see ComputePage below), scaled to that tier's own power (duration stays at the base
// preset — issue #363). Kept as a SEPARATE element from the auto-claim IconButton that sometimes
// shares this row (Cores only) rather than making the whole TierHeaderRow itself a button, since
// nesting a <button> (auto-claim) inside another <button> is invalid HTML.
const TierSelectButton = styled.button`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 0.5rem;
  min-width: fit-content;
  border: none;
  border-radius: ${props => props.theme.radius.sm};
  background: none;
  padding: 4px;
  cursor: pointer;
  color: inherit;
  font: inherit;
  text-align: left;
  ${p=>p.$inline ? '--tier-icon-width:1.15rem; --tier-label-gap:4px; min-width:0; gap:var(--tier-label-gap); min-height:44px; padding:0; align-items:flex-start;' : ''}
  ${p=>p.$inline ? '[data-inline-tier-title] {flex-wrap:wrap;gap:2px 4px;} [data-inline-tier-title][data-inline-merge-shown] {flex-wrap:nowrap;} [data-inline-tier-body] {gap:4px;min-width:0;} [data-inline-tier-symbol] {line-height:1.15;} [data-inline-tier-symbol] {width:var(--tier-icon-width);} [role=group] {gap:2px;} [role=group] > span {width:.54rem;height:.54rem;}' : ''}

  &:hover {
    filter: brightness(1.15);
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

const TierLabel = styled.span`
  flex: 0 0 auto;
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
`

// Label + boosted-tier hint over the held-count dots (two short lines inside the select button).
const NodeText = styled.span`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 5px;
`

const NodeTitle = styled.span`
  align-items: baseline;
  display: flex;
  gap: 0.35rem;
  min-width: 0;
`

const InlineMergeCoverage = styled(BoostsHint)`
  flex-shrink: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`

const InlineMergeStatus = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 0.32em;
  margin-inline-start: auto;
  flex: 0 0 auto;
  color: ${p => p.$phase === 'running' ? p.theme.color.warn
    : p.$phase === 'ready' ? p.theme.color.good : p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  white-space: nowrap;
`

const InlineMergeInputs = styled.span`
  display: inline-grid;
  grid-template-columns: repeat(${COMPUTE_MERGE_RESERVE_CAP}, 1em);
  align-items: center;
  font-size: 0.58rem;
  text-align: center;
  color: ${p => p.theme.color.text};
  & > :not([data-full]) {
    filter: grayscale(1);
    opacity: 0.34;
  }
`

// A fixed width (rather than the symbol's own natural glyph width) keeps every tier's label
// starting at the same horizontal offset — plain-text symbols (⬡, ▦) render noticeably narrower
// than full-color emoji (🔋, 🧩, 🏢, …), which otherwise shifts the label a few px left for those
// tiers and reads as misaligned across the ten rows.
const TierSymbol = styled.span`
  flex: 0 0 auto;
  width: 1.6rem;
  font-size: 1.15rem;
  text-align: center;
`

const SlotsRow = styled.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: nowrap;
  justify-content: flex-start;
  gap: 3px;
`

// A single discrete normal-capacity slot (one of COMPUTE_ENTITY_CAP) — filled once its index is
// below the current count, matching the same "never partially filled per-square" convention
// StoragePage's own DiskSquare uses, just non-interactive (a plain status square, not a button).
const CellMeter = styled.span`
  width: ${p => p.$alignHeader
    ? 'calc(100% + var(--tier-icon-width) + var(--tier-label-gap))'
    : p.$fullWidth ? '100%' : 'min(100%, 10rem)'};
  margin-inline-start: ${p => p.$alignHeader ? 'calc(-1 * (var(--tier-icon-width) + var(--tier-label-gap)))' : '0'};
  margin-block-start: ${p => p.$alignHeader ? '.55rem' : '0'};
  display:grid;
  grid-template-columns:repeat(10,minmax(0,1fr));
  gap:2px;
  height:.38rem;
  & > i {
    border-radius:2px;
    background:${p=>p.theme.color.borderStrong};
  }
  & > i[data-full] {background:${p=>p.theme.color.good};}
`
const NormalSlot = styled.span`
  flex: 0 0 auto;
  width: 0.62rem;
  height: 0.62rem;
  border-radius: 50%;
  border: 1.2px solid ${props => (props.$filled ? props.theme.color.good : props.theme.color.borderStrong)};
  background: ${props => (props.$filled ? props.theme.color.good : 'transparent')};
`

const CompactButton = styled(Button)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
  ${p=>p.$largeTarget ? 'min-height:44px; min-width:44px;' : ''}
`

// The connector's merge / ⚡ Charge button: a small, quiet pill centred on the dashed line (it lights
// up only when it can act — Button's variant colour; disabled reads muted).
const TierActionButton = styled(CompactButton)`
  border-radius: 999px;
  font-size: 0.72rem;
  min-height: 1.45rem;
  min-width: 4.5rem;
  padding: 0.1em 0.75em;
  ${p=>p.$largeTarget ? "border-radius:.55rem; min-height:44px; min-width:44px; width:100%; padding-inline:.15rem;" : ""}
`

// The node's Charger as one compact badge ("🔌 n/8", a progress fill for the partial reserve, or
// "⏳ <countdown>" while an auto-charge runs) — display-only, same accessible name as the old slot row.
const ChargerBadge = styled(CompactButton)`
  min-height: 1.9rem;
  min-width: 3.9rem;
`

// The node's Charger status (not a control): reserve n/8 or unlock progress n/10 as a proportional fill,
// gold while an auto-charge runs. Explicit colours — a disabled Button would grey every state alike.
const ChargerStatus = styled.span`
  align-items: center;
  background: ${props => {
    const tint = props.$running ? props.theme.color.warn : props.theme.color.accent
    const pct = props.$running ? 100 : Math.round(props.$fill * 100)
    return `linear-gradient(90deg, color-mix(in srgb, ${tint} 28%, ${props.theme.color.surfaceSunken}) ${pct}%, ${props.theme.color.surfaceSunken} ${pct}%)`
  }};
  border: 1px solid ${props => (props.$running ? props.theme.color.warn : props.theme.color.borderStrong)};
  border-radius: ${props => props.theme.radius.sm};
  color: ${props => (props.$running ? props.theme.color.warn : props.theme.color.text)};
  display: inline-flex;
  font-size: 0.78em;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  justify-content: center;
  min-height: 1.9rem;
  min-width: 3.9rem;
  padding: 0 0.6em;
  white-space: nowrap;
`

// Issue #326: which compute-ladder tier is currently armed to fund a Boost — a small status line
// above the 3 preset buttons so it's clear what clicking one would spend/grant.
const ArmedStatusText = styled.p`
  margin: 0;
  font-size: ${props => props.theme.type.scale.xs.size};
  color: ${props => props.theme.color.textMuted};
  text-align: center;
`

// The 3 preset buttons row — issue #326: only enabled once a tier row below has been clicked to
// arm them (see ArmedStatusText/TierSelectButton), scaled to that tier's own power (flat duration).
// Thin painted face, generous native touch target. Blank space around the face is still tappable.
const InlineBoostButton = styled(CompactButton)`
  &&, &&:disabled {
    min-height: 44px;
    padding: 0;
    border: 0;
    box-shadow: none;
    background: transparent;
  }
  &&:active:not(:disabled) { transform: none; }
  &&:active:not(:disabled) > span { transform: translateY(1px); }
`

const InlineBoostLabel = styled.span`
  width: 100%;
  height: 27px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  white-space: nowrap;
  line-height: 1;
  font-size: .76rem;
  font-weight: 700;
  border: 1.5px solid currentColor;
  border-radius: 6px;
  background: ${p => p.theme.color.surfaceSunken};
  ${p => p.theme.game && `
    border-width: 2px;
    border-radius: ${p.theme.game.corner ?? '9px'};
    background-image: linear-gradient(to bottom, ${p.theme.game.bevelHigh}, transparent 60%);
    box-shadow: inset 0 1px 0 ${p.theme.game.bevelHigh},
      0 2px 0 color-mix(in srgb, currentColor 45%, ${p.theme.game.depth});
  `}
`
const BoostRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${props => props.theme.space.sm};
  width: 100%;

  ${p=>p.$inCard ? 'display:grid; grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--power-gap, 6px);margin-top:2px;' : ''}
  > button {
    flex: 1 1 0;
    min-width: 0;
    ${p=>p.$inCard ? 'padding-inline: .15em;' : ''}
    @media (max-width: 374px) {
      padding-inline: 0.15em;
    }
  }
`

// The full ten-tier progression this page walks top to bottom. Every row past Cores through
// Supercomputers shares the exact same shape: a merge boundary into the tier above it, which —
// once that boundary's auto-charge is unlocked (see intro.autoMergeCoresIntoNode/
// autoMergeNodesIntoCluster/… in engine.js) — moves to the "🤖 Auto-charge" slot row: tapping it still merges
// instantly, while engine.js's automatic merge uses the timed reserve pool (see issue #321). Core → Node is included as an ordinary
// boundary here, same as every other one. Cells themselves are obtained by buying them from
// the matching Data Lake on Foundry (buyBooster — spent from that lake's own banked units, not
// minted from Memory); the buy/auto-buy control itself lives on Foundry's DataLakePanel, not here
// — the earlier "Claim Core"/auto-claim mechanic was removed once Data Lakes superseded it.
// Megacomputer (the last tier) has no merge row at all — nothing to merge into or automate past it
// (see issue #280's "Out of scope").
const ENTITY_ROWS = [
  {
    key: 'core',
    label: 'Cells',
    symbol: POWER_ENTITY_ICONS[0],
    countField: 'computeCores',
    mergeOutputLabel: 'Battery',
    mergeOutputField: 'computeNodes',
    mergeAction: 'mergeComputeCoresIntoNode',
    autoFlagField: 'autoMergeCoresIntoNode',
    autoCostLabel: 'Batteries',
    autoCostField: 'computeNodes',
    enableAutoAction: 'enableAutoMergeCoresIntoNode',
    autoAriaLabel: 'unlock the Charger for Cells into Batteries',
    startAction: 'startComputeCoresMerge',
    timerField: 'computeCoresMergeRemainingSeconds',
  },
  {
    key: 'nodesIntoCluster',
    label: 'Batteries',
    symbol: POWER_ENTITY_ICONS[1],
    countField: 'computeNodes',
    mergeOutputLabel: 'Pack',
    mergeOutputField: 'computeClusters',
    mergeAction: 'mergeComputeNodesIntoCluster',
    autoFlagField: 'autoMergeNodesIntoCluster',
    autoCostLabel: 'Packs',
    autoCostField: 'computeClusters',
    enableAutoAction: 'enableAutoMergeNodesIntoCluster',
    autoAriaLabel: 'unlock the Charger for Batteries into Packs',
    startAction: 'startComputeNodesMerge',
    timerField: 'computeNodesMergeRemainingSeconds',
  },
  {
    key: 'clustersIntoNetwork',
    label: 'Packs',
    symbol: POWER_ENTITY_ICONS[2],
    countField: 'computeClusters',
    mergeOutputLabel: 'Bank',
    mergeOutputField: 'computeNetworks',
    mergeAction: 'mergeComputeClustersIntoNetwork',
    autoFlagField: 'autoMergeClustersIntoNetwork',
    autoCostLabel: 'Banks',
    autoCostField: 'computeNetworks',
    enableAutoAction: 'enableAutoMergeClustersIntoNetwork',
    autoAriaLabel: 'unlock the Charger for Packs into Banks',
    startAction: 'startComputeClustersMerge',
    timerField: 'computeClustersMergeRemainingSeconds',
  },
  {
    key: 'networksIntoGrid',
    label: 'Banks',
    symbol: POWER_ENTITY_ICONS[3],
    countField: 'computeNetworks',
    mergeOutputLabel: 'Generator',
    mergeOutputField: 'computeGrids',
    mergeAction: 'mergeComputeNetworksIntoGrid',
    autoFlagField: 'autoMergeNetworksIntoGrid',
    autoCostLabel: 'Generators',
    autoCostField: 'computeGrids',
    enableAutoAction: 'enableAutoMergeNetworksIntoGrid',
    autoAriaLabel: 'unlock the Charger for Banks into Generators',
    startAction: 'startComputeNetworksMerge',
    timerField: 'computeNetworksMergeRemainingSeconds',
  },
  {
    key: 'gridsIntoFabric',
    label: 'Generators',
    symbol: POWER_ENTITY_ICONS[4],
    countField: 'computeGrids',
    mergeOutputLabel: 'Turbine',
    mergeOutputField: 'computeFabrics',
    mergeAction: 'mergeComputeGridsIntoFabric',
    autoFlagField: 'autoMergeGridsIntoFabric',
    autoCostLabel: 'Turbines',
    autoCostField: 'computeFabrics',
    enableAutoAction: 'enableAutoMergeGridsIntoFabric',
    autoAriaLabel: 'unlock the Charger for Generators into Turbines',
    startAction: 'startComputeGridsMerge',
    timerField: 'computeGridsMergeRemainingSeconds',
  },
  {
    key: 'fabricsIntoCloud',
    label: 'Turbines',
    symbol: POWER_ENTITY_ICONS[5],
    countField: 'computeFabrics',
    mergeOutputLabel: 'Plant',
    mergeOutputField: 'computeClouds',
    mergeAction: 'mergeComputeFabricsIntoCloud',
    autoFlagField: 'autoMergeFabricsIntoCloud',
    autoCostLabel: 'Plants',
    autoCostField: 'computeClouds',
    enableAutoAction: 'enableAutoMergeFabricsIntoCloud',
    autoAriaLabel: 'unlock the Charger for Turbines into Plants',
    startAction: 'startComputeFabricsMerge',
    timerField: 'computeFabricsMergeRemainingSeconds',
  },
  {
    key: 'cloudsIntoDatacenter',
    label: 'Plants',
    symbol: POWER_ENTITY_ICONS[6],
    countField: 'computeClouds',
    mergeOutputLabel: 'Grid',
    mergeOutputField: 'computeDatacenters',
    mergeAction: 'mergeComputeCloudsIntoDatacenter',
    autoFlagField: 'autoMergeCloudsIntoDatacenter',
    autoCostLabel: 'Grids',
    autoCostField: 'computeDatacenters',
    enableAutoAction: 'enableAutoMergeCloudsIntoDatacenter',
    autoAriaLabel: 'unlock the Charger for Plants into Grids',
    startAction: 'startComputeCloudsMerge',
    timerField: 'computeCloudsMergeRemainingSeconds',
  },
  {
    key: 'datacentersIntoSupercomputer',
    label: 'Grids',
    symbol: POWER_ENTITY_ICONS[7],
    countField: 'computeDatacenters',
    mergeOutputLabel: 'Reactor',
    mergeOutputField: 'computeSupercomputers',
    mergeAction: 'mergeComputeDatacentersIntoSupercomputer',
    autoFlagField: 'autoMergeDatacentersIntoSupercomputer',
    autoCostLabel: 'Reactors',
    autoCostField: 'computeSupercomputers',
    enableAutoAction: 'enableAutoMergeDatacentersIntoSupercomputer',
    autoAriaLabel: 'unlock the Charger for Grids into Reactors',
    startAction: 'startComputeDatacentersMerge',
    timerField: 'computeDatacentersMergeRemainingSeconds',
  },
  {
    key: 'supercomputersIntoMegacomputer',
    label: 'Reactors',
    symbol: POWER_ENTITY_ICONS[8],
    countField: 'computeSupercomputers',
    mergeOutputLabel: 'Fusion',
    mergeOutputField: 'computeMegacomputers',
    mergeAction: 'mergeComputeSupercomputersIntoMegacomputer',
    autoFlagField: 'autoMergeSupercomputersIntoMegacomputer',
    autoCostLabel: 'Fusions',
    autoCostField: 'computeMegacomputers',
    enableAutoAction: 'enableAutoMergeSupercomputersIntoMegacomputer',
    autoAriaLabel: 'unlock the Charger for Reactors into Fusions',
    startAction: 'startComputeSupercomputersMerge',
    timerField: 'computeSupercomputersMergeRemainingSeconds',
  },
  {
    key: 'megacomputer',
    label: 'Fusions',
    symbol: POWER_ENTITY_ICONS[9],
    countField: 'computeMegacomputers',
    // The top of the chain — no merge/auto row (see issue #280's "Out of scope").
  },
]

// Whether merging COMPUTE_MERGE_RATIO of `input` into 1 more of `output` would do anything right
// now — same "at least one full group, and room under the output's effective cap" shape the
// engine's own mergeComputeEntities enforces — this is only a UI mirror of that gate, not a
// replacement for it; the engine re-validates on every call regardless (see "Security notes" in
// CLAUDE.md).
const canMerge = (input, output, outputCap) => input >= COMPUTE_MERGE_RATIO && output < outputCap

// Compute's own dedicated screen — split out of ByteFoundryPage (see "Byte Foundry" in CLAUDE.md)
// once revealed (isComputeCoreConversionUnlocked), reached via AppNav. Boost activation only needs a held
// token — it is not arbitrated against Disk Fill / Provision Disk. The ten-tier merge chain (Core → Node →
// Cluster → Network → Grid → Fabric → Cloud → Datacenter → Supercomputer → Megacomputer, see
// issues #280/#321) lives here too, alongside Boost — one page for everything Compute, rather
// than a second dedicated screen. Render order top to bottom: a card with the current boost
// effect, the active boost timer bar (Pop/Forfeit, Stack) and Auto Boost preference, THEN the tier rows — the one selected
// tier shows the armed status line + 3 preset buttons inside its own block, below its merge row.
// Each tier is one chain node (see ENTITY_ROWS/TierBlock above): COMPUTE_ENTITY_CAP (10) held-count dots
// plus the tier's name/symbol and its Charger status (🔓 n/10 while its first 10 charges build it, then
// 🔌 n/8 / ⏳); the link to the next tier carries the 8→1 Charge up or ⚡ Charge pill. Only the automatic merge (at the full extended cap) commits 8 tokens to the reserve
// and counts down that boundary's live duration (see getComputeMergeDurationSeconds in the engine).
// "Compute" names the page/feature only — individual entities drop the word (Core, Node,
// Cluster, … not "Compute Core"/"Compute Node"/…). The merge section itself only renders once
// `intro.computeMergePageUnlocked` — the page reveals as soon as Compute is unlocked
// (isComputeCoreConversionUnlocked, well before 8 Cores are possible), but the merge chain stays
// hidden behind its own later, one-time latch until the player has actually earned enough Cores to
// use it (see engine.js's latchComputeMergePageIfNeeded for where that latch flips).
const ComputePage = ({ game, requestedBoostTierIndex, embedded = false, collapsed = false, onOpen, phoneToggle = false, boostStatus, tierLabel }) => {
  const inlineMergeStatusId = useId()
  const disclosureButton = useRef(null)
  const restoreDisclosureFocus = useRef(false)
  const openInlinePower = event => {
    if (phoneToggle) restoreDisclosureFocus.current = event.currentTarget === document.activeElement
    onOpen?.(event)
  }
  useLayoutEffect(() => {
    if (restoreDisclosureFocus.current) {
      restoreDisclosureFocus.current = false
      disclosureButton.current?.focus({ preventScroll: true })
    }
  }, [collapsed])
  const { actions, state } = game
  const { intro } = state
  const boostLanes = getComputeBoostLanes(intro)
  const boostActive = boostLanes.length > 0
  const fundedBoostRunning = embedded && boostLanes.some(lane => lane.queue[0] === requestedBoostTierIndex)
  const activeBoostTierIndexes = boostLanes.map(lane => lane.queue[0])
  // Progressive reveal: rows up to the highest tier ever held or automated, plus the next one to charge
  // into; the rest of the chain stays hidden.
  const lastHeldRowIndex = ENTITY_ROWS.reduce(
    (last, row, index) => {
      if ((intro[row.countField] ?? 0) > 0) return index
      // A boundary that was ever charged across (Charger progress, or Auto-charge) reveals its output row,
      // so spending that output on a Boost never hides it again.
      if (row.autoFlagField && (intro[row.autoFlagField] || getChargerUnlockProgress(state, row.autoFlagField) > 0)) return Math.max(last, index + 1)
      return last
    },
    0,
  )
  const visibleEntityRowCount = Math.min(ENTITY_ROWS.length, lastHeldRowIndex + 2)
  const isSelectableRow = rowIndex => {
    const row = ENTITY_ROWS[rowIndex]
    const prevRow = ENTITY_ROWS[rowIndex - 1]
    return rowIndex === 0
      || ENTITY_ROWS.some((other, index) => index >= rowIndex && (intro[other.countField] ?? 0) > 0)
      || (row.autoFlagField && intro[row.autoFlagField])
      || (intro[row.timerField] ?? 0) > 0
      || activeBoostTierIndexes.includes(rowIndex + 1)
      || (prevRow && ((intro[prevRow.countField] ?? 0) >= COMPUTE_MERGE_RATIO || intro[prevRow.autoFlagField]))
  }

  // Issue #326: which compute-ladder tier is armed to fund the next Boost activation — purely
  // local UI state (free to change, no cost). One tier is ALWAYS selected (it can be switched, never cleared):
  // prefer the Lake's tier if already selectable. Ordinary arrival uses the highest automated tier,
  // else the running Boost's own tier, else Cells.
  // Before the merge chain unlocks, Cores (tier 1) is the only tier that can ever hold a balance at all, so
  // it's armed implicitly without needing a clickable row.
  const [selectedBoostTierIndex, setSelectedBoostTierIndex] = useState(() => {
    if (embedded) return requestedBoostTierIndex
    if (intro.computeMergePageUnlocked && requestedBoostTierIndex >= 1
      && requestedBoostTierIndex <= visibleEntityRowCount && isSelectableRow(requestedBoostTierIndex - 1)) {
      return requestedBoostTierIndex
    }
    const highestAutomated = ENTITY_ROWS.reduce((best, row, index) => (row.autoFlagField && intro[row.autoFlagField] ? index + 1 : best), 0)
    if (highestAutomated > 0) return highestAutomated
    return getComputeBoostLanes(intro)[0]?.queue[0] ?? 1
  })


  // A tier row the player clicks always arms the presets — even mid-boost (the new boost queues or runs in parallel).
  const armedTierIndex = intro.computeMergePageUnlocked || embedded ? selectedBoostTierIndex : 1
  const armedRow = armedTierIndex ? ENTITY_ROWS[armedTierIndex - 1] : null
  const embeddedRow = embedded ? ENTITY_ROWS[requestedBoostTierIndex - 1] : null
  if (embedded && collapsed && embeddedRow) {
    const held = state.intro[embeddedRow.countField] ?? 0
    const { autoFlagField, mergeOutputField, mergeOutputLabel, mergeAction, label, symbol } = embeddedRow
    const chargingCharger = autoFlagField && getChargerUnlockProgress(state, autoFlagField) < COMPUTE_ENTITY_CAP
    const manualChargeReady = intro.computeMergePageUnlocked && autoFlagField && !intro[autoFlagField]
      && (chargingCharger
        ? held >= COMPUTE_MERGE_RATIO
        : canMerge(held, intro[mergeOutputField] ?? 0, getComputeFieldEffectiveCap(state, mergeOutputField)))
    const target = chargingCharger ? 'this tier’s Charger' : `1 ${mergeOutputLabel?.toLowerCase()}`
    const outputSymbol = chargingCharger ? '🔌' : ENTITY_ROWS[requestedBoostTierIndex]?.symbol
    return <TierBlock $inline>
      <TierSelectButton ref={disclosureButton} type="button" aria-label={`${tierLabel} Power`} aria-description={`${held} ready${boostStatus ? `, ${boostStatus}` : ''}`} aria-expanded={false} onClick={openInlinePower}
        style={{minHeight:44, display:'grid', alignContent:'center', gap:5, width:'100%', paddingInline:0}}>
        <span style={{display:'flex', justifyContent:'space-between', alignItems:'baseline',gap:6,width:'100%'}}>
          <span style={{display:'flex', alignItems:'baseline',gap:6}}>
            <span aria-hidden="true">{embeddedRow.symbol}</span><TierLabel>{embeddedRow.label}</TierLabel>
            <BoostsHint>→ {describeCoveredTiers(requestedBoostTierIndex)}</BoostsHint>
          </span>
          <BoostsHint>{boostStatus ?? `${formatAmount(held)} ready`}</BoostsHint>
        </span>
        <CellMeter $fullWidth aria-hidden="true" data-cell-meter>
          {Array.from({length:COMPUTE_ENTITY_CAP},(_,i)=><i key={i} data-full={i<held ? '' : undefined}/>)}
        </CellMeter>
      </TierSelectButton>
      {manualChargeReady && <TierActionButton
        $largeTarget
        type="button"
        variant="success"
        aria-label={`Charge up ${COMPUTE_MERGE_RATIO} ${label.toLowerCase()} into ${target}`}
        onClick={event => {
          // The shortcut normally unmounts once spent. Keep keyboard focus on the card.
          if (event.currentTarget === document.activeElement) disclosureButton.current?.focus({ preventScroll: true })
          actions[mergeAction]()
        }}
      >
        <ButtonContent>Charge up <span aria-hidden="true">{`${COMPUTE_MERGE_RATIO} ${symbol} → ${outputSymbol}`}</span></ButtonContent>
      </TierActionButton>}
    </TierBlock>
  }

  const boostCost = `Costs 1 ${COMPUTE_TIER_SINGULAR_LABELS[armedTierIndex - 1]} per Boost`

  // The armed tier's 3 presets — rendered inside the selected tier block (only one at a time), or
  // in the top card before the merge chain unlocks (Cores armed implicitly, no tier rows yet).
  const boostPresets = armedRow && (
    <>
      {/* In the chain each node's header already reads "→ <tiers>", so only the pre-chain card repeats it. */}
      {!intro.computeMergePageUnlocked && !embedded && (
        <ArmedStatusText title={`Boosts ${describeCoveredTiers(armedTierIndex, 'name')}`}>
          {`Boosts ${describeCoveredTiers(armedTierIndex)}`}
        </ArmedStatusText>
      )}
      {!embedded && <ArmedStatusText title={boostCost}>{`${COST_ICON} 1 ${armedRow.symbol}`}</ArmedStatusText>}
      <BoostRow $inCard={embedded} role="group" aria-label="compute boost">
        {Object.keys(COMPUTE_BOOST_PRESETS).map(boostType => {
          const multiplier = getComputeBoostTierMultiplier(boostType, armedTierIndex)
          const durationSeconds = getComputeBoostTierDurationSeconds(boostType, armedTierIndex)
          const nextLabel = COMPUTE_BOOST_DISPLAY[boostType].label
          // A preset whose multiplier is already running queues behind it (strongest first); a different
          // multiplier runs in parallel and adds up.
          const lane = getComputeBoostLane(intro, boostType)
          const queues = Boolean(lane)
          const spendText = `×${multiplier} production, ${formatPresetDuration(durationSeconds)}`

          const PresetButton = embedded ? InlineBoostButton : CompactButton
          return (
            <PresetButton
              key={boostType}
              aria-label={queues
                ? `queue ${nextLabel.toLowerCase()} compute boost`
                : `activate ${nextLabel.toLowerCase()} compute boost`}
              aria-description={embedded ? `${boostCost}; ${spendText}` : undefined}
              disabled={!isComputeBoostTurnAvailable(state, boostType, armedTierIndex)}
              onClick={() => actions.activateComputeBoost(boostType, armedTierIndex)}
              title={
                queues
                  ? `Queue ${nextLabel}: runs after the current one, ${spendText}. ${boostCost} — up to ${COMPUTE_BOOST_MAX_STACKS}x`
                  : `${nextLabel}: ${spendText}. ${boostCost} — runs alongside other boosts and adds up`
              }
              type="button"
              variant="prestige"
            >
              {embedded
                ? <InlineBoostLabel aria-hidden="true" data-boost-face><span>{COMPUTE_BOOST_DISPLAY[boostType].icon}{queues ? '+' : ''}</span><span>×{multiplier} · {formatPresetDuration(durationSeconds)}</span></InlineBoostLabel>
                : <ButtonContent>{`${COMPUTE_BOOST_DISPLAY[boostType].icon} ×${multiplier} · ${formatPresetDuration(durationSeconds)}`}</ButtonContent>}
            </PresetButton>
          )
        })}
      </BoostRow>
    </>
  )

  return (
    <RootDiv style={embedded ? {padding:'0',gap:0,maxWidth:'100%',width:'100%'} : undefined}>
      {/* Title yields to the boost timer bar at the top (kept as a hidden heading for screen readers). */}
      {!embedded && <PageHeader hidden={boostActive} title="Power" />}

      {boostActive && !embedded && <BoostTimerBar actions={actions} state={state} />}
      {!boostActive && !embedded && (
        <ArmedStatusText>
          No boost running
        </ArmedStatusText>
      )}

      {!intro.computeMergePageUnlocked && !embedded && (
      <BoostCard aria-label="boost">
      {boostPresets}

      </BoostCard>
      )}

      {(intro.computeMergePageUnlocked || embedded)
        ? (
          <TierBlocksGroup aria-label="compute entities">
            {ENTITY_ROWS.slice(0, embedded ? requestedBoostTierIndex : visibleEntityRowCount).map((row, rowIndex) => {
              const tierIndex = rowIndex + 1
              if (embedded && requestedBoostTierIndex !== tierIndex) return null
              const count = intro[row.countField] ?? 0
              const hasMergeRow = Boolean(row.autoFlagField) && (!embedded || intro.computeMergePageUnlocked)
              const autoEnabled = hasMergeRow ? Boolean(intro[row.autoFlagField]) : false
              const autoCostHeld = row.autoCostField ? (intro[row.autoCostField] ?? 0) : 0
              // Legacy route only: a save already holding 10 of the output may still sacrifice them.
              const canEnableAuto = hasMergeRow && !autoEnabled && autoCostHeld >= COMPUTE_ENTITY_CAP
              // New route: the boundary's first 10 charges build its Charger (getChargerUnlockProgress).
              const chargerProgress = hasMergeRow ? getChargerUnlockProgress(state, row.autoFlagField) : 0
              const chargingCharger = hasMergeRow && !autoEnabled && chargerProgress < COMPUTE_ENTITY_CAP
              const autoUnlockProgress = Math.min(100, (autoCostHeld / COMPUTE_ENTITY_CAP) * 100)
              const remainingSeconds = row.timerField ? (intro[row.timerField] ?? 0) : 0
              const merging = remainingSeconds > 0
              const outputCap = hasMergeRow ? getComputeFieldEffectiveCap(state, row.mergeOutputField) : COMPUTE_ENTITY_CAP
              // Once auto-charge is unlocked, `count` can climb past COMPUTE_ENTITY_CAP into the
              // boundary's own gradually-filling reserve (see getComputeReserveHeld) — the primary
              // slot row always reads at most COMPUTE_ENTITY_CAP/COMPUTE_ENTITY_CAP; the "extra"
              // shows up as the Charger's reserve fill instead, never as an overflowing "14/10".
              const reserveHeld = hasMergeRow ? getComputeReserveHeld(state, tierIndex) : 0
              const primaryHeld = Math.min(count, COMPUTE_ENTITY_CAP)
              // Reserve slots are distinct from the ten held units in the full-width meter.
              const inlineMergePhase = !embedded || !autoEnabled ? null
                : merging ? 'running'
                  : !(state.computeAutoChargeEnabled ?? true) ? 'paused'
                    : (intro[row.mergeOutputField] ?? 0) >= outputCap ? 'capped'
                      : reserveHeld >= COMPUTE_MERGE_RESERVE_CAP
                        ? getComputeMergeDurationSeconds(state, rowIndex) > 0 ? 'ready' : 'waiting'
                        : 'collecting'
              const inlineMergeCount = `${reserveHeld}/${COMPUTE_MERGE_RESERVE_CAP}`
              const inlineMergeLabel = inlineMergePhase
                ? `${inlineMergeCount} merge slots filled · ${{
                  running: `Auto-charge running, ${formatOfflineDuration(Math.ceil(remainingSeconds))} left`,
                  paused: 'Auto-charge paused',
                  capped: `${row.mergeOutputLabel} storage full`,
                  ready: 'Ready to auto-charge',
                  waiting: 'Waiting for pool bandwidth',
                  collecting: 'Collecting for auto-charge',
                }[inlineMergePhase]}`
                : undefined
              const inlineMergeText = inlineMergePhase === 'running'
                ? `⏳ ${formatPresetDuration(Math.ceil(remainingSeconds))}`
                : { paused: '⏸', capped: '⊘', waiting: '…' }[inlineMergePhase]
              const showDetail = hasMergeRow && (
                !autoEnabled || armedTierIndex === tierIndex || merging || reserveHeld > 0
              )

              // Keep a manually selected tier visible even if activating a Boost spends its last unit.
              if (armedTierIndex !== tierIndex && !isSelectableRow(rowIndex)) return null

              const nextSymbol = ENTITY_ROWS[rowIndex + 1]?.symbol ?? '⬆'
              // Before automation, the connector builds the Charger or performs a legacy merge.
              const connectorButton = hasMergeRow && !autoEnabled && (
                <TierActionButton
                  $largeTarget={embedded}
                  aria-label={`charge up ${COMPUTE_MERGE_RATIO} ${row.label.toLowerCase()} into 1 ${row.mergeOutputLabel.toLowerCase()}`}
                  disabled={chargingCharger ? count < COMPUTE_MERGE_RATIO : !canMerge(count, intro[row.mergeOutputField] ?? 0, outputCap)}
                  onClick={() => actions[row.mergeAction]()}
                  title={
                    chargingCharger
                      ? `Charge up: spend ${COMPUTE_MERGE_RATIO} ${row.label} into this tier's Charger (${chargerProgress}/${COMPUTE_ENTITY_CAP}) — the first ${COMPUTE_ENTITY_CAP} charges unlock Auto-charge, then it charges automatically`
                      : (intro[row.mergeOutputField] ?? 0) >= outputCap
                        ? `${row.mergeOutputLabel} is already at the max of ${outputCap}`
                        : `Charge up: spend ${COMPUTE_MERGE_RATIO} ${row.label} for 1 ${row.mergeOutputLabel}`
                  }
                  type="button"
                  variant="success"
                >
                  {embedded ? <ButtonContent>{`${COMPUTE_MERGE_RATIO} ${row.symbol} · ${chargingCharger ? `${chargerProgress}/${COMPUTE_ENTITY_CAP} 🔌` : `→1 ${nextSymbol}`}`}</ButtonContent>
                    : <ButtonContent>{`${row.symbol} ${COMPUTE_MERGE_RATIO}→1 ${chargingCharger ? '🔌' : nextSymbol}`}</ButtonContent>}
                </TierActionButton>
              )
              // The node's own Charger (8 reserve slots) once unlocked, else its 🔓 unlock.
              const nodeSide = hasMergeRow && (autoEnabled ? (
                <ChargerStatus
                  $fill={reserveHeld / COMPUTE_MERGE_RESERVE_CAP}
                  $running={merging}
                  aria-label={
                    merging
                      ? `${row.label} charger, auto-charge in progress, ${formatOfflineDuration(remainingSeconds)} left`
                      : `${row.label} charger, ${reserveHeld}/${COMPUTE_MERGE_RESERVE_CAP} filled`
                  }
                  role="img"
                  title={
                    merging
                      ? `Auto-charging: ${formatOfflineDuration(remainingSeconds)} left`
                      : `Charger: ${reserveHeld}/${COMPUTE_MERGE_RESERVE_CAP} — fills past ${COMPUTE_ENTITY_CAP} held and charges on its own when full`
                  }
                >
                  {merging ? `⏳ ${formatOfflineDuration(remainingSeconds)}` : `🔌 ${reserveHeld}/${COMPUTE_MERGE_RESERVE_CAP}`}
                </ChargerStatus>
              ) : canEnableAuto ? (
                // Legacy save already holding 10 of the output: the old sacrifice unlock stays available.
                <ChargerBadge
                  aria-label={row.autoAriaLabel}
                  onClick={() => actions[row.enableAutoAction]()}
                  title={`Unlock this tier's Charger now: sacrifice ${COMPUTE_ENTITY_CAP} of your ${formatAmount(autoCostHeld)} ${row.autoCostLabel}`}
                  type="button"
                  variant="info"
                  $progress={autoUnlockProgress}
                >
                  <ButtonContent>{`🔓 ${COMPUTE_ENTITY_CAP}/${COMPUTE_ENTITY_CAP}`}</ButtonContent>
                </ChargerBadge>
              ) : (
                <ChargerStatus
                  $fill={chargerProgress / COMPUTE_ENTITY_CAP}
                  aria-label={`${row.label} charger unlock, ${chargerProgress}/${COMPUTE_ENTITY_CAP} charges`}
                  role="img"
                  title={`Charger: ${chargerProgress}/${COMPUTE_ENTITY_CAP} — this tier's first ${COMPUTE_ENTITY_CAP} charges build it, then it charges on its own whenever ${row.label} is completely full`}
                >
                  {`🔓 ${chargerProgress}/${COMPUTE_ENTITY_CAP}`}
                </ChargerStatus>
              ))
              // The connector shows whenever its merge matters (same progressive rule as before);
              // otherwise a small gap keeps the chain readable.
              const showConnector = hasMergeRow && !autoEnabled && showDetail

              return (
                <Fragment key={row.key}>
                <TierBlock $inline={embedded} data-boost-tier aria-label={`${row.label} tier`} $selected={armedTierIndex === tierIndex}>
                  <TierHeaderRow $inline={embedded}>
                    <TierSelectButton $inline={embedded} ref={embedded && onOpen ? disclosureButton : undefined}
                      style={embedded && autoEnabled ? {position:'relative',paddingBottom:'.55rem'} : undefined}
                      as={embedded && !onOpen ? 'div' : 'button'}
                      type={embedded && !onOpen ? undefined : 'button'}
                      onClick={embedded ? (onOpen ? openInlinePower : undefined) : () => setSelectedBoostTierIndex(tierIndex)}
                      aria-pressed={embedded ? undefined : armedTierIndex === tierIndex}
                      aria-expanded={embedded && onOpen ? true : undefined}
                      aria-label={embedded ? `${tierLabel} Power` : `select ${row.label} to fund a compute boost`}
                      aria-description={embedded && !inlineMergePhase ? `${row.label}, ${formatAmount(primaryHeld)} ready` : undefined}
                      aria-describedby={inlineMergePhase ? inlineMergeStatusId : undefined}
                      title={`Select ${row.label} to show its Boost presets — they'll boost ${describeCoveredTiers(tierIndex, 'name')}`}
                      $selected={armedTierIndex === tierIndex}
                    >
                      <TierSymbol data-inline-tier-symbol aria-hidden="true">{row.symbol}</TierSymbol>
                      <NodeText data-inline-tier-body>
                        <NodeTitle data-inline-tier-title data-inline-merge-shown={inlineMergePhase ? '' : undefined}>
                          <TierLabel>
                            {row.label}
                            <VisuallyHidden>{` ${formatAmount(primaryHeld)}/${COMPUTE_ENTITY_CAP}`}</VisuallyHidden>
                          </TierLabel>
                          <InlineMergeCoverage aria-hidden="true">→ {describeCoveredTiers(tierIndex)}</InlineMergeCoverage>
                          {inlineMergePhase && (
                            <InlineMergeStatus title={inlineMergeLabel}
                              $phase={inlineMergePhase} data-inline-merge-status>
                              <InlineMergeInputs aria-hidden="true" data-inline-merge-inputs>
                                {Array.from({ length: COMPUTE_MERGE_RESERVE_CAP }, (_, slot) => (
                                  <span key={slot} data-full={slot < reserveHeld ? '' : undefined}>{row.symbol}</span>
                                ))}
                              </InlineMergeInputs>
                              <span aria-hidden="true" data-inline-merge-output>→ {nextSymbol}</span>
                              {inlineMergeText && <span aria-hidden="true">{inlineMergeText}</span>}
                              <VisuallyHidden id={inlineMergeStatusId}>{row.label}, {formatAmount(primaryHeld)} ready; {row.label} into {row.mergeOutputLabel}; {inlineMergeLabel}</VisuallyHidden>
                            </InlineMergeStatus>
                          )}
                        </NodeTitle>
                        {embedded
                          ? !autoEnabled && <CellMeter $alignHeader aria-hidden="true" data-cell-meter>
                              {Array.from({length:COMPUTE_ENTITY_CAP},(_,index)=><i key={index} data-full={index<primaryHeld ? '' : undefined}/>)}
                            </CellMeter>
                          : <SlotsRow role="group" aria-label={`${row.label} slots`}>
                              {Array.from({ length: COMPUTE_ENTITY_CAP }, (_, index) => (
                                <NormalSlot key={index} $filled={index < primaryHeld} aria-hidden="true" />
                              ))}
                            </SlotsRow>}
                        {embedded && boostStatus && !fundedBoostRunning && <BoostsHint>{boostStatus}</BoostsHint>}
                      </NodeText>
                      {embedded && autoEnabled && <>
                        <CellMeter $fullWidth aria-hidden="true" data-cell-meter style={{position:'absolute',bottom:0,left:0}}>
                          {Array.from({length:COMPUTE_ENTITY_CAP},(_,index)=><i key={index} data-full={index<primaryHeld ? '' : undefined}/>)}
                        </CellMeter>
                      </>}
                    </TierSelectButton>
                    {!(embedded && autoEnabled) && nodeSide && <NodeSide $inline={embedded}>{embedded && showConnector ? <>{connectorButton}{canEnableAuto && nodeSide}</> : nodeSide}</NodeSide>}
                  </TierHeaderRow>

                  {armedTierIndex === tierIndex && boostPresets}
                </TierBlock>
                {!embedded && (showConnector ? <Connector>{connectorButton}</Connector> : <ConnectorGap />)}
                </Fragment>
              )
            })}
          </TierBlocksGroup>
          )
        : (
          <StatusText>
            {`${POWER_ENTITY_ICONS[0]} ${formatAmount(intro.computeCores ?? 0)}/${COMPUTE_ENTITY_CAP} · ${POWER_ENTITY_ICONS[1]} ${formatAmount(intro.computeNodes ?? 0)}/${COMPUTE_ENTITY_CAP}`}
          </StatusText>
          )}
      {fundedBoostRunning && <BoostTimerBar actions={actions} state={state} tierIndex={requestedBoostTierIndex} />}
    </RootDiv>
  )
}

// An outbound Charger can unlock its output before Foundry Capacity reveals the corresponding Pool.
export const getHighestEarnedPowerTier = state => {
  const intro = state.intro
  return Math.max(
    0,
    ...COMPUTE_BOOST_TIER_FIELDS.map((field, i) => (intro[field] ?? 0) > 0 ? i + 1 : 0),
    ...COMPUTE_MERGE_BOUNDARIES.map(({ autoFlagField }, i) =>
      intro[autoFlagField] || getChargerUnlockProgress(state, autoFlagField) > 0 ? i + 2 : 0),
    ...getComputeBoostLanes(intro).flatMap(lane => lane.queue),
  )
}

export const getInlinePowerStatus = (lanes, tier) => {
  const running = lanes.filter(lane => lane.queue[0] >= tier)
  const waiting = lanes.some(lane => lane.queue[0] !== tier && lane.queue.includes(tier))
  const active = running.length > 1 ? `${running.length} boosts active` : running[0]
    ? `${COMPUTE_BOOST_DISPLAY[running[0].type].label} · ${formatPresetDuration(running[0].remainingSeconds)}` : null
  return [active, waiting ? 'Boost queued' : null].filter(Boolean).join(' · ')
}


const Root = styled.main`
  display: grid;
  align-content: start;
  gap: .65rem;
  max-width: 480px;
  margin-inline: auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, 1.25rem)) 1rem 1.25rem;
  @container game-pane (min-width: 850px) {
    max-width: 850px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    > header { grid-column: 1 / -1; }
  }
`

// Move the existing native tier cards as a unit, instead of losing their compact
// meters, merge state, accessible disclosures or per-tier boost controls.
export function NativePowerPage({ game, requestedBoostTierIndex }) {
  const { state } = game
  const highest = getHighestEarnedPowerTier(state)
  const count = Math.max(1, getVisibleStoragePoolCount(state), highest)
  const tiers = Array.from({ length: Math.min(count, TIER_DEFINITIONS.length) }, (_, i) => i + 1)
    .filter(tier => tier === 1 || tier <= highest || isDataLakePoolReady(state, tier))
  const [openedTier, setOpenedTier] = useState(requestedBoostTierIndex ?? null)
  const lanes = getComputeBoostLanes(state.intro)
  return (
    <Root>
      <PageHeader title="Power" />
      {tiers.map(tier => {
        const label = TIER_DEFINITIONS[tier - 1].symbol
        return <section key={tier} aria-label={`${label} Power card`}>
          <ComputePage game={game} requestedBoostTierIndex={tier} embedded
            collapsed={openedTier !== tier} phoneToggle
            onOpen={() => setOpenedTier(current => current === tier ? null : tier)}
            boostStatus={getInlinePowerStatus(lanes, tier)} tierLabel={label} />
        </section>
      })}
    </Root>
  )
}

export default ComputePage
