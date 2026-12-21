# Dark Web access

Dark Web remains hidden without a local session decision from a supported platform.
On iOS the optional, neutral **Settings → Share age range** action requests Apple's
age band at 18. Only a **confirmed** declaration with a lower bound of at least 18
passes. No range, age, Apple Account identifier or date of birth leaves the native
bridge, enters saves, or gets sent to analytics. The browser and Android remain
closed unless an approved provider is integrated. Denied and unknown users still
earn ordinary achievements; no progress is deleted.

## Next-release signing gate

Production Dark Web stays off until the Apple **Declared Age Range** capability and
`com.apple.developer.declared-age-range` entitlement are present in the signed app
and the corresponding provisioning profile. Verify the capability is added alongside,
not in place of, existing entitlements. The bridge requires iOS/iPadOS 26.2 or later; on 26.2–26.4 accept only
Apple's payment- or government-ID-confirmed provenance, and on 26.5+ accept its
equivalent unified confirmed value. This does not change the overall app minimum.
Do not change or resubmit the existing premiere build when refreshing this capability.
For a new candidate, enable the capability on the app ID, generate a new App Store
distribution provisioning profile with the existing distribution certificate (do not
revoke the old profile or certificate), and update only the protected `store-release`
environment secret `IOS_APP_STORE_PROFILE_BASE64`. Add the capability entitlement to
the candidate archive’s effective entitlements without dropping its existing iCloud
or Game Center entries; validate the signed archive and profile before uploading.
Keep production disabled until a signed Dev/TestFlight candidate passes these tests.

Before enabling the production feature, verify signed Apple sandbox responses: confirmed
18 or older permits access after the usual game unlock; self-declared 18+, a minor,
declined sharing, missing entitlement, unavailable service and a fresh session do not.
Do not use DOB entry, self-attestation or device ownership as substitutes.

[Apple integration](https://developer.apple.com/documentation/declaredagerange/requesting-people-share-their-age-range-with-your-app) ·
[Apple sandbox cases](https://developer.apple.com/documentation/storekit/testing-age-assurance-in-sandbox) ·
[Android Play Age Signals](https://developer.android.com/google/play/age-signals/v4/understand-age-signals-responses)
