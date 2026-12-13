import Capacitor
import UIKit

@objc(AppIconPlugin)
final class AppIconPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "AppIconPlugin"
    let jsName = "TensAppIcon"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "read", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "select", returnType: CAPPluginReturnPromise)
    ]

    private static let alternateName = "AppIcon-PowerOfTen"

    private func supportsIcons(_ app: UIApplication) -> Bool {
        let idiom = UIDevice.current.userInterfaceIdiom
        guard idiom == .phone || idiom == .pad, app.supportsAlternateIcons else { return false }
        // Xcode populates both dictionaries when needed; use the asset name UIKit expects.
        let info = Bundle.main.infoDictionary ?? [:]
        let icons = ((idiom == .pad ? info["CFBundleIcons~ipad"] : nil) ?? info["CFBundleIcons"]) as? [String: Any]
        let alternates = icons?["CFBundleAlternateIcons"] as? [String: Any]
        return alternates?[Self.alternateName] != nil
    }

    private func status(_ app: UIApplication) -> [String: Any] {
        let active = app.alternateIconName
        return [
            "supported": supportsIcons(app),
            "selected": active == nil ? "default" : active == Self.alternateName ? "powerOfTen" : "other"
        ]
    }

    @objc func read(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            call.resolve(self.status(UIApplication.shared))
        }
    }

    @objc func select(_ call: CAPPluginCall) {
        guard let choice = call.getString("icon"), choice == "default" || choice == "powerOfTen" else {
            call.reject("Unknown app icon.", "unknown_icon")
            return
        }
        DispatchQueue.main.async {
            let app = UIApplication.shared
            guard self.supportsIcons(app) else {
                call.reject("Alternate app icons are unavailable.", "unsupported")
                return
            }
            guard self.bridge?.viewController?.viewIfLoaded?.window?.windowScene?.activationState == .foregroundActive else {
                call.reject("Open TENS in the foreground to change its icon.", "not_active")
                return
            }
            let name = choice == "default" ? nil : Self.alternateName
            if app.alternateIconName == name {
                call.resolve(self.status(app))
                return
            }
            app.setAlternateIconName(name) { error in
                DispatchQueue.main.async {
                    if let error {
                        call.reject("Could not change the app icon.", "set_failed", error)
                        return
                    }
                    call.resolve(self.status(app))
                }
            }
        }
    }
}
