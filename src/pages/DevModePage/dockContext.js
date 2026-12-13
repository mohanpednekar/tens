import { getPurgeGoalBits, isChallengeCompleted } from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { DEV_GIVE, DEV_SKIP_TIMES } from './DevControls'
import { applyDevCheckpoint, DEV_CHALLENGES, DEV_CHECKPOINTS, stageDevChallengeFinish } from './seedPresets'

const TITLES = {
  foundry: 'Byte Foundry', boosters: 'Power', game: 'Byte Factory', compute: 'Compute',
  perks: 'Firmware', automation: 'Automation', prestige: 'Prestige', kernels: 'Kernels',
  challenges: 'Factory Challenges', arena: 'Sprints', achievements: 'Achievements',
  milestones: 'Milestones', stats: 'Game Statistics', darkweb: 'Dark Web', info: 'Manual',
  settings: 'Settings',
}

const give = id => DEV_GIVE.find(item => item.id === id)
const checkpoint = id => {
  const item = DEV_CHECKPOINTS.find(item => item.id === id)
  return { ...item, apply: state => applyDevCheckpoint(state, id) }
}
const skipHour = { ...DEV_SKIP_TIMES.find(item => item.id === '1h'), label: 'Skip 1 hour' }

const isStaged = (state, id) => state.challenges?.active === id &&
  state.resources[MONEY_ID] >= getPurgeGoalBits(state) &&
  (isChallengeCompleted(state, id) || !state.autoPurgeEnabled)

const stage = challenge => ({
  id: `stage-${challenge.id}`,
  label: `Stage ${challenge.id} at goal`,
  hint: challenge.codename,
  success: `${challenge.id} staged. Use Purge in the Factory to finish.`,
  done: state => isStaged(state, challenge.id),
  apply: state => stageDevChallengeFinish(state, challenge.id),
})

export function getDevDockContext(page, firmwareTab, state) {
  const topic = page === 'perks' && ['automation', 'prestige', 'kernels'].includes(firmwareTab) ? firmwareTab : page
  const active = DEV_CHALLENGES.find(item => item.id === state.challenges?.active)
  const firstChallenge = DEV_CHALLENGES.find(item => !isChallengeCompleted(state, item.id))
  let actions = []
  switch (topic) {
    case 'foundry':
      actions = [checkpoint('compile-ready'), checkpoint('full-disk'), checkpoint('boost-ready'), skipHour]
      break
    case 'boosters':
      actions = [checkpoint('boost-ready'), skipHour]
      break
    case 'game':
      actions = active ? [stage(active)] : [give('bits'), give('bits-purge'), skipHour]
      break
    case 'compute':
      actions = [give('pp'), skipHour]
      break
    case 'perks':
      actions = [give('pp')]
      break
    case 'automation':
      actions = [give('purge-count'), give('pp')]
      break
    case 'prestige':
      actions = [give('pp'), checkpoint('reboot-ready')]
      break
    case 'kernels':
      actions = [give('kernels')]
      break
    case 'challenges':
      if (active || firstChallenge) actions = [stage(active ?? firstChallenge)]
      break
    default:
      break
  }
  return { topic, title: TITLES[topic] ?? 'Current screen', actions }
}
