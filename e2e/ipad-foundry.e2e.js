import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

const tablet = 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
const landscape = { width: 1133, height: 744 }
const portrait = { width: 744, height: 1133 }
const guideState = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }

test.use({ userAgent: tablet, hasTouch: true, viewport: landscape, reducedMotion: 'reduce' })

const load = async (page, capacity) => {
  await page.addInitScript(seed => {
    localStorage.setItem('tens_game_state', JSON.stringify(seed))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
  }, {
    saveSchemaVersion: 3,
    guides: guideState,
    intro: { capacity, mainGameUnlocked: true, byteCreated: true },
  })
  await page.goto('')
  const foundry = page.getByRole('button', { name: 'open byte foundry', exact: true })
  await expect(foundry).toBeVisible()
  await foundry.click()
}

test('iPad mini keeps both pools in one Foundry and shows selected details alongside in landscape', async ({ page }) => {
  await load(page, 8388608)
  const foundry = page.getByRole('region', { name: 'Primary: Foundry' })
  const list = foundry.locator('[data-side-panel-main]')
  const stream = foundry.getByRole('region', { name: 'Data Stream', exact: true })
  const pool1 = list.getByRole('region', { name: 'pool 1', exact: true })
  const pool2 = list.getByRole('region', { name: 'pool 2', exact: true })
  await expect(stream).toBeVisible()
  await expect(pool1).toBeVisible()
  await expect(pool2).toBeVisible()
  await expect(foundry.getByRole('complementary', { name: 'MB Pool' })).toBeVisible()
  await expect(page.getByRole('region', { name: /^Side:/ })).toHaveCount(0)
  await pool1.getByRole('button', { name: 'KB Pool', exact: true }).click()
  await expect(foundry.getByRole('complementary', { name: 'KB Pool' })).toBeVisible()
  await expect(foundry.getByRole('complementary', { name: 'MB Pool' })).toHaveCount(0)
  await page.setViewportSize(portrait)
  await expect(foundry.getByRole('complementary')).toHaveCount(0)
  const [first, second] = await Promise.all([pool1.boundingBox(), pool2.boundingBox()])
  expect(first.x).toBeCloseTo(second.x, 0)
  expect(first.width).toBeCloseTo(second.width, 0)
  expect(second.y).toBeGreaterThan(first.y)
})

test('one unlocked pool still uses the centered Foundry workspace and its own detail panel', async ({ page }) => {
  await load(page, 8192)
  const foundry = page.getByRole('region', { name: 'Primary: Foundry' })
  const list = foundry.locator('[data-side-panel-main]')
  await expect(list.getByRole('region', { name: /^pool \d$/ })).toHaveCount(1)
  await expect(foundry.getByRole('complementary', { name: 'KB Pool' })).toBeVisible()
  const nav = await page.getByRole('navigation', { name: 'main navigation' }).boundingBox()
  const content = await foundry.boundingBox()
  expect(content.x).toBeCloseTo(nav.width, 0)
  expect(landscape.width - content.x - content.width).toBeCloseTo(nav.width, 0)
})
