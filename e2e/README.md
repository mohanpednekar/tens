# End-to-end specs (Playwright)

`yarn test:e2e` runs these specs in headless Chromium against a real `yarn dev` server (started
automatically via `playwright.config.js`'s `webServer`). One-time setup:
`npx playwright install --with-deps chromium` (`--with-deps` installs the Linux system libraries
Chromium needs; see `docs/TESTING_REFERENCE.md`'s "End-to-end testing" section).

If the installed Chromium build doesn't match Playwright's expected one, set `PW_CHROMIUM_PATH` to its binary, e.g. `/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.

Most specs seed `localStorage`'s `tens_game_state` directly, then reload — same convention as the
Vitest suite. The visual-regression spec instead seeds via `page.addInitScript` before its only
`page.goto`, so the app never mounts with fresh state and can't persist it over the seed during a
100 ms tick (race-free). `tens_theme_preference` (`'dark'`/`'light'`) controls the rendered theme independently of the
OS `prefers-color-scheme`.

## Visual regression (`visual-regression.e2e.js`)

`visual-regression.e2e.js` compares full-page screenshots of the Byte Foundry and Byte Factory
pages against committed baselines in `e2e/visual-regression.e2e.js-snapshots/`, in both themes
(Part of #593). Capture stability comes from `playwright.config.js`'s `expect.toHaveScreenshot`
defaults: CSS animations/transitions are disabled during capture, and `maxDiffPixelRatio: 0.005`
absorbs cross-runner font-antialiasing noise without hiding real layout changes.

Baselines are generated on **Linux** — the CI platform (`ubuntu-latest`) — so the spec skips on
other OSes (`process.platform !== 'linux'`) rather than fail on OS-specific rasterization. On a
non-Linux machine the rest of the e2e suite still runs; only the screenshot spec is skipped.

### Updating baselines when a PR intentionally changes the UI

1. Make the UI change.
2. Stop any `yarn dev` already running on port 5173 — outside CI, `playwright.config.js` reuses an
   existing server, which could capture a stale build. Then, on Linux (or in the CI environment), run:
   `npx playwright test e2e/visual-regression.e2e.js --update-snapshots`
3. Review the regenerated PNGs — they should differ from the previous baselines only where the
   intended change shows.
4. Commit the updated `*-chromium-linux.png` files **in the same PR** as the UI change, so the
   baselines and the code that produces them land together.

If a screenshot test fails and the diff is *not* an intended change, that's the check working —
fix the regression rather than regenerating baselines.


## Interact as a player

Import `test` and `expect` from `./player-test.js`. Prefer named roles and labels,
and use real Playwright clicks, taps, focus and keyboard input; wait for the
visible UI and never force an action. The shared fixture rejects hidden,
fully transparent, fully clipped and inert targets, including for keyboard actions. A concealed
file input must be reached by clicking the visible file-picker button and
using its resulting `filechooser` event.

The CI suite checks browser specs for actionability bypasses. Save setup, device
simulation, read-only DOM assertions and genuine pointer/touch or keyboard
gestures are still allowed. A browser-script input event needs a nearby
`// e2e:allow-synthetic <reason>` and must be a lifecycle/bridge fixture, gesture
edge simulation or explicit negative probe, not a way to play past the UI.
Engine and component-unit tests are unaffected.
