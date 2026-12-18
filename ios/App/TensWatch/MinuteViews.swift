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
                case .prep: PrepView(frame: frame, exit: model.exitPrep)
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
                    RuleChip(icon: "target", text: "1 goal")
                }
                if model.freeAvailable {
                    Button(action: model.playFree) {
                        Label("Free round", systemImage: "play.fill").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(TensWatchStyle.accelerate)
                }
                Button(action: model.playBot) {
                    Label("Bot duel", systemImage: "cpu").frame(maxWidth: .infinity)
                }
                .buttonStyle(.bordered)
                .disabled((model.attempts?.balance ?? 0) == 0)
                AttemptLine(status: model.attempts, refresh: model.refreshAttempts)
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
                Button("Exit countdown", role: .cancel, action: exit)
            }
            .frame(maxWidth: .infinity)
        }
    }
}

// MARK: - Round

/// The whole round on one screen: the clock sits beside the time, taps and scores stay
/// pinned under it, and the Factory keys fill the rest, scrolling with the Digital Crown
/// when a seed has more tiers.
struct RoundView: View {
    let frame: MinuteFrame
    let tap: (String) -> Void

    var body: some View {
        ScrollView {
            FactoryPad(frame: frame, tap: tap)
                .padding(.top, 2)
        }
        .safeAreaInset(edge: .top, spacing: 4) {
            RoundHUD(frame: frame)
        }
        .toolbar {
            ToolbarItem(placement: .topBarLeading) {
                Text(frame.clock)
                    .font(.system(size: 22, weight: .heavy, design: .rounded).monospacedDigit())
                    .foregroundStyle(frame.urgent ? TensWatchStyle.loss : Color.primary)
                    .accessibilityLabel("Time left \(frame.clock)")
            }
        }
    }
}

struct RoundHUD: View {
    let frame: MinuteFrame

    var body: some View {
        VStack(alignment: .leading, spacing: 3) {
            HStack(spacing: 5) {
                SlotBar(filled: frame.tapsLeft, total: frame.taps, tint: frame.urgent ? TensWatchStyle.loss : .white)
                    .frame(height: 5)
                Text("\(frame.tapsLeft)")
                    .font(.system(size: 12, weight: .bold, design: .rounded).monospacedDigit())
            }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("\(frame.tapsLeft) taps left")
            HStack(alignment: .firstTextBaseline, spacing: 4) {
                Text(frame.scoreText)
                    .font(.system(size: 17, weight: .bold, design: .rounded).monospacedDigit())
                    .foregroundStyle(youLead ? TensWatchStyle.win : Color.primary)
                    .lineLimit(1)
                    .minimumScaleFactor(0.6)
                    .accessibilityLabel("Your score \(frame.scoreText)")
                Spacer(minLength: 2)
                if let bot = frame.bot {
                    Text("\(bot.name) \(bot.scoreText)")
                        .font(.system(size: 12, weight: .medium, design: .rounded).monospacedDigit())
                        .foregroundStyle(.secondary)
                        .lineLimit(1)
                        .minimumScaleFactor(0.6)
                }
            }
            if let bot = frame.bot {
                DuelBar(you: frame.score, them: bot.score).frame(height: 3)
            }
            Text(frame.goal)
                .font(.system(size: 11, weight: .medium))
                .foregroundStyle(.secondary)
                .lineLimit(1)
                .minimumScaleFactor(0.7)
        }
        .padding(.horizontal, 4)
        .padding(.bottom, 4)
        .background(Color.black)
    }

    private var youLead: Bool { frame.bot.map { frame.score > $0.score } ?? false }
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

/// The phone's Factory controls as big keys: Accelerate, then one row per tier with
/// its buy key (filling with the level's progress) and speed key, then single buys.
struct FactoryPad: View {
    let frame: MinuteFrame
    let tap: (String) -> Void

    private var choices: [String: MinuteFrame.Choice] {
        Dictionary(frame.choices.map { ($0.id, $0) }, uniquingKeysWith: { first, _ in first })
    }

    private var singles: [MinuteFrame.Choice] { frame.choices.filter { $0.id.hasPrefix("one:") } }

