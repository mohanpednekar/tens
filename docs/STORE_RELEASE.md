# Store release (Google Play + App Store) — automated pipeline

How Tens gets from a merged version bump to both stores with as little manual work as the stores
allow. Manual build/signing detail lives in `docs/RELEASE_ANDROID.md` / `docs/RELEASE_IOS.md`;
privacy/rating answers in `docs/STORE_LISTING.md`.

## What is automated

| Piece | Source of truth | Tool |
|---|---|---|
| Listing text (name, descriptions, keywords, URLs, categories, review notes) | `fastlane/metadata/{android,ios}/` (committed) | fastlane `supply` / `deliver` |
| Screenshots, 6 scenes per device (table below) | real app captures of bot-played saves, `scripts/store-assets/{manifest,seeds}.mjs` | `yarn store:assets` (Playwright) |
| Feature graphic 1024×500, Play icon 512×512 | `scripts/store-assets/manifest.mjs`, `public/pwa-512x512.png` | `yarn store:assets` |
| "What's new" release notes (Play ≤ 500, App Store ≤ 4000 chars) | `CHANGELOG.md` section of the `package.json` version; `fastlane/release-notes.txt` overrides | `yarn store:notes` |
| Signed, R8-minified AAB → Play track | `android/` + `TENS_UPLOAD_*` | `yarn android:aab` → `fastlane android deploy` |
| Signed IPA → TestFlight (reusable distribution signing, build number = latest + 1) | `ios/` + distribution signing secrets + App Store Connect API key | `fastlane ios beta` |
| Submit for App Review | — | `fastlane ios submit` |
| Play track promotion / staged rollout | — | `fastlane android promote` / `deploy rollout:` |

### Devices covered

