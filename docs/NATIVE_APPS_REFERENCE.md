# Native apps (Capacitor) reference

Moved verbatim from `CLAUDE.md` (cost hygiene). `CLAUDE.md` keeps a short summary; this file is the full detail.

## Native apps (Capacitor — #70)

Android and iOS apps wrap the same web build via Capacitor 8 (not yet store-signed):

- `@capacitor/core`/`android`/`ios` + `@capacitor/cli`; `capacitor.config.js` names the app **Tens**
  (`appId: com.mohanpednekar.tens`, `webDir: dist`). It is ESM loaded by the CLI via `require(esm)`
  (`export { config as 'module.exports' }`); `includePlugins` syncs `@capacitor/splash-screen` always
  and AdMob / RevenueCat only when `VITE_TENS_ADS_ENABLED` / `VITE_TENS_IAP_ENABLED` are `true` in
  the shell env, so flags-off binaries carry no ad/billing SDK or permission. `android/` (Gradle) and `ios/` (Xcode project,
  Swift Package Manager — no CocoaPods) are committed; regenerate only via `npx cap add`, never by hand.
- Minimum OS = oldest still receiving security updates (maintainer policy; no older OS support):
  Android 14 (`minSdkVersion = 34`, `android/variables.gradle`) and iOS 18
  (`IPHONEOS_DEPLOYMENT_TARGET`, which `cap sync` also writes into `CapApp-SPM/Package.swift`; `.v18`
  needs `experimental.ios.spm.swiftToolsVersion: "6.0"` in `capacitor.config.js`). Raise both as
  vendors drop security support.
- `yarn build:capacitor` sets `CAPACITOR=1` so Vite uses `base: './'` and omits `VitePWA` — a
  Workbox SW under Capacitor's origin is redundant/harmful; `yarn build` for Pages is unchanged.
  Then `cap sync` (or `yarn cap:android`/`yarn cap:ios`) copies `dist/` into both projects.
- The compact iOS app hosts Apple's `UITabBarController` over the Capacitor WebView. On iPhone,
  it shows up to four unlocked groups: Data, Systems, Arena and Firmware. Progress (trophy, with
  its attention dot) and Tools (gear) open their existing screens from game shortcuts above the
  page; the shortcuts scroll with the page. Systems no longer includes Firmware on iPhone.
  iPad retains its existing layout. UIKit uses system Liquid Glass on iOS 26+ and the regular
  system bar on older supported iOS; it reports selections and reselects. React owns pages and subtabs.
  The bridge sends each group’s fixed name and ID, without a screen ID override for its symbol.
  Only the selected tab uses the active light/dark theme’s accent; the Dark Web remains violet.
  The native bridge reports UIKit’s actual tab-bar edge in the WebView, including the safe area
  and a four-point touch clearance. The Factory Purge meter sits just above that edge, not above
  the taller view hosting the tab controller. Web navigation and split panes retain their existing placement.
  Web dialogs take precedence over the native overlays. Tab attention marks retain the UIKit
  bar and use a size-capped green/orange dot next to the symbol, rather than a numbered system badge.
  The page-position indicator is separate: a hit-test-transparent UIKit overlay shown on entering
  or swiping a multi-page section, with a genuine `UIGlassEffect` on iOS 26+ and plain native dots
  on older iOS. It does not reserve layout space or replace the system's tab interactions. Android
  uses the shared five-group bar with Material 3 styling for the selection indicator.
- Native icons/splash come from `yarn gen-pwa-icons` (see `docs/PWA_REFERENCE.md`). Splash hides on
  React mount (`services/nativeShell.js`); edge-to-edge via `SystemBars.insetsHandling: 'native'` +
  `viewport-fit=cover` + per-page `env(safe-area-inset-*)` padding.
- **Full screen, flagged as a game:** `SystemBars.hidden: true` hides the status bar on both platforms,
  auto-hides the iOS home indicator and hides Android's navigation bar (`MainActivity` sets
  `BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE`, so an edge swipe shows the bars briefly). `Info.plist` also sets
  `UIStatusBarHidden` (hidden from launch), `LSApplicationCategoryType = public.app-category.games` and
  `GCSupportsGameMode` (iOS Game Mode); the manifest sets `android:appCategory="game"`. The App Store and Play
  listing categories are chosen separately in App Store Connect / Play Console.
