import { createInitialGameState } from 'game/engine'
import { markGuideSeen } from 'game/guides'
import { getMilestoneTimeline } from 'game/milestones'

const ids = state => getMilestoneTimeline(state).visible.map(({ id }) => id)
const seen = (...guideIds) => guideIds.reduce((state, id) => markGuideSeen(id)(state), createInitialGameState())

describe('getMilestoneTimeline', () => {
  it('shows nothing but a "more to discover" hint on a fresh game', () => {
    const { visible, hasMore } = getMilestoneTimeline(createInitialGameState())
    expect(visible).toEqual([])
    expect(hasMore).toBe(true)
  })

  test.each([
    ['an acknowledged Compile guide', seen('byteFoundry'), ['byteFoundry']],
    ['acknowledged Compile and Storage guides', seen('byteFoundry', 'storage'), ['byteFoundry', 'storage']],
  ])('%s reveals only its own rows', (_name, state, expected) => {
    expect(ids(state)).toEqual(expected)
  })

  it('reveals Compile, Storage Pools and Data Lake once Factory is reached', () => {
    const state = seen('factory')
    expect(ids(state)).toEqual(expect.arrayContaining(['byteFoundry', 'storage', 'factory', 'dataLakes']))
  })

  it("does not count reading about Reboot as doing it", () => {
    const state = seen('reboot')
    expect(ids(state)).not.toContain('reboot')
  })

  it('counts a performed Reboot, which also implies Purge', () => {
    const base = createInitialGameState()
    const state = { ...base, era: { ...base.era, count: 1 } }
    expect(ids(state)).toEqual(expect.arrayContaining(['reboot', 'firstPurge']))
  })

  it('keeps the rail dotted until every milestone is reached', () => {
    const base = createInitialGameState()
    expect(getMilestoneTimeline({ ...base, era: { ...base.era, count: 1 } }).hasMore).toBe(true)
  })
})
