import { GUIDE_DEFINITIONS } from 'game/guides'
import { MECHANIC_VISUALS } from './visuals'

it('covers every mechanic step without replacing the story or custom Factory funding sequence', () => {
  const mechanics = GUIDE_DEFINITIONS.filter(guide => !guide.firstRunOnly && guide.layout !== 'factoryChain')
  expect(Object.keys(MECHANIC_VISUALS).sort()).toEqual(mechanics.map(guide => guide.id).sort())
  for (const guide of mechanics) {
    const steps = MECHANIC_VISUALS[guide.id]
    expect(steps).toHaveLength(guide.steps.length)
    for (const rows of steps) {
      expect(rows.length).toBeGreaterThan(0)
      for (const { nodes } of rows) {
        expect(nodes.length).toBeGreaterThanOrEqual(2)
        expect(nodes.length).toBeLessThanOrEqual(3)
        for (const { icon, title, fill } of nodes) {
          expect(icon.length).toBeGreaterThan(0)
          expect(title.length).toBeGreaterThan(0)
          if (fill != null) expect(fill).toBeGreaterThan(0)
          if (fill != null) expect(fill).toBeLessThanOrEqual(1)
        }
      }
    }
  }
})
