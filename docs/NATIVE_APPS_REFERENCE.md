# Native apps (Capacitor) reference

Moved verbatim from `CLAUDE.md` (cost hygiene). `CLAUDE.md` keeps a short summary; this file is the full detail.

## Native apps (Capacitor — #70)

Android and iOS apps wrap the same web build via Capacitor 9 (not yet store-signed):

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
- The compact iOS app hosts Apple's `UITabBarController` over the Capacitor WebView. Its five or
  fewer unlocked groups use system Liquid Glass on iOS 26+ and the regular system bar on older
  supported iOS. UIKit owns selection and reports reselects; React owns the pages and subtabs.
  The bridge sends each group’s fixed name and ID, without a screen ID override for its symbol.
  The compact order is Systems, Firmware, Challenges, Progress, Arena, limited to revealed groups.
  Systems contains Foundry, Power, Factory, Compute, Hyperscale. Native Power retains the tier-card
  meters and controls without duplicating them in Foundry. Firmware contains its swipeable upgrade
  screens; Challenges contains Factory Challenges and solo Sprints, and Arena contains Min It.
  Settings and Manual are direct utility controls; Dev Mode stays internal-only.
  The UIKit controller keeps ordinary native tabs on supported OS versions. Actual iOS 27
  prominent treatment requires migrating from view-controller tabs to identified UITab objects
  via the SDK and verifying its delegate and layout on a signed build; the web Arena emphasis
  does not substitute a fake native search tab.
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
- **Release:** compile/target SDK 37; `android/app/build.gradle` signs release from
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
- The feature and service flags stay off in release builds; Hackathon competitive UI is not live. Optional
  Capacitor builds can include the lazy `TensGameServices` adapter. The planned bridge exposes `signIn`,
  `submitScore({ leaderboardId, score })` and `showLeaderboard({ leaderboardId })`. Separate board IDs are
  `VITE_GAME_CENTER_HACKATHON_WEEK_ID` / `_LEVEL_ID` and `VITE_PLAY_GAMES_HACKATHON_WEEK_ID` / `_LEVEL_ID`;
  unset IDs skip those boards. Scores are reported only for real player slots, not Sandbox or Dev Mode,
  on synced host time; failed submissions retry every minute up to 10 times.
  **Before enabling:** verify each native bridge signs in with its actual provider and submits only to that
  provider’s boards. Bind competitive state to the authenticated native provider/platform or exclude it
  from portable backups so a copied save can’t submit another platform’s results. Keep solo backups intact.
- **Min It — private Game Center rooms:** native iOS/iPadOS requires the registered
  `TensGameServices` plugin, `VITE_TENS_GAME_SERVICES_ENABLED=true` and actual configured queue names in
  `VITE_GAME_CENTER_MINUTE_DUEL_V1_QUEUE` and `VITE_GAME_CENTER_MINUTE_GROUP_V1_QUEUE`. Keep them unset
  on web, external and unclassified builds. For the scheduled Internal Only build, set
  `TENS_INTERNAL_LIVE_GAME_CENTER=true` and set `TENS_INTERNAL_MINUTE_DUEL_QUEUE` and
  `TENS_INTERNAL_MINUTE_GROUP_QUEUE` to the exact two distinct queue names. Missing configuration
  keeps the feature off. The archive validates Game Center alongside the existing signed CloudKit
  entitlement before upload. In App Store Connect configure separate real-time rule sets and queues with
  2–2 and 2–6 players respectively. Both must **require equality of the nonempty request party code** with no
  relaxation or public fallback; the app supplies it to every search. Apple’s compatible-rule expression is
  `requests[0].properties.partyCode == requests[1].properties.partyCode`. Use Game Center on the bundle and add its
  entitlement alongside existing signed capabilities. Codes are shared by players; TENS does not read a friends
  list. A two-device signed validation should cover separate codes being isolated, both start paths, kicks or
  disconnects, and the same final scores on both devices. Android and production web do not offer this live mode.
