import { expect, test, openSprints, dismissStartupAchievementToasts } from './player-test.js'
import { DAILY_AUTOMATIONS, startDailyRun } from '../src/game/dailyChallenges.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'
import { detectAchievements } from '../src/game/engine.js'

const date = Date.UTC(2026, 11, 7, 15)
const loadRun = async (page, { theme = 'dark', width = 320 } = {}) => {
  await page.setViewportSize({ width, height: width > 600 ? 744 : width === 320 ? 568 : 932 })
  await page.clock.install({ time: date })
  const state = SEEDS.s3()
  state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
  const started = startDailyRun('10m', date)(state)
  const run = started.daily.runs['10m']
  const sample = DAILY_AUTOMATIONS.filter(item => (item.group === 'global' || ['KB', 'GB', 'PB', 'EB', 'QB'].includes(item.label)) && item.key !== 'scaleUp')
  run.def.automations = sample.map(item => item.key)
  run.game = sample.reduce((game, item) => item.unlock(game), run.game)
  await page.addInitScript(({ snapshot, theme }) => {
    localStorage.setItem('tens_theme_preference', theme)
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
  }, { snapshot: started, theme })
  await page.goto('')
  await openSprints(page)
  await page.getByRole('button', { name: 'continue sprint 10m' }).click()
}

test('Sprint objective bar opens accessible controls without displacing Factory on a narrow phone', async ({ page }) => {
  await loadRun(page)
  const trigger = page.getByRole('button', { name: 'Sprint progress and controls' })
  const panel = page.getByRole('dialog', { name: 'Daily Sprint controls' })
  const balance = page.getByRole('button', { name: /^money display:/i })
  const nav = page.getByRole('navigation', { name: 'main navigation' })
  await expect(balance).toBeVisible()
  await expect(panel).toHaveCount(0)
  const collapsedBalance = await balance.boundingBox()
  const triggerBox = await trigger.boundingBox()
  const navBox = await nav.boundingBox()
  expect(triggerBox.y + triggerBox.height).toBeLessThanOrEqual(navBox.y + 1)
  await trigger.focus()
  await trigger.press('Enter')
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  await expect(panel.getByRole('heading', { name: 'Daily Sprint controls' })).toBeFocused()
  await expect(panel).toBeInViewport({ ratio: 0.99 })
  const openBalance = await balance.boundingBox()
  expect(openBalance.y).toBeCloseTo(collapsedBalance.y)
  expect(openBalance.height).toBeCloseTo(collapsedBalance.height)
  const paneBox = await panel.boundingBox()
  expect(paneBox.y + paneBox.height).toBeLessThan(triggerBox.y)
  const buy = panel.getByRole('group', { name: 'Auto-buy switches' })
  const tickspeed = panel.getByRole('group', { name: 'Auto-tickspeed switches' })
  const global = panel.getByRole('group', { name: 'Auto switches' })
  await expect(buy.getByRole('button')).toHaveCount(10)
  await expect(tickspeed.getByRole('button')).toHaveCount(10)
  await expect(global.getByRole('button')).toHaveCount(4)
  await expect(buy.getByRole('button', { name: 'Auto-buy MB: unavailable in this Sprint' })).toBeDisabled()
  await expect(tickspeed.getByRole('button', { name: 'Auto-tickspeed MB: unavailable in this Sprint' })).toBeDisabled()
  await expect(global.getByRole('button', { name: 'Auto Scale Up: unavailable in this Sprint' })).toBeDisabled()
  await expect(buy.getByRole('button', { name: 'Auto-buy QB: on' })).toBeEnabled()
  const auto = panel.getByRole('button', { name: 'Auto-buy KB: on' })
  const target = await auto.boundingBox()
  expect(target.height).toBeGreaterThanOrEqual(44)
  expect(target.width).toBeGreaterThanOrEqual(44)
  await auto.click()
  await expect(panel.getByRole('button', { name: 'Auto-buy KB: paused' })).toHaveAttribute('aria-pressed', 'false')
  const initial = await trigger.textContent()
  await page.clock.fastForward(2000)
  await expect(trigger).not.toHaveText(initial)
  await expect(buy.getByRole('button')).toHaveCount(10)
  await expect(tickspeed.getByRole('button')).toHaveCount(10)
  await expect(global.getByRole('button')).toHaveCount(4)
  await page.keyboard.press('Escape')
  await expect(panel).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await trigger.click()
  // The sheet sits below the page title; an unrelated achievement toast can cover the Factory balance.
  await page.getByRole('heading', { name: 'Sprints', level: 1 }).click()
  await expect(panel).toHaveCount(0)
  const beforeScrolling = await balance.boundingBox()
  await trigger.click()
  // At 320 px the full control list scrolls inside the popover, not the Factory.
  const detailsButton = panel.getByRole('button', { name: 'sprint 10m details' })
  expect(await panel.evaluate(element => element.scrollHeight)).toBeGreaterThan(await panel.evaluate(element => element.clientHeight))
  await detailsButton.scrollIntoViewIfNeeded()
  await expect(detailsButton).toBeInViewport()
  expect(await panel.evaluate(element => element.scrollTop)).toBeGreaterThan(0)
  // Opening and scrolling the popover must not change the Factory's vertical position.
  expect((await balance.boundingBox()).y).toBeCloseTo(beforeScrolling.y)
  await detailsButton.click()
  const details = page.getByRole('dialog', { name: 'Daily Sprint', exact: true })
  await expect(details).toBeVisible()
  await expect(panel).toHaveCount(0)
  await details.getByRole('button', { name: 'Close Sprint details' }).click()
  await expect(trigger).toBeFocused()
  const back = page.getByRole('button', { name: 'back to sprints' })
  expect((await back.boundingBox()).height).toBeGreaterThanOrEqual(44)
  await back.click()
  await expect(page.getByRole('button', { name: 'continue sprint 10m' })).toBeVisible()
})

