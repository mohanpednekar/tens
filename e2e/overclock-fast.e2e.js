import { expect, test } from './player-test.js'
import { createInitialGameState } from '../src/game/engine.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { MONEY_ID, PURGE_THRESHOLD } from '../src/game/layers.js'

for (const count of [10, 11]) {
  test(`Overclock Fast at ${count} Scale Ups before the visible Purge`, async ({ page }) => {
    const fresh = createInitialGameState()
    const state = {
      ...fresh,
      intro: { ...fresh.intro, mainGameUnlocked: true, byteCreated: true },
      purge: { ...fresh.purge, count: 1 },
      resources: { ...fresh.resources, [MONEY_ID]: PURGE_THRESHOLD },
      scaleUpTargetTierIndex: count,
      scaleUpCount: count,
      overclockLastClaimCompletedLevels: 6,
      achievements: { ...fresh.achievements, earned: { overclockStep1: true } },
      guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
    }
    await page.setViewportSize({ width: 390, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(seed => {
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_game_state', JSON.stringify(seed))
    }, state)
    await page.goto('')
    await page.getByLabel('purge available banner').getByRole('button', { name: /^Purge / }).click()
    await page.getByRole('dialog', { name: 'Purge?', exact: true }).getByRole('button', { name: 'Purge', exact: true }).click()
    const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')))
    await expect.poll(async () => (await save()).purge.count).toBe(2)
    await expect.poll(async () => Boolean((await save()).achievements.earned.overclockStep2)).toBe(count === 10)
  })
}