- The first player to create a code referees the peer-to-peer round, receiving only manual action IDs from
  players and sending authoritative-for-the-room snapshots. This is a friends feature, not independently
  certified scoring. There is no persistent ranking, tournament backend, shared account or financial award.
  Game Center player IDs only route messages locally; a random per-match ID, not a Game Center ID, is used in
  the wire protocol. When the host leaves, the round cannot produce a winner.
  For private Min It smoke testing, use two signed native builds with different Game Center accounts
  and distinct room codes to check isolation. Join one code and confirm both clocks, seed, and final peak scores.
  Then try a group, a received final result after a transient delay, and host departure. Check that a shared start spends one
  attempt per device; waiting or canceling before start spends none, and a finished or forfeited match never refunds it.
- Web/PWA, including local web Dev Mode, remains free single-player, with solo Challenges/Sprints and
  configured private cloud saves unchanged. Retained competitive records stay inactive in web saves.
  Native bot duels need host time for attempts but don’t use Game Center. The web Arena lobby notes the planned native rankings and links to the existing iOS beta page, not to
  a multiplayer lobby. No multiplayer tests are offered in the current beta.
- **Error reporting (Sentry, web and native):** on only when the build has a valid `VITE_SENTRY_DSN`
  (`ERROR_REPORTING_ENABLED`, `sentryIngestOrigin`). Then `services/errorReporting` lazy-loads
  `sentryAdapter.js` (`@sentry/react` v11; errors only — no tracing, replay or session pings;
  `dataCollection` turns off IP inference, cookies and URL query strings — v11 ignores `sendDefaultPii`),
  passes the React root's `onUncaughtError` (as unhandled) / `onCaughtError` / `onRecoverableError`
  to Sentry (release `tens@<package.json version>`, environment `production`/`native`/`dev-build`/
  `development`), and the `tens-sentry-csp` Vite plugin appends the DSN's ingest origin to index.html's
  CSP `connect-src` (`tens-dev-server-csp` likewise adds `ws: wss:` for HMR on `vite serve` only — shipped
  builds allow no WebSockets). Each report carries one user field, an anonymous per-install player ID
  (`errorReporting/index.js` `getOrCreatePlayerId`: 128 random bits in `localStorage` key `tens_error_reporting_player_id`,
  created only in builds that report errors, never part of a save; clearing site data, or reinstalling
  without restoring a device backup, makes a new one), so Sentry counts the players an error hits. Builds with a DSN **and** the
  `SENTRY_AUTH_TOKEN` secret (deploy.yml, store-release.yml's Android and iOS TestFlight builds) also run
  `@sentry/bundler-plugins` (`sentrySourceMapOptions` in `viteConfigFactory.js`, org `mohan-pednekar`,
  project `tens`, overridable with `SENTRY_ORG`/`SENTRY_PROJECT`): hidden source maps with debug IDs,
  uploaded to release `tens@<version>` and left out of `dist/` (`delete: true`; Workbox
  `sourcemap: false` keeps service worker maps out too). Without the token the plugin is not added; a
  failed upload only warns, and `SENTRY_CLI_NO_TELEMETRY` keeps the uploading CLI from sending telemetry.
  The token is a Sentry organization auth token (`org:ci` scope) stored as a **repository** secret
  (`docs/STORE_RELEASE.md` secrets table), since `deploy.yml` can't read `store-release` environment
  secrets; the production iOS Release Candidate never receives it. If `VITE_SENTRY_DSN_IOS_TESTFLIGHT`
  points at a separate Sentry project, set repo variable `SENTRY_PROJECT_IOS_TESTFLIGHT` to its slug so
  the iOS maps upload there (debug IDs are looked up per project). With no DSN the Sentry SDK is not bundled (only the small `errorReporting/index.js` wrapper ships)
  and the root keeps React's default handlers. Public web deploys retain their independent repository opt-in,
  `VITE_SENTRY_DSN`. For signed iOS TestFlight, configure `VITE_SENTRY_DSN_IOS_TESTFLIGHT` in the
  protected GitHub Actions `store-release` environment. A separate Sentry project is optional; this
  build does not fall back to the web configuration. Only the
  internal and external iOS TestFlight app build step reads it. The production Release Candidate
  receives no DSN even if configured, and its release profile also excludes the SDK. Signed Android store
  builds keep the existing `VITE_SENTRY_DSN` opt-in; unsigned mobile CI artifacts use neither DSN. This integration reports JavaScript
  errors in the app and does not capture native process crashes.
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

### Apple Watch — Min It

`ios/App/TensWatch` is a watchOS 11 SwiftUI app (bundle `com.mohanpednekar.tens.watchkitapp`) that
ships inside the iPhone app: same App Store record, installed from the iPhone, no listing of its own.
It plays Min It's free round and bot duels. Game Center rooms aren't available on watchOS.

- **Rules:** the watch runs the phone's own rules code. `scripts/build-watch-engine.mjs` (part of
  `yarn build:capacitor`) bundles `src/watch/host.js` → `ios/App/TensWatch/Generated/minute-engine.js`
  (generated, not committed), and the app runs it in QuickJS-ng v0.18.0, vendored under
  `ios/App/TensWatch/QuickJS` (MIT, see its LICENSE) behind the small C wrapper `TensQuickJS.c`.
  QuickJS has no `Intl`, so `src/watch/numberFormat.js` installs an en-US `Intl.NumberFormat` stand-in
  there; `numberFormat.test.js` checks it against the real one and `bundle.test.js` plays whole rounds
  through the bundle with `Intl` removed and compares every frame with the phone's facade.
  `WATCH_MINUTE_API_VERSION` (`src/watch/minuteWatch.js`) must match `JSMinuteEngine.apiVersion`.