for (const theme of ['dark', 'light']) {
  test(`Sprint popover layout in ${theme}`, async ({ page }) => {
    await loadRun(page, { theme, width: 430 })
    await page.clock.fastForward(1500) // let the transient Arena position indicator settle
    const capture = process.env.SPRINT_PREVIEW_PATH
    const style = '[data-achievement-toast] { visibility:hidden !important; }'
    if (capture) await page.screenshot({ path: `${capture}-closed-${theme}.png`, animations:'disabled', style })
    await page.getByRole('button', { name: 'Sprint progress and controls' }).click()
    const panel = page.getByRole('dialog', { name: 'Daily Sprint controls' })
    await expect(panel).toBeInViewport()
    const unavailable = panel.getByRole('button', { name: 'Auto-buy ZB: unavailable in this Sprint' })
    await expect(unavailable).toBeDisabled()
    await expect(unavailable).toHaveCSS('border-top-style', 'dashed')
    await expect(unavailable).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    await expect(unavailable).toHaveCSS('opacity', '1')
    await expect(unavailable).toHaveCSS('color', theme === 'dark' ? 'rgb(152, 161, 178)' : 'rgb(92, 102, 117)')
    if (capture) await page.screenshot({ path: `${capture}-open-${theme}.png`, animations:'disabled', style })
  })
}

test('Sprint popover stays within the Sprint pane at tablet width', async ({ page }) => {
  await loadRun(page, { width: 1133 })
  const primary = page.getByRole('region', { name:'Primary: Sprints' })
  const trigger = primary.getByRole('button', { name: 'Sprint progress and controls' })
  await trigger.click()
  const panel = primary.getByRole('dialog', { name: 'Daily Sprint controls' })
  await expect(panel).toBeVisible()
  const paneBox = await primary.boundingBox()
  const box = await panel.boundingBox()
  expect(box.x).toBeGreaterThanOrEqual(paneBox.x)
  expect(box.x + box.width).toBeLessThanOrEqual(paneBox.x + paneBox.width)
})

