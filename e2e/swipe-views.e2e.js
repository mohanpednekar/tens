import { expect, test, dismissStartupAchievementToasts } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'
import { detectAchievements } from '../src/game/engine.js'

const acknowledged = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
const open = async (page, stage, viewport, settled = false) => {
  await page.setViewportSize(viewport)
  const state = { ...SEEDS[stage](), guides: acknowledged }
  await page.addInitScript(state => localStorage.setItem('tens_game_state', JSON.stringify(state)), settled ? detectAchievements(state) : state)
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
const emulateSeamlessFold = async page => {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1133, height: 744, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 566, maskLength: 0 },
    devicePosture: { type: 'folded' },
  })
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

test('opening Manual directly from scrolled Settings resets the compact masked-hinge scrollport', async ({ page }) => {
  await open(page, 's2', { width: 590, height: 550 })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 590, height: 550, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 285, maskLength: 20 },
    devicePosture: { type: 'folded' },
  })
  await page.getByRole('button', { name: 'open settings', exact: true }).tap()
  await expect(title(page, 'Settings')).toBeVisible()
  const pane = page.locator('section[data-view-scrollport]').filter({ has: title(page, 'Settings') })
  await expect.poll(async () => (await pane.boundingBox()).width).toBeCloseTo(285, 0)
  await page.getByRole('button', { name: 'About TENS settings', exact: true }).scrollIntoViewIfNeeded()
  const surface = page.locator('section[data-view-scrollport]')
  await expect.poll(() => surface.evaluate(node => node.scrollTop)).toBeGreaterThan(150)
  await page.getByRole('button', { name: 'open manual', exact: true }).tap()
  await expect(title(page, 'Manual')).toBeVisible()
  await expect.poll(() => surface.evaluate(node => node.scrollTop)).toBe(0)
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
      // e2e:allow-synthetic Bridge simulation or deterministic touch-gesture regression, not a shortcut to a control.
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
  // Let the touch fling settle first, or it keeps scrolling past a reset.
  let settled = -1
  await expect.poll(async () => {
    const y = await page.evaluate(() => window.scrollY)
    const done = y === settled
    settled = y
    return done
  }, { intervals: [300] }).toBe(true)
  // Drag back down like a player until the page is at the top again.
  await expect(async () => {
    await drag(page, { x: 363, y: 160 }, { x: 362, y: 600 })
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 1500 }).toBe(0)
  }).toPass({ timeout: 15000 })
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

test('Firmware remains its own compact group with inner tabs', async ({ page }) => {
  await open(page, 's3', { width: 390, height: 844 }, true)
  await dismissStartupAchievementToasts(page)
  const firmware = page.getByRole('button', { name: 'open firmware', exact: true })
  // One tap selects Firmware. A second tap intentionally cycles its inner tab.
  await firmware.tap()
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
  await dismissStartupAchievementToasts(page)
  const tabTop = (await tabs.boundingBox()).y
  await swipe(page, true, tabTop - 6)
  await expect(active).toHaveText(/Upgrades/)
  await expect(title(page, 'Firmware Upgrades')).toBeVisible()
  await swipe(page, false, tabTop - 6)
  await expect(active).toHaveText(/Automation/)
})

test('the wide Progress gesture follows its visible tabs and does not start in the companion', async ({ page }) => {
  await open(page, 's2', { width: 1133, height: 744 })
  await emulateSeamlessFold(page)
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  const tabs = page.getByRole('tablist', { name: 'progress views' })
  const achievements = tabs.getByRole('tab', { name: 'open achievements' })
  const milestones = tabs.getByRole('tab', { name: 'open milestones' })
  await expect(achievements).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('region', { name: 'Side: Milestones' })).toBeVisible()
  await drag(page, { x: 950, y: 400 }, { x: 765, y: 400 })
  await expect(achievements).toHaveAttribute('aria-selected', 'true')
  await drag(page, { x: 560, y: 400 }, { x: 325, y: 400 })
  await expect(milestones).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('region', { name: 'Side: Achievements' })).toBeVisible()
})

