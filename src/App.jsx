import AchievementToasts from 'components/AchievementToasts'
import Button, { ButtonContent } from 'components/Button'
import AppMenu from 'components/AppMenu'
import { ACHIEVEMENTS_FEATURE } from 'game/layers'
import AppNav, { APP_NAV_BOTTOM_PAD } from 'components/AppNav'
import IncompatibleSaveNotice from 'components/IncompatibleSaveNotice'
import ChallengesPage from 'pages/ChallengesPage'
import ByteFoundryPage from 'pages/ByteFoundryPage'
import ComputeFlopsPage from 'pages/ComputeFlopsPage'
import ComputePage from 'pages/ComputePage'
import DevModePage from 'pages/DevModePage'
import MainPage from 'pages/MainPage'
import PerksPage from 'pages/PerksPage'
import { isComputeCoreConversionUnlocked, isChallengesPageRevealed, isComputeFlopsPageRevealed, isPerksPageRevealed, isProductionFrozen } from 'game/engine'
import { getNavAttention } from 'game/navAttention'
import { useIncrementalGame } from 'game/useIncrementalGame'
import { buildResetActiveSlotConfirmMessage, buildResetByteFoundryConfirmMessage, buildRestartPurgeConfirmMessage, loadThemePreference, saveThemePreference } from 'game/storage'
import { GlobalStyle, LayoutProvider, ThemeProvider, resolveThemeMode } from 'theme'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

// Rarely-visited pages load on demand so the entry chunk stays small (perf pass, #1144).

export const RELOAD_FLAG = 'tens_chunk_reload'

