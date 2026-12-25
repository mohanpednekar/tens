import SwiftUI

/// The phone's Min It colours, so a tier reads the same on the wrist as in the Factory.
enum TensWatchStyle {
    /// src/theme/tokens.js tierAccents.dark (the watch is always dark).
    static let tierAccents: [Color] = ([0x60a5fa, 0xf472b6, 0xa78bfa, 0xfb923c, 0x22d3ee, 0x38bdf8, 0xf87171, 0x818cf8] as [UInt32])
        .map { Color(hex: $0) }
    /// The phone's blue Accelerate button and green speed upgrade.
    static let accelerate = Color(hex: 0x3b82f6)
    static let speed = Color(hex: 0x22c55e)
    static let win = Color(hex: 0x4ade80)
    static let loss = Color(hex: 0xf87171)

    static func tier(_ index: Int) -> Color { tierAccents[index % tierAccents.count] }
}

extension Color {
    init(hex: UInt32) {
        self.init(red: Double((hex >> 16) & 0xff) / 255, green: Double((hex >> 8) & 0xff) / 255, blue: Double(hex & 0xff) / 255)
    }
}

struct ContentView: View {
    @ObservedObject var model: MinuteModel

    var body: some View {
        NavigationStack {
            if let frame = model.frame {
                switch frame.phase {
                case .prep: PrepView(frame: frame, exit: model.exitPrep, canExit: model.canExitPrep,
                                     pending: model.admissionPending, failed: model.admissionFailed,
                                     retry: model.retryAdmission, abandon: model.abandonAdmission)
                case .play: RoundView(frame: frame, tap: model.tap)
                case .done: ResultView(frame: frame, done: model.done)
                }
            } else {
                HomeView(model: model).navigationTitle("Min It")
            }
        }
    }
}

// MARK: - Home

struct HomeView: View {
    @ObservedObject var model: MinuteModel

    var body: some View {
        ScrollView {
            VStack(spacing: 10) {
                HStack(spacing: 6) {
                    RuleChip(icon: "timer", text: "60s")
                    RuleChip(icon: "hand.tap.fill", text: "10 taps")
                }
                if model.freeAvailable {
                    Button(action: model.playFree) {
                        Label("Free round", systemImage: "play.fill").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(TensWatchStyle.accelerate)
                    .disabled(!model.canPlay)
                }
                if model.localProgressAllowed || model.canonicalProgressSupported {
                    Button(action: model.playBot) {
                        Label("Bot duel", systemImage: "cpu").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.bordered)
                    .disabled(!model.canPlay || (model.attempts?.balance ?? 0) == 0)
                    AttemptLine(status: model.attempts, refresh: model.refreshAttempts)
                    if model.canonicalProgressSupported && !model.onlineReady {
                        Button("Retry connection", action: model.refreshAttempts).font(.footnote)
                    }
                }
                if let notice = model.notice {
                    Text(notice)
                        .font(.footnote)
                        .foregroundStyle(.orange)
                        .multilineTextAlignment(.center)
                }
            }
            .frame(maxWidth: .infinity)
        }
        .onAppear(perform: model.refreshAttempts)
    }
}

struct RuleChip: View {
    let icon: String
    let text: String

    var body: some View {
        HStack(spacing: 2) {
            Image(systemName: icon).foregroundStyle(.secondary)
            Text(text).lineLimit(1)
        }
        .font(.system(size: 11, weight: .semibold, design: .rounded))
        .padding(.horizontal, 6)
        .padding(.vertical, 3)
        .background(Capsule().fill(Color.white.opacity(0.12)))
    }
}

/// The phone lobby's ten attempt slots, with the refill countdown under them.
struct AttemptLine: View {
    let status: AttemptBank.Status?
    let refresh: () -> Void

    var body: some View {
        if let status {
            VStack(spacing: 4) {
                SlotBar(filled: status.balance, total: AttemptBank.limit, tint: .white)
                    .frame(height: 5)
                Text("\(status.balance) of \(AttemptBank.limit) attempts")
                    .font(.caption2.monospacedDigit())
                    .foregroundStyle(.secondary)
                if let nextAt = status.nextAt {
                    TimelineView(.periodic(from: .now, by: 1)) { context in
                        let left = max(0, Double(nextAt) / 1_000 - context.date.timeIntervalSince1970)
                        Text("Next in \(Self.countdown(left))")
                            .font(.caption2.monospacedDigit())
                            .foregroundStyle(.secondary)
                            .onChange(of: left == 0) { _, ready in if ready { refresh() } }
                    }
                }
            }
            .accessibilityElement(children: .combine)
        } else {
            Text("Checking your attempts…").font(.footnote).foregroundStyle(.secondary)
        }
    }

