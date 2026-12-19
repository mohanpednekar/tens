import Capacitor
import Foundation
import UIKit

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
        #if canImport(DeclaredAgeRange)
        if #available(iOS 26.2, *) { bridge?.registerPluginInstance(AgeAccessPlugin()) }
        #endif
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
        CAPPluginMethod(name: "write", returnType: CAPPluginReturnPromise)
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
}

#if canImport(DeclaredAgeRange)
import DeclaredAgeRange

/// Exposes only the local session eligibility decision, never age or identity.
@objc(AgeAccessPlugin)
final class AgeAccessPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "AgeAccessPlugin"
    let jsName = "TensAgeAccess"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "requestAdultAccess", returnType: CAPPluginReturnPromise)]

    @objc func requestAdultAccess(_ call: CAPPluginCall) {
        Task { @MainActor in
            guard #available(iOS 26.2, *), let controller = self.bridge?.viewController else {
                call.resolve(["confirmedAdult": false])
                return
            }
            do {
                let response = try await AgeRangeService.shared.requestAgeRange(ageGates: 18, in: controller)
                if case let .sharing(range) = response,
                   let lowerBound = range.lowerBound, lowerBound >= 18,
                   let declaration = range.ageRangeDeclaration,
                   Self.isConfirmed(declaration) {
                    call.resolve(["confirmedAdult": true])
                    return
                }
            } catch {
                // Missing entitlement, unsupported region, and service errors all stay closed.
            }
            call.resolve(["confirmedAdult": false])
        }
    }
    @available(iOS 26.2, *)
    private static func isConfirmed(_ declaration: AgeRangeService.AgeRangeDeclaration) -> Bool {
        if #available(iOS 26.5, *) {
            return declaration == .confirmed
        }
        // Before 26.5, Apple reports the same confirmed methods separately.
        return declaration == .paymentChecked || declaration == .governmentIDChecked
    }

}
#endif