- **Release:** compile/target SDK 36; `android/app/build.gradle` signs release from
  `TENS_UPLOAD_*` Gradle props/env/`android/keystore.properties` (gitignored; release tasks fail if
  unset), runs R8 (`minifyEnabled` + `shrinkResources`), reads versionName/versionCode (`YYDDDHHMM`) from
  `package.json`, and fails if Play Billing < 8 resolves. Manifest declares only `INTERNET`.
  Full steps: `docs/RELEASE_ANDROID.md`, `docs/RELEASE_IOS.md`, `docs/STORE_LISTING.md`; automated
  pipeline (fastlane + `store-release.yml`, generated store images/notes): `docs/STORE_RELEASE.md`.
- **Optional features (all off by default):** `viteConfigFactory.js`'s `resolveFeatureFlags` +
  `virtual:tens-features` module export the flags and one loader per feature — `null` when off, so
  ad/IAP/Firebase code is never bundled (web builds can never enable ads/IAP). Cloud save turns on
  when `VITE_FIREBASE_API_KEY`/`_PROJECT_ID`/`_APP_ID` are set. See `docs/DESIGN_HISTORY.md`.
- **Separate native rankings (planned Hackathon boards, #1382):** only native iOS/iPadOS and Android can
  start, resume, play or finish a Hackathon run, sync its clock, or submit/display standings. Each uses its
  own provider (Apple Game Center or Google Play Games), whose sign-in is required for every start, including
  Practice and Dev Mode. A provider must match the current native platform; there is no cloud-auth fallback. The first-party Firebase backend remains private-save storage only.
- The feature and service flags stay off; neither leaderboard bridge nor competitive UI is live. Optional
  Capacitor builds can include the lazy `TensGameServices` adapter. The planned bridge exposes `signIn`,
  `submitScore({ leaderboardId, score })` and `showLeaderboard({ leaderboardId })`. Separate board IDs are
  `VITE_GAME_CENTER_HACKATHON_WEEK_ID` / `_LEVEL_ID` and `VITE_PLAY_GAMES_HACKATHON_WEEK_ID` / `_LEVEL_ID`;
  unset IDs skip those boards. Scores are reported only for real player slots, not Sandbox or Dev Mode,
  on synced host time; failed submissions retry every minute up to 10 times.
  **Before enabling:** verify each native bridge signs in with its actual provider and submits only to that
  provider’s boards. Bind competitive state to the authenticated native provider/platform or exclude it
  from portable backups so a copied save can’t submit another platform’s results. Keep solo backups intact.
- Web/PWA, including local web Dev Mode, remains free single-player, with solo Challenges/Sprints and
  configured private cloud saves unchanged. Retained competitive records stay inactive in web saves.
  The web Arena lobby notes the planned native rankings and links to the existing iOS beta page, not to
  a multiplayer lobby. No multiplayer tests are offered in the current beta.
- **Error reporting (Sentry, web and native):** on only when the build has a valid `VITE_SENTRY_DSN`
  (`ERROR_REPORTING_ENABLED`, `sentryIngestOrigin`). Then `services/errorReporting` lazy-loads
  `sentryAdapter.js` (`@sentry/react` v11; errors only — no tracing, replay or session pings;
  `dataCollection` turns off IP inference, cookies and URL query strings — v11 ignores `sendDefaultPii`),
  passes the React root's `onUncaughtError` (as unhandled) / `onCaughtError` / `onRecoverableError`
  to Sentry (release `tens@<package.json version>`, environment `production`/`native`/`dev-build`/
  `development`), and the `tens-sentry-csp` Vite plugin appends the DSN's ingest origin to index.html's
  CSP `connect-src` (`tens-dev-server-csp` likewise adds `ws: wss:` for HMR on `vite serve` only — shipped
  builds allow no WebSockets). With no DSN the Sentry SDK is not bundled (only the small `errorReporting/index.js` wrapper ships)
  and the root keeps React's default handlers. `deploy.yml` (production and dev
  builds) and `store-release.yml` pass repository variable `VITE_SENTRY_DSN` through; `mobile-build.yml`
  (CI artifacts) does not.
  `public/privacy.html` §5 describes the reports; **before a store upload with a DSN set**, update the
  store disclosures (`docs/STORE_LISTING.md`).
- `.github/workflows/mobile-build.yml` builds an unsigned debug APK, a throwaway-key-signed minified
  release (AAB + emulator boot check via `scripts/android-boot-smoke.sh`) and an iOS Simulator `.app`
  as workflow artifacts (manual dispatch, or native-path changes) — see `docs/AUTOMATION.md`.
- The one rewarded-ad placement is the offline notice's **▶ 100% speed** bonus (`claimOfflineAdReward`,
  `applyOfflineRewardBonus` — see `docs/ECONOMY_REFERENCE.md`'s "Offline progress").
- Numbered saves are `localStorage` inside each app's WebView, separate from the browser/PWA's saves; the
  optional cloud save (`storage.js` `serializeSaveForExport`/`importSaveJson`) bridges devices.