    static func countdown(_ seconds: Double) -> String {
        let whole = Int(seconds.rounded(.up))
        return String(format: "%d:%02d", whole / 60, whole % 60)
    }
}

/// A row of slots, filled from the left: attempts on the home screen, taps in a round.
struct SlotBar: View {
    let filled: Int
    let total: Int
    let tint: Color

    var body: some View {
        HStack(spacing: 3) {
            ForEach(0..<max(0, total), id: \.self) { index in
                Capsule().fill(index < filled ? tint : Color.white.opacity(0.18))
            }
        }
        .accessibilityHidden(true)
    }
}

// MARK: - Countdown

struct PrepView: View {
    let frame: MinuteFrame
    let exit: () -> Void
    let canExit: Bool
    let pending: Bool
    let failed: Bool
    let retry: () -> Void
    let abandon: () -> Void

    var body: some View {
        ScrollView {
            VStack(spacing: 8) {
                ZStack {
                    Circle().stroke(Color.white.opacity(0.15), lineWidth: 6)
                    Circle()
                        .trim(from: 0, to: CGFloat(frame.prepSeconds) / 10)
                        .stroke(TensWatchStyle.accelerate, style: StrokeStyle(lineWidth: 6, lineCap: .round))
                        .rotationEffect(.degrees(-90))
                        .animation(.linear(duration: 1), value: frame.prepSeconds)
                    Text("\(frame.prepSeconds)")
                        .font(.system(size: 40, weight: .bold, design: .rounded).monospacedDigit())
                }
                .frame(width: 86, height: 86)
                .accessibilityElement(children: .ignore)
                .accessibilityLabel("Starts in \(frame.prepSeconds) seconds")
                VStack(spacing: 1) {
                    Text("GOAL").font(.system(size: 10, weight: .bold)).foregroundStyle(.secondary)
                    Text(frame.goal)
                        .font(.headline)
                        .multilineTextAlignment(.center)
                }
                HStack(spacing: 6) {
                    RuleChip(icon: "bolt.fill", text: "×\(frame.production.formatted())")
                    if let bot = frame.bot { RuleChip(icon: "cpu", text: bot.name) }
                }
                Text(frame.seedName).font(.caption2).foregroundStyle(.secondary)
                if pending { ProgressView("Confirming attempt…") }
                else if failed {
                    Button("Retry confirmation", action: retry)
                    Button("Abandon round", role: .cancel, action: abandon).font(.footnote)
                    Text("Attempt may already be used.").font(.caption2).foregroundStyle(.secondary)
                } else if canExit { Button("Exit countdown", role: .cancel, action: exit) }
            }
            .frame(maxWidth: .infinity)
        }
    }
}

// MARK: - Round

/// Keep the live controls in reach; only accessibility layouts that do not fit
/// the available display need a scroll fallback. The clock stays in the toolbar.
struct RoundView: View {
    let frame: MinuteFrame
    let tap: (String) -> Void

    @Environment(\.accessibilityVoiceOverEnabled) private var voiceOverEnabled
    @State private var tierPosition = Self.showcaseTierPosition
    @FocusState private var crownFocused: Bool

    var body: some View {
        ViewThatFits(in: .vertical) {
            fittedSurface.fixedSize(horizontal: false, vertical: true)
            ScrollView { playSurface }
        }
        .toolbar {
            ToolbarItem(placement: .topBarLeading) {
                HStack(spacing: 5) {
                    Text(frame.clock)
                        .font(.system(.title3, design: .rounded).bold().monospacedDigit())
                        .foregroundStyle(frame.urgent ? TensWatchStyle.loss : Color.primary)
                        .accessibilityLabel("Time left \(frame.clock)")
                    Text("\(frame.tapsLeft) taps")
                        .font(.caption2.monospacedDigit())
                        .foregroundStyle(.secondary)
                        .accessibilityLabel("\(frame.tapsLeft) taps left")
                }
                .lineLimit(1)
            }
        }
    }

    @ViewBuilder private var fittedSurface: some View {
        if voiceOverEnabled || frame.tiers.count < 2 {
            playSurface
        } else {
            playSurface
                .focusable()
                .focused($crownFocused)
                .digitalCrownRotation(
                    $tierPosition,
                    from: 0,
                    through: Double(frame.tiers.count - 1),
                    sensitivity: .low,
                    isContinuous: false,
                    isHapticFeedbackEnabled: false,
                    onChange: { _ in }
                )
                .onAppear { crownFocused = true }
        }
    }

