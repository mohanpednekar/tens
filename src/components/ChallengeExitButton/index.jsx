import Button from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import { useState } from 'react'

// Exit button for the active challenge with its confirm dialog — shared by the Factory banner (revealed by tapping the
// banner title) and the Challenges page's active row, so both behave identically.
const ChallengeExitButton = ({ challenge, onExit, hasPausedPurge = false }) => {
  const [confirmOpen, setConfirmOpen] = useState(false)
  return (
    <>
      <Button
        aria-label={`Exit challenge ${challenge.id} ${challenge.codename}`}
        onClick={() => setConfirmOpen(true)}
        title="Abandon this challenge with no reward"
        type="button"
        variant="prestige"
      >
        Exit
      </Button>
      <ConfirmDialog
        confirmLabel="Exit challenge"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false)
          onExit()
        }}
        open={confirmOpen}
        title={`Exit ${challenge.id}?`}
      >
        <p>You’ll lose this challenge’s progress and earn no reward.{hasPausedPurge
          ? ' Your previous Purge resumes where you left off.'
          : ' This challenge was started before Purge pausing was available, so the Factory will start a fresh cycle.'}</p>
      </ConfirmDialog>
    </>
  )
}

export default ChallengeExitButton
