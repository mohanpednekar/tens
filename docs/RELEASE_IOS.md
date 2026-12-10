# iOS release (App Store)

The iOS app is the same Capacitor 8 project (`ios/App`, Swift Package Manager — no CocoaPods).
Bundle id `com.mohanpednekar.tens`, display name **Tens**, deployment target iOS 18.0,
`MARKETING_VERSION` mirrors `package.json` (bump it with each release), build number =
`CURRENT_PROJECT_VERSION`.

**Building requires macOS with Xcode 16+.** Without a Mac, use a cloud build service — e.g.
Ionic Appflow, Codemagic, Bitrise or a GitHub Actions `macos-latest` runner with your signing
certificate and provisioning profile stored as secrets (`mobile-build.yml` already builds the
unsigned Simulator app on `macos-latest`).

## One-time setup

1. Enroll in the **Apple Developer Program** (USD 99/year) and accept the agreements in App Store
   Connect (**Paid Apps** agreement + banking/tax are required before any IAP can be sold).
2. **Certificates, Identifiers & Profiles**: register the App ID `com.mohanpednekar.tens`
   (enable *In-App Purchase* if IAP will be used).
   Register **at least one device** too (Devices → +, your iPhone's UDID) — automatic signing
   needs a development profile to archive, even for App Store builds (docs/STORE_RELEASE.md).
3. **App Store Connect → My Apps → +**: new iOS app, bundle id above, SKU `tens`, primary language.
4. In Xcode (`yarn cap:ios` opens it): target **App → Signing & Capabilities** → select your Team,
   keep *Automatically manage signing*. Add the *In-App Purchase* capability when IAP is enabled.

## Prepare the project

```sh
yarn install --frozen-lockfile
yarn cap:ios          # build:capacitor → cap sync ios → configure Info.plist → open Xcode
```

`scripts/configure-ios-plist.mjs` (`yarn ios:configure`) manages the ad keys in `Info.plist`:

- `GADApplicationIdentifier` — always present (Google's sample id unless `TENS_ADMOB_APP_ID_IOS`
  is set; **demo-ads-only builds (`VITE_TENS_DEMO_ADS_ONLY=true`) always use Google's sample id**).
- `NSUserTrackingUsageDescription` and `SKAdNetworkItems` — **only when `VITE_TENS_ADS_ENABLED=true`
  and not demo-ads-only**. The app then runs Google's UMP consent flow first; once UMP allows ad
  requests it asks for App Tracking Transparency (when still undetermined) before initializing the
  ad SDK. With ads off, or in demo-only builds, neither key exists and ATT is never requested.
  The env→options mapping is the pure `resolveOptionsFromEnv` (tested).

`ITSAppUsesNonExemptEncryption = false` is set (the app only uses HTTPS), so no export-compliance
question appears for each build.

Optional features use the same environment variables as Android (docs/RELEASE_ANDROID.md), with
iOS keys: `VITE_ADMOB_REWARDED_ID_IOS`, `TENS_ADMOB_APP_ID_IOS`, `VITE_REVENUECAT_API_KEY_IOS`
(`appl_…`). Export them in the shell before `yarn cap:ios` so `cap sync` links the matching SDKs.

## TestFlight

> Automated path: `.github/workflows/store-release.yml` / `bundle exec fastlane` (`docs/STORE_RELEASE.md`). The manual steps below remain the fallback and cover the one-time first upload.

1. Xcode → select **Any iOS Device (arm64)** → **Product → Archive**.
2. Organizer → **Distribute App → App Store Connect → Upload** (automatic signing).
   CLI alternative on a Mac/CI:
   ```sh
   xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release \
     -archivePath build/Tens.xcarchive archive
   xcodebuild -exportArchive -archivePath build/Tens.xcarchive \
     -exportOptionsPlist ExportOptions.plist -exportPath build/   # method: app-store-connect
   xcrun altool --upload-app -f build/App.ipa -t ios --apiKey <KEY_ID> --apiIssuer <ISSUER_ID>
   ```
3. App Store Connect → **TestFlight**: the build appears after processing (~15–30 min). Internal
   testers (up to 100 team members) can install immediately; external testers need a short Beta
   App Review.

## App Store submission

1. App Store Connect → the app → **iOS App → 1.0 Prepare for Submission**: screenshots (6.9" and
   6.5" iPhone; 13" iPad if iPad stays supported), description/keywords/support URL
   (docs/STORE_LISTING.md), Privacy Policy URL `https://tens.mohanpednekar.com/privacy`.
2. **App Privacy** → answer the nutrition-label questions (docs/STORE_LISTING.md).
3. **Age rating** questionnaire (docs/STORE_LISTING.md).
4. If IAP is on: create the products (`tens_remove_ads` and `tens_sandbox` Non-Consumable,
   `tens_support_tip` Consumable) under **Monetization → In-App Purchases**, attach them to the version, and add a
   review screenshot for each. Attach `tens_sandbox` to the RevenueCat `sandbox` entitlement.
   Paid theme styles: one Non-Consumable per style except Tens, Classic and High Contrast, id
   `tens_theme_<style>` (`PAID_THEME_STYLES` in `src/services/config.js`), and the All themes
   Non-Consumable `tens_theme_all`. Add each to the RevenueCat App Store app as a product; no entitlement
   or offering is needed. These must exist before TestFlight testers can buy. The
   `asc-iap-products.yml` workflow (docs/AUTOMATION.md) creates the styles it is given, with their review
   screenshot; its default list is the eight styles from PR 1466 plus `tens_theme_all`.
5. Select the build, add review notes (no login required; cloud save is optional — provide a demo
   account if it is enabled), **Submit for Review**.

Guideline notes: account deletion is available in-app (Settings → Cloud backup → Delete account and
data, guideline 5.1.1(v)); sign-in is email/password only, so Sign in with Apple is not required
(4.8); purchases include a Restore button (3.1.1).