test('Sprint overview shows true teaser and applies five-per-row setup only at Start', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await page.clock.install({ time: date })
  const state = SEEDS.s3()
  state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
  await page.addInitScript(snapshot => {
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    localStorage.setItem('tens_theme_preference', 'light')
  }, state)
  await page.goto('')
  await openSprints(page)
  const streak = page.getByRole('list', { name: 'Last 10 Daily Sprints' })
  await expect(streak.getByRole('listitem')).toHaveCount(10)
  const open = page.getByRole('button', { name: 'open sprint 10m' })
  expect((await open.boundingBox()).height).toBeGreaterThanOrEqual(44)
  const symbolTops = await streak.getByRole('listitem').evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().top))
  expect(new Set(symbolTops).size).toBe(1)
  const weekly = page.getByLabel('sprint 1h', { exact: true })
  const title = weekly.getByRole('heading')
  await expect(title).not.toHaveText('Weekly Sprint')
  const teaserTitle = await title.textContent()
  const capture = process.env.SPRINT_PREVIEW_PATH
  const style = '[data-achievement-toast], [data-daily-thought] { visibility:hidden !important; }'
  if (capture) await page.screenshot({ path: `${capture}-overview.png`, animations:'disabled', style })
  await weekly.getByRole('button', { name: 'open sprint 1h' }).click()
  const sheet = page.getByRole('dialog', { name: 'Weekly Sprint', exact: true })
  await expect(sheet.getByRole('heading', { name: teaserTitle })).toBeVisible()
  await expect(sheet.getByLabel('sprint 1h conditions')).toBeVisible()
  const buy = sheet.getByRole('group', { name: 'Auto-buy switches' })
  const buttons = buy.getByRole('button')
  const tops = await buttons.evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().top))
  expect(tops.slice(0, 5)).toEqual(Array(5).fill(tops[0]))
  expect(tops.slice(5)).toEqual(Array(5).fill(tops[5]))
  expect(tops[5]).toBeGreaterThan(tops[0])
  expect(await sheet.evaluate(n => n.scrollWidth)).toBeLessThanOrEqual(await sheet.evaluate(n => n.clientWidth) + 1)
  const toggle = buy.getByRole('button', { name: 'Auto-buy KB: on' })
  await toggle.click()
  await expect(buy.getByRole('button', { name: 'Auto-buy KB: paused' })).toHaveAttribute('aria-pressed', 'false')
  await expect(page.getByLabel('sprint run 1h')).toHaveCount(0)
  if (capture) await page.screenshot({ path: `${capture}-setup.png`, animations:'disabled', style })
  await sheet.getByRole('button', { name: 'start sprint 1h' }).click()
  await page.getByRole('button', { name: 'Sprint progress and controls' }).click()
  const panel = page.getByRole('dialog', { name: 'Weekly Sprint controls' })
  await expect(panel.getByRole('button', { name: 'Auto-buy KB: paused' })).toHaveAttribute('aria-pressed', 'false')
  await expect(panel.getByLabel('sprint 1h conditions')).toBeVisible()
})

for (const [theme, checkpoints] of [['light', 0], ['dark', 2]]) {
  test(`Sprint streak is compact with ${theme} theme and ${checkpoints} Checkpoints`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 680 })
    await page.clock.install({ time: date })
    const state = SEEDS.s3()
    state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
    state.daily = {
      ...state.daily, checkpoints,
      rewarded: checkpoints ? { '2026-10|10h': true, '2026-11|10h': true } : {},
      streakPaid: 1,
      repairs: { '2026-12-04': 1 },
      checkpointReceipts: { '2026-11-30': 1 },
      results: Object.fromEntries([...Array.from({ length: 10 }, (_, i) => `2026-11-${21 + i}`), '2026-12-03', '2026-12-05'].map(day => [day, { '10m': { won: true, lastOutcome: 'won', bestSeconds: 60 } }])),
    }
    await page.addInitScript(({ state, theme }) => {
      localStorage.setItem('tens_game_state', JSON.stringify(state))
      localStorage.setItem('tens_theme_preference', theme)
    }, { state, theme })
    await page.goto('')
    await openSprints(page)
    const strip = page.getByRole('list', { name: 'Last 10 Daily Sprints' })
    await expect(strip.getByRole('listitem')).toHaveCount(10)
    await expect(strip.getByLabel('2026-11-30: Won · 1 Checkpoint received')).toHaveText('🔥📍')
    await expect(strip.getByRole('button')).toHaveCount(0)
    await expect(page.getByLabel('sprint 10h reward')).toHaveText('🎁 +10% Factory speed')
    await expect(strip.getByLabel('2026-12-04: Repaired')).toHaveText('✚')
    await expect(strip.getByLabel('2026-12-06: Missed, repair available')).toBeVisible()
    const repair = page.getByRole('button', { name: 'repair 1 missed day for 1' })
    if (checkpoints === 0) {
      await expect(repair).toBeDisabled()
      await expect(repair).toHaveCSS('animation-name', 'none')
    } else {
      await expect(repair).toBeEnabled()
      await expect(repair).not.toHaveCSS('animation-name', 'none')
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await expect(repair).toHaveCSS('animation-name', 'none')
      await page.emulateMedia({ reducedMotion: 'no-preference' })
    }
    await expect(page.getByText('Choose your next Sprint')).toHaveCount(0)
    for (const [id, cadence] of [['10m', 'Daily'], ['1h', 'Weekly'], ['10h', 'Monthly']]) {
      const card = page.getByLabel(`sprint ${id}`, { exact: true })
      await expect(card.getByRole('heading')).not.toHaveText(`${cadence} Sprint`)
    }
    const capture = process.env.SPRINT_PREVIEW_PATH
    if (capture) await page.screenshot({ path: `${capture}-${theme}.png`, animations: 'disabled',
      style: '[data-achievement-toast], [data-daily-thought] { visibility:hidden !important; }' })
    if (checkpoints > 0) {
      await repair.click()
      await expect(strip.getByLabel('2026-12-06: Repaired')).toBeVisible()
      await expect(repair).toHaveCount(0)
    }
  })
}

