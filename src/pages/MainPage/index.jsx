import { getComputeBoostDescription, isFactoryTierBoosted } from 'components/BoostBadge'
import BoostTimerBar from 'components/BoostTimerBar'
import ChallengeBanner from 'components/ChallengeBanner'
import { formatChallengeGoal } from 'game/challengeUi'
import Button, { ButtonContent, ButtonIcon, ButtonLabel, VisuallyHidden } from 'components/Button'
import Money from 'components/Money'
import OfflineProgressNotice from 'components/OfflineProgressNotice'
import { getAchievementProductionMultiplier, formatAmount, formatBytes, formatCurrency, formatMoneyBalance, getEffectiveTierTickSpeedSeconds, getGlobalTickspeedMultiplierCost, getGlobalTickspeedMultiplierCostBits, getGlobalTickspeedProductionMultiplier, isGlobalTickspeedAffordable, getLastTierXpTickspeedMinConsumption, getLastTierXpTickspeedMultiplier, getBarScaleCostBits, getCostScaledBytePowerFraction, getOverclockLevel, getOverclockMultiplier, getOverclockRequirement, getPrestigePointsAwarded, getPurgeGoalBits, getActiveChallenge, getComputeBoostLanes, getChallengeTier, getChallengeProductionMultiplier, getChallengeClockSpeedMultiplier, getChallengeClockSpeedStep, getScaleUpStepMultiplier, isTierTickspeedBlockedByChallenge, getEffectiveLastTier, isChallengeCompleted, getPlaytimeProductionMultiplier, getPrestigeProductionMultiplier, isPrestigeSpeedBonusUnlocked, getPurgePercent, getPurchaseBlockSize, getPurchaseMilestoneMultiplier, getLevelMultiplierBase, getScaleUpRequirement, getScaleUpTargetTier, getTierScaleUpMultiplier, getTierTickspeedRequirement, getTierTickspeedSpend, getTickspeedProductionMultiplier, getTierAffordableQuantity, getTierPurchasedCount, getTierQuantityCost, getTierSpendableAmount, getTierMaxLevelsPreview, hasPurchasedRestageTier, isBuyMaxUnlocked, isGlobalTickspeedMultiplierUnlocked, isLastTierTickspeedXpUnlocked, isProductionFrozen, isScaleUpRevealed, isTierUnlocked, isOverflowModeUnlocked, isSleepModeCapRaisable } from 'game/engine'
import { BITS_PER_BYTE, BYTES_ID, getTierBaseTickSpeedSeconds, GLOBAL_TICKSPEED_PRODUCTION_STEP, MONEY_ID, OVERCLOCK_MULTIPLIER_STEP, PLAYTIME_BONUS_UNLOCK_COST, PRESTIGE_SPEED_BONUS_UNLOCK_COST, PURGE_THRESHOLD, RESOURCE_SYMBOL, TIER_DEFINITIONS } from 'game/layers'
import { useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useTheme } from 'styled-components'
import MissionCard from 'components/MissionCard'
import { getProgressionMission } from 'game/missions'
import PageHeader from 'components/PageHeader'
import { readSafeAreaInsetTop, SCROLLED_DEFAULT_PURGES, scrollPastBalances, useNotchShoulders } from 'pages/MainPage/balancesLayout'
import {
  RootDiv,
  TierList,
  reveal,
  TierLine,
  CardEffect,
  CardTitleGroup,
  ScaleUpCard,
  GlobalTickspeedCard,
  RestageCard,
  OverclockCard,
  SpeedCardsRow,
  CenteredCard,
  MoneyHeroToggle,
  HudMutedText,
  HudGoldText,
  MoneyHero,
  BitsBalance,
  MoneyHeroGroup,
  BytePowerSegments,
  BytePowerSegment,
  BytePowerSegmentFill,
  PurgeProgressBar,
  PurgeProgressTrack,
  SprintGoalButton,
  PurgeProgressLabel,
  PpHeaderCard,
  GlobalMultipliersList,
  StickyBalances,
  BalancesSentinel,
  TierNameTrigger,
  TierDetailsContent,
  FullScreenOverlay,
  FullScreenCard,
  DiskFullIcon,
  DiskFullHeader,
  DiskFullReward,
  DiskFullEffects,
  TopPurgeBar,
  TopPurgeBarSpacer,
  PurgeMutedText,
  MutedText,
  TierName,
  TierNameLabel,
  Disclosure,
  OwnedText,
  BuyButton,
  BuyButtonIcon,
  BuyLevelExtra,
  BuyButtonCostLabel,
  UpgradeButton,
} from 'pages/MainPage/styles'

const formatCost = (amount, resourceId) =>
  resourceId === MONEY_ID
    ? formatCurrency(amount)
    : resourceId === BYTES_ID
      ? formatBytes(amount)
      : `${formatAmount(amount)} ${RESOURCE_SYMBOL(resourceId)}`

// Live "how close am I" fill percent for a progress meter (PP/tickspeed/Scale Up buttons, XP
// consumption) — how much of `denominator` the current `numerator` already covers, capped at 100.
const progressPercent = (numerator, denominator) => Math.min(100, Math.round((numerator / denominator) * 100))

// "1.1" / "1.21" / "1" — rounds to 2 decimal places and trims a trailing ".00"/trailing zero, used
// for multiplier displays (Scale Up's next multiplier, the Purge-count production speed bonus, the tier row's
// "Effective tickspeed" breakdown). Overclock's own boost is folded into the Tickspeed upgrade's
// per-level rate and displayed as a percentage via formatGlobalTickspeedBonusPercent instead — see
// "Overclock" below — not through this helper.
const formatRate = value => (Math.round(value * 100) / 100).toFixed(2).replace(/\.?0+$/, '')

// Whole-percent bonus a multiplier represents above baseline (×1.21 → 21) — used below +100% for
// the tickspeed multiplier badge/labels; see formatBonusOrMultiplier below for +100% and beyond.
const formatBonusPercent = multiplier => Math.round((multiplier - 1) * 100)

// The global tickspeed multiplier's bonus percent, shown with up to 2 decimal places (trimming a
// trailing ".00"/trailing zero, same style as formatRate) — its regular 1%-per-level compounding
// (see GLOBAL_TICKSPEED_PRODUCTION_STEP/getGlobalTickspeedProductionMultiplier in engine.js) lands
// on fractional values a whole-percent rounding would otherwise obscure. Always called below
// +100% — formatBonusOrMultiplier below switches to the ×N multiplier form at/above that, where
// this fractional precision no longer matters.
const formatGlobalTickspeedBonusPercent = multiplier =>
  (Math.round((multiplier - 1) * 100 * 100) / 100).toFixed(2).replace(/\.?0+$/, '')

// A bonus multiplier reads as a percentage below +100% ("+21%"), and as a Scale-Up-style "Nx"
// multiplier at/above it ("2x", "5.5x") — a percentage gets unwieldy once it doubles the baseline,
// and "Nx" is already this app's convention for large stacking bonuses (Scale Up's own ×N). Pass
// `precise: true` to use the global tickspeed multiplier's fractional-percent formatting for the
// below-100% case instead of the whole-number one.
const formatBonusOrMultiplier = (multiplier, { precise = false } = {}) =>
  multiplier >= 2
    ? `${formatRate(multiplier)}x`
    : `+${precise ? formatGlobalTickspeedBonusPercent(multiplier) : formatBonusPercent(multiplier)}%`

