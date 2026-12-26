import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { expect, test, openSystemsPage, openSprints, dismissStartupAchievementToasts } from './player-test.js'
import { detectAchievements } from '../src/game/engine.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'
import { navigateCapturePage } from '../scripts/lib/capture.mjs'

const guidesAcknowledged = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }

const loadStage = async (page, stage, viewport, setUp = state => state) => {
  await page.setViewportSize(viewport)
  await page.addInitScript(state => {
    if (!localStorage.getItem('tens_game_state')) localStorage.setItem('tens_game_state', JSON.stringify(state))
  }, setUp({ ...SEEDS[stage](), guides: guidesAcknowledged }))
  await page.goto('')
}

test('wide desktop opens one page and ignores an old Split preference', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('tens_layout_preference', JSON.stringify({ mode: 'split', ratio: 0.6, pins: { game: 'boosters' } }))
  })
  await loadStage(page, 's2', { width: 1133, height: 744 })
  await expect(page.getByRole('region', { name: 'Primary: Factory' })).toBeVisible()
  await expect(page.getByRole('region', { name: 'Side: Power' })).toHaveCount(0)
  await page.getByRole('button', { name: 'open power' }).click({ button: 'right' })
  await expect(page.getByRole('region', { name: 'Side: Power' })).toHaveCount(0)
  await page.getByRole('button', { name: 'open settings' }).click()
  await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible()
  await expect(page.getByRole('group', { name: 'layout preference' })).toHaveCount(0)
  await expect(page.getByRole('group', { name: 'navigation side' })).toHaveCount(0)
})

test('a wide book fold automatically places the two pages at the physical hinge', async ({ page }) => {
  await loadStage(page, 's2', { width: 1120, height: 744 })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1120, height: 744, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 550, maskLength: 20 },
    devicePosture: { type: 'folded' },
  })
  await expect.poll(() => page.evaluate(() => matchMedia('(horizontal-viewport-segments: 2)').matches)).toBe(true)
  const factory = page.getByRole('region', { name: 'Primary: Factory' })
  const power = page.getByRole('region', { name: 'Side: Power' })
  await expect(power).toBeVisible()
  const left = await factory.boundingBox()
  const right = await power.boundingBox()
  expect(left.x + left.width).toBeCloseTo(550, 0)
  expect(right.x).toBeCloseTo(570, 0)
  await expect(page.getByRole('separator', { name: 'Resize panes' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Pin to side' })).toHaveCount(0)
  const original = await factory.elementHandle()
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1120, height: 744, deviceScaleFactor: 1, mobile: false })
  await expect(power).toHaveCount(0)
  expect(await original.evaluate(node => node.isConnected)).toBe(true)
})

test('a dead hinge keeps Settings and Manual in one segment without losing the wide Factory pairing', async ({ page }) => {
  await loadStage(page, 's2', { width: 1120, height: 744 })
  const cdp = await page.context().newCDPSession(page)
  const setFold = maskLength => cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1120, height: 744, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 550, maskLength },
    devicePosture: { type: 'folded' },
  })
  await setFold(20)
  const power = page.getByRole('region', { name: 'Side: Power' })
  await expect(power).toBeVisible()
  await page.getByRole('button', { name: 'open settings' }).click()
  const settings = page.getByRole('region', { name: 'Primary: Settings' })
  await expect(settings.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible()
  const rightOf = async locator => {
    const { x, width } = await locator.boundingBox()
    return x + width
  }
  await expect.poll(() => rightOf(settings)).toBeCloseTo(550, 0)
  await page.getByRole('button', { name: 'open manual' }).click()
  const manual = page.getByRole('region', { name: 'Primary: Manual' })
  await expect(manual).toBeVisible()
  await expect.poll(() => rightOf(manual)).toBeCloseTo(550, 0)
  await manual.getByRole('button', { name: 'byte foundry topic' }).click()
  await setFold(0)
  await expect.poll(() => rightOf(manual)).toBeCloseTo(1120, 0)
  await page.getByRole('button', { name: 'open byte factory' }).click()
  await expect(power).toBeVisible()
  await expect.poll(async () => (await power.boundingBox()).x).toBeCloseTo(550, 0)
})

for (const [width, hinge] of [[760, 370], [590, 285]]) {
  test(`an unpaired Factory at ${width}px keeps navigation and its fixed Purge meter off the dead hinge`, async ({ page }) => {
    // Post-Purge save: a pre-Googol first run intentionally has no meter.
    await loadStage(page, 's3', { width, height: 744 })
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width, height: 744, deviceScaleFactor: 1, mobile: false,
      displayFeature: { orientation: 'vertical', offset: hinge, maskLength: 20 },
      devicePosture: { type: 'folded' },
    })
    const meter = page.getByLabel('purge progress', { exact: true })
    await expect(meter).toBeVisible()
    await expect(page.getByRole('region', { name: 'Side: Power' })).toHaveCount(0)
    await expect.poll(async () => {
      const { x, width: meterWidth } = await meter.boundingBox()
      return x + meterWidth
    }).toBeCloseTo(hinge, 0)
    const nav = page.getByRole('navigation', { name: 'main navigation' })
    await expect(nav).toBeVisible()
    const { x, width: navWidth } = await nav.boundingBox()
    expect(x + navWidth).toBeLessThanOrEqual(hinge)
    await page.getByRole('button', { name: 'open settings', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible()
  })
}