// Wraps a dynamic page import: a deploy can delete an old tab's hashed chunks, so on a failed load
// reload once (sessionStorage-guarded) to pick up the new build. A successful load clears the guard
// so a later deploy in the same tab is also recoverable.
export const loadWithReload = loader =>
  loader().then(
    module => {
      try { sessionStorage.removeItem(RELOAD_FLAG) } catch { /* storage unavailable */ }
      return module
    },
    error => {
      try {
        if (!sessionStorage.getItem(RELOAD_FLAG)) {
          sessionStorage.setItem(RELOAD_FLAG, '1')
          window.location.reload()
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
const InfoPage = lazyPage(() => import('pages/InfoPage'))
const MilestonesPage = lazyPage(() => import('pages/MilestonesPage'))
const SettingsPage = lazyPage(() => import('pages/SettingsPage'))
const StatsPage = lazyPage(() => import('pages/StatsPage'))

const resolveInitialThemeMode = () => resolveThemeMode(loadThemePreference())

// Utilities stay reachable during the Byte Foundry gate. Storage is no longer a top-level page —
// it lives under Foundry as continuous sections — so it is not gate-exempt on its own. 'dev' is
// exempt for the same reason Settings/Milestones are — Dev Mode has to be reachable precisely
// when you want to seed past the gate, and it's a dev-build-only destination regardless (see
// AppMenu's `import.meta.env.DEV` guard).
const GATE_EXEMPT_PAGES = new Set(['info', 'boosters', 'compute', 'milestones', 'achievements', 'stats', 'settings', 'dev'])

const PageShell = styled.div`
  padding-bottom: ${APP_NAV_BOTTOM_PAD};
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

function App() {
  const game = useIncrementalGame()
  const [themePreference, setThemePreference] = useState(loadThemePreference)
  const [themeMode, setThemeMode] = useState(resolveInitialThemeMode)

  // Local page toggle — not a router. Defaults to 'game'; the gate override below forces Foundry
  // whenever mainGameUnlocked is false and the player isn't on a gate-exempt utility page.
  // mainGameUnlocked is now a PERMANENT, one-time-ever latch (see latchMainGameUnlocked in
  // engine.js) — never reset by a real Prestige or a Reboot — so this override can only
  // ever fire before the very first time the main game is revealed on this save; every subsequent
  // cycle goes straight to Factory with no replay of the gate.
  const [page, setPage] = useState('game')
  const [menuOpen, setMenuOpen] = useState(false)
  const [sandboxExitPending, setSandboxExitPending] = useState(false)
  const [sandboxExitFailed, setSandboxExitFailed] = useState(false)
  const wasInSandbox = useRef(false)
  useEffect(() => {
    if (wasInSandbox.current && !game.sandboxActive) {
      setPage('game')
      setMenuOpen(false)
      setSandboxExitFailed(false)
    }
    wasInSandbox.current = game.sandboxActive
  }, [game.sandboxActive])
  // Bumped when AppNav selects Firmware so it resets to its Automation tab.
  const [perksFocusNonce, setPerksFocusNonce] = useState(0)
  const [challengesFocusNonce, setChallengesFocusNonce] = useState(0)
  // Bumped on legacy `storage` navigations (and available for future Foundry focus resets).
  // ByteFoundryPage no longer has Memory | Storage tabs; focusNonce is accepted for API parity.
  const [foundryFocusNonce, setFoundryFocusNonce] = useState(0)

  const mainGameUnlocked = game.state.intro.mainGameUnlocked
  const showingFoundry = !GATE_EXEMPT_PAGES.has(page) &&
    (!mainGameUnlocked || page === 'foundry')

  const currentNavPage = showingFoundry ? 'foundry' : page

  const showBoosters = isComputeCoreConversionUnlocked(game.state)
  const showComputeFlops = isComputeFlopsPageRevealed(game.state)
  // Factory is the only progress-gated primary destination — utilities (Manual / More) stay available
  // from the first launch, including during the mandatory gate.
  const showTiers = mainGameUnlocked
  const showPerks = mainGameUnlocked && isPerksPageRevealed(game.state)
  const showChallenges = mainGameUnlocked && isChallengesPageRevealed(game.state)

  const navigate = nextPage => {
    if (nextPage === 'boosters' && !showBoosters) return
    if (nextPage === 'compute' && !showComputeFlops) return
    if (nextPage === 'game' && !mainGameUnlocked) return
    if (nextPage === 'perks' && !showPerks) return
    if (nextPage === 'challenges' && !showChallenges) return
    // Legacy 'storage' deep-links → Foundry (Disks are continuous Foundry sections now).
    if (nextPage === 'storage') {
      setMenuOpen(false)
      setFoundryFocusNonce(n => n + 1)
      setPage('foundry')
      return
    }
    setMenuOpen(false)
    if (nextPage === 'perks') setPerksFocusNonce(n => n + 1)
    if (nextPage === 'challenges') setChallengesFocusNonce(n => n + 1)
    if (nextPage === 'foundry') setFoundryFocusNonce(n => n + 1)
    setPage(nextPage)
  }

  const exitSandbox = async (withoutSaving = false) => {
    if (withoutSaving && !window.confirm('Exit Sandbox and lose any unsaved progress?')) return
    setSandboxExitPending(true)
    const result = await game.changeSandbox(withoutSaving ? 'exit_without_saving' : 'exit')
    setSandboxExitPending(false)
    setSandboxExitFailed(!result.ok)
  }

  const handleReset = () => {
    if (isProductionFrozen(game.state)) return
    if (!window.confirm(buildResetActiveSlotConfirmMessage(game.sandboxActive))) return
    game.resetGame()
    setPage('game')
    setMenuOpen(false)
  }

  const handleRestartPurge = () => {
    if (isProductionFrozen(game.state)) return
    if (!window.confirm(buildRestartPurgeConfirmMessage(game.sandboxActive))) return
    game.restartPurge()
  }

  const handleResetByteFoundry = () => {
    if (isProductionFrozen(game.state)) return
    if (!window.confirm(buildResetByteFoundryConfirmMessage(game.sandboxActive))) return
    game.resetByteFoundry()
    // Flops Compute reveal is PP-based — Byte Foundry reset does not hide it.
    if (page === 'boosters') setPage('foundry')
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

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = event => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // Follow OS theme changes while preference is System (default).
  useEffect(() => {
    if (themePreference !== 'system') return undefined
    if (typeof window.matchMedia !== 'function') return undefined
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => setThemeMode(resolveThemeMode('system'))
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [themePreference])

  const handleThemePreferenceChange = preference => {
    saveThemePreference(preference)
    setThemePreference(preference)
    setThemeMode(resolveThemeMode(preference))
  }

  let content
  if (showingFoundry) {
    content = <ByteFoundryPage focusNonce={foundryFocusNonce} game={game} />
  } else if (page === 'info') {
    content = <InfoPage game={game} />
  } else if (page === 'boosters') {
    content = <ComputePage game={game} />
  } else if (page === 'compute') {
    content = <ComputeFlopsPage game={game} />
  } else if (page === 'perks' && showPerks) {
    content = <PerksPage focusNonce={perksFocusNonce} game={game} />
  } else if (page === 'challenges' && showChallenges) {
    content = <ChallengesPage focusNonce={challengesFocusNonce} game={game} />
  } else if (page === 'milestones') {
    content = <MilestonesPage game={game} />
  } else if (page === 'stats') {
    content = <StatsPage game={game} />
  } else if (page === 'achievements' && ACHIEVEMENTS_FEATURE.enabled) {
    content = <AchievementsPage game={game} />
  } else if (page === 'dev') {
    content = import.meta.env.DEV ? <DevModePage game={game} /> : <MainPage game={game} />
  } else if (page === 'settings') {
    content = (
      <SettingsPage
        game={game}
        onReset={handleReset}
        onResetByteFoundry={handleResetByteFoundry}
        onRestartPurge={handleRestartPurge}
        onSandboxOpened={() => setPage('game')}
        onThemePreferenceChange={handleThemePreferenceChange}
        themePreference={themePreference}
      />
    )
  } else {
    content = <MainPage game={game} />
  }

  const navAttention = getNavAttention(game.state)

  return (
    <ThemeProvider mode={themeMode}>
      <GlobalStyle />
      {!game.restoringSandbox && <LayoutProvider>
        {game.sandboxActive && (
          <SandboxBar aria-label="Sandbox mode">
            <strong>Sandbox</strong>
            <Button disabled={sandboxExitPending} onClick={() => exitSandbox()} type="button" variant="primary">
              <ButtonContent>Exit Sandbox</ButtonContent>
            </Button>
            {sandboxExitFailed && (
              <>
                <span role="status">Could not save Sandbox.</span>
                <Button disabled={sandboxExitPending} onClick={() => exitSandbox(true)} type="button" variant="ghost">
                  <ButtonContent>Exit without saving…</ButtonContent>
                </Button>
              </>
            )}
          </SandboxBar>
        )}
        <PageShell key={game.sandboxActive ? 'sandbox' : 'player'}>
          <Suspense fallback={null}>{content}</Suspense>
        </PageShell>
        <AppNav
          attention={navAttention}
          currentPage={currentNavPage}
          moreOpen={menuOpen}
          onNavigate={navigate}
          onOpenMore={() => setMenuOpen(open => !open)}
          showBoosters={showBoosters}
          showComputeFlops={showComputeFlops}
          showPerks={showPerks}
          showChallenges={showChallenges}
          showTiers={showTiers}
        />
        <AppMenu
          onClose={() => setMenuOpen(false)}
          onNavigate={navigate}
          open={menuOpen}
          sandboxActive={game.sandboxActive}
        />
        <AchievementToasts baseline={game.achievementBaseline} state={game.state} />
        {game.incompatibleSaveReason ? (
          <IncompatibleSaveNotice onDismiss={game.dismissIncompatibleSaveNotice} />
        ) : null}
      </LayoutProvider>}
    </ThemeProvider>
  )
}

export default App
