import {
  createInitialGameState, getActiveChallenge, getDiskLadderSizeBits,
  getPurgeGoalBits, isComputeBoostTurnAvailable, isEraEligible, isStorageUnlocked, purgeGame,
} from 'game/engine'
import { INTRO_BYTE_COMBINE_COST } from 'game/layers'
import { applyDevCheckpoint, DEV_CHALLENGES, earnDevChallengeCompletion, stageDevChallengeFinish } from './seedPresets'

describe('dev progression checkpoints', () => {
  it('fills only the Compile requirement and never reverts a compiled save', () => {
    const initial = createInitialGameState()
    const ready = applyDevCheckpoint(initial, 'compile-ready')
    expect(ready.intro.bits).toBe(INTRO_BYTE_COMBINE_COST)
    expect(ready.intro.byteCreated).toBe(false)
    expect(applyDevCheckpoint(ready, 'compile-ready')).toBe(ready)
    expect(initial.intro.bits).toBe(0)
  })

  it('provides a real full first disk and usable Boost and Reboot entry points', () => {
    const initial = createInitialGameState()
    const disk = applyDevCheckpoint(initial, 'full-disk')
    expect(isStorageUnlocked(disk)).toBe(true)
    expect(disk.intro.disks[getDiskLadderSizeBits(1)]).toBe(1)
    expect(disk.intro.disksBuiltTotal[getDiskLadderSizeBits(1)]).toBe(1)
    const boost = applyDevCheckpoint(disk, 'boost-ready')
    expect(isComputeBoostTurnAvailable(boost, 'burst', 1)).toBe(true)
    expect(boost.intro.disks).toBe(disk.intro.disks)
    const reboot = applyDevCheckpoint(boost, 'reboot-ready')
    expect(isEraEligible(reboot)).toBe(true)
    expect(reboot.era.count).toBe(0)
  })
})

describe('dev challenge checkpoints', () => {
  it.each(DEV_CHALLENGES)('stages and awards $id through the actual engine; a repeat never awards additional PP', ({ id }) => {
    const original = createInitialGameState()
    const staged = stageDevChallengeFinish(original, id)
    expect(getActiveChallenge(staged)?.id).toBe(id)
    expect(staged.resources.base).toBe(getPurgeGoalBits(staged))
    expect(staged.autoPurgeEnabled).toBe(false)
    expect(staged.challenges.completed[id]).toBeUndefined()

    const earned = earnDevChallengeCompletion(original, id)
    expect(earned.challenges.completed[id]).toBe(true)
    expect(earned.challenges.bestSeconds[id]).toBe(60)
    expect(earned.purge.points).toBeGreaterThan(0)
    expect(earned.challenges.active).toBeNull()
    expect(earnDevChallengeCompletion(earned, id)).toBe(earned)
    const repeatStage = stageDevChallengeFinish(earned, id)
    const repeated = purgeGame(repeatStage)
    expect(repeated.purge.points).toBe(earned.purge.points)
    expect(repeated.purge.count).toBe(earned.purge.count)
    expect(original.challenges.completed).toEqual({})
    expect(original.purge.points).toBe(0)
  })

  it('does not overwrite a different active challenge or accept an unknown id', () => {
    const stage = stageDevChallengeFinish(createInitialGameState(), 'F1')
    expect(stageDevChallengeFinish(stage, 'F2')).toBe(stage)
    expect(earnDevChallengeCompletion(stage, 'F2')).toBe(stage)
    expect(earnDevChallengeCompletion(stage, 'unknown')).toBe(stage)
  })
})