test('both sibling views follow the finger, then the game commits the slide and fades the counter', async ({ page }) => {
  await open(page, 's2', { width: 390, height: 844 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  const achievements = title(page, 'Achievements')
  await expect(achievements).toBeVisible()
  await achievements.evaluate(element => { element.dataset.originalHeading = 'yes' })
  const indicator = page.locator('[data-page-indicator]')
  await expect(indicator).toHaveAttribute('data-visible', '')
  await expect(indicator.locator('span')).toHaveCount(3)
  await expect(indicator.locator('span').nth(0)).toHaveAttribute('data-current', '')
  expect(await indicator.evaluate(element => getComputedStyle(element).pointerEvents)).toBe('none')
  const dotBounds = await indicator.boundingBox()
  const navBounds = await page.getByRole('navigation', { name: 'main navigation' }).boundingBox()
  expect(dotBounds.y + dotBounds.height).toBeLessThan(navBounds.y)
  expect(dotBounds.x + dotBounds.width / 2).toBeCloseTo(195)
  await expect(indicator).not.toHaveAttribute('data-visible', '')

  const cdp = await page.context().newCDPSession(page)
  const at = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x ? [{ x, y: 49, id: 0 }] : [] })
  const incoming = page.locator('[data-swipe-preview]')
  const readX = element => new DOMMatrix(getComputedStyle(element).transform).m41
  try {
    await at('touchStart', 300)
    await at('touchMove', 250)
    await expect(incoming.locator('h1').filter({ hasText: 'Milestones' })).toBeAttached()
    await expect(achievements).toHaveAttribute('data-original-heading', 'yes')
    await expect(indicator).toHaveAttribute('data-visible', '')
    expect(await incoming.evaluate(readX)).toBeCloseTo(340)
    expect(await incoming.evaluate(element => new DOMMatrix(getComputedStyle(element.previousElementSibling).transform).m41)).toBeCloseTo(-50)
    await expect(incoming).toHaveAttribute('inert', '')
    await expect(title(page, 'Milestones')).toHaveCount(0) // Preview is never an accessible/live page.
    await at('touchMove', 150)
    expect(await incoming.evaluate(readX)).toBeCloseTo(240)
    await achievements.evaluate(element => {
      const panel = element.closest('[data-swipe-stage]').firstElementChild
      window.swipePaints = []
      const sample = () => {
        if (!element.isConnected || element.textContent.includes('Milestones')) return
        window.swipePaints.push(new DOMMatrix(getComputedStyle(panel).transform).m41)
        requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    })
    await at('touchEnd')
  } finally {
    await cdp.detach()
  }
  await expect(title(page, 'Milestones')).toBeVisible()
  const paints = await page.evaluate(() => window.swipePaints)
  expect(paints.length).toBeGreaterThan(1)
  expect(paints.every(x => x <= -150)).toBe(true) // No reset-to-origin frame with the outgoing view.
  await expect(incoming.locator('h1')).toHaveCount(0)
  await expect(indicator.locator('span').nth(1)).toHaveAttribute('data-current', '')
  await expect(indicator).toHaveAttribute('data-visible', '')
  await expect(indicator).not.toHaveAttribute('data-visible', '')
})

test('a reversed drag returns the same live view and hides the inert preview', async ({ page }) => {
  await open(page, 's2', { width: 390, height: 844 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  const heading = title(page, 'Achievements')
  await expect(heading).toBeVisible()
  await heading.evaluate(element => { element.dataset.originalHeading = 'yes' })
  const cdp = await page.context().newCDPSession(page)
  try {
    const at = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x ? [{ x, y: 49, id: 0 }] : [] })
    await at('touchStart', 300)
    await at('touchMove', 210)
    await expect(page.locator('[data-sliding]')).toHaveCount(1)
    await at('touchMove', 290)
    await at('touchEnd')
    await expect(page.locator('[data-sliding]')).toHaveCount(0)
    await expect(heading).toHaveAttribute('data-original-heading', 'yes')
  } finally {
    await cdp.detach()
  }
})

test('reduced motion navigates without translating or rendering the incoming screen', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page, 's2', { width: 390, height: 844 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  await expect(title(page, 'Achievements')).toBeVisible()
  const cdp = await page.context().newCDPSession(page)
  try {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 300, y: 49, id: 0 }] })
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 150, y: 49, id: 0 }] })
    await expect(page.locator('[data-sliding]')).toHaveCount(0)
    await expect(page.locator('[data-swipe-preview] h1')).toHaveCount(0)
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  } finally {
    await cdp.detach()
  }
  await expect(title(page, 'Milestones')).toBeVisible()
})

