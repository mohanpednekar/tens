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

    // Only the fallback tick uses Core Haptics. Existing gameplay impacts stay on UIKit.
    private var tapEngine: CHHapticEngine?

    private func playSubtleTap() {
        do {
            let engine: CHHapticEngine
            if let existing = tapEngine {
                engine = existing
            } else {
                engine = try CHHapticEngine()
                engine.playsHapticsOnly = true
                engine.isAutoShutdownEnabled = true
                tapEngine = engine
            }
            // start() is a no-op when running and restarts an engine that idled.
            try engine.start()
            let tap = CHHapticEvent(
                eventType: .hapticTransient,
                parameters: [
                    CHHapticEventParameter(parameterID: .hapticIntensity, value: 0.25),
                    CHHapticEventParameter(parameterID: .hapticSharpness, value: 0.2),
                ],
                relativeTime: 0
            )
            let pattern = try CHHapticPattern(events: [tap], parameters: [])
            // A new player also works after an audio-server reset invalidates old players.
            let player = try engine.makePlayer(with: pattern)
            try player.start(atTime: CHHapticTimeImmediate)
        } catch {
            // Let the next tap recreate the engine. Never substitute the louder UIKit tick.
            tapEngine = nil
        }
    }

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
                self.playSubtleTap()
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