| Store | Device class | Pixels | Upload |
|---|---|---|---|
| Play | Phone 9:16 | 1080×1920 | supply `phoneScreenshots` |
| Play | 7" / 10" tablet 9:16 | 1206×2144 / 1440×2560 | supply `seven/tenInchScreenshots` |
| Play | Foldable inner 3:4, inner 1:1, outer 10:16 (required from April 2027) | 1725×2300, 1800×1800, 1200×1920 | **manual** — supply has no foldable image type yet; files in `fastlane/play-foldable/` |
| App Store | iPhone 6.3" (the required iPhone slot) | 1206×2622 | deliver |
| App Store | iPhone 6.9" / 6.5" | 1320×2868 / 1284×2778 | deliver |
| App Store | iPhone Duo outer + inner (one "iPhone Duo" slot, max 10 → 5 scenes each; reported required from April 2027 — re-check Apple's spec page) | 1398×2034 + 2007×2853 | deliver (fastlane ≥ 2.242 knows both sizes) |
| App Store | iPad 13" (required: the app runs on iPad) | 2064×2752 | deliver |

Every capture uses the device's real viewport, so it shows exactly how the app lays out there
(Apple 2.3.3). On tablets, the iPhone Duo inner display and unfolded foldables that is still today's
single phone-width column until the large-screen epic #1152 ships its rail / split / hinge-aware
layouts; regenerate after each of those lands.

Seeds are real playthroughs by the `simulate-run-times` bot (`seeds.mjs`): a fresh save ~50 min in
(Foundry scene) and a save five Purges in, captured mid-cycle with the most Factory tiers on screen
(every other scene). Achievement unlock toasts are hidden everywhere except the achievements scene,
where the seed leaves one qualifying achievement un-earned so the game raises its own toast.

### Large-screen and foldable readiness (app side)

- Android: targetSdk 36 makes the app resizable / multi-window on ≥ 600 dp screens regardless of
  manifest locks; the manifest sets no orientation lock and handles configuration changes in the
  WebView, so folding/unfolding keeps game state. Play's adaptive Tier 3 ("fill the display without
  letterboxing") becomes mandatory in April 2027 (apps) / August 2027 (games) — epic #1152.
- iOS/iPadOS: `TARGETED_DEVICE_FAMILY = 1,2`, all four iPad orientations and no
  `UIRequiresFullScreen`, so iPad multitasking / Stage Manager work; the iPhone Duo inner display
  ignores orientation locks and gets a regular-width size class — the web layout already reflows to
  any width, and #1152 adds the regular-width layouts.

Generated images and release notes are gitignored and rebuilt on every release, so they never go
stale against the UI or changelog.

**On demand, without releasing:** Actions → **Store assets** → Run workflow (`store-assets.yml`,
optional `devices` / `scenes` filters) builds the full image set + release notes and attaches it as
the `tens-store-assets-<run>` artifact. No secrets, nothing uploaded to a store. You can also ask
Claude to run it (`store-release` skill).

`.github/workflows/store-release.yml` runs all of it:

> **Android is parked** (maintainer decision, 2026-12): the `android` job runs only while repository
> variable `STORE_ANDROID_ENABLED` is `true`. Until then it is skipped on tag pushes and dispatches
> (even with `platforms: both`/`android`), so a run succeeds when iOS succeeds. The job, Fastfile
> lanes and secrets checklist below stay ready — set the variable to turn Android on.

- **Tag push** `v*` (pushed by `release.yml` after the automatic `release/next` release PR merges) — when repository
  variable `STORE_AUTO_RELEASE` is `true`: Play **internal** track + **TestFlight**, listing included.
- **Successful CI after a push to `main`** — build the exact tested iOS commit and add it to **Tens Internal** as **TestFlight Internal Only**. This does not upload any website/listing metadata or add a build to Tens Public, and does not run Android.
- **Pre-1.0 is TestFlight only** (maintainer decision, 2026-12-03): nothing goes to the App Store before
  1.0. While `package.json`'s version is `0.x.y`, the iOS job uploads the build to TestFlight and skips
  the App Store-only steps (store images, release notes, App Store listing upload), on tag pushes and
  `testflight` dispatches alike. Only `ios_action: submit` keeps its `upload_listing` choice. The steps
  come back by themselves at `1.0.0`; App Store Connect setup below that only App Review needs (review
  contact, App Privacy, age rating) can wait until then.
- **Manual dispatch** — platforms, Play track (`internal`/`alpha` = closed/`beta` = open/`production`/
  `none`), status (`draft` until first publish), staged rollout fraction, iOS action (`testflight`/
  `submit`/`none`), listing on/off. Uploads the signed AAB as an artifact (not in promote mode).
- **Promote** a tested Play build: `play_promote_from` (`internal`/`alpha`/`beta`) + `play_track`
  (e.g. `production`) + `play_status` + optional `play_rollout` (a fraction in (0, 1], e.g. `0.2`)
  moves the dispatched checkout's version code — the same version the iOS job ships — and only if
  it is completed or rolling out on the source track (never a draft or halted build). No rebuild
  (Play rejects re-uploading a version code); with `upload_listing` on, the listing goes in the same
  Play edit as the promotion. A build shipped with a `TENS_VERSION_CODE` override can only be promoted
  from a local `fastlane android promote ... version_code:<code>` (the dispatch uses the checkout's code). The Play side of "ship it" is always a
  promotion, never a production upload of the same version.

Production promotion and App Review submission are deliberately manual dispatches. `ios_action: submit` with
`upload_listing` off submits the version already prepared in App Store Connect: it must exist and
match the checkout's version (it is never created or renumbered in that mode). Both jobs run in
the `store-release` GitHub environment: add required reviewers there (Settings → Environments) so
every store run waits for your approval, including internal snapshots, and optionally move the
store secrets into that environment. App Review submission only considers App Store-eligible builds.

## Internal TestFlight distribution after each main push

Under TestFlight → Internal Testing in App Store Connect, keep an internal group named exactly
**Tens Internal** with the intended team members. No extra GitHub variable is needed. Only a successful
CI run for a same-repository push to `main` can start the internal upload, not a pull request or
a failed CI run. A successful CI rerun may produce a new build of the same commit.

Internal, tagged, and manual uploads share the store release queue and wait for Apple to register
each allocated build number before moving to the next run. The internal path also waits for Apple
to process the build, verifies its Internal Only audience, and confirms group assignment. This uses
one signed macOS build per successful push and does not backfill previously merged commits.

## External TestFlight distribution for tagged releases

Fastlane creates the signed archive, then Xcode 27 exports it using the App Store Connect
method. Tagged and manual uploads pass that exact IPA to Fastlane and keep it as a workflow
artifact. Internal Only uses Xcode's native upload and never falls back to the IPA upload.

After creating the external group in App Store Connect and filling in its TestFlight beta review
contact and test information, set the GitHub Actions variable `TENS_TESTFLIGHT_EXTERNAL_GROUP` to
the group's exact name or ID. Leave it unset for upload-only behavior. With `STORE_AUTO_RELEASE=true`,
each release tag distributes the same version and build number just uploaded, including pre-1.0
releases. Workflow dispatches still only upload unless you separately run the external lane. This does
not submit the app for production App Review.

The distribution step waits up to 30 minutes for Apple to finish processing and requests TestFlight
App Review when needed. Apple's approval is separate. Notifications are off unless
`TENS_TESTFLIGHT_NOTIFY_EXTERNAL=true`; otherwise use **Notify Testers** in App Store Connect if
Apple leaves the build in **Ready to Test**. If the distribution step fails after upload, retry the
exact existing build without rebuilding or re-uploading:

```sh
TENS_TESTFLIGHT_EXTERNAL_GROUP='your group' bundle exec fastlane ios external_beta version:0.49.0 build_number:6
```

## What can never be automated (store policy / no API)

One-time, in the consoles — answers to copy are in `docs/STORE_LISTING.md`:

- Creating the developer accounts, identity/tax/banking verification, accepting agreements.
- Creating the app record (Play Console; App Store Connect → New App).
- **Play: the very first AAB must be uploaded by hand** (the API cannot create the first release).
  Run the workflow with `play_track: none` (uploads nothing, so it needs no Play credentials),
  download the `tens-android-store-release` artifact, drag `app-release.aab` into Internal testing.
  Play attaches listing edits to a release, so listing uploads also start working only after this.
- Play **foldable screenshots** (until fastlane supply supports them): upload
  `fastlane/play-foldable/` from the same artifact in Play Console → Store listing.
- Play **App content** forms: Data safety, Content rating (IARC), Target audience, Ads, Privacy
  policy, Account deletion URL, Government apps / Financial features / Health declarations.
- Apple **App Privacy** labels and **Age rating** questionnaire; App Review contact (name, phone, email).
- Play's **closed test with 12 testers for 14 days** (personal developer accounts created after
  Nov 2023) before production access is granted.
- The App Review / Play review decisions themselves.

After those, each later release is: merge the version-bump PR → (auto) internal + TestFlight →
dispatch `play_promote_from: internal` + `play_track: production` and `ios_action: submit` when happy.

## Supporter pack in store builds

The legacy Supporter unlock code is available in normal web play. The dummy checkout is available
only while Dev Mode is active in the separate dev build or local development. Store builds omit
both placeholder flows. The IAP feature flag controls real purchase actions. Sandbox checkout lives
in Settings → Tens Labs, Fund and Sponsor tips in Settings → About → Support TENS
(for permanent Full Stack owners when the respective products are available), and Settings → Purchases groups the Restore purchases action separately from game backups. Remove ads is offered only beside an eligible offline
reward video when real (not demo) ads are configured and the storefront offers the product. It is
not offered in ad-free beta builds. There is no generic Store screen. Fund uses the existing `tens_support_tip` ID (or its override),
and Sponsor uses `tens_sponsor_tip` (or `VITE_IAP_SPONSOR_TIP_ID`). Show the storefront’s localized prices, never hardcoded amounts. Both are consumable tips,
not unlocks. These identifiers do not create or publish native store products.

## Maintainer prerequisites (in order)

1. **Google Play Console** account (one-time USD 25), identity verified. An *organization* account
   (needs a D-U-N-S number) skips the 12-tester closed-test rule.
2. **Apple Developer Program** (USD 99/year); accept agreements in App Store Connect (Paid Apps +
   tax/banking only if IAP will ever be sold).
3. **Upload keystore** (`docs/RELEASE_ANDROID.md` step 2), backed up offline.
4. **Play service account**: Google Cloud console → create project → enable *Google Play Android
   Developer API* → IAM → service account → JSON key. Play Console → Users and permissions → invite
   the service-account email → app permissions: *Release to testing tracks*, *Release to production*,
   *Manage store presence*.
5. **App Store Connect API key**: Users and Access → Integrations → App Store Connect API → Team key.
   Keep the existing release key and record Key ID, Issuer ID and the Team ID. The API key handles
   build upload and TestFlight; the signing private key is separate.
6. Register the App ID `com.mohanpednekar.tens` and create the app in App Store Connect (SKU `tens`).
   Create a dedicated **Apple Distribution** certificate and an **App Store Connect** provisioning
   profile for this App ID using that certificate. Export the certificate together with its matching
   private key as a password-protected PKCS#12 (.p12). Back up the identity securely outside the repo.
   A manual App Store profile does not require registering a physical device.
   App names are globally unique on the App Store; the listing uses **"Tens: Idle Powers of Ten"**
   (`fastlane/metadata/*/name.txt`/`title.txt`).
7. Create the Play app (Game, Free) and accept Play App Signing.
8. Decide the feature flags for store builds (ads, IAP, cloud save). Default (none set) = no data
   collected at all; set repository *variables* below and update the privacy answers if any is on.
9. Add the GitHub secrets/variables below, run the workflow with `play_track: none`, upload the first
   AAB by hand, fill the console forms, then switch to automated runs.

### GitHub secrets (Settings → Secrets and variables → Actions → Secrets)

| Secret | Value |
|---|---|
| `ANDROID_UPLOAD_KEYSTORE_BASE64` | `base64 -w0 tens-upload.jks` (macOS: `base64 -i tens-upload.jks`) |
| `TENS_UPLOAD_STORE_PASSWORD`, `TENS_UPLOAD_KEY_PASSWORD` | keystore / key passwords |
| `TENS_UPLOAD_KEY_ALIAS` | e.g. `tens-upload` |
| `PLAY_SERVICE_ACCOUNT_JSON` | full JSON key file text |
| `ASC_KEY_ID`, `ASC_ISSUER_ID` | App Store Connect API key ids |
| `ASC_KEY_P8` | full `.p8` file text, including the BEGIN/END lines |
| `IOS_DISTRIBUTION_P12_BASE64` | Single-line Base64 of the Apple Distribution PKCS#12 |
| `IOS_DISTRIBUTION_P12_PASSWORD` | Password used to encrypt that PKCS#12 |
| `IOS_APP_STORE_PROFILE_BASE64` | Single-line Base64 of the matching App Store Connect profile |

Recommended: Settings → Environments → `store-release` (created on the first run) → Required
reviewers = you, and keep these secrets as environment secrets there.

### Signing rotation
Upload the three signing values to the protected `store-release` environment only. Do not send
the PKCS#12, private key, or password in chat, commit them, cache them, or publish them as artifacts.
The runner validates the profile's team, app ID, expiry and certificate fingerprint, imports the
identity into a temporary keychain, then deletes its files and restores the keychain search list.
The same identity is used for the archive and export. The profile is installed in both Xcode caches;
Fastlane sets the profile by name only on the App target's Release configuration, then restores
the local project file. Xcode may fetch that existing profile with the release API key if its
local profile index has not picked it up. The app remains manually signed. Never pass the profile as a global archive argument: Swift Package
resource targets do not support provisioning. Missing or invalid signing settings fail closed;
there is no automatic-signing fallback or per-build profile creation.

CI warns 30 days before the profile or certificate expires. Rotate by issuing a replacement CI
distribution certificate and matching profile, then updating the three environment secrets while no
iOS release is active. Do not revoke a working identity to test the replacement. Verify two distinct
fresh-runner automatic uploads are marked **Internal Only** and assigned to **Tens Internal**. Compare
the certificate inventory before and after both runs; neither run should create any Apple certificate.
Tagged releases still use the existing external TestFlight path, and uploads for the App Store remain
subject to the same existing release gates.

**Tens Internal** uses automatic distribution, so Apple adds each processed build to it a few minutes after processing. The lane does not try to add the build to a group with automatic distribution (App Store Connect refuses that with either "Cannot add internal group to a build" or a 404 on the build). It waits up to 10 min for the build to appear in the group and passes as soon as it does. If the group ever loses automatic distribution, the lane adds the build itself (up to 3 tries, 20 s apart) before the same wait.

### Internal iOS rewarded-ad QA

Passes of main produce **Internal Only** builds with Google's demo rewarded placement. The iOS
job forces demo unit selection, uses Google's demo app ID and suppresses the tracking prompt.
Tagged and manual TestFlight builds force ads off, even if the general repository flag is true.
Do not turn on production ads for this QA. On a TestFlight iPad/iPhone, confirm ordinary offline
progress remains available on skipping an ad, a no-fill, or when UMP does not permit ad requests;
finish a video and verify the bonus applies once to the matching offline session. Check Settings →
Legal for Ad privacy options when UMP requires it. Demo builds don't offer the Remove ads purchase.

### GitHub variables (same page → Variables)

| Variable | Value |
|---|---|
| `APPLE_TEAM_ID` | 10-character Team ID |
| `STORE_AUTO_RELEASE` | `true` to ship every version tag to internal + TestFlight |
| `STORE_ANDROID_ENABLED` | `true` to run the Android (Play) job; unset/anything else = Android parked, iOS only |
| `VITE_TENS_ADS_ENABLED`, `VITE_TENS_IAP_ENABLED`, `VITE_FIREBASE_*`, ad-unit / RevenueCat ids | optional features (`docs/RELEASE_ANDROID.md` "Optional features") |

## iOS build toolchain

Store archives and the iOS Simulator CI build use GitHub's standard `xcode-27` runner. CI logs the
selected Xcode and SDK and rejects SDKs older than 27 before building. This changes the SDK used to
build Tens, not its iOS 18 deployment target or which devices can install it.

## Running locally

```sh
bundle install                          # Ruby 3.3+; Gemfile pins fastlane
yarn store:assets                       # images → fastlane/… (PW_CHROMIUM_PATH as for e2e)
yarn store:notes                        # release notes for package.json's version
yarn android:aab && bundle exec fastlane android deploy track:internal metadata:true
bash scripts/with-ios-store-signing.sh bundle exec fastlane ios beta           # macOS + Xcode 27 (iOS SDK 27+)
bundle exec fastlane ios submit automatic_release:false
bundle exec fastlane android promote from:internal to:production rollout:0.2   # this checkout's version; or version_code:
bundle exec fastlane android metadata track:internal   # listing only; needs a release on that track
```

Credentials are read only from the environment (`PLAY_SERVICE_ACCOUNT_JSON`, `ASC_KEY_ID`,
`ASC_ISSUER_ID`, `ASC_KEY_P8`, `APPLE_TEAM_ID`, `TENS_UPLOAD_*`).

## Tooling choice

The Anthropic plugin directory (checked 2026-11) has store-screenshot and mobile-QA plugins, all
community-tier with no ratings or install counts: an Expo/React Native + Maestro pipeline (wrong
stack), a remote screenshot service (would send unreleased app captures to a third party), and
"privileged" emulator/inspection plugins (broad local access, v0.x). None beat the in-repo
Playwright pipeline on fit, security or reliability, so none is installed; the project instead
carries its own `store-release` skill and `store-compliance` agent. fastlane (MIT, maintained under
the Mobile Native Foundation, the de-facto standard for store uploads) is pinned via `Gemfile.lock`.

## Changing the assets

- Listing copy: edit the `.txt` files under `fastlane/metadata/` (limits: Play title 30, short
  description 80, full 4000; App Store name/subtitle 30, keywords 100, promotional text 170).
- Screenshot scenes/devices: `SCENES`/`DEVICES` in `scripts/store-assets/manifest.mjs`;
  `manifest.test.js` pins every size against the stores' rules. Seeds: `seeds.mjs` (bot play —
  never hand-set state). Iterate with `yarn store:assets --devices phone --only factory` — any
  filter writes a preview to `fastlane/preview/` (never uploaded); only a full run refreshes the
  upload folders, which it rebuilds from scratch.
- Feature graphic: `featureGraphicHtml` in the same file.

### TestFlight “What to Test”

Write concrete tester checks before merge under `### What to Test` in the changelog's
`[Unreleased]` block alongside the corresponding product entry. The release bump carries those
bullets into the tagged version but never cuts a release for tester notes alone. For a known
version, `fastlane/testflight/<version>.txt` can provide curated notes without adding them to the
GitHub Release or tag message. Both sources live in this repository, so keep them spoiler-safe.
The beta lanes read these files from the exact build checkout;
without curated notes, they use only player-facing entries in the matching changelog block.
Internal snapshots prefer checks and player-facing changes in `[Unreleased]`.
No AI service or runtime request is used to compose these notes.

The **Correct TestFlight build notes** workflow runs when `fastlane/testflight/backfill.json`
changes on main. It reads the specific iOS version and build number, then updates and verifies
the app's primary TestFlight localization. It does not build, upload, notify or redistribute.

## Optional iCloud backup (iOS only)

See [iCloud backup prerequisites and device QA](ICLOUD_BACKUP.md). Its default signing and
feature configuration are unchanged; do not enable it until the App ID, container, profiles,
and production schema are ready.