test('native Sprint detail dialog stays usable on one segment of a compact dead hinge', async ({ page }) => {
  await loadStage(page, 's3', { width: 590, height: 744 })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 590, height: 744, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 285, maskLength: 20 },
    devicePosture: { type: 'folded' },
  })
  await openSprints(page)
  const open = page.getByRole('button', { name: 'open sprint 10m' })
  await open.click()
  const details = page.getByRole('dialog', { name: 'Daily Sprint' })
  await expect(details.getByRole('heading', { name: 'Objective' })).toBeVisible()
  const { x, width } = await details.boundingBox()
  expect(x).toBeGreaterThanOrEqual(0)
  expect(x + width).toBeLessThanOrEqual(285)
  await page.keyboard.press('Escape')
  await expect(details).toHaveCount(0)
  await expect(open).toBeFocused()
})

test('paired Arena keeps the Sprint dialog and controls on the primary side of a dead hinge', async ({ page }) => {
  await loadStage(page, 's3', { width: 1120, height: 744 })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1120, height: 744, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 550, maskLength: 20 },
    devicePosture: { type: 'folded' },
  })
  await openSprints(page)
  await expect(page.getByRole('region', { name: 'Side: Factory' })).toBeVisible()
  await page.getByRole('button', { name: 'open sprint 10m' }).click()
  const details = page.getByRole('dialog', { name: 'Daily Sprint' })
  await expect(details.getByRole('heading', { name: 'Objective' })).toBeVisible()
  const { x, width } = await details.boundingBox()
  expect(x).toBeGreaterThanOrEqual(0)
  expect(x + width).toBeLessThanOrEqual(550)
  const buyGb = details.getByRole('button', { name: /^Auto-buy GB:/ })
  const gb = await buyGb.boundingBox()
  expect(gb.x + gb.width).toBeLessThanOrEqual(550)
  await details.getByRole('button', { name: 'start sprint 10m' }).click()
  await expect(details).toHaveCount(0)
  await expect(page.getByLabel('sprint run 10m', { exact: true })).toBeVisible()
})

test('paired modals keep the offline Continue and challenge confirmation away from the dead hinge', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))
  })
  await loadStage(page, 's3', { width: 1120, height: 744 }, state => ({
    ...state, purge: { ...state.purge, count: 5 },
  }))
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1120, height: 744, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 550, maskLength: 20 },
    devicePosture: { type: 'folded' },
  })
  const offHinge = async control => {
    await expect(control).toBeVisible()
    await expect.poll(async () => {
      const bounds = await control.boundingBox()
      return bounds ? bounds.x + bounds.width : Infinity
    }).toBeLessThanOrEqual(550)
  }
  const notice = page.getByRole('dialog', { name: 'offline progress notice', exact: true })
  const continueButton = notice.getByRole('button', { name: 'Continue: dismiss offline progress notice' })
  await offHinge(continueButton)
  const { width: scrimWidth } = await page.locator('[data-modal-viewport]').boundingBox()
  expect(scrimWidth).toBeCloseTo(1120, 0)
  await continueButton.click()
  await expect(notice).toHaveCount(0)

  await page.getByRole('button', { name: 'open challenges', exact: true }).click()
  await expect(page.getByRole('region', { name: 'Side: Factory' })).toBeVisible()
  await page.getByRole('button', { name: 'Start challenge F1 · Half Duplex', exact: true }).click()
  const confirmation = page.getByRole('dialog', { name: /^Start .*\?$/ })
  const start = confirmation.getByRole('button', { name: 'Start challenge', exact: true })
  await offHinge(start)
  await start.click()
  await expect(confirmation).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Exit challenge/i })).toBeVisible()
})

test('a paired Factory achievement toast expands on the usable side of a dead hinge', async ({ page }) => {
  await loadStage(page, 's2', { width: 1120, height: 744 })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1120, height: 744, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 550, maskLength: 20 },
    devicePosture: { type: 'folded' },
  })
  await expect(page.getByRole('region', { name: 'Side: Power' })).toBeVisible()
  const toasts = page.getByRole('status', { name: 'achievement notifications', exact: true })
  const details = toasts.getByRole('button', { name: 'Details for It compiles, ship it', exact: true })
  await expect(details).toBeVisible()
  const { x, width } = await details.boundingBox()
  expect(x).toBeGreaterThanOrEqual(0)
  expect(x + width).toBeLessThanOrEqual(550)
  await details.click()
  await expect(details).toHaveAttribute('aria-expanded', 'true')
})

test('the first-run Foundry gate keeps Factory out of navigation', async ({ page }) => {
  await loadStage(page, 's0', { width: 1133, height: 744 })
  await expect(page.getByRole('region', { name: 'Primary: Foundry' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'open byte factory' })).toHaveCount(0)
  await page.getByRole('button', { name: 'open manual' }).click()
  await expect(page.getByRole('region', { name: 'Primary: Manual' })).toBeVisible()
})

test('the primary scroll position survives folding and unfolding', async ({ page }) => {
  await loadStage(page, 's2', { width: 466, height: 678 })
  await page.getByRole('button', { name: 'open manual' }).click()
  await page.getByRole('button', { name: 'byte foundry topic' }).click()
  await page.getByRole('button', { name: 'storage topic' }).click()
  // Clicking Storage can itself scroll the page to its visible control.
  // Record that settled position before issuing the player's actual wheel.
  const settleFrame = () => page.evaluate(() => new Promise(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(resolve))))
  await settleFrame()
  await page.mouse.move(220, 350)
  const before = await page.evaluate(() => ({
    top: window.scrollY,
    max: document.scrollingElement.scrollHeight - document.scrollingElement.clientHeight,
  }))
  const distance = 76
  const scroll = Math.min(before.top + distance, before.max)
  expect(scroll).toBeGreaterThan(before.top)
  await page.mouse.wheel(0, distance)
  // Playwright's wheel dispatch completes before the compositor scrolls.
  // An existing non-zero position proves nothing about this wheel; wait for
  // the entire observable delta before transferring the scroll owner.
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scroll)
  await settleFrame()
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll)

  await page.setViewportSize({ width: 951, height: 585 })
  const primary = page.getByRole('region', { name: 'Primary: Manual' })
  await expect.poll(() => primary.evaluate(pane => pane.scrollTop)).toBe(scroll)
  await settleFrame()
  expect(await primary.evaluate(pane => pane.scrollTop)).toBe(scroll)
  await page.setViewportSize({ width: 466, height: 678 })
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scroll)
  await settleFrame()
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll)
})

