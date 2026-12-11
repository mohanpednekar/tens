import { isAchievementConditionMet, isOverflowModeUnlocked } from './engine.js'
import { GUIDE_BY_ID, isGuideSeen, OPENING_GUIDE_ID, OPENING_PRELUDE_ID } from './guides.js'

const chapter = (state, id) => {
  const { milestone: label, milestoneTrigger, trigger } = GUIDE_BY_ID[id]
  return {
    id,
    label,
    // An acknowledgment can preserve a reached unlock after a reset. Reboot is
    // an action milestone instead: seeing its guide never counts as doing it.
    reached: isAchievementConditionMet(state, milestoneTrigger ?? trigger)
      || (!milestoneTrigger && isGuideSeen(state, id)),
  }
}

export const getVisibleMilestones = state => {
  const factory = chapter(state, 'factory')
  const compile = chapter(state, 'byteFoundry')
  // The Factory latch is also evidence of the first Compile in older progress.
  const milestones = [
    { ...compile, reached: compile.reached || factory.reached },
    factory,
    chapter(state, 'power'),
    chapter(state, 'purge'),
    { id: 'firstPurge', label: 'First Purge', reached: isAchievementConditionMet(state, { kind: 'lifetimePurges', min: 1 }) },
    { id: 'compute', label: 'Open Compute', reached: isAchievementConditionMet(state, GUIDE_BY_ID.compute.trigger) },
    { id: 'overflow', label: 'DeGoogoled', reached: isOverflowModeUnlocked(state) },
    chapter(state, 'reboot'),
  ]
  const next = milestones.findIndex(({ reached }) => !reached)
  const shown = milestones.filter(({ reached }, index) => reached || index === next)
  // It ran only for new games; never imply returning players missed a required step.
  return isGuideSeen(state, OPENING_PRELUDE_ID) || (isGuideSeen(state, OPENING_GUIDE_ID) && isGuideSeen(state, 'byteFoundry'))
    ? [{ id: OPENING_GUIDE_ID, label: 'The Last Bit', reached: true }, ...shown]
    : shown
}
