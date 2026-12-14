import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import { getActiveSlotId, importICloudSaveJson, loadGameState, parseImportedGame, SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { getReconciliationGeneration, loadICloudSyncCheckpoint, reconciliationStamp, saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { describeICloudBackupError, loadICloudBackup } from 'services/iCloudBackup'
import { formatAmount, formatMoneyBalance } from 'game/engine/format'
import { clearICloudRecoveryRequest, iCloudRecoveryOptions, iCloudSnapshotAgreement, summarizeICloudProgress } from 'services/iCloudRecovery'
import { hashICloudProgress } from 'services/reconcileICloudSync'

const Page = styled.main`
  display: grid;
  place-items: center;
  padding: max(1.25rem, env(safe-area-inset-top)) 1.25rem max(1.25rem, env(safe-area-inset-bottom));
  min-height: 100dvh;
  background: #101622;
  color: #f1f5ff;
  font: 1rem/1.45 system-ui, sans-serif;
  &, * { box-sizing: border-box; }
  section { width: min(100%, 32rem); }
  ul { display: grid; gap: 0.4rem; padding: 0; list-style: none; }
  button {
    display: block; width: 100%; min-height: 44px; margin-top: 0.5rem; padding: 0.6rem;
    color: inherit; background: #222e47; border: 1px solid #7484a6; border-radius: 0.55rem;
    text-align: left; font: inherit;
  }
  button:disabled { opacity: 0.65; }
  .danger {
    margin-block-start: 1rem; padding-block-start: 0.65rem; border-top: 1px solid #a95e6b;
  }
  .danger h2, button.danger-action { color: #ffd0d7; }
  button.danger-action { background: #49202b; border-color: #cf8192; }
  .danger h2 { font-size: 1rem; margin-block: 0.2rem 0.4rem; }

  button:focus-visible { outline: 2px solid #b9caff; outline-offset: 2px; }
  .snapshot-stats { display: block; font-weight: 650; overflow-wrap: anywhere; }
  .snapshot-time {
    display: flex; flex-wrap: wrap; column-gap: 0.5rem;
    font-size: 0.8125em; color: #c0cce3; font-variant-numeric: tabular-nums;
  }
  .snapshot-time time { overflow-wrap: anywhere; }
  .comparison { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: 1rem; }
  .comparison section { width: 100%; border-top: 1px solid #7484a6; }
  .comparison h2 { font-size: 1rem; }
  .comparison dl { margin: 0; }
  .comparison dl div { display: flex; justify-content: space-between; gap: 0.75rem; padding: 0.18rem 0; }
  .comparison dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }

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

const ProgressSummary = ({ title, state }) => {
  if (!state) return <section><h2>{title}</h2><p>Progress is unavailable.</p></section>
  const summary = summarizeICloudProgress(state)
  const rows = [
    [summary.factoryUnlocked ? 'Factory balance' : 'Data Stream',
      formatMoneyBalance(summary.factoryUnlocked ? summary.factoryBits : summary.streamBits)],
    ['Stream capacity', formatMoneyBalance(summary.streamCapacity)],
    ['Purges', formatAmount(summary.purges)],
    ['PP', formatAmount(summary.purgePoints)],
    ['Reboots', formatAmount(summary.reboots)],
    ...(summary.reboots ? [['Kernels', formatAmount(summary.kernels)]] : []),
    ['Achievements', summary.achievements],
    ['Challenges cleared', summary.challenges],
    ['Sprints won', summary.sprints],
    ['Problems scored', summary.problems],
  ]
  return <section>
    <h2>{title}</h2>
    <dl>{rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
  </section>
}

const StartupICloudRecovery = ({ slotId, resolution, onContinue }) => {
  const [options, setOptions] = useState(null)
  const [selected, setSelected] = useState(null)
  const [forceTarget, setForceTarget] = useState(null)
  const [mustReload, setMustReload] = useState(false)
  const forceHeading = useRef(null)
  const dangerTrigger = useRef(null)
  useEffect(() => { if (forceTarget) forceHeading.current?.focus() }, [forceTarget])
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

  if (mustReload) return <Page><section aria-labelledby="icloud-reopen-title">
    <h1 id="icloud-reopen-title">Reload shared progress</h1>
    <p role="alert">{error}</p>
    <button type="button" onClick={reopen}>Reopen TENS</button>
  </section></Page>

  if (forceTarget) return <Page><section aria-labelledby="icloud-force-title">
    <h1 id="icloud-force-title" ref={forceHeading} tabIndex={-1}>Replace shared progress?</h1>
    {forceTarget.source === 'snapshot' && <p><SnapshotTime copy={selected.copy} now={options.now} label={selected.label} /></p>}
    <ProgressSummary title={forceTarget.source === 'device' ? 'Use this device’s progress' : 'Use the selected snapshot'} state={forceTarget.state} />
    <div className="danger">
      <h2>Danger: other progress will be replaced</h2>
      <p>This makes the chosen progress the shared save for this slot. Linked devices replace their progress when they next sync, including play while offline. Conflicting copies are cleared. Timed snapshots are kept.</p>
      {busy && <p role="status">Working with iCloud…</p>}
      {error && <p role="alert">{error}</p>}
      <button type="button" className="danger-action" disabled={busy} onClick={forceReconcile}>Replace progress on all devices</button>
      <button type="button" disabled={busy} onClick={() => { setError(null); setForceTarget(null); requestAnimationFrame(() => dangerTrigger.current?.focus()) }}>Cancel</button>
    </div>
  </section></Page>

  return <Page>
    <section aria-labelledby="icloud-recovery-title">
      <h1 id="icloud-recovery-title">{selected ? 'Use this snapshot?' : options || resolution === 'requested' ? 'Snapshots' : 'Different progress on your devices'}</h1>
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
          <button type="button" disabled={!copy || busy} onClick={() => review(source, copy)}>
            <span className="snapshot-stats">{copy
              ? preview ? compactProgress(preview) : preview === null ? 'Stats unavailable' : 'Loading stats…'
              : label}</span>
            {copy ? <SnapshotTime copy={copy} now={options.now} label={source} />
              : <small className="snapshot-time">Not available yet</small>}
          </button>
        </li>
      })}</ul>}
      {selected && <>
        <p><SnapshotTime copy={selected.copy} now={options.now} label={selected.label} /></p>
        <div className="comparison">
          <ProgressSummary title="On this device" state={selected.currentState} />
          <ProgressSummary title="Selected snapshot" state={selected.snapshotState} />
        </div>
        <p>Using this snapshot replaces the current shared progress. Your current copies will still be available in Snapshots.</p>
      </>}
      {busy && <p role="status">Working with iCloud…</p>}
      {error && <p role="alert">{error}</p>}
      {selected ? <>
        <button type="button" disabled={busy} onClick={restore}>Use this snapshot</button>
        {options?.backend.forceReconcile && <div className="danger">
          <button type="button" className="danger-action" ref={dangerTrigger} disabled={busy} onClick={() => stageForce('snapshot')}>Use this snapshot on all devices…</button>
        </div>}
        <button type="button" disabled={busy} onClick={() => { setSelected(null); setError(null) }}>Cancel</button>
      </> : <>
        <button type="button" disabled={busy} onClick={() => onContinue(null)}>Continue playing</button>
        {options?.backend.forceReconcile && <div className="danger">
          <button type="button" className="danger-action" ref={dangerTrigger} disabled={busy} onClick={() => stageForce('device')}>Use this device’s progress everywhere…</button>
        </div>}
        {!options && (resolution !== 'requested' || error) && <button type="button" disabled={busy}
          onClick={loadOptions}>{resolution === 'requested' ? 'Try again' : 'Review snapshots'}</button>}
      </>}
    </section>
  </Page>
}

export default StartupICloudRecovery
