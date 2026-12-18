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
    private let tapQueue = DispatchQueue(label: "GameHaptics.fallbackTap", qos: .userInteractive)
    private var tapEngine: CHHapticEngine? // Accessed only on tapQueue.
    private static let tapMaxAge: TimeInterval = 0.15

    private func enqueueSubtleTap() {
        let when = ProcessInfo.processInfo.systemUptime
        tapQueue.async { [weak self] in
            self?.prepareSubtleTap(requestedAt: when)
        }
    }

    private func prepareSubtleTap(requestedAt: TimeInterval) {
        guard ProcessInfo.processInfo.systemUptime - requestedAt <= Self.tapMaxAge else { return }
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
            DispatchQueue.main.async { [weak self, engine] in
                // Starting the engine can take time. Never replay stale taps or play in the background.
                guard UIApplication.shared.applicationState == .active,
                      ProcessInfo.processInfo.systemUptime - requestedAt <= Self.tapMaxAge else { return }
                do {
                    try player.start(atTime: CHHapticTimeImmediate)
                } catch {
                    self?.discardTapEngine(engine)
                }
            }
        } catch {
            // Let the next tap recreate the engine. Never substitute the louder UIKit tick.
            tapEngine = nil
        }
    }

    private func discardTapEngine(_ failedEngine: CHHapticEngine) {
        tapQueue.async { [weak self] in
            guard let self, self.tapEngine === failedEngine else { return }
            self.tapEngine = nil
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
                self.enqueueSubtleTap()
                call.resolve()
                return
            }
            // Min It's start and result buzzes (getMinuteClockPulse / getMinuteResultPulse).
            let notice: UINotificationFeedbackGenerator.FeedbackType?
            switch pulse {
            case "win": notice = .success
            case "loss": notice = .error
            case "tie": notice = .warning
            default: notice = nil
            }
            if let notice {
                UINotificationFeedbackGenerator().notificationOccurred(notice)
                call.resolve()
                return
            }
            let style: UIImpactFeedbackGenerator.FeedbackStyle
            switch pulse {
            case "start": style = .heavy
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
