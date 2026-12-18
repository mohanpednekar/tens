# Store listing drafts

Drafts for Google Play and the App Store, based on what the app actually collects (see
`public/privacy.html`). Answers are given per feature set (no optional features; cloud save on) and the changes needed when `VITE_TENS_ADS_ENABLED` / `VITE_TENS_IAP_ENABLED` are turned on.
Re-check every answer whenever a flag or SDK changes.

## Listing text

The listing copy lives in `fastlane/metadata/` (Play: `android/en-US/*.txt`; App Store:
`ios/en-US/*.txt`, categories and review notes under `ios/`) and is uploaded by fastlane — see
`docs/STORE_RELEASE.md`. Edit it there; for a manual console entry, copy the same files.
Support URL https://tens.mohanpednekar.com/support · Marketing URL
https://tens.mohanpednekar.com/ · Privacy policy https://tens.mohanpednekar.com/privacy ·
Account deletion URL (Play) https://tens.mohanpednekar.com/privacy#delete-account ·
Play category Games → Simulation, tags Idle, Incremental, Casual, Offline.

## Content rating (Play IARC questionnaire / App Store age rating)

| Question | Answer |
|---|---|
| Category | Game |
| Violence, blood, gore | No |
| Sexual content, nudity | No |
| Profanity / crude humour | No |
| Fear / horror | No |
| Controlled substances (drugs, alcohol, tobacco) | No |
| Gambling: simulated gambling, real-money gambling, loot boxes | No (no random paid rewards) |
| User-generated content / users can interact or communicate | No |
| Shares user location | No |
| Digital purchases | No by default; **Yes** when IAP is enabled (remove ads, tip) |
| Ads | No by default; **Yes** when ads are enabled (opt-in rewarded video: 100%-speed offline progress) |
| Unrestricted web access | No (policy links open in the system browser) |
| Medical / treatment info | No |

Expected result: IARC **Everyone / PEGI 3**; App Store **4+**.
Target audience (Play): 13+ (not designed for children; avoids the Families policy requirements on
ad SDKs). Answer "No" to "Could the app unintentionally appeal to children?" only if the store
assets stay neutral; otherwise reconsider before enabling ads.

## Google Play — Data safety

### No optional features (no Firebase config, ads and IAP off)

The binary makes no network requests that carry user data: **"Does your app collect or share any of
the required user data types?" → No.** Apple App Privacy: **Data Not Collected**. Everything below
applies only once the matching feature is configured.

The Hackathon's time check (once per session while the Hackathon is available or joined, and every Hackathon start; `services/timeSync`, privacy policy §6) sends an uncached HEAD
request to the game's own GitHub Pages site and reads only its `Date` header. It carries no game or account data,
and the app collects nothing from it. The IP address reaches GitHub as for any web request, so the answer above
stays the same. Re-check this with the `store-compliance` agent before the Hackathon ships.

### Cloud save on (Firebase config set; ads and IAP off)

- **Does your app collect or share any of the required user data types?** Yes
- **Is all of the user data collected by your app encrypted in transit?** Yes (HTTPS only)
- **Do you provide a way for users to request that their data is deleted?** Yes — in-app
  (Settings → Cloud backup → Delete account and data) and via the web URL above.

| Data type | Collected | Shared | Optional? | Purposes |
|---|---|---|---|---|
| Personal info → Email address | Yes | No | Optional (only with a cloud save account) | App functionality, Account management |
| Personal info → User IDs | Yes | No | Optional | App functionality, Account management |
| App activity → Other user-generated content *(game save)* | Yes | No | Optional | App functionality |

Not collected: location, financial info, contacts, messages, photos/videos, audio, files, calendar,
health, web history, device or other IDs, app interactions, crash logs, diagnostics.
Firebase Authentication also processes IP addresses for sign-in security — check Firebase's
"Privacy and security → Data disclosure" page when filling in the form and declare anything it
lists for Authentication and Firestore.

### When error reporting is on (`VITE_SENTRY_DSN` set)

Sentry receives crash and error reports (stack trace, app version, browser/OS and device model, language and
time zone, the page URL and referrer (query strings stripped) and recent breadcrumbs: taps, navigation, network
requests and console messages; no IP address, cookies or URL query strings — `dataCollection` in
`services/errorReporting/sentryAdapter.js`) plus an anonymous random per-install ID
(`getOrCreatePlayerId` in `services/errorReporting/index.js`). Add **App info and performance →
Crash logs** and **→ Diagnostics**, and **Device or other IDs → Device or other IDs** (Collected: Yes,
Shared: No, purpose App functionality / Analytics) on Play, and **Diagnostics → Crash Data** and
**Identifiers → User ID** (an app-assigned ID, as for RevenueCat's app user ID below; not linked to the
user, no tracking, purpose App Functionality) on Apple.
`public/privacy.html` §5 already describes these reports; keep it in step with `dataCollection`.

### When ads are enabled (AdMob, per Google's AdMob Data safety guidance)

Add:

| Data type | Collected | Shared | Optional? | Purposes |
|---|---|---|---|---|
| Location → Approximate location *(from IP)* | Yes | Yes | No | Advertising or marketing, Fraud prevention |
| App activity → App interactions | Yes | Yes | No | Advertising or marketing, Analytics |
| App info and performance → Diagnostics | Yes | Yes | No | Advertising or marketing, Analytics |
| Device or other IDs → Device or other IDs *(advertising ID)* | Yes | Yes | No | Advertising or marketing, Fraud prevention |

Also: **App content → Ads → "Yes, my app contains ads"**, and the **Advertising ID** declaration
(uses AD_ID: Yes, purpose: Advertising or marketing).

### When IAP is enabled (Google Play Billing + RevenueCat)

Add:

| Data type | Collected | Shared | Optional? | Purposes |
|---|---|---|---|---|
| Financial info → Purchase history | Yes | No *(RevenueCat acts as a service provider)* | Optional | App functionality |
| Device or other IDs *(RevenueCat anonymous app user id)* | Yes | No | Optional | App functionality |

Payment details are handled by Google Play and never reach the app.

## Apple — App Privacy ("nutrition label")

### Cloud save on

**Data Linked to You** (purpose: App Functionality; not used for tracking):
- Contact Info → **Email Address**
- Identifiers → **User ID**
- User Content → **Gameplay Content** (the cloud save)

**Data Used to Track You:** none. **Data Not Linked to You:** none.

### When ads are enabled

Add, per Google's AdMob App Store guidance:
- **Data Used to Track You:** Identifiers → Device ID (IDFA, only if the user allows tracking);
  Usage Data → Advertising Data; Location → Coarse Location
- **Data Linked to You / Not Linked:** Usage Data → Product Interaction, Advertising Data;
  Diagnostics → Performance Data, Crash Data; Location → Coarse Location
  (purposes: Third-Party Advertising, Analytics)

### When IAP is enabled

Add: Purchases → **Purchase History** (Linked to You, App Functionality). RevenueCat's app user id
is covered by Identifiers → User ID.

## Store assets

All images are generated by `yarn store:assets` (device table: `docs/STORE_RELEASE.md` "Devices
covered") — Play icon and feature graphic, Play phone/tablet/foldable sets, App Store iPhone 6.3"/
6.9"/6.5", iPhone Duo and iPad 13" sets. The App Store icon ships inside the build
(`ios/App/App/AppIcon.icon`, a layered Icon Composer package compiled by Xcode). Not generated: an optional
app preview / promo video.