test('a single unlocked view has no position dots, and a short wide drag never moves the companion', async ({ page }) => {
  await open(page, 's2', { width: 1133, height: 744 })
  await emulateSeamlessFold(page)
  await expect(page.locator('[data-page-indicator]')).toHaveCount(0)
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  const side = page.getByRole('region', { name: 'Side: Milestones' })
  await expect(side).toBeVisible()
  const before = await side.boundingBox()
  const cdp = await page.context().newCDPSession(page)
  try {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 560, y: 400, id: 0 }] })
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 530, y: 400, id: 0 }] })
    await expect(page.locator('[data-pane="primary"] [data-sliding]')).toHaveCount(1)
    await expect(page.locator('[data-pane="side"] [data-sliding]')).toHaveCount(0)
    expect(await side.boundingBox()).toEqual(before)
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  } finally {
    await cdp.detach()
  }
  await expect(side).toBeVisible()
})

test('title edge icons use the same direction and slide as a gesture, without wrapping', async ({ page }) => {
  await page.addInitScript(() => {
    const animate = Element.prototype.animate
    Element.prototype.animate = function (frames, options) {
      const result = animate.call(this, frames, options)
      if (this.matches('[data-swipe-stage] > div, [data-swipe-icon-flight]') && frames[0]?.transform) {
        result.playbackRate = 0.25
      }
      return result
    }
  })
  await open(page, 's2', { width: 320, height: 760 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  const previous = name => page.getByRole('button', { name: `Previous screen: ${name}`, exact: true })
  const next = name => page.getByRole('button', { name: `Next screen: ${name}`, exact: true })
  const incoming = page.locator('[data-swipe-preview]')
  const transforms = () => incoming.evaluate(element => [
    element.previousElementSibling.getAnimations()[0]?.effect.getKeyframes().map(frame => frame.transform),
    element.getAnimations()[0]?.effect.getKeyframes().map(frame => frame.transform),
  ])
  const checkCentered = async name => {
    const bounds = await title(page, name).boundingBox()
    expect(bounds.x + bounds.width / 2).toBeCloseTo(160)
  }
  await expect(next('Milestones')).toHaveText('🚩')
  await expect(next('Milestones').locator('[data-page-neighbor-chevron]')).toBeVisible()
  const flight = page.locator('[data-swipe-icon-flight]')
  const flightFrames = () => flight.evaluate(element => {
    const animation = element.getAnimations()[0]
    if (!animation) return []
    const stage = element.closest('[data-swipe-stage]')
    const targetIcon = stage.querySelector('[data-swipe-preview] [data-page-title-icon]')
    const incoming = stage.querySelector('[data-swipe-preview]')
    const target = targetIcon.getBoundingClientRect()
    const targetCenter = target.left + target.width / 2 - stage.getBoundingClientRect().left -
      new DOMMatrix(getComputedStyle(incoming).transform).m41
    const frames = animation.effect.getKeyframes().map(frame =>
      new DOMMatrix(frame.transform).m41 + element.offsetWidth / 2)
    return [frames[0], frames[1], targetCenter]
  })
  await expect(page.locator('[data-page-neighbor="previous"]')).toHaveCount(0)
  await checkCentered('Achievements')
  await next('Milestones').tap()
  await expect.poll(transforms).toEqual([
    ['translate3d(0px, 0px, 0px)', 'translate3d(-320px, 0px, 0px)'],
    ['translate3d(320px, 0px, 0px)', 'translate3d(0px, 0px, 0px)'],
  ])
  await expect(incoming.locator('h1')).toHaveText(/Milestones/)
  await expect(incoming).toHaveAttribute('inert', '')
  await expect(flight).toHaveText('🚩')
  await expect(flight).toBeVisible()
  await expect(page.locator('[data-swipe-icon-hidden]')).toHaveCount(2)
  await expect.poll(async () => {
    const [start, end, destination] = await flightFrames()
    return start > end && Math.abs(end - destination) < 1
  }).toBe(true)
  await expect(title(page, 'Milestones')).toBeVisible()
  await expect(flight).toBeHidden()
  await expect(page.locator('[data-swipe-icon-hidden]')).toHaveCount(0)
  await expect(previous('Achievements')).toBeVisible()
  await expect(next('Game Statistics')).toBeVisible()
  await checkCentered('Milestones')

  await previous('Achievements').focus()
  await page.keyboard.press('Enter')
  await expect.poll(transforms).toEqual([
    ['translate3d(0px, 0px, 0px)', 'translate3d(320px, 0px, 0px)'],
    ['translate3d(-320px, 0px, 0px)', 'translate3d(0px, 0px, 0px)'],
  ])
  await expect(flight).toHaveText('⭐')
  await expect.poll(async () => {
    const [start, end, destination] = await flightFrames()
    return start < end && Math.abs(end - destination) < 1
  }).toBe(true)
  await expect(title(page, 'Achievements')).toBeFocused()

  await next('Milestones').tap()
  await expect(title(page, 'Milestones')).toBeVisible()
  await expect(title(page, 'Milestones')).not.toBeFocused()
  await next('Game Statistics').focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-sliding]')).toHaveCount(1)
  // The player can move focus before the animation finishes. Navigation still
  // settles, but must not steal focus from their newer target.
  const stableControl = page.getByRole('button', { name: 'open progress', exact: true })
  await stableControl.focus()
  await expect(title(page, 'Game Statistics')).toBeVisible()
  await expect(stableControl).toBeFocused()
  await expect(page.locator('[data-page-neighbor="next"]')).toHaveCount(0)
  await expect(previous('Milestones')).toBeVisible()
  await checkCentered('Game Statistics')
})

test('title icons navigate instantly with reduced motion and stay off split titles', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page, 's2', { width: 390, height: 844 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  await page.evaluate(() => {
    const surface = document.querySelector('[data-swipe-stage]')
    window.titleSlideChanges = 0
    const observer = new MutationObserver(events => { window.titleSlideChanges += events.length })
    observer.observe(surface, { attributes: true, attributeFilter: ['data-sliding'] })
  })
  await page.getByRole('button', { name: 'Next screen: Milestones' }).focus()
  await page.keyboard.press('Enter')
  await expect(title(page, 'Milestones')).toBeFocused()
  expect(await page.evaluate(() => window.titleSlideChanges)).toBe(0)
  await expect(page.locator('[data-swipe-icon-flight]')).toBeHidden()
  await expect(page.locator('[data-swipe-preview] h1')).toHaveCount(0)

  await page.setViewportSize({ width: 1133, height: 744 })
  await emulateSeamlessFold(page)
  await expect(page.getByRole('region', { name: 'Side: Achievements' })).toBeVisible()
  await expect(page.locator('[data-page-neighbor]')).toHaveCount(0)
})

test('the outgoing edge icon follows a drag continuously and returns on cancellation', async ({ page }) => {
  await open(page, 's2', { width: 390, height: 844 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  const current = title(page, 'Achievements')
  await expect(current).toBeVisible()
  // Direct the touch at the real title surface so Chromium does not retarget
  // the start toward nearby interactive achievement text on compact layouts.
  const at = (type, x) => current.evaluate((element, { type, x }) => {
    const touch = new Touch({ identifier: 4, target: element, clientX: x, clientY: 38 })
    // e2e:allow-synthetic Bridge simulation or deterministic touch-gesture regression, not a shortcut to a control.
    element.dispatchEvent(new TouchEvent(type, {
      bubbles: true,
      cancelable: true,
      touches: type === 'touchstart' || type === 'touchmove' ? [touch] : [],
      changedTouches: [touch],
    }))
  }, { type, x })
  await at('touchstart', 285)
  await at('touchmove', 230)
  const flight = page.locator('[data-swipe-icon-flight]')
  const source = page.locator('[data-page-neighbor="next"] [data-page-neighbor-icon]').first()
  const center = el => el.getBoundingClientRect().left + el.getBoundingClientRect().width / 2
  await expect(flight).toHaveText('🚩')
  await expect(flight).toBeVisible()
  await expect(page.locator('[data-swipe-icon-hidden]')).toHaveCount(2)
  // The lazy preview joined an already-moving panel; the replacement glyph
  // starts at the actual position of the source, not at a guessed waypoint.
  const start = await flight.evaluate(center)
  expect(start).toBeCloseTo(await source.evaluate(center), 0)
  await at('touchmove', 145)
  expect(await flight.evaluate(center)).toBeLessThan(start)
  await at('touchcancel', 145)
  await expect(flight).toBeHidden()
  await expect(current).toBeVisible()
  await expect(source).toBeVisible()
  await expect(page.locator('[data-swipe-icon-hidden]')).toHaveCount(0)

  await at('touchstart', 285)
  await at('touchmove', 210)
  await expect(flight).toBeVisible()
  await at('touchmove', 125)
  await at('touchend', 125)
  const landing = title(page, 'Milestones')
  await expect(landing).toBeVisible()
  await expect(landing.locator('[data-page-title-icon]')).toHaveText('🚩')
  await expect(flight).toBeHidden()
  await expect(page.locator('[data-swipe-icon-hidden]')).toHaveCount(0)

  // Also take the real touch path, starting below the short Milestones list
  // and away from interactive rows.
  const cdp = await page.context().newCDPSession(page)
  const send = (type, x) => cdp.send('Input.dispatchTouchEvent', {
    type, touchPoints: x ? [{ x, y: 690, id: 1 }] : [],
  })
  try {
    await send('touchStart', 310)
    await send('touchMove', 240)
    await expect(flight).toHaveText('📊')
    await send('touchMove', 155)
    await send('touchEnd')
  } finally {
    await cdp.detach()
  }
  await expect(title(page, 'Game Statistics')).toBeVisible()
  await expect(flight).toBeHidden()
})

test('leaving mid-slide cancels the flight without taking over the new page', async ({ page }) => {
  await page.addInitScript(() => {
    const animate = Element.prototype.animate
    Element.prototype.animate = function (frames, options) {
      const animation = animate.call(this, frames, options)
      if (this.matches('[data-swipe-stage] > div, [data-swipe-icon-flight]') && frames[0]?.transform) {
        animation.playbackRate = 0.12
        if (this.hasAttribute('data-swipe-icon-flight')) {
          animation.finished.then(() => { window.edgeFlightCancelled = false }, () => { window.edgeFlightCancelled = true })
        }
      }
      return animation
    }
  })
  await open(page, 's2', { width: 390, height: 844 })
  await page.getByRole('button', { name: 'open progress', exact: true }).tap()
  await page.getByRole('button', { name: 'Next screen: Milestones', exact: true }).tap()
  const flight = page.locator('[data-swipe-icon-flight]')
  await expect(flight).toBeVisible()
  await page.getByRole('button', { name: 'open settings', exact: true }).tap()
  await expect(title(page, 'Settings')).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.edgeFlightCancelled)).toBe(true)
  await expect(flight).toBeHidden()
  await expect(page.locator('[data-swipe-icon-hidden]')).toHaveCount(0)
})
