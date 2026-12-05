import Capacitor
import Combine
import SwiftUI
import UIKit

private struct NavigationSnapshot: Decodable {
    struct Item: Decodable, Identifiable {
        let id: String
        let label: String
        let accessibilityLabel: String
        let active: Bool
        let attention: String

        var symbol: String {
            switch id {
            case "foundry": return "flame"
            case "boosters": return "bolt"
            case "compute": return "cpu"
            case "game": return "building.2"
            case "perks": return "wrench.and.screwdriver"
            case "challenges": return "flag.checkered"
            case "arena": return "trophy"
            case "progress": return "medal"
            case "stats": return "chart.bar"
            case "info": return "book"
            case "settings": return "gearshape"
            case "dev": return "wrench"
            default: return "square"
            }
        }
    }

    let dark: Bool
    let items: [Item]
}

@MainActor
private final class NavigationModel: ObservableObject {
    @Published var snapshot: NavigationSnapshot

    init(snapshot: NavigationSnapshot) {
        self.snapshot = snapshot
    }
}

private struct GlassNavigation: View {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Namespace private var selection
    @ObservedObject var model: NavigationModel
    let select: (String) -> Void

    private var selectedID: String? {
        model.snapshot.items.first(where: \.active)?.id
    }

    private var selectionAnimation: Animation? {
        #if compiler(>=6.2)
        if #available(iOS 26.0, *), !reduceMotion {
            return .smooth(duration: 0.28)
        }
        #endif
        return nil
    }

    var body: some View {
        ScrollViewReader { scroll in
            material {
                ScrollView(.horizontal) {
                    HStack(spacing: 3) {
                        ForEach(model.snapshot.items) { item in
                            tab(item)
                                .id(item.id)
                        }
                    }
                    .padding(.horizontal, 6)
                    .animation(selectionAnimation, value: selectedID)
                }
                .scrollIndicators(.hidden)
                .defaultScrollAnchor(.center, for: .alignment)
                .fixedSize(horizontal: false, vertical: true)
                .clipShape(Capsule())
            }
            .onChange(of: selectedID, initial: true) {
                if let selectedID { scroll.scrollTo(selectedID) }
            }
            .onChange(of: model.snapshot.items.map(\.id)) {
                if let selectedID { scroll.scrollTo(selectedID) }
            }
        }
        .environment(\.colorScheme, model.snapshot.dark ? .dark : .light)
        .accessibilityElement(children: .contain)
        .accessibilityLabel("Main navigation")
    }

    @ViewBuilder
    private func material<Content: View>(@ViewBuilder content: () -> Content) -> some View {
        #if compiler(>=6.2)
        if #available(iOS 26.0, *) {
            content().glassEffect(.regular.interactive(), in: .capsule)
        } else {
            content().background(.regularMaterial, in: Capsule())
        }
        #else
        content().background(.regularMaterial, in: Capsule())
        #endif
    }

    private func tab(_ item: NavigationSnapshot.Item) -> some View {
        Button {
            select(item.id)
        } label: {
            VStack(spacing: 3) {
                Image(systemName: item.symbol)
                    .font(.system(size: 17, weight: item.active ? .semibold : .regular))
                Text(item.label)
                    .font(.caption2.weight(item.active ? .semibold : .medium))
                    .lineLimit(1)
            }
            .padding(.horizontal, 5)
            .frame(minWidth: 62, minHeight: 48)
            .foregroundStyle(item.active ? Color.accentColor : Color.primary)
            .background { selectionBackground(active: item.active) }
            .contentShape(Capsule())
            .overlay(alignment: .topTrailing) {
                if !item.attention.isEmpty {
                    attentionDot(high: item.attention == "high")
                        .padding(4)
                        .allowsHitTesting(false)
                        .accessibilityHidden(true)
                }
            }
        }
        .buttonStyle(.plain)
        .accessibilityLabel(item.accessibilityLabel)
        .accessibilityAddTraits(item.active ? .isSelected : [])
        .accessibilityHint(item.attention == "high" ? "Important action available" : item.attention.isEmpty ? "" : "Action available")
        .padding(.vertical, 3)
    }

    @ViewBuilder
    private func selectionBackground(active: Bool) -> some View {
        if active {
            #if compiler(>=6.2)
            if #available(iOS 26.0, *) {
                Color.clear
                    .glassEffect(.regular.tint(Color.accentColor.opacity(0.2)), in: .capsule)
                    .matchedGeometryEffect(id: "activeTab", in: selection)
                    .transition(.identity)
                    .allowsHitTesting(false)
            } else {
                Capsule().fill(Color.accentColor.opacity(0.12))
            }
            #else
            Capsule().fill(Color.accentColor.opacity(0.12))
            #endif
        }
    }

    @ViewBuilder
    private func attentionDot(high: Bool) -> some View {
        let size: CGFloat = high ? 9 : 6
        let dot = Circle().fill(.green).frame(width: size, height: size)
        if high && !reduceMotion {
            dot.phaseAnimator([false, true]) { content, expanded in
                content.scaleEffect(expanded ? 1.15 : 1).opacity(expanded ? 0.85 : 1)
            } animation: { _ in .easeInOut(duration: 0.7) }
        } else {
            dot
        }
    }
}

