# Store release (Google Play + App Store) — automated pipeline

How Tens gets from a merged version bump to both stores with as little manual work as the stores
allow. Manual build/signing detail lives in `docs/RELEASE_ANDROID.md` / `docs/RELEASE_IOS.md`;
privacy/rating answers in `docs/STORE_LISTING.md`.

## iOS Release Candidate and feature switches

`release-features.json` is the reviewable table: one row per optional capability,
one column each for Alpha, Beta, and Production. A named profile can restrict a
feature; it does not grant Apple entitlements or enable an unconfigured service.
An unset profile preserves the existing Alpha and public Beta pipelines. The
initial Production column holds back Sprints, Min It, Dark Web, iCloud, and
monetization. Factory Challenges remain part of the core upgrade progression, so
speed-upgrade rewards aren't orphaned. Saved progress and past unlocks are not erased.
When the native Production store is off, paid extras are withheld, not given
away. Display lists only the three standard styles. A saved paid style uses
the default appearance in this build without erasing the saved preference.
The existing web and TestFlight style policies are unchanged.

Only describe features available in the submitted build. Native Production
uses the reviewed [public changelog](store-drafts/premiere/player-release-notes.txt), not Alpha and
Beta history. For each update, review the in-game notes, listing copy,
preview, screenshots, and launch website placements together. Keep previews
of unavailable features out of premiere placements; an existing beta or web
album must not be presented as features of the App Store build.

For an App Store-eligible RC, use a reviewed shipping-version commit (1.0.0 or
newer) and manually run **Store release** with `platforms: ios`,
`ios_action: testflight`, `ios_release_profile: production`, and the reserved
`ios_app_store_version` in unpadded IST `YY.M.D` format. Check App Store Connect
versions and existing candidate reservations before running
`node scripts/bump-version.mjs --app-store-date-version --reserved-version=YY.M.D`
(repeat the argument for known versions; omit it if there are none). Reuse the
version for a rebuild of the same candidate. Do not change package SemVer. The
archive's app identifier, version and build number are checked before uploading.
The workflow only writes `build/ios/release-candidate.json` after Apple confirms
the exact upload is valid and App Store eligible; the receipt records its Apple
build resource ID, version, number, source commit, and feature-table revision.
On a failed or inconclusive Apple readback, check the existing upload before
retrying. This uploads
one regular build without uploading the listing, submitting review, or assigning
Alpha or Beta groups. In TestFlight, add that exact build only to **Release
Candidate**, with automatic distribution disabled. After signed device checks,
select the same version and build in App Store Connect and use manual release.
Do not use the legacy submit workflow to pick whichever build is latest.

The draft screenshot preflight in `scripts/store-assets/production-draft.mjs`
checks the verified build and manual draft, screenshot source and release
feature table, approved scene/file hashes, actual PNG decoding and required
iPhone/iPad dimensions. The iPad mini set is optional and uses its own slot.
Its readback check rejects partial, reordered, failed, or unapproved Apple
assets. The production RC workflow does not change or upload the listing.
The separate workflow below uses these checks; neither one can submit or
release a version. Visual review of actual gameplay and signed-device smoke
checks still matter.

### Stage approved iOS screenshots (draft only)