- The latest Google UMP `canRequestAds` must be true before starting AdMob or preloading a video.
  Settings → Legal shows ad privacy options when required. Changing them clears cached ads and
  refreshes consent; unavailability never blocks base offline progress. Internal iOS TestFlight
  uses demo ads without an ATT prompt; tagged/manual iOS builds remain ad-free. The native
  plugin must acknowledge the earned reward before applying the bonus, once per offline session.
  If startup consent info errored or was unknown, `showRewarded` asks UMP again before giving up.
  The offline notice hides the video offer once UMP has refused (`adsBlockedByConsent`) and shows a
  short message when a video is busy or fails to load/play. Demo-only builds
  (`VITE_TENS_DEMO_ADS_ONLY`) never use live AdMob ids (config, Info.plist) and never offer Remove
  ads; the CI step passing live iOS ids is flagged in the PR as a workflow follow-up.


**Hackathon time sync (native).** Before every Hackathon start, `services/timeSync` calls `CapacitorHttp.request` (from `@capacitor/core`, imported only in native builds) for a HEAD of `SITE_URL`. It reads the GitHub Pages `Date` header, which a cross-origin WebView fetch can't see. The CapacitorHttp `fetch` patch is not enabled (`capacitor.config.js` is unchanged), so no other request changes.

### Factory orientation easter egg

The native iOS bridge reads the foreground window's interface orientation on iPad. A physical
upside-down hold alone cannot satisfy it, even with rotation locked. On iPhone the bridge reads
physical device orientation separately, with no OS rotation change. The bridge observes device
orientation only during a visible Factory visit; it does not store or upload motion data.

On the web, use the reported display orientation on iPad (including desktop-class iPad Safari).
For other browsers, real reverse portrait takes precedence when observed; browser APIs do not
expose whether a currently locked display supports reverse portrait. The non-strict route uses
physical orientation and the Factory title icon provides an in-game fallback on desktop or
when browser motion data is blocked or unavailable. Confirm actual iPad and iPhone behavior on
hardware for release QA; browser emulation and simulator builds do not validate the sensors.

## Player Sandbox

Settings → Tens Labs makes a point-in-time copy of the active player save. Each unlocked save slot
has its own sandbox per browser storage partition or native installation. Use Settings to enter
the fork and **Exit Sandbox** to return to the regular save. Returning to the app within 10 minutes
reopens the last mode. After a longer absence, the regular save opens.
Both the original and the fork keep producing and running their own automation when the other
is on screen. Sandbox Buy settings, achievements, rewards, and unlocks stay within the fork.
Visible-play time is credited to the save currently on screen.

The web/PWA sandbox uses a dedicated localStorage entry. On native, the `SandboxFile` bridge writes
a private file in Android's no-backup directory or iOS Application Support flagged for backup
exclusion. Native uninstall removes it. Sandbox progress cannot be exported, used as an input
backup, or synced to the cloud. The backup exclusion applies only to the sandbox file.

The main game exports a file or clipboard copy from Settings → Back up progress. Cloud backup
is the only restore path into the main game. With Lab Access, a file or pasted backup can be
restored from Settings → Tens Labs while Sandbox is active. Restoring replaces only that Sandbox,
uses the same validation and migration as cloud restore, and starts from the imported state without
crediting an offline interval for the age of the file.

Web Sandbox access is free; file and paste restore require the web Supporter unlock. On native,
Lab Access uses the non-consumable `tens_sandbox` product and RevenueCat `sandbox` entitlement,
which unlock both Sandbox and local restore. Create the product on each store, attach both platform products
to the entitlement in RevenueCat, and enable IAP for the native release build. Restoring purchases
restores access to Sandbox. Its progress follows the installation's lifetime.

## Paid theme styles

Tens, Classic and High Contrast are free (`FREE_THEME_STYLES`); every other style is sold only in native IAP
builds (`services/themeShop.js` `THEMES_FOR_SALE`) — the web game keeps every style free. Each paid style is a
non-consumable `tens_theme_<style>` that does **not** remove ads. The one-time `tens_theme_all` (All themes)
unlocks every paid style, including styles added later, and makes the game ad-free for good (`adFree`, as do
remove-ads and any active subscription; none is sold). No subscription is sold. Ownership is read from
RevenueCat product ids, not entitlements. Settings → Style previews a locked style live across the app
(`App.jsx` `themePreview`, cleared when Settings unmounts) with buy / All themes / restore; a saved style that
is no longer owned draws the default while keeping the saved choice. A new style needs its store product created
(App Store Connect: `asc-iap-products.yml`, `docs/AUTOMATION.md`; `docs/RELEASE_IOS.md`).
