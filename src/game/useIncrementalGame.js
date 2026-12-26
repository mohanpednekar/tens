import { getAvailableFactoryChallengeIds } from './challengeUi.js'
import { prepareICloudForLocalReplacement } from 'game/iCloudDeviceBackupState'
import { decodeOnlineGame, useCanonicalGameState } from './useCanonicalGameState'
import { createOnlineExperiments } from './onlineExperiments'
import { canStartOnlineSprint, reduceOnlineSprint } from './onlineSprint'
import { ONLINE_MAX_LIVE_WINDOW_MS } from 'services/onlineSaveProtocol'
import { hasPendingTapHaptic, skipTapHaptic } from 'components/ManualGameFeedback/haptics'
import { clearManualFeedback, clearTierBalanceFeedback, getManualProductionPause, MANUAL_FEEDBACK, TIER_BALANCE_FEEDBACK, withManualFeedback, withTierBalanceFeedback } from './manualFeedback.js'
import { markGuideSeen } from './guides.js'
import { recordMissionShown } from './missions.js'
import { saveFoundrySpeed, savePoolFoundrySpeed, isProductionFrozen } from './engine.js'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { finishHackathonRun, getWeekId, getWeekPoints, needsHackathonClock, playHackathonRun, recordHackathonTimeSync, startHackathonRun, tickHackathon } from './hackathon'
import { syncTime } from 'services/timeSync'
import { ensureArenaAccount, reportHackathon } from 'services/gameServices'
import { forfeitDailyRun, playDailyRun, repairDailyStreak, restartDailyRun, setDailyAutoPause, startDailyRun, syncDailyViewing } from './dailyChallenges'
import { addActivePlaySeconds, clearPurgeWait, withManualPurchaseMark, recordRapidClick, resetRapidClicks, withRapidClickBest, withManualLinkOpened, withEasterEggCounter, buyCacheWarm, buyAutobuyerJumpStart, buyPurgeDividend, buyFactoryTuning, buyScaleUpHeadStart, buyPlaytimeBonus, buyPrestigeSpeedBonus, buySleepModeCapUpgrade, getMaxOfflineSeconds, activateComputeBoost, applyLoginAutoBoost, applyOfflineProgress, recordSleepAbsence, AUTOBUYER_UNIT_BATCH, applyOfflineRewardBonus, buyAutobuyerIntervalUpgrade, buyAutomationIntervalUpgrade, buyTierTickspeedIntervalUpgrade, setAutoOverclockEnabled, setComputeAutoChargeEnabled, buyComputeFlopsTier, buyGlobalTickspeedMultiplier, buyHyperscaler, buyPrestigeDoublePp, buyTickspeedMultiplier, buyTierMaxLevels, buyTierQuantity, setAutoXpTickspeedEnabled, clearDiskBuildQueue, clearIntroCapacityUpgradeQueue, expediteDiskFill, combineIntroByte, convertIntroBitsToKilobytes, createInitialGameState, doubleDataLakeCapacity, enableAutoMergeClustersIntoNetwork, enableAutoMergeCloudsIntoDatacenter, enableAutoMergeCoresIntoNode, startComputeCharge, enableAutoMergeDatacentersIntoSupercomputer, enableAutoMergeFabricsIntoCloud, enableAutoMergeGridsIntoFabric, enableAutoMergeNetworksIntoGrid, enableAutoMergeNodesIntoCluster, enableAutoMergeSupercomputersIntoMegacomputer, enterChallenge, eraGame, exitChallenge, getOfflineEffectiveSeconds, getOfflineRewardBonusSeconds, isBuyMaxUnlocked, mergeComputeClustersIntoNetwork, mergeComputeCloudsIntoDatacenter, mergeComputeCoresIntoNode, mergeComputeDatacentersIntoSupercomputer, mergeComputeFabricsIntoCloud, mergeComputeGridsIntoFabric, mergeComputeNetworksIntoGrid, mergeComputeNodesIntoCluster, mergeComputeSupercomputersIntoMegacomputer, normalizePoolMemoryCapacity, overclockGame, pickIntroCapacityMilestone, queueIntroSpeedUpgrade, unlockNextDiskSizeByFoundryReset, pinMuseumEntry, purgeGame, provisionDisk, installStarterDisk, queueDiskBuild, repeatPurchaseMax, reclaimComputeBoost, forfeitComputeBoost, resetByteFoundry, restartPurge, restageManually, flushStoragePool, setAutobuyerEnabled, setAutoGlobalTickspeedEnabled, setAutoPurgeEnabled, setAutoScaleUpEnabled, setDefaultComputeBoostType, setComputeAutoBoostEnabled, setComputeFlopsAutobuyerEnabled, setTierTickspeedAutobuyerEnabled, scaleUpGame, stackComputeBoost, startComputeCloudsMerge, startComputeClustersMerge, startComputeCoresMerge, startComputeDatacentersMerge, startComputeFabricsMerge, startComputeGridsMerge, startComputeNetworksMerge, startComputeNodesMerge, startComputeSupercomputersMerge, startDataLakeAutoConvert, tapIntroBit, tapPoolBuffer, tickGame, unpinMuseumEntry, setAutoPurgeSetting, buyEonUpgrade, buyAutoHyperscaler, setAutoHyperscalerEnabled } from './engine.js'
import { autobuyerBatchFor, BACKGROUND_TICK_GAP_THRESHOLD_SECONDS, BUY_QUANTITY, catchUpTrials, prepareLoadedTrialClock, computeInitialGame, computeOfflineCatchUp, computeSandboxCatchUp } from './gameSession'
import { DEV_MODE_ENABLED, IAP_ENABLED, IS_NATIVE_BUILD, MULTIPLAYER_PLATFORM_SUPPORTED, SANDBOX_ENABLED } from 'services/config'
import { getMonetizationService } from 'services/monetization'
import { webAdPauseState } from 'services/monetization/webAdPause'
import { canonicalSandboxStore, onlineSandboxSupported, clearSandboxSession, loadSandbox, readSandboxSession, SANDBOX_RETURN_WINDOW_MS, saveSandbox, writeSandboxSession } from './sandboxStorage'
import { HACKATHON_FEATURE, MONEY_ID, OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS, OPS_SAMPLE_CAP, OPS_SAMPLE_INTERVAL_MS, TICK_RATE_MS } from './layers'
import { applyDevGameStateJson, parseDevGameStateJson, importICloudSaveJson, importSaveJson, parseImportedGame, serializeSaveForExport, loadBuyMaxPreference, saveBuyMaxPreference, loadBuyUnitPreference, saveBuyUnitPreference, clearAllSaveProgress, clearDevGameState, clearGameState, clearSaveSlot, completeDummySupporterPurchase, discardIncompatibleActiveSaveIfNeeded, getActiveSlotId, hasSupporterAccess, isDevModeActive, isDevSupporterUnlocked, noteSleepBegan, takeSleepBegan, listSaveSlots, loadGameState, loadLastSaveTimestamp, loadSavesMeta, redeemSupporterUnlockCode, renameSaveSlot, saveGameState, setActiveSaveSlot, setDevModeActive } from './storage'

