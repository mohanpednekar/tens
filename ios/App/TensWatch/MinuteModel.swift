import Combine
import Foundation
import WatchKit
import WatchConnectivity

/// Drives one Min It session on the watch: the free round, a bot duel and the attempt bank.
@MainActor
final class MinuteModel: ObservableObject {
    static let introKey = "tens_min_it_intro"
    private static let countdownMs: Double = 10_000

    @Published private(set) var frame: MinuteFrame?
    @Published private(set) var attempts: AttemptBank.Status?
    @Published private(set) var freeAvailable: Bool
    @Published var notice: String?
    let localProgressAllowed: Bool
    let canonicalProgressSupported: Bool
    @Published private(set) var onlineReady = false
    @Published private(set) var admissionPending = false
    @Published private(set) var admissionFailed = false
    private var relay: CanonicalMinuteWatchClient?
    private var onlineToken: String?
    private var observedAt: Int64?
    private var requestID: String?
    private var matchID: String?
    private var statusPending = false
    private var lifecycle = UUID()

    private let engine: MinuteEngine
    private let bank: AttemptBank
    private let defaults: UserDefaults
    private var origin: TimeInterval = 0
    private var mode: MinuteMode?
    private var attemptSpent = false
    private var lastPulse: Int?
    private var finished = false
    private var ticker: AnyCancellable?

    init(engine: MinuteEngine, defaults: UserDefaults = .standard) {
        self.engine = engine
        self.defaults = defaults
        bank = AttemptBank(defaults: defaults)
        let allowed = engine.localProgressAllowed
        localProgressAllowed = allowed
        canonicalProgressSupported = engine.canonicalProgressSupported
        freeAvailable = allowed && defaults.string(forKey: Self.introKey) != "played"
        if localProgressAllowed { refreshAttempts() }
        else if canonicalProgressSupported {
            let client = CanonicalMinuteWatchClient()
            relay = client
            client.onReachability = { [weak self] in
                guard let self, !self.inRound else { return }
                self.refreshAttempts()
            }
            client.activate()
        } else { notice = "Min It is not ready on this watch yet." }
    }

    var inRound: Bool { frame != nil }

    private var wallMs: Int64 { Int64((Date().timeIntervalSince1970 * 1_000).rounded(.down)) }
    private var elapsedMs: Double { max(0, (ProcessInfo.processInfo.systemUptime - origin) * 1_000) }

    func refreshAttempts() {
        if localProgressAllowed { attempts = bank.status(now: wallMs); return }
        guard canonicalProgressSupported, !inRound, !statusPending else { return }
        fetchOnlineStatus { _ in }
    }

    var canPlay: Bool { localProgressAllowed || (canonicalProgressSupported && onlineReady && !statusPending) }
    var canExitPrep: Bool { !admissionPending && requestID == nil }

    private func applyOnlineStatus(_ value: CanonicalMinuteWatchClient.Status) {
        onlineToken = value.token
        observedAt = value.observedAt
        onlineReady = true
        freeAvailable = !value.practiceUsed
        // Display-only countdown is relative to an acknowledged server
        // observation. A false local clock never grants or spends an attempt.
        let now = wallMs
        let next = value.nextAt.map { now + max(0, $0 - value.observedAt) }
        attempts = AttemptBank.Status(balance: value.balance, nextAt: next)
    }

    private func fetchOnlineStatus(completion: @escaping (Bool) -> Void) {
        guard let relay, !statusPending else { completion(false); return }
        statusPending = true
        onlineReady = false
        freeAvailable = false
        attempts = nil
        let generation = lifecycle
        relay.send(kind: "refresh", requestID: UUID().uuidString.lowercased(), token: nil, matchID: nil) { [weak self] result in
            guard let self, self.lifecycle == generation else { return }
            self.statusPending = false
            switch result {
            case .success(let value):
                self.applyOnlineStatus(value)
                self.notice = nil
                completion(true)
            case .failure:
                self.onlineToken = nil
                self.notice = "Connect to Tens on your paired iPhone and retry."
                completion(false)
            }
        }
    }

    func playFree() {
        guard canPlay, freeAvailable, !inRound else { return }
        if localProgressAllowed { begin(.free(wallMs: Double(wallMs))); return }
        fetchOnlineStatus { [weak self] ready in
            guard let self, ready, self.freeAvailable, let observed = self.observedAt else { return }
            self.begin(.free(wallMs: Double(observed)))
        }
    }

    func playBot() {
        guard canPlay, !inRound else { return }
        if canonicalProgressSupported {
            fetchOnlineStatus { [weak self] ready in
                guard let self, ready, (self.attempts?.balance ?? 0) > 0 else { return }
                self.begin(.bot(seed: Self.randomSeed()))
            }
            return
        }
        refreshAttempts()
        guard (attempts?.balance ?? 0) > 0 else {
            notice = "No attempt is available right now."
            return
        }
        begin(.bot(seed: Self.randomSeed()))
    }

