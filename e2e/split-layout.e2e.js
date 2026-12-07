import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { expect, test } from '@playwright/test'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

const guidesAcknowledged = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }

const loadStage = async (page, stage, viewport) => {
  await page.setViewportSize(viewport)
  await page.addInitScript(state => {
    if (!localStorage.getItem('tens_game_state')) localStorage.setItem('tens_game_state', JSON.stringify(state))
  }, { ...SEEDS[stage](), guides: guidesAcknowledged })
  await page.goto('')
}

test('iPad mini rotates between Single and Split without replacing the primary pane', async ({ page }) => {
  await loadStage(page, 's2', { width: 744, height: 1133 })
  const factory = page.getByRole('region', { name: 'Primary: Factory' })
  const side = page.getByRole('region', { name: 'Side: Power' })
  await expect(factory).toBeVisible()
  await expect(side).toHaveCount(0)
  const original = await factory.elementHandle()
  await page.setViewportSize({ width: 1133, height: 744 })
  await expect(side).toBeVisible()
  expect(await original.evaluate(element => element.isConnected)).toBe(true)
  await expect(page.getByRole('separator', { name: 'Resize panes' })).toHaveAttribute('aria-valuenow', '50')
  await page.setViewportSize({ width: 744, height: 1133 })
  await expect(side).toHaveCount(0)
  expect(await original.evaluate(element => element.isConnected)).toBe(true)
})

test('unfolded iPhone Duo uses a rail and adds a companion in landscape', async ({ page }) => {
  await loadStage(page, 's2', { width: 669, height: 867 })
  const navigation = page.getByRole('navigation', { name: 'main navigation' })
  await expect(navigation).toHaveAttribute('data-rail', 'icons')
  await expect(page.getByRole('region', { name: 'Side: Power' })).toHaveCount(0)
  await page.setViewportSize({ width: 951, height: 585 })
  await expect(navigation).toHaveAttribute('data-rail', 'labels')
  await expect(page.getByRole('region', { name: 'Side: Power' })).toBeVisible()
  await page.setViewportSize({ width: 466, height: 678 })
  await expect(navigation).not.toHaveAttribute('data-rail', /.+/)
})

test('pin, resize, swap, close, and persist the layout preference', async ({ page }) => {
  await loadStage(page, 's2', { width: 1133, height: 744 })
  const foundry = page.getByRole('button', { name: 'open byte foundry' })
  await foundry.click({ button: 'right' })
  const side = page.getByRole('region', { name: 'Side: Foundry' })
  await expect(side.getByRole('button', { name: 'Unpin' })).toBeVisible()
  const divider = page.getByRole('separator', { name: 'Resize panes' })
  await divider.press('ArrowRight')
  await expect(divider).toHaveAttribute('aria-valuenow', '52')
  await divider.dblclick()
  await expect(divider).toHaveAttribute('aria-valuenow', '50')
  await foundry.click()
  await expect(page.getByRole('region', { name: 'Primary: Foundry' })).toBeVisible()
  const factory = page.getByRole('region', { name: 'Side: Factory' })
  await factory.getByRole('button', { name: 'Close' }).click()
  await expect(factory).toHaveCount(0)
  await page.getByRole('button', { name: 'open settings' }).click()
  await page.getByRole('button', { name: 'use single layout' }).click()
  await page.reload()
  await expect(divider).toHaveCount(0)
  await page.getByRole('button', { name: 'open settings' }).click()
  await expect(page.getByRole('button', { name: 'use single layout' })).toHaveAttribute('aria-pressed', 'true')
})

test('the first-run Foundry gate keeps Factory out of both panes', async ({ page }) => {
  await loadStage(page, 's0', { width: 1133, height: 744 })
  await expect(page.getByRole('region', { name: 'Primary: Foundry' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'open byte factory' })).toHaveCount(0)
  await expect(page.getByRole('separator', { name: 'Resize panes' })).toHaveCount(0)
  await page.getByRole('button', { name: 'open manual' }).click()
  await expect(page.getByRole('region', { name: 'Primary: Manual' })).toBeVisible()
})