    private var playSurface: some View {
        VStack(spacing: 5) {
            RoundHUD(frame: frame)
            FactoryPad(frame: frame, tierPosition: $tierPosition, tap: tap)
        }
        .padding(.horizontal, 2)
        .padding(.bottom, 2)
    }

    private static var showcaseTierPosition: Double {
        #if DEBUG
        return ProcessInfo.processInfo.arguments.contains("-TensWatchShowcaseLastTier") ? 4 : 0
        #else
        return 0
        #endif
    }
}

struct RoundHUD: View {
    let frame: MinuteFrame

    var body: some View {
        VStack(spacing: 2) {
            HStack(alignment: .firstTextBaseline, spacing: 4) {
                Text(frame.scoreText)
                    .font(.system(.title3, design: .rounded).bold().monospacedDigit())
                    .lineLimit(1)
                    .minimumScaleFactor(0.65)
                    .layoutPriority(1)
                    .accessibilityLabel("Your score \(frame.scoreText)")
                    .accessibilityHint(frame.goal)
                Spacer(minLength: 0)
                if let bot = frame.bot {
                    Text("vs \(bot.scoreText)")
                        .font(.system(.caption2, design: .rounded).monospacedDigit())
                        .foregroundStyle(.secondary)
                        .lineLimit(1)
                        .minimumScaleFactor(0.65)
                        .accessibilityLabel("\(bot.name) score \(bot.scoreText)")
                }
            }
            SlotBar(filled: frame.tapsLeft, total: frame.taps, tint: frame.urgent ? TensWatchStyle.loss : .white)
                .frame(height: 4)
        }
        .padding(.horizontal, 2)
    }
}

/// Your share of the two scores, so a glance shows who is ahead.
struct DuelBar: View {
    let you: Double
    let them: Double

    var body: some View {
        GeometryReader { geo in
            HStack(spacing: 2) {
                Capsule().fill(TensWatchStyle.win).frame(width: max(3, (geo.size.width - 2) * share))
                Capsule().fill(Color.white.opacity(0.25))
            }
        }
        .accessibilityHidden(true)
    }

    private var share: Double {
        let total = you + them
        return total > 0 && total.isFinite ? you / total : 0.5
    }
}

/// Tier selection is navigation, not an engine action. Each legal choice still
/// dispatches its original ID and is only enabled when the engine allows it.
struct FactoryPad: View {
    let frame: MinuteFrame
    @Binding var tierPosition: Double
    let tap: (String) -> Void

    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @ScaledMetric(relativeTo: .caption2) private var tierLabelSize = 10.0

    private var selectedIndex: Int {
        min(max(0, Int(tierPosition.rounded())), max(0, frame.tiers.count - 1))
    }

    private var selected: MinuteFrame.Tier? {
        frame.tiers.indices.contains(selectedIndex) ? frame.tiers[selectedIndex] : nil
    }

    var body: some View {
        if let tier = selected {
            VStack(spacing: 4) {
                HStack(spacing: 4) {
                    Button {
                        tierPosition = Double((selectedIndex + 1) % frame.tiers.count)
                    } label: {
                        VStack(spacing: 1) {
                            tierStrip
                            HStack(spacing: 3) {
                                PriceText(tier.owned)
                                Image(systemName: "chevron.right").font(.caption2)
                            }
                        }
                        .frame(maxWidth: .infinity, minHeight: 44)
                    }
                    .buttonStyle(GameKeyStyle(tint: tint(tier), progress: nil))
                    .accessibilityLabel("Next tier")
                    .accessibilityValue("\(Self.tierNames[tier.symbol] ?? tier.symbol), tier \(selectedIndex + 1) of \(frame.tiers.count), \(tier.owned) generators")
                    .accessibilityHint("Switches tiers without spending a game tap.")
                    .accessibilityIdentifier("watch-next-tier")

                    if let accelerate = choice("accelerate") {
                        GameKey(choice: accelerate, tint: TensWatchStyle.accelerate, tap: tap) {
                            ActionFace(title: "Accel.", price: accelerate.price)
                        }
                        .frame(width: 58)
                    }
                }

                HStack(spacing: 4) {
                    if let buy = choice(tier.id) {
                        GameKey(choice: buy, tint: tint(tier), progress: tier.progress / 100, tap: tap) {
                            ActionFace(title: "Buy", price: buy.price)
                        }
                    }
                    if let speed = choice("speed:\(tier.id)") {
                        GameKey(choice: speed, tint: TensWatchStyle.speed, tap: tap) {
                            ActionFace(title: "Speed", price: speed.price)
                        }
                    }
                    if let single = choice("one:\(tier.id)") {
                        GameKey(choice: single, tint: tint(tier), tap: tap) {
                            ActionFace(title: "+1", price: single.price)
                        }
                    }
                }
            }
        }
    }

