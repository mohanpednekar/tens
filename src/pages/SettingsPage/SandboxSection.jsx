import { useEffect, useState } from 'react'
import Button, { ButtonContent } from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import { loadSandbox } from 'game/sandboxStorage'
import { IAP_ENABLED, IS_NATIVE_BUILD } from 'services/config'
import { getMonetizationService } from 'services/monetization'
import { Row, Section, StatusText } from './styles'

const SandboxSection = ({ changeSandbox, onOpened, slotId, purchaseRevision, inspectOnlineSandbox }) => {
  const online = Boolean(inspectOnlineSandbox)
  const [hasLegacy, setHasLegacy] = useState(false)
  const [hasSave, setHasSave] = useState(false)
  const [unlocked, setUnlocked] = useState(!IS_NATIVE_BUILD)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => {
    let live = true
    setReady(false)
    setStatus('')
    if (online) {
      Promise.resolve(inspectOnlineSandbox()).then(result => {
        if (!live) return
        setHasSave(Boolean(result?.exists))
        setHasLegacy(Boolean(result?.legacy))
        setUnlocked(Boolean(result?.ok))
        setReady(Boolean(result?.ok || result?.reason === 'purchase_required'))
        if (!result?.ok && result?.reason !== 'purchase_required') setStatus('Sandbox is unavailable right now.')
      }).catch(() => { if (live) setStatus('Sandbox is unavailable right now.') })
      return () => { live = false }
    }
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
  }, [slotId, purchaseRevision, inspectOnlineSandbox, online])

  const openSandbox = async action => {
    setConfirmOpen(false)
    setBusy(true)
    setStatus('')
    try {
      const result = await changeSandbox(action)
      if (result.ok) {
        onOpened?.()
      } else if (result.reason === 'sandbox_exists') {
        setHasSave(true)
      } else {
        setStatus(result.reason === 'missing_sandbox'
          ? 'This Sandbox could not be loaded. Replace it to continue.'
          : 'Could not open Sandbox.')
      }
    } catch {
      setStatus('Could not open Sandbox.')
    } finally {
      setBusy(false)
    }
  }

  const checkout = async () => {
    const service = getMonetizationService()
    setBusy(true)
    setStatus('')
    try {
      const result = await service.purchase('sandbox')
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
      <p>Your main game and Sandbox both keep running when you switch{online ? ' while connected' : ''}. Sandbox progress stays on this device and is lost {IS_NATIVE_BUILD || online ? 'if you uninstall or clear app data' : 'if you clear site data'}.</p>
      {ready && unlocked && (
        <Row>
          {hasLegacy && !hasSave && (
            <Button disabled={busy} onClick={() => openSandbox('legacy')} type="button" variant="neutral">
              <ButtonContent>Resume previous local Sandbox</ButtonContent>
            </Button>
          )}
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
      {ready && online && !unlocked && <p>A verified existing Sandbox purchase is required.</p>}
      {ready && !online && IS_NATIVE_BUILD && IAP_ENABLED && !unlocked && (
        <>
          <p>Sandbox includes Lab Access: restore a file or pasted backup inside it.</p>
          <Row>
            <Button disabled={busy} onClick={() => checkout()} type="button" variant="primary">
              <ButtonContent>Buy Sandbox</ButtonContent>
            </Button>
          </Row>
          <p>Already bought Sandbox? Use Restore purchases in Settings.</p>
        </>
      )}
      {ready && !online && IS_NATIVE_BUILD && !IAP_ENABLED && !unlocked && (
        <p>Sandbox is not available in this build.</p>
      )}
      <StatusText $error={Boolean(status)} role="status" hidden={ready && !status}>
        {status || (!ready && 'Checking Sandbox…')}
      </StatusText>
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
