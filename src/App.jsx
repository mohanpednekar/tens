import ChallengeUnlockNotice, { useChallengeUnlocks } from 'components/ChallengeUnlockNotice'
import { getAvailableFactoryChallengeIds } from 'game/challengeUi'
import { Capacitor } from '@capacitor/core'
import ManualGameFeedback from 'components/ManualGameFeedback'
import { useGameHaptics } from 'components/ManualGameFeedback/haptics'
import { MANUAL_FEEDBACK } from 'game/manualFeedback'
import GuideSheet from 'components/GuideSheet'
import { useGuideBlocker } from 'components/GuideSheet/useGuideBlocker'
import { GUIDE_BY_ID, getGuidePresentation, getPendingGuides, isAwaitingOpeningPing, isGuideSeen, OPENING_PRELUDE_ID } from 'game/guides'
import { CLOUD_SAVE_ENABLED, DARK_WEB_ENABLED, DEV_MODE_ENABLED, MIN_IT_ENABLED, MULTIPLAYER_PLATFORM, SPRINTS_ENABLED } from 'services/config'
import { minuteFriendsAvailable } from 'services/minuteMatch'
import { getErrorReporter } from 'services/errorReporting'
import { getMonetizationService } from 'services/monetization'
import { useICloudDeviceBackup } from 'services/useICloudDeviceBackup'
import { useEntitlements } from 'services/monetization/useEntitlements'
import { resolveAppliedThemeStyle } from 'services/themeShop'
import AchievementToasts from 'components/AchievementToasts'
import { loadAchievementGestures, loadAchievementNotificationSeconds, saveAchievementGesture, saveAchievementNotificationSeconds, SELF_DESTRUCT_NOTIFICATION_SECONDS } from 'components/AchievementToasts/preference'
import Button, { ButtonContent } from 'components/Button'
import { getPageHelp } from 'game/missions'
import { NavGroupTabs, isProgressPage, progressViews } from 'components/AppMenu'
import { ACHIEVEMENTS_FEATURE, COMPUTE_MERGE_BOUNDARIES, SECRET_FLASHBANG_HOURS, SECRET_NIGHT_OWL_HOURS, SECRET_TEAR_ONE_LEAKS, TIER_DEFINITIONS } from 'game/layers'
import { useResetConfirmation } from 'components/ResetConfirmation'
import { CONFIRM_CANCELLED_EVENT, trackNativeConfirm } from 'components/ConfirmDialog'
import AppNav, { UtilityNav } from 'components/AppNav'
import NotchCurrencies from 'components/NotchCurrencies'
import { useNotchShoulders } from 'pages/MainPage/balancesLayout'
import { groupForPage, nextGroupPage, visibleNavGroups } from 'components/AppNav/groups'
import AppLayout from 'components/AppLayout'
import { useFactoryInversion } from 'components/FactoryInversion/useFactoryInversion'
import { FOLDABLE_MEDIA, FOLDABLE_WIDE_MIN, getCompanionPage, getRailInset, hasIPadDetailLayout, isIPadDevice, loadNavSide, PAGE_LABELS, saveNavSide } from 'components/AppLayout/panes'
import DailyThought from 'components/DailyThought'
import { useReturningThoughtSession } from 'components/DailyThought/useReturningThoughtSession'
import OfflineProgressNotice from 'components/OfflineProgressNotice'
import PageHeader from 'components/PageHeader'
import IncompatibleSaveNotice from 'components/IncompatibleSaveNotice'
import WhatsNew from 'components/WhatsNew'
import ByteFoundryPage, { IntroPingButton } from 'pages/ByteFoundryPage'
import ComputePage, { NativePowerPage } from 'pages/ComputePage'
import DevModePage, { DevDock } from 'virtual:tens-dev-page'
import MainPage from 'pages/MainPage'
import { formatBitsInNearestUnit, getActiveChallenge, getLifetimePurges, getTierCost, getTierSpendableAmount, isTierUnlocked, isAchievementConditionMet, isAchievementEarned, isBuyMaxUnlocked, isComputeCoreConversionUnlocked, isChallengesPageRevealed, isComputeFlopsPageRevealed, isDailyChallengesAvailable, isEraEligible, isPerksPageRevealed, isProductionFrozen, isSleepModeCapRaisable } from 'game/engine'
import { getLakeAttentionDetails, getNavAttentionDetails, mergeNavAttention } from 'game/navAttention'
import { useIncrementalGame } from 'game/useIncrementalGame'
import { buildResetActiveSlotConfirmMessage, loadThemePreference, loadThemeStyle, saveThemePreference, saveThemeStyle } from 'game/storage'
import { GlobalStyle, ThemeProvider, breakpoints, resolveThemeMode, useViewportLayout } from 'theme'
import { withDarkWebColors } from 'theme/darkWeb'
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import styled, { ThemeProvider as ScopedThemeProvider } from 'styled-components'

const isBookFold = () => window.matchMedia?.(FOLDABLE_MEDIA)?.matches === true
const subscribeToBookFold = notify => {
  const query = window.matchMedia?.(FOLDABLE_MEDIA)
  query?.addEventListener?.('change', notify)
  return () => query?.removeEventListener?.('change', notify)
}

// Only a masked hinge occupies pixels: a seamless crease reports two adjacent
// segments too, and should not reduce the space for an unpaired screen.
const useMaskedHinge = bookFold => {
  const [masked, setMasked] = useState(false)
  useLayoutEffect(() => {
    if (!bookFold) return undefined
    const probe = document.createElement('div')
    Object.assign(probe.style, {
      position: 'fixed', visibility: 'hidden', pointerEvents: 'none', height: '0',
      width: 'max(0px, calc(env(viewport-segment-left 1 0, 0px) - env(viewport-segment-right 0 0, 0px)))',
    })
    probe.setAttribute('aria-hidden', 'true')
    document.body.append(probe)
    const measure = () => setMasked(probe.getBoundingClientRect().width > 0)
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null
    observer?.observe(probe)
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
      probe.remove()
    }
  }, [bookFold])
  return bookFold && masked
}

// Rarely-visited pages load on demand so the entry chunk stays small (perf pass, #1144).

export const RELOAD_FLAG = 'tens_chunk_reload'

// Wraps a dynamic page import: a deploy can delete an old tab's hashed chunks, so on a failed load
// reload once to pick up the new build. The guard holds the time of that reload, so a second failure
// right after it surfaces the error instead of looping, while a later deploy in the same tab can
// still recover even if no lazy page loaded in between (a sticky flag blocked that: Sentry TENS-1).
// A successful load clears the guard.
export const RELOAD_WINDOW_MS = 60_000

