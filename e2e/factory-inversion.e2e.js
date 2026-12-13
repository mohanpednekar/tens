import { expect, test } from './player-test.js'
import { detectAchievements } from '../src/game/engine.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

const title = 'Why is my monitor upside down?'
const toastFor = page => page.locator('[data-achievement-toast]').filter({ hasText: title })
const seed = async (page, device = 'desktop', stage = 's2', split = false) => {
  await page.setViewportSize(device === 'desktop' ? { width: split ? 1440 : 1100, height: split ? 600 : 800 } : { width: 430, height: 900 })
  await page.addInitScript(({ device, snapshot, split }) => {
    if (device !== 'desktop') {
      Object.defineProperty(navigator, 'maxTouchPoints', { value: 5 })
      Object.defineProperty(navigator, 'userAgent', { value: device === 'ipad' ? 'iPad' : 'iPhone Mobile' })
    }
    const screenOrientation = new EventTarget()
    screenOrientation.type = 'portrait-primary'
    Object.defineProperty(screen, 'orientation', { value: screenOrientation })
    window.setFactoryDisplay = value => {
      screenOrientation.type = value
      // e2e:allow-synthetic Mocked page lifecycle or device sensor, not a control activation.
      screenOrientation.dispatchEvent(new Event('change'))
    }
    if (sessionStorage.factoryInversionSeeded) return
    sessionStorage.factoryInversionSeeded = '1'
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    localStorage.setItem('tens_layout_preference', JSON.stringify({ mode: split ? 'split' : 'single' }))
  }, {
    device,
    split,
    snapshot: {
      ...detectAchievements(SEEDS[stage]()),
      guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
    },
  })
  await page.clock.install()
  await page.goto('')
  await expect(page.getByRole('heading', { name: 'Byte Factory', level: 1, exact: true })).toBeVisible()
}
const pose = (page, beta) => page.evaluate(value => {
  // e2e:allow-synthetic Mocked page lifecycle or device sensor, not a control activation.
  window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { beta: value, gamma: 0 }))
}, beta)
const invertedMatrix = 'matrix(-1, 0, 0, -1, 0, 0)'

test('desktop flip is keyboard accessible, reversible, persists the unlock, and inverts only its own toast', async ({ page }) => {
  await seed(page)
  const flip = page.getByRole('button', { name: 'Flip Factory display' })
  const factory = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Byte Factory', level: 1, exact: true }) }).first()
  await flip.focus()
  await page.keyboard.press('Enter')
  await expect(factory).toHaveCSS('transform', invertedMatrix)
  await page.clock.fastForward(5000)
  await page.keyboard.press('Escape')
  await expect(factory).toHaveCSS('transform', 'none')
  await flip.click()
  await page.clock.fastForward(7000)
  await expect(toastFor(page)).toHaveCount(0)
  await page.clock.fastForward(3500)
  await expect(toastFor(page)).toHaveCSS('transform', invertedMatrix)
  await page.getByRole('button', { name: 'Restore Factory orientation' }).click()
  await expect(factory).toHaveCSS('transform', 'none')
  await expect(toastFor(page)).toHaveCSS('transform', invertedMatrix)
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.tens_game_state).achievements.earned.upsideDownMonitor)).toBe(true)
  await page.reload()
  await expect(toastFor(page)).toHaveCount(0)
})

test('iPad requires actual display inversion, not the physical pose alone', async ({ page }) => {
  await seed(page, 'ipad')
  await expect(page.getByRole('button', { name: /Factory orientation|Flip Factory display/ })).toHaveCount(0)
  await pose(page, -90)
  await page.clock.fastForward(11_000)
  await expect(toastFor(page)).toHaveCount(0)
  await page.evaluate(() => window.setFactoryDisplay('portrait-secondary'))
  await page.clock.fastForward(10_300)
  await expect(toastFor(page)).toHaveCSS('transform', invertedMatrix)
})

test('an upright interface can award the secret from an inverted phone pose', async ({ page }) => {
  await seed(page, 'phone')
  await pose(page, 180)
  await page.clock.fastForward(11_000)
  await expect(toastFor(page)).toHaveCount(0)
  await pose(page, -90)
  await page.clock.fastForward(5500)
  await pose(page, 0)
  await pose(page, -90)
  await page.clock.fastForward(5500)
  await expect(toastFor(page)).toHaveCount(0)
  await page.clock.fastForward(5000)
  await expect(toastFor(page)).toHaveCSS('transform', invertedMatrix)
})

test('the progressed compact Systems heading still offers a fallback after motion is denied', async ({ page }) => {
  await page.addInitScript(() => {
    DeviceOrientationEvent.requestPermission = () => Promise.resolve('denied')
  })
  await seed(page, 'phone', 'mid')
  const systems = page.getByRole('button', { name: 'open systems', exact: true })
  await expect(systems).toHaveAttribute('aria-description', /Activate again to switch views/)
  const visibleToggle = page.getByRole('button', { name: 'Check Factory orientation', exact: true })
  await expect(visibleToggle).toHaveCount(1)
  await visibleToggle.click()
  await expect(page.getByRole('button', { name: 'Restore Factory orientation' })).toBeVisible()
  await page.clock.fastForward(11_000)
  await expect(toastFor(page)).toHaveCSS('transform', invertedMatrix)
})

test('a flipped Factory companion keeps the Purge meter inside its own pane while scrolling', async ({ page }) => {
  await seed(page, 'desktop', 'mid', true)
  await page.getByRole('button', { name: 'open byte foundry', exact: true }).click()
  await page.getByRole('button', { name: 'open byte factory', exact: true }).click({ button: 'right' })
  const side = page.getByRole('region', { name: 'Side: Factory' })
  await expect(side).toBeVisible()
  await side.getByRole('button', { name: 'Flip Factory display' }).click()
  const meter = side.locator('[aria-label="purge progress"]')
  await expect(meter).toHaveCSS('position', 'sticky')
  const scrollBox = await side.boundingBox()
  await page.mouse.move(scrollBox.x + scrollBox.width / 2, scrollBox.y + scrollBox.height / 2)
  await page.mouse.wheel(0, 200)
  await expect.poll(() => side.evaluate(pane => pane.scrollTop)).toBeGreaterThan(0)
  const paneBox = await side.boundingBox()
  const meterBox = await meter.boundingBox()
  expect(meterBox.x).toBeGreaterThanOrEqual(paneBox.x - 1)
  expect(meterBox.x + meterBox.width).toBeLessThanOrEqual(paneBox.x + paneBox.width + 1)
  expect(Math.abs(meterBox.y + meterBox.height - paneBox.y - paneBox.height)).toBeLessThanOrEqual(1)
})