test('the wide Factory keeps just one offline progress notice', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))
  })
  await loadStage(page, 's1', { width: 1133, height: 744 })
  await expect(page.getByRole('region', { name: 'Primary: Factory' })).toBeVisible()
  const notice = page.getByRole('dialog', { name: 'offline progress notice', exact: true })
  await expect(notice).toHaveCount(1)
  await notice.getByRole('button', { name: 'Continue: dismiss offline progress notice' }).click()
  await expect(notice).toHaveCount(0)
})

test('open, start and revisit Sprint details on a phone', async ({ page }) => {
  page.setDefaultTimeout(8_000)
  await loadStage(page, 's3', { width: 390, height: 700 }, detectAchievements)
  await openSprints(page)
  await dismissStartupAchievementToasts(page)

  const open = page.getByRole('button', { name: 'open sprint 10m' })
  const details = page.getByRole('dialog', { name: 'Daily Sprint' })
  for (const id of ['10m', '1h', '10h']) {
    await expect(page.getByLabel(`sprint ${id} reset`, { exact: true })).toBeVisible()
  }
  await expect(page.getByRole('button', { name: 'start sprint 10m' })).toHaveCount(0)
  await open.click()
  await expect(details.getByRole('heading', { name: 'Objective' })).toBeVisible()
  await expect(details.getByLabel('sprint 10m conditions')).toBeVisible()
  await expect(details).toBeInViewport({ ratio: 0.99 })
  await page.keyboard.press('Escape')
  await expect(details).toHaveCount(0)
  await expect(open).toBeFocused()

  await open.click()
  const start = details.getByRole('button', { name: 'start sprint 10m' })
  await expect(start).toHaveText('Start')
  await start.click()
  const active = page.getByLabel('sprint run 10m', { exact: true })
  await expect(active).toBeVisible()
  await dismissStartupAchievementToasts(page)
  await active.getByRole('button', { name: 'Sprint progress and controls' }).click()
  await active.getByRole('button', { name: 'sprint 10m details' }).click()
  await expect(details.getByRole('heading', { name: 'This run' })).toBeVisible()
  await details.getByRole('button', { name: 'Close Sprint details' }).click()
  await active.getByRole('button', { name: 'back to sprints' }).click()
  await expect(page.getByRole('progressbar', { name: 'sprint 10m progress' })).toBeVisible()
  await dismissStartupAchievementToasts(page)
  await page.getByRole('button', { name: 'sprint 10m details' }).click()
  await expect(details.getByRole('heading', { name: 'This run' })).toBeVisible()
  await details.getByRole('button', { name: 'Close Sprint details' }).click()
  await page.setViewportSize({ width: 320, height: 700 })
  await expect(page.getByLabel('sprint 10m reset', { exact: true })).toBeInViewport()
  const resume = page.getByRole('button', { name: 'continue sprint 10m' })
  await expect(resume).toHaveText('▶ Continue')
  await expect(resume).toBeInViewport()
  await resume.click()
  await expect(active).toBeVisible()
})

test('Sprint Auto-pause holds time outside play, then reset switches it permanently to Continue', async ({ page }) => {
  test.setTimeout(60000)
  const today = Date.UTC(2026, 10, 14, 23, 57, 0)
  const reset = Date.UTC(2026, 10, 15)
  await page.clock.install({ time: today })
  await loadStage(page, 's3', { width: 390, height: 700 })
  await openSprints(page)
  const daily = page.getByLabel('sprint 10m', { exact: true })
  const details = page.getByRole('dialog', { name: 'Daily Sprint' })
  // Auto-pause is per Sprint: its Switch lives in that Sprint's details sheet.
  const toggle = details.getByRole('button', { name: 'Auto-pause sprint 10m' })
  await daily.getByRole('button', { name: 'open sprint 10m' }).click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await toggle.click()
  await details.getByRole('button', { name: 'start sprint 10m' }).click()
  const back = page.getByRole('button', { name: 'back to sprints' })
  await back.click()
  const pausedTime = daily.getByText(/Paused · .* left/)
  const originalTime = await pausedTime.textContent()
  await page.clock.fastForward(5000)
  await expect(pausedTime).toHaveText(originalTime)
  await page.reload()
  await openSprints(page)
  await daily.getByRole('button', { name: 'sprint 10m details' }).click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await details.getByRole('button', { name: 'Close Sprint details' }).click()
  await expect(pausedTime).toHaveText(originalTime)
  await daily.getByRole('button', { name: 'resume sprint 10m' }).click()
  await back.click()
  await expect(daily.getByRole('button', { name: 'resume sprint 10m' })).toBeVisible()

  const remaining = reset - await page.evaluate(() => Date.now())
  await page.clock.fastForward(remaining + 4000)
  await expect(daily.getByRole('button', { name: 'continue sprint 10m' })).toBeVisible()
  await expect(pausedTime).toHaveCount(0)
  await daily.getByRole('button', { name: 'continue sprint 10m' }).click()
  await back.click()
  await expect(daily.getByRole('button', { name: 'continue sprint 10m' })).toBeVisible()
  await daily.getByRole('button', { name: 'sprint 10m details' }).click()
  await expect(details.getByRole('button', { name: 'restart sprint 10m' })).toHaveCount(0)
  await details.getByRole('button', { name: 'forfeit sprint 10m' }).click()
  await details.getByRole('button', { name: 'Forfeit', exact: true }).click()
  await daily.getByRole('button', { name: 'open sprint 10m' }).click()
  await expect(details.getByRole('button', { name: 'start sprint 10m' })).toBeVisible()
})

