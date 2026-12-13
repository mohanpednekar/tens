import { useRef, useState } from 'react'
import styled from 'styled-components'
import Button, { ButtonContent } from 'components/Button'
import { Row, Section, StatusText } from './styles'

const SaveText = styled.textarea`
  background: ${props => props.theme.color.surfaceSunken};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.sm};
  color: ${props => props.theme.color.text};
  font-family: monospace;
  font-size: 0.75rem;
  min-height: 6rem;
  padding: 0.5rem 0.65rem;
  resize: vertical;
  width: 100%;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

const IMPORT_ERRORS = {
  invalid_json: 'That is not a valid backup.',
  incompatible_save: 'That backup is from an incompatible version.',
  invalid_state: 'That backup could not be restored.',
  purchase_required: 'Lab Access is required to restore a backup.',
}

// Export regular progress only. The local restore path is intentionally separate.
const ManualSaveSection = ({ game }) => {
  const [text, setText] = useState('')
  const [status, setStatus] = useState(null)

  const doExport = async () => {
    const backup = game.prepareManualBackup()
    if (!backup) return
    const { json, complete } = backup
    setText(json)
    try {
      await navigator.clipboard.writeText(json)
      complete()
      setStatus({ text: 'Backup copied to clipboard (also shown below).' })
    } catch {
      setStatus({ text: 'Backup shown below — copy it manually.' })
    }
  }

  const download = () => {
    const backup = game.prepareManualBackup()
    if (!backup) return
    let url
    try {
      url = URL.createObjectURL(new Blob([backup.json], { type: 'application/json' }))
      const a = document.createElement('a')
      a.href = url
      a.download = 'tens-backup.json'
      a.click()
      backup.complete()
      setStatus(null)
    } catch {
      setStatus({ error: true, text: 'File download could not start — try Copy backup instead.' })
    } finally {
      if (url) setTimeout(() => URL.revokeObjectURL(url), 1000)
    }
  }

  return (
    <Section aria-label="back up progress section">
      <h2>Back up progress</h2>
      <p>Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.</p>
      <Row>
        <Button onClick={doExport} type="button"><ButtonContent>Copy backup</ButtonContent></Button>
        <Button onClick={download} type="button"><ButtonContent>Download file</ButtonContent></Button>
      </Row>
      {text && <SaveText aria-label="backup contents" readOnly value={text} />}
      {status && <StatusText $error={status.error} role="status">{status.text}</StatusText>}
    </Section>
  )
}

export const SandboxRestoreSection = ({ restoreBackup, unlocked }) => {
  const [text, setText] = useState('')
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const fileRef = useRef(null)

  const doImport = async jsonText => {
    if (!jsonText.trim()) return setStatus({ error: true, text: 'Paste a backup or choose a file first.' })
    if (!window.confirm('Replace your Sandbox progress with this backup? Your main game will not change.')) return
    setBusy(true)
    try {
      const result = await restoreBackup(jsonText)
      setStatus(result.ok
        ? { text: 'Backup restored in Sandbox.' }
        : { error: true, text: IMPORT_ERRORS[result.reason] ?? 'Could not restore the backup in Sandbox.' })
      if (result.ok) setText('')
    } finally {
      setBusy(false)
    }
  }

  const onFile = async event => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setBusy(true)
    setStatus(null)
    try {
      setText(await file.text())
    } catch {
      setStatus({ error: true, text: 'Could not open this file.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Section aria-label="sandbox tools section">
      <h2>Restore backup</h2>
      <p>Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.</p>
      {unlocked ? (
        <>
          <SaveText aria-label="backup contents" disabled={busy} onChange={e => setText(e.target.value)} placeholder="Paste a backup" value={text} />
          <Row>
            <Button disabled={busy} onClick={() => fileRef.current?.click()} type="button"><ButtonContent>Choose file…</ButtonContent></Button>
            <Button disabled={busy || !text.trim()} onClick={() => doImport(text)} type="button" variant="primary"><ButtonContent>Restore backup</ButtonContent></Button>
            <input accept="application/json,.json" aria-label="backup file" disabled={busy} hidden onChange={onFile} ref={fileRef} type="file" />
          </Row>
          {status && <StatusText $error={status.error} role="status">{status.text}</StatusText>}
        </>
      ) : <p>Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.</p>}
    </Section>
  )
}

export default ManualSaveSection
