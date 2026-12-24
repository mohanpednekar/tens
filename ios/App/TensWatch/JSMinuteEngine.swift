import Foundation

/// Runs the phone's Min It rules on the watch: minute-engine.js, bundled from
/// src/watch/host.js by scripts/build-watch-engine.mjs, inside an embedded QuickJS.
final class JSMinuteEngine: MinuteEngine {
    /// Must match WATCH_MINUTE_API_VERSION in src/watch/minuteWatch.js.
    static let apiVersion = 1

    private let js: OpaquePointer
    private let decoder = JSONDecoder()
    private(set) var localProgressAllowed = false
    private(set) var canonicalProgressSupported = false

    init(bundle: Bundle = .main) throws {
        guard let url = bundle.url(forResource: "minute-engine", withExtension: "js"),
              let source = try? String(contentsOf: url, encoding: .utf8),
              let runtime = tens_js_create() else { throw MinuteEngineError.unavailable }
        js = runtime
        // From here deinit frees the runtime, also when this init throws.
        _ = try eval(source)
        let version = try eval("String(globalThis.TensMinute && TensMinute.version)")
        guard version == String(Self.apiVersion) else {
            throw MinuteEngineError.invalidFrame("engine version \(version)")
        }
        // Missing/unknown policy must never enable the old local bank.
        localProgressAllowed = try eval("String(TensMinute.localProgressAllowed)") == "true"
        canonicalProgressSupported = try eval("String(TensMinute.canonicalProgressSupported)") == "true"
    }

    deinit {
        tens_js_destroy(js)
    }

    func start(_ mode: MinuteMode) throws {
        let request: [String: Any]
        switch mode {
        case .free(let wallMs): request = ["mode": "free", "wallMs": wallMs]
        case .bot(let seed): request = ["mode": "bot", "seed": seed]
        }
        let json = String(decoding: try JSONSerialization.data(withJSONObject: request), as: UTF8.self)
        _ = try eval("TensMinute.start(\(try literal(json)))")
    }

    func authorizeOnlineStart(requestID: String, matchID: String?) throws {
        guard canonicalProgressSupported else { throw MinuteEngineError.unavailable }
        let json = String(decoding: try JSONSerialization.data(withJSONObject: [
            "requestID": requestID, "matchID": matchID.map { $0 as Any } ?? NSNull()
        ]), as: UTF8.self)
        _ = try eval("TensMinute.authorizeOnlineStart(\(try literal(json)))")
    }

    func frame(at ms: Double) throws -> MinuteFrame {
        try decode(try eval("TensMinute.frame(\(try number(ms)))"))
    }

    func tap(_ id: String, at ms: Double) throws {
        _ = try eval("TensMinute.tap(\(try literal(id)), \(try number(ms)))")
    }

    private func decode(_ json: String) throws -> MinuteFrame {
        do {
            return try decoder.decode(MinuteFrame.self, from: Data(json.utf8))
        } catch {
            throw MinuteEngineError.invalidFrame(String(describing: error))
        }
    }

    /// A JavaScript string literal, by way of JSON's escaping.
    private func literal(_ text: String) throws -> String {
        let data = try JSONSerialization.data(withJSONObject: [text])
        return String(String(decoding: data, as: UTF8.self).dropFirst().dropLast())
    }

    private func number(_ value: Double) throws -> String {
        guard value.isFinite else { throw MinuteEngineError.invalidFrame("clock \(value)") }
        return String(value)
    }

    private func eval(_ code: String) throws -> String {
        var failed: Int32 = 0
        let result = code.withCString { pointer in
            tens_js_eval(js, pointer, strlen(pointer), &failed)
        }
        defer { tens_js_free_string(result) }
        let text = result.map { String(cString: $0) } ?? ""
        if failed != 0 { throw MinuteEngineError.script(text) }
        return text
    }
}
