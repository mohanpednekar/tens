# Native online save protocol (work in progress)

Tracked in #1797. The approved design replaces the independent per-device backup gameplay path
with one automatic canonical online save per Apple/GameKit identity and numbered player slot.
Native GameKit authenticates the player; CloudKit owns the version-checked commit. GameKit
Saved Games alone is not a compare-and-swap store. The separate legacy backups are not
authoritative and must not be used as an offline accrual baseline.

This patch is the **protocol and native transport foundation**, not an enabled gameplay change.
Keep the existing product behavior until the startup/foreground gate, migration, controls,
payment, retry and live simulation integration is complete. No entitlement or release profile
changes, no web changes, no change to the frozen premiere. No new cloud schema: the already
deployed private TensProgressBackup record type, Asset and schemaVersion fields are reused,
under a new identity-scoped record name that cannot collide with existing saves.

## Transitions

- Initialize once, only after migration has selected an appropriate same-account source.
- A writer acquisition preserves progress and the last successful state commit's server timestamp.
  It increments a writer epoch in the **same** record as the progress. Contending writers cannot
  combine progress; explicit takeover fences an old writer. Do not auto-reacquire from an active
  old writer who was fenced.
- On acquisition, derive offline calculation from that canonical state and the acquisition's
  server date. Choose 50% or an eligible 100% (existing completed ad/entitlement rules); commit
  the chosen outcome and interval exactly once, before accepting any checkpoint or gameplay.
  Canonical buy-unit mode is part of the record. Use the existing simulation/cap, not a local
  device timestamp or a stale backup.
- Each checkpoint, offline claim or release must carry the current epoch and exact CloudKit
  change tag. Native checks reject stale/replayed transitions. Each durable command has a
  stable operation ID; after ambiguous response, re-read the same scope and confirm the exact
  operation or retry once on the unchanged tag. Never blindly create another claim or charge.
- An offline claim sets the effective cursor to the new server modification time
  of that commit; writer acquisition/release preserves the preceding effective cursor. A
  claim covers the entire offered absence even when only 50% of production is credited.
- Active progress has an explicit settled cursor. A heartbeat observes the previous commit's
  trusted server date; the next checkpoint advances by complete 100 ms steps up to that date,
  bounded to 5 seconds, and the native transition enforces the same bounds. Write latency and
  fractions below one step remain unsettled rather than silently lost or double-counted. A
  longer gap reacquires and reconciles the canonical away interval. The UI uses acknowledged
  state only. Native write frequency, transition latency, quota/thermal cost and real-device
  responsiveness are still rollout gates.
- Solo Sprints use the confirmed server UTC date, week and month for display, admission,
  restart, play, settlement and streak repair. Start/restart require the displayed period
  and wait in the last 5 seconds of a period rather than trusting a stale clock. Existing
  auto-pause is preserved, and each reward is settled in the same acknowledged progress
  revision. CloudKit does not guarantee an atomic real-time deadline predicate; a commit
  stalled across a boundary remains a signed-device regression case. Hackathon/Min It
  still require separate competitive admission and score validation.
- A failed or stale write cannot authorize further mutations. Account changes quarantine local
  data; retain legacy records until verified migration and never restore a backup over the
  canonical ledger. Migration reads strict regular numbered slot metadata and its literal save
  bytes, never the Dev flag or Sandbox state; it leaves both untouched and enforces normal schema
  compatibility regardless of the old Dev setting. The selected legacy source is bound locally
  to the Apple/Game Center pair before it can become a canonical proposal; ambiguous commits
  cannot re-import it under a different identity on this installation. The native migration
  claim then reserves both the old per-device/shared-backup lineage and the exact source SHA-256 in
  the private Apple account database, with immutable Game Center ownership. For a named backup
  it rechecks the selected record tag and bytes. Both claims precede canonical initialization:
  partial reservations stay bound to the same player for safe retry; an existing binding is
  never overwritten. The initialization records that provenance and validates both native
  claims; subsequent revisions cannot remove it. This prevents another installation from
  importing the same old lineage or identical payload as another player, without changing
  old saves. It cannot prove ownership of independently edited legacy local saves created
  before the migration system: explicit source selection and no modified-client guarantees.
  The actual native slot catalog is constrained to the included free game (see below);
  Dev experiments use a separate local account/player/installation-scoped record, never the
  legacy Dev flag, a numbered save, or a cloud account/receipt. The active mode and epoch
  fence old control callbacks; editing, reset, skip-time and ordinary reducers cannot escape
  the current experiment. Canonical heartbeat continues separately in background. A writer or
  account change closes the experiment, and disconnected/settling actions are refused.
  Sandbox uses only the existing verified StoreKit non-consumable, never an anonymous
  cached purchase result or new checkout. Its own scoped, backup-excluded native file
  is written atomically and acknowledged before display. It can fork confirmed main
  progress or explicitly import the old detached local file (never overwrite it).
  Both the online main game and detached Sandbox tick while connected, with no
  copyback, account rewards, or competitive submissions. An acknowledged recent
  Sandbox may resume only within ten minutes after canonical reconnection and
  entitlement verification; older sessions reopen the main game. Native device
  verification of the store and background lifecycle remains required.
  Gated integration must preserve existing save slots, Dev and Sandbox
  isolation and handle the app lifecycle, not merely put a visual overlay over live state.

