import { useEffect, useId, useRef, useState } from 'react'
import styled from 'styled-components'
import ConfirmDialog from 'components/ConfirmDialog'
import { formatAmount, formatMoneyBalance } from 'game/engine/format'
import { getActiveSlotId, loadICloudPriorSave, parseImportedGame, SAVE_SCHEMA_VERSION } from 'game/storage'
import { describeICloudBackupError } from 'services/iCloudBackup'
import { iCloudRecoveryOptions, summarizeICloudProgress } from 'services/iCloudRecovery'
import { describeDeviceBackup } from 'services/useICloudDeviceBackup'
import { Row, StatusText } from './styles'

const Panel = styled.section`
  display: grid;
  gap: .55rem;
  min-width: 0;

  p, ul, h3, h4 { margin: 0; overflow-wrap: anywhere; }
  form { align-items: end; display: flex; flex-wrap: wrap; gap: .45rem; }
  form label { display: grid; flex: 1 1 10rem; gap: .2rem; }
  form input { background: transparent; border: 1px solid ${p => p.theme.color.border};
    border-radius: .5rem; color: ${p => p.theme.color.text}; font: inherit; min-height: 44px; min-width: 0; padding-inline: .5rem; }
  form button { flex: 0 1 auto; width: auto; }
  ul { display: grid; gap: .2rem; list-style: none; padding: 0; }
  small { color: ${p => p.theme.color.textMuted}; display: block; }
`

const DeviceRow = styled(Row)`
  flex-wrap: nowrap;
  gap: .75rem;
  min-height: 44px;
`

const Action = styled.button`
  background: transparent;
  border: 1px solid ${p => p.theme.color.border};
  border-radius: .5rem;
  color: ${p => p.theme.color.text};
  cursor: pointer;
  font: inherit;
  min-height: 44px;
  min-width: 44px;
  overflow-wrap: anywhere;
  padding: .35rem .6rem;
  text-align: start;
  width: 100%;
  &:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
  &:disabled { opacity: .6; cursor: default; }
`

const ProgressStats = styled.dl`
  display: grid;
  gap: .3rem;
  margin: 0;
  > div { display: flex; flex-wrap: wrap; gap: .2rem .8rem; justify-content: space-between; }
  dd { margin: 0; }
`

const failure = code => Object.assign(new Error(code), { code })
const byTime = (a, b) => Date.parse(b.savedAt) - Date.parse(a.savedAt)
const validEntry = entry => entry && typeof entry.id === 'string' && typeof entry.name === 'string' &&
  typeof entry.version === 'string' && Number.isFinite(Date.parse(entry.savedAt))
const dateLabel = savedAt => Number.isFinite(Date.parse(savedAt)) ? new Date(savedAt).toLocaleString() : null
const age = savedAt => {
  const min = Math.max(0, Math.round((Date.now() - Date.parse(savedAt)) / 60_000))
  if (min < 1) return 'Just now'
  const value = min >= 1440 ? [Math.floor(min / 1440), 'day'] : min >= 60 ? [Math.floor(min / 60), 'hour'] : [min, 'minute']
  return new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' }).format(-value[0], value[1])
}
const snapshotKey = row => `${row.id}:${row.snapshotKey ?? 'latest'}:${row.version}`

const SnapshotTime = ({ savedAt }) => <small>{age(savedAt)} · <time dateTime={savedAt}>{dateLabel(savedAt)}</time></small>

