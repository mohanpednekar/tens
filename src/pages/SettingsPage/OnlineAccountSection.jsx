import { useCallback, useEffect, useState } from 'react'
import Button, { ButtonContent } from 'components/Button'
import { validOnlineSlotName, onlineNativeSlotRows } from 'services/onlineAccountModel'
import { CodeForm, CodeInput, Row, Section, StatusText } from './styles'

const message = {
  another_device_active: 'Another device is editing this account.',
  account_changed: 'Reconnect to your Game Center account.',
  pending_operation_superseded: 'Another device changed this account. Your previous request needs reconciliation.',
  pending_operation: 'Waiting for the previous online change.',
  invalid_slot_name: 'Enter a valid game name.',
  online_slot_locked: 'This game is not unlocked on native.',
}

// The account catalogue has no backup/restore controls. Labels are shared;
// entitlements and choosing a different game are deliberately separate gates.
export default function OnlineAccountSection({ account, slotId }) {
  const [status, setStatus] = useState(null)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [reason, setReason] = useState(null)

  const refresh = useCallback(async (takeover = false) => {
    if (!account) { setReason('not_configured'); return }
    setBusy(true)
    const result = await account.refresh({ takeover })
    setBusy(false)
    if (result.ok) {
      setStatus(result.status)
      setDraft(result.status.names[slotId] ?? '')
      setReason(null)
    } else setReason(result.reason)
  }, [account, slotId])

  useEffect(() => { void refresh() }, [refresh])
  const name = status?.names[slotId]
  const changed = Boolean(name && draft.trim() !== name)
  const valid = validOnlineSlotName(draft.trim())
  const save = async event => {
    event.preventDefault()
    if (busy || !changed || !valid || reason || !account) return
    setBusy(true)
    const result = await account.renameSlot(slotId, draft)
    setBusy(false)
    if (!result.ok) { setReason(result.reason); return }
    setStatus(result.status)
    setDraft(result.status.names[slotId])
    setReason(null)
  }
  return (
    <Section aria-label="online game slots">
      <h2>Game slots</h2>
      {status && onlineNativeSlotRows(status.names).map(slot => (
        <Row key={slot.id} role="group" aria-label={slot.name}>
          <strong>{slot.name}</strong>
          <StatusText>{slot.unlocked && slot.id === slotId ? 'Active' : 'Locked'}</StatusText>
        </Row>
      ))}
      {name ? <CodeForm onSubmit={save}>
        <CodeInput aria-label="Game name" value={draft} disabled={busy || Boolean(reason)}
          onChange={event => setDraft(event.target.value)} maxLength={128} autoComplete="off" />
        {changed && <Button type="submit" variant="primary" disabled={busy || !valid || Boolean(reason)}>
          <ButtonContent>Save</ButtonContent>
        </Button>}
      </CodeForm> : !reason && <StatusText>Checking online progress…</StatusText>}
      {busy && name && <StatusText role="status">Saving…</StatusText>}
      {reason && <>
        <StatusText $error role="alert">{message[reason] ?? 'Could not confirm the online account.'}</StatusText>
        <Button type="button" variant="neutral" disabled={busy}
          onClick={() => void refresh(reason === 'another_device_active')}>
          <ButtonContent>{reason === 'another_device_active' ? 'Continue here' : 'Reconnect'}</ButtonContent>
        </Button>
      </>}
    </Section>
  )
}