test('Auto-pause holds a Sprint when opening Settings or backgrounding the app', async ({ page }) => {
  test.setTimeout(60000)
  await page.clock.install({ time: Date.UTC(2026, 10, 14, 12) })
  await loadStage(page, 's3', { width: 1133, height: 744 })
  await openSprints(page)
  await page.getByRole('button', { name: 'open sprint 10m' }).click()
  await page.getByRole('button', { name: 'Auto-pause sprint 10m' }).click()
  await page.getByRole('button', { name: 'start sprint 10m' }).click()
  const readRun = () => page.evaluate(() => {
    const run = JSON.parse(localStorage.getItem('tens_game_state')).daily.runs['10m']
    return { paused: Number.isFinite(run.pausedAt), elapsed: run.simSeconds }
  })
  await page.getByRole('button', { name: 'open settings' }).click()
  await expect(page.getByRole('region', { name: 'Primary: Settings' })).toBeVisible()
  await expect.poll(async () => (await readRun()).paused).toBe(true)
  const elapsed = (await readRun()).elapsed
  await page.clock.fastForward(5000)
  expect((await readRun()).elapsed).toBe(elapsed)
  await openSprints(page)
  await page.getByRole('button', { name: 'resume sprint 10m' }).click()
  await expect.poll(async () => (await readRun()).paused).toBe(false)

  const setVisibility = value => page.evaluate(next => {
    Object.defineProperty(document, 'visibilityState', { value: next, configurable: true })
    // e2e:allow-synthetic Mocked page lifecycle or device sensor, not a control activation.
    document.dispatchEvent(new Event('visibilitychange'))
  }, value)
  await setVisibility('hidden')
  await expect.poll(async () => (await readRun()).paused).toBe(true)
  const hiddenElapsed = (await readRun()).elapsed
  await page.clock.fastForward(5000)
  expect((await readRun()).elapsed).toBe(hiddenElapsed)
  await setVisibility('visible')
  await expect.poll(async () => (await readRun()).paused).toBe(false)
})

test('Foundry balances stay centered independently when Ping activates', async ({ page }) => {
  await loadStage(page, 's2', { width: 390, height: 844 })
  await openSystemsPage(page, 'Byte Foundry', 'open byte foundry')
  const summaries = [
    page.getByRole('heading', { name: 'Data Stream', exact: true }),
    page.getByRole('button', { name: /^(expand|collapse) pool 1$/ }).locator('..'),
  ]
  const centerOffsets = heading => heading.evaluate(node => {
    const summary = node.parentElement
    const box = summary.getBoundingClientRect()
    const balance = summary.querySelector(':scope > p').getBoundingClientRect()
    return {
      x: Math.abs(balance.x + balance.width / 2 - box.x - box.width / 2),
      y: Math.abs(balance.y + balance.height / 2 - box.y - box.height / 2),
    }
  })
  const expectCentered = async (heading, active) => {
    const { x, y } = await centerOffsets(heading)
    expect(x).toBeLessThan(1)
    if (active) expect(y).toBeGreaterThan(1)
    else expect(y).toBeLessThan(1)
  }
  for (const width of [320, 390, 744]) {
    await page.setViewportSize({ width, height: 844 })
    for (const heading of summaries) await expectCentered(heading, false)
  }
  await expect(page.getByRole('button', { name: 'ping to generate a bit', exact: true })).toHaveCount(0)
  await expectCentered(summaries[0], false)
  await expectCentered(summaries[1], false)
  await page.getByRole('button', { name: 'ping pool 1 staging', exact: true }).click()
  await expect(page.getByRole('progressbar', { name: 'pool 1 fill-based bandwidth multiplier ping bonus' })).toBeVisible()
  await expectCentered(summaries[1], true)
})

for (const [width, theme] of [[320, 'light'], [430, 'dark']]) {
  test(`five compact groups fit at ${width}px (${theme}); solo and competitive stay separate and utilities remain direct`, async ({ page }) => {
  await page.addInitScript(theme => localStorage.setItem('tens_theme_preference', theme), theme)
  await loadStage(page, 's3', { width, height: 850 })
  const bar = page.getByRole('navigation', { name: 'main navigation' })
  const buttons = bar.getByRole('button')
  await expect(buttons).toHaveText(['🏭Systems', '🔧Firmware', '🏁Challenges', '🏅Progress', '🏟️Arena'])
  for (const button of await buttons.all()) await expect(button).toBeInViewport({ ratio: 1 })
  const heading = name => page.getByRole('heading', { level: 1, name, exact: true })
  const arena = bar.getByRole('button', { name: 'open arena', exact: true })
  const challenges = bar.getByRole('button', { name: 'open challenges', exact: true })
  const utility = page.getByRole('navigation', { name: 'utility navigation' })
  await expect(utility).toBeVisible()
  expect((await utility.boundingBox()).width).toBeLessThan(width / 2)
  await expect(utility.getByRole('button', { name: 'open settings' })).toBeInViewport()
  await expect(utility.getByRole('button', { name: 'open manual' })).toBeInViewport()
  await challenges.click()
  await expect(heading('Sprints')).toBeVisible()
  await challenges.click()
  await expect(heading('Factory Challenges')).toBeVisible()
  await arena.click()
  await expect(heading('Min It')).toBeVisible()
  await arena.click()
  await expect(heading('Min It')).toBeVisible()
  await utility.getByRole('button', { name: 'open manual' }).click()
  await expect(heading('Manual')).toBeVisible()
  await challenges.click()
  await expect(heading('Factory Challenges')).toBeVisible()
  await utility.getByRole('button', { name: 'open settings' }).click()
  await expect(heading('Settings')).toBeVisible()
  await bar.getByRole('button', { name: 'open progress' }).click()
  await expect(heading('Achievements')).toBeVisible()
  await page.screenshot({ path: test.info().outputPath(`navigation-${width}-${theme}.png`), animations: 'disabled' })
  })
}

