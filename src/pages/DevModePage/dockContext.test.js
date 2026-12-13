import { createInitialGameState, getPurgeGoalBits } from 'game/engine'
import { getDevDockContext } from './dockContext'
import { applyDevCheckpoint, stageDevChallengeFinish } from './seedPresets'

const ids = (page, tab, state = createInitialGameState()) =>
  getDevDockContext(page, tab, state).actions.map(item => item.id)

describe('contextual Dev Mode presets', () => {
  it('offers short, distinct lists and does not leak unrelated tools to utility screens', () => {
    expect(ids('foundry')).toEqual(['compile-ready', 'full-disk', 'boost-ready', '1h'])
    expect(ids('boosters')).toEqual(['boost-ready', '1h'])
    expect(ids('game')).toEqual(['bits', 'bits-purge', '1h'])
    expect(ids('compute')).toEqual(['pp', '1h'])
    for (const page of ['info', 'settings', 'arena', 'achievements', 'milestones', 'stats', 'darkweb']) {
      expect(ids(page, 'kernels')).toEqual([])
    }
  })

  it('follows the visible Firmware tab, not the last stale tab on a different page', () => {
    expect(ids('perks', 'automation')).toEqual(['purge-count', 'pp'])
    expect(ids('perks', 'prestige')).toEqual(['pp', 'reboot-ready'])
    expect(ids('perks', 'kernels')).toEqual(['kernels'])
    expect(ids('foundry', 'kernels')).not.toContain('kernels')
  })

  it('uses the same non-destructive checkpoint as the full Tools page', () => {
    const start = createInitialGameState()
    const checkpoint = getDevDockContext('foundry', null, start).actions.find(action => action.id === 'full-disk')
    const ready = checkpoint.apply(start)
    expect(ready).toEqual(applyDevCheckpoint(start, 'full-disk'))
    expect(checkpoint.done(ready)).toBe(true)
    expect(checkpoint.apply(ready)).toBe(ready)
  })

  it('stages but never auto-completes an active challenge and will not replace another active challenge', () => {
    const start = createInitialGameState()
    const active = stageDevChallengeFinish(start, 'F3')
    const unready = { ...active, resources: { ...active.resources, base: 0 } }
    expect(ids('challenges', null, start)).toEqual(['stage-F1'])
    expect(ids('challenges', null, active)).toEqual(['stage-F3'])
    const [item] = getDevDockContext('game', null, unready).actions
    expect(item.id).toBe('stage-F3')
    expect(item.done(unready)).toBe(false)
    const staged = item.apply(unready)
    expect(item.done(staged)).toBe(true)
    expect(staged.resources.base).toBe(getPurgeGoalBits(staged))
    expect(staged.challenges.completed.F3).toBeUndefined()
    expect(staged.purge.count).toBe(active.purge.count)
    const other = stageDevChallengeFinish(start, 'F4')
    expect(item.apply(other)).toBe(other)
  })
})
