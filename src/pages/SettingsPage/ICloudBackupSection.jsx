import { useEffect, useId, useRef, useState } from 'react'
import styled from 'styled-components'
import Switch from 'components/Switch'
import { getReconciliationGeneration, loadICloudSyncCheckpoint, reconciliationStamp } from 'game/iCloudSyncCheckpoint'
import { parseImportedGame, SAVE_SCHEMA_VERSION } from 'game/storage'
import { describeICloudBackupError } from 'services/iCloudBackup'
import Button from 'components/Button'
import { chooseICloudProgress, openICloudRecoveryAtLaunch } from 'services/iCloudRecovery'
import { compareICloudSnapshots } from 'services/reconcileICloudSync'
import { describeICloudSync } from 'services/useICloudSync'
import { Row, Section, StatusText } from './styles'

const SyncRow = styled(Row)`
  flex-wrap: nowrap;
  gap: 1rem;
  min-height: 2.75rem;
`

const SyncSwitch = styled(Switch)`
  height: 1.9375rem;
  width: 3.1875rem;

  /* Keep the visible track compact but its phone hit target at least 44pt tall. */
  &::before {
    content: '';
    inset: -0.4375rem 0;
    position: absolute;
  }

  &::after {
    height: 1.6875rem;
    left: ${props => props.$on ? 'calc(100% - 1.8125rem)' : '0.125rem'};
    top: 0.125rem;
    width: 1.6875rem;
  }

  &[aria-disabled='true'] {
    cursor: default;
  }
`

const tagged = code => Object.assign(new Error(code), { code })

// Turning on Sync pairs this device. Players never have to pick between a
// standalone "back up" and "restore" operation to start or resume syncing.
const ICloudBackupSection = ({ backend, game, slotId, sync }) => {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null)
  const pending = useRef(false)
  const label = useId()
  const description = useId()
  const linked = Boolean(sync?.linked)
  const syncStatus = sync?.status
  const [cloudSnapshot, setCloudSnapshot] = useState(null)
  useEffect(() => {
    if (!linked) return undefined
    let current = true
    const account = loadICloudSyncCheckpoint(slotId)?.base.accountToken
    if (account) void backend.inspect({ slotId }).then(remote => {
      if (!current) return
      const date = remote?.accountToken === account && Date.parse(remote.savedAt)
      setCloudSnapshot(Number.isFinite(date) && date > 0 ? { slotId, date } : null)
    }, () => { if (current) setCloudSnapshot(null) })
    return () => { current = false }
  }, [backend, linked, slotId, syncStatus])

  const toggle = async () => {
    if (!sync || pending.current || sync.busy) return
    setStatus(null)
    if (linked) {
      if (!sync.stop()) setStatus({ error: true, message: describeICloudSync('storage_error') })
      return
    }
    const release = sync.reserveManual()
    if (!release) return
    pending.current = true
    setBusy(true)
    try {
      const local = game.prepareCloudUpload()
      const restore = game.prepareICloudRestore()
      if (!local || !restore) throw tagged('save_changed')
      const remote = await backend.inspect({ slotId })
      const snapshot = { slotId, accountToken: remote.accountToken, ...reconciliationStamp(remote) }
      if (!remote.accountToken) throw tagged('no_account')
      if (remote.version) snapshot.version = remote.version
      if (remote.schemaVersion > SAVE_SCHEMA_VERSION) throw tagged('incompatible_backup')
      if ((await backend.foreground?.({ ...snapshot, active: true }))?.otherActive) {
        setStatus({ error: false, message: 'Close TENS on your other device, then turn Sync on again here.' })
        return
      }
      let payload = local()
      if (payload == null) throw tagged('save_changed')
      let version = remote.version
      if (version) {
        const { payload: cloud } = await backend.restore(snapshot)
        payload = local()
        if (payload == null) throw tagged('save_changed')
        const deviceSave = parseImportedGame(payload)
        const cloudSave = parseImportedGame(cloud)
        if (!deviceSave.ok || !cloudSave.ok) throw tagged('invalid_backup')
        const choice = compareICloudSnapshots(payload, cloud, SAVE_SCHEMA_VERSION)
        if (getReconciliationGeneration(remote) > 0 && choice !== 'same') {
          // A device that unlinked or missed a forced reconciliation has no
          // proof its progress descends from that choice. Pair from iCloud.
          if (!window.confirm('A reconciled iCloud save already exists for this slot. Use it and replace this device’s current progress? Your timed snapshots will be kept.')) return
          const rechecked = await backend.inspect({ slotId })
          if (rechecked?.accountToken !== remote.accountToken || rechecked.version !== version ||
              getReconciliationGeneration(rechecked) !== getReconciliationGeneration(remote) || local() == null) {
            throw tagged('save_changed')
          }
          if (!restore(cloud).ok) throw tagged('save_changed')
          payload = game.exportSaveJson()
        } else if (choice !== 'same') {
          const protectedCopies = await backend.protectConflict({
            ...snapshot, payload, schemaVersion: SAVE_SCHEMA_VERSION,
          })
          if (!protectedCopies?.protected || local() == null) throw tagged('save_changed')
          const winner = choice === 'conflict' ? chooseICloudProgress(deviceSave.state, cloudSave.state) : choice
          if (winner === 'cloud_ahead') {
            if (!restore(cloud).ok) throw tagged('save_changed')
            payload = game.exportSaveJson()
          } else {
            version = (await backend.backup({ ...snapshot, payload, schemaVersion: SAVE_SCHEMA_VERSION }))?.version
          }
        }
      } else {
        version = (await backend.backup({ ...snapshot, payload, schemaVersion: SAVE_SCHEMA_VERSION }))?.version
      }
      if (!version || !payload) throw tagged('invalid_backup')
      const result = await sync.completeManual({ ...snapshot, pair: true, version, payload })
      if (result !== 'linked') setStatus({ error: true, message: describeICloudSync(result) })
    } catch (error) {
      setStatus({ error: true, message: describeICloudBackupError(error?.code) })
    } finally {
      release()
      pending.current = false
      setBusy(false)
    }
  }

  const switchStatus = status?.message ?? (busy || sync?.busy ? 'Checking iCloud…' :
    linked ? describeICloudSync(sync.status) : 'Keeps progress in sync on Apple devices using the same account.')
  return <Section aria-label="iCloud Sync section">
    <SyncRow>
      <span id={label}>iCloud Sync</span>
      <SyncSwitch role="switch" aria-labelledby={label} aria-describedby={description}
        aria-checked={linked} aria-disabled={busy || sync?.busy || !sync || undefined}
        $on={linked} onClick={toggle} />
    </SyncRow>
    <StatusText id={description} $error={status?.error} role="status">{switchStatus}</StatusText>
    {linked && cloudSnapshot?.slotId === slotId &&
      <p>Latest iCloud snapshot: {new Date(cloudSnapshot.date).toLocaleString()}.</p>}
    {linked && <Button type="button" variant="ghost" disabled={busy || sync.busy}
      onClick={() => {
        try { openICloudRecoveryAtLaunch(slotId) }
        catch { setStatus({ error: true, message: describeICloudSync('storage_error') }) }
      }}>Snapshots</Button>}
  </Section>
}

export default ICloudBackupSection
