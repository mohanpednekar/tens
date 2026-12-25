import Foundation

// Mirrors the plain frames from src/watch/minuteWatch.js (WATCH_MINUTE_API_VERSION 1).
// The watch only renders these; the seeded rules, bot and scoring live in the shared game code.
struct MinuteFrame: Decodable, Equatable {
    enum Phase: String, Decodable { case prep, play, done }

    struct Choice: Decodable, Identifiable, Equatable {
        let id: String
        let label: String
        let price: String
        let enabled: Bool
    }

    struct Tier: Decodable, Identifiable, Equatable {
        let id: String
        let symbol: String
        let owned: String
        let levels: Int
        let progress: Double
    }

    struct Opponent: Decodable, Equatable {
        let name: String
        let score: Double
        let scoreText: String
    }

    struct Result: Decodable, Equatable {
        enum Outcome: String, Decodable { case win, loss, tie }
        let score: Double
        let scoreText: String
        let outcome: Outcome?
        /// nil when the round ended with no winner, which plays no result buzz.
        let pulse: Pulse?
    }

    /// Min It's haptics, shared with the phone: getMinuteClockPulse and
    /// getMinuteResultPulse in src/game/minuteHaptics.js.
    enum Pulse: String, Decodable { case start, tap, light, medium, win, loss, tie }

    let mode: String
    let phase: Phase
    let prepSeconds: Int
    let timeLeftMs: Double
    let clock: String
    let urgent: Bool
    let clockSecond: Int
    let pulse: Pulse?
    let goal: String
    let seedName: String
    let production: Double
    let score: Double
    let scoreText: String
    let balanceText: String
    let tapsLeft: Int
    let taps: Int
    let accelerateLevel: Double
    let tiers: [Tier]
    let choices: [Choice]
    let bot: Opponent?
    let result: Result?
    let matchId: String?
}

enum MinuteMode: Equatable {
    /// Today's practice seed: the one free solo round per installation.
    case free(wallMs: Double)
    /// A seeded duel against one labelled bot. Spends an attempt when play starts.
    case bot(seed: String)
}

/// Runs one Min It session. Times are milliseconds since the session began, on a monotonic clock.
protocol MinuteEngine: AnyObject {
    var localProgressAllowed: Bool { get }
    var canonicalProgressSupported: Bool { get }
    func authorizeOnlineStart(requestID: String, matchID: String?) throws
    func start(_ mode: MinuteMode) throws
    func frame(at ms: Double) throws -> MinuteFrame
    func tap(_ id: String, at ms: Double) throws
}

extension MinuteEngine {
    var canonicalProgressSupported: Bool { false }
    func authorizeOnlineStart(requestID: String, matchID: String?) throws {
        throw MinuteEngineError.unavailable
    }
}

enum MinuteEngineError: LocalizedError {
    case unavailable
    case invalidFrame(String)
    case script(String)

    var errorDescription: String? {
        switch self {
        case .unavailable: return "Min It isn't ready on this watch yet."
        case .invalidFrame(let detail): return "Min It couldn't read the round (\(detail))."
        case .script(let detail): return "Min It hit an error: \(detail.split(separator: "\n").first ?? "unknown")"
        }
    }
}
