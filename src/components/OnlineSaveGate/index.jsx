import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'
import { AppPortalHost } from 'components/AppPortalHost'
import OfflineProgressNotice from 'components/OfflineProgressNotice'
import { getMaxOfflineSeconds, getOfflineEffectiveSeconds, getOfflineRewardBonusSeconds } from 'game/engine'
import { parseImportedGame } from 'game/storage'
import { ThemeProvider, GlobalStyle, resolveThemeMode } from 'theme'
import { connectNativeOnlineSave } from 'services/onlineSaveBootstrap'
import { getMonetizationService } from 'services/monetization'

const Screen = styled.section`
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.75rem;
  min-height: 100dvh;
  padding: 1rem;
  text-align: center;
  color: ${p => p.theme.color.text};
  h1 { margin: 0; font-size: 1.25rem; }
  /* Programmatic focus announces the heading; interactive controls retain their themed focus rings. */
  h1:focus { outline: none; }
  p { max-width: 30rem; margin: 0; color: ${p => p.theme.color.textMuted}; }
  ${p => p.$retained && `
    position: fixed;
    inset: 0;
    z-index: 1200;
    min-height: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    border: 0;
    overflow-y: auto;
    align-content: safe center;
    background: ${p.theme.color.page};
    padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
      max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
  `}
`
const RetainedStatus = styled.div`
  position: fixed;
  top: max(0.5rem, env(safe-area-inset-top));
  left: 50%;
  transform: translateX(-50%);
  z-index: 1200;
  max-width: calc(100% - 2rem);
  padding: 0.35rem 0.75rem;
  border-radius: 1rem;
  text-align: center;
  background: ${p => p.theme.color.page};
  color: ${p => p.theme.color.text};
  pointer-events: none;
`
const Panel = styled.div`
  width: min(100%, 24rem);
  display: grid;
  gap: 0.5rem;
`

const explanation = {
  no_account: 'Sign in to Game Center and iCloud to continue.',
  account_changed: 'The Apple account changed. Reconnect to the correct account.',
  canonical_missing: 'The previously linked online progress is missing. No new progress was created.',
  pending_operation_superseded: 'Another device advanced before this operation was confirmed. Your unconfirmed operation is preserved.',
  commit_unconfirmed: 'Waiting to verify your last change. It will not be applied twice.',
  migration_unavailable: 'The previous progress could not be checked. No new save was created.',
  migration_claimed: 'This previous progress has already been linked to another Game Center player.',
  online_slot_locked: 'Only Game 1 is available on this native account. Other saved games are preserved.',
  storage_error: 'Local recovery storage is unavailable. Your online progress has not been replaced.',
  save_changed: 'The active game slot changed. Reconnect to continue.',
  invalid_online_save: 'The online progress could not be read safely.',
}

const offerSummary = offer => {
  const parsed = parseImportedGame(offer.progress, { devBuild: false })
  if (!parsed.ok) throw Error(parsed.reason ?? 'invalid_online_save')
  const capSeconds = getMaxOfflineSeconds(parsed.state)
  return {
    elapsedRealSeconds: offer.elapsedSeconds,
    effectiveSeconds: getOfflineEffectiveSeconds(offer.elapsedSeconds, capSeconds),
    capSeconds,
  }
}