## Verification and remaining work

Pure protocol/transport tests exercise conflicting writers, stale epochs, single claim,
trusted interval, lost acknowledgement, same-command replay, invalid records and account
changes. Engine tests exercise the existing production choices using the canonical input.
No physical CloudKit/GameKit or native compile evidence is claimed from Linux. Next:
1. Identity-safe migration and automatic launch/foreground controller, explicit choice UI
   (including rewarded completion), no local fallback, and durable pending intent.
2. Centralize mutations/checkpoint ordering, disable independent backups, protect receipts and
   reward ledger, ensure slot/reset/Dev/Sandbox switches cannot bypass the authority, and
   test on normal visible controls. Coalesce deterministic live ticks with bounded
   pending state, never treat network reachability as a committed write.
3. Signed internal-only two-device tests including same account, simultaneous devices,
   time jumps, airplane mode, lost response, crash, reload, old client and account switch.
   Only enable after this evidence. No PR macOS; one globally serialized native run.

CloudKit CAS protects normal concurrent clients; it is not an authoritative anti-cheat game
server and cannot validate arbitrary modified clients. No standalone backend anticipated.


## Account-scoped metadata (internal source, rollout disabled)

The reserved online-only account record is separate from numbered game saves. It uses the same
private CloudKit CAS and durable journal, with a short writer lease per account operation.
Game names are shared presentation metadata, not proof of paid entitlement. The existing
Settings screen can read and rename the active game through an acknowledged operation without
backup/restore controls. Numbered games remain individually fenced. Switching additional
slots still requires verified entitlement and a controlled release/acquire route.

The account record also models a shared Min It attempt bank: one initial attempt, one per
server-observed hour, cap ten. Installation-local attempt balances and mock purchases are not
imported as shared credit. Both Swift and JS validate the exact bank transition and retain a
match ID plus unique admission-request UUID for each debit; the same request can recover an
acknowledgement but another request cannot replay that match ID. No ledger truncation for
convenience. Free practice also has a durable one-time admission token. The actual Min It
phone/Watch start handshake and signed verification remain disabled until the round can
start without consuming time or an attempt before confirmed admission, and disconnected
competitive play cannot progress.

The native bridge is currently available only in verified internal TestFlight configurations,
and the new CloudKit names explicitly use the internal-test namespace. They do not become
production data by accident. A future production rollout must deliberately provision its own
environment and migrate only approved real progress.

### Bot rounds and Watch boundary

The native internal Min It bot lobby now uses the acknowledged account bank;
local attempt storage is never read or written in that route. The existing
ten-second preparation remains free to exit. At the boundary admission pauses
until the exact match/request debit is acknowledged; the same seed is then
started with a full sixty seconds and no pre-ack simulation or taps. An ambiguous
debit is retried only with the same receipt identity. Account scope/lease epoch
change, loss of confirmed game connectivity, or denial ends the round without
publishing a result. A confirmed debit is not rolled back after a started
admission. Until the multi-peer protocol has a real agreed admission barrier,
friends rounds remain unavailable in the canonical preview. The single free
round uses its own exact account receipt with the same countdown boundary,
acknowledgement and full-time replay; local introductory flags never determine
canonical eligibility.
Neither phone nor Watch claims competitive results are server verified.

The Watch embeds the very same compile-time rollout constant in its rules
bundle. If canonical rollout is enabled, the old Watch-local free-round and
attempt banks fail closed (including missing/unknown engine policy). The model
does not read or settle the local bank, does not write or play, and shows why.
The Watch is currently embedded in internal archives only. A genuine
authenticated authority/companion relay, receipt admission and device tests
are still required before enabling canonical rollout. Legacy Watch behavior is
unchanged while the guard is off.

### Explicit numbered-game reset

The visible Settings reset still requires the player's irreversible-action
confirmation. For an internal canonical game it now journals a distinct
`reset` CAS, using the exact current revision and advancing the writer epoch
while retaining immutable migration provenance, purchase-mode preference, and
the separate account record (labels, attempt/free-round receipts). The fresh
state replaces only that numbered game. The new server commit time starts
its accrual cursor: none of the discarded game's elapsed time can be reclaimed.
The app navigates only after acknowledgement; a lost response is recovered
as the same reset, never repeated automatically. The native account-record
validator rejects this operation completely. The existing local erase/restore
path is never called by this route.

