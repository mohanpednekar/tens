# iCloud progress backups (iOS and iPadOS)

In enabled signed builds, Settings → iCloud Backup backs up **this device’s** active normal game.
Each installation owns a distinct record in the same private Apple Account. Playing on an iPhone
does not change progress on an iPad, and neither device waits for the other, at launch or later.
The switch opts the active numbered game into backups; it never downloads game progress.
iCloud remains off in the public beta and App Store premiere profiles.

## Copying a save

Open **Snapshots** under iCloud Backup, pick the named source for the same numbered game slot,
and compare its time and game stats. Only **Replace progress on this device** applies the selected
revision, and only to the current local slot. This asks CloudKit to read the selected record again
under the same account and revision; a new revision must be reviewed. Play on the source device
keeps going and the source backup is not edited. The last local state is kept as **Before last
replacement** in the device’s Snapshots; failure to persist that copy blocks the replacement.
An imported copy starts its local offline clock when applied, not when the source was last played.
Nothing is overwritten on a cancel or an interrupted account, slot or game-mode change.

The optional device name is display metadata only, never an identifier. Without a custom name
other devices see the generic Apple model with a short installation suffix. Each device’s previous
hour, 4-hour, 12-hour, day and week samples are preserved in its own timed snapshot ring. Only slots
with backups on the same Apple Account appear; the chooser also works with this device's backup
switch off. A signed device which never turns backups on does not publish a record.

## Migration and storage

- v2 record IDs are scoped to private account, numbered slot and installation UUID. The UUID is held
  in an Application Support directory explicitly excluded from backups, so migration to another
  installation does not copy the writer identity. No device serial, user-provided OS device name,
  TENS account, Firebase or developer-facing database is involved. A custom display alias, if set,
  is kept in the private directory in that Apple Account.
- The known-ID device directory uses the existing CloudKit asset schema and bounded compare-and-set
  writes (32 recent entries per slot). Directory publication is best effort and does not gate the
  actual save or local play; future normal writes retry it. Trimming directory entries does not delete
  archives or saves. The current device can always discover its own ID while connected.
- Legacy shared records and their timed history are never mutated or deleted by the new flow. Where
  present, they are a manual source called **Previous shared iCloud save**. An existing unpaused
  opt-in carries forward to a new *own-device* backup under its original account only; it does not
  import that shared record, transfer ownership or reuse its write revision. An old paused pairing
  remains off. Updating both devices prevents old clients from continuing the old shared behavior.
- If local checkpoint metadata is lost, an existing newer or unrecognized own backup is not silently
  overwritten. Review that latest backup to reconnect. Account switches need explicit re-enabling
  before backups can write to the new account. Sandbox and Dev Mode never transfer real progress.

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

## Signed verification gate

The deployed private record type, `TensProgressBackup`, still uses only `progress` Asset and
`schemaVersion` Int64. No additional index or schema deployment is necessary. Keep public availability
off until the signed two-device check passes. Use disposable, different progress on the same
numbered slot on an iPhone and iPad, under the same Apple Account.

- Enable both backups, quit/relaunch in reverse order and play simultaneously. Neither launch
  waits for iCloud or auto-loads the other copy; each device preserves its independent progress.
- Change one device’s display alias and verify both independently named sources and current/timed
  snapshots. Confirm one copy and verify only the destination's active save changed, including after
  another local tick/relaunch. Confirm the prior local safety copy exists. Cancel an explicit copy.
- Test source change between preview and confirmation, Apple Account changes during work, offline
  startup, CloudKit failure/quota, insufficient local storage, another slot, and Sandbox/Dev switches.
- Update from a legacy paired build without discarding either device’s real progress. Repeat with
  incompatible data. The old shared backup and its historical entries must remain reviewable.
- Validate the signed archive entitlement and physical UI. Simulated native bridge and CI do not
  verify actual Apple network storage, account behavior or hardware layout.
