import { useEffect, useRef, useState } from 'react'
import Button, { ButtonContent } from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import { SAVE_SCHEMA_VERSION } from 'game/storage'
import { describeICloudBackupError } from 'services/iCloudBackup'
import { Row, Section, StatusText } from './styles'

const tagged = code => Object.assign(new Error(code), { code })
const backupDate = value => {
  const date = new Date(value)
  return value && !Number.isNaN(date.getTime()) ? date.toLocaleString() : null
}

// Separate from the cross-platform cloud account. Listing, uploading, and
// restoring are explicitly requested by the player, never background sync.
const ICloudBackupSection = ({ backend, game, slotId }) => {
  const [operation, setOperation] = useState(null)
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const mounted = useRef(false)
  const pending = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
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

  const review = kind => run(async () => {
    const apply = kind === 'backup' ? game.prepareCloudUpload() : game.prepareICloudRestore()
    if (!apply) throw tagged('save_changed')
    const remote = await backend.inspect({ slotId })
    if (!mounted.current) return
    if (kind === 'restore' && !remote.version) return 'No iCloud backup for this slot.'
    if (remote.version && remote.schemaVersion > SAVE_SCHEMA_VERSION) throw tagged('incompatible_backup')
    setOperation({ kind, remote, apply })
  })

  const confirm = () => {
    if (!operation || pending.current) return
    setOperation(null)
    const { kind, remote, apply } = operation
    const snapshot = { slotId, accountToken: remote.accountToken }
    if (remote.version) snapshot.version = remote.version
    return run(async () => {
      if (kind === 'backup') {
        const payload = apply()
        if (payload == null) throw tagged('save_changed')
        await backend.backup({ ...snapshot, schemaVersion: SAVE_SCHEMA_VERSION, payload })
        return 'Progress backed up to iCloud.'
      }
      const { payload } = await backend.restore(snapshot)
      if (!mounted.current) return
      if (typeof payload !== 'string') throw tagged('invalid_backup')
      const result = apply(payload)
      if (!result.ok) {
        const code = ['save_changed', 'storage_error'].includes(result.reason) ? result.reason : 'invalid_backup'
        throw tagged(code)
      }
      return 'iCloud backup restored to this slot.'
    })
  }

  const restoring = operation?.kind === 'restore'
  const replacing = Boolean(operation?.remote.version)
  const date = backupDate(operation?.remote.savedAt)
  return (
    <Section aria-label="iCloud backup section">
      <h2>iCloud backup</h2>
      <p>Move progress manually between Apple devices using the same iCloud account. Each slot has its own backup.</p>
      <Row>
        <Button disabled={busy} onClick={() => review('backup')} type="button" variant="neutral">
          <ButtonContent>Back up to iCloud</ButtonContent>
        </Button>
        <Button disabled={busy} onClick={() => review('restore')} type="button" variant="neutral">
          <ButtonContent>Restore from iCloud</ButtonContent>
        </Button>
      </Row>
      {status && <StatusText $error={status.error} role="status">{status.message}</StatusText>}
      <ConfirmDialog
        open={Boolean(operation)}
        onCancel={() => setOperation(null)}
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
      </ConfirmDialog>
    </Section>
  )
}

export default ICloudBackupSection
