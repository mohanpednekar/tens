import Capacitor
import Foundation
import UIKit
import StoreKit
import CryptoKit

final class TensBridgeViewController: CAPBridgeViewController {
    weak var navigationContainer: UIViewController?

    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(SandboxFilePlugin())
        bridge?.registerPluginInstance(ICloudBackupPlugin())
        bridge?.registerPluginInstance(ManualAssistantPlugin())
        bridge?.registerPluginInstance(GameHapticsPlugin())
        bridge?.registerPluginInstance(FactoryOrientationPlugin())
        bridge?.registerPluginInstance(AppIconPlugin())
        bridge?.registerPluginInstance(GameServicesPlugin())
        let navigation = NativeAppNavPlugin()
        navigation.container = navigationContainer
        bridge?.registerPluginInstance(navigation)
    }
}

@objc(SandboxFilePlugin)
final class SandboxFilePlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "SandboxFilePlugin"
    let jsName = "SandboxFile"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "read", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "write", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "canonicalEntitled", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "readCanonical", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "writeCanonical", returnType: CAPPluginReturnPromise)
    ]

    private func saveURL(slotId: String) throws -> URL {
        let files = FileManager.default
        let support = try files.url(
            for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true
        )
        var folder = support.appendingPathComponent("Sandbox", isDirectory: true)
        try files.createDirectory(at: folder, withIntermediateDirectories: true)
        var attributes = URLResourceValues()
        attributes.isExcludedFromBackup = true
        try folder.setResourceValues(attributes)
        return folder.appendingPathComponent("save-\(slotId).json")
    }

    private func slotId(for call: CAPPluginCall) -> String? {
        guard let slotId = call.getString("slotId"),
              slotId.range(of: "^[0-9]{1,3}$", options: .regularExpression) != nil else {
            call.reject("Invalid save slot")
            return nil
        }
        return slotId
    }

    @objc func read(_ call: CAPPluginCall) {
        guard let slotId = slotId(for: call) else { return }
        do {
            let data = try String(contentsOf: saveURL(slotId: slotId), encoding: .utf8)
            call.resolve(["data": data])
        } catch CocoaError.fileReadNoSuchFile {
            call.resolve()
        } catch {
            call.reject("Could not read sandbox")
        }
    }

    @objc func write(_ call: CAPPluginCall) {
        guard let slotId = slotId(for: call) else { return }
        guard let data = call.getString("data") else {
            call.reject("Sandbox data required")
            return
        }
        do {
            try data.write(to: saveURL(slotId: slotId), atomically: true, encoding: .utf8)
            call.resolve()
        } catch {
            call.reject("Could not save sandbox")
        }
    }
    // Use StoreKit's verified current non-consumable, not a cached anonymous
    // RevenueCat Boolean or a simulated purchase. This does not initiate commerce.
    @objc func canonicalEntitled(_ call: CAPPluginCall) {
        Task {
            for await result in StoreKit.Transaction.currentEntitlements {
                guard case let .verified(transaction) = result,
                      transaction.productID == "tens_sandbox",
                      transaction.productType == .nonConsumable,
                      transaction.revocationDate == nil,
                      !transaction.isUpgraded else { continue }
                call.resolve(["entitled": true])
                return
            }
            call.resolve(["entitled": false])
        }
    }

    // Keep detached Online Sandbox data in the same backup-excluded folder,
    // with an opaque hash of the account/player/installation scope. Never
    // use the old numbered file or allow any caller-chosen filesystem path.
    private func canonicalURL(_ call: CAPPluginCall) throws -> URL {
        guard let key = call.getString("scope"), !key.isEmpty, key.utf8.count <= 2048 else {
            throw CocoaError(.fileReadInvalidFileName)
        }
        let digest = SHA256.hash(data: Data(key.utf8)).map { String(format: "%02x", $0) }.joined()
        return try saveURL(slotId: "0").deletingLastPathComponent()
            .appendingPathComponent("canonical-\(digest).json")
    }

    @objc func readCanonical(_ call: CAPPluginCall) {
        do { call.resolve(["data": try String(contentsOf: canonicalURL(call), encoding: .utf8)]) }
        catch CocoaError.fileReadNoSuchFile { call.resolve() }
        catch { call.reject("Could not read detached Sandbox") }
    }

    @objc func writeCanonical(_ call: CAPPluginCall) {
        guard let data = call.getString("data") else { call.reject("Sandbox data required"); return }
        do {
            try data.write(to: canonicalURL(call), atomically: true, encoding: .utf8)
            call.resolve()
        } catch { call.reject("Could not save detached Sandbox") }
    }

}
