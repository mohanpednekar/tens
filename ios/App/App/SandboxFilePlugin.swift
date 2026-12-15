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
