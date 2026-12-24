import Capacitor
import CloudKit
import CryptoKit
import Foundation
import GameKit
import UIKit

@objc(ICloudBackupPlugin)
final class ICloudBackupPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "ICloudBackupPlugin"
    let jsName = "ICloudBackup"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "onlineRead", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "onlineCommit", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "claimOnlineMigration", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "deviceAccount", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "deviceRename", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "deviceList", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "deviceBackup", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "deviceHistory", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "deviceRead", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "inspect", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "backup", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "forceReconcile", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "restore", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "fingerprint", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "recoveryList", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "recoveryRead", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "protectConflict", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "foreground", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "acknowledgeSnapshot", returnType: CAPPluginReturnPromise)
    ]

    private let containerID = "iCloud.com.mohanpednekar.tens"
    private let recordType = "TensProgressBackup"
    // Bound memory at the bridge and on restore; the save is a CloudKit asset,
    // not a value in the 1 MB iCloud key-value store.
    private let maxBackupBytes = 8 * 1024 * 1024
    // A single CloudKit CAS commits both the canonical asset and its fence.
    // The existing Int64 metadata field carries the envelope for primary
    // records only: old clients see a newer schema and cannot overwrite it.
    // Archive records continue to store their ordinary save schema number.
    private let reconciliationStride = 1_000_000
    private let rescueLock = NSLock()
    private let installationLock = NSLock()

    private func primaryMetadata(_ record: CKRecord) throws -> (schema: Int, generation: Int) {
        guard let value = (record["schemaVersion"] as? NSNumber)?.intValue,
              value > 0, value / reconciliationStride < reconciliationStride,
              value % reconciliationStride > 0 else { throw BackupError.incompatible }
        return (value % reconciliationStride, value / reconciliationStride)
    }

    private enum BackupError: String, Error {
        case unavailable = "not_configured"
        case invalid = "invalid_backup"
        case incompatible = "incompatible_backup"
        case noAccount = "no_account"
        case accountChanged = "account_changed"
        case backupChanged = "backup_changed"
        case tooLarge = "too_large"
        case server = "server_error"
        case anotherDevice = "another_device_active"
        case migrationClaimed = "migration_claimed"
        case onlineSlotLocked = "online_slot_locked"
    }

    private var configured: Bool {
        Bundle.main.object(forInfoDictionaryKey: "TensICloudBackupEnabled") as? String == "YES"
    }

    private func container() throws -> CKContainer {
        guard configured else { throw BackupError.unavailable }
        return CKContainer(identifier: containerID)
    }

    private func accountToken(in container: CKContainer) async throws -> String {
        guard try await container.accountStatus() == .available else { throw BackupError.noAccount }
        let identity = try await container.userRecordID().recordName
        // Do not send an Apple account identifier over the WebView bridge.
        return SHA256.hash(data: Data(identity.utf8)).map { String(format: "%02x", $0) }.joined()
    }

    private func requireAccount(_ expected: String, in container: CKContainer) async throws {
        guard try await accountToken(in: container) == expected else { throw BackupError.accountChanged }
    }

    private func recordID(slotID: String, account: String) -> CKRecord.ID {
        // Account-scoped name in an already-private database, so a lookup from
        // an old confirmation cannot resolve another account's backup.
        CKRecord.ID(recordName: "tens-v1-\(account)-slot-\(slotID)")
    }

    private func inputs(for call: CAPPluginCall) throws -> String {
        guard let slotID = call.getString("slotId"),
              slotID.range(of: "^(0|[1-9][0-9]{0,2})$", options: .regularExpression) != nil else {
            throw BackupError.invalid
        }
        return slotID
    }

    private func singleRecordFailure(_ error: Error) -> Error {
        guard let cloud = error as? CKError, cloud.code == .partialFailure,
              let failures = cloud.partialErrorsByItemID, failures.count == 1,
              let cause = failures.values.first else { return error }
        return cause
    }

    private func record(in database: CKDatabase, id: CKRecord.ID, includeAsset: Bool) async throws -> CKRecord? {
        do {
            let records = try await database.records(
                for: [id], desiredKeys: includeAsset ? ["progress", "schemaVersion"] : ["schemaVersion"]
            )
            guard let result = records[id] else { throw BackupError.server }
            return try result.get()
        } catch {
            // Apple's APIs may return a per-record error or wrap it in a
            // one-record batch error. A missing record is not a failed account.
            if (singleRecordFailure(error) as? CKError)?.code == .unknownItem { return nil }
            throw error
        }
    }

    private func reject(_ call: CAPPluginCall, _ error: Error) {
        let code: BackupError
        if let known = error as? BackupError { code = known }
        else if let cloud = singleRecordFailure(error) as? CKError {
            switch cloud.code {
            case .notAuthenticated: code = .noAccount
            case .serverRecordChanged, .unknownItem: code = .backupChanged
            case .quotaExceeded, .limitExceeded: code = .tooLarge
            default: code = .server
            }
        } else { code = .server }
        call.reject("iCloud backup request could not finish", code.rawValue)
    }

    // Staggered fixed-size rings bound private CloudKit records per slot. All
    // snapshots use the existing Asset schema; no public database is involved.
    private let recoveryBands: [(age: Int, stride: Int, count: Int)] = [
        (1, 1, 3), (4, 2, 4), (12, 6, 4), (24, 12, 4), (168, 24, 10)
    ]

    private func recoveryID(slotID: String, account: String, key: String) -> CKRecord.ID {
        CKRecord.ID(recordName: "\(recordID(slotID: slotID, account: account).recordName)-recovery-\(key)")
    }

    private func recoveryKeys() -> [String] {
        recoveryBands.flatMap { band in (0..<band.count).map { "\(band.age)-\($0)" } }
    }

    private func rescueFile(slotID: String, account: String) throws -> URL {
        let dir = try FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask,
                                              appropriateFor: nil, create: true)
            .appendingPathComponent("TensSaveRecovery", isDirectory: true)
        try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        var folder = dir
        var resource = URLResourceValues()
        resource.isExcludedFromBackup = true
        try folder.setResourceValues(resource)
        return dir.appendingPathComponent("\(account)-\(slotID).json")
    }

    private func rescues(slotID: String, account: String, generation: Int) throws -> [[String: Any]] {
        rescueLock.lock()
        defer { rescueLock.unlock() }
        let file = try rescueFile(slotID: slotID, account: account)
        guard FileManager.default.fileExists(atPath: file.path) else { return [] }
        guard let list = try JSONSerialization.jsonObject(with: Data(contentsOf: file)) as? [[String: Any]] else {
            throw BackupError.invalid
        }
        return list.filter { ($0["reconciliationGeneration"] as? Int ?? 0) == generation }
    }

    private func writeRescues(_ copies: [[String: Any]], slotID: String, account: String) throws {
        rescueLock.lock()
        defer { rescueLock.unlock() }
        try JSONSerialization.data(withJSONObject: copies).write(
            to: rescueFile(slotID: slotID, account: account), options: [.atomic, .completeFileProtection])
    }

    private func discardSupersededRescues(slotID: String, account: String, generation: Int) {
        guard generation > 0 else { return }
        rescueLock.lock()
        defer { rescueLock.unlock() }
        guard let file = try? rescueFile(slotID: slotID, account: account),
              let data = try? Data(contentsOf: file),
              let copies = (try? JSONSerialization.jsonObject(with: data)) as? [[String: Any]],
              copies.allSatisfy({ ($0["reconciliationGeneration"] as? Int ?? 0) < generation }) else { return }
        try? FileManager.default.removeItem(at: file)
    }

    private func snapshotData(_ record: CKRecord?) throws -> String {
        guard let asset = record?["progress"] as? CKAsset, let file = asset.fileURL else { throw BackupError.invalid }
        let size = try file.resourceValues(forKeys: [.fileSizeKey]).fileSize ?? 0
        guard size > 0 else { throw BackupError.invalid }
        guard size <= maxBackupBytes else { throw BackupError.tooLarge }
        return try String(contentsOf: file, encoding: .utf8)
    }

    // Called only after a version-checked normal upload. Skip buckets that
    // already have a sample in this time window; a failed history write never
    // changes the result of the completed canonical save.
    private func archive(_ payload: String, schema: Int, slotID: String, account: String,
                         cloud: CKContainer, date: Date) async throws {
        let hour = Int(date.timeIntervalSince1970 / 3600)
        let database = cloud.privateCloudDatabase
        let targets = recoveryBands.map { band in
            let bucket = hour / band.stride
            return (recoveryID(slotID: slotID, account: account, key: "\(band.age)-\(bucket % band.count)"),
                    Double(bucket * band.stride * 3600))
        }
        try await requireAccount(account, in: cloud)
        let existing = try await database.records(for: targets.map { $0.0 }, desiredKeys: ["schemaVersion"])
        let file = FileManager.default.temporaryDirectory.appendingPathComponent("Tens-history-\(UUID().uuidString).json")
        defer { try? FileManager.default.removeItem(at: file) }
        let selected = try targets.compactMap { id, lowerBound -> CKRecord? in
            guard let result = existing[id] else { throw BackupError.server }
            let old: CKRecord?
            switch result {
            case .success(let item): old = item
            case .failure(let error):
                if (singleRecordFailure(error) as? CKError)?.code != .unknownItem { throw error }
                old = nil
            }
            if (old?.modificationDate?.timeIntervalSince1970 ?? 0) >= lowerBound { return nil }
            let item = old ?? CKRecord(recordType: recordType, recordID: id)
            item["progress"] = CKAsset(fileURL: file)
            item["schemaVersion"] = NSNumber(value: schema)
            return item
        }
        guard !selected.isEmpty else { return }
        try Data(payload.utf8).write(to: file, options: [.atomic, .completeFileProtection])
        try await requireAccount(account, in: cloud)
        _ = try await database.modifyRecords(saving: selected, deleting: [],
                                             savePolicy: .ifServerRecordUnchanged, atomically: false)
    }

    @objc func recoveryList(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                let cloud = try container()
                let account = try await accountToken(in: cloud)
                guard account == call.getString("accountToken") else { throw BackupError.accountChanged }
                let keys = recoveryKeys()
                let ids = keys.map { recoveryID(slotID: slot, account: account, key: $0) }
                let results = try await cloud.privateCloudDatabase.records(for: ids, desiredKeys: ["schemaVersion"])
                try await requireAccount(account, in: cloud)
                let formatter = ISO8601DateFormatter()
                let entries: [[String: Any]] = zip(keys, ids).compactMap { key, id in
                    guard let result = results[id], let item = try? result.get(),
                          let version = item.recordChangeTag, let date = item.modificationDate,
                          let schema = item["schemaVersion"] as? NSNumber else { return nil }
                    return ["key": key, "version": version, "savedAt": formatter.string(from: date),
                            "schemaVersion": schema.intValue]
                }
                guard let shared = try await record(in: cloud.privateCloudDatabase,
                    id: recordID(slotID: slot, account: account), includeAsset: false) else { throw BackupError.backupChanged }
                let generation = try primaryMetadata(shared).generation
                try await requireAccount(account, in: cloud)
                discardSupersededRescues(slotID: slot, account: account, generation: generation)
                let local = (try? rescues(slotID: slot, account: account, generation: generation)) ?? []
                let rosterID = recoveryID(slotID: slot, account: account, key: "snapshot-peers")
                let roster = try? peers(try await record(in: cloud.privateCloudDatabase, id: rosterID, includeAsset: true))
                try await requireAccount(account, in: cloud)
                var reply: [String: Any] = ["entries": entries + local.map { entry in entry.filter { $0.key != "payload" } },
                                            "reconciliationGeneration": generation]
                if let roster {
                    reply["devices"] = roster.values.map { peer -> [String: Any] in
                        var data: [String: Any] = ["lastSeen": peer.lastSeen * 1000]
                        if let version = peer.version { data["version"] = version }
                        if let since = peer.agreedSince { data["agreedSince"] = since * 1000 }
                        return data
                    }
                }
                call.resolve(reply)
            } catch { reject(call, error) }
        }
    }

    @objc func recoveryRead(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                guard let account = call.getString("accountToken"), let version = call.getString("version"),
                      let key = call.getString("key") else { throw BackupError.invalid }
                let cloud = try container()
                try await requireAccount(account, in: cloud)
                if key == "previous-device" || key == "previous-cloud" {
                    guard let shared = try await record(in: cloud.privateCloudDatabase,
                        id: recordID(slotID: slot, account: account), includeAsset: false) else { throw BackupError.backupChanged }
                    let generation = try primaryMetadata(shared).generation
                    try await requireAccount(account, in: cloud)
                    guard let copy = try rescues(slotID: slot, account: account, generation: generation).first(where: {
                        $0["key"] as? String == key && $0["version"] as? String == version
                    }), let payload = copy["payload"] as? String else { throw BackupError.backupChanged }
                    call.resolve(["payload": payload])
                    return
                }
                guard recoveryKeys().contains(key) else { throw BackupError.invalid }
                let id = recoveryID(slotID: slot, account: account, key: key)
                let item = try await record(in: cloud.privateCloudDatabase, id: id, includeAsset: true)
                guard item?.recordChangeTag == version else { throw BackupError.backupChanged }
                let payload = try snapshotData(item)
                try await requireAccount(account, in: cloud)
                call.resolve(["payload": payload])
            } catch { reject(call, error) }
        }
    }

    @objc func protectConflict(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                guard let account = call.getString("accountToken"), let expected = call.getString("version"),
                      let local = call.getString("payload"), !local.isEmpty,
                      let schema = call.getInt("schemaVersion"), schema > 0 else { throw BackupError.invalid }
                guard local.utf8.count <= maxBackupBytes else { throw BackupError.tooLarge }
                let cloud = try container()
                try await requireAccount(account, in: cloud)
                let database = cloud.privateCloudDatabase
                let mainID = recordID(slotID: slot, account: account)
                let live = try await record(in: database, id: mainID, includeAsset: true)
                guard live?.recordChangeTag == expected else { throw BackupError.backupChanged }
                guard let live else { throw BackupError.backupChanged }
                let metadata = try primaryMetadata(live)
                guard metadata.schema <= schema else { throw BackupError.incompatible }
                let remote = try snapshotData(live)
                try await requireAccount(account, in: cloud)
                let confirmed = try await record(in: database, id: mainID, includeAsset: false)
                guard confirmed?.recordChangeTag == expected else { throw BackupError.backupChanged }
                let now = ISO8601DateFormatter().string(from: Date())
                let version = UUID().uuidString
                let copies: [[String: Any]] = [
                    ["key": "previous-device", "version": version, "savedAt": now,
                     "schemaVersion": schema, "reconciliationGeneration": metadata.generation, "payload": local],
                    ["key": "previous-cloud", "version": version,
                     "savedAt": live.modificationDate.map { ISO8601DateFormatter().string(from: $0) } ?? now,
                     "schemaVersion": metadata.schema, "reconciliationGeneration": metadata.generation, "payload": remote]
                ]
                // Preserve BOTH branches atomically on this device first. Cloud
                // writes on another device cannot replace this rescue file.
                try writeRescues(copies, slotID: slot, account: account)
                call.resolve(["protected": true])
            } catch { reject(call, error) }
        }
    }

    private var deviceIdentity: String {
        let key = "TensCloudDevice"
        if let stored = UserDefaults.standard.string(forKey: key) { return stored }
        let created = UUID().uuidString
        UserDefaults.standard.set(created, forKey: key)
        return created
    }

    private func requireForeground(slotID: String, account: String, database: CKDatabase) async throws {
        let id = recoveryID(slotID: slotID, account: account, key: "foreground")
        let lease = try await record(in: database, id: id, includeAsset: true)
        guard try snapshotData(lease) == deviceIdentity,
              let modified = lease?.modificationDate, Date().timeIntervalSince(modified) < 90 else {
            throw BackupError.anotherDevice
        }
    }

    // Each slot has a private roster in the existing asset schema. A recent
    // device can be present without agreeing. Only a verified local checkpoint
    // can acknowledge the current version. This ledger never deletes a save.
    private struct SnapshotPeer: Codable {
        var lastSeen: Double
        var version: String?
        var agreedSince: Double?
    }

    private func peers(_ item: CKRecord?) throws -> [String: SnapshotPeer] {
        guard item != nil else { return [:] }
        return try JSONDecoder().decode([String: SnapshotPeer].self, from: Data(snapshotData(item).utf8))
    }

    private func updateSnapshotPeer(slotID: String, account: String, cloud: CKContainer,
                                    agreedVersion: String?) async throws {
        let database = cloud.privateCloudDatabase
        let id = recoveryID(slotID: slotID, account: account, key: "snapshot-peers")
        let device = deviceIdentity
        let now = Date().timeIntervalSince1970
        let stampKey = "TensSnapshotPeer-\(account)-\(slotID)"
        let versionKey = stampKey + "-version"
        let cached = UserDefaults.standard.double(forKey: stampKey)
        let cachedVersion = UserDefaults.standard.string(forKey: versionKey)
        if now >= cached, now - cached < 1800, agreedVersion == nil || cachedVersion == agreedVersion { return }
        if now >= cached, now - cached < 300, cachedVersion != nil { return }
        for _ in 0..<2 {
            try await requireAccount(account, in: cloud)
            if let agreedVersion {
                let save = try await record(in: database, id: recordID(slotID: slotID, account: account), includeAsset: false)
                guard save?.recordChangeTag == agreedVersion else { return }
            }
            let recordEntry = try await record(in: database, id: id, includeAsset: true)
            var roster = try peers(recordEntry)
            // Age out bookkeeping only; actual snapshots and local branches
            // are never modified by roster cleanup.
            roster = roster.filter { $0.value.lastSeen > now - 90 * 86400 }
            var entry = roster[device] ?? SnapshotPeer(lastSeen: now, version: nil, agreedSince: nil)
            if now < entry.lastSeen {
                entry.version = nil
                entry.agreedSince = nil
            }
            entry.lastSeen = now
            if let agreedVersion, entry.version != agreedVersion || entry.agreedSince == nil {
                entry.version = agreedVersion
                entry.agreedSince = now
            }
            roster[device] = entry
            let file = FileManager.default.temporaryDirectory
                .appendingPathComponent("Tens-snapshot-peers-\(UUID().uuidString).json")
            defer { try? FileManager.default.removeItem(at: file) }
            try JSONEncoder().encode(roster).write(to: file, options: [.atomic, .completeFileProtection])
            let item = recordEntry ?? CKRecord(recordType: recordType, recordID: id)
            item["progress"] = CKAsset(fileURL: file)
            item["schemaVersion"] = NSNumber(value: 1)
            try await requireAccount(account, in: cloud)
            do {
                let result = try await database.modifyRecords(saving: [item], deleting: [],
                                                              savePolicy: .ifServerRecordUnchanged, atomically: true)
                guard let saved = result.saveResults[id] else { throw BackupError.server }
                _ = try saved.get()
                UserDefaults.standard.set(now, forKey: stampKey)
                if let agreedVersion { UserDefaults.standard.set(agreedVersion, forKey: versionKey) }
                else if entry.version == nil { UserDefaults.standard.removeObject(forKey: versionKey) }
                return
            } catch {
                if (singleRecordFailure(error) as? CKError)?.code != .serverRecordChanged { throw error }
            }
        }
    }

    @objc func acknowledgeSnapshot(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                let cloud = try container()
                let account = try await accountToken(in: cloud)
                guard account == call.getString("accountToken"),
                      let version = call.getString("version") else { throw BackupError.accountChanged }
                try await updateSnapshotPeer(slotID: slot, account: account, cloud: cloud, agreedVersion: version)
                call.resolve()
            } catch { reject(call, error) }
        }
    }

    // A private, per-slot short lease rather than a claim that iOS can
    // terminate the other copy. The server modification date expires an app
    // that was force-quit or lost its network before it could release.
    @objc func foreground(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                let cloud = try container()
                let account = try await accountToken(in: cloud)
                guard account == call.getString("accountToken") else { throw BackupError.accountChanged }
                let device = deviceIdentity
                let active = call.getBool("active") ?? false
                let database = cloud.privateCloudDatabase
                let id = recoveryID(slotID: slot, account: account, key: "foreground")
                for _ in 0..<2 {
                    let existing = try await record(in: database, id: id, includeAsset: true)
                    let owner = try? snapshotData(existing)
                    let otherIsActive = owner != nil && owner != "-" && owner != device &&
                        ((existing?.modificationDate).map { Date().timeIntervalSince($0) < 90 } ?? false)
                    if active && otherIsActive {
                        call.resolve(["otherActive": true])
                        try? await updateSnapshotPeer(slotID: slot, account: account, cloud: cloud, agreedVersion: nil)
                        return
                    }
                    if !active && owner != device {
                        call.resolve(["otherActive": false])
                        return
                    }
                    let file = FileManager.default.temporaryDirectory
                        .appendingPathComponent("Tens-foreground-\(UUID().uuidString).txt")
                    defer { try? FileManager.default.removeItem(at: file) }
                    try Data((active ? device : "-").utf8).write(to: file, options: [.atomic, .completeFileProtection])
                    let item = existing ?? CKRecord(recordType: recordType, recordID: id)
                    item["progress"] = CKAsset(fileURL: file)
                    item["schemaVersion"] = NSNumber(value: 1)
                    try await requireAccount(account, in: cloud)
                    do {
                        let result = try await database.modifyRecords(saving: [item], deleting: [],
                                                                      savePolicy: .ifServerRecordUnchanged, atomically: true)
                        guard let saved = result.saveResults[id] else { throw BackupError.server }
                        _ = try saved.get()
                        call.resolve(["otherActive": false])
                        if active { try? await updateSnapshotPeer(slotID: slot, account: account, cloud: cloud, agreedVersion: nil) }
                        return
                    } catch {
                        if (singleRecordFailure(error) as? CKError)?.code != .serverRecordChanged { throw error }
                    }
                }
                throw BackupError.backupChanged
            } catch { reject(call, error) }
        }
    }

    // Deliberately not UserDefaults / IDFV: a restored app backup on a
    // different phone must not adopt the origin device's writer identity.
    private func installationID() throws -> String {
        installationLock.lock()
        defer { installationLock.unlock() }
        let root = try FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask,
                                               appropriateFor: nil, create: true)
        var directory = root.appendingPathComponent("TensDeviceBackup", isDirectory: true)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        var settings = URLResourceValues()
        settings.isExcludedFromBackup = true
        try directory.setResourceValues(settings)
        let file = directory.appendingPathComponent("installation")
        if FileManager.default.fileExists(atPath: file.path) {
            let value = try String(contentsOf: file, encoding: .utf8)
            guard validInstallation(value) else { throw BackupError.invalid }
            return value
        }
        let id = UUID().uuidString.lowercased()
        try Data(id.utf8).write(to: file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
        return id
    }

    private func validInstallation(_ value: String) -> Bool {
        UUID(uuidString: value)?.uuidString.lowercased() == value
    }

    // Reuse the deployed record type/fields without adding a queryable index.
    // The v2 suffix cannot collide with any numeric v1 slot or recovery key.
    private func deviceScope(_ slot: String, _ installation: String) -> String {
        "\(slot)-device-v2-\(installation)"
    }

    private struct ListedInstallation: Codable {
        var model: String
        var updated: Double
        var nameRevision: Int? = nil
    }

    private func directoryID(_ account: String, _ slot: String) -> CKRecord.ID {
        recoveryID(slotID: slot, account: account, key: "device-directory-v2")
    }

    private func installedDevices(_ item: CKRecord?) throws -> [String: ListedInstallation] {
        guard let item else { return [:] }
        let devices = try JSONDecoder().decode([String: ListedInstallation].self, from: Data(snapshotData(item).utf8))
        guard devices.count <= 32, devices.keys.allSatisfy(validInstallation) else { throw BackupError.invalid }
        return devices
    }

    // Directory discovery is optional metadata, never a lease or save gate.
    // Re-read/retry on contention. Pruning lookup entries does not delete saves.
    private func registerInstallation(_ id: String, model: String, nameRevision: Int, slot: String, account: String,
                                      cloud: CKContainer, date: Date) async throws {
        let database = cloud.privateCloudDatabase
        let rid = directoryID(account, slot)
        for _ in 0..<4 {
            try await requireAccount(account, in: cloud)
            let old = try await record(in: database, id: rid, includeAsset: true)
            var entries = try installedDevices(old)
            let now = date.timeIntervalSince1970
            let current = entries[id]
            let previousRevision = current?.nameRevision ?? 0
            let newer = nameRevision >= previousRevision
            let effectiveModel = newer ? model : (current?.model ?? model)
            let effectiveRevision = max(previousRevision, nameRevision)
            if let current, current.model == effectiveModel, previousRevision == effectiveRevision,
               current.updated >= now - 3600 { return }
            entries[id] = ListedInstallation(model: effectiveModel, updated: now, nameRevision: effectiveRevision)
            if entries.count > 32,
               let oldest = entries.filter({ $0.key != id }).min(by: { $0.value.updated < $1.value.updated })?.key {
                entries.removeValue(forKey: oldest)
            }
            let file = FileManager.default.temporaryDirectory
                .appendingPathComponent("Tens-device-directory-\(UUID().uuidString).json")
            defer { try? FileManager.default.removeItem(at: file) }
            try JSONEncoder().encode(entries).write(to: file, options: [.atomic, .completeFileProtection])
            let item = old ?? CKRecord(recordType: recordType, recordID: rid)
            item["schemaVersion"] = NSNumber(value: 1)
            item["progress"] = CKAsset(fileURL: file)
            try await requireAccount(account, in: cloud)
            do {
                let result = try await database.modifyRecords(saving: [item], deleting: [],
                                                              savePolicy: .ifServerRecordUnchanged, atomically: true)
                guard let saved = result.saveResults[rid] else { throw BackupError.server }
                _ = try saved.get()
                return
            } catch {
                if (singleRecordFailure(error) as? CKError)?.code != .serverRecordChanged { throw error }
            }
        }
        throw BackupError.backupChanged
    }

    private func deviceModel() async -> String {
        // Use the generic model, never the user's personal device name.
        await MainActor.run { UIDevice.current.localizedModel }
    }

    private func deviceSummary(_ item: CKRecord, id: String, name: String) throws -> [String: Any] {
        guard let revision = item.recordChangeTag, let date = item.modificationDate else { throw BackupError.invalid }
        return ["id": id, "name": name, "version": revision, "schemaVersion": try primaryMetadata(item).schema,
                "savedAt": ISO8601DateFormatter().string(from: date)]
    }

    private func backupDeviceName(_ call: CAPPluginCall) async -> String {
        let alias = call.getString("deviceName")?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        let safe = alias.unicodeScalars.filter {
            !CharacterSet.controlCharacters.contains($0) && $0.value != 0x202E &&
            !(0x202A...0x202D).contains($0.value) && !(0x2066...0x2069).contains($0.value)
        }
        let value = String(String.UnicodeScalarView(safe)).prefix(40)
        if !value.isEmpty { return String(value) }
        return await deviceModel()
    }

    @objc func deviceRename(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                let local = try installationID()
                guard let account = call.getString("accountToken") else { throw BackupError.invalid }
                let cloud = try container()
                try await requireAccount(account, in: cloud)
                let id = recordID(slotID: deviceScope(slot, local), account: account)
                if let saved = try await record(in: cloud.privateCloudDatabase, id: id, includeAsset: false) {
                    try await registerInstallation(local, model: await backupDeviceName(call),
                                                   nameRevision: call.getInt("deviceNameRevision") ?? 0, slot: slot,
                                                   account: account, cloud: cloud, date: saved.modificationDate ?? Date())
                }
                try await requireAccount(account, in: cloud)
                call.resolve()
            } catch { reject(call, error) }
        }
    }

    @objc func deviceAccount(_ call: CAPPluginCall) {
        Task {
            do {
                let cloud = try container()
                let account = try await accountToken(in: cloud)
                call.resolve(["accountToken": account])
            } catch { reject(call, error) }
        }
    }

    @objc func deviceList(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                let local = try installationID()
                let cloud = try container()
                let account = try await accountToken(in: cloud)
                let database = cloud.privateCloudDatabase
                var devices = try installedDevices(try await record(in: database,
                    id: directoryID(account, slot), includeAsset: true))
                let model = await deviceModel()
                devices[local] = ListedInstallation(model: model, updated: 0)
                let scopes = devices.keys.sorted().map { ($0, recordID(slotID: deviceScope(slot, $0), account: account)) }
                let legacy = recordID(slotID: slot, account: account)
                let results = try await database.records(for: scopes.map { $0.1 } + [legacy],
                                                          desiredKeys: ["schemaVersion"])
                var entries: [[String: Any]] = try scopes.compactMap { pair in
                    guard let result = results[pair.1] else { throw BackupError.server }
                    switch result {
                    case .success(let item):
                        let label = devices[pair.0]?.model ?? "Apple device"
                        return try deviceSummary(item, id: pair.0,
                                                 name: pair.0 == local ? "This device" : "\(label) · \(pair.0.suffix(4).uppercased())")
                    case .failure(let error):
                        if (singleRecordFailure(error) as? CKError)?.code == .unknownItem { return nil }
                        throw error
                    }
                }
                if let result = results[legacy] {
                    switch result {
                    case .success(let item): entries.append(try deviceSummary(item, id: "legacy", name: "Previous shared iCloud save"))
                    case .failure(let error):
                        if (singleRecordFailure(error) as? CKError)?.code != .unknownItem { throw error }
                    }
                }
                try await requireAccount(account, in: cloud)
                call.resolve(["accountToken": account, "localId": local, "entries": entries])
            } catch { reject(call, error) }
        }
    }

    @objc func deviceBackup(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                let local = try installationID()
                guard let account = call.getString("accountToken"), let data = call.getString("payload"),
                      !data.isEmpty, let schema = call.getInt("schemaVersion"), schema > 0, schema < reconciliationStride else {
                    throw BackupError.invalid
                }
                guard data.utf8.count <= maxBackupBytes else { throw BackupError.tooLarge }
                let cloud = try container()
                try await requireAccount(account, in: cloud)
                let database = cloud.privateCloudDatabase
                let scope = deviceScope(slot, local)
                let rid = recordID(slotID: scope, account: account)
                let existing = try await record(in: database, id: rid, includeAsset: false)
                let expected = call.getString("version")
                guard (existing == nil && expected == nil) ||
                      (expected != nil && existing?.recordChangeTag == expected) else { throw BackupError.backupChanged }
                if let existing, try primaryMetadata(existing).schema > schema { throw BackupError.incompatible }
                let file = FileManager.default.temporaryDirectory.appendingPathComponent("Tens-device-\(UUID().uuidString).json")
                defer { try? FileManager.default.removeItem(at: file) }
                try Data(data.utf8).write(to: file, options: [.atomic, .completeFileProtection])
                let item = existing ?? CKRecord(recordType: recordType, recordID: rid)
                item["schemaVersion"] = NSNumber(value: schema)
                item["progress"] = CKAsset(fileURL: file)
                try await requireAccount(account, in: cloud)
                let results = try await database.modifyRecords(saving: [item], deleting: [],
                                                               savePolicy: .ifServerRecordUnchanged, atomically: true)
                guard let result = results.saveResults[rid] else { throw BackupError.server }
                let saved = try result.get()
                try await requireAccount(account, in: cloud)
                call.resolve(try deviceSummary(saved, id: local, name: "This device"))
                if let date = saved.modificationDate {
                    let model = await backupDeviceName(call)
                    try? await registerInstallation(local, model: model, nameRevision: call.getInt("deviceNameRevision") ?? 0,
                                                    slot: slot, account: account, cloud: cloud, date: date)
                    let stamp = Int(date.timeIntervalSince1970 / 3600)
                    let key = "TensCloudHistoryHour-\(account)-\(scope)"
                    if UserDefaults.standard.integer(forKey: key) != stamp {
                        do {
                            try await archive(data, schema: schema, slotID: scope, account: account, cloud: cloud, date: date)
                            UserDefaults.standard.set(stamp, forKey: key)
                        } catch { /* Historical sampling never rolls back an accepted backup. */ }
                    }
                }
            } catch { reject(call, error) }
        }
    }

    @objc func deviceHistory(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                guard let account = call.getString("accountToken"),
                      let source = call.getString("sourceId"),
                      source == "legacy" || validInstallation(source) else { throw BackupError.invalid }
                let scope = source == "legacy" ? slot : deviceScope(slot, source)
                let cloud = try container()
                try await requireAccount(account, in: cloud)
                let keys = recoveryKeys()
                let ids = keys.map { recoveryID(slotID: scope, account: account, key: $0) }
                let result = try await cloud.privateCloudDatabase.records(for: ids, desiredKeys: ["schemaVersion"])
                var entries = try zip(keys, ids).compactMap { pair -> [String: Any]? in
                    guard let item = result[pair.1], let value = try? item.get() else { return nil }
                    var info = try deviceSummary(value, id: source, name: "Timed snapshot")
                    info["snapshotKey"] = pair.0
                    return info
                }
                if source == "legacy", let shared = try await record(in: cloud.privateCloudDatabase,
                    id: recordID(slotID: slot, account: account), includeAsset: false) {
                    let generation = try primaryMetadata(shared).generation
                    for copy in try rescues(slotID: slot, account: account, generation: generation) {
                        guard let key = copy["key"] as? String,
                              key == "previous-device" || key == "previous-cloud" else { continue }
                        var summary = copy
                        summary.removeValue(forKey: "payload")
                        summary["id"] = source
                        summary["name"] = "Protected copy"
                        summary["snapshotKey"] = key
                        entries.append(summary)
                    }
                }
                try await requireAccount(account, in: cloud)
                call.resolve(["entries": entries])
            } catch { reject(call, error) }
        }
    }

    @objc func deviceRead(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                guard let account = call.getString("accountToken"), let revision = call.getString("version"),
                      let source = call.getString("sourceId"),
                      source == "legacy" || validInstallation(source) else { throw BackupError.invalid }
                let scope = source == "legacy" ? slot : deviceScope(slot, source)
                let cloud = try container()
                try await requireAccount(account, in: cloud)
                if source == "legacy", let key = call.getString("snapshotKey"),
                   key == "previous-device" || key == "previous-cloud" {
                    guard let shared = try await record(in: cloud.privateCloudDatabase,
                        id: recordID(slotID: slot, account: account), includeAsset: false) else {
                        throw BackupError.backupChanged
                    }
                    let generation = try primaryMetadata(shared).generation
                    guard let copy = try rescues(slotID: slot, account: account, generation: generation).first(where: {
                        $0["key"] as? String == key && $0["version"] as? String == revision
                    }), let payload = copy["payload"] as? String, !payload.isEmpty,
                        payload.utf8.count <= maxBackupBytes else { throw BackupError.backupChanged }
                    try await requireAccount(account, in: cloud)
                    call.resolve(["payload": payload])
                    return
                }
                let id: CKRecord.ID
                if let key = call.getString("snapshotKey") {
                    guard recoveryKeys().contains(key) else { throw BackupError.invalid }
                    id = recoveryID(slotID: scope, account: account, key: key)
                } else { id = recordID(slotID: scope, account: account) }
                let item = try await record(in: cloud.privateCloudDatabase, id: id, includeAsset: true)
                guard item?.recordChangeTag == revision else { throw BackupError.backupChanged }
                let data = try snapshotData(item)
                try await requireAccount(account, in: cloud)
                call.resolve(["payload": data])
            } catch { reject(call, error) }
        }
    }

    // Online saves have their own known record name, never a legacy device or
    // shared-backup record. The deployed private Asset schema is sufficient.
    // The native GameKit player and CloudKit account jointly scope this record;
    // the WebView cannot choose arbitrary account or player identifiers.
    private struct OnlineClaim: Codable, Equatable {
        let fromMs: Int64
        let toMs: Int64
        let percent: Int
    }

    private struct OnlineMigrationProof: Codable, Equatable {
        let sourceId: String
        let fingerprint: String
    }

    private struct OnlineMigrationBinding: Codable {
        let format: Int
        let playerToken: String
    }

    private struct OnlineEnvelope: Codable {
        let format: Int
        let revision: Int64
        let epoch: Int64
        let writer: String?
        let cursorMs: Int64?
        let progress: String
        let buyUnitMode: Bool
        let operationId: String
        let operationKind: String
        let claim: OnlineClaim?
        let migrationProof: OnlineMigrationProof?
    }

    private let maxOnlineInteger: Int64 = 9_007_199_254_740_991

    @MainActor
    private func onlinePlayerToken() throws -> String {
        let player = GKLocalPlayer.local
        guard player.isAuthenticated, player.scopedIDsArePersistent(), !player.gamePlayerID.isEmpty else {
            throw BackupError.noAccount
        }
        return SHA256.hash(data: Data(player.gamePlayerID.utf8)).map { String(format: "%02x", $0) }.joined()
    }

    private func requireOnlineIdentity(_ account: String, _ player: String, in cloud: CKContainer) async throws {
        try await requireAccount(account, in: cloud)
        guard try await onlinePlayerToken() == player else { throw BackupError.accountChanged }
    }

    private func onlineRecordID(slot: String, account: String, player: String) -> CKRecord.ID {
        // This bridge is currently compiled for the verified Internal Only
        // TestFlight lane. Do not reuse its test records for production.
        CKRecord.ID(recordName: "tens-online-internal-v1-\(account)-\(player)-slot-\(slot)")
    }

    private func onlineDate(_ record: CKRecord) throws -> Int64 {
        guard let date = record.modificationDate else { throw BackupError.invalid }
        let milliseconds = date.timeIntervalSince1970 * 1000
        guard milliseconds > 0, milliseconds <= Double(maxOnlineInteger) else { throw BackupError.invalid }
        return Int64(milliseconds.rounded(.down))
    }

    private func validMigrationProof(_ proof: OnlineMigrationProof) -> Bool {
        (proof.sourceId == "legacy" || validInstallation(proof.sourceId)) &&
            proof.fingerprint.count == 64 &&
            proof.fingerprint.allSatisfy({ "0123456789abcdef".contains($0) })
    }

    private func onlineMigrationIDs(_ proof: OnlineMigrationProof, account: String, slot: String) throws -> [CKRecord.ID] {
        guard validMigrationProof(proof) else { throw BackupError.invalid }
        // Intentionally exclude Game Center identity from the names: devices
        // sharing an Apple account must agree which player owns each old lineage
        // and each exact legacy payload. This is separate from the game record.
        return [
            CKRecord.ID(recordName: "tens-online-internal-migration-source-v1-\(account)-slot-\(slot)-\(proof.sourceId)"),
            CKRecord.ID(recordName: "tens-online-internal-migration-content-v1-\(account)-slot-\(slot)-\(proof.fingerprint)")
        ]
    }

    private func verifyMigrationOwner(_ item: CKRecord, player: String) throws {
        guard let schema = (item["schemaVersion"] as? NSNumber)?.intValue, schema == 1,
              let binding = try? JSONDecoder().decode(OnlineMigrationBinding.self, from: Data(snapshotData(item).utf8)),
              binding.format == 1 else { throw BackupError.invalid }
        guard binding.playerToken == player else { throw BackupError.migrationClaimed }
    }

    private func ensureMigrationOwner(_ id: CKRecord.ID, player: String, account: String,
                                      cloud: CKContainer) async throws {
        try await requireOnlineIdentity(account, player, in: cloud)
        let database = cloud.privateCloudDatabase
        if let item = try await record(in: database, id: id, includeAsset: true) {
            try verifyMigrationOwner(item, player: player)
            return
        }
        let file = FileManager.default.temporaryDirectory.appendingPathComponent("Tens-migration-\(UUID().uuidString).json")
        defer { try? FileManager.default.removeItem(at: file) }
        let bytes = try JSONEncoder().encode(OnlineMigrationBinding(format: 1, playerToken: player))
        try bytes.write(to: file, options: [.atomic, .completeFileProtection])
        let item = CKRecord(recordType: recordType, recordID: id)
        item["progress"] = CKAsset(fileURL: file)
        item["schemaVersion"] = NSNumber(value: 1)
        do {
            let results = try await database.modifyRecords(saving: [item], deleting: [],
                                                            savePolicy: .ifServerRecordUnchanged, atomically: true)
            guard let result = results.saveResults[id] else { throw BackupError.server }
            _ = try result.get()
        } catch {
            // A network failure or another installation racing the claim is
            // not permission to overwrite. Resolve only from a confirmed read.
            try await requireOnlineIdentity(account, player, in: cloud)
            guard let found = try await record(in: database, id: id, includeAsset: true) else { throw error }
            try verifyMigrationOwner(found, player: player)
            return
        }
        try await requireOnlineIdentity(account, player, in: cloud)
        guard let acknowledged = try await record(in: database, id: id, includeAsset: true) else {
            throw BackupError.server
        }
        try verifyMigrationOwner(acknowledged, player: player)
    }

    @objc func claimOnlineMigration(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try inputs(for: call)
                guard slot == "0" else { throw BackupError.onlineSlotLocked }
                guard let account = call.getString("accountToken"), let player = call.getString("playerToken"),
                      let selectedSource = call.getString("sourceId"), let raw = call.getString("rawPayload"),
                      !raw.isEmpty, raw.utf8.count <= maxBackupBytes else { throw BackupError.invalid }
                let cloud = try container()
                try await requireOnlineIdentity(account, player, in: cloud)
                let source: String
                if selectedSource == "local" {
                    source = try installationID()
                } else {
                    guard selectedSource == "legacy" || validInstallation(selectedSource),
                          let version = call.getString("sourceVersion") else { throw BackupError.invalid }
                    source = selectedSource
                    let legacyScope = source == "legacy" ? slot : deviceScope(slot, source)
                    let id = recordID(slotID: legacyScope, account: account)
                    guard let item = try await record(in: cloud.privateCloudDatabase, id: id, includeAsset: true),
                          item.recordChangeTag == version, try snapshotData(item) == raw else { throw BackupError.backupChanged }
                }
                let fingerprint = SHA256.hash(data: Data(raw.utf8)).map { String(format: "%02x", $0) }.joined()
                let proof = OnlineMigrationProof(sourceId: source, fingerprint: fingerprint)
                let ids = try onlineMigrationIDs(proof, account: account, slot: slot)
                // Check BOTH existing immutable claims before reserving either.
                for id in ids {
                    if let item = try await record(in: cloud.privateCloudDatabase, id: id, includeAsset: true) {
                        try verifyMigrationOwner(item, player: player)
                    }
                }
                // These claims precede canonical initialization. A partial
                // reservation can only be reused by the same player, never
                // stolen by another scope after a timeout. No legacy record is changed.
                for id in ids {
                    try await ensureMigrationOwner(id, player: player, account: account, cloud: cloud)
                }
                try await requireOnlineIdentity(account, player, in: cloud)
                call.resolve(["sourceId": proof.sourceId, "fingerprint": proof.fingerprint])
            } catch { reject(call, error) }
        }
    }

    private func onlineEnvelope(_ payload: String) throws -> OnlineEnvelope {
        guard !payload.isEmpty, payload.utf8.count <= maxBackupBytes else { throw BackupError.tooLarge }
        let envelope: OnlineEnvelope
        do { envelope = try JSONDecoder().decode(OnlineEnvelope.self, from: Data(payload.utf8)) }
        catch { throw BackupError.invalid }
        guard envelope.format == 1, envelope.revision >= 0, envelope.revision <= maxOnlineInteger,
              envelope.epoch >= 0, envelope.epoch <= maxOnlineInteger,
              envelope.writer.map(validInstallation) ?? true,
              envelope.cursorMs.map({ $0 > 0 && $0 <= maxOnlineInteger }) ?? true,
              !envelope.progress.isEmpty, !envelope.operationId.isEmpty, envelope.operationId.count <= 128,
              ["initialize", "acquire", "checkpoint", "offlineClaim", "release", "reset", "accountUpdate"].contains(envelope.operationKind)
              else { throw BackupError.invalid }
        if let proof = envelope.migrationProof, !validMigrationProof(proof) {
            throw BackupError.invalid
        }
        if envelope.operationKind == "offlineClaim" {
            guard let claim = envelope.claim, claim.fromMs > 0, claim.toMs >= claim.fromMs,
                  claim.toMs <= maxOnlineInteger, [50, 100].contains(claim.percent) else { throw BackupError.invalid }
        } else if envelope.claim != nil { throw BackupError.invalid }
        if envelope.operationKind == "accountUpdate" {
            guard envelope.writer == nil, envelope.cursorMs != nil, envelope.revision > 0,
                  !envelope.buyUnitMode, envelope.migrationProof == nil else { throw BackupError.invalid }
        }
        if envelope.operationKind == "reset" {
            guard envelope.cursorMs == nil, envelope.writer != nil, envelope.epoch > 0, envelope.revision > 0 else { throw BackupError.invalid }
        }
        return envelope
    }

    // The checks below are a fence for honest clients and protocol mistakes,
    // not server-authoritative anti-cheat. The single server change tag makes
    // the transition indivisible; no expiry check on a separate lease can race.
    private func validateOnlineTransition(_ next: OnlineEnvelope, previous: OnlineEnvelope?,
                                          record: CKRecord?, writer: String, allowTakeover: Bool) throws {
        guard let old = previous, let record else {
            guard previous == nil, record == nil, next.operationKind == "initialize",
                  next.revision == 0, next.epoch == 0, next.writer == nil, next.cursorMs == nil else {
                throw BackupError.invalid
            }
            return
        }
        guard old.revision < maxOnlineInteger, next.revision == old.revision + 1,
              next.operationId != old.operationId, next.migrationProof == old.migrationProof else { throw BackupError.backupChanged }
        let serverDate = try onlineDate(record)
        let cursor = old.cursorMs ?? serverDate
        switch next.operationKind {
        case "acquire":
            guard old.epoch < maxOnlineInteger, next.epoch == old.epoch + 1, next.writer == writer,
                  next.progress == old.progress, next.buyUnitMode == old.buyUnitMode, next.cursorMs == cursor else { throw BackupError.invalid }
            guard old.writer == nil || old.writer == writer || allowTakeover else { throw BackupError.anotherDevice }
        case "reset":
            guard old.writer == writer, old.epoch < maxOnlineInteger, next.epoch == old.epoch + 1,
                  old.operationKind != "acquire", next.writer == writer, next.cursorMs == nil,
                  next.buyUnitMode == old.buyUnitMode else { throw BackupError.invalid }
        case "checkpoint", "offlineClaim", "release":
            guard old.writer == writer, next.epoch == old.epoch else { throw BackupError.backupChanged }
            if next.operationKind == "release" {
                guard next.writer == nil, next.progress == old.progress, next.buyUnitMode == old.buyUnitMode, next.cursorMs == cursor else {
                    throw BackupError.invalid
                }
            } else {
                guard next.writer == writer else { throw BackupError.invalid }
                if next.operationKind == "offlineClaim" {
                    guard next.cursorMs == nil, old.operationKind == "acquire", let claim = next.claim,
                          claim.fromMs == cursor, claim.toMs == serverDate, next.buyUnitMode == old.buyUnitMode else { throw BackupError.backupChanged }
                } else {
                    // Only a previously acknowledged server interval may be
                    // settled. The commit's new server date is NOT credited
                    // until a later operation accounts for that elapsed time.
                    guard old.operationKind != "acquire", let settled = next.cursorMs,
                          settled >= cursor, settled <= serverDate,
                          settled - cursor <= 5_000, (settled - cursor) % 100 == 0 else {
                        throw BackupError.invalid
                    }
                }
            }
        default: throw BackupError.invalid
        }
    }

    // Reserved online-only account metadata record; never pass this ID to the
    // legacy backup APIs, which continue to accept numeric slots only.
    private func onlineInputs(for call: CAPPluginCall) throws -> String {
        if call.getString("slotId") == "account" { return "account" }
        let slot = try inputs(for: call)
        // Native Supporter slot products do not exist. Neither legacy web
        // codes nor an isolated Dev save can authorize a numbered cloud slot.
        guard slot == "0" else { throw BackupError.onlineSlotLocked }
        return slot
    }

    private struct OnlineMinuteSpend: Codable, Equatable {
        let matchId: String
        let requestId: String
    }

    private struct OnlineAccountBank: Codable, Equatable {
        var balance: Int
        var accruedAtMs: Int64?
        var spent: [OnlineMinuteSpend]
        var practiceUseId: String?
    }

    private struct OnlineAccountMetadata: Codable, Equatable {
        let format: Int
        var names: [String: String]
        var bank: OnlineAccountBank
    }

    private func validOnlineSlotName(_ value: String) -> Bool {
        !value.isEmpty && value.utf8.count <= 128 &&
            value.trimmingCharacters(in: .whitespacesAndNewlines) == value &&
            value.unicodeScalars.allSatisfy({ $0.value >= 32 && $0.value != 127 })
    }

    private func validMinuteMatchID(_ value: String) -> Bool {
        value.range(of: "^match-v[1-9][0-9]*-[0-9a-f]{32}$", options: .regularExpression) != nil
    }

    private func onlineAccountMetadata(_ payload: String) throws -> OnlineAccountMetadata {
        let metadata = try JSONDecoder().decode(OnlineAccountMetadata.self, from: Data(payload.utf8))
        let bank = metadata.bank
        guard metadata.format == 1, Set(metadata.names.keys) == Set(["0", "1", "2"]),
              metadata.names.values.allSatisfy(validOnlineSlotName),
              (0...10).contains(bank.balance),
              bank.accruedAtMs.map({ $0 > 0 && $0 <= maxOnlineInteger }) ?? true,
              bank.spent.count <= 80_000,
              bank.spent.allSatisfy({ validMinuteMatchID($0.matchId) && validInstallation($0.requestId) }),
              Set(bank.spent.map(\.matchId)).count == bank.spent.count,
              Set(bank.spent.map(\.requestId)).count == bank.spent.count,
              bank.practiceUseId.map(validInstallation) ?? true else { throw BackupError.invalid }
        return metadata
    }

    private func settleOnlineAccount(_ metadata: OnlineAccountMetadata, from cursor: Int64, through observed: Int64) throws -> OnlineAccountMetadata {
        guard cursor > 0, observed >= cursor else { throw BackupError.invalid }
        var next = metadata
        let accrued = metadata.bank.accruedAtMs ?? cursor
        guard accrued <= observed else { throw BackupError.invalid }
        if metadata.bank.balance == 10 {
            next.bank.accruedAtMs = accrued
            return next
        }
        let interval: Int64 = 3_600_000
        let gained = (observed - accrued) / interval
        let balance = min(10, metadata.bank.balance + Int(gained))
        next.bank.balance = balance
        next.bank.accruedAtMs = balance == 10 ? observed : accrued + gained * interval
        return next
    }

    // Account economics cannot be modified by an opaque numbered-game reducer.
    // Every allowed delta is recomputed from the prior CloudKit date and exact
    // metadata. Labels never grant an entitlement. A paid match ID and its
    // admission token survive all subsequent writes, so a different match
    // session cannot replay the receipt as another attempt.
    private func validateOnlineAccountTransition(_ next: OnlineEnvelope, previous: OnlineEnvelope?,
                                                 record: CKRecord?) throws {
        guard next.operationKind != "reset", next.migrationProof == nil, !next.buyUnitMode else { throw BackupError.invalid }
        let selected = try onlineAccountMetadata(next.progress)
        guard let old = previous, let record else {
            guard next.operationKind == "initialize", selected.bank.balance == 1,
                  selected.bank.accruedAtMs == nil, selected.bank.spent.isEmpty,
                  selected.bank.practiceUseId == nil else { throw BackupError.invalid }
            return
        }
        if next.operationKind == "acquire" || next.operationKind == "release" { return }
        let observed = try onlineDate(record)
        let cursor = old.cursorMs ?? observed
        let settled = try settleOnlineAccount(onlineAccountMetadata(old.progress), from: cursor, through: observed)
        if next.operationKind == "offlineClaim" {
            guard next.claim?.percent == 50, selected == settled else { throw BackupError.invalid }
            return
        }
        guard (next.operationKind == "checkpoint" && next.cursorMs == cursor) ||
              (next.operationKind == "accountUpdate" && old.writer == nil && next.writer == nil &&
               next.epoch == old.epoch && next.cursorMs == observed && selected.names == settled.names) else { throw BackupError.invalid }
        if selected == settled { return }
        if selected.bank == settled.bank {
            // Exactly one metadata label change; never unlock a new game slot.
            guard selected.names.keys.filter({ selected.names[$0] != settled.names[$0] }) == ["0"] else {
                throw BackupError.invalid
            }
            return
        }
        guard selected.names == settled.names else { throw BackupError.invalid }
        if selected.bank.practiceUseId != settled.bank.practiceUseId, settled.bank.practiceUseId == nil {
            var expected = settled
            expected.bank.practiceUseId = selected.bank.practiceUseId
            guard selected == expected else { throw BackupError.invalid }
            return
        }
        guard let entry = selected.bank.spent.last, settled.bank.balance > 0,
              !settled.bank.spent.contains(where: { $0.matchId == entry.matchId || $0.requestId == entry.requestId }),
              settled.bank.spent.count < 80_000 else { throw BackupError.invalid }
        var expected = settled
        expected.bank.spent.append(entry)
        expected.bank.balance -= 1
        if settled.bank.balance == 10 { expected.bank.accruedAtMs = observed }
        guard selected == expected else { throw BackupError.invalid }
    }

    // Native Watch admission shares the exact account record but not the
    // WebView's short-lived writer lease. A single CAS never leaves a new
    // lease stranded if iOS suspends the background message handler.
    // The scope stays inside the phone; only an ephemeral relay token and
    // confirmed status are returned to the paired Watch.
    private struct WatchAccountScope: Equatable {
        let account: String
        let player: String
    }

    struct WatchAccountStatus {
        let token: String
        let balance: Int
        let nextAt: Int64?
        let observedAt: Int64
        let practiceUsed: Bool
        let accepted: Bool
    }

    enum WatchAccountCommand {
        case refresh
        case free(requestID: String)
        case bot(matchID: String, requestID: String)
    }

    var watchCanonicalConfigured: Bool {
        configured && Bundle.main.object(forInfoDictionaryKey: "TensCanonicalWatchEnabled") as? String == "YES"
    }

    // A process-random Watch client ID + a backup-excluded phone secret
    // bind an opaque token to the exact current Apple account and player.
    // It survives phone process termination without granting a new Watch
    // process access to an old visible round or leaking account identifiers.
    private func watchSecret() throws -> SymmetricKey {
        installationLock.lock()
        defer { installationLock.unlock() }
        let root = try FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask,
                                                appropriateFor: nil, create: true)
        var dir = root.appendingPathComponent("TensWatchRelay", isDirectory: true)
        try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try dir.setResourceValues(values)
        let file = dir.appendingPathComponent("secret")
        if FileManager.default.fileExists(atPath: file.path) {
            let bytes = try Data(contentsOf: file)
            guard bytes.count == 32 else { throw BackupError.invalid }
            return SymmetricKey(data: bytes)
        }
        let key = SymmetricKey(size: .bits256)
        try key.withUnsafeBytes { try Data($0).write(to: file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication]) }
        return key
    }

    private func watchToken(scope: WatchAccountScope, clientID: String) throws -> String {
        guard validInstallation(clientID) else { throw BackupError.invalid }
        let key = try watchSecret()
        let material = try JSONSerialization.data(withJSONObject: ["tens-watch-account-v1", scope.account, scope.player, clientID])
        return HMAC<SHA256>.authenticationCode(for: material, using: key).map { String(format: "%02x", $0) }.joined()
    }

    private func encodeWatchAccount(_ metadata: OnlineAccountMetadata) throws -> String {
        // JSONEncoder omits nil optionals; the shared JS model requires
        // explicit nulls. Do not produce a record the phone cannot decode.
        let bank = metadata.bank
        let value: [String: Any] = [
            "format": metadata.format, "names": metadata.names,
            "bank": [
                "balance": bank.balance,
                "accruedAtMs": bank.accruedAtMs.map { $0 as Any } ?? NSNull(),
                "spent": bank.spent.map { ["matchId": $0.matchId, "requestId": $0.requestId] },
                "practiceUseId": bank.practiceUseId.map { $0 as Any } ?? NSNull()
            ] as [String: Any]
        ]
        return String(decoding: try JSONSerialization.data(withJSONObject: value), as: UTF8.self)
    }

    private func nativeWatchCAS(_ record: CKRecord, in database: CKDatabase, cloud: CKContainer,
                                scope: WatchAccountScope, selected: OnlineAccountMetadata) async throws -> (CKRecord, Int64) {
        try Task.checkCancellation()
        let old = try onlineEnvelope(snapshotData(record))
        let observed = try onlineDate(record)
        guard old.writer == nil, old.revision < maxOnlineInteger,
              let schema = (record["schemaVersion"] as? NSNumber)?.intValue, (1...3).contains(schema) else {
            throw BackupError.anotherDevice
        }
        let operationID = UUID().uuidString.lowercased()
        let progress = try encodeWatchAccount(selected)
        let json: [String: Any] = [
            "format": 1, "revision": old.revision + 1, "epoch": old.epoch,
            "writer": NSNull(), "cursorMs": observed, "progress": progress,
            "buyUnitMode": false, "operationId": operationID, "operationKind": "accountUpdate",
            "claim": NSNull(), "migrationProof": NSNull()
        ]
        let payload = String(decoding: try JSONSerialization.data(withJSONObject: json), as: UTF8.self)
        let next = try onlineEnvelope(payload)
        guard next.revision == old.revision + 1, old.migrationProof == nil,
              next.epoch == old.epoch, next.operationId != old.operationId else { throw BackupError.invalid }
        try validateOnlineAccountTransition(next, previous: old, record: record)
        let file = FileManager.default.temporaryDirectory.appendingPathComponent("Tens-watch-account-\(UUID().uuidString).json")
        defer { try? FileManager.default.removeItem(at: file) }
        // Account metadata only. Allow a reachable paired Watch to use the
        // phone while locked after its first unlock, never before.
        try Data(payload.utf8).write(to: file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
        record["progress"] = CKAsset(fileURL: file)
        try await requireOnlineIdentity(scope.account, scope.player, in: cloud)
        try Task.checkCancellation()
        let result = try await database.modifyRecords(saving: [record], deleting: [],
                                                      savePolicy: .ifServerRecordUnchanged, atomically: true)
        guard let saved = result.saveResults[record.recordID] else { throw BackupError.server }
        let confirmed = try saved.get()
        guard confirmed.recordChangeTag != nil else { throw BackupError.server }
        try await requireOnlineIdentity(scope.account, scope.player, in: cloud)
        try Task.checkCancellation()
        return (confirmed, try onlineDate(confirmed))
    }

    // Refresh first advances the server observation even after a long period
    // of inactivity. The second CAS credits only that previously observed time
    // and optionally spends exactly one admission. No device clock or WebView
    // cached balance is used. A failed/unknown reply is never 'success'.
    func watchAccount(_ command: WatchAccountCommand, clientID: String, expectedToken: String?) async throws -> WatchAccountStatus {
        guard watchCanonicalConfigured else { throw BackupError.unavailable }
        try Task.checkCancellation()
        let cloud = try container()
        let account = try await accountToken(in: cloud)
        let player = try await onlinePlayerToken()
        let scope = WatchAccountScope(account: account, player: player)
        let token = try watchToken(scope: scope, clientID: clientID)
        if let expectedToken, expectedToken != token { throw BackupError.accountChanged }
        switch command {
        case .refresh: break
        case .free, .bot: guard expectedToken != nil else { throw BackupError.accountChanged }
        }
        let database = cloud.privateCloudDatabase
        let id = onlineRecordID(slot: "account", account: scope.account, player: scope.player)
        guard let first = try await record(in: database, id: id, includeAsset: true) else {
            // The phone must establish the canonical account (including its
            // legacy labels) first. Do not forge or import a Watch-local bank.
            throw BackupError.unavailable
        }
        let initial = try onlineEnvelope(snapshotData(first))
        guard initial.writer == nil else { throw BackupError.anotherDevice }
        let firstDate = try onlineDate(first)
        let settled = try settleOnlineAccount(onlineAccountMetadata(initial.progress), from: initial.cursorMs ?? firstDate, through: firstDate)
        // Prime the CloudKit server clock even when the asset has been idle.
        _ = try await nativeWatchCAS(first, in: database, cloud: cloud, scope: scope, selected: settled)
        guard let current = try await record(in: database, id: id, includeAsset: true) else { throw BackupError.server }
        let before = try onlineEnvelope(snapshotData(current))
        guard before.writer == nil else { throw BackupError.anotherDevice }
        let observed = try onlineDate(current)
        var selected = try settleOnlineAccount(onlineAccountMetadata(before.progress), from: before.cursorMs ?? observed, through: observed)
        var accepted = true
        switch command {
        case .refresh: break
        case .free(let request):
            guard expectedToken != nil, validInstallation(request) else { throw BackupError.invalid }
            if let existing = selected.bank.practiceUseId { accepted = existing == request }
            else { selected.bank.practiceUseId = request }
        case .bot(let match, let request):
            guard expectedToken != nil, validMinuteMatchID(match), validInstallation(request) else { throw BackupError.invalid }
            if let previous = selected.bank.spent.first(where: { $0.matchId == match }) {
                accepted = previous.requestId == request
            } else if selected.bank.balance == 0 || selected.bank.spent.count >= 80_000 ||
                        selected.bank.spent.contains(where: { $0.requestId == request }) {
                accepted = false
            } else {
                if selected.bank.balance == 10 { selected.bank.accruedAtMs = observed }
                selected.bank.balance -= 1
                selected.bank.spent.append(OnlineMinuteSpend(matchId: match, requestId: request))
            }
        }
        let (_, confirmedAt) = try await nativeWatchCAS(current, in: database, cloud: cloud, scope: scope, selected: selected)
        return WatchAccountStatus(token: token, balance: selected.bank.balance,
                                  nextAt: selected.bank.balance == 10 ? nil : selected.bank.accruedAtMs.map { $0 + 3_600_000 },
                                  observedAt: confirmedAt, practiceUsed: selected.bank.practiceUseId != nil, accepted: accepted)
    }

    private func onlineResponse(_ existing: CKRecord?, account: String, player: String,
                                writer: String) throws -> [String: Any] {
        var reply: [String: Any] = ["accountToken": account, "playerToken": player, "writer": writer]
        if let existing {
            guard let version = existing.recordChangeTag else { throw BackupError.invalid }
            let payload = try snapshotData(existing)
            _ = try onlineEnvelope(payload)
            reply["version"] = version
            reply["savedAtMs"] = try onlineDate(existing)
            reply["payload"] = payload
        }
        return reply
    }

    @objc func onlineRead(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try onlineInputs(for: call)
                let cloud = try container()
                let account = try await accountToken(in: cloud)
                let player = try await onlinePlayerToken()
                let writer = try installationID()
                let id = onlineRecordID(slot: slot, account: account, player: player)
                let existing = try await record(in: cloud.privateCloudDatabase, id: id, includeAsset: true)
                let reply = try onlineResponse(existing, account: account, player: player, writer: writer)
                if let existing {
                    let envelope = try onlineEnvelope(snapshotData(existing))
                    if slot == "account" { _ = try onlineAccountMetadata(envelope.progress) }
                    else if envelope.operationKind == "accountUpdate" { throw BackupError.invalid }
                }
                try await requireOnlineIdentity(account, player, in: cloud)
                call.resolve(reply)
            } catch { reject(call, error) }
        }
    }

    @objc func onlineCommit(_ call: CAPPluginCall) {
        Task {
            do {
                let slot = try onlineInputs(for: call)
                guard let account = call.getString("accountToken"), let player = call.getString("playerToken"),
                      let payload = call.getString("payload"), let schema = call.getInt("schemaVersion"),
                      schema > 0, schema < reconciliationStride else { throw BackupError.invalid }
                let next = try onlineEnvelope(payload)
                // Only the native paired-Watch path may construct a lease-free account update.
                guard next.operationKind != "accountUpdate" else { throw BackupError.invalid }
                let expected = call.getString("version")
                let cloud = try container()
                try await requireOnlineIdentity(account, player, in: cloud)
                let writer = try installationID()
                let database = cloud.privateCloudDatabase
                let id = onlineRecordID(slot: slot, account: account, player: player)
                let existing = try await record(in: database, id: id, includeAsset: true)
                guard (existing == nil && expected == nil) ||
                      (expected != nil && existing?.recordChangeTag == expected) else {
                    throw BackupError.backupChanged
                }
                if let existing {
                    guard let storedSchema = (existing["schemaVersion"] as? NSNumber)?.intValue,
                          storedSchema > 0, storedSchema <= schema else { throw BackupError.incompatible }
                }
                let old = try existing.map { try onlineEnvelope(snapshotData($0)) }
                try validateOnlineTransition(next, previous: old, record: existing, writer: writer,
                                             allowTakeover: call.getBool("allowTakeover") == true)
                if slot == "account" {
                    try validateOnlineAccountTransition(next, previous: old, record: existing)
                }
                if old == nil, let proof = next.migrationProof {
                    for claimID in try onlineMigrationIDs(proof, account: account, slot: slot) {
                        guard let binding = try await record(in: database, id: claimID, includeAsset: true) else {
                            throw BackupError.invalid
                        }
                        try verifyMigrationOwner(binding, player: player)
                    }
                }
                let file = FileManager.default.temporaryDirectory.appendingPathComponent("Tens-online-\(UUID().uuidString).json")
                defer { try? FileManager.default.removeItem(at: file) }
                try Data(payload.utf8).write(to: file, options: [.atomic, .completeFileProtection])
                let item = existing ?? CKRecord(recordType: recordType, recordID: id)
                item["progress"] = CKAsset(fileURL: file)
                item["schemaVersion"] = NSNumber(value: schema)
                try await requireOnlineIdentity(account, player, in: cloud)
                let result = try await database.modifyRecords(saving: [item], deleting: [],
                                                              savePolicy: .ifServerRecordUnchanged, atomically: true)
                guard let saved = result.saveResults[id] else { throw BackupError.server }
                let committed = try saved.get()
                guard let version = committed.recordChangeTag else { throw BackupError.server }
                let reply: [String: Any] = ["version": version, "savedAtMs": try onlineDate(committed),
                                            "payload": payload, "accountToken": account,
                                            "playerToken": player, "writer": writer]
                try await requireOnlineIdentity(account, player, in: cloud)
                call.resolve(reply)
            } catch { reject(call, error) }
        }
    }

    @objc func status(_ call: CAPPluginCall) {
        // No CloudKit or account access until a player opens a backup action.
        call.resolve(["configured": configured, "forceReconciliation": configured, "deviceSaves": configured, "onlineSaves": configured, "onlineMigrationClaims": configured])
    }

    @objc func fingerprint(_ call: CAPPluginCall) {
        // Local-only fallback for WKWebView setups without WebCrypto.
        guard configured else { reject(call, BackupError.unavailable); return }
        guard let payload = call.getString("payload"), !payload.isEmpty else {
            reject(call, BackupError.invalid); return
        }
        guard payload.utf8.count <= maxBackupBytes else { reject(call, BackupError.tooLarge); return }
        let hash = SHA256.hash(data: Data(payload.utf8)).map { String(format: "%02x", $0) }.joined()
        call.resolve(["hash": hash])
    }

    @objc func inspect(_ call: CAPPluginCall) {
        Task {
            do {
                let slotID = try inputs(for: call)
                let cloud = try container()
                let account = try await accountToken(in: cloud)
                let id = recordID(slotID: slotID, account: account)
                let existing = try await record(in: cloud.privateCloudDatabase, id: id, includeAsset: false)
                try await requireAccount(account, in: cloud)
                var reply: [String: Any] = ["accountToken": account]
                if let existing {
                    guard let version = existing.recordChangeTag else { throw BackupError.invalid }
                    reply["version"] = version
                    let metadata = try primaryMetadata(existing)
                    reply["schemaVersion"] = metadata.schema
                    if metadata.generation > 0 { reply["reconciliationGeneration"] = metadata.generation }
                    if let date = existing.modificationDate {
                        reply["savedAt"] = ISO8601DateFormatter().string(from: date)
                    }
                }
                call.resolve(reply)
            } catch { reject(call, error) }
        }
    }

    @objc func backup(_ call: CAPPluginCall) { savePrimary(call, force: false) }

    @objc func forceReconcile(_ call: CAPPluginCall) { savePrimary(call, force: true) }

    private func savePrimary(_ call: CAPPluginCall, force: Bool) {
        Task {
            do {
                let slotID = try inputs(for: call)
                guard let account = call.getString("accountToken"), let data = call.getString("payload"),
                      !data.isEmpty, let schema = call.getInt("schemaVersion"), schema > 0, schema < reconciliationStride else {
                    throw BackupError.invalid
                }
                guard data.utf8.count <= maxBackupBytes else { throw BackupError.tooLarge }
                let expected = call.getString("version")
                let cloud = try container()
                try await requireAccount(account, in: cloud)
                let database = cloud.privateCloudDatabase
                if force || call.getBool("requiresForeground") == true {
                    try await requireForeground(slotID: slotID, account: account, database: database)
                }
                let id = recordID(slotID: slotID, account: account)
                let existing = try await record(in: database, id: id, includeAsset: false)
                guard (existing == nil && expected == nil) ||
                      (expected != nil && existing?.recordChangeTag == expected) else {
                    throw BackupError.backupChanged
                }
                let oldGeneration: Int
                if let existing {
                    let metadata = try primaryMetadata(existing)
                    guard metadata.schema <= schema else { throw BackupError.incompatible }
                    oldGeneration = metadata.generation
                } else {
                    guard !force else { throw BackupError.backupChanged }
                    oldGeneration = 0
                }
                guard (call.getInt("reconciliationGeneration") ?? 0) == oldGeneration else { throw BackupError.backupChanged }
                let generation = force ? oldGeneration + 1 : oldGeneration
                guard generation < reconciliationStride else { throw BackupError.incompatible }

                let file = FileManager.default.temporaryDirectory
                    .appendingPathComponent("Tens-iCloud-\(UUID().uuidString).json")
                defer { try? FileManager.default.removeItem(at: file) }
                try Data(data.utf8).write(to: file, options: [.atomic, .completeFileProtection])
                let backup = existing ?? CKRecord(recordType: recordType, recordID: id)
                backup["progress"] = CKAsset(fileURL: file)
                backup["schemaVersion"] = NSNumber(value: schema + reconciliationStride * generation)
                try await requireAccount(account, in: cloud)
                if force { try await requireForeground(slotID: slotID, account: account, database: database) }
                let result = try await database.modifyRecords(saving: [backup], deleting: [],
                                                              savePolicy: .ifServerRecordUnchanged, atomically: true)
                guard let saved = result.saveResults[id] else { throw BackupError.server }
                let committed = try saved.get()
                guard let version = committed.recordChangeTag else { throw BackupError.server }
                // Do not announce success for the newly selected account if
                // the Apple identity changed as the upload was finishing.
                try await requireAccount(account, in: cloud)
                if force { discardSupersededRescues(slotID: slotID, account: account, generation: generation) }
                var reply: [String: Any] = ["version": version]
                if generation > 0 { reply["reconciliationGeneration"] = generation }
                call.resolve(reply)
                if !force, let date = committed.modificationDate {
                    let stamp = Int(date.timeIntervalSince1970 / 3600)
                    let key = "TensCloudHistoryHour-\(account)-\(slotID)"
                    if UserDefaults.standard.integer(forKey: key) != stamp {
                        do {
                            try await archive(data, schema: schema, slotID: slotID, account: account, cloud: cloud, date: date)
                            UserDefaults.standard.set(stamp, forKey: key)
                        } catch { /* A retained backup is independent of historical sampling. */ }
                    }
                }
            } catch { reject(call, error) }
        }
    }

    @objc func restore(_ call: CAPPluginCall) {
        Task {
            do {
                let slotID = try inputs(for: call)
                guard let account = call.getString("accountToken"), let version = call.getString("version") else {
                    throw BackupError.invalid
                }
                let cloud = try container()
                try await requireAccount(account, in: cloud)
                let id = recordID(slotID: slotID, account: account)
                let existing = try await record(in: cloud.privateCloudDatabase, id: id, includeAsset: true)
                guard existing?.recordChangeTag == version else { throw BackupError.backupChanged }
                guard let asset = existing?["progress"] as? CKAsset, let file = asset.fileURL else {
                    throw BackupError.invalid
                }
                let size = try file.resourceValues(forKeys: [.fileSizeKey]).fileSize ?? 0
                guard size > 0 else { throw BackupError.invalid }
                guard size <= maxBackupBytes else { throw BackupError.tooLarge }
                let data = try String(contentsOf: file, encoding: .utf8)
                guard let existing else { throw BackupError.backupChanged }
                let generation = try primaryMetadata(existing).generation
                try await requireAccount(account, in: cloud)
                discardSupersededRescues(slotID: slotID, account: account, generation: generation)
                call.resolve(["payload": data])
            } catch { reject(call, error) }
        }
    }
}