    #if DEBUG
    /// Simulator screenshots only (TensWatchApp's -TensWatchShowcaseMs): a seeded bot
    /// duel that started `elapsedMs` ago, so a capture can show any moment of a round.
    func showcase(elapsedMs: Double) {
        let showsFiveTiers = ProcessInfo.processInfo.arguments.contains("-TensWatchShowcaseFiveTiers")
        // Exercise the densest (five-tier) seeded round on the smallest watch.
        let seed = showsFiveTiers ? "00000000000000000000000000000000" : "0123456789abcdef0123456789abcdef"
        begin(.bot(seed: seed))
        origin -= elapsedMs / 1_000
        refresh()
    }
    #endif

    /// Leaving during the ten-second preparation uses neither the free round nor an attempt.
    func exitPrep() {
        guard frame?.phase == .prep, canExitPrep else { return }
        close()
    }

    func done() {
        guard frame?.phase == .done else { return }
        close()
    }

    func tap(_ id: String) {
        guard frame?.phase == .play else { return }
        let before = frame?.tapsLeft
        do {
            try engine.tap(id, at: elapsedMs)
            refresh()
            if let after = frame?.tapsLeft, let before, after < before { WKInterfaceDevice.current().play(.click) }
        } catch {
            fail(error)
        }
    }

    private func begin(_ next: MinuteMode) {
        guard localProgressAllowed || (canonicalProgressSupported && onlineReady) else { return }
        notice = nil
        do {
            try engine.start(next)
            mode = next
            origin = ProcessInfo.processInfo.systemUptime
            attemptSpent = false
            requestID = nil; matchID = nil; admissionFailed = false; admissionPending = false
            finished = false
            lastPulse = nil
            refresh()
            ticker = Timer.publish(every: 0.125, on: .main, in: .common).autoconnect()
                .sink { [weak self] _ in self?.refresh() }
        } catch {
            fail(error)
        }
    }

    private func refresh() {
        guard mode != nil else { return }
        let elapsed = elapsedMs
        if canonicalProgressSupported && elapsed >= Self.countdownMs && !attemptSpent {
            // Do not advance the engine or start the 60 seconds during an
            // uncertain remote debit. Keep the preparation frame visible.
            guard requestID == nil, !admissionPending else { return }
            let prepared = try? engine.frame(at: Self.countdownMs - 1)
            guard let prepared else { close(); return }
            frame = prepared
            matchID = prepared.matchId
            requestID = UUID().uuidString.lowercased()
            confirmOnlineStart()
            return
        }
        let now = elapsed
        let next: MinuteFrame
        do {
            next = try engine.frame(at: now)
        } catch {
            fail(error)
            return
        }
        if now >= Self.countdownMs && !commitStart(next) { return }
        frame = next
        pulse(next)
        if next.phase == .done && !finished {
            finished = true
            ticker = nil
            if let pulse = next.result?.pulse { WKInterfaceDevice.current().play(Self.haptic(pulse)) }
            if localProgressAllowed { refreshAttempts() }
        }
    }

    /// The free round counts as played, and a bot duel spends its attempt, once play starts.
    private func commitStart(_ next: MinuteFrame) -> Bool {
        if canonicalProgressSupported { return attemptSpent }
        guard localProgressAllowed else { return false }
        guard !attemptSpent else { return true }
        attemptSpent = true
        switch mode {
        case .free:
            defaults.set("played", forKey: Self.introKey)
            freeAvailable = false
        case .bot:
            guard let matchId = next.matchId, bank.spend(matchId: matchId, now: wallMs) else {
                close()
                notice = "No attempt could be used. This duel didn't start."
                return false
            }
            refreshAttempts()
        case nil:
            break
        }
        return true
    }

    func retryAdmission() {
        guard admissionFailed, !admissionPending else { return }
        confirmOnlineStart()
    }

    func abandonAdmission() {
        guard admissionFailed, !admissionPending else { return }
        close()
        notice = "The attempt may already have been used. Check your balance."
    }

    private func confirmOnlineStart() {
        guard let relay, let requestID, let token = onlineToken, let mode, !admissionPending else { return }
        let kind: String
        switch mode {
        case .free: kind = "free"
        case .bot: kind = "bot"
            guard matchID != nil else { close(); notice = "Could not prepare the duel."; return }
        }
        admissionPending = true
        admissionFailed = false
        let generation = lifecycle
        relay.send(kind: kind, requestID: requestID, token: token, matchID: matchID) { [weak self] result in
            guard let self, self.lifecycle == generation, self.requestID == requestID else { return }
            self.admissionPending = false
            switch result {
            case .success(let status):
                self.applyOnlineStatus(status)
                guard status.accepted else {
                    self.close()
                    self.notice = "No attempt is available. This round didn't start."
                    return
                }
                do {
                    try self.engine.authorizeOnlineStart(requestID: requestID, matchID: self.matchID)
                    self.attemptSpent = true
                    // The entire 60-second play period begins AFTER receipt,
                    // not at the device timer or while the network was slow.
                    self.origin = ProcessInfo.processInfo.systemUptime - Self.countdownMs / 1000
                    self.refresh()
                } catch {
                    self.close()
                    self.notice = "The attempt was confirmed, but the round couldn't start."
                }
            case .failure:
                self.admissionFailed = true
                self.notice = "Could not confirm the attempt."
            }
        }
    }