test('the primary scroll position survives folding and unfolding', async ({ page }) => {
  await loadStage(page, 's2', { width: 466, height: 678 })
  await page.getByRole('button', { name: 'open tools' }).click()
  await page.getByRole('button', { name: 'open tools' }).click()
  await page.getByRole('button', { name: 'byte foundry topic' }).click()
  await page.getByRole('button', { name: 'storage topic' }).click()
  await page.evaluate(() => window.scrollTo(0, 76))
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(76)
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)))

  await page.setViewportSize({ width: 951, height: 585 })
  const primary = page.getByRole('region', { name: 'Primary: Manual' })
  await expect.poll(() => primary.evaluate(pane => pane.scrollTop)).toBe(76)
  await page.setViewportSize({ width: 466, height: 678 })
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(76)
})

test('a player can choose Split in a near-square viewport that defaults to Single', async ({ page }) => {
  await loadStage(page, 's2', { width: 850, height: 800 })
  const side = page.getByRole('region', { name: 'Side: Power' })
  await expect(side).toHaveCount(0)
  await page.getByRole('button', { name: 'open settings' }).click()
  await page.getByRole('button', { name: 'use split layout' }).click()
  await page.getByRole('button', { name: 'open byte factory' }).click()
  await expect(side).toBeVisible()
})

test('Factory and Foundry share one offline progress notice', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))
  })
  await loadStage(page, 's1', { width: 1133, height: 744 })
  await expect(page.getByRole('region', { name: 'Side: Foundry' })).toBeVisible()
  const notice = page.getByRole('status', { name: 'offline progress notice', exact: true })
  await expect(notice).toHaveCount(1)
  await notice.getByRole('button', { name: 'Dismiss offline progress notice' }).click()
  await expect(notice).toHaveCount(0)
})