test('phone Factory keeps the Purge meter directly above the single nav bar', async ({ page }) => {
  await loadStage(page, 'mid', { width: 390, height: 844 })
  const bar = page.getByRole('navigation', { name: 'main navigation' })
  const factory = bar.getByRole('button', { name: 'open systems' })
  if (await factory.getAttribute('aria-current') !== 'page') await factory.click()
  await expect(page.getByRole('heading', { level: 1, name: 'Byte Factory', exact: true })).toBeVisible()
  await expect(page.getByRole('tablist', { name: 'factory views' })).toHaveCount(0)
  const mainBox = await bar.boundingBox()
  const meterBox = await page.locator('[aria-label="purge progress"]').boundingBox()
  expect(Math.abs(meterBox.y + meterBox.height - mainBox.y)).toBeLessThanOrEqual(1)
  await factory.click()
  await expect(page.getByRole('heading', { level: 1, name: 'Compute', exact: true })).toBeVisible()
})

test('Progress stays the same while title icons follow keyboard and touch cycling', async ({ page }) => {
  const seed = SEEDS.mid()
  await page.setViewportSize({ width: 320, height: 800 })
  await page.addInitScript(state => localStorage.setItem('tens_game_state', JSON.stringify(state)), {
    ...seed,
    achievements: { ...seed.achievements, earned: { ...seed.achievements.earned, notFound: 1 } },
    guides: guidesAcknowledged,
  })
  await page.goto('')
  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  const checkTitle = async (name, icon) => {
    const heading = page.getByRole('heading', { level: 1, name, exact: true })
    await expect(heading).toBeVisible()
    await expect(heading.locator('[data-page-title-icon]')).toHaveText(icon)
    await expect(progress).toHaveText('🏅Progress')
    await expect(progress).toHaveAttribute('aria-current', 'page')
  }
  await progress.click()
  await expect(page.getByRole('tablist', { name: 'progress views' })).toHaveCount(0)
  await checkTitle('Achievements', '⭐')
  await progress.press('Enter')
  await checkTitle('Milestones', '🚩')
  await progress.press('Space')
  await checkTitle('Game Statistics', '📊')
  await progress.click()
  await checkTitle('Dark web', '🧅')
  await progress.click()
  await checkTitle('Achievements', '⭐')
  await page.getByRole('button', { name: 'open settings', exact: true }).click()
  await expect(progress).toHaveText('🏅Progress')
  await expect(progress).not.toHaveAttribute('aria-description')
})

test('a phone group with only one unlocked view has no cycle hint', async ({ page }) => {
  await loadStage(page, 's0', { width: 390, height: 844 })
  const bar = page.getByRole('navigation', { name: 'main navigation' })
  const foundry = bar.getByRole('button', { name: 'open systems' })
  await expect(foundry).toHaveAttribute('aria-current', 'page')
  await expect(foundry).not.toHaveAttribute('aria-description')
  await expect(foundry).toHaveText('🏭Systems')
  const heading = page.getByRole('heading', { level: 1, name: 'Byte Foundry', exact: true })
  await expect(heading).toBeVisible()
  await expect(heading.locator('[data-page-title-icon]')).toHaveText('🔥')
  await foundry.click()
  await expect(foundry).toHaveAttribute('aria-current', 'page')
})

test('Systems and Firmware keep fixed labels while switching unlocked views', async ({ page }) => {
  await loadStage(page, 'mid', { width: 390, height: 844 })
  const bar = page.getByRole('navigation', { name: 'main navigation' })
  const systems = bar.getByRole('button', { name: 'open systems', exact: true })
  const firmware = bar.getByRole('button', { name: 'open firmware', exact: true })
  await openSystemsPage(page, 'Byte Foundry', 'open byte foundry')
  const checkTitle = async (name, icon) => {
    const heading = page.getByRole('heading', { level: 1, name, exact: true })
    await expect(heading).toBeVisible()
    await expect(heading.locator('[data-page-title-icon]')).toHaveText(icon)
    await expect(systems).toHaveText('🏭Systems')
  }
  await checkTitle('Byte Foundry', '🔥')
  await systems.click()
  await checkTitle('Power', '⚡')
  await systems.click()
  await checkTitle('Byte Factory', '🏭')
  await systems.click()
  await checkTitle('Compute', '🖥️')
  await firmware.click()
  await expect(page.getByRole('heading', { level: 1, name: 'Firmware Upgrades' })).toBeVisible()
  await systems.click()
  await checkTitle('Compute', '🖥️')
})

