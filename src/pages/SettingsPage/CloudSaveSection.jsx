import { useEffect, useState } from 'react'
import { Capacitor } from '@capacitor/core'
import Button, { ButtonContent } from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import { SAVE_SCHEMA_VERSION } from 'game/storage'
import { CLOUD_SAVE_ENABLED } from 'services/config'
import { describeCloudError, loadCloudSave } from 'services/cloudSave'
import { CodeForm, CodeInput, Row, Section, StatusText } from './styles'

const errorStatus = error => ({ error: true, text: describeCloudError(error?.code) })

const DELETE_STEP_MESSAGES = {
  reauthenticate: 'Password is incorrect — nothing was deleted.',
  delete_data: 'Could not delete your cloud backup — your account was kept so you can retry.',
  delete_user: 'Your cloud backup was deleted, but the account could not be removed. Please try again.',
}

/**
 * Cross-device cloud backup (Firebase Auth email/password + Firestore) and the store-required
 * "Delete account and data" flow. Renders nothing unless a Firebase config was supplied at build
 * time (CLOUD_SAVE_ENABLED); `enabled`/`loadBackend` exist for tests.
 */
const CloudSaveSection = ({ game, enabled = CLOUD_SAVE_ENABLED, loadBackend = loadCloudSave }) => {
  const [backend, setBackend] = useState(null)
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')

  useEffect(() => {
    if (!enabled) return undefined
    let unsubscribe = () => {}
    let live = true
    loadBackend().then(loaded => {
      if (!live || !loaded) return
      setBackend(loaded)
      unsubscribe = loaded.onUserChange(setUser)
    }).catch(() => {
      if (live) setStatus({ error: true, text: 'Cloud backup is unavailable right now.' })
    })
    return () => {
      live = false
      unsubscribe()
    }
  }, [enabled, loadBackend])

  if (!enabled) return null

  const run = async (action, successText) => {
    setBusy(true)
    setStatus(null)
    try {
      const text = await action()
      setStatus({ error: false, text: text ?? successText })
    } catch (error) {
      setStatus(errorStatus(error))
    } finally {
      setBusy(false)
    }
  }

  const handleSignIn = event => {
    event.preventDefault()
    run(() => backend.signIn(email.trim(), password).then(() => setPassword('')), 'Signed in.')
  }

  const handleUpload = () => {
    const payload = game.exportSaveJson()
    if (payload === null) return
    run(() => backend.uploadSave({
      payload,
      schemaVersion: SAVE_SCHEMA_VERSION,
      platform: Capacitor.getPlatform(),
    }), 'Your progress was backed up.')
  }

  // Confirm before the fetch: a blocking prompt after the await would stall the tick loop's clock
  // while the downloaded state is still uncommitted (see applyCloudSave in useIncrementalGame).
  const handleDownload = () => {
    if (!window.confirm('Replace the progress in this slot with your cloud backup? Your current progress in this slot will be lost.')) return
    const restore = game.prepareCloudRestore()
    if (!restore) return
    run(async () => {
      const remote = await backend.downloadSave()
      if (!remote) return 'No cloud backup yet. Upload your progress first.'
      const result = restore(remote.payload)
      if (!result.ok) {
        const code = result.reason === 'save_changed' ? 'cloud/save-changed' : 'cloud/incompatible-save'
        throw Object.assign(new Error('cloud restore not applied'), { code })
      }
      return 'Cloud backup loaded into this slot.'
    })
  }

  const confirmDelete = async () => {
    if (busy) return
    setBusy(true)
    setStatus(null)
    const result = await backend.deleteAccount(deletePassword)
    setBusy(false)
    setDeletePassword('')
    setDeleteOpen(false)
    setStatus(result.ok
      ? { error: false, text: 'Your account and cloud backup were deleted. Progress on this device was not touched.' }
      : { error: true, text: DELETE_STEP_MESSAGES[result.step] ?? describeCloudError(result.code) })
  }

  return (
    <Section aria-label="cloud backup section">
      <h2>Cloud backup</h2>
      {!backend && !status && <p>Connecting…</p>}
      {backend && !user && (
        <>
          <p>Sign in to back up your progress. To restore it on another device, use the same account in a compatible build with Cloud backup.</p>
          <CodeForm onSubmit={handleSignIn}>
            <CodeInput
              aria-label="cloud backup email"
              autoComplete="email"
              inputMode="email"
              onChange={event => setEmail(event.target.value)}
              placeholder="Email"
              type="email"
              value={email}
            />
            <CodeInput
              aria-label="cloud backup password"
              autoComplete="current-password"
              onChange={event => setPassword(event.target.value)}
              placeholder="Password"
              type="password"
              value={password}
            />
            <Row>
              <Button aria-label="sign in to cloud backup" disabled={busy} type="submit" variant="primary">
                <ButtonContent>Sign in</ButtonContent>
              </Button>
              <Button
                aria-label="create cloud backup account"
                disabled={busy}
                onClick={() => run(() => backend.signUp(email.trim(), password).then(() => setPassword('')), 'Account created — you are signed in.')}
                type="button"
                variant="neutral"
              >
                <ButtonContent>Create account</ButtonContent>
              </Button>
              <Button
                aria-label="reset cloud backup password"
                disabled={busy || !email.trim()}
                onClick={() => run(() => backend.resetPassword(email.trim()), 'Password reset email sent.')}
                type="button"
                variant="ghost"
              >
                <ButtonContent>Forgot password</ButtonContent>
              </Button>
            </Row>
          </CodeForm>
        </>
      )}
      {backend && user && (
        <>
          <p>Signed in as {user.email}.</p>
          <Row>
            <Button aria-label="back up progress to the cloud" disabled={busy} onClick={handleUpload} type="button" variant="primary">
              <ButtonContent>Back up progress</ButtonContent>
            </Button>
            <Button aria-label="restore from cloud backup" disabled={busy} onClick={handleDownload} type="button" variant="neutral">
              <ButtonContent>Restore from cloud</ButtonContent>
            </Button>
            <Button aria-label="sign out of cloud backup" disabled={busy} onClick={() => run(() => backend.signOutUser(), 'Signed out.')} type="button" variant="ghost">
              <ButtonContent>Sign out</ButtonContent>
            </Button>
          </Row>
          <Button aria-label="delete account and data" disabled={busy} onClick={() => setDeleteOpen(true)} type="button" variant="danger">
            <ButtonContent>Delete account and data…</ButtonContent>
          </Button>
        </>
      )}
      {status && <StatusText $error={status.error}>{status.text}</StatusText>}

      <ConfirmDialog
        cancelLabel={busy ? 'Close' : 'Cancel'}
        confirmDisabled={busy}
        confirmLabel="Delete forever"
        confirmVariant="danger"
        onCancel={() => { setDeleteOpen(false); setDeletePassword('') }}
        onConfirm={confirmDelete}
        open={deleteOpen}
        title="Delete account and data?"
      >
        <p>
          Permanently deletes your cloud backup account ({user?.email}) and its backup.
          This cannot be undone. Progress on this device stays until you erase it under Reset & erase.
        </p>
        <CodeInput
          aria-label="confirm password to delete account"
          autoComplete="current-password"
          onChange={event => setDeletePassword(event.target.value)}
          placeholder="Password"
          type="password"
          value={deletePassword}
        />
      </ConfirmDialog>
    </Section>
  )
}

export default CloudSaveSection
