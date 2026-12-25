import SwiftUI

@main
struct TensWatchApp: App {
    @StateObject private var model: MinuteModel

    init() {
        let engine: MinuteEngine
        do {
            engine = try JSMinuteEngine()
        } catch {
            engine = UnavailableMinuteEngine(error: error)
        }
        _model = StateObject(wrappedValue: Self.makeModel(engine: engine))
    }

    private static func makeModel(engine: MinuteEngine) -> MinuteModel {
        #if DEBUG
        // CI opens the app in the watchOS Simulator with this argument to capture screenshots.
        let arguments = ProcessInfo.processInfo.arguments
        if engine.localProgressAllowed, let flag = arguments.firstIndex(of: "-TensWatchShowcaseMs"), flag + 1 < arguments.count,
           let elapsed = Double(arguments[flag + 1]), let defaults = UserDefaults(suiteName: "TensWatchShowcase") {
            defaults.removePersistentDomain(forName: "TensWatchShowcase")
            let model = MinuteModel(engine: engine, defaults: defaults)
            model.showcase(elapsedMs: elapsed)
            return model
        }
        #endif
        return MinuteModel(engine: engine)
    }

    var body: some Scene {
        WindowGroup {
            ContentView(model: model)
        }
    }
}

/// Stands in when the rules bundle can't load, so the app shows why instead of crashing.
private final class UnavailableMinuteEngine: MinuteEngine {
    private let error: Error
    let localProgressAllowed = false

    init(error: Error) { self.error = error }

    func start(_ mode: MinuteMode) throws { throw error }
    func frame(at ms: Double) throws -> MinuteFrame { throw error }
    func tap(_ id: String, at ms: Double) throws { throw error }
}
