import { useEffect, useId, useRef, useState } from 'react'
import styled from 'styled-components'
import Button, { ButtonContent } from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import Switch from 'components/Switch'
import { SAVE_SCHEMA_VERSION } from 'game/storage'
import { describeICloudBackupError } from 'services/iCloudBackup'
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
const backupDate = value => {
  const date = new Date(value)
  return value && !Number.isNaN(date.getTime()) ? date.toLocaleString() : null
}

// The existing manual backups stay usable with automatic sync off. A
// successful, explicitly confirmed manual choice can establish a baseline.
const ICloudBackupSection = ({ backend, game, slotId, sync }) => {
  const [operation, setOperation] = useState(null)
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const [pairing, setPairing] = useState(false)
  const syncLabel = useId()
  const syncDescription = useId()
  const syncSwitch = useRef(null)
  const manualButtons = useRef({})
  const returnToManualButton = useRef(null)
  const mounted = useRef(false)
  const pending = useRef(false)
  const releaseManual = useRef(null)
  const release = () => {
    releaseManual.current?.()
    releaseManual.current = null
  }
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false; release() }
  }, [])

  useEffect(() => {
    if (busy || operation || sync?.busy || !returnToManualButton.current) return
    const kind = returnToManualButton.current
    returnToManualButton.current = null
    // The confirm button unmounted. Restore the initiating control unless the
    // player moved focus during the operation.
    if (document.activeElement === document.body) manualButtons.current[kind]?.focus()
  }, [busy, operation, sync?.busy])

  const run = async action => {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    setStatus(null)
    try {
      const message = await action()
      if (mounted.current && message) setStatus({ error: false, message })
    } catch (error) {
      if (mounted.current) setStatus({ error: true, message: describeICloudBackupError(error?.code) })
    } finally {
      pending.current = false
      if (mounted.current) setBusy(false)
    }
  }

  const review = kind => {
    if (sync && !releaseManual.current) {
      releaseManual.current = sync.reserveManual()
      if (!releaseManual.current) return
    }
    return run(async () => {
      let ready = false
      try {
        const apply = kind === 'backup' ? game.prepareCloudUpload() : game.prepareICloudRestore()
        if (!apply) throw tagged('save_changed')
        const remote = await backend.inspect({ slotId })
        if (!mounted.current) return
        if (kind === 'restore' && !remote.version) return 'No iCloud backup for this slot.'
        if (remote.version && remote.schemaVersion > SAVE_SCHEMA_VERSION) throw tagged('incompatible_backup')
        setOperation({ kind, remote, apply, pair: pairing })
        ready = true
      } finally {
        if (!ready) release()
      }
    })
  }

  const renewSync = async (snapshot, pair, payload) => {
    const result = await sync?.completeManual({ ...snapshot, pair, payload })
    if (!result || result === 'ignored') return ''
    if (result === 'linked') {
      if (mounted.current) setPairing(false)
      // The linked switch and its status already announce that sync is on.
      return ''
    }
    return ' Automatic sync was not updated. ' + describeICloudSync(result)
  }

  const confirm = () => {
    if (!operation || pending.current) return
    setOperation(null)
    const { kind, remote, apply, pair } = operation
    returnToManualButton.current = kind
    const snapshot = { slotId, accountToken: remote.accountToken }
    if (remote.version) snapshot.version = remote.version
    return run(async () => {
      try {
        if (sync && !sync.pauseForManual(remote.accountToken)) throw tagged('storage_error')
        if (kind === 'backup') {
          const payload = apply()
          if (payload == null) throw tagged('save_changed')
          const saved = await backend.backup({ ...snapshot, schemaVersion: SAVE_SCHEMA_VERSION, payload })
          if (!mounted.current || apply() == null) return
          return 'Progress backed up to iCloud.' + await renewSync({ ...snapshot, version: saved?.version }, pair, payload)
        }
        const { payload } = await backend.restore(snapshot)
        if (!mounted.current) return
        if (typeof payload !== 'string') throw tagged('invalid_backup')
        const result = apply(payload)
        if (!result.ok) {
          const code = ['save_changed', 'storage_error'].includes(result.reason) ? result.reason : 'invalid_backup'
          throw tagged(code)
        }
        const restored = game.exportSaveJson?.()
        return 'iCloud backup restored to this slot.' + await renewSync(snapshot, pair, restored)
      } finally {
        release()
      }
    })
  }

  const linked = Boolean(sync?.linked)
  const settingUp = pairing && !linked
  // An in-flight automatic check must not stop the player turning sync off.
  const switchUnavailable = busy || Boolean(operation) || settingUp
  const switchStatus = linked ? (sync.busy ? 'Checking iCloud…' : describeICloudSync(sync.status)) : null
  const changeSync = () => {
    if (switchUnavailable || pending.current) return
    setStatus(null)
    if (linked) sync.stop()
    else setPairing(true)
  }
  const cancelSetup = () => {
    setPairing(false)
    syncSwitch.current?.focus()
  }

  const restoring = operation?.kind === 'restore'
  const replacing = Boolean(operation?.remote.version)
  const date = backupDate(operation?.remote.savedAt)
  return (
    <Section aria-label="iCloud backup section">
      <h2>iCloud backup</h2>
      <p>Use the same Apple Account on your Apple devices. Each slot has its own backup.</p>
      {sync && (
        <>
          <SyncRow>
            <span id={syncLabel}>iCloud Sync</span>
            <SyncSwitch
              ref={syncSwitch}
              role="switch"
              aria-labelledby={syncLabel}
              aria-describedby={settingUp || switchStatus ? syncDescription : undefined}
              aria-checked={linked}
              aria-disabled={switchUnavailable || undefined}
              $on={linked}
              onClick={changeSync}
            />
          </SyncRow>
          {switchStatus && <StatusText id={syncDescription} role="status">{switchStatus}</StatusText>}
          {settingUp && (
            <>
              <StatusText id={syncDescription} role="status">
                Choose a backup or restore below to set the starting copy. Sync stays off until you confirm.
              </StatusText>
              <Row>
                <Button onClick={cancelSetup} disabled={busy || Boolean(operation)} variant="ghost" type="button">
                  <ButtonContent>Cancel setup</ButtonContent>
                </Button>
              </Row>
            </>
          )}
        </>
      )}
      <Row>
        <Button ref={node => { manualButtons.current.backup = node }} disabled={busy || Boolean(operation) || Boolean(sync?.busy)} onClick={() => review('backup')} type="button" variant="neutral">
          <ButtonContent>Back up to iCloud</ButtonContent>
        </Button>
        <Button ref={node => { manualButtons.current.restore = node }} disabled={busy || Boolean(operation) || Boolean(sync?.busy)} onClick={() => review('restore')} type="button" variant="neutral">
          <ButtonContent>Restore from iCloud</ButtonContent>
        </Button>
      </Row>
      {status && <StatusText $error={status.error} role="status">{status.message}</StatusText>}
      <ConfirmDialog
        open={Boolean(operation)}
        onCancel={() => {
          returnToManualButton.current = operation?.kind ?? null
          setOperation(null)
          release()
        }}
        onConfirm={confirm}
        title={restoring ? 'Replace progress in this slot?' : replacing ? 'Replace this iCloud backup?' : 'Back up this slot to iCloud?'}
        confirmLabel={restoring ? 'Replace progress' : replacing ? 'Replace backup' : 'Back up'}
        confirmVariant={restoring || replacing ? 'danger' : 'primary'}
      >
        {restoring ? (
          <p>This replaces current progress on this device in the active slot. Back up your local progress separately if you want to keep it.</p>
        ) : replacing ? (
          <p>This replaces the existing iCloud backup for this slot. Progress on other devices is not changed.</p>
        ) : (
          <p>A copy of progress in the active slot will be stored privately in your iCloud account.</p>
        )}
        {date && <p>iCloud backup: {date}.</p>}
        {operation?.pair && <p>This will also turn on automatic sync for this slot on this device.</p>}
      </ConfirmDialog>
    </Section>
  )
}

export default ICloudBackupSection
