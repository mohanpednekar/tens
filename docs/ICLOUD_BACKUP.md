# iCloud progress backup (iOS and iPadOS)

iCloud Sync is **off in default builds** until signed iCloud setup. When enabled on a signed device,
Settings offers one Sync switch and optional Snapshots. The signed Internal Only TestFlight
lane enables this for device testing; public builds remain off. Apple devices signed into the
same iCloud account can sync that slot.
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

Open Settings and turn on iCloud Sync. The switch remains off until pairing succeeds. Turning it
off unlinks only this device. Turn it on separately on each device that should share the numbered slot.

A device-local checkpoint holds the verified CloudKit change tag, an opaque Apple account
token, and a SHA-256 fingerprint of the actual canonical gameplay snapshot. The sync
preference is not in the backup and is never transferred between devices. The app checks
at launch/return (and periodically while open and online); it does not schedule background
uploads, and never inspects Sandbox/Dev Mode progress. Every upload still requires the expected
CloudKit version.

A cold launch of an already paired slot checks for a remote update before starting the engine
or simulating offline production. Normal lookup is bounded to 2.5 seconds; after a verified conflict, protecting both copies gets up to 12 additional seconds. The same local progress, Apple account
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

If both copies have distinct purchases, unlocks, resets, results, or other incomparable progress, the
startup resolver uses the rules below after protecting both candidates. Missing or unreadable backups
and account changes still pause safely. Erasing or replacing progress through another backup provider
disconnects the old link. An operation for one account never rebinds to another account.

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

## Startup recovery and foreground handoff

The iCloud Sync switch pairs the active numbered slot in either direction. It does not require players to choose a separate backup or restore operation. For competing valid copies, an accepted Reboot outranks a smaller local balance, then durable progress is compared across Purges, Foundry, upgrades, Achievements, Challenges, Sprint wins, and scored Problems. If each copy has separate accomplishments, foreground play breaks the tie; equal activity keeps the shared copy. Offline catch-up, clock changes, and spendable balances do not decide a real conflict. Before an automatic choice can replace progress, both versions must be written to a private, device-local rescue file. Version/account/read failures do not authorize overwrite.

An old conflict pause is cleared automatically if the current Apple account, CloudKit revision and reconciliation generation, and this device’s save fingerprint all match the last agreed checkpoint. This does not replace either save or dismiss a genuine divergence. If startup cannot verify those matches, it keeps the normal conflict handling.

The player may review snapshots from Settings or the startup result. iCloud snapshots are kept in bounded per-slot rings in the existing private CloudKit record type. The list targets 1 hour, 4 hours, 12 hours, 1 day and 1 week ago, shows the actual save times, and disables missing or incompatible points. It takes use on a supported build to accumulate history; there is no retroactive history. A deliberate restore requires confirmation and starts the offline clock at the restore, not the historical date.

Paired devices use a private, short per-slot foreground lease. Only the foreground owner sends automatic
CloudKit writes. The second device shows a read-only view of shared progress and automatically takes over
after the lease is released, first fetching the latest save before starting the game. The owner syncs
roughly every ten seconds while online; the mirror refreshes roughly every five. When leaving TENS or
locking the screen, the owner attempts one last send before surrendering the lease. The linked game
stops ticking while hidden; on return it checks the shared CloudKit version again before simulating
offline time from the accepted copy. The startup check compares the persisted local save rather than
a re-normalized copy. If the device is online but CloudKit is slow or fails, startup offers local
play instead of silently simulating from stale data. A confirmed offline device can still use the
local save. If the last flush is unconfirmed or iOS suspends the owner first, the lease is not released early
and can take up to 90 seconds from its last check-in to expire. CloudKit and network delays
still apply. Offline play remains possible, and a real fork is compared and protected at reconciliation. Only confirmed diverging progress prompts the player; the notice identifies the chosen copy and explains that Settings → iCloud Sync → Snapshots can review it later.

This iteration uses foreground polling against the existing private record and does not add local-network
permission, direct Wi-Fi pairing, or silent push. Verify signed iPhone/iPad handoff, sleep, force-quit,
and reconnect using disposable slots before enabling publicly.

Settings opens the Snapshots list directly; no separate backup or restore menu entries are required. Available rows lead with compact progress stats (Stream capacity or Factory balance, and relevant PP, Purges, Reboots or achievements) above the relative age and exact timestamp. Each row previews the matching version read-only; slow or unavailable stats do not block opening the full comparison or continuing to play. Selecting a copy displays its progress against the current device save: balances, Purges, Reboots, Achievements and cleared/scored tasks. Reviewing never writes a save. Settings displays the cloud snapshot date when it can verify the same account. The list and comparisons scroll independently of the action buttons. On iPhone, Snapshots asks the native navigation bar to hide and reserves its space until the app confirms it is hidden. The buttons keep that clearance if the hide request fails.

Snapshot cleanup is presentation-only. With more than a week of verified agreement, the week-old ordinary entry hides; protected divergent copies stay visible. Devices not seen for over a week are left out and assumed to agree for this display only. Returning devices still reconcile any unsynced local progress. If roster metadata is missing, regular history stays visible.


### Replace shared progress across linked devices

Snapshots offers a separate destructive override from a selected snapshot or the current device. The confirmation names the source and warns that unsynced progress on linked devices will be replaced. Timed archive rings (1h, 4h, 12h, 1d, 1w) are not deleted or resampled by this action. Only superseded competing copies are cleared.

The native commit checks the account, slot, foreground lease, expected CloudKit change tag and existing reconciliation generation. It advances the generation with the shared asset in the same conditional write, so a failed or stale commit cannot clear the conflict copies. The primary record uses its existing Int64 schema metadata as an envelope: save schema in the low six digits, reconciliation generation above. Timed archive records keep the plain schema. Older builds cannot write a newer envelope and should be updated. With an unchanged or unknown generation a device must not perform a destructive read; with a strictly newer generation the linked device adopts the canonical copy before play and never promotes or protects its superseded offline branch. Each device removes its old private copies when it next contacts iCloud. Re-pairing a disconnected device with different progress asks before loading the shared copy. No action can make a fully offline device switch until it reconnects.