    private static let tierNames = [
        "KB": "Kilobytes", "MB": "Megabytes", "GB": "Gigabytes",
        "TB": "Terabytes", "PB": "Petabytes"
    ]

    private var tierStrip: some View {
        GeometryReader { geometry in
            let count = frame.tiers.count
            let rowWidth = geometry.size.width - CGFloat(max(0, count - 1))
            let emphasisWidth = min(6, rowWidth / 8)
            let baseWidth = max(0, (rowWidth - emphasisWidth) / CGFloat(max(1, count)))
            HStack(spacing: 1) {
                ForEach(Array(frame.tiers.enumerated()), id: \.element.id) { index, option in
                    let active = index == selectedIndex
                    let weight = reduceMotion ? (active ? 1.0 : 0.0) : max(0, 1 - abs(tierPosition - Double(index)))
                    Text(option.symbol)
                        .font(.system(size: tierLabelSize + 3 * weight, weight: active ? .heavy : .semibold, design: .rounded))
                        .foregroundStyle(active ? Color.white : Color.white.opacity(0.72))
                        .lineLimit(1)
                        .minimumScaleFactor(0.7)
                        .frame(width: baseWidth + emphasisWidth * weight, height: tierLabelSize + 7)
                        .background(Capsule().fill(Color.white.opacity(active ? 0.24 : 0)))
                }
            }
            .frame(maxWidth: .infinity)
        }
        .frame(height: tierLabelSize + 7)
        .accessibilityHidden(true)
    }

    private func choice(_ id: String) -> MinuteFrame.Choice? {
        frame.choices.first { $0.id == id }
    }

    private func tint(_ tier: MinuteFrame.Tier) -> Color {
        TensWatchStyle.tier(frame.tiers.firstIndex { $0.id == tier.id } ?? 0)
    }
}

struct ActionFace: View {
    let title: String
    let price: String

    var body: some View {
        VStack(spacing: 0) {
            Text(title)
                .font(.system(.caption2, design: .rounded).bold())
                .lineLimit(1)
                .minimumScaleFactor(0.8)
            PriceText(price)
        }
    }
}

struct PriceText: View {
    let price: String
    init(_ price: String) { self.price = price }

    var body: some View {
        Text(price)
            .font(.system(.caption2, design: .rounded).monospacedDigit())
            .lineLimit(1)
            .minimumScaleFactor(0.6)
    }
}

/// One Factory action as a tinted key. Unaffordable keys dim, as on the phone,
/// and a buy key fills along its bottom edge with the level's progress.
struct GameKey<Face: View>: View {
    let choice: MinuteFrame.Choice
    let tint: Color
    let progress: Double?
    let tap: (String) -> Void
    let face: Face

    init(choice: MinuteFrame.Choice, tint: Color, progress: Double? = nil, tap: @escaping (String) -> Void, @ViewBuilder face: () -> Face) {
        self.choice = choice
        self.tint = tint
        self.progress = progress
        self.tap = tap
        self.face = face()
    }

    var body: some View {
        Button { tap(choice.id) } label: {
            face.frame(maxWidth: .infinity, minHeight: 44)
        }
        .buttonStyle(GameKeyStyle(tint: tint, progress: progress))
        .disabled(!choice.enabled)
        .accessibilityLabel(choice.label)
        .accessibilityValue(choice.price)
        .accessibilityIdentifier("watch-action-\(choice.id)")
    }
}

struct GameKeyStyle: ButtonStyle {
    let tint: Color
    let progress: Double?

    func makeBody(configuration: Configuration) -> some View {
        GameKeyBody(configuration: configuration, tint: tint, progress: progress)
    }
}

private struct GameKeyBody: View {
    let configuration: ButtonStyleConfiguration
    let tint: Color
    let progress: Double?
    @Environment(\.isEnabled) private var isEnabled

