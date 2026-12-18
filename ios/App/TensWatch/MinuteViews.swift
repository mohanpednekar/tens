import SwiftUI

struct ContentView: View {
    @ObservedObject var model: MinuteModel

    var body: some View {
        NavigationStack {
            Group {
                if let frame = model.frame {
                    switch frame.phase {
                    case .prep: PrepView(frame: frame, exit: model.exitPrep)
                    case .play: RoundView(frame: frame, tap: model.tap)
                    case .done: ResultView(frame: frame, done: model.done)
                    }
                } else {
                    HomeView(model: model)
                }
            }
            .navigationTitle("Min It")
        }
    }
}

struct HomeView: View {
    @ObservedObject var model: MinuteModel

    var body: some View {
        ScrollView {
            VStack(spacing: 10) {
                Text("Minute to Win It")
                    .font(.headline)
                Text("One goal · 60 seconds · 10 taps")
                    .font(.footnote)
                    .foregroundStyle(.secondary)
                    .multilineTextAlignment(.center)
                if model.freeAvailable {
                    Button("Play free round", action: model.playFree)
                        .buttonStyle(.borderedProminent)
                }
                Button("Bot duel", action: model.playBot)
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

struct AttemptLine: View {
    let status: AttemptBank.Status?
    let refresh: () -> Void

    var body: some View {
        if let status {
            VStack(spacing: 2) {
                Text("Attempts \(status.balance) of \(AttemptBank.limit)")
                    .font(.footnote.monospacedDigit())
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
        } else {
            Text("Checking your attempts…").font(.footnote).foregroundStyle(.secondary)
        }
    }

    static func countdown(_ seconds: Double) -> String {
        let whole = Int(seconds.rounded(.up))
        return String(format: "%d:%02d", whole / 60, whole % 60)
    }
}

struct PrepView: View {
    let frame: MinuteFrame
    let exit: () -> Void

    var body: some View {
        ScrollView {
            VStack(spacing: 6) {
                Text("Starts in").font(.footnote).foregroundStyle(.secondary)
                Text("\(frame.prepSeconds)")
                    .font(.system(size: 44, weight: .bold, design: .rounded).monospacedDigit())
                    .accessibilityLabel("Preparation countdown \(frame.prepSeconds) seconds")
                GoalLine(frame: frame)
                Text("\(frame.seedName) · ×\(frame.production.formatted()) production")
                    .font(.caption2)
                    .foregroundStyle(.secondary)
                    .multilineTextAlignment(.center)
                if let bot = frame.bot {
                    Text("vs \(bot.name)").font(.caption2).foregroundStyle(.secondary)
                }
                Button("Exit countdown", role: .cancel, action: exit)
            }
            .frame(maxWidth: .infinity)
        }
    }
}

struct GoalLine: View {
    let frame: MinuteFrame

    var body: some View {
        Text("Goal: \(frame.goal)")
            .font(.footnote.weight(.semibold))
            .multilineTextAlignment(.center)
            .frame(maxWidth: .infinity)
    }
}

struct RoundView: View {
    let frame: MinuteFrame
    let tap: (String) -> Void

    var body: some View {
        List {
            Section {
                HStack {
                    Text(frame.clock)
                        .font(.title3.monospacedDigit().weight(.bold))
                        .foregroundStyle(frame.urgent ? .red : .primary)
                        .accessibilityLabel("Time left \(frame.clock)")
                    Spacer()
                    Text("\(frame.tapsLeft) taps")
                        .font(.footnote.monospacedDigit())
                        .foregroundStyle(.secondary)
                }
                GoalLine(frame: frame)
                ScoreRow(name: "You", value: frame.scoreText, leading: isLeading)
                if let bot = frame.bot {
                    ScoreRow(name: bot.name, value: bot.scoreText, leading: bot.score > frame.score)
                }
                Text(frame.balanceText)
                    .font(.caption2.monospacedDigit())
                    .foregroundStyle(.secondary)
                    .accessibilityLabel("Balance \(frame.balanceText)")
            }
            Section("Actions") {
                ForEach(frame.choices) { choice in
                    Button { tap(choice.id) } label: {
                        VStack(alignment: .leading, spacing: 1) {
                            Text(choice.label).font(.footnote.weight(.semibold))
                            Text(choice.price).font(.caption2.monospacedDigit()).foregroundStyle(.secondary)
                        }
                    }
                    .disabled(!choice.enabled)
                }
            }
            Section("Factory") {
                ForEach(frame.tiers) { tier in
                    HStack {
                        Text(tier.symbol).font(.footnote.weight(.semibold))
                        Spacer()
                        Text(tier.owned).font(.caption2.monospacedDigit())
                        Text("L\(tier.levels)").font(.caption2.monospacedDigit()).foregroundStyle(.secondary)
                    }
                }
                Text("Accelerate level \(frame.accelerateLevel.formatted())")
                    .font(.caption2)
                    .foregroundStyle(.secondary)
            }
        }
    }

    private var isLeading: Bool { frame.bot.map { frame.score > $0.score } ?? false }
}

struct ScoreRow: View {
    let name: String
    let value: String
    let leading: Bool

    var body: some View {
        HStack {
            Text(name).font(.footnote)
            Spacer()
            Text(value)
                .font(.footnote.monospacedDigit().weight(leading ? .bold : .regular))
                .foregroundStyle(leading ? Color.accentColor : .primary)
        }
        .accessibilityElement(children: .combine)
    }
}

struct ResultView: View {
    let frame: MinuteFrame
    let done: () -> Void

    var body: some View {
        ScrollView {
            VStack(spacing: 8) {
                Text(title).font(.title3.weight(.bold))
                GoalLine(frame: frame)
                ScoreRow(name: frame.mode == "free" ? "Free round" : "You", value: frame.scoreText, leading: frame.result?.outcome == .win)
                if let bot = frame.bot {
                    ScoreRow(name: bot.name, value: bot.scoreText, leading: frame.result?.outcome == .loss)
                }
                Button("Done", action: done).buttonStyle(.borderedProminent)
            }
            .frame(maxWidth: .infinity)
        }
    }

    private var title: String {
        switch frame.result?.outcome {
        case .win: return "You win"
        case .loss: return "Bot wins"
        case .tie: return "Tie"
        case nil: return "Round over"
        }
    }
}