- **State:** the watch keeps its own free-round flag (`tens_min_it_intro`) and attempt bank
  (`AttemptBank.swift`, a twin of `services/minuteMatch/attempts.js`: same key, limit, hourly refill
  and spend-at-start rule). Nothing syncs with the phone.
- **Haptics:** both devices play `getMinuteClockPulse` and `getMinuteResultPulse`
  (`src/game/minuteHaptics.js`): a start buzz, a soft tick each second, an alternating stronger
  pair in the last ten seconds, and a win, loss or tie buzz at the end (on the phone,
  `useMinuteResultBuzz` plays it once per finish). The watch maps them to the
  closest `WKHapticType`.
- **Builds:** the committed project leaves the watch app out of the iPhone build, so simulator and
  unsigned builds are unchanged; CI builds the `TensWatch` scheme for the watchOS Simulator on its own
  and uploads screenshots (`-TensWatchShowcaseMs`, Debug only). An internal-only TestFlight archive embeds it
  (`scripts/prepare-ios-watch.mjs`) and signs it only when the `IOS_WATCH_APP_STORE_PROFILE_BASE64`
  secret holds an App Store profile for the watch bundle made with the same distribution
  certificate. External TestFlight and production archives leave it out, because external builds
  can be sent for App Review by the `submit` lane.
- **One-time Apple setup (owner):** register the App ID `com.mohanpednekar.tens.watchkitapp`, create
  an App Store distribution profile for it with the existing Apple Distribution certificate, and save
  it base64-encoded (one line) as the Actions secret `IOS_WATCH_APP_STORE_PROFILE_BASE64`, on the
  repo or the `store-release` environment. Dependabot or Codespaces secrets and Actions variables are
  invisible to the release job. The archive step logs "No Apple Watch App Store profile" when the
  secret is missing, and only a green push to `main` (the internal lane) can test it, because a
  manual dispatch makes an external build, which never embeds the watch app.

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

### Provisioning Internal TestFlight private Game Center queues

The standalone `scripts/bootstrap-private-game-center.mjs` only reads by default.
Supply a short-lived authorized App Store Connect bearer token via
`TENS_ASC_MATCHMAKING_TOKEN`; do not commit or paste it into command arguments. An
explicit `--apply` creates missing resources and then re-reads them. It neither
updates nor deletes existing resources, and stops before writing on any mismatch.
The owner-reviewed **TENS private Game Center queues** manual workflow can use the existing protected release credentials on main. Run it first with apply off to check the plan, then apply only after inspecting it. It does not enable builds or modify releases. After successful readback use:

- Duel: `com.mohanpednekar.tens.minute.private.duel.v1.queue`.
- Group: `com.mohanpednekar.tens.minute.private.group.v1.queue`.

No classic matchmaking bundle is linked. The Apple references are
[private party codes](https://developer.apple.com/documentation/gamekit/letting-players-join-matches-using-party-codes)
and [ruleset and queue setup](https://developer.apple.com/documentation/gamekit/finding-players-using-matchmaking-rules).
