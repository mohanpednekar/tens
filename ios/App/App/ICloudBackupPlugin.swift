import Capacitor
import CloudKit
import CryptoKit
import Foundation

@objc(ICloudBackupPlugin)
final class ICloudBackupPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "ICloudBackupPlugin"
    let jsName = "ICloudBackup"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "inspect", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "backup", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "restore", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "fingerprint", returnType: CAPPluginReturnPromise)
    ]

    private let containerID = "iCloud.com.mohanpednekar.tens"
    private let recordType = "TensProgressBackup"
    // Bound memory at the bridge and on restore; the save is a CloudKit asset,
    // not a value in the 1 MB iCloud key-value store.
    private let maxBackupBytes = 8 * 1024 * 1024

    private enum BackupError: String, Error {
        case unavailable = "not_configured"
        case invalid = "invalid_backup"
        case incompatible = "incompatible_backup"
        case noAccount = "no_account"
        case accountChanged = "account_changed"
        case backupChanged = "backup_changed"
        case tooLarge = "too_large"
        case server = "server_error"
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

    @objc func status(_ call: CAPPluginCall) {
        // No CloudKit or account access until a player opens a backup action.
        call.resolve(["configured": configured])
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
                    if let schema = existing["schemaVersion"] as? NSNumber {
                        reply["schemaVersion"] = schema.intValue
                    }
                    if let date = existing.modificationDate {
                        reply["savedAt"] = ISO8601DateFormatter().string(from: date)
                    }
                }
                call.resolve(reply)
            } catch { reject(call, error) }
        }
    }

    @objc func backup(_ call: CAPPluginCall) {
        Task {
            do {
                let slotID = try inputs(for: call)
                guard let account = call.getString("accountToken"), let data = call.getString("payload"),
                      !data.isEmpty, let schema = call.getInt("schemaVersion"), schema > 0 else {
                    throw BackupError.invalid
                }
                guard data.utf8.count <= maxBackupBytes else { throw BackupError.tooLarge }
                let expected = call.getString("version")
                let cloud = try container()
                try await requireAccount(account, in: cloud)
                let database = cloud.privateCloudDatabase
                let id = recordID(slotID: slotID, account: account)
                let existing = try await record(in: database, id: id, includeAsset: false)
                guard (existing == nil && expected == nil) ||
                      (expected != nil && existing?.recordChangeTag == expected) else {
                    throw BackupError.backupChanged
                }
                if let existing {
                    guard let oldSchema = existing["schemaVersion"] as? NSNumber,
                          oldSchema.intValue <= schema else { throw BackupError.incompatible }
                }

                let file = FileManager.default.temporaryDirectory
                    .appendingPathComponent("Tens-iCloud-\(UUID().uuidString).json")
                defer { try? FileManager.default.removeItem(at: file) }
                try Data(data.utf8).write(to: file, options: [.atomic, .completeFileProtection])
                let backup = existing ?? CKRecord(recordType: recordType, recordID: id)
                backup["progress"] = CKAsset(fileURL: file)
                backup["schemaVersion"] = NSNumber(value: schema)
                try await requireAccount(account, in: cloud)
                let result = try await database.modifyRecords(saving: [backup], deleting: [],
                                                              savePolicy: .ifServerRecordUnchanged, atomically: true)
                guard let saved = result.saveResults[id] else { throw BackupError.server }
                guard let version = try saved.get().recordChangeTag else { throw BackupError.server }
                // Do not announce success for the newly selected account if
                // the Apple identity changed as the upload was finishing.
                try await requireAccount(account, in: cloud)
                call.resolve(["version": version])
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
                try await requireAccount(account, in: cloud)
                call.resolve(["payload": data])
            } catch { reject(call, error) }
        }
    }
}
