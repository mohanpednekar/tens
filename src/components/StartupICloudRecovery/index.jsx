import { Capacitor } from '@capacitor/core'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NativeAppNav } from 'components/AppNav/nativePlugin'
import styled from 'styled-components'
import { getActiveSlotId, importICloudSaveJson, loadGameState, parseImportedGame, SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { getReconciliationGeneration, loadICloudSyncCheckpoint, reconciliationStamp, saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { describeICloudBackupError, loadICloudBackup } from 'services/iCloudBackup'
import { formatAmount, formatMoneyBalance } from 'game/engine/format'
import { clearICloudRecoveryRequest, iCloudRecoveryOptions, iCloudSnapshotAgreement, summarizeICloudProgress } from 'services/iCloudRecovery'
import { hashICloudProgress } from 'services/reconcileICloudSync'

const Page = styled.main`
  --page: ${p => p.theme.color.page};
  --surface: ${p => p.theme.color.surface};
  --raised: ${p => p.theme.color.surfaceRaised};
  --border: ${p => p.theme.color.border};
  --text: ${p => p.theme.color.text};
  --muted: ${p => p.theme.color.textMuted};
  --accent: ${p => p.theme.color.accent};
  --danger: ${p => p.theme.color.danger};
  background: var(--page);
  color: var(--text);
  font: 1rem/1.4 system-ui, sans-serif;
  position: fixed;
  inset: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  justify-items: center;
  &[data-native-nav-pending] {
    // UIKit lives above the WebView and can survive a reload. Reserve the
    // same fallback inset as AppNav until the native view confirms it hid.
    padding-block-end: 74px;
  }
  padding-inline: max(0.65rem, env(safe-area-inset-left)) max(0.65rem, env(safe-area-inset-right));
  &, * { box-sizing: border-box; }
  h1, h2, p { margin: 0; }
  .frame {
    width: min(100%, 36rem);
    display: grid;
    height: 100%;
    min-height: 0;
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  header, footer {
    background: var(--raised);
    border: 1px solid var(--border);
    padding-inline: 0.7rem;
  }
  header {
    border-radius: 0 0 0.7rem 0.7rem;
    padding-block: max(0.65rem, env(safe-area-inset-top)) 0.55rem;
  }
  .eyebrow {
    color: var(--accent);
    display: flex;
    gap: 0.4em;
    align-items: center;
    font-size: 0.76em;
    font-weight: 700;
    margin-block-end: 0.15rem;
  }
  h1 { font-size: 1.3em; line-height: 1.2; overflow-wrap: anywhere; }
  .content {
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-gutter: stable;
    padding: 0.65rem 0.2rem;
  }
  .content > * + * { margin-block-start: 0.65rem; }
  p, .lede { color: var(--muted); font-size: 0.875em; overflow-wrap: anywhere; }
  ul { display: grid; gap: 0.3rem; padding: 0; margin-block-end: 0; list-style: none; }
  button {
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 0.55rem;
    width: 100%;
    min-block-size: 44px;
    padding: 0.35rem 0.55rem;
    font: inherit;
    cursor: pointer;
    overflow-wrap: anywhere;
  }
  button:disabled { opacity: 0.68; cursor: default; }
  button:focus-visible, .content:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
  .snapshot-row {
    align-items: center;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 0.35rem;
    text-align: start;
  }
  .disclosure { color: var(--accent); font-size: 1.2em; line-height: 1; }
  .snapshot-stats { display: block; font-size: 0.91em; font-weight: 650; }
  .snapshot-time {
    display: flex; flex-wrap: wrap; column-gap: 0.5rem;
    font-size: 0.78em; color: var(--muted); font-variant-numeric: tabular-nums;
  }
  .snapshot-time time { overflow-wrap: anywhere; }
  footer {
    border-radius: 0.7rem 0.7rem 0 0;
    display: grid;
    gap: 0.35rem;
    padding-block: 0.45rem max(0.5rem, env(safe-area-inset-bottom));
  }
  .actions {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));
    gap: 0.35rem;
  }
  .actions button, .danger-action { font-size: 0.875em; font-weight: 650; }
  .primary {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 17%, var(--surface));
  }
  .danger h2 { font-size: 1em; margin-block: 0.15rem 0.3rem; }
  .danger, button.danger-action {
    border: 1px solid color-mix(in srgb, var(--danger) 62%, var(--border));
    background: color-mix(in srgb, var(--danger) 12%, var(--surface));
  }
  .danger { border-radius: 0.55rem; padding: 0.55rem 0.65rem; }
  .danger p { color: var(--text); }
  .error { color: var(--text); border-inline-start: 2px solid var(--danger); padding-inline-start: 0.4rem; }
  .comparison { width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 0.85em; }
  .comparison :is(th, td) { padding: 0.3rem 0.24rem; border-bottom: 1px solid var(--border); overflow-wrap: anywhere; }
  .comparison thead th {
    position: sticky; top: 0; z-index: 1;
    background: var(--page); text-align: end; vertical-align: bottom;
  }
  .comparison h2 { font: 680 1em/1.25 system-ui, sans-serif; }
  .comparison thead th:first-child { width: 39%; text-align: start; }
  .comparison tbody th { font-weight: 500; color: var(--muted); text-align: start; }
  .comparison td { text-align: end; font-variant-numeric: tabular-nums; }
  .summary h2 { font-size: 1em; }
  .summary dl { margin: 0.25rem 0 0; }
  .summary dl div { display: flex; justify-content: space-between; gap: 0.65rem; padding: 0.16rem 0; }
  .summary dd { margin: 0; text-align: end; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
`

const failure = code => Object.assign(new Error(code), { code })

const relativeAge = (savedAt, now) => {
  const minutes = Math.max(0, Math.floor((now - Date.parse(savedAt)) / 60_000))
  if (minutes < 1) return 'Just now'
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const units = days ? [[days, 'd'], [hours % 24, 'hr']] : [[hours, 'hr'], [minutes % 60, 'min']]
  return units.filter(([value]) => value).map(([value, unit]) => `${value} ${unit}`).join(' ') + ' ago'
}

const SnapshotTime = ({ copy, now, label }) => <small className="snapshot-time">
  {label && <span>{label}</span>}
  <span>{relativeAge(copy.savedAt, now)}</span>
  <time dateTime={copy.savedAt}>{new Date(copy.savedAt).toLocaleString()}</time>
</small>

const compactProgress = summary => {
  const named = (value, label) => `${formatAmount(value)} ${label}${value === 1 ? '' : 's'}`
  const stats = summary.factoryUnlocked ? [
    `${formatMoneyBalance(summary.factoryBits)} Factory`,
    ...(summary.purges || summary.purgePoints || summary.reboots ? [`${formatAmount(summary.purgePoints)} PP`] : []),
    summary.reboots ? named(summary.reboots, 'Reboot') : summary.purges ? named(summary.purges, 'Purge') : null,
  ] : [`${formatMoneyBalance(summary.streamCapacity)} Stream capacity`]
  if (stats.filter(Boolean).length < 3) stats.push(named(summary.achievements, 'achievement'))
  return stats.filter(Boolean).join(' · ')
}

const progressStats = summary => ({
  balance: [summary.factoryUnlocked ? 'Factory balance' : 'Data Stream',
    formatMoneyBalance(summary.factoryUnlocked ? summary.factoryBits : summary.streamBits)],
  capacity: ['Stream capacity', formatMoneyBalance(summary.streamCapacity)],
  purges: ['Purges', formatAmount(summary.purges)],
  pp: ['PP', formatAmount(summary.purgePoints)],
  reboots: ['Reboots', formatAmount(summary.reboots)],
  ...(summary.reboots ? { kernels: ['Kernels', formatAmount(summary.kernels)] } : {}),
  achievements: ['Achievements', summary.achievements],
  challenges: ['Challenges cleared', summary.challenges],
  sprints: ['Sprints won', summary.sprints],
  problems: ['Problems scored', summary.problems],
})

const ProgressSummary = ({ title, state }) => <section className="summary">
  <h2>{title}</h2>
  {!state ? <p>Progress is unavailable.</p> :
    <dl>{Object.values(progressStats(summarizeICloudProgress(state))).map(([name, value]) =>
      <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>}
</section>

const ProgressComparison = ({ current, snapshot }) => {
  const local = current ? progressStats(summarizeICloudProgress(current)) : {}
  const remote = snapshot ? progressStats(summarizeICloudProgress(snapshot)) : {}
  const fields = [...new Set([...Object.keys(local), ...Object.keys(remote)])]
  return <table className="comparison" aria-label="Progress comparison">
    <thead><tr><th scope="col">Progress</th><th scope="col"><h2>On this device</h2></th>
      <th scope="col"><h2>Selected snapshot</h2></th></tr></thead>
    <tbody>{fields.map(key => {
      const label = local[key]?.[0] !== remote[key]?.[0] && local[key] && remote[key] ? 'Balance' :
        (local[key] ?? remote[key])[0]
      return <tr key={key}><th scope="row">{label}</th><td>{local[key]?.[1] ?? '—'}</td><td>{remote[key]?.[1] ?? '—'}</td></tr>
    })}</tbody>
  </table>
}

const SnapshotScreen = ({ title, titleId, titleRef, bodyRef, children, actions, busy, error }) => {
  const native = Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('NativeAppNav')
  const [hidden, setHidden] = useState(false)
  useLayoutEffect(() => {
    if (!native) return undefined
    let active = true
    // A WebView reload does not reliably run the old React tree's cleanup.
    // Hide the old UIKit bar even though AppNav is not mounted on this screen.
    NativeAppNav.hide().then(() => {
      if (active) setHidden(true)
    }).catch(() => {}) // Keep the bottom clearance if the bridge is unavailable.
    return () => { active = false }
  }, [native])
  return <Page data-nav-overlay data-native-nav-pending={native && !hidden ? '' : undefined}>
    <section className="frame" aria-labelledby={titleId}>
      <header>
        <div className="eyebrow"><span aria-hidden="true">☁</span> iCloud Sync</div>
        <h1 id={titleId} ref={titleRef} tabIndex={-1}>{title}</h1>
      </header>
      <div className="content" role="region" aria-label="Snapshot content" ref={bodyRef} tabIndex={0}>{children}</div>
      <footer aria-label="Snapshot actions">
        {busy && <p role="status">Working with iCloud…</p>}
        {error && <p className="error" role="alert">{error}</p>}
        {actions}
      </footer>
    </section>
  </Page>
}

const StartupICloudRecovery = ({ slotId, resolution, onContinue }) => {
  const [options, setOptions] = useState(null)
  const [selected, setSelected] = useState(null)
  const [forceTarget, setForceTarget] = useState(null)
  const [mustReload, setMustReload] = useState(false)
  const forceHeading = useRef(null)
  const reviewHeading = useRef(null)
  const content = useRef(null)
  const selectedTrigger = useRef(null)
  const snapshotButtons = useRef(new Map())
  const dangerTrigger = useRef(null)
  useEffect(() => {
    if (content.current) content.current.scrollTop = 0
    if (forceTarget) forceHeading.current?.focus()
    else if (selected) reviewHeading.current?.focus()
  }, [forceTarget, selected])
  const [previewById, setPreviewById] = useState({})
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const request = useRef(null)
  const run = async action => {
    if (request.current) return
    request.current = true
    setError(null)
    setBusy(true)
    try { await action() } catch (reason) {
      if (['reconciliation_applied', 'reconciliation_pending'].includes(reason?.code)) setMustReload(true)
      setError(describeICloudBackupError(reason?.code))
    }
    finally {
      request.current = null
      setBusy(false)
    }
  }

  const loadOptions = () => run(async () => {
    const backend = await loadICloudBackup()
    const checkpoint = loadICloudSyncCheckpoint(slotId)
    if (!backend || !checkpoint || getActiveSlotId() !== slotId) throw failure('save_changed')
    const remote = await backend.inspect({ slotId })
    if (remote.accountToken !== checkpoint.base.accountToken) throw failure('account_changed')
    if (!remote.version) throw failure('backup_changed')
    const generation = getReconciliationGeneration(remote)
    if (generation !== getReconciliationGeneration(checkpoint.base)) throw failure('reconciliation_pending')
    const listing = await backend.recoveryList({ slotId, accountToken: remote.accountToken })
    if (getReconciliationGeneration(listing) !== generation) throw failure('reconciliation_pending')
    const { entries, devices } = listing
    const now = Date.now()
    const agreement = iCloudSnapshotAgreement(devices, remote.version, now, remote.savedAt)
    setOptions({ backend, checkpoint, remote, agreement, now,
      rows: iCloudRecoveryOptions(entries, SAVE_SCHEMA_VERSION, now, agreement) })
  })

  const autoOpened = useRef(false)
  useEffect(() => {
    if (resolution !== 'requested' || autoOpened.current) return
    autoOpened.current = true
    void loadOptions()
  }, [resolution])

  useEffect(() => {
    if (!options) return
    const { backend, checkpoint, remote, rows } = options
    const queue = rows.filter(row => row.copy)
    let cancelled = false
    const isCurrent = () => !cancelled && getActiveSlotId() === slotId &&
      loadICloudSyncCheckpoint(slotId)?.raw === checkpoint.raw
    // Preview only the chosen list entries, not the whole archive. Keep reads
    // bounded and independent of both review and the Continue playing button.
    const readNext = async () => {
      while (queue.length && isCurrent()) {
        const { id, copy } = queue.shift()
        let summary = null
        try {
          const { payload } = await backend.recoveryRead({
            slotId, accountToken: remote.accountToken, key: copy.key, version: copy.version,
          })
          const parsed = parseImportedGame(payload)
          if (parsed.ok) summary = summarizeICloudProgress(parsed.state)
        } catch { /* the player can still tap to retry the full read */ }
        if (isCurrent()) setPreviewById(previous => ({ ...previous, [id]: summary }))
      }
    }
    void readNext()
    void readNext()
    return () => { cancelled = true }
  }, [options, slotId])

  const review = (label, copy) => run(async () => {
    if (!options || !copy) return
    const { backend, checkpoint, remote } = options
    const stillCurrent = () => getActiveSlotId() === slotId &&
      loadICloudSyncCheckpoint(slotId)?.raw === checkpoint.raw
    if (!stillCurrent()) throw failure('save_changed')
    const { payload } = await backend.recoveryRead({
      slotId, accountToken: remote.accountToken, key: copy.key, version: copy.version,
    })
    if (!stillCurrent()) throw failure('save_changed')
    const parsed = parseImportedGame(payload)
    if (!parsed.ok) throw failure(parsed.reason)
    setSelected({ label, copy, snapshotState: parsed.state, currentState: loadGameState() })
  })

  const restore = () => run(async () => {
    if (!options || !selected) return
    const { backend, checkpoint, remote } = options
    const stillCurrent = () => getActiveSlotId() === slotId &&
      loadICloudSyncCheckpoint(slotId)?.raw === checkpoint.raw
    if (!stillCurrent()) throw failure('save_changed')
    const address = { slotId, accountToken: remote.accountToken }
    const owner = await backend.foreground?.({ ...address, active: true })
    if (owner?.otherActive || (backend.foreground && !owner)) throw failure('another_device_active')
    if (!stillCurrent()) throw failure('save_changed')
    const { payload } = await backend.recoveryRead({ ...address, key: selected.copy.key, version: selected.copy.version })
    const parsed = parseImportedGame(payload)
    const local = loadGameState()
    if (!parsed.ok || !local) throw failure('invalid_backup')
    const before = serializeSaveForExport(local)
    if (!stillCurrent()) throw failure('save_changed')
    const saved = await backend.protectConflict({ ...address, version: remote.version,
      payload: before, schemaVersion: SAVE_SCHEMA_VERSION })
    if (!saved?.protected || !stillCurrent()) throw failure('save_changed')
    const replacement = serializeSaveForExport(parsed.state)
    const hash = await hashICloudProgress(replacement, backend)
    if (!stillCurrent()) throw failure('save_changed')
    // First commit locally. A failed upload leaves the pre-restore copy in
    // native recovery. On success a new shared version prevents the other
    // device from silently preferring newer-looking abandoned progress.
    const result = importICloudSaveJson(replacement, slotId)
    if (!result.ok) throw failure(result.reason)
    let uploaded
    try {
      uploaded = await backend.backup({ ...address, version: remote.version,
        payload: replacement, schemaVersion: SAVE_SCHEMA_VERSION, ...reconciliationStamp(remote),
        ...(backend.foreground ? { requiresForeground: true } : {}) })
    } catch (reason) {
      importICloudSaveJson(before, slotId)
      throw reason
    }
    if (!uploaded?.version || !stillCurrent()) {
      if (stillCurrent()) importICloudSaveJson(before, slotId)
      throw failure('save_changed')
    }
    if (!saveICloudSyncCheckpoint(slotId, {
      accountToken: remote.accountToken, version: uploaded.version, localHash: hash, ...reconciliationStamp(remote),
    }, checkpoint.raw)) throw failure('storage_error')
    const written = loadICloudSyncCheckpoint(slotId)
    onContinue(written ? { slotId, raw: written.raw } : null)
  })

  const stageForce = source => {
    if (!options?.backend.forceReconcile || busy) return
    const state = source === 'snapshot' ? selected?.snapshotState : loadGameState()
    if (!state) { setError(describeICloudBackupError('invalid_backup')); return }
    setError(null)
    setForceTarget({ source, state })
  }

  const forceReconcile = () => run(async () => {
    if (!options?.backend.forceReconcile || !forceTarget) return
    const { backend, checkpoint, remote } = options
    const stillCurrent = () => getActiveSlotId() === slotId && document.visibilityState !== 'hidden' &&
      loadICloudSyncCheckpoint(slotId)?.raw === checkpoint.raw
    if (!stillCurrent()) throw failure('save_changed')
    const address = { slotId, accountToken: remote.accountToken }
    // CloudKit's expected version and the slot's foreground lease are checked
    // natively again at commit. Do not edit the local slot before the CAS wins.
    const ownership = await backend.foreground?.({ ...address, active: true })
    if (!ownership || ownership.otherActive) throw failure('another_device_active')
    const replacement = serializeSaveForExport(forceTarget.state)
    if (forceTarget.source === 'device') {
      const current = loadGameState()
      if (!current || serializeSaveForExport(current) !== replacement) throw failure('save_changed')
    } else {
      const { payload } = await backend.recoveryRead({ ...address, key: selected.copy.key, version: selected.copy.version })
      const parsed = parseImportedGame(payload)
      if (!parsed.ok || serializeSaveForExport(parsed.state) !== replacement) throw failure('backup_changed')
    }
    const localHash = await hashICloudProgress(replacement, backend)
    if (!stillCurrent()) throw failure('save_changed')
    let committed
    try {
      committed = await backend.forceReconcile({
        ...address, version: remote.version, payload: replacement, schemaVersion: SAVE_SCHEMA_VERSION,
        ...reconciliationStamp(remote),
      })
    } catch (reason) {
      // A transport error can arrive after a server commit. Never offer to
      // retry or resume the old branch unless the same old tag is verified.
      const observed = await backend.inspect({ slotId }).catch(() => null)
      if (observed?.accountToken !== remote.accountToken || observed.version !== remote.version ||
          getReconciliationGeneration(observed) !== getReconciliationGeneration(remote)) {
        throw failure('reconciliation_pending')
      }
      throw reason
    }
    const committedGeneration = getReconciliationGeneration(committed)
    if (!committed?.version || committedGeneration !== getReconciliationGeneration(remote) + 1 || !stillCurrent()) {
      throw failure('reconciliation_applied')
    }
    if (!importICloudSaveJson(replacement, slotId).ok || !saveICloudSyncCheckpoint(slotId, {
      accountToken: remote.accountToken, version: committed.version, localHash, ...reconciliationStamp(committed),
    }, checkpoint.raw)) throw failure('reconciliation_applied')
    const written = loadICloudSyncCheckpoint(slotId)
    if (!written) throw failure('reconciliation_applied')
    onContinue({ slotId, raw: written.raw })
  })

  const reopen = () => {
    clearICloudRecoveryRequest()
    window.location.reload()
  }

  if (mustReload) return <SnapshotScreen title="Reload shared progress" titleId="icloud-reopen-title"
    bodyRef={content} error={error} actions={<button type="button" className="primary" onClick={reopen}>Reopen TENS</button>}>
    <p>Reopen the game to check the shared save before continuing.</p>
  </SnapshotScreen>

  if (forceTarget) return <SnapshotScreen title="Replace shared progress?" titleId="icloud-force-title" titleRef={forceHeading}
    bodyRef={content} busy={busy} error={error} actions={<div className="actions">
      <button type="button" className="danger-action" disabled={busy} onClick={forceReconcile}>Replace progress on all devices</button>
      <button type="button" disabled={busy} onClick={() => { setError(null); setForceTarget(null); requestAnimationFrame(() => dangerTrigger.current?.focus()) }}>Cancel</button>
    </div>}>
    <div className="danger">
      <h2>Danger: other progress will be replaced</h2>
      <p>This makes the chosen progress the shared save for this slot. Linked devices replace their progress when they next sync, including play while offline. Conflicting copies are cleared. Timed snapshots are kept.</p>
    </div>
    {forceTarget.source === 'snapshot' && <SnapshotTime copy={selected.copy} now={options.now} label={selected.label} />}
    <ProgressSummary title={forceTarget.source === 'device' ? 'Use this device’s progress' : 'Use the selected snapshot'} state={forceTarget.state} />
  </SnapshotScreen>

  const title = selected ? 'Use this snapshot?' : options || resolution === 'requested' ? 'Snapshots' : 'Different progress on your devices'
  const canOpen = !options && (resolution !== 'requested' || error)
  const actions = selected ? <>
    <div className="actions">
      <button type="button" className="primary" disabled={busy} onClick={restore}>Use this snapshot</button>
      <button type="button" disabled={busy} onClick={() => {
        setSelected(null)
        setError(null)
        requestAnimationFrame(() => snapshotButtons.current.get(selectedTrigger.current)?.focus())
      }}>Cancel</button>
    </div>
    {options?.backend.forceReconcile && <button type="button" className="danger-action" ref={dangerTrigger}
      disabled={busy} onClick={() => stageForce('snapshot')}>Use this snapshot on all devices…</button>}
  </> : <>
    <div className="actions">
      {canOpen && <button className="primary" type="button" disabled={busy}
        onClick={loadOptions}>{resolution === 'requested' ? 'Try again' : 'Review snapshots'}</button>}
      <button className={canOpen ? undefined : 'primary'} type="button" disabled={busy}
        onClick={() => onContinue(null)}>Continue playing</button>
    </div>
    {options?.backend.forceReconcile && <button type="button" className="danger-action" ref={dangerTrigger}
      disabled={busy} onClick={() => stageForce('device')}>Use this device’s progress everywhere…</button>}
  </>

  return <SnapshotScreen title={title} titleId="icloud-recovery-title" titleRef={reviewHeading} bodyRef={content}
    busy={busy} error={error} actions={actions}>
    {!options && resolution !== 'requested' && <>
      {resolution === 'unresolved'
        ? <p>Both devices made progress. Neither copy has been replaced.</p>
        : <p>TENS continued with the progress {resolution === 'resolved_local' ? 'on this device' : 'from iCloud'}. Both previous copies were kept in Snapshots.</p>}
      <p>You can review them now or later in Settings → iCloud Sync → Snapshots.</p>
    </>}
    {options && !selected && options.agreement.activeCount > 1 &&
      <p>{options.agreement.activeCount} devices seen this week</p>}
    {options && !selected && <ul>{options.rows.map(({ id, label, copy }) => {
      const preview = previewById[id]
      const source = typeof id === 'string' ? label : null
      return <li key={id}>
        <button type="button" className="snapshot-row" disabled={!copy || busy} ref={node => {
          if (node) snapshotButtons.current.set(id, node)
          else snapshotButtons.current.delete(id)
        }} onClick={() => {
          selectedTrigger.current = id
          void review(source, copy)
        }}>
          <span>
            <span className="snapshot-stats">{copy
              ? preview ? compactProgress(preview) : preview === null ? 'Stats unavailable' : 'Loading stats…'
              : label}</span>
            {copy ? <SnapshotTime copy={copy} now={options.now} label={source} />
              : <small className="snapshot-time">Not available yet</small>}
          </span>
          {copy && <span className="disclosure" aria-hidden="true">›</span>}
        </button>
      </li>
    })}</ul>}
    {selected && <>
      <SnapshotTime copy={selected.copy} now={options.now} label={selected.label} />
      <ProgressComparison current={selected.currentState} snapshot={selected.snapshotState} />
      <p>Using this snapshot replaces the current shared progress. Your current copies will still be available in Snapshots.</p>
    </>}
  </SnapshotScreen>
}

export default StartupICloudRecovery
