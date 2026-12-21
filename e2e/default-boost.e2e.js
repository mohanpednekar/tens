import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { detectAchievements } from '../src/game/engine.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

for (const [width, height] of [[320, 568], [430, 932]]) {
  for (const theme of ['dark', 'light']) {
    test(`Default Boost behaves and fits on a ${width}px ${theme} phone`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      const state = SEEDS.s3()
      state.intro.computeMergePageUnlocked = true
      state.intro.autoMergeCoresIntoNode = true
      state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
      await page.addInitScript(({ state, theme }) => {
        window.CapacitorCustomPlatform = { name: 'ios' }
        if (!localStorage.getItem('tens_game_state')) localStorage.setItem('tens_game_state', JSON.stringify(state))
        localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
        localStorage.setItem('tens_theme_preference', theme)
      }, { state: detectAchievements(state), theme })
      await page.goto('')
      await page.getByRole('button', { name: 'open firmware', exact: true }).click()
      const group = page.getByRole('group', { name: 'default boost preference' })
      await group.scrollIntoViewIfNeeded()
      await expect(group).toBeVisible()
      const choices = group.getByRole('button')
      await expect(choices).toHaveCount(3)
      const eco = group.getByRole('button', { name: 'set default boost to eco' })
      const turbo = group.getByRole('button', { name: 'set default boost to turbo' })
      await expect(eco).toHaveAttribute('aria-pressed', 'true')
      for (const choice of await choices.all()) {
        await expect(choice).toBeInViewport()
        expect((await choice.boundingBox()).height).toBeGreaterThanOrEqual(44)
        expect(await choice.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
      }
      await turbo.click()
      await expect(turbo).toHaveAttribute('aria-pressed', 'true')
      await expect(eco).toHaveAttribute('aria-pressed', 'false')
      await page.screenshot({ path: test.info().outputPath('default-boost.png') })
      await page.reload()
      await page.getByRole('button', { name: 'open firmware', exact: true }).waitFor()
      if (!(await turbo.isVisible())) await page.getByRole('button', { name: 'open firmware', exact: true }).click()
      await expect(turbo).toHaveAttribute('aria-pressed', 'true')
    })
  }
}

for (const theme of ['dark', 'light']) {
  test(`a pending Sprint reward is paid automatically when the player changes the default lane (${theme})`, async ({ page }) => {
    await page.setViewportSize({ width: 430, height: 932 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const state = SEEDS.s3()
    const date = '2026-12-20'
    state.intro.computeCores = 10
    state.intro.computeBoosts = { sustain: { queue: Array(10).fill(1), remainingSeconds: 36000 } }
    state.daily.results = { [date]: { '10m': { won: true, lastOutcome: 'won', bestSeconds: 300 } } }
    state.daily.rewardTiers = { [`${date}|10m`]: 1 }
    state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
    await page.addInitScript(({ state, theme }) => {
      window.CapacitorCustomPlatform = { name: 'ios' }
      if (!localStorage.getItem('tens_game_state')) localStorage.setItem('tens_game_state', JSON.stringify(state))
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_theme_preference', theme)
    }, { state: detectAchievements(state), theme })
    await page.goto('')
    await page.getByRole('button', { name: 'open arena', exact: true }).click()
    const pending = page.getByLabel('pending Sprint rewards')
    await pending.scrollIntoViewIfNeeded()
    await expect(pending).toBeVisible()
    await expect(pending.getByRole('button')).toHaveCount(0)
    await page.screenshot({ path: test.info().outputPath('sprint-pending.png') })
    await page.getByRole('button', { name: 'open firmware', exact: true }).click()
    await page.getByRole('button', { name: 'set default boost to turbo' }).click()
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).daily.rewarded['2026-12-20|10m'])).toBe(true)
    await page.getByRole('button', { name: 'open arena', exact: true }).click()
    await expect(pending).toHaveCount(0)
    const final = await page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')))
    expect(final.intro.computeCores).toBe(10)
    expect(final.intro.computeBoosts.burst.queue).toEqual([1])
  })
}