@objc(NativeAppNavPlugin)
final class NativeAppNavPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "NativeAppNavPlugin"
    let jsName = "NativeAppNav"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "render", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "hide", returnType: CAPPluginReturnPromise)
    ]
    weak var container: UIViewController?
    private var model: NavigationModel?
    private var hosting: UIHostingController<GlassNavigation>?

    @objc func render(_ call: CAPPluginCall) {
        guard let data = call.getString("snapshot")?.data(using: .utf8),
              let snapshot = try? JSONDecoder().decode(NavigationSnapshot.self, from: data) else {
            call.reject("Invalid navigation snapshot")
            return
        }
        DispatchQueue.main.async {
            guard self.show(snapshot) else {
                call.reject("Navigation container unavailable")
                return
            }
            call.resolve()
        }
    }

    @objc func hide(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.hosting?.view.isHidden = true
            call.resolve()
        }
    }

    @MainActor
    private func show(_ snapshot: NavigationSnapshot) -> Bool {
        if let model, let hosting {
            model.snapshot = snapshot
            hosting.view.isHidden = false
            return true
        }
        guard let container, let parent = container.view else { return false }

        let model = NavigationModel(snapshot: snapshot)
        let hosting = UIHostingController(rootView: GlassNavigation(model: model) { [weak self] id in
            guard let data = try? JSONEncoder().encode(["id": id]),
                  let json = String(data: data, encoding: .utf8) else { return }
            self?.bridge?.triggerWindowJSEvent(eventName: "tensNativeNavSelect", data: json)
        })
        hosting.safeAreaRegions = []
        container.addChild(hosting)
        guard let bar = hosting.view else { return false }
        bar.backgroundColor = .clear
        bar.translatesAutoresizingMaskIntoConstraints = false
        parent.addSubview(bar)

        let safeArea = parent.safeAreaLayoutGuide
        let availableWidth = bar.widthAnchor.constraint(equalTo: safeArea.widthAnchor, constant: -16)
        availableWidth.priority = .defaultHigh
        NSLayoutConstraint.activate([
            bar.centerXAnchor.constraint(equalTo: safeArea.centerXAnchor),
            bar.bottomAnchor.constraint(equalTo: safeArea.bottomAnchor, constant: -5),
            bar.heightAnchor.constraint(equalToConstant: 58),
            bar.widthAnchor.constraint(lessThanOrEqualToConstant: 620),
            availableWidth
        ])
        hosting.didMove(toParent: container)
        self.model = model
        self.hosting = hosting
        return true
    }
}
