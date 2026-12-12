import { useState } from 'react'
import styled from 'styled-components'
import Button, { ButtonContent } from 'components/Button'
import Switch from 'components/Switch'
import DevSeedControls from './DevSeedControls'
import { applyAutobuyerMilestones, formatAmount, formatCurrency, formatOfflineDuration, getPurgeGoalBits } from 'game/engine'
import {
  COMPUTE_FLOPS_REVEAL_PP,
  ERA_ELIGIBILITY_PP,
  INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
  MONEY_ID,
} from 'game/layers'

// One-tap Dev Mode controls shared by the floating dock (every game screen) and the Dev Mode page
// (see docs/DEVMODE_REFERENCE.md). Wherever the real game has a control for something, these press
// it: "Purge now" / "Reboot now" top up the requirement and then run the same `game.actions.purge` /
// `game.actions.eraAscend` the real buttons call (feedback, achievements and all), and "Skip time"
// replays the absence through the real offline catch-up (`game.skipDevTime`), Sleep-mode cap and
// "Resumed from sleep" notice included. Only the resource grants and unlocks write state directly.

const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  h3 {
    color: ${props => props.theme.color.textMuted};
    font-size: 0.72rem;
    letter-spacing: 0.04em;
    margin: 0;
    text-transform: uppercase;
  }
`

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
`

const ToggleRow = styled.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;

  span {
    color: ${props => props.theme.color.text};
    font-size: 0.85rem;
    font-weight: 600;
  }
`

const Status = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0;
  min-height: 1em;
`

// ×10 from wherever the balance is, so a few taps reach any power of ten; a zero balance starts at `start`.
const timesTen = (value, start) => {
  const current = Number.isFinite(value) ? Math.max(0, value) : 0
  return current > 0 ? current * 10 : start
}

const withBits = (state, bits) => ({ ...state, resources: { ...state.resources, [MONEY_ID]: bits } })
const withPp = (state, points) => ({ ...state, purge: { ...state.purge, points } })

export const DEV_SKIP_TIMES = [
  { id: '1m', label: '1 min', seconds: 60 },
  { id: '15m', label: '15 min', seconds: 15 * 60 },
  { id: '1h', label: '1 hour', seconds: 60 * 60 },
  { id: '8h', label: '8 hours', seconds: 8 * 60 * 60 },
]

export const DEV_GIVE = [
  {
    id: 'bits',
    label: 'Bits ×10',
    apply: state => withBits(state, timesTen(state.resources?.[MONEY_ID], 1000)),
  },
  {
    id: 'bits-purge',
    label: 'Bits to Purge goal',
    apply: state => withBits(state, Math.max(state.resources?.[MONEY_ID] ?? 0, getPurgeGoalBits(state))),
  },
  {
    id: 'pp',
    label: 'PP ×10',
    apply: state => withPp(state, timesTen(state.purge?.points, 10)),
  },
  {
    id: 'kernels',
    label: '+1 Kernel',
    apply: state => ({ ...state, eons: { ...state.eons, balance: (state.eons?.balance ?? 0) + 1 } }),
  },
  {
    id: 'purge-count',
    label: '+1 Purge count',
    // Same milestone unlocks a real Purge applies, so count-gated autobuyers unlock.
    apply: state => applyAutobuyerMilestones({ ...state, purge: { ...state.purge, count: (state.purge?.count ?? 0) + 1 } }),
  },
]

export const DEV_UNLOCKS = [
  {
    id: 'factory',
    label: 'Unlock Factory',
    done: state => Boolean(state.intro?.mainGameUnlocked),
    apply: state => ({ ...state, intro: { ...state.intro, mainGameUnlocked: true } }),
  },
  {
    id: 'power',
    label: 'Unlock Power',
    done: state => (state.intro?.capacity ?? 0) >= INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
    apply: state => ({
      ...state,
      intro: { ...state.intro, capacity: Math.max(state.intro?.capacity ?? 0, INTRO_COMPUTE_CORE_UNLOCK_CAPACITY) },
    }),
  },
  {
    id: 'compute',
    label: 'Unlock Compute',
    done: state => Boolean(state.computeFlops?.pageUnlocked),
    apply: state => ({
      ...state,
      purge: { ...state.purge, points: Math.max(state.purge?.points ?? 0, COMPUTE_FLOPS_REVEAL_PP) },
      computeFlops: { ...state.computeFlops, pageUnlocked: true },
    }),
  },
]

