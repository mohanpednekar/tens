import Capacitor
import UIKit

private struct NavigationSnapshot: Decodable {
    struct Item: Decodable {
        let id: String
        let label: String
        let accessibilityLabel: String
        let active: Bool
        let attention: String
        let viewID: String?
        let canCycle: Bool?

        var symbol: String {
            switch (active ? viewID : nil) ?? id {
            case "foundry": return "flame"
            case "boosters": return "bolt"
            case "compute": return "desktopcomputer"
            case "perks": return "wrench"
            case "challenges": return "flag.checkered"
            case "achievements": return "star"
            case "milestones": return "flag"
            case "stats": return "chart.bar"
            case "darkweb": return "eye.slash"
            case "info": return "book"
            case "dev": return "testtube.2"
            case "game": return "building.2"
            case "arena": return "trophy"
            case "progress": return "medal"
            case "settings": return "gearshape"
            default: return "square"
            }
        }

        @MainActor var icon: UIImage? {
            let plain = UIImage(systemName: symbol) ?? UIImage(systemName: "square")
            guard showsCycle,
                  let main = UIImage(systemName: symbol, withConfiguration: UIImage.SymbolConfiguration(pointSize: 20)),
                  let cycle = UIImage(systemName: "arrow.clockwise", withConfiguration: UIImage.SymbolConfiguration(pointSize: 8, weight: .semibold))
            else { return plain }
            return UIGraphicsImageRenderer(size: CGSize(width: 31, height: 26)).image { _ in
                main.withTintColor(.black).draw(at: CGPoint(x: 12 - main.size.width / 2, y: (26 - main.size.height) / 2))
                cycle.withTintColor(.black).draw(at: CGPoint(x: 22, y: 1))
            }.withRenderingMode(.alwaysTemplate)
        }

        var showsCycle: Bool { active && canCycle == true }
    }

    let dark: Bool
    let items: [Item]
}

/// Only the system tab bar takes touches. The game continues to own the WebView,
/// including the area behind the floating bar and the space around its edges.
private final class TabBarOverlay: UIView {
    weak var bar: UITabBar?

    override func hitTest(_ point: CGPoint, with event: UIEvent?) -> UIView? {
        guard let bar, !isHidden,
              bar.bounds.insetBy(dx: -4, dy: -4).contains(convert(point, to: bar))
        else { return nil }
        return super.hitTest(point, with: event)
    }
}

private final class GameTabBarController: UITabBarController, UITabBarControllerDelegate {
    var onSelect: ((String) -> Void)?
    private var tabIDs: [String] = []
    private var appliedSymbols: [String: String] = [:]

    func apply(_ snapshot: NavigationSnapshot) {
        overrideUserInterfaceStyle = snapshot.dark ? .dark : .light
        let ids = snapshot.items.map(\.id)
        if tabIDs != ids {
            // Keep surviving tab controllers when an unlocked section appears.
            let existing = Dictionary(uniqueKeysWithValues: zip(tabIDs, viewControllers ?? []))
            tabIDs = ids
            let controllers = snapshot.items.map { item in
                if let previous = existing[item.id] { return previous }
                let controller = UIViewController()
                controller.view.backgroundColor = .clear
                controller.tabBarItem = UITabBarItem(
                    title: item.label,
                    image: nil,
                    selectedImage: nil
                )
                return controller
            }
            setViewControllers(controllers, animated: false)
            customizableViewControllers = []
            appliedSymbols = appliedSymbols.filter { ids.contains($0.key) }
        }
        for (controller, item) in zip(viewControllers ?? [], snapshot.items) {
            let tab = controller.tabBarItem
            let iconKey = "\(item.symbol):\(item.showsCycle)"
            if appliedSymbols[item.id] != iconKey {
                tab?.image = item.icon
                appliedSymbols[item.id] = iconKey
            }
            if tab?.title != item.label {
                tab?.title = item.label
            }
            tab?.accessibilityHint = item.showsCycle ? "Activate again to switch views" : nil
            let hint = item.attention == "high" ? "Important action available" :
                item.attention.isEmpty ? "" : "Action available"
            let label = hint.isEmpty ? item.accessibilityLabel : "\(item.accessibilityLabel), \(hint)"
            if tab?.accessibilityLabel != label { tab?.accessibilityLabel = label }
            let badge: String? = item.attention.isEmpty ? nil : "•"
            if tab?.badgeValue != badge { tab?.badgeValue = badge }
            tab?.badgeColor = item.attention == "high" ? .systemOrange : .systemGreen
        }
        if let index = snapshot.items.firstIndex(where: \.active), index != selectedIndex {
            selectedIndex = index
        }
    }

    func tabBarController(_ tabBarController: UITabBarController, didSelect viewController: UIViewController) {
        guard let index = viewControllers?.firstIndex(of: viewController),
              tabIDs.indices.contains(index) else { return }
        // UIKit reports a re-tap of the current item too; React cycles its subtabs.
        onSelect?(tabIDs[index])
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
    private var tabs: GameTabBarController?
    private var overlay: TabBarOverlay?

    @objc func render(_ call: CAPPluginCall) {
        guard let data = call.getString("snapshot")?.data(using: .utf8),
              let snapshot = try? JSONDecoder().decode(NavigationSnapshot.self, from: data),
              (1...5).contains(snapshot.items.count),
              Set(snapshot.items.map(\.id)).count == snapshot.items.count else {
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
            self.overlay?.isHidden = true
            call.resolve()
        }
    }

    @MainActor
    private func show(_ snapshot: NavigationSnapshot) -> Bool {
        if let tabs, let overlay {
            tabs.apply(snapshot)
            overlay.isHidden = false
            return true
        }
        guard let container, let parent = container.view else { return false }

        let tabs = GameTabBarController()
        tabs.delegate = tabs
        tabs.tabBar.tintColor = .systemBlue
        tabs.onSelect = { [weak self] id in
            guard let data = try? JSONEncoder().encode(["id": id]),
                  let json = String(data: data, encoding: .utf8) else { return }
            self?.bridge?.triggerWindowJSEvent(eventName: "tensNativeNavSelect", data: json)
        }
        tabs.apply(snapshot)

        let overlay = TabBarOverlay()
        overlay.backgroundColor = .clear
        overlay.translatesAutoresizingMaskIntoConstraints = false

        container.addChild(tabs)
        let tabView: UIView = tabs.view
        tabView.backgroundColor = .clear
        tabView.translatesAutoresizingMaskIntoConstraints = false
        overlay.bar = tabs.tabBar
        parent.addSubview(overlay)
        overlay.addSubview(tabView)
        NSLayoutConstraint.activate([
            overlay.leadingAnchor.constraint(equalTo: parent.leadingAnchor),
            overlay.trailingAnchor.constraint(equalTo: parent.trailingAnchor),
            overlay.topAnchor.constraint(equalTo: parent.safeAreaLayoutGuide.bottomAnchor, constant: -74),
            overlay.bottomAnchor.constraint(equalTo: parent.bottomAnchor),
            tabView.leadingAnchor.constraint(equalTo: overlay.leadingAnchor),
            tabView.trailingAnchor.constraint(equalTo: overlay.trailingAnchor),
            tabView.topAnchor.constraint(equalTo: overlay.topAnchor),
            tabView.bottomAnchor.constraint(equalTo: overlay.bottomAnchor)
        ])
        tabs.didMove(toParent: container)
        self.tabs = tabs
        self.overlay = overlay
        return true
    }
}
