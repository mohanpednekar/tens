import { isAchievementConditionMet, isOverflowModeUnlocked } from './engine.js'
import { GUIDE_BY_ID, isGuideSeen } from './guides.js'

const chapterReached = (state, id) => {
  const { milestoneTrigger, trigger } = GUIDE_BY_ID[id]
  // An acknowledgment can preserve an unlock after a reset. But reading about
  // an action milestone such as Reboot never counts as doing it.
  return isAchievementConditionMet(state, milestoneTrigger ?? trigger)
    || (!milestoneTrigger && isGuideSeen(state, id))
}

export const getMilestoneTimeline = state => {
  const factory = chapterReached(state, 'factory')
  const reboot = chapterReached(state, 'reboot')
  const milestones = [
    { id: 'byteFoundry', label: 'Compile', reached: factory || chapterReached(state, 'byteFoundry') },
    { id: 'storage', label: 'Storage Pools', reached: factory || chapterReached(state, 'storage') },
    { id: 'factory', label: 'Factory', reached: factory },
    { id: 'dataLakes', label: 'Data Lake', reached: factory || chapterReached(state, 'dataLakes') },
    { id: 'power', label: 'Power', reached: chapterReached(state, 'power') },
    {
      id: 'firstPurge', label: 'Purge',
      reached: reboot || isAchievementConditionMet(state, { kind: 'lifetimePurges', min: 1 }),
      revealed: chapterReached(state, 'purge') || chapterReached(state, 'googol'),
    },
    { id: 'compute', label: 'Compute', reached: chapterReached(state, 'compute') },
    { id: 'overflow', label: 'DeGoogoled', reached: isOverflowModeUnlocked(state) },
    { id: 'reboot', label: 'Reboot', reached: reboot },
  ]
  return {
    visible: milestones.filter(({ reached, revealed }) => reached || revealed),
    hasMore: milestones.some(({ reached, revealed }) => !reached && !revealed),
  }
}