### Actual native slot entitlement

The regular native build has one free numbered game; the old Supporter code
is web-only and the dummy Dev unlock is isolated. There is no configured
native product offering additional numbered slots. The current native
canonical transport therefore permits Game 1 (slot `0`) and the separate
`account` record only; neither local `supporterUnlocked`, old slot pointers,
mock purchases nor Full Stack tips can authorize a numbered account record.
Both JavaScript and Swift reject unentitled reads, commits and migration
claims. The three catalog rows remain visible, with the extra rows locked;
only the active game can be renamed. No store product or entitlement is
invented. If historical local metadata points at a second or third game, the
one-time initialization explicitly offers Game 1's existing progress or
fresh Game 1; those other numbered saves and the old pointer are unchanged.
Once Game 1 exists online, subsequent startup already uses that canonical
record. Native additional-slot switching remains dependent on a separately
approved, genuinely verified entitlement. Web and its current Supporter
slot rules are unchanged.

### Paired Watch Min It admission (draft, disabled)

The embedded Watch uses the **same canonical account attempt ledger** as iPhone/iPad. An immediate WatchConnectivity request can wake a reachable paired iPhone in the background. The native relay requires the internal-only archive flag (derived from the shared rollout gate), current persistent Game Center and CloudKit identity, an established account, and a bounded UIKit background assertion when backgrounded. Opening the canonical game primes the account; an unauthenticated or cold/unreachable phone fails closed. The relay exposes only an opaque HMAC token (phone installation, currently authenticated account/player, and random Watch process ID) and confirmed attempt status. No delayed transfer, legacy local bank or standalone cellular fallback is used.

The native account-only `accountUpdate` envelope is a version-checked, lease-free compare-and-swap on the existing account record, permitted only when the existing writer is nil. It never modifies numbered saves, migration proof, slot names, or other devices' leases. A first CAS obtains fresh server time; a second settles that interval and optionally consumes one immutable free-practice UUID or bot match/UUID pair. Native validation recomputes each allowed economic delta. WebView writes cannot use this operation kind. Lost acknowledgement can be retried using the same request and exact token from the visible round, including after a phone process restart if the same authenticated scope is available. A fresh identity, new Watch process, or a different match cannot reuse it. If the Watch process terminates after debit, the round itself cannot be restored; the committed attempt remains spent.

The Watch prepares the existing seeded game and lets countdown exit without a debit. At zero it freezes preparation; the playable 60-second local in-memory round begins only after exact admission acknowledgement. This isolated score has no durable currency, ranking or gameplay reward; its taps are not account mutations. A lost reply exposes retry of the same admission or explicit abandon (which warns that the attempt may already have been used).

**Still requires real signed-device verification:** lock/pocket the paired iPhone after opening the game, refresh and start both modes, compare bank on iPad/phone, exercise concurrent admission, failed/lost reply, scope changes, force-quit/cold wake, unavailable network and iOS assertion expiry. No standalone Watch play or modified-client cheat-proof claim. This source remains rollout-disabled pending the full native verification and approval.

### Friends matches (canonical admission, rollout disabled)

Canonical friends rooms use a separate Game Center party-code namespace and protocol handshake. The existing 10-second preparation is shown with a sealed immutable roster and exact shared seed/problem ID. Every real participant acknowledges preparation and, only after the countdown boundary, independently commits one unique attempt from the same canonical account bank on their device. The host requires all acknowledged admissions and then proposes one fixed shared start, a short synchronization lead, which every participant must acknowledge. The referee does not advance or process taps before that barrier; guests do not accept a playable frame until the exact final clock and local receipt match. A mismatch, changed roster, rejected debit, failed online scope, missing final-start acknowledgement or timeout aborts. Legacy and canonical peers cannot negotiate together. Bots have no bank or receipt of their own.

The account records are private to separate Apple players; there is no backend or distributed atomic cross-account transaction. A disconnect before admission is free. After admission begins, an outage may leave a confirmed attempt spent even if another player's admission or shared-start ACK fails. The round then has no verified result; the player is told an attempt may have been used. We never silently refund, grant twice, substitute a disconnected player, or infer a remote private CloudKit receipt from a peer's claimed score. Honest-peer GameKit acknowledgements are not trusted-server anti-cheat attestations. Final scores are isolated to the round and replayed against the exact proposal's seed and roster; no paid advantage, authoritative currency or leaderboard reward is awarded.

Physical verification must include a two-device Game Center duel plus group, interrupted preparation, duplicate/late ACK, cross-account scope change, one denied debit, one missing final-start ACK, and the complete sixty seconds after admission. These remain internal-only source changes until signed-device validation and the full online rollout gate are approved.