test('open, start and revisit Sprint details on a phone', async ({ page }) => {
  await loadStage(page, 's3', { width: 390, height: 700 })
  await page.getByRole('button', { name: 'open arena' }).click()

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
  await expect(start).toHaveText('🏁 Start')
  await start.click()
  const active = page.getByLabel('sprint run 10m', { exact: true })
  await expect(active).toBeVisible()
  await active.getByRole('button', { name: 'sprint 10m details' }).click()
  await expect(details.getByRole('heading', { name: 'This run' })).toBeVisible()
  await details.getByRole('button', { name: 'Close Sprint details' }).click()
  await active.getByRole('button', { name: 'back to sprints' }).click()
  await expect(page.getByRole('progressbar', { name: 'sprint 10m progress' })).toBeVisible()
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
  const nav = page.getByRole('button', { name: 'open arena' })
  await nav.click()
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
  await nav.click()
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

test('Auto-pause also holds a visible Sprint behind Settings or while the app is backgrounded', async ({ page }) => {
  test.setTimeout(60000)
  await page.clock.install({ time: Date.UTC(2026, 10, 14, 12) })
  await loadStage(page, 's3', { width: 1133, height: 744 })
  await page.getByRole('button', { name: 'open arena' }).click()
  await page.getByRole('button', { name: 'open sprint 10m' }).click()
  await page.getByRole('button', { name: 'Auto-pause sprint 10m' }).click()
  await page.getByRole('button', { name: 'start sprint 10m' }).click()
  const readRun = () => page.evaluate(() => {
    const run = JSON.parse(localStorage.getItem('tens_game_state')).daily.runs['10m']
    return { paused: Number.isFinite(run.pausedAt), elapsed: run.simSeconds }
  })
  await page.getByRole('button', { name: 'open settings' }).click()
  const settings = page.getByRole('dialog', { name: 'Settings', exact: true })
  await expect(settings).toBeVisible()
  await expect.poll(async () => (await readRun()).paused).toBe(true)
  const elapsed = (await readRun()).elapsed
  await page.clock.fastForward(5000)
  expect((await readRun()).elapsed).toBe(elapsed)
  await settings.getByRole('button', { name: 'Close', exact: true }).click()
  await expect.poll(async () => (await readRun()).paused).toBe(false)

  const setVisibility = value => page.evaluate(next => {
    Object.defineProperty(document, 'visibilityState', { value: next, configurable: true })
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
  await page.getByRole('button', { name: 'open data' }).click()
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
  await page.getByRole('button', { name: 'ping to generate a bit', exact: true }).evaluate(button => button.click())
  await expect(page.getByRole('progressbar', { name: 'data stream fill-based bitrate multiplier ping bonus' })).toBeVisible()
  await expectCentered(summaries[0], true)
  await expectCentered(summaries[1], false)
  await page.getByRole('button', { name: 'ping pool 1 staging', exact: true }).evaluate(button => button.click())
  await expect(page.getByRole('progressbar', { name: 'pool 1 fill-based bandwidth multiplier ping bonus' })).toBeVisible()
  await expectCentered(summaries[1], true)
})

test('five compact groups fit at 320px and remember or cycle their unlocked views', async ({ page }) => {
  await loadStage(page, 's3', { width: 320, height: 850 })
  const bar = page.getByRole('navigation', { name: 'main navigation' })
  await expect(bar.getByRole('button')).toHaveCount(5)
  for (const button of await bar.getByRole('button').all()) await expect(button).toBeInViewport({ ratio: 1 })

  const arena = bar.getByRole('button', { name: 'open arena' })
  const settings = bar.getByRole('button', { name: 'open tools' })
  await expect(settings.getByText('Tools', { exact: true })).toBeVisible()
  const progress = bar.getByRole('button', { name: 'open progress' })
  await arena.click()
  await expect(arena).toHaveText(/Sprints/)
  await expect(page.getByRole('tablist', { name: 'arena views' })).toHaveCount(0)
  await arena.click()
  await expect(arena).toHaveText(/Challenges/)
  await expect(page.getByRole('heading', { level: 1, name: 'Factory Challenges', exact: true })).toBeVisible()

  await settings.click()
  await settings.click()
  await expect(settings).toHaveText(/Manual/)
  await arena.click()
  await expect(arena).toHaveText(/Challenges/)
  await expect(settings.getByText('Tools', { exact: true })).toBeVisible()
  await settings.click()
  await expect(settings).toHaveText(/Manual/)
  await progress.click()
  await expect(progress).toHaveText(/Achievements/)
  await expect(progress).toHaveAttribute('aria-description', 'Activate again to switch views')
})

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

test('Progress updates the active label and icon and cycles through unlocked Dark web', async ({ page }) => {
  const seed = SEEDS.mid()
  await page.setViewportSize({ width: 320, height: 800 })
  await page.addInitScript(state => localStorage.setItem('tens_game_state', JSON.stringify(state)), {
    ...seed,
    achievements: { ...seed.achievements, earned: { ...seed.achievements.earned, notFound: 1 } },
    guides: guidesAcknowledged,
  })
  await page.goto('')
  const progress = page.getByRole('button', { name: 'open progress' })
  await progress.click()
  await expect(page.getByRole('tablist', { name: 'progress views' })).toHaveCount(0)
  await expect(progress).toHaveAccessibleName(/Achievements/)
  const longLabel = progress.getByText('Achievements', { exact: true })
  expect(await longLabel.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
  await progress.press('Enter')
  await expect(progress).toHaveAccessibleName(/Milestones/)
  await expect(progress).not.toHaveText(/↻/)
  await progress.press('Space')
  await expect(progress).toHaveAccessibleName(/Stats/)
  await expect(progress.getByText('📊', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: 'Game Statistics', exact: true })).toBeVisible()
  await progress.click()
  await expect(progress).toHaveAccessibleName(/Dark web/)
  await expect(progress.getByText('🧅', { exact: true })).toBeVisible()
  await progress.click()
  await expect(progress).toHaveAccessibleName(/Achievements/)
  await page.getByRole('button', { name: 'open tools' }).click()
  await expect(progress).toHaveAccessibleName('open progress')
  await expect(progress.getByText('🏅', { exact: true })).toBeVisible()
  await expect(progress).not.toHaveAttribute('aria-description')
})

test('a phone group with only one unlocked view has no cycle hint', async ({ page }) => {
  await loadStage(page, 's0', { width: 390, height: 844 })
  const bar = page.getByRole('navigation', { name: 'main navigation' })
  const foundry = bar.getByRole('button', { name: 'open data' })
  await expect(foundry).toHaveAttribute('aria-current', 'page')
  await expect(foundry).not.toHaveAttribute('aria-description')
  await expect(foundry.getByText('Foundry', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: 'Byte Foundry', exact: true })).toBeVisible()
  await foundry.click()
  await expect(foundry).toHaveAttribute('aria-current', 'page')
})

test('Foundry and Upgrades use short tab labels and full page titles', async ({ page }) => {
  await loadStage(page, 'mid', { width: 390, height: 844 })
  const bar = page.getByRole('navigation', { name: 'main navigation' })
  const foundry = bar.getByRole('button', { name: 'open data' })
  await expect(foundry.getByText('Data', { exact: true })).toBeVisible()
  await foundry.click()
  await expect(foundry.getByText('Foundry', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: 'Byte Foundry', exact: true })).toBeVisible()
  await foundry.click()
  await expect(foundry.getByText('Power', { exact: true })).toBeVisible()
  const systems = bar.getByRole('button', { name: 'open systems' })
  await expect(systems.getByText('Systems', { exact: true })).toBeVisible()
  await systems.click()
  await expect(systems.getByText('Factory', { exact: true })).toBeVisible()
  await systems.click()
  await expect(systems.getByText('Compute', { exact: true })).toBeVisible()
  await systems.click()
  await expect(systems.getByText('Upgrades', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: 'Firmware Upgrades', exact: true })).toBeVisible()
  await expect(foundry.getByText('Data', { exact: true })).toBeVisible()
  await foundry.click()
  await expect(foundry.getByText('Power', { exact: true })).toBeVisible()
  await expect(systems.getByText('Systems', { exact: true })).toBeVisible()
  await systems.click()
  await expect(systems.getByText('Upgrades', { exact: true })).toBeVisible()
})

test('desktop-mode iPad keeps gameplay panes without inline layout controls', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperties(navigator, {
      platform: { value: 'MacIntel', configurable: true },
      userAgent: { value: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15', configurable: true },
      maxTouchPoints: { value: 5, configurable: true },
    })
  })
  await page.addInitScript(() => {
    if (!localStorage.getItem('tens_layout_preference')) {
      localStorage.setItem('tens_layout_preference', JSON.stringify({ mode: 'auto', ratio: 0.5, pins: { game: null } }))
    }
  })
  await loadStage(page, 's2', { width: 1133, height: 744 })
  const primary = page.getByRole('region', { name: 'Primary: Factory' })
  const side = page.getByRole('region', { name: 'Side: Power' })
  await expect(primary).toBeVisible()
  await expect(side).toBeVisible()
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('tens_layout_preference')).pins.game)).toBeNull()
  for (const pane of [primary, side]) {
    await expect(pane.getByRole('button', { name: /^(pin to side|unpin|swap|close)$/i })).toHaveCount(0)
  }
  await expect(page.getByRole('separator', { name: 'Resize panes' })).toHaveCount(0)
  await page.getByRole('button', { name: 'open byte foundry' }).click({ button: 'right' })
  await expect(side).toBeVisible()

  await page.getByRole('button', { name: 'open settings' }).click()
  const settings = page.getByRole('dialog', { name: 'Settings', exact: true })
  await settings.getByRole('button', { name: 'use single layout' }).click()
  await settings.getByRole('button', { name: 'Close', exact: true }).click()
  await expect(primary).toBeVisible()
  await expect(side).toHaveCount(0)
  await expect(primary.getByRole('button', { name: 'Pin to side' })).toHaveCount(0)

  await page.getByRole('button', { name: 'open settings' }).click()
  const singlePaneSettings = page.getByRole('region', { name: 'Primary: Settings' })
  await singlePaneSettings.getByRole('button', { name: 'use split layout' }).click()
  await page.getByRole('button', { name: 'open byte factory' }).click()
  await expect(side).toBeVisible()
})