test('A full row of Daily wins shows its Checkpoint and the different Monthly reward', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await page.clock.install({ time: date })
  const state = SEEDS.s3()
  state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
  state.daily = { ...state.daily, results: Object.fromEntries(Array.from({ length: 10 }, (_, i) => {
    const day = new Date(date - i * 86400_000).toISOString().slice(0, 10)
    return [day, { '10m': { won: true, lastOutcome: 'won', bestSeconds: 60 } }]
  })) }
  await page.addInitScript(snapshot => {
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    localStorage.setItem('tens_theme_preference', 'dark')
  }, state)
  await page.goto('')
  await openSprints(page)
  const row = page.getByRole('list', { name: 'Last 10 Daily Sprints' })
  await expect(row.getByLabel(/: Won/)).toHaveCount(10)
  await expect(row.getByLabel('2026-12-07: Won · 1 Checkpoint received')).toHaveText('🔥📍')
  await expect(page.getByLabel('sprint checkpoint bonus')).toHaveText('📍 1 (+2% speed)')
  await expect(page.getByLabel('sprint 10h reward')).toHaveText('🎁 +10% Factory speed')
  await expect(page.getByLabel('sprint 10h', { exact: true }).getByRole('heading')).not.toHaveText('Monthly Sprint')
  const capture = process.env.SPRINT_PREVIEW_PATH
  if (capture) await page.screenshot({ path: `${capture}-clean.png`, animations: 'disabled',
    style: '[data-achievement-toast], [data-daily-thought] { visibility:hidden !important; }' })
})

for (const width of [320, 1133]) {
  test(`Factory challenge tiles and selection stay usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 744 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const state = SEEDS.s3()
    state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
    await page.addInitScript(snapshot => localStorage.setItem('tens_game_state', JSON.stringify(snapshot)), detectAchievements(state))
    await page.goto('')
    await page.getByRole('navigation', { name: 'main navigation' }).waitFor({ state: 'visible' })
    await dismissStartupAchievementToasts(page)
    if (width === 320) {
      await page.getByRole('button', { name: 'open challenges', exact: true }).click()
      const challenges = page.getByRole('heading', { name: 'Factory Challenges', level: 1 })
      const shortcut = page.getByRole('button', { name: /screen: Factory Challenges/ })
      await expect(challenges.or(shortcut)).toBeVisible()
      if (await shortcut.isVisible()) await shortcut.click()
    } else {
      await page.getByRole('button', { name: 'open challenges', exact: true }).click()
    }
    const grid = page.getByRole('group', { name: 'factory challenge tiles' })
    const first = grid.getByRole('button').first()
    const next = grid.getByRole('button').nth(1)
    await expect(first).toBeVisible()
    const { width: targetWidth, height } = await first.boundingBox()
    expect(height).toBeGreaterThanOrEqual(44)
    expect(targetWidth).toBeGreaterThanOrEqual(44)
    await next.focus()
    await next.press('Enter')
    await expect(next).toHaveAttribute('aria-pressed', 'true')
    await expect(next).toBeFocused()
    await page.addStyleTag({ content: 'html { font-size: 200%; }' })
    const enlarged = await grid.boundingBox()
    expect(enlarged.x + enlarged.width).toBeLessThanOrEqual(width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(await grid.evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(await grid.evaluate(el => el.clientWidth) + 1)
    await expect(next).toHaveAttribute('aria-pressed', 'true')
  })
}
