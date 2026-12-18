import Foundation

// Swift twin of src/services/minuteMatch/attempts.js. The bank is installation-local, so the
// watch keeps its own: one free starting attempt, then one per elapsed hour up to ten.
// Moving the clock back can never mint time. Keep the two in step.
struct AttemptBank {
    static let limit = 10
    static let intervalMs: Int64 = 3_600_000
    static let key = "tens:minute:attempt-bank:v1"
    private static let hold = 64

    struct Record: Codable, Equatable {
        var balance: Int
        var accruedAt: Int64
        var spent: [String]
    }

    struct Status: Equatable {
        let balance: Int
        let nextAt: Int64?
    }

    let defaults: UserDefaults

    init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
    }

    static func isMatchId(_ value: String) -> Bool {
        let parts = value.split(separator: "-", omittingEmptySubsequences: false)
        guard parts.count == 3, parts[0] == "match", parts[1].hasPrefix("v"),
              let version = Int(parts[1].dropFirst()), version >= 1, String(version) == parts[1].dropFirst(),
              parts[2].count == 32, parts[2].allSatisfy({ $0.isHexDigit && !$0.isUppercase }) else { return false }
        return true
    }

    private func parse(_ raw: Data?, now: Int64) throws -> Record {
        guard let raw else { return Record(balance: 1, accruedAt: now, spent: []) }
        let value = try JSONDecoder().decode(Record.self, from: raw)
        guard (0...Self.limit).contains(value.balance), value.accruedAt >= 0, value.spent.count <= Self.hold,
              value.spent.allSatisfy(Self.isMatchId) else { throw CocoaError(.coderInvalidValue) }
        return value
    }

    static func settle(_ record: Record, now: Int64) -> Record {
        if now < record.accruedAt || record.balance == limit { return record }
        let gained = (now - record.accruedAt) / intervalMs
        if gained <= 0 { return record }
        let balance = min(limit, record.balance + Int(gained))
        let accruedAt = balance == limit ? now : record.accruedAt + gained * intervalMs
        return Record(balance: balance, accruedAt: accruedAt, spent: record.spent)
    }

    private func read(now: Int64) throws -> (Record, Data?) {
        guard now >= 0 else { throw CocoaError(.coderInvalidValue) }
        let raw = defaults.data(forKey: Self.key)
        return (Self.settle(try parse(raw, now: now), now: now), raw)
    }

    private func write(_ record: Record, over raw: Data?) {
        guard let data = try? JSONEncoder().encode(record) else { return }
        if let raw, let old = try? JSONDecoder().decode(Record.self, from: raw), old == record { return }
        defaults.set(data, forKey: Self.key)
    }

    func status(now: Int64) -> Status? {
        guard let (record, raw) = try? read(now: now) else { return nil }
        write(record, over: raw)
        return Status(balance: record.balance, nextAt: record.balance >= Self.limit ? nil : record.accruedAt + Self.intervalMs)
    }

    func spend(matchId: String, now: Int64) -> Bool {
        guard Self.isMatchId(matchId), let (record, raw) = try? read(now: now) else { return false }
        if record.spent.contains(matchId) { return true }
        guard record.balance > 0 else { return false }
        write(Record(
            balance: record.balance - 1,
            accruedAt: record.balance == Self.limit ? max(now, record.accruedAt) : record.accruedAt,
            spent: Array((record.spent + [matchId]).suffix(Self.hold))
        ), over: raw)
        return true
    }
}
