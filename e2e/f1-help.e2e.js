import { test, expect } from './player-test.js'
import { createInitialGameState, enterChallenge } from '../src/game/engine.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

const initial = createInitialGameState()
const eligible = {
  ...initial,
  purge: { ...initial.purge, count: 5 },
  autobuyers: { tier01: 1 },
  intro: { ...initial.intro, mainGameUnlocked: true, byteCreated: true, capacity: 8192, disksBuiltTotal: { 8000: 1 } },
}
const initialRun = enterChallenge('F1')(eligible)
const seen = Object.fromEntries(GUIDE_DEFINITIONS.map(g => [g.id, getGuideVersionMark(g)]))
const run = { ...initialRun, guides: { ...initialRun.guides, catalog: GUIDE_CATALOG, seen } }
const capture = async (page, state, width, theme, path) => {
  await page.setViewportSize({ width, height: 844 })
  await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
  await page.addInitScript(({ state, theme }) => {
    if (sessionStorage.getItem('f1-capture')) return
    sessionStorage.setItem('f1-capture', '1')
    localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_theme_preference', theme)
  }, { state, theme })
  await page.goto('')
  const help = page.locator('summary').filter({ hasText: 'F1?' })
  await expect(help).toContainText('Get Kilobytes')
  await expect(help).toBeVisible()
  await expect(page.getByRole('button', { name: 'F1 Half Duplex details' })).toBeVisible()
  await expect(page.getByRole('button', {name:/^Dismiss /})).toHaveCount(0,{timeout:15000})
  await page.screenshot({ path: path + '-compact.png', animations: 'disabled' })
  await help.click()
  await expect(page.getByText('Let the Foundry supply your first Kilobytes.')).toBeVisible()
  await page.screenshot({ path: path + '-expanded.png', animations: 'disabled' })
  await help.click()
  await expect(page.getByText('Let the Foundry supply your first Kilobytes.')).not.toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
}
for (const width of [320, 430]) for (const theme of ['dark','light']) {
  test(`F1 help at ${width}px ${theme}`, async ({page}, info) => {
    await capture(page, run, width, theme, info.outputPath('f1'))
  })
}
