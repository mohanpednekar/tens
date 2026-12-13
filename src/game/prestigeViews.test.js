import { createInitialGameState } from './engine'
import { ERA_ELIGIBILITY_PP, PURGE_THRESHOLD, TIER_DEFINITIONS } from './layers'
import { getPrestigeViews } from './prestigeViews'

const ids = state => getPrestigeViews(state).map(({ id }) => id)
const initial = createInitialGameState()
const factory = { ...initial, intro: { ...initial.intro, mainGameUnlocked: true } }

test('does not reveal any prestige before its real progression gate', () => {
  expect(ids(initial)).toEqual([])
  expect(ids(factory)).toEqual([])
  expect(ids({ ...factory, guides: { ...factory.guides, scaleUpRevealed: true } })).toEqual(['scaleUp'])
  const top = TIER_DEFINITIONS.at(-1).id
  expect(ids({ ...factory, owned: { ...factory.owned, [top]: 1 } })).toContain('overclock')
  expect(ids({ ...factory, resources: { ...factory.resources, base: PURGE_THRESHOLD } })).toContain('purge')
})

test('reveals Reboot when ready, and keeps its screen after resetting PP', () => {
  const ready = { ...factory, purge: { ...factory.purge, points: ERA_ELIGIBILITY_PP } }
  expect(ids(ready)).toContain('reboot')
  expect(ids({ ...factory, era: { ...factory.era, count: 1 } })).toContain('reboot')
  expect(ids({ ...ready, runPeaks: {} })).toEqual([])
})