    var body: some View {
        let byId = choices
        VStack(spacing: 5) {
            if let accelerate = byId["accelerate"] {
                GameKey(choice: accelerate, tint: TensWatchStyle.accelerate, tap: tap) {
                    HStack(spacing: 4) {
                        Image(systemName: "globe")
                        VStack(alignment: .leading, spacing: 0) {
                            Text("Accelerate").font(.system(size: 13, weight: .semibold))
                            Text("Level \(frame.accelerateLevel.formatted())")
                                .font(.system(size: 10))
                                .opacity(0.7)
                        }
                        Spacer(minLength: 2)
                        PriceText(accelerate.price)
                    }
                }
            }
            ForEach(Array(frame.tiers.enumerated()), id: \.element.id) { index, tier in
                TierRow(tier: tier, tint: TensWatchStyle.tier(index), buy: byId[tier.id], speed: byId["speed:\(tier.id)"], tap: tap)
            }
            if !singles.isEmpty {
                HStack(spacing: 5) {
                    ForEach(singles) { single in
                        GameKey(choice: single, tint: .gray, tap: tap) {
                            VStack(spacing: 0) {
                                Text(single.label).font(.system(size: 12, weight: .semibold))
                                PriceText(single.price)
                            }
                        }
                    }
                }
            }
        }
        .padding(.horizontal, 2)
    }
}

struct TierRow: View {
    let tier: MinuteFrame.Tier
    let tint: Color
    let buy: MinuteFrame.Choice?
    let speed: MinuteFrame.Choice?
    let tap: (String) -> Void

    var body: some View {
        HStack(spacing: 4) {
            VStack(spacing: 0) {
                Text(tier.symbol)
                    .font(.system(size: 14, weight: .heavy, design: .rounded))
                    .foregroundStyle(tint)
                Text(tier.owned)
                    .font(.system(size: 10, weight: .medium, design: .rounded).monospacedDigit())
                    .lineLimit(1)
                    .minimumScaleFactor(0.5)
            }
            .frame(width: 34)
            .accessibilityElement(children: .combine)
            if let buy {
                GameKey(choice: buy, tint: tint, progress: tier.progress / 100, tap: tap) {
                    KeyFace(icon: "cart.fill", title: "\(tier.levels)", price: buy.price)
                }
            }
            if let speed {
                GameKey(choice: speed, tint: TensWatchStyle.speed, tap: tap) {
                    KeyFace(icon: "bolt.fill", title: nil, price: speed.price)
                }
            }
        }
    }
}

struct KeyFace: View {
    let icon: String
    let title: String?
    let price: String

    var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: 2) {
                Image(systemName: icon).font(.system(size: 11))
                if let title { Text(title).font(.system(size: 12, weight: .bold, design: .rounded).monospacedDigit()) }
            }
            PriceText(price)
        }
    }
}

struct PriceText: View {
    let price: String
    init(_ price: String) { self.price = price }

    var body: some View {
        Text(price)
            .font(.system(size: 11, weight: .medium, design: .rounded).monospacedDigit())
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
            face.frame(maxWidth: .infinity, minHeight: 36)
        }
        .buttonStyle(GameKeyStyle(tint: tint, progress: progress))
        .disabled(!choice.enabled)
        .accessibilityLabel(choice.label)
        .accessibilityValue(choice.price)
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
            .padding(.vertical, 3)
            .padding(.horizontal, 6)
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

    var body: some View {
        ScrollView {
            VStack(spacing: 6) {
                Image(systemName: icon)
                    .font(.system(size: 30, weight: .semibold))
                    .foregroundStyle(tint)
                    .accessibilityHidden(true)
                Text(title)
                    .font(.system(size: 22, weight: .heavy, design: .rounded))
                    .foregroundStyle(tint)
                Text(frame.goal).font(.caption2).foregroundStyle(.secondary).multilineTextAlignment(.center)
                VStack(spacing: 4) {
                    ScoreRow(name: frame.mode == "free" ? "Score" : "You", value: frame.scoreText, leading: frame.result?.outcome == .win)
                    if let bot = frame.bot {
                        ScoreRow(name: bot.name, value: bot.scoreText, leading: frame.result?.outcome == .loss)
                        DuelBar(you: frame.score, them: bot.score).frame(height: 4)
                    }
                }
                .padding(8)
                .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color.white.opacity(0.08)))
                Button("Done", action: done)
                    .buttonStyle(.borderedProminent)
                    .tint(TensWatchStyle.accelerate)
            }
            .frame(maxWidth: .infinity)
        }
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