// Top up just enough for the real action to go through, then press the real action.
export const topUpForPurge = state => withBits(state, Math.max(state.resources?.[MONEY_ID] ?? 0, getPurgeGoalBits(state)))
export const topUpForReboot = state => withPp(state, Math.max(state.purge?.points ?? 0, ERA_ELIGIBILITY_PP))

export const DevSaveToggle = ({ game, label = 'dev mode' }) => (
  <ToggleRow>
    <span>{game.devModeActive ? 'Dev save: on' : 'Dev save: off'}</span>
    <Switch $on={game.devModeActive} aria-label={label} aria-pressed={game.devModeActive} onClick={game.toggleDevMode} />
  </ToggleRow>
)

/**
 * The button groups. `onChanged` runs after anything that rewrites the save from outside the
 * Variables fields, so DevModePage can drop stale field drafts.
 */
const DevControls = ({ game, onChanged, onReset }) => {
  const [status, setStatus] = useState('')
  if (!game.devModeActive) return null
  const { state } = game
  const write = (updater, message) => {
    game.setDevState(updater)
    setStatus(message)
    onChanged?.()
  }
  const purgeNow = () => {
    game.setDevState(topUpForPurge)
    game.actions.purge()
    setStatus('Purged.')
    onChanged?.()
  }
  const rebootNow = () => {
    game.setDevState(topUpForReboot)
    game.actions.eraAscend()
    setStatus('Rebooted.')
    onChanged?.()
  }
  const skip = ({ label, seconds }) => {
    const result = game.skipDevTime(seconds)
    setStatus(result?.ok
      ? `Slept ${label}: ${formatOfflineDuration(result.effectiveSeconds)} of progress.`
      : 'Nothing to catch up.')
    onChanged?.()
  }
  const button = (id, label, onClick, variant = 'neutral', disabled = false) => (
    <Button aria-label={/\bdev\b/i.test(label) ? label.toLowerCase() : `dev ${label.toLowerCase()}`} disabled={disabled} key={id} onClick={onClick} type="button" variant={variant}>
      <ButtonContent>{label}</ButtonContent>
    </Button>
  )

  return (
    <>
      <Group aria-label="do now" role="group">
        <h3>Do now</h3>
        <Row>
          {button('purge', 'Purge now', purgeNow, 'primary')}
          {button('reboot', 'Reboot now', rebootNow, 'primary')}
        </Row>
      </Group>
      <Group aria-label="skip time" role="group">
        <h3>Skip time</h3>
        <Row>
          {DEV_SKIP_TIMES.map(time => button(time.id, `Skip ${time.label}`, () => skip(time)))}
        </Row>
      </Group>
      <Group aria-label="give" role="group">
        <h3>Give · {formatCurrency(state.resources?.[MONEY_ID] ?? 0)} · ✦ {formatAmount(state.purge?.points ?? 0)}</h3>
        <Row>
          {DEV_GIVE.map(give => button(give.id, give.label, () => write(give.apply, `${give.label} done.`)))}
        </Row>
      </Group>
      <Group aria-label="unlock" role="group">
        <h3>Unlock</h3>
        <Row>
          {DEV_UNLOCKS.map(unlock => button(
            unlock.id,
            unlock.label,
            () => write(unlock.apply, `${unlock.label} done.`),
            'neutral',
            unlock.done(state),
          ))}
        </Row>
      </Group>
      {onReset && (
        <>
          <DevSeedControls game={game} write={write} />
          <Row>{button('reset', 'Reset dev game', onReset, 'danger')}</Row>
        </>
      )}
      <Status aria-live="polite" role="status">{status}</Status>
    </>
  )
}

export default DevControls
