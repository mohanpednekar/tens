import { applyAutobuyerMilestones, createInitialGameState, getDiskLadderSizeBits, getPurgeGoalBits } from 'game/engine'
import { DISK_ARRAY_LADDER_CAP } from 'game/layers'
import { getDevDockContext } from './dockContext'
import { applyDevCheckpoint, stageDevChallengeFinish } from './seedPresets'

const ids = (page, tab, state = createInitialGameState()) =>
  getDevDockContext(page, tab, state).actions.map(item => item.id)

describe('contextual Dev Mode presets', () => {
  it('uses the screen and the current save; unrelated screens get no presets', () => {
    const fresh = createInitialGameState()
    expect(ids('foundry')).toEqual(['compile-ready', '1m'])
    expect(ids('game')).toEqual(['bits', 'bits-purge', '15m'])
    expect(ids('compute')).toEqual(['pp', '15m'])
    const experienced = { ...fresh, purge: { ...fresh.purge, count: 7 } }
    expect(ids('game', null, experienced)).toEqual(['bits', 'bits-purge', '1h'])
    const rebooted = { ...fresh, era: { ...fresh.era, count: 1 } }
    expect(ids('game', null, rebooted)).toEqual(['bits', 'bits-purge', '1h'])
    const longer = { ...experienced, sleepModeCapLevel: 1 }
    expect(ids('game', null, longer)).toEqual(['bits', 'bits-purge', '8h'])
    const ready = { ...fresh, resources: { ...fresh.resources, base: getPurgeGoalBits(fresh) } }
    expect(ids('game', null, ready)).toEqual(['15m'])
    expect(getDevDockContext('game', null, ready).message).toMatch(/^Purge is ready/)
    for (const page of ['info', 'settings', 'arena', 'achievements', 'milestones', 'stats', 'darkweb']) {
      expect(ids(page, 'kernels')).toEqual([])
    }
  })

  it('follows the visible Firmware tab and advances the automation milestone by the real engine rule', () => {
    const fresh = createInitialGameState()
    expect(ids('perks', 'automation')).toEqual(['next-automation', 'pp'])
    const [first] = getDevDockContext('perks', 'automation', fresh).actions
    expect(first.label).toBe('Seed KB Autobuyer')
    const seeded = first.apply(fresh)
    expect(seeded.purge.count).toBe(1)
    expect(seeded.autobuyers.tier01).toBe(1)
    expect(getDevDockContext('perks', 'automation', seeded).actions[0].label).toBe('Seed MB Autobuyer')
    const maxed = applyAutobuyerMilestones({ ...fresh, purge: { ...fresh.purge, count: 128 } })
    expect(ids('perks', 'automation', maxed)).toEqual(['pp'])
    expect(ids('perks', 'prestige')).toEqual(['pp', 'reboot-ready'])
    expect(ids('perks', 'prestige', applyDevCheckpoint(fresh, 'reboot-ready'))).toEqual(['pp'])
    expect(ids('perks', 'kernels')).toEqual(['kernels'])
    expect(ids('foundry', 'kernels')).not.toContain('kernels')
  })

  it('advances Foundry seeds without hardcoding the disk size or overflowing an array', () => {
    const start = createInitialGameState()
    const compiled = { ...start, intro: { ...start.intro, byteCreated: true } }
    expect(ids('foundry', null, compiled)).toEqual(['full-disk', '15m'])
    const disk = getDevDockContext('foundry', null, compiled).actions[0].apply(compiled)
    expect(disk).toEqual(applyDevCheckpoint(compiled, 'full-disk'))
    expect(ids('foundry', null, disk)).toContain('boost-ready')
    const boosted = applyDevCheckpoint(disk, 'boost-ready')
    expect(ids('foundry', null, boosted)).not.toContain('boost-ready')
    const first = getDiskLadderSizeBits(1)
    const second = getDiskLadderSizeBits(2)
    const advanced = {
      ...boosted,
      intro: {
        ...boosted.intro, unlockedDiskSteps: 2,
        disksBuiltTotal: { [first]: DISK_ARRAY_LADDER_CAP, [second]: DISK_ARRAY_LADDER_CAP },
        disks: { [first]: 0, [second]: DISK_ARRAY_LADDER_CAP - 1 },
      },
    }
    const action = getDevDockContext('foundry', null, advanced).actions.find(item => item.id === `disk-${second}`)
    expect(action.label).toBe('Fill 10 KB disk')
    const filled = action.apply(advanced)
    expect(filled.intro.disks[second]).toBe(DISK_ARRAY_LADDER_CAP)
    expect(filled.intro.disksBuiltTotal[second]).toBe(DISK_ARRAY_LADDER_CAP)
    expect(ids('foundry', null, filled)).not.toContain(action.id)
    const inFlight = { ...advanced, intro: { ...advanced.intro, diskBuild: { sizeBits: second } } }
    expect(ids('foundry', null, inFlight)).not.toContain(action.id)
  })

  it('stages but never auto-completes an active challenge and leaves other runs alone', () => {
    const start = createInitialGameState()
    const active = stageDevChallengeFinish(start, 'F3')
    const unready = { ...active, resources: { ...active.resources, base: 0 } }
    expect(ids('challenges', null, start)).toEqual(['stage-F1'])
    expect(ids('challenges', null, active)).toEqual([])
    expect(getDevDockContext('challenges', null, active).message).toMatch(/^F3 is ready/)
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
