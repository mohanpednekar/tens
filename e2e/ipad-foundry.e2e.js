import { expect, test } from '@playwright/test'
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
    localStorage.setItem('tens_layout_preference', JSON.stringify({ mode: 'split' }))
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

test('iPad mini Foundry keeps one full-width stream, then pairs pools only in landscape', async ({ page }) => {
  await load(page, 8388608)
  const stream = page.getByRole('region', { name: 'Data Stream', exact: true })
  const pool1 = page.locator('[data-foundry-pool="1"]')
  const pool2 = page.locator('[data-foundry-pool="2"]')
  await expect(stream).toHaveCount(1)
  await expect(pool1).toBeVisible()
  await expect(pool2).toBeVisible()
  await expect(page.locator('[data-pane="side"]')).toHaveCount(0)

  const [full, left, right] = await Promise.all([stream.boundingBox(), pool1.boundingBox(), pool2.boundingBox()])
  expect(full.x).toBeCloseTo(left.x, 0)
  expect(full.width).toBeGreaterThan(850)
  expect(right.x).toBeGreaterThan(left.x + left.width)
  expect(right.y).toBeCloseTo(left.y, 0)
  expect(right.x + right.width).toBeCloseTo(full.x + full.width, 0)

  const expand = pool1.getByRole('button', { name: 'expand pool 1', exact: true })
  await expand.click()
  await expect(pool1.getByRole('button', { name: 'collapse pool 1', exact: true })).toHaveAttribute('aria-expanded', 'true')
  await expect(pool2.getByRole('button', { name: 'expand pool 2', exact: true })).toHaveAttribute('aria-expanded', 'false')
  const expanded = await pool1.boundingBox()
  expect(expanded.width).toBeCloseTo(left.width, 0)
  expect(expanded.height).toBeGreaterThan(left.height)
  expect((await pool2.boundingBox()).y).toBeCloseTo(right.y, 0)
  expect(await pool1.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true)

  await page.setViewportSize(portrait)
  await expect.poll(async () => (await pool2.boundingBox()).y > (await pool1.boundingBox()).y).toBe(true)
  const [first, second] = await Promise.all([pool1.boundingBox(), pool2.boundingBox()])
  expect(first.x).toBeCloseTo(second.x, 0)
  expect(first.width).toBeCloseTo(second.width, 0)
  expect(first.width).toBeGreaterThan(480)
  await expect(pool1.getByRole('button', { name: 'collapse pool 1', exact: true })).toHaveAttribute('aria-expanded', 'true')
})

test('early single pool spans the same centered landscape content as the Data Stream', async ({ page }) => {
  await load(page, 8192)
  const pool = page.locator('[data-foundry-pool]')
  const stream = page.getByRole('region', { name: 'Data Stream', exact: true })
  await expect(pool).toHaveCount(1)
  const [single, full] = await Promise.all([pool.boundingBox(), stream.boundingBox()])
  expect(single.width).toBeGreaterThan(850)
  expect(single.x).toBeCloseTo(full.x, 0)
  expect(single.width).toBeCloseTo(full.width, 0)
})
