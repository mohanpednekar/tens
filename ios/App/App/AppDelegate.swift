import UIKit
import Capacitor
import WatchConnectivity

class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        CanonicalMinuteWatchRelay.shared.activate()
        return true
    }

    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: nil, sessionRole: connectingSceneSession.role)
        configuration.delegateClass = SceneDelegate.self
        return configuration
    }

    func application(
        _ application: UIApplication,
        supportedInterfaceOrientationsFor window: UIWindow?
    ) -> UIInterfaceOrientationMask {
        ApplicationDelegateProxy.shared.application(application, supportedInterfaceOrientationsFor: window)
    }
}

// A live sendMessage from the paired Watch can wake the iPhone. Use the
// native CloudKit account CAS rather than a suspended WebView or a queued
// transfer. The background assertion is bounded by iOS, never a promise of
// independent cellular play. No raw Apple identity crosses the relay.
@MainActor
private final class CanonicalMinuteWatchRelay: NSObject, WCSessionDelegate {
    static let shared = CanonicalMinuteWatchRelay()
    private let backend = ICloudBackupPlugin()
    private var scope: ICloudBackupPlugin.WatchAccountScope?
    private var token: String?
    private var pending: Task<Void, Never>?
    private var operation: UUID?

    func activate() {
        guard backend.watchCanonicalConfigured, WCSession.isSupported() else { return }
        WCSession.default.delegate = self
        WCSession.default.activate()
    }

    nonisolated func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {}
    nonisolated func sessionDidBecomeInactive(_ session: WCSession) {
        Task { @MainActor in self.invalidate() }
    }
    nonisolated func sessionDidDeactivate(_ session: WCSession) {
        Task { @MainActor in self.invalidate(); self.activate() }
    }

    private func invalidate() {
        scope = nil; token = nil
        pending?.cancel()
    }

    nonisolated func session(_ session: WCSession, didReceiveMessage message: [String: Any],
                             replyHandler: @escaping ([String: Any]) -> Void) {
        Task { @MainActor in self.receive(message, reply: replyHandler) }
    }

    private func receive(_ message: [String: Any], reply: @escaping ([String: Any]) -> Void) {
        guard backend.watchCanonicalConfigured, WCSession.default.activationState == .activated,
              WCSession.default.isPaired, WCSession.default.isWatchAppInstalled,
              message["version"] as? Int == 1,
              let requestID = message["requestID"] as? String,
              let uuid = UUID(uuidString: requestID), uuid.uuidString.lowercased() == requestID,
              let kind = message["kind"] as? String, pending == nil else {
            reply(["ok": false, "reason": "unavailable"]); return
        }
        let command: ICloudBackupPlugin.WatchAccountCommand
        let expected: ICloudBackupPlugin.WatchAccountScope?
        if kind == "refresh" {
            command = .refresh
            expected = nil
        } else {
            guard let scope, let token, message["token"] as? String == token else {
                reply(["ok": false, "reason": "scope_changed"]); return
            }
            expected = scope
            if kind == "free" { command = .free(requestID: requestID) }
            else if kind == "bot", let match = message["matchID"] as? String {
                command = .bot(matchID: match, requestID: requestID)
            } else { reply(["ok": false, "reason": "invalid"]); return }
        }
        let id = UUID()
        operation = id
        var replied = false
        var background = UIBackgroundTaskIdentifier.invalid
        func finish(_ response: [String: Any]) {
            guard !replied else { return }
            replied = true
            reply(response)
            if background != .invalid {
                UIApplication.shared.endBackgroundTask(background)
                background = .invalid
            }
        }
        background = UIApplication.shared.beginBackgroundTask(withName: "Min It admission") { [weak self] in
            // UIKit calls this on the main thread. Do not grant play from an
            // expired request, even if the CloudKit commit later returns.
            Task { @MainActor in
                if self?.operation == id { self?.pending?.cancel() }
                finish(["ok": false, "reason": "unconfirmed"])
            }
        }
        // A foreground request may still safely complete without an assertion;
        // refuse background admission if the OS cannot reserve execution.
        if background == .invalid && UIApplication.shared.applicationState != .active {
            operation = nil
            finish(["ok": false, "reason": "unavailable"])
            return
        }
        pending = Task { @MainActor in
            defer {
                if self.operation == id { self.operation = nil; self.pending = nil }
            }
            do {
                let status = try await backend.watchAccount(command, expected: expected)
                try Task.checkCancellation()
                guard self.operation == id, WCSession.default.activationState == .activated,
                      WCSession.default.isPaired, WCSession.default.isWatchAppInstalled else {
                    finish(["ok": false, "reason": "unconfirmed"]); return
                }
                if kind == "refresh" {
                    self.scope = status.scope
                    self.token = UUID().uuidString.lowercased()
                } else if self.scope != status.scope || self.token != (message["token"] as? String) {
                    finish(["ok": false, "reason": "scope_changed"]); return
                }
                guard let token = self.token else { finish(["ok": false, "reason": "unavailable"]); return }
                var response: [String: Any] = [
                    "ok": true, "version": 1, "requestID": requestID, "token": token,
                    "accepted": status.accepted, "balance": status.balance,
                    "observedAt": status.observedAt, "practiceUsed": status.practiceUsed
                ]
                if let nextAt = status.nextAt { response["nextAt"] = nextAt }
                if let match = message["matchID"] as? String { response["matchID"] = match }
                finish(response)
            } catch {
                finish(["ok": false, "reason": "unconfirmed"])
            }
        }
    }
}
