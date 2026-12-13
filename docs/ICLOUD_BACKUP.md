# iCloud progress backup (iOS and iPadOS)

Manual backup and optional automatic sync are **off in default builds** until signed iCloud setup.
When enabled on a signed device, Settings → iCloud backup always offers explicit backup and
restore. The signed Internal Only TestFlight lane enables this for device testing; public builds remain off. Automatic syncing is separate and off until paired. Other Apple devices signed into the same iCloud account can restore that slot.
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

## Current Internal TestFlight verification

The production schema was deployed on December 12, 2026. It contains the two documented fields with no public read or create permission. The Internal Only cadence lane applies the capability only to the App Release target, checks its signed archive before upload, and requests the production CloudKit environment for export. Local/default, simulator, web, Android, Public TestFlight and store builds are not enabled by this lane.

Use the same Apple Account on the owner's iPhone and iPad. First export each device’s current progress and use the same disposable normal save slot on both. Sandbox and Dev Mode saves are intentionally excluded. The quit/relaunch case from [#1539](https://github.com/mohanpednekar/tens/issues/1539) remains a production rollout gate; never replace either real save to work around it.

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

## Optional automatic sync

Open Settings → iCloud backup and use the iCloud Sync switch, then explicitly confirm a
backup or restore. The switch remains off until that first choice succeeds. To unlink this slot,
turn the switch off; the manual backup and restore controls remain available. This establishes a common version for this particular numbered slot,
Apple account and device. Repeat on the other device, using the reviewed iCloud copy to
establish a shared version if that’s the progress you want to continue. No auto-sync occurs
before the first confirmed pairing.

A device-local checkpoint holds the verified CloudKit change tag, an opaque Apple account
token, and a SHA-256 fingerprint of the actual canonical gameplay snapshot. The sync
preference is not in the backup and is never transferred between devices. The app checks
at launch/return (and periodically while open and online); it does not schedule background
uploads, and never inspects Sandbox/Dev Mode progress. Every upload still requires the expected
CloudKit version.

A cold launch of an already paired slot checks for a remote update before starting the engine
or simulating offline production, for at most 2.5 seconds. The same local progress, Apple account
and remote tag must still match before committing. The engine handles ordinary offline progression
from the accepted CloudKit snapshot's server modification date. On timeout or network failure it
starts from the untouched local progress and never applies a late reply.

When both devices changed the shared copy, matching gameplay snapshots re-link without a rewrite.
A snapshot with only greater production, balances or in-game elapsed progress can win automatically
when every other saved choice and milestone agrees and none of the compared quantities went backwards.
The cloud copy can be applied on cold launch; if the local copy is ahead, it stays local and sync can
upload it after launch. A newer device timestamp alone never wins: autosaves, time away, clock changes
and a prestige reset can make it misleading. A running game does not swap to remote progress mid-play.
CloudKit's server time is used for offline catch-up only, after selecting and validating the snapshot.

If both copies have distinct purchases, unlocks, resets, challenge results, options, or other incomparable
progress, sync pauses without replacing either branch. Missing or unreadable backups and account
changes also pause safely. Use the confirmed Back up to iCloud or Restore from iCloud after reviewing
the copies and, if desired, exporting local progress. Stopping sync changes only this device’s
preference; already sent requests may finish under their original account/version. Erasing or
replacing progress through another backup provider disconnects the old link. A cross-account manual
restore never rebinds an existing link to the new account.

## Additional sync device QA

Use disposable progress on two signed devices on the production schema. Verify both install
with automatic sync off, that opt-in does not happen before a confirmed copy, and that each
device independently pairs. Test local-only pushes, remote-only pulls with no local progress
since pairing, concurrent changes and offline catch-up, a late launch-time reply, no remote at startup, account or slot
switch during a check, and stopping during a request. Try an interrupted manual resolution,
local save quota failures, a native bridge without WebCrypto, and Device A with an older
client that writes a newer version while Device B is downloading. Verify a paused conflict
preserves both copies until explicit review and that Sandbox/Dev plus Firebase remain
independent. TestFlight and physical signed checks are not replaced by web or mock tests.
