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
}

// Offline, account-free save transfer: export copies/downloads the active slot's JSON; import
// replaces the active slot from pasted text or a chosen file — works on-device, no second computer.
const ManualSaveSection = ({ game }) => {
  const [text, setText] = useState('')
  const [status, setStatus] = useState(null)
  const fileRef = useRef(null)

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

  const doImport = jsonText => {
    if (!jsonText.trim()) return setStatus({ error: true, text: 'Paste a backup or choose a file first.' })
    if (!window.confirm('Replace the progress in this slot with this backup? Your current progress in the slot will be lost.')) return
    const result = game.applyCloudSave(jsonText)
    setStatus(result.ok ? { text: 'Progress restored.' } : { error: true, text: IMPORT_ERRORS[result.reason] ?? 'Import failed.' })
    if (result.ok) setText('')
  }

  const onFile = async event => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) setText(await file.text())
  }

  return (
    <Section aria-label="backup and restore section">
      <h2>Backup / Restore</h2>
      <SaveText aria-label="backup contents" onChange={e => setText(e.target.value)} placeholder="Paste backup here to restore" value={text} />
      <Row>
        <Button onClick={doExport} type="button"><ButtonContent>Copy backup</ButtonContent></Button>
        <Button onClick={download} type="button"><ButtonContent>Download file</ButtonContent></Button>
        <Button onClick={() => fileRef.current?.click()} type="button"><ButtonContent>Choose file…</ButtonContent></Button>
        <Button onClick={() => doImport(text)} type="button"><ButtonContent>Import</ButtonContent></Button>
        <input accept="application/json,.json" aria-label="backup file" hidden onChange={onFile} ref={fileRef} type="file" />
      </Row>
      {status && <StatusText $error={status.error}>{status.text}</StatusText>}
    </Section>
  )
}

export default ManualSaveSection