const Stats = ({ state }) => {
  const s = summarizeICloudProgress(state)
  const lines = [
    [s.factoryUnlocked ? 'Factory balance' : 'Data Stream balance', formatMoneyBalance(s.factoryUnlocked ? s.factoryBits : s.streamBits)],
    ['Stream capacity', formatMoneyBalance(s.streamCapacity)],
    ['Achievements', s.achievements],
    ...(s.factoryUnlocked ? [['Purges', s.purges], ['Purge Points', formatAmount(s.purgePoints)], ['Challenges cleared', s.challenges]] : []),
    ...(s.reboots ? [['Reboots', s.reboots]] : []),
    ...(s.sprints ? [['Sprints won', s.sprints]] : []),
    ...(s.problems ? [['Problems scored', s.problems]] : []),
  ]
  return <ProgressStats>{lines.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</ProgressStats>
}

export default function ICloudDeviceBackupSection({ backend, game, slotId, sync }) {
  const label = useId()
  const statusId = useId()
  const choiceId = useId()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failureText, setFailureText] = useState(null)
  const [notice, setNotice] = useState(null)
  const [alias, setAlias] = useState(sync.deviceName)
  const rename = event => {
    event.preventDefault()
    void perform(async current => {
      if (!(await sync.renameDevice(alias))) throw failure('storage_error')
      if (current()) setNotice('Device name saved.')
    })
  }
  const [result, setResult] = useState(null)
  const [selected, setSelected] = useState(null)
  const [timed, setTimed] = useState(null)
  const [prior, setPrior] = useState(() => loadICloudPriorSave(slotId))
  const [overwriteOpen, setOverwriteOpen] = useState(false)
  const epoch = useRef(0)
  const operation = useRef(false)
  const backRef = useRef(null)
  const slotName = game.savesMeta?.slots?.find(s => s.id === slotId)?.name ?? `Game ${Number(slotId) + 1}`
  useEffect(() => () => { epoch.current += 1 }, [])

  const perform = async work => {
    if (operation.current) return
    operation.current = true
    const token = ++epoch.current
    const current = () => epoch.current === token && getActiveSlotId() === slotId
    setBusy(true)
    setFailureText(null)
    setNotice(null)
    try {
      await work(current)
    } catch (error) {
      if (!current()) return
      setFailureText(describeICloudBackupError(error?.code ?? 'server_error'))
      if (['backup_changed', 'account_changed', 'save_changed'].includes(error?.code)) {
        setSelected(null)
        setResult(null)
        setTimed(null)
      }
    } finally {
      operation.current = false
      if (epoch.current === token) setBusy(false)
    }
  }

  const refresh = () => perform(async current => {
    setSelected(null)
    setTimed(null)
    setResult(null)
    setOpen(true)
    const list = await backend.deviceList({ slotId })
    if (!current()) return
    if (typeof list?.accountToken !== 'string' || !Array.isArray(list.entries)) throw failure('invalid_backup')
    setResult({ ...list, entries: list.entries.filter(validEntry).sort(byTime) })
  })

  const readSource = async source => {
    if (source.id === 'local-prior') {
      const actual = loadICloudPriorSave(slotId)
      if (actual?.savedAt !== source.savedAt || actual?.payload !== source.payload) throw failure('save_changed')
      return actual.payload
    }
    if (source.schemaVersion > SAVE_SCHEMA_VERSION) throw failure('incompatible_backup')
    const response = await backend.deviceRead({
      slotId, accountToken: source.accountToken, sourceId: source.id, version: source.version,
      ...(source.snapshotKey ? { snapshotKey: source.snapshotKey } : {}),
    })
    if (typeof response?.payload !== 'string') throw failure('invalid_backup')
    return response.payload
  }

  const review = source => perform(async current => {
    setSelected(null)
    const bound = { ...source, accountToken: result?.accountToken }
    const data = await readSource(bound)
    if (!current()) return
    const parsed = parseImportedGame(data)
    if (!parsed.ok) throw failure(parsed.reason)
    setSelected({ ...bound, state: parsed.state })
  })

  const history = source => perform(async current => {
    setSelected(null)
    setTimed(null)
    const accountToken = result?.accountToken
    const response = await backend.deviceHistory({ slotId, accountToken, sourceId: source.id })
    if (!current()) return
    const entries = (Array.isArray(response?.entries) ? response.entries : []).filter(validEntry)
      .map(entry => ({ ...entry, key: entry.snapshotKey }))
    const options = iCloudRecoveryOptions(entries, SAVE_SCHEMA_VERSION)
    setTimed({ id: source.id, name: source.name, options })
  })

  const replace = () => perform(async current => {
    const target = selected
    if (!target) return
    const apply = game.prepareICloudRestore()
    if (!apply) throw failure('save_changed')
    // Re-read revision and account after the separate confirmation. A stale
    // preview never grants authority to import a newer or different snapshot.
    const payload = await readSource(target)
    if (!current()) return
    const imported = apply(payload, true)
    if (!imported?.ok) throw failure(imported?.reason ?? 'storage_error')
    setPrior(loadICloudPriorSave(slotId))
    setSelected(null)
    setNotice(`Replaced progress in ${slotName}. The previous local save is in Snapshots.`)
    if (backRef.current?.isConnected) backRef.current.focus()
    sync.afterCopy(target.id === result?.localId && !target.snapshotKey
      ? { accountToken: target.accountToken, version: target.version } : null)
  })

  const closePreview = () => { if (!operation.current) setSelected(null) }
  const renderSource = row => <li key={snapshotKey(row)}>
    <section aria-label={row.name}>
      <h4>{row.name}</h4>
      <Action aria-label={`Review latest backup: ${row.name}`} disabled={busy} onClick={() => review(row)}>
        Latest backup <SnapshotTime savedAt={row.savedAt} />
      </Action>
      <Action disabled={busy} onClick={() => history(row)}>View timed snapshots: {row.name}</Action>
      {timed?.id === row.id && <section aria-label={`Timed snapshots: ${timed.name}`}>
        <h4>Timed snapshots</h4>
        <ul>{timed.options.map(({ id, label: period, copy }) => <li key={id}>
          <Action disabled={busy || !copy} onClick={() => review({ ...copy, name: timed.name })}>
            {period} {copy ? <SnapshotTime savedAt={copy.savedAt} /> : <small>No saved snapshot</small>}
          </Action>
        </li>)}</ul>
      </section>}
    </section>
  </li>
  const entries = result?.entries ?? []
  return <Panel aria-label="iCloud Backup">
    <DeviceRow>
      <div>
        <p id={label}>iCloud Backup</p>
        <StatusText id={statusId}>{sync.busy ? 'Checking iCloud…' : describeDeviceBackup(sync.status)}</StatusText>
        {dateLabel(sync.savedAt) ? <small>Last backup: {dateLabel(sync.savedAt)}</small> : null}
      </div>
    </DeviceRow>
    {sync.status === 'backup_changed' && <Action disabled={busy || sync.busy} onClick={() => setOverwriteOpen(true)}>
      Back up this progress instead <small>Replaces this device’s latest iCloud backup. Other devices don’t change.</small>
    </Action>}
    <Action ref={backRef} aria-expanded={open} aria-controls={choiceId} disabled={busy}
      onClick={() => {
        if (open) { setOpen(false); setSelected(null); setTimed(null); setFailureText(null) }
        else void refresh()
      }}>Snapshots <small>Restore a save from another device, or review this device’s backups.</small></Action>
    {open && <section id={choiceId} aria-label="Snapshots" aria-busy={busy}>
      <p>Showing backups for {slotName} (slot {Number(slotId) + 1}).</p>
      <Action disabled={busy} onClick={refresh}>Refresh iCloud backups</Action>
      <h3>This device</h3>
      <form onSubmit={rename}>
        <label>Device name <input value={alias ?? ''} maxLength={40} onChange={e => setAlias(e.target.value)}
          placeholder="Use Apple device type" /></label>
        <Action type="submit" disabled={busy || (alias ?? '').trim() === (sync.deviceName ?? '')}>Save device name</Action>
      </form>
      <ul>{entries.filter(row => row.id === result?.localId).map(renderSource)}
        {prior && <li><Action disabled={busy} onClick={() => review({
          ...prior, id: 'local-prior', name: 'Before last replacement',
        })}>Before last replacement <SnapshotTime savedAt={prior.savedAt} /></Action></li>}
      </ul>
      <h3>Other devices</h3>
      <ul>{entries.filter(row => row.id !== result?.localId).map(renderSource)}</ul>
      {result && !entries.some(row => row.id !== result.localId) && <p>No other device backups yet.</p>}
    </section>}
    <ConfirmDialog open={Boolean(selected)} title={selected ? `Review ${selected.name}` : 'Review snapshot'}
      confirmLabel="Replace progress on this device" confirmVariant="danger" confirmDisabled={busy}
      cancelDisabled={busy} trackCancellation={false} onConfirm={replace} onCancel={closePreview}>
      {selected && <>
        <SnapshotTime savedAt={selected.savedAt} />
        <Stats state={selected.state} />
        <p>Replacing progress overwrites {slotName} on this device only. The source does not change. A copy of your current progress is kept on this device.</p>
        {failureText && <StatusText role="alert">{failureText}</StatusText>}
      </>}
    </ConfirmDialog>
    <ConfirmDialog open={overwriteOpen} title="Back up this progress instead?"
      confirmLabel="Replace this device’s backup" confirmVariant="danger" confirmDisabled={sync.busy}
      cancelDisabled={sync.busy} trackCancellation={false}
      onConfirm={async () => { if (await sync.backUpThisProgress()) setOverwriteOpen(false) }}
      onCancel={() => setOverwriteOpen(false)}>
      <p>The iCloud backup from this device will be replaced with the progress on this device now. Backups from other devices don’t change, and this device’s timed snapshots stay in Snapshots.</p>
    </ConfirmDialog>
    {busy && <StatusText role="status">Checking iCloud…</StatusText>}
    {failureText && !selected && <StatusText role="alert">{failureText}</StatusText>}
    {notice && <StatusText role="status">{notice}</StatusText>}
  </Panel>
}
