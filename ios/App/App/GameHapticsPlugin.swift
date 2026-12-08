import Capacitor
import CoreHaptics
import UIKit

@objc(GameHapticsPlugin)
final class GameHapticsPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "GameHapticsPlugin"
    let jsName = "GameHaptics"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "supports", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "play", returnType: CAPPluginReturnPromise),
    ]

    @objc func supports(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            call.resolve(["supported": CHHapticEngine.capabilitiesForHardware().supportsHaptics])
        }
    }

    @objc func play(_ call: CAPPluginCall) {
        let pulse = call.getString("pulse")
        DispatchQueue.main.async {
            guard UIApplication.shared.applicationState == .active,
                  CHHapticEngine.capabilitiesForHardware().supportsHaptics else {
                call.resolve()
                return
            }
            if pulse == "tap" {
                UISelectionFeedbackGenerator().selectionChanged()
                call.resolve()
                return
            }
            let style: UIImpactFeedbackGenerator.FeedbackStyle
            switch pulse {
            case "light": style = .light
            case "medium": style = .medium
            case "heavy": style = .heavy
            default: call.reject("Unknown gameplay pulse"); return
            }
            UIImpactFeedbackGenerator(style: style).impactOccurred()
            call.resolve()
        }
    }
}