export const loadWithReload = (loader, reload = () => window.location.reload(), now = Date.now) =>
  loader().then(
    module => {
      try { sessionStorage.removeItem(RELOAD_FLAG) } catch { /* storage unavailable */ }
      return module
    },
    error => {
      try {
        const at = now()
        const last = Number(sessionStorage.getItem(RELOAD_FLAG))
        const age = at - last
        // A guard time in the future (the clock moved back) counts as stale, not as recent.
        if (!(last > 0 && age >= 0 && age < RELOAD_WINDOW_MS)) {
          sessionStorage.setItem(RELOAD_FLAG, String(at))
          reload()
          return new Promise(() => {})
        }
      } catch {
        // storage unavailable: surface the error
      }
      throw error
    },
  )

export const lazyPage = loader => lazy(() => loadWithReload(loader))

const AchievementsPage = lazyPage(() => import('pages/AchievementsPage'))
const ChallengesPage = lazyPage(() => import('pages/ChallengesPage'))
const PerksPage = lazyPage(() => import('pages/PerksPage'))
const ComputeFlopsPage = lazyPage(() => import('pages/ComputeFlopsPage'))
const HyperscalePage = lazyPage(() => import('pages/HyperscalePage'))
const ArenaPage = lazyPage(() => import('pages/ArenaPage'))
const MinutePage = lazyPage(() => import('pages/ArenaPage/MinutePage'))
const InfoPage = lazyPage(() => import('pages/InfoPage'))
const MilestonesPage = lazyPage(() => import('pages/MilestonesPage'))
const SettingsPage = lazyPage(() => import('pages/SettingsPage'))
const StatsPage = lazyPage(() => import('pages/StatsPage'))

const keepTheme = theme => theme
const NO_CHALLENGES = []

const resolveInitialThemeMode = () => resolveThemeMode(loadThemePreference())

// Utilities stay reachable during the Byte Foundry gate. Storage is no longer a top-level page —
// it lives under Foundry as continuous sections — so it is not gate-exempt on its own. 'dev' is
// exempt for the same reason Settings/Milestones are — Dev Mode has to be reachable precisely
// when you want to seed past the gate. It is available only in dev builds outside Sandbox.
// Progress opens on Achievements; Milestones is the secondary subtab.
// "Are you sure? [y/N]" (secret): announce native confirmations answered No.
trackNativeConfirm()

// Local hour in a [from, to) window that may wrap past midnight (e.g. [22, 6)).
const isLocalHourIn = ([from, to]) => {
  const hour = new Date().getHours()
  return from <= to ? hour >= from && hour < to : hour >= from || hour < to
}

const progressDefaultPage = () => (ACHIEVEMENTS_FEATURE.enabled ? 'achievements' : 'milestones')
const GATE_EXEMPT_PAGES = new Set(['info', 'boosters', 'compute', 'milestones', 'achievements', 'darkweb', 'stats', 'settings', 'dev'])

const FIRST_PING_REVEAL_MS = 1100

const FirstPingStage = styled.main`
  box-sizing: border-box;
  display: grid;
  align-content: center;
  justify-items: center;
  min-block-size: 100dvh;
  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
    max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
`

const GuideWaiting = styled.div`
  width: min(calc(100% - 2rem), 34rem);
  margin: 0 auto;
  padding-block: calc(1.25rem + env(safe-area-inset-top));
  color: ${props => props.theme.color.textMuted};
  text-align: center;
`

const FirstPingControls = styled.div`
  width: min(100%, 24rem);
  position: relative;
`

const FirstPingResult = styled.div`
  color: ${props => props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.xl.size};
  font-weight: 700;
  position: absolute;
  inset-inline: 0;
  inset-block-end: calc(100% + 1rem);
  text-align: center;

  small {
    display: block;
    margin-top: 0.25rem;
    color: ${props => props.theme.color.textMuted};
    font-size: ${props => props.theme.type.scale.sm.size};
    font-weight: 500;
  }

  @media (prefers-reduced-motion: no-preference) {
    &:not(:empty) { animation: first-ping-signal 220ms ease-out both; }
    @keyframes first-ping-signal {
      from { opacity: 0; transform: translateY(0.3rem); }
      to { opacity: 1; transform: translateY(0); }
    }
  }
`

const SandboxBar = styled.aside`
  align-items: center;
  background: ${props => props.theme.color.surfaceRaised};
  border-bottom: 1px solid ${props => props.theme.color.border};
  color: ${props => props.theme.color.text};
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  padding: calc(0.3rem + env(safe-area-inset-top)) 0.75rem 0.3rem;
  position: sticky;
  top: 0;
  z-index: 30;
`

