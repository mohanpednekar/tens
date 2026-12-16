import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

const guideState = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }

for (const [capacity, credit] of [[4096, 1], [8192, 8]]) {
  test(`Foundry books ${credit === 1 ? 'bit' : 'Byte'} credits at ${capacity} bits of Capacity`, async ({ page }) => {
    const now = Date.now()
    await page.clock.install({ time: now })
    await page.clock.pauseAt(now + 1000)
    await page.addInitScript(({ capacity, guideState }) => {
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_whats_new_seen', '999.0.0')
      localStorage.setItem('tens_game_state', JSON.stringify({
        saveSchemaVersion: 3,
        guides: guideState,
        purchaseLevels: { tier01: 2 },
        intro: {
          byteCreated: true, capacity, bits: 0, speedCapacity: 8, bitrateGainLevel: 3,
          // The pool and read cache have no room to consume new output; no disk has been built.
          poolBuffers: { 1: 8000 }, diskCache: { 8000: 8000 },
        },
      }))
    }, { capacity, guideState })
    await page.goto('')
    const foundry = page.getByRole('button', { name: 'open byte foundry', exact: true })
    if (await foundry.isVisible()) await foundry.click()
    const stream = page.getByLabel('Data Stream', { exact: true })
    await expect(stream).toBeVisible()

    const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).intro)
    const balances = []
    for (let tick = 0; tick < 10; tick++) {
      await page.clock.runFor(100)
      balances.push((await read()).bits)
    }
    expect(balances.at(-1)).toBe(8)
    expect(balances.every(balance => balance % credit === 0)).toBe(true)
    // React can coalesce adjacent credits before the save is observable. An odd
    // balance still proves that partial Bytes were credited at this tier.
    if (credit === 1) expect(balances.some(balance => balance % 2 === 1)).toBe(true)
    else expect(balances.slice(0, -1)).toEqual(Array(9).fill(0))
  })
}
