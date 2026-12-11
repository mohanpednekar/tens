# iCloud progress backup (iOS and iPadOS)

This is explicit backup and restore, not automatic sync. It is initially **off in default builds**.
When enabled on a signed device, Settings → iCloud backup reads the active numbered slot on
request only. Other Apple devices signed into the same iCloud account can restore that slot.
No TENS/Firebase login, developer backend, public database, cross-platform migration,
sandbox/dev progress, or device preferences are used. Firebase and manual file/clipboard backups
remain independent. Save import uses the same schema checks and active-save identity guard as
existing restore flows. iCloud additionally verifies the slot write before swapping in the
restored progress; a rejected local write never shows a successful restore.

## Enable an actual test build

1. In Apple Developer, enable iCloud for the explicit app ID `com.mohanpednekar.tens`. Create or
   select the CloudKit container `iCloud.com.mohanpednekar.tens` and associate it with that ID.
   Do not regenerate or replace unrelated certificates. Refresh only the development and App Store
   provisioning profiles used by this target so they allow the container and CloudKit entitlement.
2. Set the App target’s `CODE_SIGN_ENTITLEMENTS` to `App/iCloudBackup.entitlements` and set
   `TENS_ICLOUD_BACKUP_ENABLED=YES` for the intended configuration. Do not pass App-only signing
   settings as global Xcode archive arguments; SwiftPM dependencies also receive global settings.
   Keep the default release configuration off until the portal and signing are ready. Archive,
   then verify the actual App entitlements and embedded profile rather than trusting project flags.
3. In the container’s **development** environment use a signed device build to create a throwaway
   backup, or create the development schema in CloudKit Console. Schema: record type
   `TensProgressBackup`, fields `progress` (Asset) and `schemaVersion` (Int64). The app directly
   reads a known private record ID; no list/query index and no public writes are required.
4. Confirm the development checks below with disposable progress. Then deploy the schema to
   **production** in CloudKit Console before using TestFlight. Apple’s deployment copies the
   schema, not development records. Verify the intended production CloudKit entitlement/environment
   on the exported TestFlight archive and test two physical devices. Do not infer this from a
   simulator compilation or a JavaScript test.

Apple references: [CloudKit containers](https://developer.apple.com/documentation/cloudkit/ckcontainer),
[deploying a schema](https://developer.apple.com/documentation/cloudkit/deploying-an-icloud-container-s-schema),
[optimistic version checks](https://developer.apple.com/documentation/cloudkit/ckmodifyrecordsoperation/recordsavepolicy/ifserverrecordunchanged),
[iCloud Key-Value Store limits](https://developer.apple.com/documentation/foundation/synchronizing-app-preferences-with-icloud).
The 8 MiB client-side cap is a memory guard for a CloudKit asset, not the key-value store limit.

## Physical-device release checklist

- A and B, same Apple Account: create different disposable progress; save on A; restore it into the
  same numbered slot on B. Verify other slots and local settings stay unchanged.
- B opens a replace/restore confirmation while A writes. B must re-review the latest version;
  the old confirmation may not overwrite A’s newer backup or import a different copy.
- B opens confirmation and switches Apple Account before pressing it. The old operation must fail;
  switching back and re-opening should see the correct record; a third account must not read it.
  Repeat while an upload or download is already running (use separate disposable accounts and
  a large test backup to make the window observable). There must be no successful restore or
  claim about the newly active account; check both accounts afterward. A server request issued
  before switching might already have completed in the original account.
- No account, network interruption, or quota rejection: show retryable status; do not replace local
  progress or imply success. Cancel and a switch to Sandbox/Dev Mode must not apply a restore.
- Test simultaneous first uploads to the same slot, incompatible/newer payload on an older build,
  a slot switch while downloading and a signed app with capability off. Check Firebase/manual
  backups still work and web/Android never expose the iCloud row.
- Verify Apple storage management/deletion behavior for private CloudKit data and update the
  disclosure before broad rollout if users need a separate data-removal path.

## Automatic synchronization follow-on (not implemented)

Opt in separately for each participating slot. Persist a device-local sync checkpoint scoped
to the Apple account and numbered slot: last accepted CloudKit change tag + deterministic
canonical gameplay fingerprint + local save generation. Exclude device preferences, encoding
metadata, transient/derived engine state and transport time. Use the local canonical snapshot
before any new offline catch-up when comparing, so a ticking device does not mistake elapsed
time for a remote conflict.

When only this device diverged, upload at a durable lifecycle checkpoint using the expected
CloudKit tag. When only the remote diverged, pull safely at a known progress-load boundary before
local simulation, never into a live session silently. When both diverged or there is no agreed
baseline, pause sync, preserve both snapshots, and ask which progress to continue. Do not merge
counters or trust clocks to choose the winner. Keep a recoverable local copy before any accepted
replacement, re-check tag/account/slot/epoch at the point of application, and preserve the new
checkpoint only after local or remote commit succeeds. Handle offline queueing, CloudKit account
changes, deletion/unknown remote and retries explicitly. Test real two-device and signed production
conflicts before enabling this feature; manual backup is not a substitute for that verification.