// Read-only startup/lifecycle gate. This is not activated by the legacy app
// entry until the actual game renderer dispatches exclusively through session
// checkpoints. Holding the game behind this gate alone is NOT authority.
const OnlineSaveGate = ({
  namespace, connect = connectNativeOnlineSave, renderGame, monetization = getMonetizationService(),
}) => {
  const connectionRequest = useRef(null)
  const [connection, setConnection] = useState(null)
  const [connectionError, setConnectionError] = useState(null)
  const [view, setView] = useState({ status: 'starting' })
  const [migration, setMigration] = useState(null)
  const [migrationError, setMigrationError] = useState(null)
  const [offerError, setOfferError] = useState(null)
  const rewardPending = useRef(false)
  const opening = useRef(false)
  const offered = useRef(null)
  const [hasReady, setHasReady] = useState(false)
  const active = useRef(false)
  const initializedAccount = useRef(null)
  const session = connection?.session
  // A new offline offer has its own required-choice focus boundary. Never
  // keep a previous game's top-layer modal alive beneath that notice.
  const retained = hasReady && Boolean(view.confirmed) && view.status !== 'offline_choice'
  const pausedRetained = retained && view.status !== 'ready'
  const gameRoot = useRef(null)
  const lastGameFocus = useRef(null)
  const gateDialog = useRef(null)
  const gateHeading = useRef(null)

  useLayoutEffect(() => {
    if (!pausedRetained || !gameRoot.current) return undefined
    const root = gameRoot.current
    const previousFocus = root.contains(document.activeElement) ? document.activeElement : lastGameFocus.current
    const changed = new Set()
    // A dialog in the native modal top layer escapes ancestor inert. Set it
    // explicitly, without closing/reopening gameplay modals on every save.
    const isolate = () => {
      for (const layer of root.querySelectorAll('dialog, [popover]')) {
        if (!layer.hasAttribute('inert')) {
          layer.setAttribute('inert', '')
          changed.add(layer)
        }
      }
    }
    isolate()
    const cancel = event => {
      event.preventDefault()
      event.stopImmediatePropagation()
    }
    root.addEventListener('cancel', cancel, true)
    const observer = new MutationObserver(records => {
      isolate()
      // A game effect can open a new top-layer dialog while paused. Promote
      // the gate only in that exceptional case, never for ordinary writes.
      const opened = records.some(record => record.type === 'attributes'
        ? record.target.matches('dialog[open]')
        : Array.from(record.addedNodes).some(node => node.nodeType === 1 &&
          (node.matches('dialog[open]') || node.querySelector('dialog[open]'))))
      const gate = gateDialog.current
      if (opened && gate?.open && typeof gate.showModal === 'function' && typeof gate.close === 'function') {
        gate.close()
        gate.showModal()
        gateHeading.current?.focus({ preventScroll: true })
      }
    })
    observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] })
    return () => {
      observer.disconnect()
      root.removeEventListener('cancel', cancel, true)
      for (const layer of changed) layer.removeAttribute('inert')
      // Native close() restores focus when possible. Wait until all related
      // layout-effect cleanups (including the gate's close) have finished
      // before repairing focus, and never steal an already valid focus.
      queueMicrotask(() => {
        if (previousFocus && root.isConnected && !root.hasAttribute('inert') &&
            root.contains(previousFocus) && previousFocus.isConnected &&
            document.activeElement === document.body) previousFocus.focus({ preventScroll: true })
      })
    }
  }, [pausedRetained])

  const startConnection = useCallback(() => {
    setConnectionError(null)
    if (!connectionRequest.current) {
      const request = Promise.resolve().then(() => connect({ namespace }))
      connectionRequest.current = request
      request.catch(() => { if (connectionRequest.current === request) connectionRequest.current = null })
    }
    connectionRequest.current.then(value => {
      if (active.current) setConnection(value)
    }, error => {
      if (active.current) setConnectionError(error?.code ?? 'server_error')
    })
  }, [connect, namespace])

  useEffect(() => {
    active.current = true
    startConnection()
    return () => { active.current = false }
  }, [startConnection])

  const reopen = useCallback(async () => {
    if (!session || opening.current || rewardPending.current || navigator.onLine === false) return
    opening.current = true
    try { await session.open() }
    catch { /* session publishes the actual blocked status */ }
    finally { opening.current = false }
  }, [session])

  useEffect(() => {
    if (!session) return
    const apply = next => {
      setView(next)
      if (next.status === 'ready') setHasReady(true)
    }
    const unsubscribe = session.subscribe(apply)
    apply(session.view())
    if (session.view().status === 'starting') void reopen()
    const offline = () => session.suspend()
    const online = () => {
      if (['suspended', 'blocked'].includes(session.view().status)) initializedAccount.current = null
      if (['suspended', 'blocked'].includes(session.view().status) &&
          session.view().blockedCode !== 'pending_operation_superseded') void reopen()
    }
    const visibility = () => {
      // Reward provider sheets may background the WebView mid-video, but
      // airplane mode still suspends authority immediately through offline.
      if (rewardPending.current) return
      if (document.visibilityState === 'hidden') {
        if (session.view().status === 'ready' && navigator.onLine !== false) void session.release().catch(() => {})
        else if (session.view().status !== 'migration_required') session.suspend()
      } else online()
    }
    window.addEventListener('offline', offline)
    window.addEventListener('online', online)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      unsubscribe()
      window.removeEventListener('offline', offline)
      window.removeEventListener('online', online)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [reopen, session])

  useEffect(() => {
    if (view.status === 'suspended' && document.visibilityState === 'visible' &&
        navigator.onLine !== false && !rewardPending.current) void reopen()
  }, [view.status, reopen])

  useEffect(() => {
    const account = connection?.account
    const scope = session?.scope()
    if (view.status !== 'ready' || !scope || !account) return
    const key = JSON.stringify([scope.accountToken, scope.playerToken, scope.writer])
    if (initializedAccount.current === key) return
    initializedAccount.current = key
    // A missing or busy account is retried on a later reconnect / a user's
    // normal Min It or Settings action, without taking another device over.
    void account.refresh().catch(() => {})
  }, [connection, session, view.status])

  useEffect(() => {
    if (view.status !== 'migration_required' || !connection) {
      setMigration(null)
      return
    }
    let live = true
    setMigrationError(null)
    connection.inspectMigration(view.migrationScope).then(result => {
      if (!live) return
      if (result.fresh) return session.initialize(result.fresh)
      setMigration(result.candidates)
    }).catch(error => { if (live) setMigrationError(error?.code ?? 'migration_unavailable') })
    return () => { live = false }
  }, [connection, session, view.status, view.migrationScope?.accountToken, view.migrationScope?.playerToken, view.migrationScope?.writer])

  useEffect(() => {
    if (view.status !== 'offline_choice' || !view.offer) return
    setOfferError(null)
    try {
      const summary = offerSummary(view.offer)
      if (getOfflineRewardBonusSeconds(summary.elapsedRealSeconds, summary.capSeconds) > 0) return
      // The existing rules simulate a short absence at full speed and do
      // not offer a rewarded ad. Commit it once without a meaningless prompt.
      const id = view.offer.revision
      // Revision numbers are per account. The session retains the same offer
      // object until a new acquisition, even across repeated view() reads.
      if (offered.current === view.offer) return
      offered.current = view.offer
      void session.chooseOffline({ percent: 50, expectedRevision: id }).catch(() => {})
    } catch { setOfferError('invalid_online_save') }
  }, [session, view.status, view.offer])

  const selectMigration = async candidate => {
    setMigration(null)
    setMigrationError(null)
    try {
      const selected = await candidate.load()
      await session.initialize(selected)
    } catch (error) { setMigrationError(error?.code ?? 'migration_unavailable') }
  }

  let modalGate = false
  const renderPanel = (title, description, buttons) => {
    modalGate = retained
    return (
      <Screen as={retained ? 'dialog' : undefined}
        ref={retained ? gateDialog : undefined} $retained={retained}
        aria-label={retained ? title : undefined}
        onCancel={retained ? event => event.preventDefault() : undefined}>
        <h1 ref={retained ? gateHeading : undefined} tabIndex={retained ? -1 : undefined}>{title}</h1>
        {description && <p role="status">{description}</p>}
        <Panel>{buttons}</Panel>
      </Screen>
    )
  }
  const retry = <Button variant="primary" onClick={() => void reopen()}>Reconnect</Button>
  let gate
  if (connectionError) {
    gate = renderPanel('Online progress unavailable', explanation[connectionError] ?? 'Could not connect to the online save.',
      <Button variant="primary" onClick={startConnection}>Reconnect</Button>)
  } else if (migrationError || offerError) {
    const code = migrationError ?? offerError
    gate = renderPanel('Could not load online progress', explanation[code] ?? 'No progress was replaced.', retry)
  } else if (view.status === 'migration_required') {
    gate = renderPanel('Existing progress', 'Choose the existing progress to migrate to your signed-in Apple account. Other saves are not deleted.',
      migration?.map(candidate => (
        <Button variant="primary" key={candidate.id} onClick={() => void selectMigration(candidate)}>
          {candidate.label}{candidate.detail ? ` · ${candidate.detail}` : ''}
        </Button>
      )) ?? <p role="status">Checking previous progress…</p>)
  } else if (view.status === 'offline_choice' && view.offer) {
    let summary
    try { summary = offerSummary(view.offer) } catch { /* effect reports error */ }
    if (summary && getOfflineRewardBonusSeconds(summary.elapsedRealSeconds, summary.capSeconds) > 0) {
      const revision = view.offer.revision
      gate = <OfflineProgressNotice
        requiredChoice
        offlineProgress={summary}
        monetization={monetization}
        dismissOfflineProgress={() => void session.chooseOffline({ percent: 50, expectedRevision: revision }).catch(() => {})}
        claimOfflineAdReward={() => session.chooseOffline({ percent: 100, rewarded: true, expectedRevision: revision })}
        onRewardPending={pending => {
          rewardPending.current = pending
          if (!pending && session.view().status === 'suspended' && document.visibilityState === 'visible') void reopen()
        }}
      />
    }
  } else if (view.status === 'another_device_active') {
    gate = renderPanel('Playing on another device', 'Continue here to switch devices. Confirmed progress is preserved.',
      <Button variant="primary" onClick={() => void session.continueHere().catch(() => {})}>Continue here</Button>)
  } else if (view.status === 'blocked') {
    const superseded = view.blockedCode === 'pending_operation_superseded'
    gate = renderPanel('Online progress paused', explanation[view.blockedCode] ?? 'Waiting for your online save.',
      superseded ? <Button variant="primary" onClick={() => void session.recoverSuperseded().catch(() => {})}>Use confirmed online progress</Button> : retry)
  } else if (view.status === 'suspended') {
    gate = renderPanel('Online progress paused', 'Reconnect to resume from your last confirmed online save.', retry)
  }
  if (!gate && view.status !== 'ready') gate = retained
    ? <RetainedStatus role="status">Checking online progress…</RetainedStatus>
    : renderPanel('Checking online progress', 'Connecting to your online save…')

  useLayoutEffect(() => {
    if (!modalGate || !gateDialog.current) return undefined
    const dialog = gateDialog.current
    if (typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal()
    else dialog.setAttribute('open', '')
    gateHeading.current?.focus({ preventScroll: true })
    return () => {
      if (dialog.open && typeof dialog.close === 'function') dialog.close()
      else dialog.removeAttribute('open')
    }
  }, [modalGate])

  // Only the online game renderer may be mounted, and its mutation API must
  // use session.checkpoint with exact revision. Keep the last acknowledged
  // display inert through pending writes/connection loss, never an offline
  // writable fallback. The renderer receives no localStorage save authority.
  return (
    <ThemeProvider mode={resolveThemeMode()}>
      <GlobalStyle />
      {retained && (
        <div ref={gameRoot} inert={view.status !== 'ready' ? true : undefined}
          onFocusCapture={event => { if (view.status === 'ready') lastGameFocus.current = event.target }}>
          <AppPortalHost>{renderGame({ session, view, account: connection?.account })}</AppPortalHost>
        </div>
      )}
      {view.status !== 'ready' && gate}
    </ThemeProvider>
  )
}

export default OnlineSaveGate
