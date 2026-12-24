import Combine
import Foundation
import WatchKit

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
        freeAvailable = allowed && defaults.string(forKey: Self.introKey) != "played"
        if localProgressAllowed { refreshAttempts() }
        else { notice = "Online Min It is not ready on this watch yet." }
    }

    var inRound: Bool { frame != nil }

    private var wallMs: Int64 { Int64((Date().timeIntervalSince1970 * 1_000).rounded(.down)) }
    private var elapsedMs: Double { max(0, (ProcessInfo.processInfo.systemUptime - origin) * 1_000) }

    func refreshAttempts() {
        guard localProgressAllowed else { return }
        attempts = bank.status(now: wallMs)
    }

    func playFree() {
        guard localProgressAllowed, freeAvailable, !inRound else { return }
        begin(.free(wallMs: Double(wallMs)))
    }

    func playBot() {
        guard localProgressAllowed, !inRound else { return }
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
        guard frame?.phase == .prep else { return }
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
        guard localProgressAllowed else { return }
        notice = nil
        do {
            try engine.start(next)
            mode = next
            origin = ProcessInfo.processInfo.systemUptime
            attemptSpent = false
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
        let now = elapsedMs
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
            refreshAttempts()
        }
    }

    /// The free round counts as played, and a bot duel spends its attempt, once play starts.
    private func commitStart(_ next: MinuteFrame) -> Bool {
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
