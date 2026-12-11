import { expect, test } from '@playwright/test'
import { detectAchievements } from '../src/game/engine.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

const title = 'Why is my monitor upside down?'
const toastFor = page => page.locator('[data-achievement-toast]').filter({ hasText: title })
const seed = async (page, device = 'desktop') => {
  await page.setViewportSize(device === 'desktop' ? { width: 1100, height: 800 } : { width: 430, height: 900 })
  await page.addInitScript(({ device, snapshot }) => {
    if (device !== 'desktop') {
      Object.defineProperty(navigator, 'maxTouchPoints', { value: 5 })
      Object.defineProperty(navigator, 'userAgent', { value: device === 'ipad' ? 'iPad' : 'iPhone Mobile' })
    }
    const screenOrientation = new EventTarget()
    screenOrientation.type = 'portrait-primary'
    Object.defineProperty(screen, 'orientation', { value: screenOrientation })
    window.setFactoryDisplay = value => {
      screenOrientation.type = value
      screenOrientation.dispatchEvent(new Event('change'))
    }
    if (sessionStorage.factoryInversionSeeded) return
    sessionStorage.factoryInversionSeeded = '1'
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    localStorage.setItem('tens_layout_preference', JSON.stringify({ mode: 'single' }))
  }, {
    device,
    snapshot: {
      ...detectAchievements(SEEDS.s2()),
      guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
    },
  })
  await page.clock.install()
  await page.goto('')
  await expect(page.getByRole('heading', { name: 'Byte Factory' })).toBeVisible()
}
const pose = (page, beta) => page.evaluate(value => {
  window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { beta: value, gamma: 0 }))
}, beta)
const invertedMatrix = 'matrix(-1, 0, 0, -1, 0, 0)'

test('desktop flip is keyboard accessible, reversible, persists the unlock, and inverts only its own toast', async ({ page }) => {
  await seed(page)
  const flip = page.getByRole('button', { name: 'Flip Factory display' })
  const factory = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Byte Factory' }) }).first()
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
  await pose(page, 178)
  await page.clock.fastForward(11_000)
  await expect(toastFor(page)).toHaveCount(0)
  await page.evaluate(() => window.setFactoryDisplay('portrait-secondary'))
  await page.clock.fastForward(10_300)
  await expect(toastFor(page)).toHaveCSS('transform', invertedMatrix)
})

test('an upright interface can award the secret from an inverted phone pose', async ({ page }) => {
  await seed(page, 'phone')
  await pose(page, -178)
  await page.clock.fastForward(5500)
  await pose(page, 0)
  await pose(page, -178)
  await page.clock.fastForward(5500)
  await expect(toastFor(page)).toHaveCount(0)
  await page.clock.fastForward(5000)
  await expect(toastFor(page)).toHaveCSS('transform', invertedMatrix)
})

test('a phone that denies motion access has a reversible on-screen fallback', async ({ page }) => {
  await page.addInitScript(() => {
    DeviceOrientationEvent.requestPermission = () => Promise.resolve('denied')
  })
  await seed(page, 'phone')
  await page.getByRole('button', { name: 'Check Factory orientation' }).click()
  await expect(page.getByRole('button', { name: 'Restore Factory orientation' })).toBeVisible()
  await page.clock.fastForward(11_000)
  await expect(toastFor(page)).toHaveCSS('transform', invertedMatrix)
})
