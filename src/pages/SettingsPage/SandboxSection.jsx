import { useEffect, useState } from 'react'
import Button, { ButtonContent } from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import { loadSandbox } from 'game/sandboxStorage'
import { IAP_ENABLED, IS_NATIVE_BUILD } from 'services/config'
import { getMonetizationService } from 'services/monetization'
import { Row, Section, StatusText } from './styles'

const SandboxSection = ({ changeSandbox, onOpened, slotId }) => {
  const [hasSave, setHasSave] = useState(false)
  const [unlocked, setUnlocked] = useState(!IS_NATIVE_BUILD)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => {
    let live = true
    Promise.all([
      loadSandbox(slotId),
      IS_NATIVE_BUILD ? getMonetizationService().getEntitlements() : { sandbox: true },
    ]).then(([record, entitlements]) => {
      if (!live) return
      setHasSave(Boolean(record))
      setUnlocked(Boolean(entitlements.sandbox))
      setReady(true)
    }).catch(() => {
      if (live) setStatus('Sandbox is unavailable right now.')
    })
    return () => { live = false }
  }, [slotId])

  const openSandbox = async action => {
    setConfirmOpen(false)
    setBusy(true)
    setStatus('')
    const result = await changeSandbox(action)
    setBusy(false)
    if (result.ok) {
      onOpened?.()
    } else if (result.reason === 'sandbox_exists') {
      setHasSave(true)
    } else {
      setStatus(result.reason === 'missing_sandbox'
        ? 'This Sandbox could not be loaded. Replace it to continue.'
        : 'Could not open Sandbox.')
    }
  }

  const checkout = async action => {
    const service = getMonetizationService()
    setBusy(true)
    setStatus('')
    try {
      const result = await (action === 'restore' ? service.restore() : service.purchase('sandbox'))
      if (result.entitlements?.sandbox) setUnlocked(true)
      else if (!result.cancelled) setStatus(result.ok ? 'No Lab Access purchase found.' : 'The store could not complete that.')
    } catch {
      setStatus('The store could not complete that.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Section aria-label="sandbox section">
      <p>Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost {IS_NATIVE_BUILD ? 'if you uninstall or clear app data' : 'if you clear site data'}.</p>
      {ready && unlocked && (
        <Row>
          {hasSave && (
            <Button disabled={busy} onClick={() => openSandbox('resume')} type="button" variant="primary">
              <ButtonContent>Resume Sandbox</ButtonContent>
            </Button>
          )}
          <Button disabled={busy} onClick={() => hasSave ? setConfirmOpen(true) : openSandbox('fork')} type="button" variant={hasSave ? 'neutral' : 'primary'}>
            <ButtonContent>{hasSave ? 'Replace Sandbox…' : 'Create Sandbox'}</ButtonContent>
          </Button>
        </Row>
      )}
      {ready && IS_NATIVE_BUILD && IAP_ENABLED && !unlocked && (
        <>
          <p>Lab Access unlocks Sandbox and lets you restore a file or pasted backup inside it.</p>
          <Row>
            <Button disabled={busy} onClick={() => checkout('purchase')} type="button" variant="primary">
              <ButtonContent>Unlock Lab Access</ButtonContent>
            </Button>
            <Button disabled={busy} onClick={() => checkout('restore')} type="button" variant="neutral">
              <ButtonContent>Restore purchases</ButtonContent>
            </Button>
          </Row>
        </>
      )}
      {status && <StatusText $error role="status">{status}</StatusText>}
      <ConfirmDialog
        confirmLabel="Replace Sandbox"
        confirmVariant="danger"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => openSandbox('replace')}
        open={confirmOpen}
        title="Replace Sandbox?"
      >
        <p>Replace your Sandbox progress with a fresh copy of your current progress.</p>
      </ConfirmDialog>
    </Section>
  )
}

export default SandboxSection