// How often the Hackathon clock retries its first host sync of a session (offline, or the host unreachable).
const HOST_SYNC_RETRY_MS = 60000
// A device-clock change larger than this between two ticks (against the monotonic clock) forces a fresh host sync.
const CLOCK_JUMP_MS = 5000
// Game-center reports that failed retry this often, at most this many times in a row (then on the next change).
const GAME_SERVICES_RETRY_MS = 60000
const GAME_SERVICES_MAX_RETRIES = 10

  export const useIncrementalGame = ({ onlineSession = null, onlineView = null } = {}) => {
    const onlineAuthoritative = Boolean(onlineSession)
    // Computed once — the lazy initializer only ever runs on mount — and read into two more
    // useStates below rather than one combined state, since actions.* only ever needs to touch
    // `state`, not the one-shot offlineProgress summary.
    const [initial] = useState(() => {
      if (!onlineAuthoritative) return computeInitialGame()
      const state = decodeOnlineGame(onlineView?.confirmed?.progress)
      return { state, offlineProgress: null, incompatibleSaveReason: null,
        baselineEarned: state.achievements?.earned ?? {}, baselineChallengeIds: getAvailableFactoryChallengeIds(state) }
    })
    const canonical = useCanonicalGameState({ initialState: initial.state, session: onlineSession, view: onlineView })
    const { state: canonicalState, dispatch: dispatchMain, tick: dispatchTick, setCanonicalBuyUnitMode, resetConfirmed } = canonical
    const onlineSandboxAvailable = SANDBOX_ENABLED && onlineAuthoritative && onlineSandboxSupported()
    const [experiments] = useState(() => onlineAuthoritative ? createOnlineExperiments({
      session: onlineSession, storage: localStorage, devEnabled: DEV_MODE_ENABLED,
      sandboxStore: onlineSandboxAvailable ? canonicalSandboxStore : null,
      ready: () => navigator.onLine !== false && document.visibilityState === 'visible',
      encode: serializeSaveForExport,
      decode: raw => {
        const result = parseImportedGame(raw, { devBuild: true })
        return result.ok ? result.state : null
      },
      fresh: createInitialGameState,
    }) : null)
    const [experimentView, setExperimentView] = useState(() => experiments?.view())
    useEffect(() => {
      if (!experiments) return
      const update = () => setExperimentView(experiments.view())
      const unsubscribe = experiments.subscribe(update)
      const stop = onlineSession.subscribe(() => experiments.sync())
      update()
      return () => { unsubscribe(); stop() }
    }, [experiments, onlineSession])
    const experimentGeneration = experimentView?.generation
    const inOnlineDev = experimentView?.mode === 'dev'
    const inOnlineSandbox = experimentView?.mode === 'sandbox'
    const inOnlineExperiment = inOnlineDev || inOnlineSandbox
    const state = inOnlineExperiment ? experimentView.state : canonicalState
    const setState = useCallback(reducer => {
      if (!experiments) return dispatchMain(reducer)
      if (inOnlineExperiment) return experiments.dispatch(experimentGeneration, reducer).ok
      return experiments.validMain(experimentGeneration) && dispatchMain(reducer)
    }, [dispatchMain, experiments, inOnlineExperiment, experimentGeneration])
    const viewedTrialRef = useRef(null)
    const trialPageHiddenRef = useRef(false)
    const getViewedTrial = useCallback(() =>
      !trialPageHiddenRef.current && document.visibilityState === 'visible' ? viewedTrialRef.current : null, [])
    const confirmedOnlineTime = () => {
      const active = onlineSession?.view()
      return active?.status === 'ready' ? active.liveWindow.observedMs : null
    }
    const canonicalSprint = intent => {
      const now = confirmedOnlineTime()
      if (now === null) return false
      if (['start', 'restart'].includes(intent.type) &&
          !canStartOnlineSprint(intent.formatId, now, intent.expectedPeriod)) return false
      return setState(reduceOnlineSprint(intent, now))
    }
    const setTrialViewing = useCallback((formatId, viewing) => {
      if (experiments && experiments.view().generation !== experimentGeneration) return
      if (!viewing && viewedTrialRef.current !== formatId) return
      viewedTrialRef.current = viewing ? formatId : null
      if (onlineAuthoritative) {
        // The view is device-local; the pause/resume clock is canonical.
        const now = confirmedOnlineTime()
        if (now !== null) setState(reduceOnlineSprint({ type: 'view', viewed: getViewedTrial() }, now))
        // A view mounted while a start is settling is picked up by the next heartbeat.
      } else setState(syncDailyViewing(getViewedTrial(), Date.now()))
    }, [getViewedTrial, setState, experiments, experimentGeneration])
    const [offlineProgress, setOfflineProgress] = useState(initial.offlineProgress)
    const [incompatibleSaveReason, setIncompatibleSaveReason] = useState(initial.incompatibleSaveReason)
    const [savesMeta, setSavesMeta] = useState(() => onlineAuthoritative
      ? { activeSlotId: onlineView?.confirmed?.slotId, slots: [], supporterUnlocked: false }
      : loadSavesMeta())
    const [saveSlots, setSaveSlots] = useState(() => onlineAuthoritative ? [] : listSaveSlots())
    // Dev Mode (see pages/DevModePage) — whether the app is currently reading/writing the separate
    // dev save instead of the real active player slot. Its own entry point is gated behind
    // DEV_MODE_ENABLED, so this stays inert (and unreachable) in public builds.
    const [legacyDevModeActive, setDevModeActiveState] = useState(() => !onlineAuthoritative && isDevModeActive())
    const devModeActive = inOnlineDev || legacyDevModeActive
    const [devSupporterUnlocked, setDevSupporterUnlocked] = useState(() => !onlineAuthoritative && isDevSupporterUnlocked())
    const [sandboxId, setSandboxId] = useState(null)
    const [returnSession] = useState(() => {
      if (!SANDBOX_ENABLED || onlineAuthoritative) return null
      const session = readSandboxSession()
      return session && !isDevModeActive() && Date.now() - session.lastSeenAt <= SANDBOX_RETURN_WINDOW_MS ? session : null
    })
    const [restoringSandbox, setRestoringSandbox] = useState(Boolean(returnSession))
    const [sandboxReturnExpired, setSandboxReturnExpired] = useState(false)
    const lastSandboxSeenAt = useRef(0)
    const sandboxIdRef = useRef(null)
    const sandboxTransition = useRef(false)
    const backgroundGame = useRef(null)
    const lastSandboxWriteAt = useRef(0)
    const sandboxActive = inOnlineSandbox || sandboxId !== null
    // Host clock offset from this session's last successful time sync (null until one succeeds; see the Hackathon tick).
    const hostOffsetRef = useRef(null)
    const [hostSynced, setHostSynced] = useState(false)
    const hostSyncPending = useRef(false)
    const lastHostSyncAt = useRef(-Infinity)
    const lastClockSample = useRef(null)
    // Which save a pending async action belongs to: the active slot (or Dev Mode's), any Sandbox fork, and a counter
    // bumped by every wholesale state replacement (reset, slot/Dev/Sandbox switch, import, cloud apply).
    const saveGeneration = useRef(0)
    const replaceState = next => {
      saveGeneration.current += 1
      setState(clearTierBalanceFeedback(clearManualFeedback(next)))
    }
    const getSaveIdentity = () => onlineAuthoritative
      ? `online:${onlineSession.view().confirmed?.slotId}:${onlineSession.view().confirmed?.writerEpoch}`
      : `${getActiveSlotId()}|${sandboxIdRef.current ?? ''}|${sandboxTransition.current}|${saveGeneration.current}`
    const supporterUnlocked = onlineAuthoritative ? false : import.meta.env.DEV && devModeActive
      ? devSupporterUnlocked
      : hasSupporterAccess(savesMeta)
    // In-session Ops dashboard samples — not persisted; meta QoL sparkline only.
    const [opsSamples, setOpsSamples] = useState([])
    // AchievementToasts baseline: `earned` before any catch-up for the loaded save; `epoch` bumps on every
    // wholesale state replacement (slot switch, import, reset, Dev Mode) so the toasts rebaseline explicitly.
    const [achievementBaseline, setAchievementBaseline] = useState(() => ({ epoch: 0, earned: initial.baselineEarned, challengeIds: initial.baselineChallengeIds }))
    const rebaseAchievements = useCallback((loadedState, baseline = null) => {
      setAchievementBaseline(b => ({ epoch: b.epoch + 1, earned: baseline?.baselineEarned ?? loadedState?.achievements?.earned ?? {},
        challengeIds: baseline?.baselineChallengeIds ?? getAvailableFactoryChallengeIds(loadedState) }))
    }, [])

    // Mirrors `state` for the tick-loop effect below to read without depending on `state` itself —
    // depending on it would tear down and recreate the interval/listener (and, worse, reset the
    // gap-detection clock) on every single tick.
    const stateRef = useRef(state)
    useEffect(() => { stateRef.current = state }, [state])
    const previousOnlineEpoch = useRef(onlineView?.confirmed?.writerEpoch)
    useEffect(() => {
      const epoch = onlineView?.confirmed?.writerEpoch
      if (!onlineAuthoritative || epoch == null || epoch === previousOnlineEpoch.current) return
      previousOnlineEpoch.current = epoch
      rebaseAchievements(state)
      setOpsSamples([])
    }, [onlineAuthoritative, onlineView?.confirmed?.writerEpoch, state, rebaseAchievements])
    const rapidClicksRef = useRef(resetRapidClicks())
    const previousExperimentGeneration = useRef(experimentGeneration)
    useEffect(() => {
      if (!experiments || previousExperimentGeneration.current === experimentGeneration) return
      previousExperimentGeneration.current = experimentGeneration
      viewedTrialRef.current = null
      rapidClicksRef.current = resetRapidClicks()
      rebaseAchievements(state)
      setOfflineProgress(null)
      setOpsSamples([])
    }, [experimentGeneration, experiments, state, rebaseAchievements])

    const refreshSavesUi = useCallback(() => {
      if (onlineAuthoritative) return
      setSavesMeta(loadSavesMeta())
      setSaveSlots(onlineAuthoritative ? [] : listSaveSlots())
    }, [])

    const manualAction = useCallback((id, action) => {
      skipTapHaptic()
      const at = performance.now()
      const visible = document.visibilityState === 'visible'
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true
      setState(withManualFeedback(id, action, { at, visible, reducedMotion }))
    }, [setState])

    // Read Buy controls through refs so each mode uses its own settings without rebuilding actions.
    const [buyMaxMode, setBuyMaxModeState] = useState(loadBuyMaxPreference)
    const buyMaxModeRef = useRef(buyMaxMode)
    const mainBuyMaxRef = useRef(buyMaxMode)
    const setBuyMaxMode = useCallback(enabled => {
      if (inOnlineSandbox) { experiments.setSandboxPreference(experimentGeneration, 'buyMaxMode', enabled); return }
      if (experiments && (inOnlineExperiment ? !experiments.validExperiment(experimentGeneration) : !experiments.validMain(experimentGeneration))) return
      buyMaxModeRef.current = Boolean(enabled)
      if (!inOnlineExperiment && !sandboxIdRef.current) {
        mainBuyMaxRef.current = Boolean(enabled)
        saveBuyMaxPreference(Boolean(enabled))
      }
      setBuyMaxModeState(Boolean(enabled))
    }, [experiments, inOnlineExperiment, inOnlineSandbox, experimentGeneration])

    // Unit mode makes a manual Factory tier Buy exactly one unit and takes precedence over Buy max.
    const [buyUnitMode, setBuyUnitModeState] = useState(() => onlineAuthoritative
      ? Boolean(onlineView?.confirmed?.buyUnitMode) : loadBuyUnitPreference())
    const buyUnitModeRef = useRef(buyUnitMode)
    useEffect(() => {
      if (!onlineAuthoritative || !onlineView?.confirmed || inOnlineExperiment) return
      const value = onlineView.confirmed.buyUnitMode
      buyUnitModeRef.current = value
      setBuyUnitModeState(value)
    }, [onlineAuthoritative, onlineView?.confirmed?.buyUnitMode, inOnlineExperiment])
    useEffect(() => {
      if (!experiments) return
      buyMaxModeRef.current = inOnlineSandbox ? experimentView.preferences?.buyMaxMode ?? false : inOnlineExperiment ? false : mainBuyMaxRef.current
      setBuyMaxModeState(buyMaxModeRef.current)
      if (inOnlineExperiment) {
        buyUnitModeRef.current = inOnlineSandbox ? experimentView.preferences?.buyUnitMode ?? false : false
        setBuyUnitModeState(buyUnitModeRef.current)
      }
    }, [experiments, inOnlineExperiment, inOnlineSandbox, experimentView?.preferences?.buyMaxMode, experimentView?.preferences?.buyUnitMode])
    const setBuyUnitMode = useCallback(enabled => {
      if (inOnlineSandbox) {
        const chosenMode = enabled ? 2 : 1
        experiments.setSandboxPreference(experimentGeneration, 'buyUnitMode', enabled, previous => withEasterEggCounter(
          'buyModesTried', (previous.achievements?.counters?.buyModesTried ?? 0) | chosenMode)(previous))
        return
      }
      if (onlineAuthoritative && !inOnlineExperiment) {
        if (!experiments.validMain(experimentGeneration)) return
        const chosenMode = enabled ? 2 : 1
        setCanonicalBuyUnitMode(enabled, previous => withEasterEggCounter(
          'buyModesTried', (previous.achievements?.counters?.buyModesTried ?? 0) | chosenMode,
        )(previous))
        return
      }
      if (inOnlineExperiment && !experiments.validExperiment(experimentGeneration)) return
      buyUnitModeRef.current = Boolean(enabled)
      if (!inOnlineExperiment && !sandboxIdRef.current) saveBuyUnitPreference(Boolean(enabled))
      setBuyUnitModeState(Boolean(enabled))
      // Only an explicit choice counts, not loading a device preference or swapping game slots.
      const chosenMode = enabled ? 2 : 1
      setState(previous => withEasterEggCounter(
        'buyModesTried',
        (previous.achievements?.counters?.buyModesTried ?? 0) | chosenMode,
      )(previous))
    }, [setState, experiments, inOnlineExperiment, inOnlineSandbox, experimentGeneration, setCanonicalBuyUnitMode])

    useEffect(() => {
      if (!onlineSandboxAvailable || !experiments) return
      let live = true, checkedAt = -Infinity
      const check = async () => {
        if (!live || Date.now() - checkedAt < 300000 || onlineSession.view().status !== 'ready') return
        checkedAt = Date.now()
        const view = experiments.view()
        if (view.mode === 'main') {
          const recent = await experiments.restoreRecentSandbox(view.generation)
          if (recent.ok || !live || experiments.view().generation !== view.generation) return
          const result = await experiments.loadEntitledSandbox(view.generation)
          if (live && ['online_busy', 'save_changed'].includes(result.reason)) checkedAt = -Infinity
        } else if (view.mode === 'sandbox') await experiments.revalidateSandbox(view.generation)
      }
      void check()
      const timer = window.setInterval(check, 10000)
      return () => { live = false; window.clearInterval(timer) }
    }, [onlineSandboxAvailable, experiments, onlineSession, experimentGeneration])

    const currentBuyPreferences = useCallback(() => ({
      buyMaxMode: buyMaxModeRef.current,
      buyUnitMode: buyUnitModeRef.current,
    }), [])

    const persistBackgroundGame = useCallback((background, flush = false) => {
      if (!background.sandboxId) {
        saveGameState(background.state, background.slotId)
        return
      }
      if (!flush && (sandboxTransition.current ||
        (IS_NATIVE_BUILD && Date.now() - background.lastWriteAt < 1000))) return
      background.lastWriteAt = Date.now()
      void saveSandbox(background.slotId, background.sandboxId, background.state, background).catch(() => {})
    }, [])

    const tickBackgroundGame = useCallback((advance, summary) => {
      const background = backgroundGame.current
      if (!background) return
      const nextState = advance(background.state)
      if (nextState !== background.state) {
        background.state = nextState
        persistBackgroundGame(background)
      }
      if (summary) background.offlineProgress = summary
    }, [persistBackgroundGame])

    useEffect(() => {
      // Real wall-clock time of the most recently processed tick (live or catch-up), used to detect
      // a gap much larger than TICK_RATE_MS between two ticks — mobile browsers/PWA hosts routinely
      // throttle or fully suspend a backgrounded tab's setInterval timer without ever tearing the
      // page down, so the mount-time computeInitialGame check above (a one-shot effect that only
      // ever runs again on a real remount/page reload) silently misses that time entirely: the app
      // just resumes ticking forward from wherever it left off, with no catch-up and no notice. A
      // plain closure variable, not a ref, since it's only ever read/written from inside this same
      // effect's own callbacks.
      let lastTickRealTime = Date.now()
      let lastAd = webAdPauseState(lastTickRealTime)
      let deferredNonAdMs = 0
      let sleepBegan = null
      // Shared by the interval below and the visibilitychange listener. lastTickRealTime is stamped
      // only after the tick/catch-up work below actually finishes, not at entry — a large catch-up
      // replays applyOfflineProgress one simulated second at a time (up to MAX_OFFLINE_SECONDS worth),
      // which can itself take real wall-clock time to compute on a slow device; stamping at entry
      // would let that processing time be mistaken for a further background gap by whichever call
      // runs next, double-counting it. This is safe specifically because JS is single-threaded and
      // this function is fully synchronous — two calls to runTick can never overlap, so the next call
      // (whether from the interval or the visibilitychange listener) only ever starts after this one
      // has fully returned and already restamped lastTickRealTime, never mid-flight. (Because the
      // gap catch-up is a functional update, React may defer its replay to render when another
      // update is already queued — then a slow replay's own time can be counted once more as a
      // small extra gap; harmless, since that only happens for the short gap a queued claim implies.)
      const runTick = () => {
        const now = Date.now()
        if (onlineAuthoritative) {
          // The canonical startup acquisition is the ONLY offline catch-up.
          // Do not replay a local timer gap or an invisible/background session.
          if (document.visibilityState !== 'visible' || onlineSession.view().status !== 'ready' || navigator.onLine === false) {
            lastTickRealTime = now
            return
          }
          if (now - lastTickRealTime > 2000) {
            lastTickRealTime = now
            onlineSession.suspend()
            return
          }
          const lab = experiments.view()
          const isolated = lab.mode !== 'main'
          if (lab.mode === 'dev') experiments.dispatch(lab.generation, previous => {
            const elapsed = TICK_RATE_MS / 1000
            const mono = performance.now()
            const pause = getManualProductionPause(previous, mono, true)
            const next = tickGame(elapsed, autobuyerBatchFor(buyUnitModeRef.current), { isActivePlay: true, observeFoundryBuffers: true, productionPause: pause })(previous)
            const advanced = addActivePlaySeconds(elapsed)(next)
            return syncDailyViewing(getViewedTrial(), onlineSession.view().liveWindow.observedMs, { fromLastTick: true })(advanced)
          })
          if (onlineSandboxAvailable) {
            const observed = onlineSession.view().liveWindow.observedMs
            experiments.tickSandbox((previous, preferences, elapsedMs) => {
              const visible = lab.mode === 'sandbox'
              const elapsed = TICK_RATE_MS / 1000
              const mono = performance.now()
              let advanced = previous
              for (let ms = 0; ms < elapsedMs; ms += TICK_RATE_MS) {
                const before = advanced
                const pause = getManualProductionPause(before, mono, visible)
                const input = before[MANUAL_FEEDBACK]?.until <= mono ? clearManualFeedback(before) : before
                const next = tickGame(elapsed, autobuyerBatchFor(preferences.buyUnitMode),
                  { isActivePlay: visible, observeFoundryBuffers: visible, productionPause: pause })(input)
                advanced = visible ? addActivePlaySeconds(elapsed)(next) : next
                if (visible && !pause && !getViewedTrial()) advanced = withTierBalanceFeedback(before, advanced, mono)
              }
              return syncDailyViewing(visible ? getViewedTrial() : null, observed, { fromLastTick: true })(advanced)
            }, observed, TICK_RATE_MS, ONLINE_MAX_LIVE_WINDOW_MS)
          }
          dispatchTick((initial, elapsedMs, buyUnit, trustedThroughMs) => {
            const isolated = experiments.view().mode !== 'main'
            // Replay exactly the previously observed server interval using
            // the same bounded live steps as the ordinary engine. No local
            // wall time or repeated pending callback can advance the cursor.
            const elapsed = TICK_RATE_MS / 1000
            const mono = performance.now()
            let state = initial
            for (let ms = 0; ms < elapsedMs; ms += TICK_RATE_MS) {
              const prev = state
              const productionPause = getManualProductionPause(prev, mono, true)
              const input = prev[MANUAL_FEEDBACK]?.until <= mono ? clearManualFeedback(prev) : prev
              const next = tickGame(elapsed, autobuyerBatchFor(buyUnit), {
                isActivePlay: !isolated, observeFoundryBuffers: !isolated, productionPause,
              })(input)
              const advanced = isolated ? next : addActivePlaySeconds(elapsed)(next)
              state = isolated || productionPause || getViewedTrial() ? advanced : withTierBalanceFeedback(prev, advanced, mono)
            }
            const viewed = isolated ? null : getViewedTrial()
            const next = syncDailyViewing(viewed, trustedThroughMs, { fromLastTick: true })(state)
            const beforeRun = viewed && state.daily?.runs?.[viewed]
            const afterRun = viewed && next.daily?.runs?.[viewed]
            return beforeRun && afterRun && beforeRun.startedAt === afterRun.startedAt
              && trustedThroughMs - beforeRun.lastTickAt < 2000
              ? withTierBalanceFeedback(state, next, mono, false, beforeRun.game, afterRun.game,
                `sprint:${viewed}:${beforeRun.startedAt}`)
              : next
          })
          lastTickRealTime = now
          return
        }
        const ad = webAdPauseState(now)
        const crossedAd = ad.playing || ad.revision !== lastAd.revision || deferredNonAdMs > 0
        const effectiveGapMs = crossedAd
          ? Math.max(0, ad.activeMs - lastAd.activeMs) + deferredNonAdMs
          : now - lastTickRealTime
        lastAd = ad
        // Defer actual non-ad time while the provider is active; a long suspension
        // immediately after the ad is still genuine offline progress.
        if (ad.playing) {
          deferredNonAdMs = effectiveGapMs
          lastTickRealTime = now
          return
        }
        deferredNonAdMs = 0
        if (crossedAd && effectiveGapMs < TICK_RATE_MS) {
          lastTickRealTime = now
          return
        }
        const gapSeconds = effectiveGapMs / 1000
        if (sandboxIdRef.current && document.visibilityState === 'visible' &&
          effectiveGapMs > SANDBOX_RETURN_WINDOW_MS) {
          setSandboxReturnExpired(true)
        }

        if (gapSeconds > BACKGROUND_TICK_GAP_THRESHOLD_SECONDS) {
          // Functional update (not a value computed from stateRef.current): an update queued just
          // before this — e.g. claimOfflineAdReward as a rewarded video closes, right when the
          // resume fires visibilitychange — must not be overwritten by a catch-up of older state.
          // A short gap leaves any notice already showing in place.
          const autobuyerBatch = autobuyerBatchFor(buyUnitModeRef.current)
          const background = backgroundGame.current
          if (background) {
            const caughtUp = computeOfflineCatchUp(gapSeconds, background.state, autobuyerBatchFor(background.buyUnitMode))
            if (caughtUp) tickBackgroundGame(() => caughtUp.state, caughtUp.offlineProgress)
          }
          const capSeconds = getMaxOfflineSeconds(stateRef.current)
          const effectiveSeconds = getOfflineEffectiveSeconds(gapSeconds, capSeconds)
          if (effectiveSeconds > 0) {
            const viewed = getViewedTrial()
            // Coming back to a visible game after a background gap is a login: Auto Boost after the catch-up.
            const isLogin = document.visibilityState === 'visible'
            setState(prev => {
              const caughtUpState = applyOfflineProgress(gapSeconds, autobuyerBatch)(catchUpTrials(now, viewed)(prev))
              return isLogin ? applyLoginAutoBoost(caughtUpState) : caughtUpState
            })
            if (gapSeconds > OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS) {
              setOfflineProgress({ elapsedRealSeconds: gapSeconds, effectiveSeconds, capSeconds })
            }
            lastTickRealTime = Date.now()
            lastAd = webAdPauseState(lastTickRealTime)
            return
          }
        }

        // Hidden tabs still get ordinary ticks (browsers often keep firing at ~1 Hz, under the
        // 2s catch-up threshold) so production continues; only visible ticks count as active play.
        // Credit the real time since the last tick: browsers fire a hidden tab's timer about once a
        // second, so counting one TICK_RATE_MS per call would run the game at a tenth of its pace.
        const throttled = gapSeconds > (TICK_RATE_MS * 2) / 1000 && gapSeconds <= BACKGROUND_TICK_GAP_THRESHOLD_SECONDS
        const elapsed = throttled ? gapSeconds : TICK_RATE_MS / 1000
        const isActivePlay = document.visibilityState === 'visible' && !restoringSandbox
        if (gapSeconds <= BACKGROUND_TICK_GAP_THRESHOLD_SECONDS && backgroundGame.current) {
          const backgroundBatch = autobuyerBatchFor(backgroundGame.current.buyUnitMode)
          tickBackgroundGame(tickGame(elapsed, backgroundBatch, { isActivePlay: false }))
        }
        const mono = performance.now()
        const observeFactory = isActivePlay && !getViewedTrial() && !sandboxTransition.current
        setState(prev => {
          const productionPause = getManualProductionPause(prev, mono, isActivePlay)
          const input = prev[MANUAL_FEEDBACK]?.until <= mono ? clearManualFeedback(prev) : prev
          const next = tickGame(elapsed, autobuyerBatchFor(buyUnitModeRef.current), { isActivePlay, observeFoundryBuffers: true, productionPause })(input)
          const advanced = isActivePlay ? addActivePlaySeconds(elapsed)(next) : next
          return observeFactory && !productionPause
            ? withTierBalanceFeedback(prev, advanced, mono)
            : advanced
        })
        lastTickRealTime = Date.now()
        lastAd = webAdPauseState(lastTickRealTime)
      }

      const intervalId = window.setInterval(runTick, TICK_RATE_MS)

      // Fires immediately on resume (foregrounding the tab/app, unlocking the phone, switching back
      // from another app) rather than waiting for the interval's own next scheduled firing, which a
      // fully suspended timer may never reach on its own until some other event wakes the page.
      const pauseViewedTrial = () => {
        trialPageHiddenRef.current = true
        if (onlineAuthoritative) return
        const now = Date.now()
        if (!sandboxIdRef.current && sleepBegan === null) {
          sleepBegan = { slotId: getActiveSlotId(), at: now }
          noteSleepBegan(now, sleepBegan.slotId)
        }
        const stop = syncDailyViewing(null, now)
        setState(prev => stop(clearTierBalanceFeedback(clearManualFeedback(prev))))
      }
      const handleVisibilityChange = () => {
        if (onlineAuthoritative) {
          trialPageHiddenRef.current = document.visibilityState !== 'visible'
          lastTickRealTime = Date.now()
          return
        }
        if (document.visibilityState === 'visible') {
          trialPageHiddenRef.current = false
          if (!sandboxIdRef.current) {
            const slotId = getActiveSlotId()
            const start = takeSleepBegan(slotId) ?? (sleepBegan?.slotId === slotId ? sleepBegan.at : null)
            if (start !== null) setState(recordSleepAbsence((Date.now() - start) / 1000))
          }
          sleepBegan = null
          runTick()
          // Coming back to the game is a login, even when a hidden tab kept ticking and left no catch-up gap.
          // Queued after runTick's catch-up; a no-op when a Boost is already running.
          setState(applyLoginAutoBoost)
          setState(syncDailyViewing(getViewedTrial(), Date.now()))
        } else {
          pauseViewedTrial()
          setState(clearPurgeWait)
          if (backgroundGame.current?.sandboxId && !sandboxTransition.current) {
            persistBackgroundGame(backgroundGame.current, true)
          }
        }
      }
      const handlePageShow = event => {
        if (event.persisted && document.visibilityState === 'visible') handleVisibilityChange()
      }
      document.addEventListener('visibilitychange', handleVisibilityChange)
      window.addEventListener('pagehide', pauseViewedTrial)
      window.addEventListener('pageshow', handlePageShow)

      return () => {
        window.clearInterval(intervalId)
        document.removeEventListener('visibilitychange', handleVisibilityChange)
        window.removeEventListener('pagehide', pauseViewedTrial)
        window.removeEventListener('pageshow', handlePageShow)
      }
    }, [getViewedTrial, persistBackgroundGame, restoringSandbox, tickBackgroundGame, onlineAuthoritative, onlineSession, dispatchTick, experiments, setState, onlineSandboxAvailable])

    // Daily challenge runs advance by wall-clock time (their own lastTickAt), so one slow interval also
    // covers backgrounded gaps. A no-op (same state reference) while no run is active.
    useEffect(() => {
      // Sprints and competitive settlement still need their trusted online
      // clock/reward event integration. Fail closed in this dormant mode.
      if (onlineAuthoritative) return undefined
      const id = window.setInterval(() => {
        const now = Date.now()
        // The Hackathon's clock (join, active problem run, weekly settlement) runs beside the Sprints', on host time,
        // and only once this session has synced: its day and week markers never move back, so a device clock that
        // is ahead must not drive them. Until then (or while offline) it waits; a run catches up on the next tick.
        // A device-clock change (wall time drifting from the monotonic clock) drops the offset and re-syncs.
        const mono = performance.now()
        const last = lastClockSample.current
        lastClockSample.current = { now, mono }
        if (last && Math.abs((now - last.now) - (mono - last.mono)) > CLOCK_JUMP_MS) {
          hostOffsetRef.current = null
          lastHostSyncAt.current = -Infinity
          setHostSynced(false)
        }
        const offset = hostOffsetRef.current
        const hackathon = !MULTIPLAYER_PLATFORM_SUPPORTED || !HACKATHON_FEATURE.enabled || offset === null ? state => state : tickHackathon(now + offset)
        tickBackgroundGame(state => hackathon(syncDailyViewing(null, now, { fromLastTick: true })(state)))
        const viewed = getViewedTrial()
        setState(state => {
          const next = hackathon(syncDailyViewing(viewed, now, { fromLastTick: true })(state))
          const beforeRun = viewed && state.daily?.runs?.[viewed]
          const afterRun = viewed && next.daily?.runs?.[viewed]
          return beforeRun && afterRun && beforeRun.startedAt === afterRun.startedAt
            && now - beforeRun.lastTickAt < 2000
            ? withTierBalanceFeedback(state, next, mono, false, beforeRun.game, afterRun.game, `sprint:${viewed}:${beforeRun.startedAt}`)
            : next
        })
        if (MULTIPLAYER_PLATFORM_SUPPORTED && HACKATHON_FEATURE.enabled && offset === null && !hostSyncPending.current && now - lastHostSyncAt.current >= HOST_SYNC_RETRY_MS
          && (needsHackathonClock(stateRef.current) || (backgroundGame.current && needsHackathonClock(backgroundGame.current.state)))) {
          hostSyncPending.current = true
          lastHostSyncAt.current = now
          void syncTime().then(sync => {
            hostSyncPending.current = false
            if (!sync.ok) return
            hostOffsetRef.current = sync.offsetMs
            setHostSynced(true)
          })
        }
      }, 1000)
      return () => window.clearInterval(id)
    }, [getViewedTrial, tickBackgroundGame, onlineAuthoritative])

    // Hackathon results on the platform’s own native board (display only; a no-op unless GAME_SERVICES_ENABLED): the current
    // week's points and the level, from a real player slot only (never Sandbox or Dev Mode), on host time.
    const hackathonProblems = state.hackathon?.problems
    const hackathonLevel = state.hackathon?.level
    // A failed submission (sign-in or network) retries every GAME_SERVICES_RETRY_MS, up to GAME_SERVICES_MAX_RETRIES in a
    // row, so a week's last score still lands without another attempt.
    const hackathonJoined = state.hackathon?.joinedAt != null
    const [reportRetry, setReportRetry] = useState(0)
    const reportFailures = useRef(0)
    useEffect(() => {
      if (onlineAuthoritative || !MULTIPLAYER_PLATFORM_SUPPORTED || !HACKATHON_FEATURE.enabled || !hostSynced || !hackathonJoined || sandboxId || devModeActive || hostOffsetRef.current === null) return undefined
      const weekId = getWeekId(Date.now() + hostOffsetRef.current)
      let cancelled = false
      let retryTimer = null
      void reportHackathon({ weekId, weekPoints: getWeekPoints(stateRef.current, weekId), level: hackathonLevel }).then(result => {
        if (cancelled) return
        if (!Object.values(result ?? {}).includes('failed')) {
          reportFailures.current = 0
          return
        }
        reportFailures.current += 1
        if (reportFailures.current <= GAME_SERVICES_MAX_RETRIES) retryTimer = window.setTimeout(() => setReportRetry(n => n + 1), GAME_SERVICES_RETRY_MS)
      })
      return () => {
        cancelled = true
        if (retryTimer !== null) window.clearTimeout(retryTimer)
      }
    }, [devModeActive, hackathonJoined, hackathonLevel, hackathonProblems, hostSynced, reportRetry, sandboxId])

    // Persist to localStorage whenever state changes
    useEffect(() => {
      if (onlineAuthoritative || sandboxId !== sandboxIdRef.current) return
      if (!sandboxId) {
        saveGameState(state, devModeActive ? undefined : savesMeta.activeSlotId)
        return
      }
      if (sandboxTransition.current) return
      if (IS_NATIVE_BUILD && Date.now() - lastSandboxWriteAt.current < 1000) return
      lastSandboxWriteAt.current = Date.now()
      void saveSandbox(backgroundGame.current.slotId, sandboxId, state, currentBuyPreferences()).catch(() => {})
    }, [buyMaxMode, buyUnitMode, currentBuyPreferences, devModeActive, sandboxId, savesMeta.activeSlotId, state, onlineAuthoritative])

    useEffect(() => {
      if (!sandboxId) return undefined
      const markSeen = () => {
        if (sandboxIdRef.current !== sandboxId) return
        const now = Date.now()
        lastSandboxSeenAt.current = now
        writeSandboxSession({ slotId: backgroundGame.current.slotId, sandboxId, lastSeenAt: now })
      }
      let hidden = document.visibilityState === 'hidden'
      const onHide = () => {
        if (hidden || sandboxIdRef.current !== sandboxId || sandboxTransition.current) return
        hidden = true
        markSeen()
        if (IS_NATIVE_BUILD) void saveSandbox(backgroundGame.current.slotId, sandboxId, stateRef.current, currentBuyPreferences()).catch(() => {})
      }
      const onVisibility = () => {
        if (document.visibilityState === 'hidden') {
          onHide()
        } else if (Date.now() - lastSandboxSeenAt.current > SANDBOX_RETURN_WINDOW_MS) {
          setSandboxReturnExpired(true)
        } else {
          hidden = false
          markSeen()
        }
      }
      const heartbeat = window.setInterval(() => {
        if (!hidden && document.visibilityState === 'visible' && !sandboxTransition.current) markSeen()
      }, 1000)
      const onPageShow = event => {
        if (event.persisted && document.visibilityState === 'visible') onVisibility()
      }
      document.addEventListener('visibilitychange', onVisibility)
      window.addEventListener('pagehide', onHide)
      window.addEventListener('pageshow', onPageShow)
      return () => {
        window.clearInterval(heartbeat)
        document.removeEventListener('visibilitychange', onVisibility)
        window.removeEventListener('pagehide', onHide)
        window.removeEventListener('pageshow', onPageShow)
      }
    }, [currentBuyPreferences, sandboxId])

    // Ops sparkline sampling — only while Supporter is unlocked (avoids useless work for free).
    useEffect(() => {
      if (!supporterUnlocked) {
        setOpsSamples([])
        return undefined
      }
      const sample = () => {
        const s = stateRef.current
        setOpsSamples(prev => {
          const next = [
            ...prev,
            {
              t: Date.now(),
              money: s.resources?.[MONEY_ID] ?? 0,
              prestigePoints: s.purge?.points ?? 0,
            },
          ]
          return next.length > OPS_SAMPLE_CAP ? next.slice(next.length - OPS_SAMPLE_CAP) : next
        })
      }
      sample()
      const id = window.setInterval(sample, OPS_SAMPLE_INTERVAL_MS)
      return () => window.clearInterval(id)
    }, [supporterUnlocked, savesMeta.activeSlotId, devModeActive, sandboxId])

    // Click-fast achievement: App.jsx reports every real click on a button here (any screen); autobuyers never click, so
    // they cannot count. `key` identifies the button; a different key restarts the run.
    const recordButtonClick = useCallback(key => {
      // Not during the first-cycle Foundry gate: tapping there must not earn (and so reveal) a Factory-layer achievement.
      if (experiments && experiments.view().generation !== experimentGeneration) return
      if (!stateRef.current.intro?.mainGameUnlocked) return
      const { rush, count } = recordRapidClick(rapidClicksRef.current, key, Date.now())
      rapidClicksRef.current = rush
      if (count > (stateRef.current.achievements?.counters?.maxRapidClicks ?? 0)) setState(withRapidClickBest(count))
    }, [setState, experiments, experimentGeneration])

    const actions = useMemo(() => {
      // Leveled manual purchases pick their Buy-max variant only while the mode is on AND unlocked
      // for the state being updated — the engine stays the source of truth for the unlock.
      const buyOneOrMax = (single, max) =>
        setState(prev => (buyMaxModeRef.current && isBuyMaxUnlocked(prev) ? max : single)(prev))
      const buyTierWithFeedback = (tierId, single = false) => {
        const at = performance.now()
        const visible = document.visibilityState === 'visible'
        const sharesTap = hasPendingTapHaptic()
        setState(prev => {
          const next = single || buyUnitModeRef.current
            ? withManualPurchaseMark(buyTierQuantity(tierId, 1), tierId, single ? undefined : AUTOBUYER_UNIT_BATCH)(prev)
            : withManualPurchaseMark(
              buyMaxModeRef.current && isBuyMaxUnlocked(prev) ? buyTierMaxLevels(tierId) : buyTierQuantity(tierId, BUY_QUANTITY),
              tierId,
            )(prev)
          return visible ? withTierBalanceFeedback(prev, next, at, sharesTap) : next
        })
      }
      return {
      recordButtonClick,
      openManualLink: () => setState(withManualLinkOpened),
      recordEasterEgg: (key, value = 1) => setState(withEasterEggCounter(key, value)),
      recordTitleDescriptionOpened: () => setState(withEasterEggCounter('titleDescriptionOpened')),
      markGuideSeen: id => setState(markGuideSeen(id)),
      recordMissionShown: id => setState(recordMissionShown(id)),
      buyTierQuantity: tierId => buyTierWithFeedback(tierId),
      buySingleTierUnit: tierId => buyTierWithFeedback(tierId, true),
      buyTickspeedMultiplier: tierId => buyOneOrMax(buyTickspeedMultiplier(tierId), repeatPurchaseMax(buyTickspeedMultiplier(tierId))),
      buyAutobuyerIntervalUpgrade: tierId => setState(buyAutobuyerIntervalUpgrade(tierId)),
      buyAutomationIntervalUpgrade: key => setState(buyAutomationIntervalUpgrade(key)),
      buyTierTickspeedIntervalUpgrade: tierId => setState(buyTierTickspeedIntervalUpgrade(tierId)),
      setAutoOverclockEnabled: enabled => setState(setAutoOverclockEnabled(enabled)),
      startComputeCharge: boundaryIndex => setState(startComputeCharge(boundaryIndex)),
      setComputeAutoChargeEnabled: enabled => setState(setComputeAutoChargeEnabled(enabled)),
      buyGlobalTickspeedMultiplier: () => buyOneOrMax(buyGlobalTickspeedMultiplier, repeatPurchaseMax(buyGlobalTickspeedMultiplier)),
      buyPlaytimeBonus: () => setState(buyPlaytimeBonus),
      buyCacheWarm: () => setState(buyCacheWarm),
      buyAutobuyerJumpStart: () => setState(buyAutobuyerJumpStart),
      buyScaleUpHeadStart: () => buyOneOrMax(buyScaleUpHeadStart, repeatPurchaseMax(buyScaleUpHeadStart)),
      buyFactoryTuning: key => {
        const buy = buyFactoryTuning(key)
        buyOneOrMax(buy, repeatPurchaseMax(buy))
      },
      buyPurgeDividend: () => buyOneOrMax(buyPurgeDividend, repeatPurchaseMax(buyPurgeDividend)),
      buySleepModeCapUpgrade: () => buyOneOrMax(buySleepModeCapUpgrade, repeatPurchaseMax(buySleepModeCapUpgrade)),
      buyPrestigeSpeedBonus: () => setState(buyPrestigeSpeedBonus),
      buyPrestigeDoublePp: () => buyOneOrMax(buyPrestigeDoublePp, repeatPurchaseMax(buyPrestigeDoublePp)),
      buyComputeFlopsTier: flopId => buyOneOrMax(buyComputeFlopsTier(flopId), repeatPurchaseMax(buyComputeFlopsTier(flopId))),
      buyHyperscaler: () => setState(buyHyperscaler),
      setAutoPurgeSetting: (key, value) => setState(setAutoPurgeSetting(key, value)),
      buyEonUpgrade: upgradeId => setState(buyEonUpgrade(upgradeId)),
      buyAutoHyperscaler: () => setState(buyAutoHyperscaler),
      setAutoHyperscalerEnabled: enabled => setState(setAutoHyperscalerEnabled(enabled)),
      eraAscend: () => manualAction('reboot', eraGame),
      enterChallenge: id => setState(enterChallenge(id)),
      exitChallenge: () => setState(exitChallenge),
      purge: () => manualAction('purge', purgeGame),
      dailyStart: (formatId, setup) => onlineAuthoritative
        ? canonicalSprint({ type: 'start', formatId, expectedPeriod: setup?.period, automations: setup?.automations, viewed: formatId })
        : setState(startDailyRun(formatId, Date.now(), setup)),
      setTrialViewing,
      setTrialAutoPause: (formatId, enabled) => onlineAuthoritative
        ? canonicalSprint({ type: 'autoPause', formatId, enabled, viewed: getViewedTrial() })
        : setState(setDailyAutoPause(formatId, enabled, getViewedTrial(), Date.now())),
      dailyForfeit: formatId => onlineAuthoritative ? canonicalSprint({ type: 'forfeit', formatId }) : setState(forfeitDailyRun(formatId)),
      dailyRestart: (formatId, expectedPeriod) => onlineAuthoritative
        ? canonicalSprint({ type: 'restart', formatId, expectedPeriod })
        : setState(restartDailyRun(formatId, Date.now())),
      dailyPlay: (formatId, actionName, arg) => {
        const now = onlineAuthoritative ? confirmedOnlineTime() : Date.now()
        if (now === null) return false
        const at = performance.now()
        const observed = getViewedTrial() === formatId && actionName === 'buyTier'
        const sharesTap = hasPendingTapHaptic()
        setState(prev => {
          const next = onlineAuthoritative ? reduceOnlineSprint({ type: 'play', formatId, actionName, arg }, now)(prev) : playDailyRun(formatId, actionName, arg, now)(prev)
          const beforeRun = prev.daily?.runs?.[formatId]
          const afterRun = next.daily?.runs?.[formatId]
          return observed && beforeRun && afterRun && beforeRun.startedAt === afterRun.startedAt
            && now - beforeRun.lastTickAt < 2000
            ? withTierBalanceFeedback(prev, next, at, sharesTap, beforeRun.game, afterRun.game, `sprint:${formatId}:${beforeRun.startedAt}`)
            : next
        })
      },
      dailyRepair: () => onlineAuthoritative ? canonicalSprint({ type: 'repair' }) : setState(repairDailyStreak(Date.now())),
      // Every start (attempt or Practice) syncs with the game's host first; resolves to syncTime's result
      // (`{ ok: false, reason }` when the sync failed and nothing started).
      // The request stays with the save it came from: a slot, Sandbox or Dev Mode switch while syncing drops it.
      // Taking part needs the platform’s Game Center or Play Games account (`{ ok: false, reason: 'account_required' }` without one);
      // Only supported native platforms participate, including for testing and Practice.
      hackathonStart: async ({ practice = false } = {}) => {
        if (onlineAuthoritative) return { ok: false, reason: 'online_operation_unavailable' }
        if (!MULTIPLAYER_PLATFORM_SUPPORTED) return { ok: false, reason: 'platform_unavailable' }
        if (!HACKATHON_FEATURE.enabled) return { ok: false, reason: 'feature_unavailable' }
        const origin = getSaveIdentity()
        if (!(await ensureArenaAccount())) return { ok: false, reason: 'account_required' }
        if (getSaveIdentity() !== origin) return { ok: false, reason: 'save_changed' }
        const sync = await syncTime()
        if (!sync.ok) return sync
        hostOffsetRef.current = sync.offsetMs
        setHostSynced(true)
        if (getSaveIdentity() !== origin) return { ok: false, reason: 'save_changed' }
        setState(state => {
          const now = Date.now() + sync.offsetMs
          return startHackathonRun(now, { practice })(recordHackathonTimeSync(sync.offsetMs, now)(state))
        })
        return sync
      },
      hackathonPlay: (actionName, arg) => {
        if (!onlineAuthoritative && MULTIPLAYER_PLATFORM_SUPPORTED && HACKATHON_FEATURE.enabled && hostOffsetRef.current !== null) setState(playHackathonRun(actionName, arg, Date.now() + hostOffsetRef.current))
      },
      hackathonFinish: () => {
        if (!onlineAuthoritative && MULTIPLAYER_PLATFORM_SUPPORTED && HACKATHON_FEATURE.enabled && hostOffsetRef.current !== null) setState(finishHackathonRun(Date.now() + hostOffsetRef.current))
      },
      scaleUp: () => manualAction('scaleUp', scaleUpGame),
      overclock: () => manualAction('overclock', overclockGame),
      setComputeAutoBoostEnabled: enabled => setState(setComputeAutoBoostEnabled(enabled)),
      setDefaultComputeBoostType: boostType => setState(setDefaultComputeBoostType(boostType)),
      // Manual Restage can earn Quetta broke after the player buys QB and spends their balance.
      consumeXpForLastTierTickspeed: amount => setState(restageManually(amount)),
      setAutoScaleUpEnabled: enabled => setState(setAutoScaleUpEnabled(enabled)),
      setAutoXpTickspeedEnabled: enabled => setState(setAutoXpTickspeedEnabled(enabled)),
      setAutoGlobalTickspeedEnabled: enabled => setState(setAutoGlobalTickspeedEnabled(enabled)),
      setAutoPurgeEnabled: enabled => setState(setAutoPurgeEnabled(enabled)),
      setAutobuyerEnabled: (tierId, enabled) => setState(setAutobuyerEnabled(tierId, enabled)),
      setTierTickspeedAutobuyerEnabled: (tierId, enabled) => setState(setTierTickspeedAutobuyerEnabled(tierId, enabled)),
      setComputeFlopsAutobuyerEnabled: (flopId, enabled) => setState(setComputeFlopsAutobuyerEnabled(flopId, enabled)),
      tapIntroBit: () => setState(tapIntroBit),

      saveFoundrySpeed: selection => setState(saveFoundrySpeed(selection, Date.now())),
      savePoolFoundrySpeed: (poolIndex, selection) => setState(savePoolFoundrySpeed(poolIndex, selection, Date.now())),
      tapPoolBuffer: poolIndex => setState(tapPoolBuffer(poolIndex)),
      combineIntroByte: () => manualAction('compile', combineIntroByte),
      pickIntroCapacityMilestone: () => setState(pickIntroCapacityMilestone),
      queueIntroSpeedUpgrade: () => setState(queueIntroSpeedUpgrade),
      unlockNextDiskSize: () => manualAction('reformat', unlockNextDiskSizeByFoundryReset),
      clearIntroCapacityUpgradeQueue: () => setState(clearIntroCapacityUpgradeQueue),
      convertIntroBitsToKilobytes: () => setState(convertIntroBitsToKilobytes),
      provisionDisk: () => setState(provisionDisk),
      installStarterDisk: () => setState(installStarterDisk),
      queueDiskBuild: () => setState(queueDiskBuild),
      clearDiskBuildQueue: () => setState(clearDiskBuildQueue),
      expediteDiskFill: size => setState(expediteDiskFill(size)),
      doubleDataLakeCapacity: tierIndex => setState(doubleDataLakeCapacity(tierIndex)),
      activateComputeBoost: (boostType, tierIndex) => setState(activateComputeBoost(boostType, tierIndex)),
      stackComputeBoost: boostType => setState(stackComputeBoost(boostType)),
      reclaimComputeBoost: boostType => setState(reclaimComputeBoost(boostType)),
      forfeitComputeBoost: boostType => setState(forfeitComputeBoost(boostType)),
      mergeComputeCoresIntoNode: () => setState(mergeComputeCoresIntoNode),
      mergeComputeNodesIntoCluster: () => setState(mergeComputeNodesIntoCluster),
      mergeComputeClustersIntoNetwork: () => setState(mergeComputeClustersIntoNetwork),
      mergeComputeNetworksIntoGrid: () => setState(mergeComputeNetworksIntoGrid),
      mergeComputeGridsIntoFabric: () => setState(mergeComputeGridsIntoFabric),
      mergeComputeFabricsIntoCloud: () => setState(mergeComputeFabricsIntoCloud),
      mergeComputeCloudsIntoDatacenter: () => setState(mergeComputeCloudsIntoDatacenter),
      mergeComputeDatacentersIntoSupercomputer: () => setState(mergeComputeDatacentersIntoSupercomputer),
      mergeComputeSupercomputersIntoMegacomputer: () => setState(mergeComputeSupercomputersIntoMegacomputer),
      enableAutoMergeCoresIntoNode: () => setState(enableAutoMergeCoresIntoNode),
      enableAutoMergeNodesIntoCluster: () => setState(enableAutoMergeNodesIntoCluster),
      enableAutoMergeClustersIntoNetwork: () => setState(enableAutoMergeClustersIntoNetwork),
      enableAutoMergeNetworksIntoGrid: () => setState(enableAutoMergeNetworksIntoGrid),
      enableAutoMergeGridsIntoFabric: () => setState(enableAutoMergeGridsIntoFabric),
      enableAutoMergeFabricsIntoCloud: () => setState(enableAutoMergeFabricsIntoCloud),
      enableAutoMergeCloudsIntoDatacenter: () => setState(enableAutoMergeCloudsIntoDatacenter),
      enableAutoMergeDatacentersIntoSupercomputer: () => setState(enableAutoMergeDatacentersIntoSupercomputer),
      enableAutoMergeSupercomputersIntoMegacomputer: () => setState(enableAutoMergeSupercomputersIntoMegacomputer),
      startComputeCoresMerge: () => setState(startComputeCoresMerge),
      startComputeNodesMerge: () => setState(startComputeNodesMerge),
      startComputeClustersMerge: () => setState(startComputeClustersMerge),
      startComputeNetworksMerge: () => setState(startComputeNetworksMerge),
      startComputeGridsMerge: () => setState(startComputeGridsMerge),
      startComputeFabricsMerge: () => setState(startComputeFabricsMerge),
      startComputeCloudsMerge: () => setState(startComputeCloudsMerge),
      startComputeDatacentersMerge: () => setState(startComputeDatacentersMerge),
      startComputeSupercomputersMerge: () => setState(startComputeSupercomputersMerge),
      startDataLakeAutoConvert: tierIndex => setState(startDataLakeAutoConvert(tierIndex)),
      flushStoragePool: tierIndex => setState(flushStoragePool(tierIndex)),
      pinMuseumEntry: entryId => supporterUnlocked && setState(pinMuseumEntry(entryId)),
      unpinMuseumEntry: entryId => supporterUnlocked && setState(unpinMuseumEntry(entryId)),
    }
  }, [getViewedTrial, manualAction, setTrialViewing, setState, recordButtonClick, supporterUnlocked])

  const resetGame = useCallback(() => {
    if (inOnlineSandbox) {
      const result = experiments.dispatch(experimentGeneration, () => createInitialGameState())
      return result.completion?.then(done => {
        if (done.ok && experiments.view().generation === experimentGeneration) { rebaseAchievements(null); setOfflineProgress(null); setOpsSamples([]) }
        return done
      }) ?? result
    }
    if (inOnlineDev) {
      const result = experiments.dispatch(experimentGeneration, () => createInitialGameState())
      if (result.ok) { rebaseAchievements(null); setOfflineProgress(null); setOpsSamples([]) }
      return result
    }
    if (onlineAuthoritative && !experiments.validMain(experimentGeneration)) return { ok: false, reason: 'online_busy' }
    if (onlineAuthoritative) return resetConfirmed(previous =>
      isProductionFrozen(previous) ? null : createInitialGameState())
    if (!sandboxIdRef.current) {
      const result = clearGameState()
      if (result?.ok === false) return result
    }
    rebaseAchievements(null)
    replaceState(createInitialGameState())
    setOfflineProgress(null)
    setIncompatibleSaveReason(null)
    setOpsSamples([])
    refreshSavesUi()
  }, [refreshSavesUi, onlineAuthoritative, resetConfirmed, experiments, inOnlineDev, inOnlineSandbox, experimentGeneration, rebaseAchievements])

  // Narrower than resetGame: only wipes Byte Foundry / Storage / Compute (state.intro), keeping
  // Tiers + Prestige intact. Persists via the ordinary save effect — does not clear the slot.
  const resetByteFoundryProgress = useCallback(() => {
    manualAction('reformat', resetByteFoundry)
  }, [manualAction])

  const restartPurgeProgress = useCallback(() => {
    setState(restartPurge)
  }, [setState])

  const clearSlot = useCallback(slotId => {
    if (onlineAuthoritative) return { ok: false, reason: 'online_operation_unavailable' }
    if (sandboxIdRef.current) return { ok: false, reason: 'sandbox_active' }
    const result = clearSaveSlot(slotId)
    if (!result.ok) return result
    if (result.clearedActive) {
      rebaseAchievements(null)
      replaceState(createInitialGameState())
      setOfflineProgress(null)
      setIncompatibleSaveReason(null)
      setOpsSamples([])
    }
    refreshSavesUi()
    return result
  }, [refreshSavesUi])

  const eraseAllSaveProgress = useCallback(() => {
    if (onlineAuthoritative) return { ok: false, reason: 'online_operation_unavailable' }
    if (sandboxIdRef.current) return { ok: false, reason: 'sandbox_active' }
    // clearAllSaveProgress refuses to run (returns ok: false) while Dev Mode is active — it
    // iterates real numbered slot ids directly, bypassing getActiveSlotId's dev-mode redirect, so
    // this must bail out here too rather than resetting the (dev) state/UI as if it had succeeded.
    const result = clearAllSaveProgress()
    if (!result.ok) return result
    rebaseAchievements(null)
    replaceState(createInitialGameState())
    setOfflineProgress(null)
    setIncompatibleSaveReason(null)
    setOpsSamples([])
    refreshSavesUi()
    return result
  }, [refreshSavesUi])

  const dismissOfflineProgress = useCallback(() => setOfflineProgress(null), [])

  // Rewarded-video bonus on the "Resumed from sleep" notice: tops one offline catch-up up from 50% to
  // 100% speed (applyOfflineRewardBonus). Keyed on the summary object the notice was showing when
  // the video started, so it still pays out if the notice auto-dismissed during the video, and can
  // never be claimed twice for the same absence.
  const claimedOfflineRewardsRef = useRef(new WeakSet())
  const [rewardSession, setRewardSession] = useState(0)
  const offlineRewardSession = useRef(0)
  const claimOfflineAdReward = useCallback(summary => {
    if (onlineAuthoritative) return false
    if (offlineRewardSession.current !== rewardSession || !summary || summary.rewardClaimed || claimedOfflineRewardsRef.current.has(summary)) return false
    claimedOfflineRewardsRef.current.add(summary)
    setState(prev => applyOfflineRewardBonus(summary.elapsedRealSeconds, autobuyerBatchFor(buyUnitModeRef.current), summary.capSeconds)(prev))
    setOfflineProgress(prev => (prev === summary
      ? { ...summary, effectiveSeconds: summary.effectiveSeconds + getOfflineRewardBonusSeconds(summary.elapsedRealSeconds, summary.capSeconds), rewardClaimed: true }
      : prev))
    return true
  }, [rewardSession])

  const dismissIncompatibleSaveNotice = useCallback(() => {
    if (onlineAuthoritative) return
    const slotId = getActiveSlotId()
    if (!isDevModeActive() && !prepareICloudForLocalReplacement(slotId)) return
    setIncompatibleSaveReason(null)
  }, [])

  const switchSaveSlot = useCallback(slotId => {
    if (onlineAuthoritative) return { ok: false, reason: 'online_operation_unavailable' }
    if (sandboxIdRef.current || sandboxTransition.current) return { ok: false, reason: 'sandbox_active' }
    saveGameState(stateRef.current)
    const result = setActiveSaveSlot(slotId)
    if (!result.ok) return result
    if (result.already) {
      refreshSavesUi()
      return result
    }
    if (backgroundGame.current) persistBackgroundGame(backgroundGame.current, true)
    backgroundGame.current = null
    const incompatibleReason = discardIncompatibleActiveSaveIfNeeded()
    const loaded = loadGameState()
    const nextState = loaded ?? createInitialGameState()
    const lastSaveTimestamp = loadLastSaveTimestamp()
    const elapsedRealSeconds = lastSaveTimestamp ? (Date.now() - lastSaveTimestamp) / 1000 : 0
    const caughtUp = computeOfflineCatchUp(elapsedRealSeconds, nextState, autobuyerBatchFor(buyUnitModeRef.current))
    rebaseAchievements(nextState)
    replaceState(applyLoginAutoBoost(caughtUp?.state ?? prepareLoadedTrialClock(nextState)))
    setOfflineProgress(caughtUp?.offlineProgress ?? null)
    setIncompatibleSaveReason(incompatibleReason)
    setOpsSamples([])
    refreshSavesUi()
    return result
  }, [persistBackgroundGame, refreshSavesUi])

  // Flips Dev Mode on/off. Same save-then-reload shape as switchSaveSlot above (getActiveSlotId
  // reroutes to the dev key the instant setDevModeActive flips it), so leaving Dev Mode resumes
  // the real player save exactly where it was left, and entering it starts from whatever the dev
  // save last held (or a fresh state, the first time). No offline-progress catch-up either
  // direction — a dev save experiment shouldn't get free production for however long it sat idle.
  const toggleDevMode = useCallback(() => {
    if (onlineAuthoritative) {
      if (inOnlineDev) return experiments.leave(experimentGeneration)
      return experiments.enterDev(experimentGeneration)
    }
    if (!DEV_MODE_ENABLED || sandboxIdRef.current || sandboxTransition.current) return
    if (backgroundGame.current) persistBackgroundGame(backgroundGame.current, true)
    backgroundGame.current = null
    saveGameState(stateRef.current)
    const next = !isDevModeActive()
    if (!setDevModeActive(next)) return
    setDevModeActiveState(next)
    setDevSupporterUnlocked(isDevSupporterUnlocked())
    const incompatibleReason = discardIncompatibleActiveSaveIfNeeded()
    const loaded = loadGameState()
    const nextState = loaded ?? createInitialGameState()
    // Leaving Dev Mode must not expose the previous test state to an export before React commits.
    stateRef.current = nextState
    rebaseAchievements(loaded)
    replaceState(nextState)
    setOfflineProgress(null)
    setIncompatibleSaveReason(incompatibleReason)
    setOpsSamples([])
    refreshSavesUi()
  }, [persistBackgroundGame, refreshSavesUi, experiments, inOnlineDev, experimentGeneration])

  // Wipes the dev save back to a fresh state. No-ops outside Dev Mode — never touches a real slot.
  const resetDevState = useCallback(() => {
    if (onlineAuthoritative) {
      if (!inOnlineDev) return
      const result = experiments.dispatch(experimentGeneration, () => createInitialGameState())
      if (result.ok) { rebaseAchievements(null); setOfflineProgress(null); setOpsSamples([]) }
      return result
    }
    if (!isDevModeActive()) return
    clearDevGameState()
    rebaseAchievements(null)
    replaceState(createInitialGameState())
    setOfflineProgress(null)
    setIncompatibleSaveReason(null)
    setOpsSamples([])
  }, [experiments, inOnlineDev, experimentGeneration, setState, rebaseAchievements])

  // Seeds the dev save from a JSON string via storage.js's applyDevGameStateJson, which itself
  // refuses to run outside Dev Mode — this wrapper just reflects the result into React state.
  const applyDevStateJson = useCallback(jsonText => {
    if (onlineAuthoritative) {
      if (!inOnlineDev || !experiments.validExperiment(experimentGeneration)) return { ok: false, reason: 'dev_mode_inactive' }
      const parsed = parseDevGameStateJson(jsonText, experiments.view().state)
      if (!parsed.ok) return parsed
      const normalized = parseImportedGame(JSON.stringify(parsed.state), { devBuild: true })
      if (!normalized.ok) return normalized
      const result = experiments.dispatch(experimentGeneration, normalized.state)
      if (result.ok) { rebaseAchievements(result.state); setOfflineProgress(null) }
      return result
    }
    const result = applyDevGameStateJson(jsonText, stateRef.current)
    if (result.ok) {
      rebaseAchievements(result.state)
      replaceState(result.state)
      setOfflineProgress(null)
      setIncompatibleSaveReason(null)
    }
    return result
  }, [experiments, inOnlineDev, experimentGeneration, rebaseAchievements, setState])

  // Direct state-updater escape hatch for DevModePage's quick-edit fields/presets — bypasses the
  // engine's action reducers entirely (that's the point: free experimentation, not a validated
  // purchase). Guarded the same way as resetDevState: a no-op outside Dev Mode so a stray call
  // can never mutate a real player's live save. Runs the result through
  // normalizePoolMemoryCapacity — the same defensive clamp a real save load applies — since this
  // is the one write path that bypasses loadGameState's own mergeState/normalization pipeline
  // entirely; without it, a manual edit to a bounded field like intro.dataLakes[n].capacityLevel
  // (e.g. via the Variables tree) could set it past DATA_LAKE_CAPACITY_BY_LEVEL's own bounds and
  // silently break every downstream check against it for the rest of the Dev Mode session.
  const setDevState = useCallback(updater => {
    if (onlineAuthoritative ? !inOnlineDev : !isDevModeActive()) return
    setState(prev => normalizePoolMemoryCapacity(updater(prev)))
  }, [setState, inOnlineDev])

  // Dev Mode's "Skip time": replays `seconds` of absence through the same catch-up a real sleep gets
  // (computeOfflineCatchUp: 50% speed past the threshold, the save's Sleep mode cap, Trials clock),
  // and raises the real "Resumed from sleep" notice for a long enough gap. No-op outside Dev Mode.
  const skipDevTime = useCallback(seconds => {
    if ((onlineAuthoritative ? !inOnlineDev : !isDevModeActive()) || sandboxIdRef.current || !(seconds > 0)) return { ok: false }
    if (inOnlineDev && !experiments.validExperiment(experimentGeneration)) return { ok: false }
    const before = inOnlineDev ? experiments.view().state : stateRef.current
    const caughtUp = computeOfflineCatchUp(seconds, before, autobuyerBatchFor(buyUnitModeRef.current))
    if (!caughtUp) return { ok: false }
    if (onlineAuthoritative) {
      if (!experiments.dispatch(experimentGeneration, caughtUp.state).ok) return { ok: false }
    } else {
      stateRef.current = caughtUp.state
      setState(caughtUp.state)
    }
    if (caughtUp.offlineProgress) setOfflineProgress(caughtUp.offlineProgress)
    return { ok: true, effectiveSeconds: getOfflineEffectiveSeconds(seconds, getMaxOfflineSeconds(before)) }
  }, [experiments, inOnlineDev, experimentGeneration, setState])

  // Cloud save (SettingsPage's Cloud save section): serialize the live state for upload, and
  // replace the active slot from a downloaded payload.
  const canUseCloudBackup = () => !onlineAuthoritative && !isDevModeActive() && !sandboxIdRef.current && !sandboxTransition.current
  const exportSaveJson = () => canUseCloudBackup() ? serializeSaveForExport(stateRef.current) : null

  // A clipboard write can finish after a slot switch or restore. Credit only the same real
  // progress that supplied the pre-backup snapshot, never a newly loaded slot or Dev Mode.
  const prepareManualBackup = () => {
    if (onlineAuthoritative || sandboxIdRef.current || sandboxTransition.current) return null
    const json = serializeSaveForExport(stateRef.current)
    const owner = getSaveIdentity()
    const canEarn = !isDevModeActive() && !sandboxTransition.current
    return {
      json,
      complete: () => {
        if (!canEarn || isDevModeActive() || getSaveIdentity() !== owner) return
        setState(withEasterEggCounter('manualBackupMade'))
      },
    }
  }

  const applyRestoredProgress = (jsonText, origin, persist) => {
    if (!canUseCloudBackup() || getSaveIdentity() !== origin) return { ok: false, reason: 'save_changed' }
    const result = persist(jsonText)
    if (result.ok) {
      // Update the ref now, not on the next passive effect: a tick firing before React commits
      // would otherwise catch up (and re-persist) the pre-import state over the imported save.
      stateRef.current = result.state
      rebaseAchievements(result.state)
      replaceState(result.state)
      setOfflineProgress(null)
      setIncompatibleSaveReason(null)
    }
    return result
  }

  const applyCloudSave = (jsonText, origin = getSaveIdentity()) =>
    applyRestoredProgress(jsonText, origin, importSaveJson)

  // A remote preflight/confirmation can outlive the progress it was bound to.
  // Read live player progress only after confirming, and only for that same identity.
  const prepareCloudUpload = () => {
    if (!canUseCloudBackup()) return null
    const origin = getSaveIdentity()
    return () => getSaveIdentity() === origin ? exportSaveJson() : null
  }

  // Bind the async download to the same numbered slot and save generation, even if a tester
  // switches into Dev Mode and back before the network request completes.
  const prepareCloudRestore = () => {
    if (!canUseCloudBackup()) return null
    const origin = getSaveIdentity()
    return payload => applyCloudSave(payload, origin)
  }

  const prepareICloudRestore = () => {
    if (!canUseCloudBackup()) return null
    const slotId = getActiveSlotId()
    const origin = getSaveIdentity()
    return (payload, keepPrevious = false) => applyRestoredProgress(payload, origin, json => importICloudSaveJson(
      json, slotId, null, keepPrevious ? serializeSaveForExport(stateRef.current) : null,
    ))
  }

  const restoreSandboxBackup = useCallback(async jsonText => {
    if (onlineAuthoritative) {
      if (!inOnlineSandbox || !experiments.validExperiment(experimentGeneration) ||
          !await experiments.revalidateSandbox(experimentGeneration)) return { ok: false, reason: 'purchase_required' }
      const parsed = parseImportedGame(jsonText, { devBuild: false })
      if (!parsed.ok) return parsed
      const result = experiments.dispatch(experimentGeneration, prepareLoadedTrialClock(parsed.state))
      const done = result.completion ? await result.completion : result
      if (done.ok && experiments.view().generation === experimentGeneration) {
        rebaseAchievements(done.state); setOfflineProgress(null); setOpsSamples([])
      }
      return done
    }
    const activeId = sandboxIdRef.current
    const slotId = backgroundGame.current?.slotId
    if (!activeId || slotId == null || sandboxTransition.current || isDevModeActive()) {
      return { ok: false, reason: 'sandbox_inactive' }
    }

    sandboxTransition.current = true
    try {
      const granted = IS_NATIVE_BUILD
        ? IAP_ENABLED && (await getMonetizationService().getEntitlements()).sandbox
        : hasSupporterAccess(loadSavesMeta())
      if (!granted) return { ok: false, reason: 'purchase_required' }
      const parsed = parseImportedGame(jsonText)
      if (!parsed.ok) return parsed
      // Treat the backup as a starting point, not an absence to award progress for.
      const next = prepareLoadedTrialClock(parsed.state)
      await saveSandbox(slotId, activeId, next, currentBuyPreferences(), 'restore')
      const now = Date.now()
      lastSandboxWriteAt.current = now
      lastSandboxSeenAt.current = now
      writeSandboxSession({ slotId, sandboxId: activeId, lastSeenAt: now })
      offlineRewardSession.current += 1
      setRewardSession(offlineRewardSession.current)
      stateRef.current = next
      rapidClicksRef.current = resetRapidClicks()
      rebaseAchievements(next)
      replaceState(next)
      setOfflineProgress(null)
      setIncompatibleSaveReason(null)
      setOpsSamples([])
      return { ok: true }
    } catch {
      return { ok: false, reason: 'storage_error' }
    } finally {
      sandboxTransition.current = false
    }
  }, [currentBuyPreferences, rebaseAchievements, experiments, inOnlineSandbox, experimentGeneration])

  const renameActiveSaveSlot = useCallback((slotId, name) => {
    if (onlineAuthoritative) return { ok: false, reason: 'online_operation_unavailable' }
    if (sandboxIdRef.current) return { ok: false, reason: 'sandbox_active' }
    const result = renameSaveSlot(slotId, name)
    if (result.ok) refreshSavesUi()
    return result
  }, [refreshSavesUi])

  const redeemUnlockCode = useCallback(code => {
    if (onlineAuthoritative) return { ok: false, reason: 'online_operation_unavailable' }
    if (sandboxIdRef.current) return { ok: false, reason: 'sandbox_active' }
    const result = redeemSupporterUnlockCode(code)
    if (result.ok) refreshSavesUi()
    return result
  }, [refreshSavesUi])

  const purchaseSupporterDummy = useCallback(() => {
    if (onlineAuthoritative) return { ok: false, reason: 'online_operation_unavailable' }
    const result = completeDummySupporterPurchase()
    if (result.ok) setDevSupporterUnlocked(true)
    return result
  }, [])

  const inspectOnlineSandbox = useCallback(() => experiments?.inspectSandbox(experimentGeneration),
    [experiments, experimentGeneration])
  const changeSandbox = useCallback(async (action, expectedSession = null) => {
    if (!SANDBOX_ENABLED) return { ok: false, reason: 'unavailable' }
    if (onlineAuthoritative) {
      if (!onlineSandboxAvailable) return { ok: false, reason: 'purchase_required' }
      if (action === 'exit' || action === 'exit_without_saving') return experiments.leaveSandbox(experimentGeneration, action !== 'exit')
      return experiments.enterSandbox(action, experimentGeneration, () => {
        const view = onlineSession.view()
        return view.status === 'ready' ? prepareLoadedTrialClock(decodeOnlineGame(view.progress)) : null
      }, { buyMaxMode: mainBuyMaxRef.current, buyUnitMode: onlineSession.view().buyUnitMode })
    }
    if (sandboxTransition.current || isDevModeActive()) return { ok: false, reason: 'unavailable' }
    const leaving = action === 'exit' || action === 'exit_without_saving'
    const activeId = sandboxIdRef.current
    if (leaving !== Boolean(activeId)) return { ok: false, reason: 'unavailable' }

    sandboxTransition.current = true
    try {
      let next
      let nextId = null
      if (leaving) {
        let keepBackgroundSandbox = false
        if (action === 'exit') {
          try {
            await saveSandbox(backgroundGame.current.slotId, activeId, stateRef.current, currentBuyPreferences())
            keepBackgroundSandbox = true
          } catch (error) {
            if (error.code !== 'sandbox_replaced') throw error
          }
        }
        next = backgroundGame.current
        const fork = clearPurgeWait(stateRef.current)
        backgroundGame.current = keepBackgroundSandbox ? {
          slotId: next.slotId,
          sandboxId: activeId,
          state: fork,
          offlineProgress,
          baselineEarned: fork.achievements?.earned,
          baselineChallengeIds: getAvailableFactoryChallengeIds(fork),
          lastWriteAt: Date.now(),
          ...currentBuyPreferences(),
        } : null
        clearSandboxSession(activeId)
      } else {
        if (IS_NATIVE_BUILD && (!IAP_ENABLED || !(await getMonetizationService().getEntitlements()).sandbox)) {
          return { ok: false, reason: 'purchase_required' }
        }
        if (action === 'resume') {
          const background = backgroundGame.current
          const record = background?.sandboxId && background.slotId === savesMeta.activeSlotId
            ? background : await loadSandbox(savesMeta.activeSlotId)
          if (!record?.state ||
            (expectedSession && (expectedSession.slotId !== savesMeta.activeSlotId ||
              expectedSession.sandboxId !== record.sandboxId))
          ) return { ok: false, reason: 'missing_sandbox' }
          nextId = record.sandboxId
          next = record === background ? background : computeSandboxCatchUp(record)
        } else if (action === 'fork' || action === 'replace') {
          nextId = crypto.randomUUID()
          next = { state: stateRef.current, ...currentBuyPreferences() }
          await saveSandbox(savesMeta.activeSlotId, nextId, next.state, next, action)
        } else {
          return { ok: false, reason: 'unavailable' }
        }
        const originalState = clearPurgeWait(stateRef.current)
        backgroundGame.current = {
          slotId: savesMeta.activeSlotId,
          state: originalState,
          offlineProgress,
          baselineEarned: originalState.achievements?.earned,
          baselineChallengeIds: getAvailableFactoryChallengeIds(originalState),
          ...currentBuyPreferences(),
        }
        saveGameState(originalState, savesMeta.activeSlotId)
        const now = Date.now()
        lastSandboxSeenAt.current = now
        writeSandboxSession({ slotId: savesMeta.activeSlotId, sandboxId: nextId, lastSeenAt: now })
      }

      offlineRewardSession.current += 1
      setRewardSession(offlineRewardSession.current)
      sandboxIdRef.current = nextId
      stateRef.current = next.state
      buyMaxModeRef.current = next.buyMaxMode
      buyUnitModeRef.current = next.buyUnitMode
      setBuyMaxModeState(next.buyMaxMode)
      setBuyUnitModeState(next.buyUnitMode)
      rapidClicksRef.current = resetRapidClicks()
      setSandboxId(nextId)
      rebaseAchievements(next.state, next)
      replaceState(next.state)
      setOfflineProgress(next.offlineProgress ?? null)
      setIncompatibleSaveReason(next.incompatibleSaveReason ?? null)
      setOpsSamples([])
      return { ok: true }
    } catch (error) {
      return { ok: false, reason: error.code === 'sandbox_exists' ? error.code : 'storage_error' }
    } finally {
      sandboxTransition.current = false
    }
  }, [currentBuyPreferences, offlineProgress, rebaseAchievements, savesMeta.activeSlotId, onlineSandboxAvailable, experiments, experimentGeneration, onlineSession])

  useEffect(() => {
    // Canonical startup has no legacy Sandbox fallback. In particular an
    // eligible old Lab purchase must not cause background catch-up and
    // rewrite of a detached old Sandbox while the online mode is active.
    if (!SANDBOX_ENABLED || onlineAuthoritative || sandboxActive || restoringSandbox || devModeActive || (IS_NATIVE_BUILD && !IAP_ENABLED)) return undefined
    const slotId = savesMeta.activeSlotId
    if (backgroundGame.current?.slotId === slotId) return undefined

    let live = true
    const loadBackground = async () => {
      const record = await loadSandbox(slotId)
      if (!record?.state || !live) return
      if (IS_NATIVE_BUILD && !(await getMonetizationService().getEntitlements()).sandbox) return
      if (!live || sandboxIdRef.current || sandboxTransition.current || backgroundGame.current) return
      const background = {
        ...computeSandboxCatchUp(record),
        slotId,
        sandboxId: record.sandboxId,
        lastWriteAt: 0,
      }
      backgroundGame.current = background
      persistBackgroundGame(background, true)
    }
    void loadBackground().catch(() => {})
    return () => { live = false }
  }, [devModeActive, persistBackgroundGame, restoringSandbox, sandboxActive, savesMeta.activeSlotId, onlineAuthoritative])

  const restoreStarted = useRef(false)
  useEffect(() => {
    if (!SANDBOX_ENABLED || onlineAuthoritative) return
    if (!returnSession) {
      const stale = readSandboxSession()
      if (stale && Date.now() - stale.lastSeenAt > SANDBOX_RETURN_WINDOW_MS) clearSandboxSession(stale.sandboxId)
      return
    }
    if (restoreStarted.current) return
    restoreStarted.current = true
    void changeSandbox('resume', returnSession).then(result => {
      if (!result.ok) clearSandboxSession(returnSession.sandboxId)
      setRestoringSandbox(false)
    })
  }, [changeSandbox, returnSession])

  useEffect(() => {
    if (!sandboxReturnExpired) return
    setSandboxReturnExpired(false)
    void changeSandbox('exit').then(result => {
      if (!result.ok) return changeSandbox('exit_without_saving')
    })
  }, [changeSandbox, sandboxReturnExpired])

  return {
    onlineAuthoritative,
    onlineSandboxAvailable,
    sandboxSaveError: experimentView?.sandboxError,
    inspectOnlineSandbox,
    onlineTimeMs: onlineAuthoritative ? onlineView?.confirmed?.serverObservedMs : undefined,
    actions,
    applyCloudSave,
    applyDevStateJson,
    buyMaxMode,
    buyUnitMode,
    changeSandbox,
    claimOfflineAdReward,
    clearSlot,
    devModeActive,
    dismissIncompatibleSaveNotice,
    dismissOfflineProgress,
    eraseAllSaveProgress,
    exportSaveJson,
    incompatibleSaveReason,
    offlineProgress,
    achievementBaseline,
    opsSamples,
    prepareCloudRestore,
    prepareCloudUpload,
    prepareICloudRestore,
    prepareManualBackup,
    purchaseSupporterDummy,
    redeemUnlockCode,
    renameSaveSlot: renameActiveSaveSlot,
    resetByteFoundry: resetByteFoundryProgress,
    restartPurge: restartPurgeProgress,
    resetDevState,
    resetGame,
    restoringSandbox,
    restoreSandboxBackup,
    sandboxActive,
    saveSlots,
    savesMeta,
    supporterUnlocked,
    setBuyMaxMode,
    setBuyUnitMode,
    setDevState,
    skipDevTime,
    state,
    tierBalanceFeedback: state[TIER_BALANCE_FEEDBACK]?.cue,
    switchSaveSlot,
    toggleDevMode,
  }
}