    private var fill: Double {
        guard isEnabled else { return 0.1 }
        return configuration.isPressed ? 0.55 : 0.32
    }

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: 11, style: .continuous)
        configuration.label
            .padding(.horizontal, 3)
            .contentShape(shape)
            .foregroundStyle(isEnabled ? Color.white : Color.white.opacity(0.4))
            .background(shape.fill(tint.opacity(fill)))
            .overlay(alignment: .bottomLeading) {
                if let progress {
                    GeometryReader { geo in
                        Rectangle()
                            .fill(tint.opacity(isEnabled ? 1 : 0.35))
                            .frame(width: geo.size.width * min(1, max(0, progress)), height: 3)
                            .frame(maxHeight: .infinity, alignment: .bottom)
                    }
                }
            }
            .clipShape(shape)
            .overlay(shape.strokeBorder(tint.opacity(isEnabled ? 0.85 : 0.2), lineWidth: 1))
            .scaleEffect(configuration.isPressed ? 0.94 : 1)
            .animation(.easeOut(duration: 0.12), value: configuration.isPressed)
    }
}

// MARK: - Result

struct ResultView: View {
    let frame: MinuteFrame
    let done: () -> Void

    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        ScrollView {
            VStack(spacing: 4) {
                HStack(spacing: 5) {
                    outcomeIcon
                    outcomeTitle
                }
                Text(frame.goal)
                    .font(.caption2)
                    .foregroundStyle(.secondary)
                    .multilineTextAlignment(.center)
                VStack(spacing: 3) {
                    ScoreRow(name: frame.mode == "free" ? "Score" : "You", value: frame.scoreText, leading: frame.result?.outcome == .win)
                    if let bot = frame.bot {
                        ScoreRow(name: bot.name, value: bot.scoreText, leading: frame.result?.outcome == .loss)
                        DuelBar(you: frame.score, them: bot.score).frame(height: 3)
                    }
                }
                .padding(.horizontal, 6)
                .padding(.vertical, 5)
                .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color.white.opacity(0.08)))
            }
            .frame(maxWidth: .infinity)
        }
        // Don't intercept the Crown or alter content geometry mid-scroll. The
        // same native scroll brings the score card into view and returns to the top.
        .defaultScrollAnchor(Self.showcaseScrolled ? .bottom : .top)
        .safeAreaInset(edge: .bottom, spacing: 2) {
            Button(action: done) {
                Text("Done").frame(maxWidth: .infinity, minHeight: 44)
            }
            .buttonStyle(.borderedProminent)
            .tint(TensWatchStyle.accelerate)
            .frame(maxWidth: .infinity)
            .background(.black)
        }
    }

    private var outcomeIcon: some View {
        Image(systemName: icon)
            .font(.headline.weight(.semibold))
            .foregroundStyle(tint)
            .accessibilityHidden(true)
            .visualEffect { content, geometry in
                let top = geometry.frame(in: .scrollView(axis: .vertical)).minY
                let progress = reduceMotion ? 0 : min(1, max(0, -top / 24))
                return content
                    .scaleEffect(1 - 0.4 * progress, anchor: .bottom)
                    .opacity(1 - 0.3 * progress)
            }
    }

    private var outcomeTitle: some View {
        Text(title)
            .font(.system(.title3, design: .rounded).weight(.heavy))
            .foregroundStyle(tint)
            .multilineTextAlignment(.center)
            .accessibilityAddTraits(.isHeader)
    }

    private static var showcaseScrolled: Bool {
        #if DEBUG
        return ProcessInfo.processInfo.arguments.contains("-TensWatchShowcaseScrolledResult")
        #else
        return false
        #endif
    }

    private var title: String {
        switch frame.result?.outcome {
        case .win: return "You win"
        case .loss: return "\(frame.bot?.name ?? "Bot") wins"
        case .tie: return "Tie"
        case nil: return frame.mode == "free" ? "Round over" : "No winner"
        }
    }

    private var icon: String {
        switch frame.result?.outcome {
        case .win: return "trophy.fill"
        case .loss: return "xmark.circle.fill"
        case .tie: return "equal.circle.fill"
        case nil: return "flag.checkered"
        }
    }

    private var tint: Color {
        switch frame.result?.outcome {
        case .win: return TensWatchStyle.win
        case .loss: return TensWatchStyle.loss
        case .tie, nil: return .primary
        }
    }
}

struct ScoreRow: View {
    let name: String
    let value: String
    let leading: Bool

    var body: some View {
        HStack {
            Text(name).font(.footnote).lineLimit(1)
            Spacer(minLength: 4)
            Text(value)
                .font(.system(.footnote, design: .rounded).monospacedDigit().weight(leading ? .bold : .regular))
                .foregroundStyle(leading ? TensWatchStyle.win : Color.primary)
        }
        .accessibilityElement(children: .combine)
    }
}