function App({ onlineSession = null, onlineView = null, onlineAccount = null } = {}) {
  const game = useIncrementalGame({ onlineSession, onlineView })
  // Dev builds label crash reports by save, so Sentry separates dev-save experiments from real play. Set during
  // render (not in an effect) so a crash while the newly selected save renders already carries its tag.
  if (DEV_MODE_ENABLED) getErrorReporter().setTag('dev_save', game.devModeActive ? 'on' : 'off')
  const iCloudSync = useICloudDeviceBackup(game)
  const [minuteRoundActive, setMinuteRoundActive] = useState(false)
  const haptics = useGameHaptics(game.tierBalanceFeedback)
  const { intro, guides, achievements } = game.state
  const returningThoughtSession = useReturningThoughtSession(Boolean(intro.byteCreated || intro.mainGameUnlocked))
  // Keep resumed story scenes, existing game progress, recovery UI, and isolated saves intact.
  const awaitingFirstPing = !game.devModeActive && !game.sandboxActive && !game.incompatibleSaveReason &&
    !intro.byteCreated && !intro.mainGameUnlocked && !(intro.bits > 0) &&
    !(achievements?.counters?.pings > 0) && !Object.values(achievements?.earned ?? {}).some(Boolean) &&
    isAwaitingOpeningPing(guides) && !(game.state.purge?.count > 0) && !(game.state.era?.count > 0)
  const preludePending = awaitingFirstPing && !isGuideSeen(game.state, OPENING_PRELUDE_ID)
  const focusPingOnReveal = useRef(false)
  const pingButton = useRef(null)
  const passOpeningPingFocus = useRef(false)
  const focusFoundryPing = useCallback(node => {
    if (!node || !passOpeningPingFocus.current) return
    passOpeningPingFocus.current = false
    // The old Ping is gone; do not steal focus if the player moved it in the meantime.
    if (document.activeElement === document.body) node.focus()
  }, [])
  useLayoutEffect(() => {
    if (!preludePending && awaitingFirstPing && focusPingOnReveal.current) {
      focusPingOnReveal.current = false
      pingButton.current?.focus()
    }
  }, [awaitingFirstPing, preludePending])
  const finishPrelude = () => {
    focusPingOnReveal.current = true
    game.actions.markGuideSeen(OPENING_PRELUDE_ID)
  }
  const [revealingFirstPing, setRevealingFirstPing] = useState(false)
  const firstPingPressed = useRef(false)
  const canonicalFirstPingPending = useRef(false)
  const showingFirstPing = awaitingFirstPing || revealingFirstPing
  const firstPing = () => {
    if (!awaitingFirstPing || firstPingPressed.current) return
    firstPingPressed.current = true
    passOpeningPingFocus.current = document.activeElement === pingButton.current
    if (game.onlineAuthoritative) {
      // The 0→1 animation is a successful game mutation, not an optimistic
      // loading indicator. Never show it until actual canonical progress ack.
      canonicalFirstPingPending.current = true
      if (!game.actions.tapIntroBit()) {
        canonicalFirstPingPending.current = false
        firstPingPressed.current = false
      }
    } else {
      setRevealingFirstPing(true)
      game.actions.tapIntroBit()
    }
  }
  useLayoutEffect(() => {
    if (!game.onlineAuthoritative || !canonicalFirstPingPending.current ||
        onlineView?.status !== 'ready') return
    canonicalFirstPingPending.current = false
    if (intro.bits > 0 && !awaitingFirstPing) setRevealingFirstPing(true)
    else firstPingPressed.current = false
  }, [game.onlineAuthoritative, onlineView?.status, intro.bits, awaitingFirstPing])
  useEffect(() => {
    if (!revealingFirstPing) return undefined
    const timeout = setTimeout(() => setRevealingFirstPing(false), FIRST_PING_REVEAL_MS)
    return () => clearTimeout(timeout)
  }, [revealingFirstPing])
  useEffect(() => {
    if (awaitingFirstPing && !revealingFirstPing && !canonicalFirstPingPending.current) firstPingPressed.current = false
  }, [awaitingFirstPing, revealingFirstPing])
  const [achievementGestures, setAchievementGestures] = useState(loadAchievementGestures)
  const changeAchievementGesture = (gesture, enabled) => {
    setAchievementGestures(previous => ({ ...previous, [gesture]: enabled }))
    saveAchievementGesture(gesture, enabled)
  }
  const [achievementNotificationSeconds, setAchievementNotificationSeconds] = useState(loadAchievementNotificationSeconds)
  const [themePreference, setThemePreference] = useState(loadThemePreference)
  const [themeMode, setThemeMode] = useState(resolveInitialThemeMode)
  const [themeStyle, setThemeStyle] = useState(loadThemeStyle)
  // A locked style tapped in Settings → Style is drawn live until bought, swapped or Settings closes.
  const [themePreview, setThemePreview] = useState(null)
  const entitlements = useEntitlements()
  const appliedThemeStyle = resolveAppliedThemeStyle({ saved: themeStyle, preview: themePreview, entitlements })

  // Local page toggle — not a router. Defaults to 'game'; the gate override below forces Foundry
  // whenever mainGameUnlocked is false and the player isn't on a gate-exempt utility page.
  // mainGameUnlocked is now a PERMANENT, one-time-ever latch (see latchMainGameUnlocked in
  // engine.js) — never reset by a real Prestige or a Reboot — so this override can only
  // ever fire before the very first time the main game is revealed on this save; every subsequent
  // cycle goes straight to Factory with no replay of the gate.
  const [page, setPage] = useState('game')
  const [iPad] = useState(() => isIPadDevice())
  const [navSide, setNavSide] = useState(loadNavSide)
  const bookFold = useSyncExternalStore(subscribeToBookFold, isBookFold, () => false)
  const maskedHinge = useMaskedHinge(bookFold && !iPad)
  const nativeFirmwareScreens = iPad || Capacitor.getPlatform() === 'ios'
  const [navClearance, setNavClearance] = useState(null)
  const viewport = useViewportLayout()
  const rail = viewport.layoutClass !== 'compact'
  const railLabels = viewport.width >= breakpoints.expanded
  const railSide = iPad ? navSide : 'left'
  const railInset = getRailInset(railLabels, iPad)
  const changeNavSide = side => {
    saveNavSide(side)
    setNavSide(side)
  }
  const [sandboxExitPending, setSandboxExitPending] = useState(false)
  const [sandboxExitFailed, setSandboxExitFailed] = useState(false)
  const wasInSandbox = useRef(false)
  useEffect(() => {
    if (wasInSandbox.current && !game.sandboxActive) {
      setPage('game')
      setSandboxExitFailed(false)
    }
    wasInSandbox.current = game.sandboxActive
  }, [game.sandboxActive])
  const pageTabs = useRef(null)
  const [devFirmwareTab, setDevFirmwareTab] = useState(null)
  // Bumped on legacy `storage` navigations (and available for future Foundry focus resets).
  // ByteFoundryPage no longer has Memory | Storage tabs; focusNonce is accepted for API parity.
  const [foundryFocusNonce, setFoundryFocusNonce] = useState(0)

  const notchShoulders = useNotchShoulders()
  const mainGameUnlocked = game.state.intro.mainGameUnlocked
  const showNotchBalances = Boolean(mainGameUnlocked && notchShoulders)
  const showingFoundry = !GATE_EXEMPT_PAGES.has(page) &&
    (!mainGameUnlocked || page === 'foundry')

  const showingProgress = isProgressPage(page)
  const showDev = DEV_MODE_ENABLED && !game.sandboxActive
  // Progress → Dark web lists the secret achievements once one is earned.
  const showDarkWeb = DARK_WEB_ENABLED && ACHIEVEMENTS_FEATURE.enabled && isAchievementConditionMet(game.state, { kind: 'secretsEarned', min: 1 })

  const showBoosters = isComputeCoreConversionUnlocked(game.state)
  const showComputeFlops = isComputeFlopsPageRevealed(game.state)
  // Utilities are available from the first launch, including during the mandatory gate.
  const showTiers = mainGameUnlocked
  const showPerks = mainGameUnlocked && isPerksPageRevealed(game.state)
  const cycleFirmware = (game.state.purge?.count ?? 0) >= 1 || (game.state.era?.count ?? 0) >= 1 ||
    (isBuyMaxUnlocked(game.state) && COMPUTE_MERGE_BOUNDARIES.some(boundary => game.state.intro?.[boundary.autoFlagField]))
  const showHyperscale = mainGameUnlocked && !getActiveChallenge(game.state)
    && isAchievementConditionMet(game.state, { kind: 'rebootReached' })
  const showChallenges = mainGameUnlocked && isChallengesPageRevealed(game.state)
  const arenaUnlocked = mainGameUnlocked && isDailyChallengesAvailable(game.state)
  const showArena = SPRINTS_ENABLED && arenaUnlocked
  const allowMinuteBots = (DEV_MODE_ENABLED || MULTIPLAYER_PLATFORM === 'ios') && !game.devModeActive
  const showMinute = MIN_IT_ENABLED && arenaUnlocked && !game.sandboxActive &&
    (game.onlineAuthoritative ? Boolean(onlineAccount && !game.devModeActive && (allowMinuteBots || minuteFriendsAvailable)) :
      DEV_MODE_ENABLED || (!game.devModeActive && minuteFriendsAvailable) || allowMinuteBots)

  const unavailable = new Set([
    !showBoosters && 'boosters',
    !showComputeFlops && 'compute',
    !showHyperscale && 'hyperscale',
    !showTiers && 'game',
    !showPerks && 'perks',
    !showChallenges && 'challenges',
    !showArena && 'arena',
    !showMinute && 'minute',
    !showDev && 'dev',
    !ACHIEVEMENTS_FEATURE.enabled && 'achievements',
    !showDarkWeb && 'darkweb',
  ])
  const available = new Set(Object.keys(PAGE_LABELS).filter(id => !unavailable.has(id)))
  const currentPage = showingFoundry ? 'foundry' : available.has(page) ? page : mainGameUnlocked ? 'game' : 'foundry'
  const iPadDetail = hasIPadDetailLayout(currentPage, iPad)
  const compactGroups = rail ? null : visibleNavGroups(available)
  const compactGroupID = compactGroups ? groupForPage(currentPage, compactGroups)?.id : undefined
  const compactGroup = compactGroups?.find(group => group.id === compactGroupID)
  const lastGroupPages = useRef({})
  useLayoutEffect(() => {
    if (compactGroupID) lastGroupPages.current[compactGroupID] = currentPage
  }, [compactGroupID, currentPage])
  const currentNavPage = isProgressPage(currentPage) ? 'progress' : currentPage
  // Session-scoped secret tallies (theme switches, unaffordable Buy taps, menu pages visited) restart whenever the loaded
  // state is replaced wholesale (slot switch, import, reset, Sandbox, Dev Mode) so one save's session never completes another's.
  const { recordEasterEgg } = game.actions
  const changeAchievementNotificationSeconds = useCallback(seconds => {
    if (!saveAchievementNotificationSeconds(seconds)) return
    setAchievementNotificationSeconds(seconds)
    if (seconds === SELF_DESTRUCT_NOTIFICATION_SECONDS) recordEasterEgg('selfDestructMessage')
  }, [recordEasterEgg])
  const themeSwitches = useRef(0)
  const unaffordableTaps = useRef(0)
  const visitedNav = useRef(new Set())
  const sessionEpoch = `${game.achievementBaseline.epoch}:${game.sandboxActive}`
  useEffect(() => {
    themeSwitches.current = 0
    unaffordableTaps.current = 0
    visitedNav.current = new Set()
  }, [sessionEpoch])
  // Web crawler (secret): every menu destination (Dev Mode aside) visited this session, as a page or a utility sheet.
  const navIds = ['foundry', showBoosters && 'boosters', showComputeFlops && 'compute', showHyperscale && 'hyperscale', showTiers && 'game', showPerks && 'perks',
    showChallenges && 'challenges', showArena && 'arena', 'progress', 'stats', 'info', 'settings'].filter(Boolean)
  const markVisited = destination => {
    visitedNav.current.add(isProgressPage(destination) ? 'progress' : destination)
    if (!visitedNav.current.done && navIds.every(id => visitedNav.current.has(id))) {
      visitedNav.current.done = true
      recordEasterEgg('webCrawler')
    }
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { markVisited(currentNavPage) }, [currentNavPage, sessionEpoch, navIds.length])
  // Night owl (secret): play during the local-time night window, checked each minute. Automated browsers
  // (screenshots, e2e) never earn it, so their captures don't depend on the wall clock.
  useEffect(() => {
    if (showingFirstPing || (typeof navigator !== 'undefined' && navigator.webdriver)) return undefined
    const check = () => {
      if (isLocalHourIn(SECRET_NIGHT_OWL_HOURS) && document.visibilityState !== 'hidden') recordEasterEgg('nightOwl')
    }
    check()
    const timer = setInterval(check, 60000)
    return () => clearInterval(timer)
  }, [recordEasterEgg, showingFirstPing])
  // No viewport-size-only auto pairing: only a reported book fold gets a companion.
  const secondary = rail && !iPad && bookFold && viewport.width >= FOLDABLE_WIDE_MIN
    ? getCompanionPage(currentPage, { available, gated: !mainGameUnlocked, challengeActive: Boolean(getActiveChallenge(game.state)) })
    : null
  const foldSingle = maskedHinge && (!secondary || preludePending || showingFirstPing)
  const darkWebVisible = !game.restoringSandbox && (currentPage === 'darkweb' || secondary === 'darkweb')
  const openedLeaks = useRef(new Set())
  useLayoutEffect(() => { openedLeaks.current.clear() }, [darkWebVisible, sessionEpoch])
  const recordDarkWebLeakOpened = id => {
    if (!darkWebVisible || !isAchievementEarned(game.state, id)) return
    if (!isAchievementEarned(game.state, 'pandorasBox')) recordEasterEgg('firstDarkWebLeakOpened')
    if (isAchievementEarned(game.state, 'tearOne')) return
    if (openedLeaks.current.size >= SECRET_TEAR_ONE_LEAKS || openedLeaks.current.has(id)) return
    openedLeaks.current.add(id)
    if (openedLeaks.current.size === SECRET_TEAR_ONE_LEAKS) recordEasterEgg('darkWebLeaksRead', SECRET_TEAR_ONE_LEAKS)
  }

  // An achievement's ⓘ opens its Manual entry (Achievements topic, scrolled to the entry) and records the RTFM secret.
  // Any other navigation clears the focus, so a later Manual visit starts with every topic collapsed again.
  const [manualFocus, setManualFocus] = useState(null)
  const openManualEntry = achievementId => {
    game.actions.openManualLink()
    navigate('info')
    setManualFocus({ section: 'achievements section', anchor: `manual-${achievementId}`, nonce: Date.now() })
  }

  const [powerEntry, setPowerEntry] = useState(null)
  const powerEntryNonce = useRef(0)
  const navigate = (destination, { boostTierIndex } = {}) => {
    setManualFocus(null)
    const target = destination === 'storage' ? 'foundry' : destination
    if (!available.has(target)) return
    setPowerEntry(target === 'boosters' && boostTierIndex != null
      ? { tierIndex: boostTierIndex, nonce: ++powerEntryNonce.current }
      : null)
    markVisited(target)
    if (target === 'foundry') setFoundryFocusNonce(n => n + 1)
    setPage(target)
  }

  const selectNavPage = nextPage => {
    if (compactGroups) {
      if (cycleFirmware && nextPage === 'perks' && currentPage === 'perks' && pageTabs.current) {
        pageTabs.current.cycleTab()
        return
      }
      const group = compactGroups.find(item => item.id === nextPage)
      if (group) navigate(nextGroupPage(group, currentPage, lastGroupPages.current[group.id]))
      return
    }
    if (nextPage === 'progress') {
      // Reselecting Progress cycles its visible subtabs with wraparound.
      const cycle = progressViews(showDarkWeb).map(view => view.id).filter(id => available.has(id))
      navigate(showingProgress && cycle.includes(page) ? cycle[(cycle.indexOf(page) + 1) % cycle.length] : progressDefaultPage())
      return
    }
    if (nextPage === currentNavPage && pageTabs.current) {
      pageTabs.current.cycleTab()
      return
    }
    navigate(nextPage)
  }

  const exitSandbox = async (withoutSaving = false) => {
    if (withoutSaving && !window.confirm('Exit Sandbox and lose any unsaved progress?')) return
    setSandboxExitPending(true)
    const result = await game.changeSandbox(withoutSaving ? 'exit_without_saving' : 'exit')
    setSandboxExitPending(false)
    setSandboxExitFailed(!result.ok)
  }

  const handleReset = async () => {
    if (isProductionFrozen(game.state)) return
    const message = game.onlineAuthoritative && !game.devModeActive && !game.sandboxActive
      ? 'Erase the current online game on all devices and start over from the Byte Foundry?\n\nOther game slots and account-level attempts are kept. This cannot be undone.'
      : game.devModeActive && game.onlineAuthoritative ? 'Reset only the detached Dev experiment? Your online game is kept.'
        : buildResetActiveSlotConfirmMessage(game.sandboxActive)
    if (!window.confirm(message)) return
    const result = game.onlineAuthoritative ? await game.resetGame() : game.resetGame()
    if (result?.ok === false) {
      window.alert(game.onlineAuthoritative
        ? (result.pending ? 'The reset is awaiting online verification. Reconnect before repeating it.'
          : 'The online save is busy or unavailable. No reset was requested.')
        : 'Could not disconnect local sync before resetting. Your progress has not been reset.')
      return
    }
    setPage('game')
  }

  const { requestReset: requestSettingsReset, dialog: settingsResetDialog } = useResetConfirmation(
    [currentPage, game.savesMeta?.activeSlotId, game.sandboxActive, game.devModeActive, game.state.era?.count,
      game.state.purge.count, game.state.scaleUpCount, game.state.overclockLastClaimCompletedLevels,
      getActiveChallenge(game.state)?.id, isProductionFrozen(game.state)].join(':'),
  )
  const handleRestartPurge = () => {
    if (isProductionFrozen(game.state)) return
    requestSettingsReset({
      key: 'restart', title: 'Restart current Purge?', confirmLabel: 'Restart Purge',
      gain: ['Fresh Factory run', 'No PP'],
      lose: ['Factory balance', 'Tier levels', 'Accelerate', 'Scale Up', 'Overclock', 'Active Power Boosts'],
      note: 'A running Challenge restarts.',
      keep: ['Foundry', 'Existing PP', 'Purge count', 'Permanent upgrades', 'Reboot progress'],
      run: game.restartPurge,
    })
  }

  const handleResetByteFoundry = () => {
    if (isProductionFrozen(game.state)) return
    requestSettingsReset({
      key: 'reformat', prestige: true, icon: '💿', title: 'Reformat Byte Foundry?', confirmLabel: 'Reformat',
      gain: 'Fresh Foundry',
      lose: ['Live Foundry balances', 'Disks', 'Pool compactions', 'Lake contents', 'Automated Power units'],
      keep: ['Factory', 'PP', 'Permanent upgrades', 'Power tiers without Auto-charge', 'Data Stream and disk rebuild milestones'],
      run: () => {
        game.resetByteFoundry()
        if (page === 'boosters') setPage('foundry')
      },
    })
  }

  // Click-fast achievement: every real click on a button, on any screen after the Foundry gate, feeds the same-button counter. Autobuyers and
  // other automation never click, so they cannot count. Non-button clicks are ignored.
  const { recordButtonClick } = game.actions
  useEffect(() => {
    // Key = the button's DOM node (React keeps it for a given row; labels embed live values and would change per click).
    // A held Enter auto-repeats clicks on a focused button (Space clicks once, on keyup), so a click that follows a repeating keydown is ignored.
    let ignoreNextClick = false
    const onKeyDown = event => { if (event.repeat && event.key === 'Enter' && event.target?.closest?.('button, [role="button"]')) ignoreNextClick = true }
    const onClick = event => {
      if (ignoreNextClick) {
        ignoreNextClick = false
        return
      }
      const button = event.target?.closest?.('button, [role="button"]')
      if (button) recordButtonClick(button)
    }
    document.addEventListener('keydown', onKeyDown, true)
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      document.removeEventListener('click', onClick, true)
    }
  }, [recordButtonClick])

  // 402 Payment Required (secret): taps this session on a disabled (unaffordable) Buy button — disabled buttons get no
  // click, so pointerdown is counted. Are you sure? [y/N] (secret): any cancelled confirmation.
  useEffect(() => {
    const onPointerDown = event => {
      const button = event.target?.closest?.('button')
      if (!button?.disabled) return
      if (!/^buy\b/i.test((button.getAttribute('aria-label') ?? button.textContent ?? '').trim())) return
      unaffordableTaps.current += 1
      recordEasterEgg('unaffordableTaps', unaffordableTaps.current)
    }
    const onConfirmCancelled = () => recordEasterEgg('confirmCancels')
    document.addEventListener('pointerdown', onPointerDown, true)
    window.addEventListener(CONFIRM_CANCELLED_EVENT, onConfirmCancelled)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      window.removeEventListener(CONFIRM_CANCELLED_EVENT, onConfirmCancelled)
    }
  }, [recordEasterEgg])

  // Follow OS theme changes while preference is System (default).
  useEffect(() => {
    if (themePreference !== 'system') return undefined
    if (typeof window.matchMedia !== 'function') return undefined
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => setThemeMode(resolveThemeMode('system'))
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [themePreference])

  // Stable so Settings' memoized StylePicker doesn't re-render its 15 previews every tick.
  const handleThemeStyleChange = useCallback(style => {
    saveThemeStyle(style)
    setThemeStyle(style)
    setThemePreview(null)
  }, [])

  // Dark mode enjoyer (secret): theme switches this session. Flashbang (secret): light theme chosen at night.
  const handleThemePreferenceChange = preference => {
    if (preference !== themePreference) {
      themeSwitches.current += 1
      recordEasterEgg('themeSwitches', themeSwitches.current)
      if (resolveThemeMode(preference) === 'light' && isLocalHourIn(SECRET_FLASHBANG_HOURS)) recordEasterEgg('flashbang')
    }
    saveThemePreference(preference)
    setThemePreference(preference)
    setThemeMode(resolveThemeMode(preference))
  }

  const [guidePreview, setGuidePreview] = useState(null)
  const [openGuide, setOpenGuide] = useState(null)
  const isolatedSave = game.devModeActive || game.sandboxActive
  const challengeUnlocks = useChallengeUnlocks(sessionEpoch, game.achievementBaseline.challengeIds ?? NO_CHALLENGES,
    getAvailableFactoryChallengeIds(game.state), !isolatedSave)
  const challengeNoticePending = challengeUnlocks.ids.length > 0
  const monetization = getMonetizationService()
  const guideContext = {
    capabilities: {
      rewardedAds: !isolatedSave && monetization.adsAvailable,
      store: !isolatedSave && monetization.iapAvailable,
      cloudSave: !game.onlineAuthoritative && !isolatedSave && CLOUD_SAVE_ENABLED,
    },
  }
  const guideEpoch = game.achievementBaseline.epoch
  const guidePage = currentPage
  const requestGuidePreview = id => setGuidePreview({ id, epoch: guideEpoch, page: guidePage })
  const preview = guidePreview?.epoch === guideEpoch && guidePreview.page === guidePage ? guidePreview : null
  const factoryChallenge = getActiveChallenge(game.state)
  const canAutoGuide = !showingFirstPing && !game.devModeActive && guidePage !== 'dev' &&
    !(factoryChallenge && guidePage === 'game')
  const guidePages = new Set([guidePage])
  if (secondary) guidePages.add(secondary)
  if (factoryChallenge) guidePages.delete('game')
  const hasPurged = getLifetimePurges(game.state) > 0 || game.state.era?.count > 0
  const queuedGuides = canAutoGuide ? getPendingGuides(game.state, guideContext).filter(def =>
    !(hasPurged && (def.id === 'factory' || def.id === 'purge')) &&
    !(game.state.era?.count > 0 && def.id === 'reboot')
  ) : []
  const pendingGuide = queuedGuides.find(def => guidePages.has(def.page) || (!factoryChallenge && def.layout === 'factoryChain' && guidePage === 'foundry'))
  const candidate = preview ? GUIDE_BY_ID[preview.id] : pendingGuide
  // A non-modal achievement toast must not delay the required Reboot guide.
  const guideBlocked = useGuideBlocker(Boolean(candidate), { ignoreAchievementToasts: candidate?.id === 'reboot' })
  const alreadyOpen = openGuide?.epoch === guideEpoch && openGuide?.page === guidePage
  const manualFeedback = game.state[MANUAL_FEEDBACK]
  const guideToOpen = !guideBlocked && !manualFeedback && !game.incompatibleSaveReason ? candidate : null
  const visibleGuide = alreadyOpen ? GUIDE_BY_ID[openGuide.id] : guideToOpen
  const factoryInversion = useFactoryInversion({
    visible: ACHIEVEMENTS_FEATURE.enabled && !game.restoringSandbox && !showingFirstPing &&
      !visibleGuide && !manualFeedback && !game.incompatibleSaveReason &&
      (currentPage === 'game' || secondary === 'game') &&
      !(game.state.purge?.count === 0 && isProductionFrozen(game.state)),
    earned: isAchievementEarned(game.state, 'upsideDownMonitor'),
    epoch: sessionEpoch,
    onEarn: () => recordEasterEgg('factoryUpsideDown'),
  })
  // A toast can delay a guide, but must not interrupt or restart one already open.
  useLayoutEffect(() => {
    if (!alreadyOpen && guideToOpen) {
      setOpenGuide({ id: guideToOpen.id, epoch: guideEpoch, page: guidePage, preview: Boolean(preview) })
    }
  }, [alreadyOpen, guideToOpen, guideEpoch, guidePage, preview])

  const isGuidePreview = alreadyOpen ? openGuide.preview : Boolean(preview)
  const acknowledgeGuide = () => {
    if (!isGuidePreview) {
      game.actions.markGuideSeen(visibleGuide.id)
      if (visibleGuide.layout === 'factoryChain' && currentPage !== 'game') navigate('game')
    }
    setOpenGuide(null)
    setGuidePreview(null)
  }

  // The first-run handoff uses a single normal purchase, never a grant or a preview mutation.
  const firstTier = TIER_DEFINITIONS[0]
  let factoryPurchase
  if (visibleGuide?.layout === 'factoryChain' && !isGuidePreview && !factoryChallenge) {
    const state = game.state
    const cost = getTierCost(firstTier, state.purchaseLevels?.[firstTier.id] ?? 1)
    const canBuy = isTierUnlocked(state)(firstTier) && !isProductionFrozen(state) &&
      getTierSpendableAmount(state, firstTier) >= cost
    factoryPurchase = {
      canBuy,
      cost: formatBitsInNearestUnit(cost),
      onBuy: () => {
        if (!canBuy) return
        game.actions.buySingleTierUnit(firstTier.id)
        acknowledgeGuide()
      },
    }
  }

  const renderPage = (id, primary, swipePreview = false) => {
    // A waiting toast or Sleep notice must not expose an unintroduced mechanic.
    // Keep the notice dismissible, and leave unrelated pages/simulation alone.
    const needsFullGuide = queuedGuides.some(def => def.presentation === 'full' && def.page === id)
    const factoryTitleAction = id === 'game' && !swipePreview && !needsFullGuide && factoryInversion.control ? {
      label: factoryInversion.flipped ? 'Restore Factory orientation'
        : factoryInversion.control === 'check' ? 'Check Factory orientation' : 'Flip Factory display',
      activate: factoryInversion.toggle,
    } : undefined
    let content
    if (id === 'game' && primary && !swipePreview && !isGuidePreview && visibleGuide?.id === 'factory') {
      // Keep the Foundry visible beneath the handoff. Its controls stay inert until the guide closes.
      content = <div inert>{renderPage('foundry', false)}</div>
    } else if (needsFullGuide && (id === 'game' || id === 'boosters')) {
      content = (
        <>
          {id === 'game' && primary && !swipePreview && (
            <OfflineProgressNotice
              capRaisable={isSleepModeCapRaisable(game.state)}
              claimOfflineAdReward={game.claimOfflineAdReward}
              dismissOfflineProgress={game.dismissOfflineProgress}
              offlineProgress={game.offlineProgress}
            />
          )}
          <GuideWaiting>
            <PageHeader title={id === 'game' ? 'Byte Factory' : 'Power'} />
            <p>Intro first, then you can get started.</p>
          </GuideWaiting>
        </>
      )
    } else switch (id) {
      case 'foundry':
        content = <ByteFoundryPage showMission={primary && !swipePreview} onIntroPingMount={primary && !swipePreview ? focusFoundryPing : undefined} onOpenFactory={() => navigate('game')} inlinePower={nativeFirmwareScreens} iPadLayout={iPad} showPower={false} onOpenPower={showBoosters && !swipePreview ? boostTierIndex => navigate('boosters', { boostTierIndex }) : undefined} focusNonce={swipePreview ? undefined : foundryFocusNonce} game={game} showOfflineProgress={primary && !swipePreview} tabletSinglePage={rail && iPadDetail && primary && !swipePreview} />
        break
      case 'info':
        content = <InfoPage focus={swipePreview ? null : manualFocus} game={game} tabletSinglePage={rail && iPadDetail && primary && !swipePreview} />
        break
      case 'boosters': {
        const PowerPage = nativeFirmwareScreens ? NativePowerPage : ComputePage
        content = <PowerPage
          key={primary && !swipePreview ? powerEntry?.nonce : undefined}
          game={game}
          requestedBoostTierIndex={primary && !swipePreview ? powerEntry?.tierIndex : undefined}
        />
        break
      }
      case 'compute':
        content = <ComputeFlopsPage game={game} tabletSinglePage={rail && iPadDetail && primary && !swipePreview} />
        break
      case 'hyperscale':
        content = <HyperscalePage game={game} rebootIntroPending={needsFullGuide} tabletSinglePage={rail && iPadDetail && primary && !swipePreview} />
        break
      case 'perks':
        content = <PerksPage onTabChange={showDev && !swipePreview && primary ? setDevFirmwareTab : undefined} game={game} fullScreens={nativeFirmwareScreens} ref={primary && !swipePreview ? pageTabs : undefined} tabletSinglePage={rail && iPadDetail && primary && !swipePreview} />
        break
      case 'challenges':
        content = <ChallengesPage game={game} />
        break
      case 'arena':
        content = <ArenaPage game={game} tabletSinglePage={rail && iPadDetail && primary && !swipePreview} />
        break
      case 'minute':
        content = <MinutePage game={game} onlineAccount={onlineAccount} onlineSession={onlineSession} allowBots={allowMinuteBots} eventHaptics={haptics.supported && haptics.events} onRoundChange={primary && !swipePreview ? setMinuteRoundActive : undefined} />
        break
      case 'milestones':
        content = <MilestonesPage game={game} onNavigate={swipePreview ? undefined : navigate} />
        break
      case 'stats':
        content = <StatsPage game={game} />
        break
      case 'achievements':
        // Keyed by the state epoch: a slot switch, import or reset starts fresh group defaults.
        content = <AchievementsPage game={game} key={guideEpoch} onOpenManual={openManualEntry} tabletSinglePage={rail && iPadDetail && primary && !swipePreview} />
        break
      case 'darkweb':
        content = <AchievementsPage darkWeb game={game} key={`darkweb:${guideEpoch}`} onOpenManual={openManualEntry} onOpenLeak={swipePreview ? undefined : recordDarkWebLeakOpened} />
        break
      case 'dev':
        content = showDev && DevModePage ? <DevModePage game={game} onGuidePreview={requestGuidePreview} tabletSinglePage={rail && iPadDetail && primary && !swipePreview} /> : null
        break
      case 'settings':
        content = (
          <SettingsPage onlineAccount={onlineAccount}
            iCloudSync={iCloudSync}
            achievementGestures={achievementGestures}
            onAchievementGestureChange={changeAchievementGesture}
            achievementNotificationSeconds={achievementNotificationSeconds}
            onAchievementNotificationSecondsChange={changeAchievementNotificationSeconds}
            game={game}
            gameHaptics={haptics}
            navSide={navSide}
            onNavSideChange={iPad ? changeNavSide : undefined}
            onReset={handleReset}
            onResetByteFoundry={handleResetByteFoundry}
            onRestartPurge={handleRestartPurge}
            onSandboxOpened={() => setPage('game')}
            onThemePreferenceChange={handleThemePreferenceChange}
            themePreference={themePreference}
            onThemeStyleChange={handleThemeStyleChange}
            themeStyle={themeStyle}
            themeEntitlements={entitlements}
            themePreview={themePreview}
            onThemePreviewChange={setThemePreview}
            tabletSinglePage={rail && iPadDetail && primary && !swipePreview}
          />
        )
        break
      default:
        content = <MainPage game={game} resetPreview={swipePreview} hasNotchBalances={showNotchBalances} onOpenHyperscale={!swipePreview && showHyperscale && isEraEligible(game.state) ? () => navigate('hyperscale') : undefined} factoryTitleAction={factoryTitleAction} showMission={primary && !swipePreview} showOfflineProgress={primary && !swipePreview} tabletSinglePage={rail && iPadDetail && primary && !swipePreview} />
    }

    const view = <Suspense fallback={null}>{content}{swipePreview && <span hidden data-swipe-preview-ready />}</Suspense>
    const paneView = primary ? (
      <NavGroupTabs
        group={compactGroup}
        titleIconAction={factoryTitleAction}
        help={needsFullGuide ? undefined : getPageHelp(id, game.state)}
        currentPage={id}
        onNavigate={navigate}
        wideProgress={rail && isProgressPage(id)}
        showDarkWeb={showDarkWeb}
      >
        {view}
      </NavGroupTabs>
    ) : view
    return <ScopedThemeProvider theme={id === 'darkweb' ? withDarkWebColors : keepTheme}>{paneView}</ScopedThemeProvider>
  }

  const navAttention = getNavAttentionDetails(game.state, game.onlineTimeMs)
  if (nativeFirmwareScreens) navAttention.foundry = mergeNavAttention({ ...navAttention, lakes: getLakeAttentionDetails(game.state) }, ['foundry', 'lakes'])

  return (
    <ThemeProvider mode={themeMode} themeStyle={appliedThemeStyle}>
      <GlobalStyle $darkWeb={currentPage === 'darkweb'} $iPhone={Capacitor.getPlatform() === 'ios' && !iPad}
        $foldSingle={foldSingle} $maskedHinge={maskedHinge} />
      {!game.restoringSandbox && <>
        {preludePending ? (
          <GuideSheet key="opening-prelude" guide={GUIDE_BY_ID[OPENING_PRELUDE_ID]} onAcknowledge={finishPrelude} />
        ) : showingFirstPing ? (
          <FirstPingStage>
            <FirstPingControls>
              <FirstPingResult role="status">{revealingFirstPing ? <><span>0 → 1 bit</span><small>Now fill it.</small></> : null}</FirstPingResult>
              <IntroPingButton ref={pingButton} aria-label="ping to generate a bit" aria-disabled={revealingFirstPing} type="button" onClick={firstPing}>
                👆 Ping
              </IntroPingButton>
            </FirstPingControls>
          </FirstPingStage>
        ) : <>
        {showNotchBalances && (
          <ScopedThemeProvider theme={currentPage === 'darkweb' ? withDarkWebColors : keepTheme}>
            <NotchCurrencies state={game.state} shoulders={notchShoulders} />
          </ScopedThemeProvider>
        )}
        <AppLayout
          key={game.sandboxActive ? 'sandbox' : 'player'}
          rail={rail}
          foldSingle={foldSingle}
          navClearance={navClearance}
          attention={navAttention}
          railSide={railSide}
          railInset={railInset}
          mirrored={iPad}
          primary={currentPage}
          swipeViews={compactGroup?.pages ?? (rail && isProgressPage(currentPage) && ACHIEVEMENTS_FEATURE.enabled
            ? progressViews(showDarkWeb) : undefined)}
          onSwipeView={navigate}
          swipeBlocked={Boolean(minuteRoundActive || visibleGuide || manualFeedback || game.incompatibleSaveReason)}
          centerPrimary={currentPage === 'foundry' && !mainGameUnlocked}
          secondary={minuteRoundActive ? null : secondary}
          renderPage={renderPage}
          factoryFlipped={factoryInversion.flipped}
          banner={game.sandboxActive && (
            <SandboxBar aria-label="Sandbox mode">
              <strong>Sandbox</strong>
              <Button disabled={sandboxExitPending} onClick={() => exitSandbox()} type="button" variant="primary">
                <ButtonContent>Exit Sandbox</ButtonContent>
              </Button>
              {(sandboxExitFailed || game.sandboxSaveError) && (
                <>
                  <span role="status">Could not keep your latest Sandbox progress.</span>
                  <Button disabled={sandboxExitPending} onClick={() => exitSandbox(true)} type="button" variant="ghost">
                    <ButtonContent>Exit and discard latest progress…</ButtonContent>
                  </Button>
                </>
              )}
            </SandboxBar>
          )}
          utilityNavigation={!rail && !minuteRoundActive && (
            <ScopedThemeProvider theme={currentPage === 'darkweb' ? withDarkWebColors : keepTheme}>
              <UtilityNav currentPage={currentPage} onNavigate={navigate} showDev={showDev} />
            </ScopedThemeProvider>
          )}
          navigation={!minuteRoundActive && (
            <ScopedThemeProvider theme={currentPage === 'darkweb' ? withDarkWebColors : keepTheme}>
              <AppNav
                onClearanceChange={setNavClearance}
                attention={navAttention}
                currentPage={compactGroupID ?? currentNavPage}
                darkWeb={currentPage === 'darkweb'}
                groups={compactGroups}
                onNavigate={selectNavPage}
                onUtilityNavigate={navigate}
                rail={rail}
                railSide={railSide}
                railLabels={railLabels}
                showBoosters={showBoosters}
                showComputeFlops={showComputeFlops}
                showHyperscale={showHyperscale}
                showDev={showDev}
                showPerks={showPerks}
                cycleFirmware={cycleFirmware}
                showChallenges={showChallenges}
                showArena={showArena}
                showMinute={showMinute}
                showTiers={showTiers}
                themeMode={themeMode}
              />
            </ScopedThemeProvider>
          )}
        />
        {visibleGuide && (
          <GuideSheet
            key={`${guideEpoch}:${visibleGuide.id}`}
            guide={getGuidePresentation(game.state, visibleGuide)}
            factoryPurchase={factoryPurchase}
            onAcknowledge={acknowledgeGuide}
          />
        )}
        <ManualGameFeedback event={manualFeedback} haptics={haptics.supported && haptics.events} />
        <ChallengeUnlockNotice
          ids={challengeUnlocks.ids}
          eligible={!visibleGuide && !manualFeedback && !factoryChallenge && !game.offlineProgress &&
            !game.incompatibleSaveReason && showChallenges}
          onDismiss={challengeUnlocks.dismiss}
          onOpen={() => { challengeUnlocks.dismiss(); navigate('challenges') }}
          bottomClearance={rail ? 'env(safe-area-inset-bottom)' : navClearance}
          reserveMeter={currentPage === 'game' || secondary === 'game'}
        />
        <DailyThought
          bottomClearance={rail ? 'env(safe-area-inset-bottom)' : navClearance}
          rail={rail}
          rightInset={iPad ? railInset : undefined}
          reserveMeter={currentPage === 'game' || secondary === 'game'}
          eligible={
            !challengeNoticePending && !isolatedSave && !candidate && !visibleGuide && !manualFeedback && !factoryChallenge &&
            returningThoughtSession && (intro.byteCreated || mainGameUnlocked) &&
            !game.incompatibleSaveReason && (currentPage === 'foundry' || currentPage === 'game')
          }
        />
        <WhatsNew
          hasPlayed={Boolean(game.state.intro?.byteCreated || mainGameUnlocked)}
          isolated={isolatedSave}
          eligible={
            !challengeNoticePending && !candidate && !visibleGuide && !manualFeedback && !factoryChallenge &&
            !game.incompatibleSaveReason && !game.offlineProgress
          }
        />
        {game.incompatibleSaveReason ? (
          <IncompatibleSaveNotice onDismiss={game.dismissIncompatibleSaveNotice} />
        ) : null}
        </>}
        {showDev && DevDock && !showingFirstPing && currentPage !== 'dev' && (
          <DevDock rightInset={rail && iPad ? railInset : undefined} bottomClearance={rail ? undefined : navClearance} page={currentPage} firmwareTab={devFirmwareTab} game={game}
            onBeforeSeed={showingFoundry && page !== 'foundry' ? () => setPage('foundry') : undefined}
            onOpenDevPage={() => navigate('dev')} />
        )}
        {settingsResetDialog}
        <AchievementToasts paused={preludePending || Boolean(visibleGuide)} gestures={achievementGestures} baseline={game.achievementBaseline} state={game.state} durationSeconds={achievementNotificationSeconds} />
      </>}
    </ThemeProvider>
  )
}

export default App