    /// Plays the phone's clock haptic once per second of the round: a start buzz,
    /// a soft tick, then a stronger alternating pair in the last ten seconds.
    /// Missed seconds aren't replayed, as on the phone.
    private func pulse(_ next: MinuteFrame) {
        guard next.phase == .play, let kind = next.pulse, next.clockSecond != lastPulse else { return }
        lastPulse = next.clockSecond
        WKInterfaceDevice.current().play(Self.haptic(kind))
    }

    /// Apple Watch has fixed haptic types, so each phone pulse maps to the closest one.
    private static func haptic(_ pulse: MinuteFrame.Pulse) -> WKHapticType {
        switch pulse {
        case .start: return .start
        case .tap: return .click
        case .light: return .directionDown
        case .medium: return .directionUp
        case .win: return .success
        case .loss: return .failure
        case .tie: return .retry
        }
    }

    private func close() {
        lifecycle = UUID()
        admissionPending = false; admissionFailed = false; requestID = nil; matchID = nil
        ticker = nil
        mode = nil
        frame = nil
        refreshAttempts()
    }

    private func fail(_ error: Error) {
        close()
        notice = error.localizedDescription
    }

    private static func randomSeed() -> String {
        var generator = SystemRandomNumberGenerator()
        return (0..<16).map { _ in String(format: "%02x", UInt8.random(in: .min ... .max, using: &generator)) }.joined()
    }
}


// Immediate paired messages only. Do not put a debit into the OS transfer
// queue: it must correspond to the currently visible preparation round.
@MainActor
private final class CanonicalMinuteWatchClient: NSObject, WCSessionDelegate {
    struct Status {
        let token: String
        let accepted: Bool
        let balance: Int
        let observedAt: Int64
        let nextAt: Int64?
        let practiceUsed: Bool
    }
    enum Failure: Error { case unavailable, uncertain }
    var onReachability: (() -> Void)?
    private let clientID = UUID().uuidString.lowercased()

    func activate() {
        guard WCSession.isSupported() else { return }
        WCSession.default.delegate = self
        WCSession.default.activate()
    }

    nonisolated func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {
        Task { @MainActor in self.onReachability?() }
    }
    nonisolated func sessionReachabilityDidChange(_ session: WCSession) {
        Task { @MainActor in self.onReachability?() }
    }

    func send(kind: String, requestID: String, token: String?, matchID: String?,
              completion: @escaping (Result<Status, Failure>) -> Void) {
        guard WCSession.isSupported(), WCSession.default.activationState == .activated,
              WCSession.default.isReachable else { completion(.failure(.unavailable)); return }
        var message: [String: Any] = ["version": 1, "kind": kind, "requestID": requestID, "clientID": clientID]
        if let token { message["token"] = token }
        if let matchID { message["matchID"] = matchID }
        var finished = false
        func finish(_ result: Result<Status, Failure>) {
            guard !finished else { return }
            finished = true
            completion(result)
        }
        WCSession.default.sendMessage(message, replyHandler: { reply in
            Task { @MainActor in
                guard reply["ok"] as? Bool == true, reply["version"] as? Int == 1,
                      reply["requestID"] as? String == requestID, reply["clientID"] as? String == self.clientID,
                      let returned = reply["token"] as? String, returned.count == 64,
                      returned.allSatisfy({ "0123456789abcdef".contains($0) }),
                      token == nil || token == returned,
                      (reply["matchID"] as? String) == matchID,
                      let accepted = reply["accepted"] as? Bool,
                      let balance = reply["balance"] as? Int, (0...10).contains(balance),
                      let observedAt = reply["observedAt"] as? Int64, observedAt > 0,
                      let practiceUsed = reply["practiceUsed"] as? Bool else {
                    finish(.failure(.uncertain)); return
                }
                let nextAt = reply["nextAt"] as? Int64
                guard (balance == 10 ? nextAt == nil : nextAt != nil) else {
                    finish(.failure(.uncertain)); return
                }
                finish(.success(Status(token: returned, accepted: accepted, balance: balance,
                                       observedAt: observedAt, nextAt: nextAt, practiceUsed: practiceUsed)))
            }
        }, errorHandler: { _ in Task { @MainActor in finish(.failure(.uncertain)) } })
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: 12_000_000_000)
            finish(.failure(.uncertain))
        }
    }
}
