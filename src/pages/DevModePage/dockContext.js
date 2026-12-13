import {
  applyAutobuyerMilestones, formatDiskSize, getAutobuyerUnlockMilestone, getDiskLadderSizeBits,
  getDiskSize, getMaxOfflineSeconds, getPoolIndexForDiskSize, getPurgeGoalBits,
  getTierTickspeedAutobuyerMilestone, isChallengeCompleted, isEraEligible, isStoragePoolRebuilding, isStorageUnlocked,
} from 'game/engine'
import { DISK_ARRAY_LADDER_CAP, GLOBAL_AUTOMATION_UNLOCK_PURGES, MONEY_ID, TIER_DEFINITIONS } from 'game/layers'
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
const skip = id => {
  const item = DEV_SKIP_TIMES.find(time => time.id === id)
  return { ...item, label: `Skip ${item.label}` }
}
const gameSkip = state => {
  const hasPrestiged = (state.purge?.count ?? 0) > 0 || (state.era?.count ?? 0) > 0
  if (!hasPrestiged) return skip('15m')
  return getMaxOfflineSeconds(state) >= 8 * 3600 ? skip('8h') : skip('1h')
}

const firstDiskSize = getDiskLadderSizeBits(1)
const foundryDisk = state => {
  if (!isStorageUnlocked(state) || state.intro.diskBuild) return null
  const size = getDiskSize(state)
  const pool = getPoolIndexForDiskSize(size)
  if (isStoragePoolRebuilding(state, pool)) return null
  const full = current => current.intro.disks?.[size] ?? 0
  const built = current => current.intro.disksBuiltTotal?.[size] ?? 0
  const ready = current => (full(current) >= built(current) && built(current) >= DISK_ARRAY_LADDER_CAP) ||
    current.intro.diskBuild || getDiskSize(current) !== size || isStoragePoolRebuilding(current, pool)
  if (ready(state)) return null
  return {
    id: `disk-${size}`, label: `Fill ${formatDiskSize(size)} disk`,
    hint: `${full(state)}/${built(state)} full`, done: ready,
    apply: current => ({
      ...current, intro: {
        ...current.intro,
        disks: { ...current.intro.disks, [size]: full(current) + 1 },
        disksBuiltTotal: { ...current.intro.disksBuiltTotal, [size]: Math.max(built(current), full(current) + 1) },
      },
    }),
  }
}

const foundryActions = state => {
  const compile = checkpoint('compile-ready')
  if (!state.intro.byteCreated) return [...(compile.done(state) ? [] : [compile]), skip('1m')]
  if (!state.intro.disksBuiltTotal?.[firstDiskSize] && !state.intro.diskBuild) {
    return [checkpoint('full-disk'), skip('15m')]
  }
  const actions = []
  if (!(state.intro.computeCoresEverEarned > 0) && !checkpoint('boost-ready').done(state)) actions.push(checkpoint('boost-ready'))
  const disk = foundryDisk(state)
  if (disk) actions.push(disk)
  return [...actions, gameSkip(state)]
}

const AUTOS = [
  ...TIER_DEFINITIONS.flatMap(tier => [
    { label: `${tier.symbol} Autobuyer`, count: getAutobuyerUnlockMilestone(tier.id),
      owned: state => state.autobuyers?.[tier.id] != null },
    { label: `${tier.symbol} Tickspeed auto`, count: getTierTickspeedAutobuyerMilestone(tier.id),
      owned: state => Boolean(state.tierTickspeedAutobuyer?.[tier.id]) },
  ]),
  ...[
    ['speedUp', 'Auto Accelerate', 'autoGlobalTickspeed'], ['scaleUp', 'Auto Scale Up', 'autoScaleUp'],
    ['restage', 'Auto Restage', 'autoXpTickspeed'], ['overclock', 'Auto Overclock', 'autoOverclock'],
    ['purge', 'Auto Purge', 'autoPurge'],
  ].map(([key, label, field]) => ({
    label, count: GLOBAL_AUTOMATION_UNLOCK_PURGES[key], owned: state => Boolean(state[field]),
  })),
].sort((a, b) => a.count - b.count)
const nextAuto = state => {
  const next = AUTOS.find(item => !item.owned(state))
  if (!next) return null
  return {
    id: 'next-automation', label: `Seed ${next.label}`, hint: `${next.count} Purges`,
    done: next.owned, apply: current => applyAutobuyerMilestones({
      ...current, purge: { ...current.purge, count: Math.max(current.purge?.count ?? 0, next.count) },
    }),
  }
}

const isStaged = (state, id) => state.challenges?.active === id &&
  state.resources[MONEY_ID] >= getPurgeGoalBits(state) &&
  (isChallengeCompleted(state, id) || !state.autoPurgeEnabled)

const stage = challenge => ({
  id: `stage-${challenge.id}`, label: `Stage ${challenge.id} at goal`, hint: challenge.codename,
  success: `${challenge.id} staged. Use Purge in the Factory to finish.`,
  done: state => isStaged(state, challenge.id),
  apply: state => stageDevChallengeFinish(state, challenge.id),
})

export function getDevDockContext(page, firmwareTab, state) {
  const topic = page === 'perks' && ['automation', 'prestige', 'kernels'].includes(firmwareTab) ? firmwareTab : page
  const active = DEV_CHALLENGES.find(item => item.id === state.challenges?.active)
  let actions = []
  let message
  if (active && (topic === 'game' || topic === 'challenges')) {
    if (isStaged(state, active.id)) message = `${active.id} is ready. Purge in the Factory to finish.`
    else actions = [stage(active)]
    return { topic, title: TITLES[topic], actions, message }
  }
  switch (topic) {
    case 'foundry':
      actions = foundryActions(state)
      if (!state.intro.byteCreated && checkpoint('compile-ready').done(state)) {
        message = 'Compile is ready. Use the Foundry’s Compile button.'
      }
      break
    case 'boosters':
      actions = [checkpoint('boost-ready'), gameSkip(state)]
      break
    case 'game':
      if (state.resources[MONEY_ID] >= getPurgeGoalBits(state)) {
        actions = [gameSkip(state)]
        message = 'Purge is ready. Use the Factory’s Purge button.'
      } else actions = [give('bits'), give('bits-purge'), gameSkip(state)]
      break
    case 'compute':
      actions = [give('pp'), gameSkip(state)]
      break
    case 'perks':
      actions = [give('pp')]
      break
    case 'automation':
      actions = [nextAuto(state), give('pp')].filter(Boolean)
      break
    case 'prestige':
      actions = [give('pp'), ...(!isEraEligible(state) ? [checkpoint('reboot-ready')] : [])]
      if (isEraEligible(state)) message = 'Reboot is ready.'
      break
    case 'kernels':
      actions = [give('kernels')]
      break
    case 'challenges': {
      const firstChallenge = DEV_CHALLENGES.find(item => !isChallengeCompleted(state, item.id))
      if (firstChallenge) actions = [stage(firstChallenge)]
      else message = 'All first wins are recorded. Stage repeats in Tools.'
      break
    }
    default:
      break
  }
  return { topic, title: TITLES[topic] ?? 'Current screen', actions: actions.filter(item => !item.done?.(state)), message }
}
