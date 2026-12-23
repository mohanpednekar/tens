import { defineConfig, devices } from '@playwright/test'

const PORT = 5173
const BASE_URL = `http://127.0.0.1:${PORT}/tens/`
// Every spec starts as if the What's new pop up was already closed for this version, so the
// once-per-update modal never covers a seeded save (unit tests cover the pop up itself).
export const WHATS_NEW_SEEN_STATE = {
  cookies: [],
  origins: [{ origin: `http://127.0.0.1:${PORT}`, localStorage: [{ name: 'tens_whats_new_seen', value: '999.0.0' }] }],
}

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.js',
  fullyParallel: true,
  reporter: 'list',
  expect: {
    toHaveScreenshot: {
      // Deterministic capture for the visual-regression spec (#593): freeze CSS
      // animations/transitions, and allow a small diff headroom so cross-runner font
      // antialiasing noise doesn't flake while real layout regressions still fail.
      animations: 'disabled',
      maxDiffPixelRatio: 0.005,
    },
  },
  use: {
    baseURL: BASE_URL,
    storageState: WHATS_NEW_SEEN_STATE,
    // Newer Chromium turns a rightward touch drag at a swipe boundary into history-back (blank page);
    // the app deliberately leaves OS gestures alone, so tests turn that browser feature off.
    launchOptions: {
      args: ['--disable-features=OverscrollHistoryNavigation'],
      ...(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {}),
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'yarn dev',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
})