test('a boost does not hide the only Systems screen’s title on phones', async ({ page }) => {
  const state = SEEDS.s2()
  state.intro.computeBoosts = { standard: { queue: [1], remainingSeconds: 600 } }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(seed => localStorage.setItem('tens_game_state', JSON.stringify(seed)), {
    ...state, guides: guidesAcknowledged,
  })
  await page.goto('')
  const systems = page.getByRole('button', { name: 'open systems', exact: true })
  await expect(systems).toHaveAttribute('aria-current', 'page')
  await expect(page.getByRole('group', { name: 'active boost controls' })).toBeVisible()
  const heading = page.getByRole('heading', { level: 1, name: 'Byte Factory', exact: true })
  await expect(heading.locator('[data-page-title-icon]')).toHaveText('🏭')
  await expect(heading).toBeInViewport()
})

test('iPad keeps matching empty space opposite either nav rail and remembers the selected side', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'userAgent', { value: 'iPad', configurable: true })
  })
  await loadStage(page, 's2', { width: 1133, height: 744 })
  const nav = page.getByRole('navigation', { name: 'main navigation' })
  const factory = page.getByRole('region', { name: 'Primary: Factory' })
  const checkCentered = async (pane, side) => {
    await expect(nav).toHaveAttribute('data-rail-side', side)
    await expect(pane).toBeVisible()
    // Read one frame: a viewport resize can change the rail label width
    // between sequential boundingBox calls.
    await expect.poll(() => nav.evaluate((element, railSide) => {
      const rail = element.getBoundingClientRect()
      const content = document.querySelector('[data-pane="primary"]').getBoundingClientRect()
      return [
        content.left - rail.width,
        innerWidth - content.right - rail.width,
        rail.left - (railSide === 'left' ? 0 : innerWidth - rail.width),
      ].map(Math.round)
    }, side)).toEqual([0, 0, 0])
  }
  await checkCentered(factory, 'left')
  await nav.getByRole('button', { name: 'open settings' }).click()
  const settings = page.getByRole('region', { name: 'Primary: Settings' })
  const select = settings.getByRole('group', { name: 'navigation side' })
  const right = select.getByRole('button', { name: 'Navigation on the right' })
  const left = select.getByRole('button', { name: 'Navigation on the left' })
  await expect(select.getByRole('button')).toHaveCount(2)
  await expect(left).toHaveAttribute('aria-pressed', 'true')
  await right.focus()
  await right.press('Enter')
  await expect(right).toHaveAttribute('aria-pressed', 'true')
  await checkCentered(settings, 'right')
  await left.click()
  await expect(left).toHaveAttribute('aria-pressed', 'true')
  await checkCentered(settings, 'left')
  await right.click()
  await checkCentered(settings, 'right')
  await page.setViewportSize({ width: 744, height: 1133 })
  await checkCentered(settings, 'right')
  await page.reload()
  await checkCentered(factory, 'right')
  await expect(page.getByRole('region', { name: /^Side:/ })).toHaveCount(0)
})

for (const desktopMode of [true, false]) {
  test(`iPad Factory stays single-screen and Power is a separate rail destination (${desktopMode ? 'desktop' : 'iPad'} UA)`, async ({ page }) => {
    await page.addInitScript(desktopMode => {
      Object.defineProperties(navigator, {
        platform: { value: desktopMode ? 'MacIntel' : 'iPad', configurable: true },
        userAgent: { value: desktopMode
          ? 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15'
          : 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile Safari/604.1', configurable: true },
        maxTouchPoints: { value: 5, configurable: true },
      })
      localStorage.setItem('tens_layout_preference', JSON.stringify({ mode: 'split', ratio: 0.5, pins: { game: null } }))
    }, desktopMode)
    await loadStage(page, 's2', { width: 1133, height: 744 })
    const primary = page.getByRole('region', { name: 'Primary: Factory' })
    await expect(primary.locator('[data-tablet-factory]')).toBeVisible()
    await expect(page.locator('[data-pane="side"]')).toHaveCount(0)
    const first = primary.locator('[data-tier-id="tier01"]')
    const second = primary.locator('[data-tier-id="tier02"]')
    const original = await primary.elementHandle()
    await expect.poll(async () => Math.round((await second.boundingBox()).y - (await first.boundingBox()).y)).toBe(0)
    expect((await second.boundingBox()).x).toBeGreaterThan((await first.boundingBox()).x)
    const firstWidth = (await first.boundingBox()).width
    await first.getByRole('button', { name: 'Kilobytes', exact: true }).click()
    await expect.poll(async () => (await first.boundingBox()).width).toBeGreaterThan(firstWidth * 1.8)
    await first.getByRole('button', { name: 'Kilobytes', exact: true }).click()
    await page.setViewportSize({ width: 744, height: 1133 })
    await expect.poll(async () => Math.round((await second.boundingBox()).x - (await first.boundingBox()).x)).toBe(0)
    expect((await second.boundingBox()).y).toBeGreaterThan((await first.boundingBox()).y)
    expect(await original.evaluate(element => element.isConnected)).toBe(true)
    await expect(page.locator('[data-pane="side"]')).toHaveCount(0)
    await page.setViewportSize({ width: 1133, height: 744 })

    await page.getByRole('button', { name: 'open byte foundry' }).click()
    await expect(page.getByRole('region', { name: 'Primary: Foundry' })).toBeVisible()
    await expect(page.locator('[data-pane="side"]')).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'open power', exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'open power', exact: true }).click()
    await expect(page.getByRole('region', { name: 'Primary: Power' })).toBeVisible()
    await expect(page.getByRole('separator', { name: 'Resize panes' })).toHaveCount(0)

    await page.getByRole('button', { name: 'open byte factory' }).click()
    await expect(primary).toBeVisible()
    await expect(page.locator('[data-pane="side"]')).toHaveCount(0)
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('tens_layout_preference')))).toEqual({
      mode: 'split', ratio: 0.5, pins: { game: null },
    })
  })
}

