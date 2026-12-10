import { test, expect } from '@playwright/test'

// Visual-regression coverage (Part of #593): baseline screenshots for the two highest-traffic
// pages in both themes. Baselines are generated on Linux — the CI platform (ubuntu-latest) — so
// this spec skips on other platforms rather than fail on OS-specific antialiasing; see
// e2e/README.md for how to regenerate baselines when a PR intentionally changes the UI.
test.skip(
  process.platform !== 'linux',
  'screenshot baselines are generated on Linux (the CI platform) only',
)

const THEME_PREFERENCE_KEY = 'tens_theme_preference'
const GAME_STATE_KEY = 'tens_game_state'
// Pinned to the Classic style: the committed baselines predate theme styles, and Tens (the game-chrome
// default) needs its own baselines generated on Linux before it can be covered here.
const THEME_STYLE_KEY = 'tens_theme_style'

const loadSeededPage = async (page, { theme, state }) => {
  // Seed before the app boots (init scripts run ahead of page scripts) so the first mount reads
  // the seeded save and no pre-reload tick can overwrite it with fresh state.
  await page.addInitScript(
    ({ themeKey, theme, styleKey, stateKey, state }) => {
      window.localStorage.clear()
      window.localStorage.setItem(themeKey, theme)
      window.localStorage.setItem(styleKey, 'classic')
      if (state) window.localStorage.setItem(stateKey, JSON.stringify(state))
    },
    { themeKey: THEME_PREFERENCE_KEY, theme, styleKey: THEME_STYLE_KEY, stateKey: GAME_STATE_KEY, state },
  )
  await page.goto('/')
  // Fonts are bundled (@fontsource — no runtime CDN fetch); wait for them so the capture never
  // races a late font swap.
  await page.waitForFunction(() => document.fonts.status === 'loaded')
}

for (const theme of ['dark', 'light']) {
  test(`Byte Foundry page — ${theme} theme`, async ({ page }) => {
    // Keep the snapshot on the untouched Foundry screen, after the story handoff.
    await loadSeededPage(page, { theme, state: { intro: { byteCreated: false } } })
    await expect(page.getByRole('heading', { level: 1, name: /byte foundry/i })).toBeVisible()
    await expect(page).toHaveScreenshot(`byte-foundry-${theme}.png`, { fullPage: true })
  })

  test(`Byte Factory page — ${theme} theme`, async ({ page }) => {
    // mainGameUnlocked is the permanent one-time latch past the Foundry gate (see CLAUDE.md);
    // seeding it lands directly on MainPage, same as every other seeded e2e spec. `kibiNotKilo` is
    // seeded as already earned: otherwise it unlocks on the first tick and its 5 s toast races
    // the capture — flaky under parallel workers. (It grants no gameplay bonus, only the toast.)
    await loadSeededPage(page, {
      theme,
      state: { intro: { mainGameUnlocked: true }, achievements: { earned: { kibiNotKilo: true }, counters: { pings: 0 } } },
    })
    await expect(page.getByRole('heading', { level: 1, name: /byte factory/i })).toBeVisible()
    await expect(page).toHaveScreenshot(`byte-factory-${theme}.png`, { fullPage: true })
  })
}