const MainPage = ({ game, showOfflineProgress = true, tabletSinglePage = false, showMission = true, factoryTitleAction, onOpenPrestige, onOpenReboot }) => {
  const detailsPrefix = useId()
  const { actions, claimOfflineAdReward, dismissOfflineProgress, offlineProgress, state } = game
  const theme = useTheme()
  const { purge } = state
  const mission = showMission && !game.goal ? getProgressionMission(state) : null
  const canPurge = state.resources[MONEY_ID] >= getPurgeGoalBits(state)
  const isUnbounded = isOverflowModeUnlocked(state)
  const doublePpLevel = state.prestigeDoublePpLevel ?? 0
  // Passive Purge-count production-speed bonus: flat ×1 until bought with 1 PP (see engine.js).
  const prestigeBonusUnlocked = isPrestigeSpeedBonusUnlocked(state)
  const prestigeBonus = getPrestigeProductionMultiplier(purge.count, prestigeBonusUnlocked)
  const achievementBonus = getAchievementProductionMultiplier(state)
  const prestigePointsPreview = getPrestigePointsAwarded(state.resources[MONEY_ID], doublePpLevel, isOverflowModeUnlocked(state))
  const purgeProgressPercent = getPurgePercent(state.resources[MONEY_ID], getPurgeGoalBits(state))
  const bytePowerProgressFraction = getCostScaledBytePowerFraction(state.resources[MONEY_ID], getBarScaleCostBits(state))
  const bytePowerProgressPercent = Math.round(bytePowerProgressFraction * 100)
  const moneyBits = state.resources[MONEY_ID]
  const moneyHeroText = formatMoneyBalance(moneyBits)
  const moneyBitsText = formatCurrency(moneyBits)
  // What a Prestige would award — shown on the Prestige button itself (Buy-button style: the
  // effect lives on the control, not in a separate text line). Below Googol the formula reads 0,
  // but the award on reaching it is always at least 1, so that's the effect worth advertising.
  // A repeat challenge completion resets the cycle but awards no PP (engine: purgeGame).
  const isRepeatChallengeCompletion = Boolean(getActiveChallenge(state)) && isChallengeCompleted(state, getActiveChallenge(state).id)
  const purgeGoalText = formatChallengeGoal(getPurgeGoalBits(state))
  const purgeAwardPreview = isRepeatChallengeCompletion ? 0 : Math.max(1, prestigePointsPreview)
  const purgeLabel = isUnbounded && canPurge
    ? 'Purge (optional — claim accumulated PP)'
    : `Purge (requires ${purgeGoalText})`
  const purgeAriaLabel = isRepeatChallengeCompletion
    ? `${purgeLabel} — completes the challenge repeat, awards no Purge Points`
    : `${purgeLabel} — awards +${formatAmount(purgeAwardPreview)} Purge Point${purgeAwardPreview === 1 ? '' : 's'}`
  // Snapshot of which tiers were already unlocked as of this page load (captured once, via a
  // lazy initializer, from whatever loadGameState() returned) — a tier unlocked before this
  // load never plays the reveal animation, even though every unlocked row technically "mounts"
  // fresh on every load; only a tier unlocking during this session (not in the snapshot) does.
  const [initialUnlockedIds] = useState(() =>
    new Set(TIER_DEFINITIONS.filter(tier => isTierUnlocked(state)(tier)).map(tier => tier.id))
  )
  // Which tier rows currently have their details disclosure expanded — a plain React-controlled
  // set rather than native <details>/<summary>, because the natural approach (TierName nested
  // inside a display:contents <summary>/<details> pair, so it can sit in its usual 'name' grid
  // slot with no separate visible trigger) hits a real Chromium limitation: a display:contents
  // ancestor breaks a promoted grid child's ability to span multiple grid-template-areas cells —
  // confirmed with a minimal repro (the details content collapsed to a single column's width
  // instead of the full row) regardless of whether the span is expressed via a named area or
  // explicit grid-column line numbers. This keeps TierName as the visible trigger and the
  // details content spanning the full row width, at the cost of reimplementing the
  // expand/collapse and keyboard behavior manually (see TierNameLabel below) instead of getting
  // it for free from native <details>.
  const [openTierDetailIds, setOpenTierDetailIds] = useState(() => new Set())
  const toggleTierDetails = tierId => {
    if (!openTierDetailIds.has(tierId)) actions?.recordTitleDescriptionOpened?.()
    setOpenTierDetailIds(previous => {
      const next = new Set(previous)
      if (next.has(tierId)) next.delete(tierId)
      else next.add(tierId)
      return next
    })
  }
  const onDescriptionSummaryClick = event => {
    // Native summary toggles after click. Count opening only, not closing or clicking the rate badge.
    if (!event.defaultPrevented && !event.currentTarget.parentElement.open) actions?.recordTitleDescriptionOpened?.()
  }
  // Auto-collapses a tier's Details disclosure once its row scrolls fully out of the viewport
  // (native <details> can't be used here — see TierDetailsContent's own comment for why). A single shared
  // IntersectionObserver watches every currently-rendered tier row (registered/unregistered via a
  // stable per-tier ref callback, cached in tierRowRefCallbacksRef so its identity doesn't change
  // across re-renders — a fresh callback identity every render would make React re-invoke it with
  // null then the element again on every tick, needlessly churning observe/unobserve) rather than
  // one observer per row, since rows come and go as tiers unlock/lock across Prestige/Scale Up.
  const tierRowObserverRef = useRef(null)
  const tierRowElementsRef = useRef(new Map())
  const tierRowRefCallbacksRef = useRef(new Map())
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) return
        const tierId = entry.target.dataset.tierId
        setOpenTierDetailIds(previous => {
          if (!previous.has(tierId)) return previous
          const next = new Set(previous)
          next.delete(tierId)
          return next
        })
      })
    })
    tierRowObserverRef.current = observer
    return () => observer.disconnect()
  }, [])
  const registerTierRowRef = tierId => {
    if (!tierRowRefCallbacksRef.current.has(tierId)) {
      tierRowRefCallbacksRef.current.set(tierId, element => {
        const observer = tierRowObserverRef.current
        const previousElement = tierRowElementsRef.current.get(tierId)
        if (observer && previousElement && previousElement !== element) observer.unobserve(previousElement)
        if (element) {
          tierRowElementsRef.current.set(tierId, element)
          if (observer) observer.observe(element)
        } else {
          tierRowElementsRef.current.delete(tierId)
        }
      })
    }
    return tierRowRefCallbacksRef.current.get(tierId)
  }
  // Whether the Money balance card's global-multipliers breakdown is expanded — a plain UI toggle
  // (not reset by handleResetClick, same as openTierDetailIds above) rather than a native
  // <details>/<summary> disclosure, since the disclosure's content is suppressed entirely while
  // the sticky balances bar is compressed (see its render site below) rather than merely styled
  // smaller, which a CSS-only native disclosure couldn't express as cleanly.
  const [showGlobalMultipliers, setShowGlobalMultipliers] = useState(false)
  const toggleGlobalMultipliers = () => setShowGlobalMultipliers(previous => !previous)

  // All production and purchasing freezes the instant Money reaches PURGE_THRESHOLD (see
  // isProductionFrozen in engine.js) — Prestige is the only remaining action. The first time
  // this ever happens (before the player has purged even once) it's a mandatory full-screen
  // takeover; every time after that, it's a compact banner pinned to the top of the page instead,
  // since the player already knows what Prestige does.
  const isFrozen = isProductionFrozen(state)
  const activeChallenge = getActiveChallenge(state)
  const challengeDisabled = effect => activeChallenge?.effect === effect
  const challengeNote = activeChallenge ? ` — disabled by challenge ${activeChallenge.id} ${activeChallenge.codename}` : ''
  const isFirstRun = purge.count === 0
  // Buy unit mode (Firmware → Prestige): a manual Buy takes exactly one unit and overrides Buy max for the tier button.
  const buyUnitActive = Boolean(game.buyUnitMode)
  const buyMaxActive = Boolean(game.buyMaxMode) && isBuyMaxUnlocked(state) && !buyUnitActive
  // The purchase block size every tier's current level currently requires to complete — a single
  // global value (see getPurchaseBlockSize in engine.js), starting at DEFAULT_PURCHASE_BLOCK_SIZE
  // and growing over the course of a run; computed once here rather than per-tier below, since
  // every tier shares the same value.
  const purchaseBlockSize = getPurchaseBlockSize(state)
  const showFullScreenPrompt = isFrozen && isFirstRun
  const showTopPurgeBar = isFrozen && !isFirstRun
  // PurgeProgressBar is pinned to the bottom (above AppNav). Hide the page title only when
  // something actually occupies the top: challenge banner, purge-available banner, a daily-run
  // goal (SprintsTab already shows its own heading above this page), or an active boost timer.
  const hideScreenTitle = Boolean(activeChallenge) || showTopPurgeBar || Boolean(game.goal)
    || getComputeBoostLanes(state.intro ?? {}).length > 0
  const lastTier = getEffectiveLastTier(state)
  const lastTierLevel = state.purchaseLevels?.[lastTier.id] ?? 1
  const lastTierUnlocked = isTierUnlocked(state)(lastTier)

  // Scale Up requires 3 completed levels on each tier's first claim, then final-tier requirements
  // advance by 3 after all tiers have received one.
  // counting every claim this cycle (see getScaleUpRequirement in engine.js) — recording the
  // successor only when the claim succeeds. Recorded tiers re-reveal at 2 completed predecessor
  // levels after a reset (see isTierUnlocked in engine.js).
  const scaleUpTargetTier = getScaleUpTargetTier(state)
  const scaleUpTargetTierLevel = state.purchaseLevels?.[scaleUpTargetTier.id] ?? 1
  const scaleUpCount = state.scaleUpCount ?? 0
  const showScaleUp = Boolean(activeChallenge || game.goal) || isScaleUpRevealed(state)
  const scaleUpRequirement = getScaleUpRequirement(state)
  // Purchase levels are player-facing counts of completed levels, so display the engine's
  // one-based current-level cursor as a zero-based completed-level count. Scale Up's and
  // Overclock's requirements are already expressed in completed levels — no -1 adjustment there.
  const lastTierLevelDisplay = Math.max(0, lastTierLevel - 1)
  const scaleUpTargetTierLevelDisplay = Math.max(0, scaleUpTargetTierLevel - 1)
  const scaleUpRequirementDisplay = scaleUpRequirement
  const scaleUpProgressPercent = progressPercent(scaleUpTargetTierLevelDisplay, scaleUpRequirementDisplay)
  const canScaleUp = !isFrozen && scaleUpTargetTierLevelDisplay >= scaleUpRequirement
  // The successor tier a successful claim records/reveals (targetIndex + 1) — "Unlock TB" shows
  // when the claim would reveal the Terabytes tier (see scaleUpGame in engine.js).
  const scaleUpSuccessorTier = TIER_DEFINITIONS[TIER_DEFINITIONS.indexOf(scaleUpTargetTier) + 1] ?? null
  const scaleUpUnlocksTB = scaleUpSuccessorTier?.symbol === 'TB'
  // Challenge levers can change what a Scale Up claim is worth (×2 normally); keep the plain "doubles" wording otherwise.
  const scaleUpStep = getScaleUpStepMultiplier(state)
  const scaleUpStepLabel = Number.isInteger(scaleUpStep) ? String(scaleUpStep) : scaleUpStep.toFixed(2)
  const scaleUpVerb = scaleUpStep === 2 ? 'doubles' : `multiplies by ${scaleUpStepLabel}`

  // Overclock: a second, rarer soft-reset than Scale Up, claimable once the last tier's own
  // COMPLETED-level count reaches the next Overclock requirement — 5 initially (a minimum only;
  // the player may keep climbing first), then four more (fewer with Overclock step achievements) than the completed-level count the
  // previous claim was actually taken at (see getOverclockRequirement/overclockGame in engine.js).
  // Unlike Scale Up, claiming it also
  // wipes Scale Up's per-tier bonuses back to ×1 (scaleUpTierCounts resets) in exchange for
  // permanently multiplying BOTH the (Money-funded) global Tickspeed
  // upgrade's single per-level step by getOverclockMultiplier(overclockLevel)
  // (×1.1 per Overclock level) — folded into that existing track's own compounding rate,
  // not a separate
  // multiplier stacked alongside it, so it has no effect until at least one Tickspeed level is
  // bought. A claim sets the Overclock level to the last tier's current completed-level count
  // (it replaces the previous level — nothing is banked).
  // Gated on the last tier having ever
  // been unlocked (unlike Scale Up above, which is always shown), so it doesn't clutter the page
  // before tier10 first exists — but once shown, stays shown (in a disabled state once not
  // immediately actionable) rather than disappearing again the moment a successful Overclock claim
  // wipes tier10 back below the unlock threshold.
  const [overclockEverRevealed, setOverclockEverRevealed] = useState(lastTierUnlocked)
  useEffect(() => {
    if (lastTierUnlocked) setOverclockEverRevealed(true)
  }, [lastTierUnlocked])
  const overclockLevel = getOverclockLevel(state) ?? 0
  const overclockRequirement = getOverclockRequirement(state)
  const overclockRequirementDisplay = overclockRequirement
  // The current/next per-level step the global Tickspeed upgrade's own REGULAR levels compound at,
  // expressed as a "multiplier" (1 + step) purely so formatGlobalTickspeedBonusPercent's existing
  // (multiplier - 1) * 100 formatting can be reused directly — these are never applied as
  // standalone multipliers anywhere, only fed into getGlobalTickspeedProductionMultiplier below.
  const currentGlobalTickspeedStepDisplay = 1 + getChallengeClockSpeedStep(state)
  // The same step before any Overclock (1% outside a challenge), for the "(was …)" half of the Overclock lines.
  const baseGlobalTickspeedStepDisplay = 1 + getChallengeClockSpeedStep({ ...state, overclockLastClaimCompletedLevels: null, overclockCount: 0 })
  // Each completed final-tier level multiplies the per-level speed bonus by this (a constant).
  const overclockLevelEffectDisplay = 1 + OVERCLOCK_MULTIPLIER_STEP
  const overclockProgressPercent = progressPercent(lastTierLevelDisplay, overclockRequirementDisplay)
  const canOverclock = !isFrozen && !challengeDisabled('overclockDisabled') && lastTierLevelDisplay >= overclockRequirement

  // PP-funded unlocks/upgrades/toggles live on the Firmware page (pages/PerksPage).

  // The global tickspeed multiplier is a single global (not per-tier) leveled upgrade, mirroring
  // Auto-Prestige's null/level pattern — each REGULAR level speeds up *every* tier's delivery
  // frequency by another getGlobalTickspeedProductionMultiplier's own regular step (1% by default,
  // permanently raised by Overclock — see above), not the amount delivered (see
  // getGlobalTickspeedProductionMultiplier/buyGlobalTickspeedMultiplier). Unlike every other
  // automation upgrade on this page, it's Bytes-funded (not PP) and lives on the Factory view instead
  // of Firmware. Normal Factory reveals it at 1,000 B, and the reveal survives later resets.
  // Its purchased level still resets on Scale Up; Megahertz myth changes the starting price.
  const globalTickspeedLevel = state.globalTickspeedMultiplier ?? null
  const isGlobalTickspeedActive = globalTickspeedLevel !== null
  const globalTickspeedMultiplier = getChallengeClockSpeedMultiplier(state)
  const globalTickspeedCost = getGlobalTickspeedMultiplierCost(state)
  const globalTickspeedUnlocked = isGlobalTickspeedMultiplierUnlocked(state)
  const canBuyGlobalTickspeed = !isFrozen && !challengeDisabled('clockSpeedDisabled') && globalTickspeedUnlocked && isGlobalTickspeedAffordable(state)
  // The last tier's XP-funded tickspeed — a separate upgrade shown below Accelerate once the last tier
  // has been a Scale Up target this cycle (isLastTierTickspeedXpUnlocked). Always spends the entire
  // XP balance in one action, since every consumption resets every other tier's owned quantity and
  // Bits. After the first last-tier purchase, spending its balance to zero still allows manual
  // Restage for Quetta broke. The compounding bonus of spending N XP is
  // getLastTierXpTickspeedMultiplier(N) regardless of XP already consumed.
  const isLastTierXpUnlocked = isLastTierTickspeedXpUnlocked(state)
  const hasRestagePurchase = hasPurchasedRestageTier(state)
  const lastTierOwned = state.owned[lastTier.id] ?? 0
  const lastTierXpConsumed = state.lastTierXpConsumed ?? 0
  const lastTierXpBalance = Math.floor(state.purge.xp ?? 0)
  const lastTierXpMinConsumption = getLastTierXpTickspeedMinConsumption(lastTierXpConsumed)
  const lastTierXpProgressPercent = progressPercent(lastTierXpBalance, lastTierXpMinConsumption)
  const canConsumeLastTierXp = isLastTierXpUnlocked && hasRestagePurchase && !isFrozen && !challengeDisabled('restageDisabled') && lastTierXpBalance >= lastTierXpMinConsumption
  const lastTierXpConsumeBonusLabel = formatBonusOrMultiplier(getLastTierXpTickspeedMultiplier(lastTierXpBalance))
  const handleConsumeLastTierXp = () => {
    if (!canConsumeLastTierXp) return
    if (window.confirm(`Restage: consume ${formatAmount(lastTierXpBalance)} XP for ${lastTierXpConsumeBonusLabel} faster ${lastTier.name} ticks? This resets every other tier's owned quantity (not their level) and your Bits balance back to 0.${lastTierOwned > 0 ? '' : ` You own no ${lastTier.name}, so nothing will be left producing.`}`)) {
      actions.consumeXpForLastTierTickspeed(lastTierXpBalance)
    }
  }
  const globalTickspeedProgressPercent = progressPercent(state.resources[MONEY_ID] ?? 0, getGlobalTickspeedMultiplierCostBits(state))
  // Keep the existing in-run visibility behavior in isolated challenges as well.
  const [globalTickspeedCardEverRevealed, setGlobalTickspeedCardEverRevealed] = useState(globalTickspeedUnlocked)
  useEffect(() => {
    if (globalTickspeedUnlocked) setGlobalTickspeedCardEverRevealed(true)
  }, [globalTickspeedUnlocked])


  // Auto-focus the full-screen prompt's Prestige button when it appears — it's the only
  // interactive element on screen while it's showing (no close/dismiss control by design).
  const fullScreenPurgeButtonRef = useRef(null)
  useEffect(() => {
    if (showFullScreenPrompt) fullScreenPurgeButtonRef.current?.focus()
  }, [showFullScreenPrompt])

  // Compress the sticky balance bar once its normal position scrolls out of view: the sentinel
  // sits just above StickyBalances, so it leaving the viewport means the pair is now pinned.
  // Guarded for environments without IntersectionObserver (jsdom in tests), where the balances
  // simply stay in their expanded form; keyed on showFullScreenPrompt since the sentinel doesn't
  // exist while the first-prestige takeover replaces the whole page.
  const balancesSentinelRef = useRef(null)
  const [balancesCompressed, setBalancesCompressed] = useState(false)
  useEffect(() => {
    const sentinel = balancesSentinelRef.current
    if (!sentinel || typeof IntersectionObserver === 'undefined') return undefined
    // The expanded/compressed layouts differ enough (flex direction, padding, box-shadow, extra
    // progress-bar/breakdown content) that flipping between them right at the sentinel's boundary
    // pixel — which momentum/trackpad scrolling can hover over for several frames — visibly
    // flickers. A short debounce absorbs that rapid back-and-forth into a single, settled update;
    // 60ms is well under human perception of a deliberate scroll pause but long enough to smooth
    // out the crossing itself.
    let debounceTimer = null
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(debounceTimer)
      debounceTimer = setTimeout(() => setBalancesCompressed(!entry.isIntersecting), 60)
    })
    observer.observe(sentinel)
    return () => {
      clearTimeout(debounceTimer)
      observer.disconnect()
    }
  }, [showFullScreenPrompt])

  // TopPurgeBar's own rendered height, measured live rather than assumed — its flex-wrap lets
  // the reminder sentence wrap to two lines on narrow viewports, and both TopPurgeBarSpacer
  // (below) and StickyBalances' stuck offset need the bar's *actual* height to avoid the fixed bar
  // overlapping the content/balances underneath it. 60 (3.75rem at the default 16px root) is the
  // single-line fallback used before this was measured, kept as the initial/no-ResizeObserver
  // value so behavior is unchanged in environments without ResizeObserver (e.g. jsdom in tests).
  const topPurgeBarRef = useRef(null)
  const [topPurgeBarHeight, setTopPurgeBarHeight] = useState(60)
  useEffect(() => {
    const bar = topPurgeBarRef.current
    if (!bar || typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(() => setTopPurgeBarHeight(bar.offsetHeight))
    observer.observe(bar)
    return () => observer.disconnect()
  }, [showTopPurgeBar])

  // A notch or Dynamic Island leaves a "shoulder" on each side of it; while pinned, the two
  // balances move into those shoulders instead of the two side-by-side cards (native app only,
  // where the status bar is hidden; not under TopPurgeBar, which already owns the top edge).
  // Not on the first run either: with no PP balance yet, Money alone would centre under the cutout.
  const notchShoulders = useNotchShoulders()
  const shouldersAllowed = Boolean(notchShoulders) && !showTopPurgeBar && !isFirstRun
  const balanceShoulders = balancesCompressed && shouldersAllowed ? notchShoulders : null

  // From SCROLLED_DEFAULT_PURGES Purges on, the page opens scrolled just past the full-width
  // balances, so they start pinned; nothing else changes. Mount-only: later Purges in the same visit
  // never move the page. Skipped without IntersectionObserver, where the balances never compress.
  const opensScrolled = useRef(purge.count >= SCROLLED_DEFAULT_PURGES)
  const stickyBalancesRef = useRef(null)
  const pinnedTopRef = useRef(0)
  pinnedTopRef.current = showTopPurgeBar ? topPurgeBarHeight : shouldersAllowed ? 0 : null
  useEffect(() => {
    const sentinel = balancesSentinelRef.current
    if (!opensScrolled.current || !sentinel || typeof IntersectionObserver === 'undefined') return undefined
    // Compress first (synchronously, skipping the observer's debounce), so the full-width balances
    // never flash pinned over the tiers before collapsing; the bar's position doesn't depend on its height.
    const frame = requestAnimationFrame(() => {
      flushSync(() => setBalancesCompressed(true))
      scrollPastBalances(sentinel, stickyBalancesRef.current, pinnedTopRef.current ?? readSafeAreaInsetTop())
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  if (showFullScreenPrompt) {
    return (
      <FullScreenOverlay role="dialog" aria-modal="true" aria-label="Purge required">
        <FullScreenCard>
          <DiskFullHeader>
            <DiskFullIcon aria-hidden="true">💾</DiskFullIcon>
            <h2>Disk full</h2>
            <PurgeMutedText>Production stopped</PurgeMutedText>
          </DiskFullHeader>
          <DiskFullReward role="group" aria-label="purge reward">
            +{formatAmount(purgeAwardPreview)} Purge Point{purgeAwardPreview === 1 ? '' : 's'}
          </DiskFullReward>
          <DiskFullEffects>
            <div>
              <dt>Resets</dt>
              <dd>Bits, tiers, Accelerate</dd>
            </div>
            <div>
              <dt>Keeps</dt>
              <dd>Purge Points, Foundry</dd>
            </div>
          </DiskFullEffects>
          <Button
            ref={fullScreenPurgeButtonRef}
            aria-label="Purge now"
            variant="prestige"
            onClick={actions.purge}
            title="Awards Purge Points and resets your resources"
            type="button"
            $pulse
          >
            ✦ Purge now
          </Button>
        </FullScreenCard>
      </FullScreenOverlay>
    )
  }

  return (
    <RootDiv $tabletSinglePage={tabletSinglePage} data-tablet-factory={tabletSinglePage ? "" : undefined} $sprint={Boolean(game.goal?.onToggle)}>
      <ChallengeBanner onExit={actions.exitChallenge} state={state} />
      {showTopPurgeBar && (
        <>
          <TopPurgeBar ref={topPurgeBarRef} aria-label="purge available banner">
            <PurgeMutedText>{purgeGoalText} reached — production has stopped.</PurgeMutedText>
            <Button
              aria-label={purgeAriaLabel}
              variant="prestige"
              onClick={actions.purge}
              title="Awards Purge Points and resets your resources"
              type="button"
              $pulse
            >
              <ButtonIcon>✦ </ButtonIcon>
              <ButtonLabel>{isRepeatChallengeCompletion ? 'Complete challenge' : `Purge +${formatAmount(purgeAwardPreview)} PP`}</ButtonLabel>
            </Button>
          </TopPurgeBar>
          <TopPurgeBarSpacer $height={topPurgeBarHeight} />
        </>
      )}

      {/* `game.goal` (a Daily challenge run) replaces the Purge goal on the pinned bar: a run has no Purge. */}
      <PurgeProgressBar $interactive={Boolean(game.goal?.onToggle)} aria-label={game.goal ? 'goal progress' : 'purge progress'}>
        <VisuallyHidden
          role="progressbar"
          aria-label={game.goal ? game.goal.ariaLabel : `progress toward ${purgeGoalText}, when Purge becomes available`}
          aria-valuenow={game.goal ? game.goal.percent : purgeProgressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
        {game.goal?.onToggle ? (
          <>
            <SprintGoalButton
              $percent={game.goal.percent}
              aria-controls={game.goal.panelId}
              aria-expanded={game.goal.open}
              aria-haspopup="dialog"
              aria-label="Sprint progress and controls"
              onClick={game.goal.onToggle}
              ref={game.goal.triggerRef}
              type="button"
            >
              <PurgeProgressLabel>{game.goal.label}</PurgeProgressLabel>
              <span>{game.goal.timeLeft}</span>
              <span aria-hidden="true">{game.goal.open ? '▾' : '▴'}</span>
            </SprintGoalButton>
            {game.goal.panel}
          </>
        ) : (
          <PurgeProgressTrack $percent={game.goal ? game.goal.percent : purgeProgressPercent}>
            <PurgeProgressLabel>{game.goal ? game.goal.label : `${purgeProgressPercent}% to Purge`}</PurgeProgressLabel>
          </PurgeProgressTrack>
        )}
      </PurgeProgressBar>

      <PageHeader hidden={hideScreenTitle} title="Byte Factory" icon={factoryTitleAction ? "🏭" : undefined} iconAction={factoryTitleAction} />
      {(onOpenReboot || onOpenPrestige) && !activeChallenge && !game.goal && <div aria-label="Factory prestige screens">
        <Button type="button" variant="prestige" onClick={onOpenReboot ?? onOpenPrestige}>
          {onOpenReboot ? '⏻ Reboot' : '✦ Prestige'}
        </Button>
      </div>}

      <BoostTimerBar actions={actions} state={state} />

      {showOfflineProgress && (
        <OfflineProgressNotice
          capRaisable={isSleepModeCapRaisable(state)}
          claimOfflineAdReward={claimOfflineAdReward}
          dismissOfflineProgress={dismissOfflineProgress}
          offlineProgress={offlineProgress}
        />
      )}

      <BalancesSentinel ref={balancesSentinelRef} aria-hidden="true" />
      <StickyBalances
        ref={stickyBalancesRef}
        data-layout={balanceShoulders ? 'shoulders' : balancesCompressed ? 'cards' : 'full'}
        $compressed={balancesCompressed}
        $shoulders={balanceShoulders}
        $belowBar={showTopPurgeBar}
        $belowBarHeight={topPurgeBarHeight}
      >
        <CenteredCard $raised>
          <MoneyHeroGroup>
          <MoneyHeroToggle
            aria-controls={`${detailsPrefix}-global-multipliers`}
            aria-expanded={showGlobalMultipliers}
            aria-label="money display"
            onClick={toggleGlobalMultipliers}
            onKeyDown={event => {
              if (event.key !== 'Enter' && event.key !== ' ') return
              event.preventDefault()
              toggleGlobalMultipliers()
            }}
            role="button"
            tabIndex={0}
            title="Show or hide the global production multipliers currently in effect"
          >
            <MoneyHero>{moneyHeroText}</MoneyHero>
          </MoneyHeroToggle>
          {!balancesCompressed && moneyHeroText !== moneyBitsText && (
            <BitsBalance aria-label={`balance in bits: ${moneyBitsText}`}>
              {moneyBitsText}
            </BitsBalance>
          )}
          </MoneyHeroGroup>
          {!balancesCompressed && (
            <>
              <BytePowerSegments aria-hidden="true">
                {Array.from({ length: BITS_PER_BYTE }, (_, segmentIndex) => {
                  const segmentStart = segmentIndex / BITS_PER_BYTE
                  const segmentSize = 1 / BITS_PER_BYTE
                  const fillFraction = Math.min(
                    1,
                    Math.max(0, (bytePowerProgressFraction - segmentStart) / segmentSize),
                  )
                  return (
                    <BytePowerSegment key={segmentIndex}>
                      <BytePowerSegmentFill $fraction={fillFraction} />
                    </BytePowerSegment>
                  )
                })}
              </BytePowerSegments>
              <VisuallyHidden
                role="progressbar"
                aria-label="progress toward the next power of ten Bytes"
                aria-valuenow={bytePowerProgressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </>
          )}
          {showGlobalMultipliers && !balancesCompressed && (
            <GlobalMultipliersList id={`${detailsPrefix}-global-multipliers`} aria-label="global production multipliers">
              {!isFirstRun && (
                <li>
                  Playtime bonus: {state.playtimeBonusUnlocked
                    ? `${formatBonusOrMultiplier(getPlaytimeProductionMultiplier(state))} production speed from ${formatAmount(Math.floor((state.activePlaySeconds ?? 0) / 3600))}h active play`
                    : `not yet unlocked (${formatAmount(PLAYTIME_BONUS_UNLOCK_COST)} PP on Firmware → Prestige)`}
                </li>
              )}
              {!isFirstRun && (
                <li>
                  Prestige speed bonus: {prestigeBonusUnlocked
                    ? `${formatBonusOrMultiplier(prestigeBonus)} production speed from ${formatAmount(purge.count)} Purge${purge.count === 1 ? '' : 's'}`
                    : `not yet unlocked (${formatAmount(PRESTIGE_SPEED_BONUS_UNLOCK_COST)} PP on Firmware → Prestige)`}
                </li>
              )}
              {achievementBonus > 1 && (
                <li>Achievement stars: {formatBonusOrMultiplier(achievementBonus)} production speed</li>
              )}
              {showScaleUp && <li>
                Scale Up: {scaleUpCount > 0
                  ? `${scaleUpCount} activation${scaleUpCount === 1 ? '' : 's'}; multiplier varies by tier`
                  : `not yet activated (reach ${formatAmount(scaleUpRequirementDisplay)} completed levels on ${scaleUpTargetTier.name})`}
              </li>}
              {globalTickspeedCardEverRevealed && (
                <li>
                  Accelerate: {isGlobalTickspeedActive
                    ? `${formatBonusOrMultiplier(globalTickspeedMultiplier, { precise: true })} faster ticks on every tier`
                    : 'not yet active'}
                </li>
              )}
              {overclockEverRevealed && (
                <li>
                  Overclock: {overclockLevel > 0
                    ? `The per-level speed bonus is now ${formatGlobalTickspeedBonusPercent(currentGlobalTickspeedStepDisplay)}% (was ${formatGlobalTickspeedBonusPercent(baseGlobalTickspeedStepDisplay)}%)`
                    : `not yet claimed (reach ${formatAmount(overclockRequirementDisplay)} completed levels on ${lastTier.name})`}
                </li>
              )}
            </GlobalMultipliersList>
          )}
        </CenteredCard>

        {!isFirstRun && (
          <PpHeaderCard
            aria-label="purge points display"
            $actionable={canPurge}
            onClick={canPurge ? actions.purge : undefined}
            onKeyDown={event => {
              if (!canPurge || (event.key !== 'Enter' && event.key !== ' ')) return
              event.preventDefault()
              actions.purge()
            }}
            role={canPurge ? 'button' : undefined}
            tabIndex={canPurge ? 0 : undefined}
            title={canPurge ? 'Awards Purge Points and resets your resources' : undefined}
          >
            <HudMutedText>
              <HudGoldText>{formatAmount(purge.points)} PP</HudGoldText>
              {prestigeBonusUnlocked && !balanceShoulders && ` · ${formatBonusOrMultiplier(prestigeBonus)} production speed`}
            </HudMutedText>
          </PpHeaderCard>
        )}
      </StickyBalances>

      {mission?.page === 'game' && !mission.now.action && <MissionCard mission={mission} onShown={game.actions?.recordMissionShown} />}

      {(globalTickspeedCardEverRevealed || isLastTierXpUnlocked) && (
      <SpeedCardsRow $tabletSinglePage={tabletSinglePage}>
        {globalTickspeedCardEverRevealed && (
        <GlobalTickspeedCard aria-label="global accelerate panel">
          <Disclosure>
            <summary onClick={onDescriptionSummaryClick}>
              <CardTitleGroup>
                <h2>Accelerate</h2>
                <CardEffect
                  title="Each Accelerate level makes every tier's production ticks faster by this factor (this is the live rate: Overclock raises it and some challenges weaken it)"
                  onClick={event => {
                    event.preventDefault()
                    event.stopPropagation()
                  }}
                >
                  🏭 +{formatGlobalTickspeedBonusPercent(currentGlobalTickspeedStepDisplay)}%/lvl
                </CardEffect>
              </CardTitleGroup>
            </summary>
            <MutedText>
              {isGlobalTickspeedActive
                ? `${formatBonusOrMultiplier(globalTickspeedMultiplier, { precise: true })} faster ticks on every tier.`
                : 'Not active yet — spend Bytes to make every tier\'s production ticks faster, one level at a time.'}
            </MutedText>
          </Disclosure>
          <Button
            aria-label={
              isGlobalTickspeedActive
                ? `Upgrade Accelerate for ${formatBytes(globalTickspeedCost)} (currently ${formatBonusOrMultiplier(globalTickspeedMultiplier, { precise: true })} faster ticks on every tier)`
                : `Enable Accelerate for ${formatBytes(globalTickspeedCost)}`
            }
            color={canBuyGlobalTickspeed ? '#3b82f6' : 'darkgrey'}
            disabled={!canBuyGlobalTickspeed}
            onClick={actions.buyGlobalTickspeedMultiplier}
            title={`Spend Bytes to make every tier's production ticks faster (more frequent deliveries, not bigger ones) — each level costs the next power of ten${challengeDisabled('clockSpeedDisabled') ? challengeNote : ''}`}
            type="button"
            $progress={globalTickspeedProgressPercent}
            $progressColor="#3b82f6"
            $pulse={canBuyGlobalTickspeed}
          >
            <ButtonIcon>🌐 </ButtonIcon>
            <ButtonLabel>{formatBytes(globalTickspeedCost)}</ButtonLabel>
            <VisuallyHidden
              role="progressbar"
              aria-label="Accelerate progress"
              aria-valuenow={globalTickspeedProgressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </Button>
        </GlobalTickspeedCard>
        )}
        {isLastTierXpUnlocked && (
          <RestageCard aria-label="restage panel">
            <Disclosure>
              <summary onClick={onDescriptionSummaryClick}>
                <CardTitleGroup>
                  <h2>Restage</h2>
                  <CardEffect
                    title={`Each XP consumed makes ${lastTier.name} ticks faster by this factor (compounding)`}
                    onClick={event => {
                      event.preventDefault()
                      event.stopPropagation()
                    }}
                  >
                    {lastTier.symbol} +{formatBonusPercent(getLastTierXpTickspeedMultiplier(1))}%/XP
                  </CardEffect>
                </CardTitleGroup>
              </summary>
              <MutedText>
                {formatBonusOrMultiplier(getLastTierXpTickspeedMultiplier(lastTierXpConsumed), { precise: true })} faster {lastTier.name} ticks
                {' '}from {formatAmount(lastTierXpConsumed)} XP consumed. Next consumption needs at least {formatAmount(lastTierXpMinConsumption)} XP.
              </MutedText>
            </Disclosure>
            <Button
              aria-label={`Restage: consume ${formatAmount(lastTierXpBalance)} XP for ${lastTierXpConsumeBonusLabel} ${lastTier.name} tickspeed (resets every other tier's owned quantity and Bits to 0)${challengeDisabled('restageDisabled') ? challengeNote : ''}`}
              variant="smart"
              disabled={!canConsumeLastTierXp}
              onClick={handleConsumeLastTierXp}
              title={!hasRestagePurchase ? undefined : lastTierOwned > 0
                ? `Consume XP for a compounding +1% ${lastTier.name} tickspeed per XP (min ${formatAmount(lastTierXpMinConsumption)} XP right now) — resets every other tier's owned quantity and Bits to 0`
                : `No ${lastTier.name} owned right now — Restaging now resets everything with nothing left producing`}
              type="button"
              $progress={lastTierXpProgressPercent}
              $pulse={canConsumeLastTierXp}
            >
              <ButtonIcon>🧬 </ButtonIcon>
              <ButtonLabel>{formatAmount(lastTierXpBalance)} XP</ButtonLabel>
              <VisuallyHidden
                role="progressbar"
                aria-label={`${lastTier.name} Restage progress`}
                aria-valuenow={lastTierXpProgressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </Button>
          </RestageCard>
        )}
      </SpeedCardsRow>
      )}

      <TierList $tabletSinglePage={tabletSinglePage}>
        {TIER_DEFINITIONS.map((tier, tierIndex) => {
          const unlocked = isTierUnlocked(state)(tier)
          if (!unlocked) return null
          const resources = state.resources[tier.id] ?? 0
          const owned = state.owned[tier.id] ?? 0
          const purchased = getTierPurchasedCount(state, tier.id)
          const costResource = getTierSpendableAmount(state, tier)
          // The tier's current level and how many of this level's pieces are already bought are
          // tracked directly in state (see engine.js's createInitialGameState/buyTier) rather than
          // derived from `purchased` via division — the block size a level requires can grow over
          // a run (see getPurchaseBlockSize below), so there's no fixed divisor to derive a level
          // from after the fact. The completed-level count appears in accessible/detail text,
          // while the compact Buy button shows cost-block progress.
          const tierLevel = state.purchaseLevels?.[tier.id] ?? 1
          const completedLevels = Math.max(0, tierLevel - 1)
          const doneInBlock = state.purchaseLevelProgress?.[tier.id] ?? 0
          // Manual Buy always grabs as many units as are currently affordable, up to the current
          // level's cost block boundary (the former ×1/×10 "Bulk" toggle's default, now the only
          // behavior — see useIncrementalGame's BUY_QUANTITY).
          // F4 Premium Tier: price the tier as the engine will charge it.
          const pricedTier = getChallengeTier(state, tier.id) ?? tier
          const affordableQuantity = getTierAffordableQuantity(pricedTier, tierLevel, purchaseBlockSize, doneInBlock, costResource, Number.MAX_SAFE_INTEGER)
          const buyQuantity = buyUnitActive ? Math.min(1, affordableQuantity) : affordableQuantity
          const unitCost = getTierQuantityCost(pricedTier, tierLevel, purchaseBlockSize, doneInBlock, 1)
          const displayCost = buyQuantity > 0 ? getTierQuantityCost(pricedTier, tierLevel, purchaseBlockSize, doneInBlock, buyQuantity) : unitCost
          const canAfford = affordableQuantity > 0 && !isFrozen
          const donePercent = (doneInBlock / purchaseBlockSize) * 100
          const availablePercent = (buyQuantity / purchaseBlockSize) * 100
          // The tier's own Money-funded tickspeed level — enabled by default (no autobuyer unlock
          // or PP prerequisite at all, see tickspeedLevels/buyTickspeedMultiplier in engine.js);
          // level 1 is the baseline ×1, no bonus yet, each further level speeds up this tier's own
          // delivery frequency by another 10% (see getEffectiveTierTickSpeedSeconds in engine.js) —
          // it does NOT change how much lands per delivery, only how often one arrives. The last
          // tier's separate XP-funded upgrade (below Accelerate) multiplies on top of this.
          const tickspeedLevel = state.tickspeedLevels?.[tier.id] ?? 1
          const tickspeedMultiplier = getTickspeedProductionMultiplier(tickspeedLevel)
            * (tier.id === lastTier.id ? getLastTierXpTickspeedMultiplier(state.lastTierXpConsumed ?? 0) : 1)
          const tickspeedBonusLabel = formatBonusOrMultiplier(tickspeedMultiplier)
          // Production no longer depends on autobuyer purchase frequency at all — completing
          // every level (manual or automatic) doubles a tier's own production (see
          // getPurchaseMilestoneMultiplier/getTierCost). This is the raw amount delivered in one
          // lump batch once this tier's own (tickspeed-shrunk) period completes — not a per-second
          // average — matching exactly what tickGame credits (see "Tier production tickspeed" in
          // CLAUDE.md); neither tickspeed multiplier appears here since both now speed up
          // *delivery frequency* instead of inflating the per-delivery amount. Floored to match
          // tickGame's own floored production credit — several factors here can be fractional
          // (prestigeBonus, getPurchaseMilestoneMultiplier with Level power bonuses, challenge production), so without flooring this
          // preview could show a fraction that never actually lands.
          const milestoneMultiplier = getPurchaseMilestoneMultiplier(tierLevel, getLevelMultiplierBase(state))
          const tierScaleUpMultiplier = getTierScaleUpMultiplier(state, tier.id)
          const production = Math.floor(owned * prestigeBonus * achievementBonus * tierScaleUpMultiplier * milestoneMultiplier * getChallengeProductionMultiplier(state, tier.id))
          const productionText = tier.producesResourceId === MONEY_ID
            ? formatCurrency(production)
            : tier.producesResourceId === BYTES_ID
              ? formatBytes(production)
              : `${formatAmount(production)} ${RESOURCE_SYMBOL(tier.producesResourceId)}`
          // Surfaced only in the row's collapsed-by-default TierDetails disclosure below — the
          // base value is otherwise invisible to players now that it diverges per tier again
          // (see "Tier production tickspeed" in CLAUDE.md), and the effective value shows how
          // much of that is currently offset by this tier's own and the global tickspeed
          // multiplier.
          const baseTickSpeed = getTierBaseTickSpeedSeconds(tier.id)
          const effectiveTickSpeed = getEffectiveTierTickSpeedSeconds(state, tier.id)
          // Spends the tier's own resource (resources[tier.id] === owned[tier.id]); every tier
          // spends its full cost. Mirrors buyTickspeedMultiplier's guard in engine.js.
          const tickspeedCost = getTierTickspeedSpend(state, tier.id, tickspeedLevel + 1)
          const tickspeedRequirement = getTierTickspeedRequirement(state, tier.id, tickspeedLevel + 1)
          const canUpgradeTickspeed = resources >= tickspeedRequirement && !isFrozen && !isTierTickspeedBlockedByChallenge(state, tier.id)
          // Buy max mode (see BuyMaxToggle/buyTierMaxLevels): when a click would buy one or more
          // FULL levels, preview those instead of the single-level fill below.
          const maxLevelsPreview = buyMaxActive ? getTierMaxLevelsPreview(state, tier.id) : { levels: 0, cost: 0, lastLevelCost: 0, partialQuantity: 0, partialCost: 0 }
          const buyLabel = maxLevelsPreview.levels > 0
            ? `Buy ${formatAmount(maxLevelsPreview.levels)} full level${maxLevelsPreview.levels === 1 ? '' : 's'} for ${formatCurrency(maxLevelsPreview.cost)} total; highest level costs ${formatCurrency(maxLevelsPreview.partialQuantity > 0 ? maxLevelsPreview.partialCost : maxLevelsPreview.lastLevelCost)}${maxLevelsPreview.partialQuantity > 0 ? ` (${maxLevelsPreview.partialQuantity} of ${purchaseBlockSize} purchases toward the next level)` : ''} (${formatAmount(completedLevels)} completed levels)`
            : `Buy${buyQuantity > 1 ? ` ×${buyQuantity}` : ''} for ${formatCurrency(displayCost)} (${formatAmount(completedLevels)} completed levels, ${formatAmount(doneInBlock)} of ${purchaseBlockSize} purchased toward the next)`
          const tickspeedLabel = `Tickspeed multiplier (+10% faster ticks) for ${formatCost(tickspeedCost, tier.id)}${tickspeedRequirement > tickspeedCost + 1 ? ` (requires ${formatCost(tickspeedRequirement, tier.id)} owned)` : ''}`
          // Compact visible text: an icon in place of the "Buy" word, and the tier's short symbol
          // (via formatCost) in place of its full name. The full sentence stays in aria-label/
          // title for assistive tech. Cost-block progress lives on the button as the dual-tone
          // fill plus a VisuallyHidden progressbar (and in the aria-label) — not as `+n/8` text.
          // Beside the cart icon: the completed-level count, suffixed in Buy max mode with
          // "+<levels>" so the click still previews how many full levels it will buy.
          const buyLevelQuantityText = maxLevelsPreview.levels > 0 ? `+${formatAmount(maxLevelsPreview.levels)}` : ''
          // A single ⚙ (the same icon used on the cumulative "⚙ +N%" badge and the tier
          // tickspeed autobuyer's "⚙ Active" badge) identifies this as the tickspeed control —
          // no separate icon for "+10%" is needed, since that step is fixed
          // (TICKSPEED_PRODUCTION_STEP) and implied by the button itself; the full "+10% faster
          // ticks" sentence still lives in tickspeedLabel/title above for assistive tech and
          // anyone who expands the tooltip.
          const tickspeedVisibleLabel = `⚙ ${formatCost(tickspeedCost, tier.id)}`
          // Live "how close am I" meter for the tickspeed button, even while disabled.
          const tickspeedProgressPercent = progressPercent(resources, tickspeedRequirement)
          const accent = theme.tierAccents[tierIndex % theme.tierAccents.length]
          const isDetailsOpen = openTierDetailIds.has(tier.id)
          const detailsId = `${detailsPrefix}-${tier.id}-details`
          const isBoosted = isFactoryTierBoosted(state.intro, tierIndex)

          return (
            <TierLine
              key={tier.id}
              ref={registerTierRowRef(tier.id)}
              data-tier-id={tier.id}
              aria-label={`${tier.name} layer`}
              $accent={accent}
              $animateReveal={!initialUnlockedIds.has(tier.id)}
              $boosted={isBoosted}
            >
              <TierNameTrigger>
                <TierName>
                  <TierNameLabel
                    title={tier.name}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isDetailsOpen}
                    aria-controls={detailsId}
                    onClick={() => toggleTierDetails(tier.id)}
                    onKeyDown={event => {
                      if (event.key !== 'Enter' && event.key !== ' ') return
                      event.preventDefault()
                      toggleTierDetails(tier.id)
                    }}
                  >
                    <VisuallyHidden>{tier.name}</VisuallyHidden>
                    <span aria-hidden="true">{tier.symbol}</span>
                  </TierNameLabel>
                </TierName>
                  <OwnedText title="Owned">
                    <VisuallyHidden>Owned: </VisuallyHidden>
                    {formatAmount(owned)}
                  </OwnedText>
              </TierNameTrigger>
              {isDetailsOpen && (
                <TierDetailsContent id={detailsId}>
                  <ul>
                    <li>Production: +{productionText} per delivery</li>
                    <li>Base tickspeed: delivers every {formatRate(baseTickSpeed)}s</li>
                    <li>
                      Effective tickspeed: every {formatRate(effectiveTickSpeed)}s (tier ×{formatRate(tickspeedMultiplier)}, global ×{formatRate(globalTickspeedMultiplier)})
                    </li>
                    <li>
                      Completed levels: {formatAmount(completedLevels)} ({formatAmount(doneInBlock)}/{purchaseBlockSize} purchased toward the next) — purchase
                      milestone bonus: ×{formatRate(milestoneMultiplier)} from {formatAmount(purchased)} lifetime purchases
                    </li>
                    {tierScaleUpMultiplier > 1 && <li>Scale Up bonus: ×{formatRate(tierScaleUpMultiplier)}</li>}
                    {isBoosted && <li>{getComputeBoostDescription(state.intro, tierIndex)}</li>}
                    <li>Costs {RESOURCE_SYMBOL(tier.costResourceId)}, produces {RESOURCE_SYMBOL(tier.producesResourceId)}</li>
                  </ul>
                </TierDetailsContent>
              )}
              <UpgradeButton
                aria-label={tickspeedLabel}
                variant="success"
                disabled={!canUpgradeTickspeed}
                onClick={() => actions.buyTickspeedMultiplier(tier.id)}
                title={`Tickspeed multiplier level ${tickspeedLevel} (${tickspeedBonusLabel} faster ticks) — the next level makes it 10% more`}
                $progress={tickspeedProgressPercent}
                $pulse={canUpgradeTickspeed}
              >
                <ButtonContent>{tickspeedVisibleLabel}</ButtonContent>
                <VisuallyHidden
                  role="progressbar"
                  aria-label={`${tier.name} tickspeed multiplier progress`}
                  aria-valuenow={tickspeedProgressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </UpgradeButton>
              <BuyButton
                aria-label={buyLabel}
                variant="plain"
                disabled={!canAfford}
                onClick={() => actions.buyTierQuantity(tier.id)}
                title={`Buy ${tier.name} to increase your ${RESOURCE_SYMBOL(tier.producesResourceId)} production — completing every level (${purchaseBlockSize} purchases) also multiplies it by ×${getLevelMultiplierBase(state)}`}
                $progress={donePercent}
                $secondaryProgress={availablePercent}
                $pulse={canAfford}
              >
                <BuyButtonIcon>🛒 {formatAmount(completedLevels)}{buyLevelQuantityText && <BuyLevelExtra>{buyLevelQuantityText}</BuyLevelExtra>}</BuyButtonIcon>
                <BuyButtonCostLabel>{formatCurrency(maxLevelsPreview.levels > 0 ? (maxLevelsPreview.partialQuantity > 0 ? maxLevelsPreview.partialCost : maxLevelsPreview.lastLevelCost) : displayCost)}</BuyButtonCostLabel>
                <VisuallyHidden
                  role="progressbar"
                  aria-label={`${tier.name} cost-block progress`}
                  aria-valuenow={doneInBlock}
                  aria-valuemin={0}
                  aria-valuemax={purchaseBlockSize}
                />
              </BuyButton>
            </TierLine>
          )
        })}
      </TierList>


      {(showScaleUp || overclockEverRevealed) && <SpeedCardsRow $tabletSinglePage={tabletSinglePage}>
        {showScaleUp && <ScaleUpCard aria-label="scale up panel">
          <Disclosure>
            <summary onClick={onDescriptionSummaryClick}>
              <CardTitleGroup>
                <h2>Scale Up</h2>
                <CardEffect
                  title={`${scaleUpStep === 2 ? 'Doubles' : 'Multiplies'} production for tiers unlocked so far`}
                  onClick={event => {
                    event.preventDefault()
                    event.stopPropagation()
                  }}
                >
                  🏭 ×{scaleUpStepLabel}{scaleUpUnlocksTB ? ' · 🔓 TB' : ''}
                </CardEffect>
              </CardTitleGroup>
            </summary>
            <MutedText>
              Resets tiers and {scaleUpVerb} production of every tier unlocked so far
              {scaleUpSuccessorTier ? `, and unlocks ${scaleUpSuccessorTier.name}` : ''}. Needs {formatAmount(scaleUpRequirementDisplay)} completed {scaleUpTargetTier.name} levels.
            </MutedText>
          </Disclosure>
          <Button
            aria-label={`Scale Up (requires ${scaleUpRequirementDisplay} completed ${scaleUpTargetTier.name} levels) — ${scaleUpVerb} production for tiers unlocked so far${scaleUpUnlocksTB ? ' and unlocks TB' : ''}`}
            color={canScaleUp ? '#22d3ee' : 'darkgrey'}
            disabled={!canScaleUp}
            onClick={actions.scaleUp}
            title={`Resets tiers, ${scaleUpVerb} production for tiers unlocked so far${scaleUpSuccessorTier ? `, and unlocks ${scaleUpSuccessorTier.name}` : ''} — requires ${scaleUpRequirementDisplay} completed ${scaleUpTargetTier.name} levels`}
            type="button"
            $progress={scaleUpProgressPercent}
            $progressColor="#22d3ee"
            $pulse={canScaleUp}
          >
            <ButtonIcon>⏩ </ButtonIcon>
            <ButtonLabel>{scaleUpTargetTier.symbol}{' '}{formatAmount(scaleUpTargetTierLevelDisplay)}/{formatAmount(scaleUpRequirementDisplay)}</ButtonLabel>
            <VisuallyHidden
              role="progressbar"
              aria-label="Scale Up progress"
              aria-valuenow={scaleUpProgressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </Button>
        </ScaleUpCard>}

        {overclockEverRevealed && (
        <OverclockCard aria-label="overclock panel">
          <Disclosure>
            <summary onClick={onDescriptionSummaryClick}>
              <CardTitleGroup>
                <h2>Overclock</h2>
                <CardEffect
                  title="Each completed level multiplies the per-level speed bonus"
                  onClick={event => {
                    event.preventDefault()
                    event.stopPropagation()
                  }}
                >
                  🌐 +{formatRate(OVERCLOCK_MULTIPLIER_STEP * 100)}%/lvl
                </CardEffect>
              </CardTitleGroup>
            </summary>
            <MutedText>
              {overclockLevel > 0
                ? `The per-level speed bonus is now ${formatGlobalTickspeedBonusPercent(currentGlobalTickspeedStepDisplay)}% (was ${formatGlobalTickspeedBonusPercent(baseGlobalTickspeedStepDisplay)}%).`
                : `Not claimed yet — reach ${formatAmount(overclockRequirementDisplay)} completed ${lastTier.name} levels. Each completed level then multiplies the per-level speed bonus by ×${overclockLevelEffectDisplay}.`}
            </MutedText>
          </Disclosure>
          <Button
            aria-label={`Overclock (requires ${overclockRequirementDisplay} completed ${lastTier.name} levels) — resets Scale Up's bonus; each completed ${lastTier.name} level (${formatAmount(lastTierLevelDisplay)} now) multiplies the per-level speed bonus by ×${overclockLevelEffectDisplay}`}
            color={canOverclock ? '#fb923c' : 'darkgrey'}
            disabled={!canOverclock}
            onClick={actions.overclock}
            title={`Resets tiers (and Scale Up's bonus); each completed ${lastTier.name} level multiplies the per-level speed bonus by ×${overclockLevelEffectDisplay} — requires ${overclockRequirementDisplay} completed levels${challengeDisabled('overclockDisabled') ? challengeNote : ''}`}
            type="button"
            $progress={overclockProgressPercent}
            $progressColor="#fb923c"
            $pulse={canOverclock}
          >
            <ButtonIcon>⚡ </ButtonIcon>
            <ButtonLabel>{lastTier.symbol}{' '}{formatAmount(lastTierLevelDisplay)}/{formatAmount(overclockRequirementDisplay)}</ButtonLabel>
            <VisuallyHidden
              role="progressbar"
              aria-label="Overclock progress"
              aria-valuenow={overclockProgressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </Button>
        </OverclockCard>
        )}
      </SpeedCardsRow>}

    </RootDiv>
  )
}

export default MainPage