This separate workflow uses Apple's [App Asset Library](https://developer.apple.com/documentation/appstoreconnectapi/app-asset-library)
and [placement API](https://developer.apple.com/documentation/appstoreconnectapi/placing-assets-on-your-app-store-surfaces),
not the deprecated screenshot sets. It only adds approved images to the
matching TENS iOS English (U.S.) draft. It does not reorder, remove, overwrite,
submit, release, or edit listing text, release timing, or any other surface.

1. Run the upload-only RC workflow above and attach the same valid build to
   an existing App Store version in **Prepare for Submission** with **Manual**
   release. The RC receipt must include the verified Apple build resource ID.
   An older receipt missing that ID is not eligible for this workflow.
   Do not hand-edit it or substitute a build number: handle legacy assets
   manually, unless a separate trusted attestation can independently bind the
   archived upload, production checkout and immutable Apple build resource ID.
2. Prepare real native iOS captures of the production profile from the same
   source commit as the RC. Use a simulator or compatible physical device.
   Never mark a web capture or mockup as native. Inspect gameplay, legibility,
   and release scope; sizes are validated, not evidence of a native capture.
3. A trusted capture run at that same commit must attach
   `tens-approved-production-screenshots` with `manifest.json` and opaque PNGs
   at artifact root. Supply `iphoneLarge` (1320×2868 portrait) or the
   supported `iphoneFaceIdLarge` fallback (1284×2778 portrait), plus `ipad13`
   (2752×2064 landscape). Optional sets: `iphone63` (1206×2622 portrait) and
   `ipadMini` (2266×1488 landscape). Optional sets cannot substitute for the
   required display coverage. These are the native sizes this pipeline supports
   from [Apple's screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/).
   Each selected slot has `foundry`, `factory`, and `progress` scenes in the
   desired order. Name each file as `<slot>-<scene>.png`, and add the file's
   SHA-256 under `sha256` in its manifest row. Example abbreviated manifest
   (replace placeholders; include all required scene rows):
   ```json
   {
     "profile": "production",
     "capture": "ios-native",
     "locale": "en-US",
     "appStoreVersion": "26.12.16",
     "buildNumber": "211",
     "appleBuildId": "<from RC receipt>",
     "sourceSha": "<from RC receipt>",
     "featureTableBlob": "<from RC receipt>",
     "placementGroups": {
       "iphoneLarge": "<Apple group accepting 1320x2868>",
       "ipad13": "<Apple group accepting 2752x2064>"
     },
     "images": [
       { "slot": "iphoneLarge", "scene": "foundry", "feature": "foundry",
         "filename": "iphoneLarge-foundry.png", "sha256": "<approved SHA-256>" }
     ]
   }
   ```
   Map the `progress` scene to feature `achievements`; other feature names match
   their scene. For mini, provide its own Apple group, not the 13-inch group.
   Use Apple's [reference data](https://developer.apple.com/documentation/appstoreconnectapi/discovering-asset-specifications)
   to choose the exact groups. The workflow revalidates their device family,
   dimensions, formats and capacity against Apple before any write. CI asset
   collection/capture is separate; this workflow consumes an already prepared,
   manually reviewed artifact. It does not make or simulate approved captures.
4. On the repository's `main`, the owner dispatches **Stage approved iOS
   screenshots** with the successful release run, successful capture run, raw
   `manifest.json` SHA-256 (e.g. `shasum -a 256 manifest.json`), version, build,
   and mode. Use **plan** to list intended placements without writing;
   **apply** is explicit permission to stage that exact manifest. The workflow
   uses the existing `store-release` environment and requires the ASC key to have
   Asset Library access. It never accepts API credentials as workflow inputs.

Absent or unrelated placement groups, a draft/build change, a full group,
duplicate reservations, failed processing, or inconsistent readback stops the
run. For interrupted requests, rerun only the exact approved manifest so it
can re-read digest-named reservations and existing placements before creating
anything. Apple’s new API does not return a source checksum; screenshots are
locally hashed, their digest is bound to the reservation reference, and the
readback verifies identity, processed spec/size and placement order. This is not
a claim that the transformed CDN image has the same binary hash. Apple’s
placement API is not transactional; inspect a partial run’s staged screenshots
before retrying. A terminal failed reservation or a full slot requires a
separate decision. The workflow will not delete, replace, reorder, or retry
through a broader publish lane. The report artifact names the verified draft and
placements; it never contains credentials or the pre-signed transfer URLs.

For a feature wave, review the Beta switch first, test it, then change only that
feature in the Production column for the next candidate. Rebuild and retest when
switches change. Do not use remote switches to introduce an unreviewed feature.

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
| App Store | iPhone large Dynamic Island (or large Face ID fallback) | 1320×2868 or 1284×2778 | required; 1206×2622 medium is supplemental |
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

- **Tag push** `v*` — when `STORE_AUTO_RELEASE=true`, release to the Play **internal** track
  with listing updates if Android is enabled. Tags do not upload iOS.
- **Automatic iOS** — **Tens Internal** after every successful CI run on a same-repository push
  to main (`workflow_run`), for that exact SHA; a run that starts after main has moved on skips,
  because the newer push uploads instead. (The hourly IST schedule from #1541 was dropped on
  2026-12-11: GitHub started no hourly run for hours.) **Tens Public** nightly at **00:07 UTC**,
  with three retries at 01:07, 02:07 and 03:07 UTC (one `7 0-3 * * *` cron, off the busy :00/:30
  marks). A retry does nothing once that UTC day's upload went through; it claims the day again
  only while the day's claim never uploaded (so if 00:07 found nothing new, a later slot can still
  upload a newly green SHA, and a build Apple rejects is retried at the next slot). Each channel independently skips an unchanged main
  commit and requires successful same-repository push CI for the exact latest main SHA.
  Automatic runs only upload/distribute TestFlight, never App Store listing or production
  App Review, even after 1.0.
- **Pre-1.0 manual TestFlight** skips App Store listing, images and release notes; an explicit
  `ios_action: submit` keeps its existing review behavior and listing choice.
- **Manual dispatch** — platforms, Play track (`internal`/`alpha` = closed/`beta` = open/`production`/
  `none`), status (`draft` until first publish), staged rollout fraction, iOS action (`testflight`/
  `public_testflight`/`submit`/`none`), listing on/off. Uploads the signed AAB as an artifact (not in promote mode).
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

## Automatic TestFlight distribution

Keep an internal group named exactly **Tens Internal**. Set `TENS_TESTFLIGHT_EXTERNAL_GROUP`
to the exact name or ID of the **Tens Public** external group, with TestFlight review contact
and beta testing information configured in App Store Connect. The Linux preflight verifies
the intended group's audience and existence before any signed macOS archive. Missing or
ambiguous groups fail closed. Apple still controls external beta review/availability and can
delay availability; `TENS_TESTFLIGHT_NOTIFY_EXTERNAL=true` opts in to tester notifications.

GitHub can delay or drop a schedule; these times are release check slots, not promises that
binaries appear at the minute. Nightly queue entries are discarded after 06:00 UTC. No missed
nights are backfilled. For the public lane, a latest main SHA still awaiting CI, failed CI, or
main advancing during the check waits for a later slot. Normal workflow re-runs never give an
automatic run another upload attempt (the nightly retries are separate cron firings). Ordinary
manual dispatch remains an exceptional upload-only TestFlight route unless distribution is
separately requested.

If all scheduled slots are missed, open **Actions → Store release → Run workflow**, select
**main**, and choose **ios_action: public_testflight**. This choice runs only the external iOS
TestFlight lane, ignoring Android and listing inputs. It uses the same UTC-day claim as cron,
requires the selected main commit to still be the latest and CI-green for a new upload, and
retries distribution without re-uploading if Apple already received the build. A manual
fallback can start any time that UTC day; queued uploads do not start once that day expires.
After a successful upload, neither cron nor the fallback can upload another one that day.
Use a fresh dispatch rather than GitHub's "Re-run jobs". This does not submit to the App Store.

Linux preflight, signed iOS upload and Linux distribution use the same serialized
`store-release` workflow/environment. If environment approvals are enabled they still apply
and waiting can delay a run. A durable, secret-free state file on each bot-only
`automation/testflight-internal` / `automation/testflight-external` branch records the claimed
period, exact upload intent and last Apple-confirmed SHA. These branches are **not** release
tags; do not delete them or merge them into main. They initialize on first eligible automatic
upload. Private signing keys/passwords never go into the ledger. GitHub's ordinary workflow
token must be allowed to write these two branches; it never writes main, release tags or
workflow files. An internal push run's claimed period is its own creation time, so a run that
waited behind a newer one is skipped as already claimed. If an internal build uploaded but
never reached Tens Internal, the next green push uploads its own build instead of retrying that
distribution (the public lane still retries distribution of the exact build).

Internal Only still uses Xcode's native upload; public beta exports and uploads the exact IPA.
Before any transport, Fastlane reserves the exact source SHA, marketing version and build
number in the ledger, along with its workflow run ID and reservation time. Failed builds
are eligible at the next slot even if main has not changed. If Apple lists a reserved build,
resume processing or delivery with that exact build instead of uploading again. If there
is no build, verify the original workflow attempt finished unsuccessfully and allow at least
15 minutes after its terminal GitHub update (or the reservation time if later) for Apple to register the upload. Both the Apple Builds and Build Uploads APIs
must then confirm no successful or pending upload for the reserved number before another
archive may start. API failures or ambiguous results leave the reservation in place; the
next slot rechecks it. Older reservations without run metadata require operator proof
before manually clearing only `pending`. Never reset the claimed period, allocator floor
or last good upload. A new attempt uses a new, higher build number, even after Apple rejects
an earlier one.

After an upload, distribution (including processing, notes and group assignment) can retry
that already uploaded build without a new signed archive. A public success means the
beta distribution request completed and App Store Connect lists the exact valid build in the
intended external group. It does not mean Apple finished beta review or testers can install it yet. To repair
an exact upload manually, check out that SHA and run the appropriate lane with its exact version and build number.

Internal Only (Alpha) archives use unpadded IST `YY.M.D` from the claimed cadence slot, or the
current IST date for a manual archive. Builds on the same day share the version and use the existing
increasing build number. TestFlight notes still use the checkout's package SemVer to find the
changelog. Public beta and the separately reserved App Store Release Candidate do not change:

```sh
bundle exec fastlane ios internal_beta version:26.12.17 build_number:218
TENS_TESTFLIGHT_EXTERNAL_GROUP='your group' bundle exec fastlane ios external_beta version:0.49.0 build_number:6 snapshot:true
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

After those, each later release is: merge the version-bump PR → (auto) Play internal, if enabled →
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
| `IOS_WATCH_APP_STORE_PROFILE_BASE64` | Optional. Single-line Base64 of the App Store profile for `com.mohanpednekar.tens.watchkitapp`, made with the same distribution certificate. When it's set, internal-only TestFlight archives embed the Apple Watch app; external TestFlight and production archives always leave it out (docs/NATIVE_APPS_REFERENCE.md "Apple Watch — Min It"). |
| `SENTRY_AUTH_TOKEN` | Optional. Sentry organization auth token for source map upload (Sentry → Settings → Organization → Auth Tokens → Create New Token, org `mohan-pednekar`; it has the `org:ci` scope). Add it as a **repository** secret, unlike the others: `deploy.yml` runs outside the `store-release` environment and can't read environment secrets. |

Recommended: Settings → Environments → `store-release` (created on the first run) → Required
reviewers = you, and keep these secrets (except `SENTRY_AUTH_TOKEN`) as environment secrets there.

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
Nightly releases use the separate external TestFlight path, and uploads for the App Store remain
subject to the same existing release gates.

**Tens Internal** uses automatic distribution, so Apple adds each processed build to it a few minutes after processing. The lane does not try to add the build to a group with automatic distribution (App Store Connect refuses that with either "Cannot add internal group to a build" or a 404 on the build). It waits for the build to appear in the group and passes as soon as it does. Apple's auto-add often takes longer than 10 min and sometimes longer than 25 min (builds 223 to 228 on 2026-12-17), so the distribute job waits until 55 min after `internal_beta` started (counting the processing wait and the notes), which leaves room inside the job's 65 min limit. The manual upload path still waits 25 min. If the wait runs out, the error names the newest build that Tens Internal does list. If the group ever loses automatic distribution, the lane adds the build itself (up to 3 tries, 20 s apart) before the same wait.

### Internal iOS rewarded-ad QA

Passes of main produce **Internal Only** builds with Google's demo rewarded placement. The iOS
job forces demo unit selection, uses Google's demo app ID and suppresses the tracking prompt.
Nightly external and manual TestFlight builds force ads off, even if the general repository flag is true.
Do not turn on production ads for this QA. On a TestFlight iPad/iPhone, confirm ordinary offline
progress remains available on skipping an ad, a no-fill, or when UMP does not permit ad requests;
finish a video and verify the bonus applies once to the matching offline session. Check Settings →
Legal for Ad privacy options when UMP requires it. Demo builds don't offer the Remove ads purchase.

### GitHub variables (same page → Variables)

| Variable | Value |
|---|---|
| `APPLE_TEAM_ID` | 10-character Team ID |
| `STORE_AUTO_RELEASE` | `true` to ship each version tag to Play internal when Android is enabled |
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
Internal snapshots prefer checks and player-facing changes in `[Unreleased]`. Nightly public snapshots
prefer curated, public-safe `[Unreleased]` checks and otherwise use the exact version notes.
Manual builds and backfills still read their version notes.
No AI service or runtime request is used to compose these notes.

The **Correct TestFlight build notes** workflow runs when `fastlane/testflight/backfill.json`
changes on main. It reads the specific iOS version and build number, then updates and verifies
the app's primary TestFlight localization. It does not build, upload, notify or redistribute.

## Optional iCloud backup (iOS only)

See [iCloud backup prerequisites and device QA](ICLOUD_BACKUP.md). Its default signing and
feature configuration are unchanged; do not enable it until the App ID, container, profiles,
and production schema are ready.

## Launch tracks, version numbers, and production hotfixes

### Three tracks, one codebase

| Track | Who gets it | What goes in it |
| --- | --- | --- |
| Alpha | Internal TestFlight (Tens Internal) | CI-green main builds, including unfinished work and internal tools. |
| Beta | External TestFlight (Tens Public) | Deliberate builds for public testing. Keep Dev Mode out; test one upcoming feature at a time. |
| Production | iPhone and iPad App Store | The core game for the Grand Premiere. After that, ship one new feature per tested update. |

Keep a single feature table with Alpha, Beta and Production columns. Editing a
Beta switch must not change Production. Treat those switches as build inputs
from a reviewed commit, not live dashboard switches. Existing player progress
must survive when a feature is held back. Browser distribution is separate
from Apple's groups; Android is not part of the first public release.

### Release Candidate is a test group, not a fourth track

The private **Release Candidate** group exists in App Store Connect with
automatic distribution off. Give it an ordinary, App Store-eligible upload
built with the Production feature switches. Never mark that upload
**Internal Only**. Select the exact version and build on an iPhone and iPad.
On devices that also receive Alpha, turn off TestFlight auto-updates for TENS
during RC testing so a newer Alpha build cannot replace it.

Test a fresh install and a beta-to-RC upgrade with a disposable save. Verify
the core progression through first Purge, persistence and offline progress,
and that held-back features have no entry points. Submit the exact signed
build that passed. If anything changes, upload and retest a new build.
Keep **Manually release this version** in App Store Connect. Players can
still receive the released version automatically if App Updates is enabled
on their device.

### Ongoing production candidates

Check for a release-worthy change up to three times a week. Only stage a new
candidate for meaningful changes to the approved Production scope; a quiet
week can have zero builds. Use the reviewed, upload-only Production lane and
record the exact version/build. Do not promote Alpha or Beta, replace a
candidate already under review, submit for App Review, or release the app.
Once the candidate is processed and passes the agreed device and listing
checks, notify the owner that the editable draft is ready to submit.

### One release identity, two version numbers

- **Git and engineering:** keep SemVer in the package, changelog and Git
  release tags. For example, `v1.0.0` is the first public release;
  `v1.0.1` could be its first hotfix.
- **App Store:** use the unpadded calendar format `YY.M.D`. Start with the
  current date in **Asia/Kolkata**, for example `26.12.16`. If that version
  is already reserved or used, advance by a real calendar day until the
  version is unused and higher than the most recent App Store version.
  At month or year end, roll into the next calendar month or year.
  Use `27.1.5`, not `27.01.05`.
- **Build number:** keep it separate. A rebuilt RC for the same intended
  release keeps its App Store version and gets a new build number. Record
  which exact build passed; don't submit “the latest” by guesswork.
- **Announcement:** “TENS 1.0: Grand Premiere” is the launch name. The App
  Store listing and support use the actual calendar version and build.

For each candidate, record the Git SemVer, App Store version, signed build
number, full source commit, and exact Production feature-table revision.
Record the final approval and release against that same identity. Example:
Git `v1.0.0` → App Store `26.12.16` → build `NNN`, pinned to the source
commit and Production switches. The date example is not a reservation.

**Implementation status:** [the production workflow PR](https://github.com/mohanpednekar/tens/pull/1685)
(merged) added the separate iOS marketing-version input and the receipt written
after Apple processes the build; see the Release Candidate steps near the top of
this file. The lane only accepts a shipping version of 1.0.0 or newer, so it
cannot produce a candidate until the package is at 1.0.0. Do not rename an
existing App Store draft or push a release tag as a side effect of this policy.

### Production hotfix

1. Branch from the exact source commit of the build that is live, not from
   current `main` or the newest Beta. Keep its Production feature switches
   unchanged so the hotfix does not introduce unfinished features.
2. Fix and test the isolated patch. Bump Git SemVer (for example,
   `v1.0.0` → `v1.0.1`) and allocate the next eligible App Store date
   version and build number.
3. Verify the exact signed hotfix in Release Candidate, submit that build
   for App Review, and release it manually once approved.
4. Apply the same bug fix forward to `main` and any active Beta release
   branch that needs it. Do not merge feature work back into the hotfix.

[Apple: version number](https://developer.apple.com/help/glossary/version-number/) ·
[Apple: testing and submitting the same build](https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases/) ·
[Apple: manual release](https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/select-an-app-store-version-release-option/)

## Asset review before App Review and the premiere

Asset review is a separate sign-off from CI or App Review approval. Only feature what is available on the platform and build being promoted. Keep held-back features out of the App Store listing, in-app release notes, and premiere placement on the website until they are live. Lock the
Production switches, then approve the build and the assets together. Review
a named set, pinned to the same source commit and Production profile as the
signed RC, without overwriting the published store listing or public website.

### Review the generated pack, not each capture step

Generate a private review pack from the Production profile: ordered iPhone
and landscape iPad contact sheets, original screenshots at full size, draft
listing copy, and a manifest identifying the source build or commit,
feature-table revision, device class, resolution and locale. Include an
App Store preview only if we choose to make one. Automated checks should flag
invalid dimensions and missing slots; the owner reviews the visuals and copy
and can send individual assets back for recapture. The pipeline may upload to
an editable App Store Connect draft, without submitting or releasing it. Do
not overwrite manual changes; if a revised pack is needed after manual edits,
review what will be replaced before uploading again. Verify Apple's processed
preview, and submit only after the owner explicitly approves the exact draft.

### Promo media lives on the website

Do not bundle, stream, or embed promotional trailers, teasers, feature ads,
or a media gallery in the app. Use a single **TENS Website** link in About,
opening `https://tens.mohanpednekar.com/` in the system browser. Verify that
it opens the landing page, not the web game or a video host. This does not
change in-game art, audio, the app icon or splash. Screenshots and any
approved preview for the App Store listing are separate from the app.

| Set | Check |
| --- | --- |
| App Store gameplay screenshots | Real current gameplay only. Capture Foundry/storage, a fully populated Factory, and the first Purge or another core milestone. Keep titles and controls legible. Check the required Dynamic Island iPhone and 13-inch iPad slots. Use landscape for iPad with enough genuine progress to fill the screen; iPad mini images are useful for the website but do not replace the required 13-inch set. |
| Icon and identity | Inspect the archive's icon and the startup splash on the candidate (including supported appearances). Check the same TENS glass-bar mark and name across listing, site, and social creative. |
| Listing and App Preview | Match the RC's actual features, supported devices and disclosures. If we upload an App Store preview, make a separate cut from real in-app footage. Don't reuse a cinematic trailer with unreleased modes or an obsolete TestFlight end card as the App Preview. |
| Website, trailer and announcements | The premiere cut and landing-page headline show the core game only. Keep old teasers and later feature clips out of launch placements if they imply those features are included. Verify crop, legibility, audio/licensing and final links. Swap the primary iOS CTA and publish the public announcement only after the App Store download works. |

Review in this order: **build and scope → device capture and copy → upload
to the editable draft → verify the processed storefront preview → edit as
needed → final sign-off → submit**. For each approved asset record filename, device/resolution, build
or capture source, and where it will be used; note whether it is a native
capture or browser evidence. Re-review any asset affected by a new RC, changed
feature switch, or visible bug fix. For a production hotfix with no visual or
scope changes, verify that the existing set still matches rather than
regenerating it automatically.

**Known gaps to fix before sign-off:** the current iOS listing copy mentions
Sprints, and the store generator's required 13-inch iPad preset is portrait.
The premiere needs core-only listing copy and a reviewed landscape iPad set.
A browser gallery, existing trailers, and previous TestFlight uploads do not
count as approval of the 1.0 listing.

[Apple: screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/) ·
[Apple: App Preview specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications/) ·
[Apple: accurate metadata and real gameplay](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata)
