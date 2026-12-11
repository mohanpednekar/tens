import { useEffect, useRef, useState } from 'react'
import Button, { ButtonContent } from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import { SAVE_SCHEMA_VERSION } from 'game/storage'
import { describeICloudBackupError } from 'services/iCloudBackup'
import { describeICloudSync } from 'services/useICloudSync'
import { Row, Section, StatusText } from './styles'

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
      return ' Automatic sync is on for this slot.'
    }
    return ' Automatic sync was not updated. ' + describeICloudSync(result)
  }

  const confirm = () => {
    if (!operation || pending.current) return
    setOperation(null)
    const { kind, remote, apply, pair } = operation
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

  const restoring = operation?.kind === 'restore'
  const replacing = Boolean(operation?.remote.version)
  const date = backupDate(operation?.remote.savedAt)
  return (
    <Section aria-label="iCloud backup section">
      <h2>iCloud backup</h2>
      <p>Use the same Apple Account on your Apple devices. Each slot has its own backup.</p>
      {sync && (
        <>
          <Button
            disabled={busy || Boolean(operation)}
            onClick={() => sync.linked ? sync.stop() : setPairing(value => !value)}
            type="button"
            variant="neutral"
          >
            <ButtonContent>{sync.linked ? 'Stop automatic sync' : pairing ? 'Cancel sync setup' : 'Set up automatic sync'}</ButtonContent>
          </Button>
          {sync.linked && <StatusText role="status">{describeICloudSync(sync.status)}</StatusText>}
          {pairing && <p>Choose Back up to iCloud or Restore from iCloud to set the starting copy. If both copies change later, sync pauses instead of choosing for you.</p>}
        </>
      )}
      <Row>
        <Button disabled={busy || Boolean(operation) || Boolean(sync?.busy)} onClick={() => review('backup')} type="button" variant="neutral">
          <ButtonContent>Back up to iCloud</ButtonContent>
        </Button>
        <Button disabled={busy || Boolean(operation) || Boolean(sync?.busy)} onClick={() => review('restore')} type="button" variant="neutral">
          <ButtonContent>Restore from iCloud</ButtonContent>
        </Button>
      </Row>
      {status && <StatusText $error={status.error} role="status">{status.message}</StatusText>}
      <ConfirmDialog
        open={Boolean(operation)}
        onCancel={() => { setOperation(null); release() }}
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
