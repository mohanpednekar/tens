import {
  applyAutobuyerMilestones, enterChallenge, getChallengeUnlockPurges, getDiskLadderSizeBits,
  getPurgeGoalBits, isChallengeCompleted, isChallengeUnlocked, purgeGame,
} from 'game/engine'
import {
  CHALLENGE_DEFINITIONS, ERA_ELIGIBILITY_PP, INTRO_BYTE_COMBINE_COST,
  INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, INTRO_DISK_UNLOCK_CAPACITY, MONEY_ID,
} from 'game/layers'
import { isChallengeLive } from 'game/engine/challenges'

export const DEV_CHALLENGES = CHALLENGE_DEFINITIONS.filter(({ id }) => isChallengeLive(id))

const withFactory = state => ({
  ...state,
  intro: {
    ...state.intro,
    byteCreated: true,
    mainGameUnlocked: true,
    capacity: Math.max(state.intro.capacity, INTRO_DISK_UNLOCK_CAPACITY),
  },
})

const withBits = (state, bits) => ({
  ...state, resources: { ...state.resources, [MONEY_ID]: Math.max(state.resources[MONEY_ID], bits) },
})

const firstDisk = getDiskLadderSizeBits(1)
export const DEV_CHECKPOINTS = [
  {
    id: 'compile-ready', label: 'Compile ready',
    done: state => state.intro.byteCreated || state.intro.bits >= INTRO_BYTE_COMBINE_COST,
    apply: state => ({ ...state, intro: { ...state.intro, bits: INTRO_BYTE_COMBINE_COST } }),
  },
  {
    id: 'full-disk', label: 'Full 1 KB disk',
    done: state => (state.intro.disks?.[firstDisk] ?? 0) > 0,
    apply: state => {
      const opened = withFactory(state)
      const { intro } = opened
      return {
        ...opened, intro: {
          ...intro,
          disksBuiltTotal: { ...intro.disksBuiltTotal, [firstDisk]: Math.max(1, intro.disksBuiltTotal?.[firstDisk] ?? 0) },
          disks: { ...intro.disks, [firstDisk]: 1 },
        },
      }
    },
  },
  {
    id: 'boost-ready', label: 'First Boost ready',
    done: state => state.intro.capacity >= INTRO_COMPUTE_CORE_UNLOCK_CAPACITY && (state.intro.computeCores ?? 0) > 0,
    apply: state => {
      const opened = withFactory(state)
      return {
        ...opened, intro: {
          ...opened.intro,
          capacity: Math.max(opened.intro.capacity, INTRO_COMPUTE_CORE_UNLOCK_CAPACITY),
          computeCores: Math.max(1, opened.intro.computeCores ?? 0),
          computeCoresEverEarned: Math.max(1, opened.intro.computeCoresEverEarned ?? 0),
        },
      }
    },
  },
  {
    id: 'reboot-ready', label: 'Reboot ready',
    done: state => state.purge.points >= ERA_ELIGIBILITY_PP && state.intro.mainGameUnlocked,
    apply: state => {
      const opened = withFactory(state)
      return { ...opened, purge: { ...opened.purge, points: Math.max(opened.purge.points, ERA_ELIGIBILITY_PP) } }
    },
  },
]

export const applyDevCheckpoint = (state, id) => {
  const preset = DEV_CHECKPOINTS.find(item => item.id === id)
  return preset && !preset.done(state) ? preset.apply(state) : state
}

// Stage through the real entry reducer. Only a locked challenge needs synthetic prerequisites.
// Completed challenges remain unlocked after Reboot, even with zero Purges in the new era.
export const stageDevChallengeFinish = (state, id) => {
  const challenge = DEV_CHALLENGES.find(item => item.id === id)
  if (!challenge || (state.challenges?.active && state.challenges.active !== id)) return state
  let staged = state
  if (state.challenges?.active !== id) {
    const opened = withFactory(state)
    const unlocked = isChallengeUnlocked(opened, id) ? opened : applyAutobuyerMilestones({
      ...opened, purge: { ...opened.purge, count: Math.max(opened.purge.count, getChallengeUnlockPurges(challenge)) },
    })
    staged = enterChallenge(id)(unlocked)
    if (staged === unlocked) return state
  }
  const ready = withBits(staged, getPurgeGoalBits(staged))
  // Preserve automation on repeat seeds; only a first-win seed pauses Auto-Purge.
  return isChallengeCompleted(state, id) ? ready : { ...ready, autoPurgeEnabled: false }
}

// Run the ordinary first-win purge in the isolated slot. Seed a known test time only for a new
// run; never overwrite a previous best or modify a different challenge already underway.
export const earnDevChallengeCompletion = (state, id) => {
  if (isChallengeCompleted(state, id)) return state
  const staged = stageDevChallengeFinish(state, id)
  if (staged === state) return state
  const timed = state.challenges?.active === id ? staged : {
    ...staged, challenges: { ...staged.challenges, activeSeconds: 60 },
  }
  return purgeGame(timed)
}
