import Capacitor
import CoreFoundation
import Foundation
import GameKit
import UIKit

@objc(GameServicesPlugin)
final class GameServicesPlugin: CAPPlugin, CAPBridgedPlugin, GKGameCenterControllerDelegate, GKMatchDelegate {
    let identifier = "GameServicesPlugin"
    let jsName = "TensGameServices"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "signIn", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "submitScore", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "showLeaderboard", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "minuteFind", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "minuteSend", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "minuteSeal", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "minuteLeave", returnType: CAPPluginReturnPromise)
    ]

    // Match JavaScript's safe integer range so the native board never receives a rounded score.
    private static let maxSafeInteger: Double = 9_007_199_254_740_991
    private var authAttempt: UUID?
    private var waitingForSignIn: [CAPPluginCall] = []
    private weak var authPrompt: UIViewController?

    @MainActor
    private var playerID: String? {
        let player = GKLocalPlayer.local
        guard player.isAuthenticated, player.scopedIDsArePersistent(), !player.gamePlayerID.isEmpty else { return nil }
        return player.gamePlayerID
    }

    @MainActor
    private func foregroundPresenter() -> UIViewController? {
        guard let controller = bridge?.viewController,
              let window = controller.viewIfLoaded?.window,
              window.windowScene?.activationState == .foregroundActive,
              var presenter = window.rootViewController else { return nil }
        while let presented = presenter.presentedViewController {
            guard !presented.isBeingDismissed else { return nil }
            presenter = presented
        }
        return presenter.viewIfLoaded?.window === window && !presenter.isBeingPresented ? presenter : nil
    }

    @MainActor
    private func finishSignIn() {
        let currentID = playerID
        let calls = waitingForSignIn
        waitingForSignIn.removeAll()
        authAttempt = nil
        for call in calls {
            if let currentID {
                call.resolve(["signedIn": true, "playerId": currentID])
            } else {
                call.resolve(["signedIn": false])
            }
        }
    }

    @objc func signIn(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let currentID = self.playerID {
                call.resolve(["signedIn": true, "playerId": currentID])
                return
            }
            self.waitingForSignIn.append(call)
            guard self.authAttempt == nil else { return }
            let attempt = UUID()
            self.authAttempt = attempt
            GKLocalPlayer.local.authenticateHandler = { [weak self] prompt, _ in
                DispatchQueue.main.async {
                    guard let self, self.authAttempt == attempt else { return }
                    if let prompt {
                        if self.authPrompt === prompt, prompt.presentingViewController != nil { return }
                        guard let presenter = self.foregroundPresenter(), presenter !== self.authPrompt else {
                            self.finishSignIn()
                            return
                        }
                        self.authPrompt = prompt
                        presenter.present(prompt, animated: true)
                        return
                    }
                    self.finishSignIn()
                }
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 115) { [weak self] in
                guard let self, self.authAttempt == attempt else { return }
                self.finishSignIn()
            }
        }
    }

    private func leaderboardID(_ call: CAPPluginCall) -> String? {
        guard let id = call.getString("leaderboardId"), !id.isEmpty, id.count <= 100 else {
            call.reject("A valid leaderboard identifier is required.", "invalid_leaderboard")
            return nil
        }
        return id
    }

    // Never silently continue as a different Game Center account after an asynchronous request.
    private func withLeaderboard(_ id: String, call: CAPPluginCall, perform: @escaping @MainActor (GKLeaderboard, String) -> Void) {
        DispatchQueue.main.async {
            guard let currentID = self.playerID else {
                call.reject("Sign in to Game Center first.", "account_required")
                return
            }
            GKLeaderboard.loadLeaderboards(IDs: [id]) { boards, error in
                DispatchQueue.main.async {
                    guard self.playerID == currentID else {
                        call.reject("The Game Center account changed.", "account_changed")
                        return
                    }
                    guard error == nil, let board = boards?.first(where: { $0.baseLeaderboardID == id }) else {
                        call.reject("Game Center could not load this leaderboard.", "leaderboard_unavailable", error)
                        return
                    }
                    perform(board, currentID)
                }
            }
        }
    }

    private func numericOption(_ call: CAPPluginCall, _ key: String) -> Double? {
        guard let value = call.options[key] as? NSNumber, CFGetTypeID(value) != CFBooleanGetTypeID() else { return nil }
        return value.doubleValue
    }

    @objc func submitScore(_ call: CAPPluginCall) {
        guard let id = leaderboardID(call) else { return }
        guard let raw = numericOption(call, "score"), raw >= 0, raw <= Self.maxSafeInteger, let score = Int(exactly: raw) else {
            call.reject("The leaderboard score must be a nonnegative safe integer.", "invalid_score")
            return
        }

        withLeaderboard(id, call: call) { _, currentID in
            GKLeaderboard.submitScore(score, context: 0, player: GKLocalPlayer.local, leaderboardIDs: [id]) { error in
                DispatchQueue.main.async {
                    guard self.playerID == currentID else {
                        call.reject("The Game Center account changed.", "account_changed")
                        return
                    }
                    if let error {
                        call.reject("Game Center could not submit the score.", "submission_failed", error)
                    } else {
                        call.resolve()
                    }
                }
            }
        }
    }

    @objc func showLeaderboard(_ call: CAPPluginCall) {
        guard let id = leaderboardID(call) else { return }
        withLeaderboard(id, call: call) { board, _ in
            guard let presenter = self.foregroundPresenter(),
                  !(presenter is GKGameCenterViewController), presenter !== self.authPrompt else {
                call.reject("Open TENS in the foreground to see standings.", "not_active")
                return
            }
            let dashboard = GKGameCenterViewController(leaderboard: board, playerScope: .global)
            dashboard.gameCenterDelegate = self
            presenter.present(dashboard, animated: true) { call.resolve() }
        }
    }

    func gameCenterViewControllerDidFinish(_ gameCenterViewController: GKGameCenterViewController) {
        DispatchQueue.main.async { gameCenterViewController.dismiss(animated: true) }
    }
    // Only these local GameKit routing IDs leave native code. The game protocol must not assume the
    // IDs agree on different devices: GameKit scopes unfamiliar players to a match object.
    private struct PendingMatch {
        let generation: UUID
        let call: CAPPluginCall
        let playerId: String
        let capacity: Int
    }

    @MainActor
    private final class MinuteMatch {
        let match: GKMatch
        let playerId: String
        let capacity: Int
        var peers: [String: GKPlayer] = [:]
        var disconnected: Set<String> = []
        var sealed = false

        init(_ match: GKMatch, playerId: String, capacity: Int) {
            self.match = match
            self.playerId = playerId
            self.capacity = capacity
            for player in match.players {
                _ = connect(player)
            }
        }

        @discardableResult
        func connect(_ player: GKPlayer) -> Bool {
            let id = player.gamePlayerID
            guard !id.isEmpty, id != playerId else { return false }
            if peers[id] != nil {
                peers[id] = player
                return false
            }
            guard !sealed, peers.count < capacity - 1 else { return false }
            peers[id] = player
            return true
        }

        var roster: [String: Any] {
            func name(_ player: GKPlayer) -> String {
                player.displayName.isEmpty ? "Player" : String(player.displayName.prefix(128))
            }
            let players = peers.keys.sorted().compactMap { id in peers[id].map { ["id": id, "name": name($0)] } }
            return [
                "localPlayerId": playerId,
                "localName": name(GKLocalPlayer.local),
                "players": players,
                "expectedPlayerCount": match.expectedPlayerCount
            ]
        }
    }

    private static let minuteMaxPacketBytes = 8_192
    private static let minuteSearchTimeout: TimeInterval = 90
    private var minutePending: PendingMatch?
    private var minuteActive: MinuteMatch?

    private func minuteIsASCII(_ value: String, matching pattern: String) -> Bool {
        value.range(of: pattern, options: .regularExpression) == (value.startIndex..<value.endIndex)
    }

    @objc func minuteFind(_ call: CAPPluginCall) {
        guard let kind = call.getString("kind"), kind == "duel" || kind == "group",
              let queue = call.getString("queueName"),
              minuteIsASCII(queue, matching: "^[A-Za-z0-9][A-Za-z0-9.-]{0,119}$") else {
            call.reject("A supported match type and Game Center queue are required.", "invalid_match")
            return
        }
        guard let partyCode = call.getString("partyCode"),
              minuteIsASCII(partyCode, matching: "^[A-Z0-9]{4,12}$") else {
            call.reject("A valid private party code is required.", "invalid_party_code")
            return
        }
        let capacity = kind == "duel" ? 2 : 6
        DispatchQueue.main.async {
            guard let playerId = self.playerID else {
                call.reject("Sign in to Game Center first.", "account_required")
                return
            }
            guard !GKLocalPlayer.local.isMultiplayerGamingRestricted else {
                call.reject("Game Center multiplayer is restricted for this account.", "multiplayer_restricted")
                return
            }
            guard self.foregroundPresenter() != nil else {
                call.reject("Open TENS in the foreground to find a match.", "not_active")
                return
            }
            guard self.minutePending == nil, self.minuteActive == nil else {
                call.reject("Leave the current search or match first.", "match_busy")
                return
            }
            guard capacity <= GKMatchRequest.maxPlayersAllowedForMatch(of: .peerToPeer) else {
                call.reject("This device can’t join that match size.", "unsupported_size")
                return
            }
            let request = GKMatchRequest()
            request.minPlayers = 2
            request.maxPlayers = capacity
            request.queueName = queue
            request.properties = ["partyCode": partyCode]

            let generation = UUID()
            self.minutePending = PendingMatch(generation: generation, call: call, playerId: playerId, capacity: capacity)
            GKMatchmaker.shared().findMatch(for: request, withCompletionHandler: { [weak self] match, error in
                DispatchQueue.main.async {
                    guard let self else {
                        match?.disconnect()
                        return
                    }
                    self.minuteFound(generation: generation, match: match, error: error)
                }
            })

            DispatchQueue.main.asyncAfter(deadline: .now() + Self.minuteSearchTimeout) { [weak self] in
                guard let self, let pending = self.minutePending, pending.generation == generation else { return }
                self.minutePending = nil
                GKMatchmaker.shared().cancel()
                pending.call.reject("No Game Center match was found in time.", "match_timeout")
            }
        }
    }

    @MainActor
    private func minuteFound(generation: UUID, match: GKMatch?, error: Error?) {
        guard let pending = minutePending, pending.generation == generation else {
            // Cancellation and a retry can race with a native completion. A late match must not
            // overwrite the active one or stop the fresh search.
            if minuteActive?.match !== match { match?.disconnect() }
            return
        }
        minutePending = nil
        guard playerID == pending.playerId else {
            match?.disconnect()
            pending.call.reject("The Game Center account changed.", "account_changed")
            return
        }
        guard let match, error == nil else {
            match?.disconnect()
            pending.call.reject("Game Center couldn’t find a match.", "match_unavailable", error)
            return
        }
        guard match.players.count < pending.capacity else {
            match.disconnect()
            pending.call.reject("Game Center returned an incompatible match size.", "unsupported_size")
            return
        }

        let active = MinuteMatch(match, playerId: pending.playerId, capacity: pending.capacity)
        minuteActive = active
        match.delegate = self
        pending.call.resolve(active.roster)
    }

    @MainActor
    private func minuteCurrent(_ call: CAPPluginCall) -> MinuteMatch? {
        guard let active = minuteActive else {
            call.reject("There is no active Game Center match.", "match_missing")
            return nil
        }
        guard playerID == active.playerId else {
            minuteClose(active)
            call.reject("The Game Center account changed.", "account_changed")
            notifyListeners("minuteFailure", data: ["message": "The Game Center account changed."])
            return nil
        }
        return active
    }

    @objc func minuteSend(_ call: CAPPluginCall) {
        guard let message = call.getString("data"),
              !message.isEmpty, message.utf8.count <= Self.minuteMaxPacketBytes else {
            call.reject("The match message is empty or too large.", "invalid_packet")
            return
        }
        let target = call.getString("to")
        if call.options["to"] != nil && target?.isEmpty != false {
            call.reject("The message recipient is invalid.", "invalid_recipient")
            return
        }
        let packet = Data(message.utf8)
        DispatchQueue.main.async {
            guard let active = self.minuteCurrent(call) else { return }
            let recipients: [GKPlayer]
            if let target {
                guard let player = active.peers[target] else {
                    call.reject("That player is not connected to this match.", "recipient_missing")
                    return
                }
                recipients = [player]
            } else {
                recipients = Array(active.peers.values)
            }
            guard !recipients.isEmpty else {
                call.reject("No other players are connected.", "recipient_missing")
                return
            }
            do {
                try active.match.send(packet, to: recipients, dataMode: .reliable)
                call.resolve()
            } catch {
                call.reject("Game Center couldn’t send that match message.", "send_failed", error)
            }
        }
    }

    @objc func minuteSeal(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let active = self.minuteCurrent(call) else { return }
            guard !active.peers.isEmpty else {
                call.reject("At least two connected players are needed.", "players_missing")
                return
            }
            if !active.sealed {
                active.sealed = true
                GKMatchmaker.shared().finishMatchmaking(for: active.match)
            }
            call.resolve(active.roster)
        }
    }

    @MainActor
    private func minuteClose(_ active: MinuteMatch) {
        guard minuteActive === active else { return }
        minuteActive = nil
        active.match.delegate = nil
        active.match.disconnect()
    }

    @objc func minuteLeave(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let pending = self.minutePending {
                self.minutePending = nil
                GKMatchmaker.shared().cancel()
                pending.call.reject("The Game Center search was cancelled.", "match_cancelled")
            }
            if let active = self.minuteActive { self.minuteClose(active) }
            call.resolve()
        }
    }

    @MainActor
    private func associatedMinuteMatch(for match: GKMatch) -> MinuteMatch? {
        guard let active = minuteActive, active.match === match else { return nil }
        guard playerID == active.playerId else {
            minuteClose(active)
            notifyListeners("minuteFailure", data: ["message": "The Game Center account changed."])
            return nil
        }
        return active
    }

    func match(_ match: GKMatch, player: GKPlayer, didChange state: GKPlayerConnectionState) {
        DispatchQueue.main.async {
            guard let active = self.associatedMinuteMatch(for: match) else { return }
            let id = player.gamePlayerID
            switch state {
            case .connected:
                active.disconnected.remove(id)
                _ = active.connect(player)
            case .disconnected:
                active.disconnected.insert(id)
                active.peers.removeValue(forKey: id)
            case .unknown:
                return
            @unknown default:
                return
            }
            self.notifyListeners("minuteRoster", data: active.roster)
        }
    }

    func match(_ match: GKMatch, didReceive data: Data, fromRemotePlayer player: GKPlayer) {
        guard !data.isEmpty, data.count <= Self.minuteMaxPacketBytes, let message = String(data: data, encoding: .utf8) else { return }
        DispatchQueue.main.async {
            guard let active = self.associatedMinuteMatch(for: match) else { return }
            let id = player.gamePlayerID
            guard !active.disconnected.contains(id) else { return }
            if active.connect(player) { self.notifyListeners("minuteRoster", data: active.roster) }
            guard active.peers[id] != nil else { return }
            // The authenticated sender comes from GameKit, never from peer-supplied JSON.
            self.notifyListeners("minutePacket", data: ["from": id, "data": message])
        }
    }

    func match(_ match: GKMatch, didFailWithError error: Error?) {
        DispatchQueue.main.async {
            guard let active = self.associatedMinuteMatch(for: match) else { return }
            self.minuteClose(active)
            self.notifyListeners("minuteFailure", data: ["message": "The Game Center connection was lost."])
        }
    }
}
