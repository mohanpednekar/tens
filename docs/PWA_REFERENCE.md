# PWA support reference

Referenced from `CLAUDE.md`'s "PWA support" section. Full breakdown of the installable-PWA setup, so
`CLAUDE.md` keeps only a short summary — the same split already applied to
`docs/MAINPAGE_REFERENCE.md`/`docs/COMPONENTS_REFERENCE.md`. Read this before touching `vite.config.js`'s
`VitePWA` block, the manifest fields, `public/pwa-*.png`/`apple-touch-icon.png`, or
`scripts/generate-pwa-icons.mjs`. For the *why* behind choosing this over Capacitor/native app-store
publishing or a React Native rewrite, see `docs/DESIGN_HISTORY.md`. Native Android/iOS apps are
wrapped with Capacitor (#70): `yarn build:capacitor` (`CAPACITOR=1`) rebuilds `dist/` with `base: './'`
and **without** `VitePWA`, so a Workbox SW is not injected into the native shell, and `cap sync` copies
it into the committed `android/`/`ios/` projects. Ordinary `yarn build` (Pages + PWA) is unchanged.
`yarn gen-pwa-icons` keeps the official trailer title reveal (00:22.433) for the web/PWA icons,
Android launcher layers and the native launch-screen images. The primary layered iOS `AppIcon.icon`
and its in-game Settings thumbnail instead use the thick glass bars measured from the third teaser
(`Beyond a Googol`, 00:28). The iOS default uses that same mark on distinct Light and Dark
backgrounds, and the system renders Tinted and Clear; the independent 10ⁿ alternate is unchanged. The animated app
startup splash is separate from these icon and launch-screen assets.

The app is installable as a Progressive Web App on both Android Chrome and iOS Safari — home-screen
icon, standalone display with no browser chrome, offline-capable after a first visit — via
`vite-plugin-pwa`, without any app-store presence.

- **`vite.config.js`** registers `VitePWA({ registerType: 'autoUpdate', includeAssets: [...], manifest:
  {...} })` alongside the existing `react()` plugin, using the plugin's default `generateSW` strategy
  (appropriate for this fully static, no-backend SPA — no custom runtime caching rules are configured).
  For GitHub Pages, the plugin derives `start_url` and `scope` from `base: '/tens/'`. The custom
  site's manifest explicitly uses `/web/` for both; see the migration notes below.
- **Manifest fields:** `name`/`short_name: 'Tens'`, `display: 'fullscreen'` with `display_override: ['fullscreen', 'standalone']` (an installed PWA hides the status and navigation bars where supported, e.g. Android Chrome; iOS Safari falls back to standalone, where `black-translucent` draws under the status bar), `categories: ['games', 'entertainment']`, `orientation: 'any'` (tablets/foldables must rotate, epic #1152; phones can't be locked on the web — native phone locking is #1164), and `theme_color`/
  `background_color` both set to `#0c0d11` — the dark theme's `color.page` token value (see
  `docs/THEMING_REFERENCE.md`) — so the OS install/splash chrome matches the app's own dark ground
  rather than introducing an unrelated color.
- **Icons:** `public/pwa-192x192.png`, `public/pwa-512x512.png` (both `purpose` unset, i.e. `any`), and
  `public/pwa-maskable-512x512.png` (`purpose: 'maskable'`, with extra interior padding so the glyph
  survives an OS's own icon-mask cropping), plus `public/apple-touch-icon.png` (180×180, iOS's own
  convention, referenced directly from `index.html` rather than the web manifest since iOS Safari
  doesn't fully respect the manifest icons list), plus `public/favicon.ico` (browser-tab icon,
  served from the implicit `/favicon.ico` convention — no explicit `<link rel="icon">` in
  `index.html`). All five are generated — see `scripts/generate-pwa-icons.mjs` — rasterized via
  `sharp` from one small vector source: ten rounded bars climb without dipping, with a changing
  slope that echoes the animated title card. They use the default Tens dark theme’s indigo
  accent on its plain page ground. The 16px favicon uses six heavier
  bars to preserve the silhouette; 32px and 48px retain the full mark. The 1024px iOS asset is
  opaque and square, with system masking and appearance. `favicon.ico` is
  hand-assembled by the same script (a minimal ICO container embedding modern-format PNG frames
  directly — no extra dependency beyond `sharp`, already required for the PNG rasterization).
- **`index.html`** carries the iOS-specific meta tags `vite-plugin-pwa` doesn't inject on its own:
  `apple-touch-icon` link, `mobile-web-app-capable`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style`
  (`black-translucent`), `apple-mobile-web-app-title`, plus a `theme-color` meta tag (browser-chrome
  coloring, independent of the manifest's own `theme_color`).
- **Safe-area insets.** The viewport meta tag includes `viewport-fit=cover` — required for
  `black-translucent` (content draws under the iOS status bar/home indicator on a home-screen
  install) to pair with non-zero `env(safe-area-inset-*)` values; without `viewport-fit=cover` those
  env vars always resolve to `0`. `MainPage/styles.js`'s `RootDiv` (the page's own top/bottom
  padding) and every `position: fixed`/`sticky` element (`OfflineNoticeOverlay`, `FullScreenOverlay`,
  `TopPurgeBar`, `StickyBalances`) pad/offset for the relevant insets so page content always
  scrolls fully clear of the status bar and home indicator, and fixed/sticky chrome never renders
  underneath either — see the "Fixed" entry in `CHANGELOG.md` for the bug this closes (a tier row's
  Buy button could become unscrollable-to, not just visually clipped, once the tier list grew tall
  enough on an iOS home-screen install).
- **Save data is unaffected.** The service worker (`generateSW`'s precache) only caches build-time
  static assets (JS/CSS/HTML/icons) — it has no interaction with `localStorage`, which is what
  `src/game/storage.js`'s save/load already uses exclusively. No change was needed there.
- **Not wired into `ci.yml`.** `yarn build` already produces a valid `manifest.webmanifest` + service
  worker as part of the normal production build — no separate PWA-specific CI step exists or is needed;
  `ci.yml` itself is one of the protected workflow files `autonomous-maintenance.yml` can't edit anyway
  (see `docs/AUTOMATION.md`).

## Custom domain routing and installed-app migration

Cloudflare Pages automatically builds with `CF_PAGES=1 yarn build` and publishes `dist/`. The resolver forces the public Beta profile (as GitHub Pages does explicitly); its emitted `/web/release-features.json` records the effective profile and build commit. Vite builds the
game at `/web/`; the final assembly places it in `dist/web/` and copies the landing pages from
`site/` to `dist/`. The beta, privacy, terms, support and legacy redirects stay at the domain root.
GitHub Pages remains at `/tens/`; Capacitor still builds with relative links and no service worker
or marketing pages. No origin, save key, cookie, workflow, or DNS change is needed.

The manifest keeps the original implicit app identity (`id: '/'`), with a new `start_url` and
`scope` of `/web/`. Both old and new manifest URLs remain available. The game registers only a
`/web/` worker; on update, existing root registrations become a small compatibility worker.
It never serves the old game shell or intercepts other routes; on an offline launch at the old
root it offers a path to the cached game. The landing sends old home-screen shortcuts to
`/web/` only in installed display mode, while ordinary visits stay on the landing. An existing
shortcut may show the prior game until its old worker updates; reopen once online to install the
new worker before relying on offline play. No caches or real saves are deleted.

`node scripts/test-public-beta-web.mjs` verifies both real deployment layouts and their emitted public Beta feature manifests, including visible Settings controls in Chromium. The focused Linux PR workflow runs this for release-policy changes.

`node scripts/test-web-route.mjs` exercises two production builds on the same local origin using
Chromium (optionally set `PW_CHROMIUM_PATH`). It verifies a real-schema saved game across the
root-worker transition, ordinary and installed launches, and offline play after the new worker is
ready. A real iOS home-screen test is still useful because Chromium only simulates Safari's
installed display mode.

## Dev build exclusion

The production `VitePWA` `workbox.navigateFallbackDenylist` includes `DEV_BUILD_PATH_PATTERN` (`viteConfigFactory.js`), so the production worker never answers navigations under `/tens/dev` (with or without the slash). The separate web Dev build is retired.