test('grouped phone titles use one content gap on Foundry, Power and Dark web with a top safe area', async ({ page }) => {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 47, topMax: 47 } })
  const state = SEEDS.mid()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(seed => localStorage.setItem('tens_game_state', JSON.stringify(seed)), {
    ...state,
    achievements: { ...state.achievements, earned: { ...state.achievements.earned, notFound: 1 } },
    guides: guidesAcknowledged,
  })
  await page.goto('')
  const gap = async (title, content) => {
    const heading = page.getByRole('heading', { level: 1, name: title, exact: true })
    await expect(heading).toBeVisible()
    await expect(content).toBeVisible()
    const [head, body] = await Promise.all([heading.boundingBox(), content.boundingBox()])
    expect(head.y).toBeGreaterThanOrEqual(47)
    const amount = body.y - (head.y + head.height)
    expect(amount).toBeGreaterThanOrEqual(8)
    expect(amount).toBeLessThanOrEqual(15)
  }
  const data = page.getByRole('button', { name: 'open systems', exact: true })
  await openSystemsPage(page, 'Byte Foundry', 'open byte foundry')
  await gap('Byte Foundry', page.getByLabel('Data Stream', { exact: true }))
  await data.click()
  await gap('Power', page.getByText('No boost running', { exact: true }))
  await expect(data).toHaveText('🏭Systems')

  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  for (const title of ['Achievements', 'Milestones', 'Game Statistics', 'Dark web']) {
    await progress.click()
    await expect(page.getByRole('heading', { level: 1, name: title, exact: true })).toBeVisible()
  }
  await gap('Dark web', page.getByRole('main'))
  await expect(progress).toHaveText('🏅Progress')
})

// About shares the Settings entry point across compact web and native navigation.
const websiteURL = 'https://tens.mohanpednekar.com/'

const openAbout = async (page, platform) => {
  await page.addInitScript(({ platform, guidesAcknowledged }) => {
    if (platform === 'ios') window.CapacitorCustomPlatform = { name: 'ios' }
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: { byteCreated: false }, guides: guidesAcknowledged }))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
  }, { platform, guidesAcknowledged })
  await page.goto('')
  const tools = page.getByRole('button', { name: 'open settings', exact: true })
  const about = page.getByRole('button', { name: 'About TENS settings', exact: true })
  await tools.click()
  await about.click()
}

