import { expect, test } from '@playwright/test'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

const acknowledged = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
const open = async (page, stage, viewport) => {
  await page.setViewportSize(viewport)
  await page.addInitScript(state => localStorage.setItem('tens_game_state', JSON.stringify(state)), { ...SEEDS[stage](), guides: acknowledged })
  await page.goto('')
}

// Real Chromium touch input (not untrusted DOM events), with multiple samples so
// vertical drags can reach the browser compositor and actually scroll the page.
const drag = async (page, from, to, type = 'touchEnd') => {
  const cdp = await page.context().newCDPSession(page)
  try {
    const send = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
    await send('touchStart', [{ ...from, id: 0 }])
    for (let i = 1; i <= 5; i++) {
      await send('touchMove', [{
        x: from.x + (to.x - from.x) * i / 5,
        y: from.y + (to.y - from.y) * i / 5,
        id: 0,
      }])
    }
    await send(type, [])
  } finally {
    await cdp.detach()
  }
}
const title = (page, name) => page.getByRole('heading', { name, exact: true, level: 1 })
const swipe = (page, left = true, y = 48) => drag(page, { x: left ? 290 : 90, y }, { x: left ? 90 : 290, y })
test.use({ hasTouch: true })

test('compact swipes move between unlocked sibling screens, stop at ends, and leave the main tab selected', async ({ page }) => {
  await open(page, 's2', { width: 390, height: 844 })
  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  await progress.tap()
  await expect(title(page, 'Achievements')).toBeVisible()
  await swipe(page, false)
  await expect(title(page, 'Achievements')).toBeVisible()
  await swipe(page)
  await expect(title(page, 'Milestones')).toBeVisible()
  // Below Milestones’ short list, the rest of the screen is still a swipe surface.
  await swipe(page, true, 480)
  await expect(title(page, 'Game Statistics')).toBeVisible()
  await swipe(page)
  await expect(title(page, 'Game Statistics')).toBeVisible()
  await swipe(page, false)
  await expect(title(page, 'Milestones')).toBeVisible()
  await expect(progress).toHaveAttribute('aria-current', 'page')
})

test('an outward boundary swipe does not block an immediate inward non-cancelable swipe', async ({ page }) => {
  await open(page, 's2', { width: 390, height: 844 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  const heading = title(page, 'Achievements')
  await expect(heading).toBeVisible()
  await swipe(page, false)
  await expect(heading).toBeVisible()
  await heading.evaluate(element => {
    // The compositor's decision to make a subsequent touch non-cancelable
    // varies with its scheduling. Pin the observed sequence for this regression.
    const send = (type, x, cancelable) => {
      const touch = new Touch({ identifier: 0, target: element, clientX: x, clientY: 48 })
      element.dispatchEvent(new TouchEvent(type, {
        bubbles: true,
        cancelable,
        touches: type === 'touchend' ? [] : [touch],
        changedTouches: [touch],
      }))
    }
    send('touchstart', 290, false)
    send('touchmove', 200, false)
    send('touchmove', 140, false)
    send('touchend', 90, false)
  })
  await expect(title(page, 'Milestones')).toBeVisible()
})

test('vertical, cancelled, and edge gestures do not change compact screens', async ({ page }) => {
  await open(page, 's2', { width: 390, height: 640 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  await expect(title(page, 'Achievements')).toBeVisible()
  await drag(page, { x: 363, y: 500 }, { x: 362, y: 130 })
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(40)
  await expect(title(page, 'Achievements')).toBeAttached()
  await page.evaluate(() => window.scrollTo(0, 0))
  await drag(page, { x: 382, y: 74 }, { x: 140, y: 76 })
  await expect(title(page, 'Achievements')).toBeVisible()
  await drag(page, { x: 280, y: 74 }, { x: 90, y: 77 }, 'touchCancel')
  await expect(title(page, 'Achievements')).toBeVisible()
  const cdp = await page.context().newCDPSession(page)
  try {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 300, y: 65, id: 0 }, { x: 270, y: 90, id: 1 }] })
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 105, y: 65, id: 0 }, { x: 75, y: 90, id: 1 }] })
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  } finally {
    await cdp.detach()
  }
  await expect(title(page, 'Achievements')).toBeVisible()
})

test('Firmware’s inner tabs take precedence over the compact Systems group', async ({ page }) => {
  await open(page, 's3', { width: 390, height: 844 })
  const systems = page.getByRole('button', { name: 'open systems', exact: true })
  for (let i = 0; i < 3 && !await title(page, 'Firmware Upgrades').isVisible(); i++) await systems.tap()
  await expect(title(page, 'Firmware Upgrades')).toBeVisible()
  const tabs = page.getByRole('tablist', { name: 'firmware view' })
  const active = tabs.getByRole('tab', { selected: true })
  await expect(active).toHaveText(/Automation/)
  // A drag starting over an interactive tab does not become a page swipe.
  const box = await active.boundingBox()
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  await drag(page, { x, y }, { x: x + 114, y })
  await expect(active).toHaveText(/Automation/)
  const tabSurface = page.locator('main[data-swipe-views]')
  await expect(tabSurface).toBeVisible()
  // Start in the heading-to-tab gap, not on an interactive upgrade control.
  const tabTop = (await tabs.boundingBox()).y
  await swipe(page, true, tabTop - 6)
  await expect(active).toHaveText(/Prestige/)
  await expect(title(page, 'Firmware Upgrades')).toBeVisible()
  await swipe(page, false, tabTop - 6)
  await expect(active).toHaveText(/Automation/)
})

test('the wide Progress gesture follows its visible tabs and does not start in the companion', async ({ page }) => {
  await open(page, 's2', { width: 1133, height: 744 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  const tabs = page.getByRole('tablist', { name: 'progress views' })
  const achievements = tabs.getByRole('tab', { name: 'open achievements' })
  const milestones = tabs.getByRole('tab', { name: 'open milestones' })
  await expect(achievements).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('region', { name: 'Side: Milestones' })).toBeVisible()
  await drag(page, { x: 950, y: 170 }, { x: 765, y: 170 })
  await expect(achievements).toHaveAttribute('aria-selected', 'true')
  await drag(page, { x: 490, y: 170 }, { x: 270, y: 173 })
  await expect(milestones).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('region', { name: 'Side: Achievements' })).toBeVisible()
})