for (const platform of ['ios', 'web']) {
  test(`${platform} About opens the TENS website without in-app promo media`, async ({ page, context }) => {
    const mediaRequests = []
    page.on('request', request => {
      if (request.resourceType() === 'media') mediaRequests.push(request.url())
    })
    await context.route(websiteURL, route => route.fulfill({ body: 'TENS website fixture' }))
    await page.setViewportSize({ width: 320, height: 740 })
    await openAbout(page, platform)
    const website = page.getByRole('link', { name: 'TENS Website', exact: true })
    await expect(website).toBeVisible()
    await expect(website).toHaveAttribute('href', websiteURL)
    await expect(page.getByText('The Exponential Number Sequence', { exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Watch trailer' })).toHaveCount(0)
    await expect(page.locator('video')).toHaveCount(0)
    const [tab] = await Promise.all([context.waitForEvent('page'), website.click()])
    await expect(tab).toHaveURL(websiteURL)
    expect(mediaRequests).toEqual([])
  })
}

for (const [width, theme] of [[320, 'light'], [430, 'dark'], [1133, 'dark']]) {
  test(`capture navigation uses actual visible routes at ${width}px (${theme})`, async ({ page }) => {
    test.setTimeout(60_000)
    await page.addInitScript(theme => localStorage.setItem('tens_theme_preference', theme), theme)
    await loadStage(page, 'mid', { width, height: 850 })
    const routes = [
      ['foundry', 'Byte Foundry'], ['boosters', 'Power'], ['game', 'Byte Factory'],
      ['compute', 'Compute'], ['perks', 'Firmware Upgrades'], ['challenges', 'Factory Challenges'],
      ['arena', 'Sprints'], ['milestones', 'Milestones'], ['achievements', 'Achievements'],
    ]
    for (const [id, name] of routes) {
      await navigateCapturePage(page, id)
      if (width >= 600 && (id === 'milestones' || id === 'achievements')) {
        await expect(page.getByRole('tab', { name: `open ${id}`, exact: true })).toHaveAttribute('aria-selected', 'true')
      } else {
        await expect(page.getByRole('heading', { name, level: 1, exact: true })).toBeVisible()
      }
      if (['boosters', 'perks', 'arena'].includes(id)) {
        await page.screenshot({ path: test.info().outputPath(`capture-route-${width}-${theme}-${id}.png`), animations: 'disabled' })
      }
    }
  })
}

// Same-stage normal/Dev fixtures establish the starting state only. The
// actual save switch, dock, Sandbox and navigation use player-visible controls.
for (const [width, height, theme] of [
  [320, 850, 'light'], [320, 850, 'dark'], [430, 850, 'light'], [430, 850, 'dark'],
  [1133, 744, 'light'], [1133, 744, 'dark'],
]) {
  test(`utility controls stay anchored through real Dev switches at ${width}px (${theme})`, async ({ page }) => {
    test.setTimeout(90_000)
    const rail = width > 800
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: theme })
    if (!rail) {
      const cdp = await page.context().newCDPSession(page)
      const inset = width === 320 ? 44 : 59
      // Emulated native safe area, not player input or a production override.
      await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: inset, topMax: inset } })
    }
    await page.addInitScript(({ state, theme, rail }) => {
      if (!rail) window.CapacitorCustomPlatform = { name: 'ios' }
      localStorage.setItem('tens_game_state', JSON.stringify(state))
      localStorage.setItem('tens_dev_state', JSON.stringify(state))
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_dev_timestamp', String(Date.now()))
      localStorage.setItem('tens_saves_meta', JSON.stringify({ supporterUnlocked: true, activeSlotId: '0' }))
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_theme_style', 'tenspop')
      localStorage.setItem('tens_achievement_notification_seconds', '3')
    }, { state: { ...SEEDS.s3(), guides: guidesAcknowledged }, theme, rail })
    await page.goto('')
    await page.waitForFunction(() => document.fonts.status === 'loaded')
    const heading = page.getByRole('heading', { name: 'Byte Factory', level: 1, exact: true })
    await expect(heading).toBeVisible()
    await dismissStartupAchievementToasts(page)

    const utilities = page.getByRole('navigation', { name: 'utility navigation', exact: true })
    const settings = utilities.getByRole('button', { name: 'open settings', exact: true })
    const manual = utilities.getByRole('button', { name: 'open manual', exact: true })
    const dev = utilities.getByRole('button', { name: 'open dev mode', exact: true })
    const nav = page.getByRole('navigation', { name: 'main navigation', exact: true })
    const navItem = nav.getByRole('button', { name: rail ? 'open byte factory' : 'open systems', exact: true })
    const tier = page.getByRole('region', { name: 'Kilobytes layer', exact: true })
    const box = async locator => {
      const rect = await locator.boundingBox()
      expect(rect).not.toBeNull()
      return rect
    }
    const same = (before, after) => {
      for (const key of ['x', 'y', 'width', 'height']) expect(Math.abs(before[key] - after[key])).toBeLessThanOrEqual(1)
    }
    const geometry = async () => ({
      settings: await box(settings), manual: await box(manual), utilities: await box(utilities),
      heading: await box(heading), nav: await box(nav), navItem: await box(navItem), tier: await box(tier),
    })
    const stable = (before, after, keys = Object.keys(before)) => {
      for (const key of keys) same(before[key], after[key])
    }
    const capture = async state => {
      await dismissStartupAchievementToasts(page)
      await page.screenshot({ path: test.info().outputPath(`utilities-${width}-${theme}-${state}.png`), animations: 'disabled' })
    }
    await expect(utilities).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    for (const button of [dev, settings, manual]) {
      await expect(button).toBeInViewport({ ratio: 1 })
      const rect = await box(button)
      expect(rect.width).toBeGreaterThanOrEqual(44)
      expect(rect.height).toBeGreaterThanOrEqual(44)
    }
    const [optional, gear, help] = await Promise.all([box(dev), box(settings), box(manual)])
    if (rail) {
      expect(optional.y + optional.height).toBeLessThanOrEqual(gear.y + 1)
      expect(gear.y + gear.height).toBeLessThanOrEqual(help.y + 1)
    } else {
      expect(optional.x + optional.width).toBeLessThanOrEqual(gear.x + 1)
      expect(gear.x + gear.width).toBeLessThanOrEqual(help.x + 1)
      expect((await box(utilities)).width).toBeLessThan(width / 2)
    }
    const before = await geometry()
    await capture('normal')

    const dockTrigger = page.getByRole('button', { name: 'open dev controls' })
    const dock = page.getByRole('region', { name: 'dev controls' })
    await dockTrigger.click()
    const toggle = dock.getByRole('button', { name: 'dev save', exact: true })
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    stable(before, await geometry())
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    stable(before, await geometry())
    await dock.getByRole('button', { name: 'close dev controls' }).click()
    await expect(dockTrigger).toBeVisible()
    stable(before, await geometry())
    await capture('dev-save')

    await dockTrigger.click()
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await dock.getByRole('button', { name: 'close dev controls' }).click()
    stable(before, await geometry())
    // The optional shortcut is a real reachable control, even outside the
    // ordinary strip's layout width.
    await dev.click()
    await expect(page.getByRole('heading', { name: 'Dev Mode', level: 1, exact: true })).toBeVisible()
    await openSystemsPage(page, 'Byte Factory', 'open byte factory')
    await expect(heading).toBeVisible()

    // Sandbox is the actual runtime state that hides the internal Dev
    // control. Its intentional banner changes pane height, not utility anchors.
    await settings.click()
    await page.getByRole('button', { name: 'Tens Labs settings', exact: true }).click()
    await page.getByRole('button', { name: 'Create Sandbox', exact: true }).click()
    await expect(page.getByRole('button', { name: 'Exit Sandbox', exact: true })).toBeVisible()
    await expect(dev).toHaveCount(0)
    await openSystemsPage(page, 'Byte Factory', 'open byte factory')
    await expect(heading).toBeVisible()
    stable(before, await geometry(), rail ? ['settings', 'manual', 'utilities', 'nav', 'navItem'] : ['settings', 'manual', 'utilities', 'nav'])
    await capture('sandbox-dev-hidden')
    await page.getByRole('button', { name: 'Exit Sandbox', exact: true }).click()
    await expect(dev).toBeVisible()
    await expect(heading).toBeVisible()
    stable(before, await geometry())
    await capture('restored')

    // Normal wheel scrolling still leaves the transparent utility controls
    // clickable. No script-driven player action or hidden target.
    await tier.hover()
    await page.mouse.wheel(0, 240)
    await expect(settings).toBeInViewport()
    await manual.click()
    await expect(page.getByRole('heading', { name: 'Manual', level: 1, exact: true })).toBeVisible()
  })
}
