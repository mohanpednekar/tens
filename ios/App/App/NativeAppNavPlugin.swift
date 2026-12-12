import Capacitor
import UIKit
import WebKit

private struct NavigationSnapshot: Decodable {
    struct Item: Decodable {
        let id: String
        let label: String
        let accessibilityLabel: String
        let active: Bool
        let attention: String
        let attentionWeight: Int?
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
            case "arena": return "sportscourt"
            case "progress": return "medal"
            case "settings": return "gearshape"
            default: return "square"
            }
        }

        var showsCycle: Bool { active && canCycle == true }
    }

    let dark: Bool
    let darkWeb: Bool?
    let items: [Item]
    let accent: String?

    // Only opaque sRGB theme tokens are supported. Old web bundles and
    // invalid input keep the system tint; the Dark Web stays violet.
    var selectedTintRGB: UInt32? {
        if darkWeb == true { return 0xC9AAFF }
        guard let accent, accent.first == "#", accent.utf8.count == 7,
              accent.dropFirst().utf8.allSatisfy({
                  (48...57).contains($0) || (65...70).contains($0) || (97...102).contains($0)
              }) else { return nil }
        return UInt32(accent.dropFirst(), radix: 16)
    }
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
    var onLayout: (() -> Void)?

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        onLayout?()
    }
    private var tabIDs: [String] = []
    private struct IconState: Equatable {
        let symbol: String
        let weight: Int
        let important: Bool
        let dark: Bool
        let tintRGB: UInt32?
        // Part of the key so a change to Increase Contrast redraws dotted glyphs on the next snapshot.
        let highContrast: Bool
    }

    private var appliedIcons: [String: IconState] = [:]

    // UIKit badges have a system-set size. Draw the bounded dot alongside an
    // SF Symbol instead, without replacing the system tab bar or its controls.
    private func icon(_ state: IconState, tint: UIColor) -> UIImage? {
        let configuration = UIImage.SymbolConfiguration(pointSize: 20, weight: .regular)
        guard let symbol = UIImage(systemName: state.symbol, withConfiguration: configuration) ??
            UIImage(systemName: "square", withConfiguration: configuration) else { return nil }
        let diameter = CGFloat(state.important ? min(12, 8 + 2 * state.weight) : 2 + 2 * state.weight)
        let glyph = symbol.withTintColor(tint, renderingMode: .alwaysOriginal)
        let canvas = CGSize(width: 28, height: 25)
        let traits = UITraitCollection(userInterfaceStyle: state.dark ? .dark : .light)
        let dot = (state.important ? UIColor.systemOrange : UIColor.systemGreen).resolvedColor(with: traits)
        let rendered = UIGraphicsImageRenderer(size: canvas).image { _ in
            glyph.draw(at: CGPoint(x: 12.0 - glyph.size.width / 2, y: (canvas.height - glyph.size.height) / 2))
            let rect = CGRect(x: 22.0 - diameter / 2, y: 6.0 - diameter / 2, width: diameter, height: diameter)
            // Knock a small clear gap out of the glyph, so the dot stays
            // distinct even next to a wide symbol on translucent glass.
            UIColor.clear.setFill()
            UIBezierPath(ovalIn: rect.insetBy(dx: -1, dy: -1)).fill(with: .clear, alpha: 1)
            dot.setFill()
            UIBezierPath(ovalIn: rect).fill()
        }
        return rendered.withRenderingMode(.alwaysOriginal)
    }

    // One colour for every unselected glyph. A dotted tab is a pre-rendered image, so it can't take
    // the bar's own tint; pinning the bar to this colour and drawing dotted glyphs in it keeps a tab
    // with a dot exactly as bright as its neighbours (secondaryLabel's 60% alpha made them look dull).
    private var unselectedTint: UIColor {
        if #available(iOS 26.0, *) { return .label }
        return .systemGray
    }

    func apply(_ snapshot: NavigationSnapshot) {
        overrideUserInterfaceStyle = snapshot.dark ? .dark : .light
        let tintRGB = snapshot.selectedTintRGB
        tabBar.tintColor = tintRGB.map { rgb in
            UIColor(red: CGFloat((rgb >> 16) & 0xff) / 255,
                    green: CGFloat((rgb >> 8) & 0xff) / 255,
                    blue: CGFloat(rgb & 0xff) / 255, alpha: 1)
        } ?? .systemBlue
        tabBar.unselectedItemTintColor = unselectedTint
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
            appliedIcons = appliedIcons.filter { ids.contains($0.key) }
        }
        for (controller, item) in zip(viewControllers ?? [], snapshot.items) {
            let tab = controller.tabBarItem
            let weight = item.attention.isEmpty ? 0 : min(4, max(1, item.attentionWeight ?? 1))
            let iconState = IconState(symbol: item.symbol, weight: weight,
                                      important: item.attention == "high",
                                      dark: snapshot.dark, tintRGB: tintRGB,
                                      highContrast: traitCollection.accessibilityContrast == .high)
            if appliedIcons[item.id] != iconState {
                if weight > 0 {
                    // Keep the device's other traits (Increase Contrast) so the glyph matches plain tabs.
                    let traits = traitCollection.modifyingTraits { $0.userInterfaceStyle = snapshot.dark ? .dark : .light }
                    let normal = unselectedTint.resolvedColor(with: traits)
                    let selected = tabBar.tintColor.resolvedColor(with: traits)
                    tab?.image = icon(iconState, tint: normal)
                    tab?.selectedImage = icon(iconState, tint: selected)
                } else {
                    tab?.image = UIImage(systemName: item.symbol) ?? UIImage(systemName: "square")
                    tab?.selectedImage = nil
                }
                appliedIcons[item.id] = iconState
            }
            if tab?.title != item.label {
                tab?.title = item.label
            }
            tab?.accessibilityHint = item.showsCycle ? "Activate again to switch views" : nil
            let hint: String
            if weight == 0 { hint = "" }
            else if weight == 1 { hint = iconState.important ? "Important action available" : "Action available" }
            else { hint = iconState.important ? "Multiple actions, including an important action" : "Multiple actions available" }
            let label = hint.isEmpty ? item.accessibilityLabel : "\(item.accessibilityLabel), \(hint)"
            if tab?.accessibilityLabel != label { tab?.accessibilityLabel = label }
        }
        // Utility shortcuts are real pages but aren't tabs. Clear the controller
        // selection so the prior game tab isn't highlighted or read as selected.
        let selected = zip(snapshot.items, viewControllers ?? [])
            .first(where: { $0.0.active })?.1
        if selectedViewController !== selected {
            selectedViewController = selected
        }
    }

    func tabBarController(_ tabBarController: UITabBarController, didSelect viewController: UIViewController) {
        guard let index = viewControllers?.firstIndex(of: viewController),
              tabIDs.indices.contains(index) else { return }
        // UIKit reports a re-tap of the current item too; React cycles its subtabs.
        onSelect?(tabIDs[index])
    }
}

/// The native glass and dots are decorative. They never claim input, reserve
/// space in the web layout, or become an extra VoiceOver navigation control.
private final class NativePageIndicator: UIView {
    private let glass = UIVisualEffectView(effect: nil)
    private let dots = UIPageControl()
    private var timeout: DispatchWorkItem?
    private var generation = 0
    private var centerConstraint: NSLayoutConstraint?
    private var bottomConstraint: NSLayoutConstraint?

    init(in parent: UIView) {
        super.init(frame: .zero)
        isHidden = true
        isUserInteractionEnabled = false
        accessibilityElementsHidden = true
        translatesAutoresizingMaskIntoConstraints = false
        glass.translatesAutoresizingMaskIntoConstraints = false
        dots.translatesAutoresizingMaskIntoConstraints = false
        dots.backgroundStyle = .minimal
        dots.isUserInteractionEnabled = false
        if #available(iOS 26.0, *) { glass.cornerConfiguration = .capsule() }
        addSubview(glass)
        glass.contentView.addSubview(dots)
        parent.addSubview(self)
        let center = centerXAnchor.constraint(equalTo: parent.centerXAnchor)
        let bottom = bottomAnchor.constraint(equalTo: parent.bottomAnchor)
        centerConstraint = center
        bottomConstraint = bottom
        NSLayoutConstraint.activate([
            center, bottom,
            glass.topAnchor.constraint(equalTo: topAnchor),
            glass.bottomAnchor.constraint(equalTo: bottomAnchor),
            glass.leadingAnchor.constraint(equalTo: leadingAnchor),
            glass.trailingAnchor.constraint(equalTo: trailingAnchor),
            dots.leadingAnchor.constraint(equalTo: glass.contentView.leadingAnchor, constant: 5),
            dots.trailingAnchor.constraint(equalTo: glass.contentView.trailingAnchor, constant: -5),
            dots.centerYAnchor.constraint(equalTo: glass.contentView.centerYAnchor),
            heightAnchor.constraint(equalToConstant: 24)
        ])
    }

    required init?(coder: NSCoder) { nil }

    func display(pages: Int, page: Int, tracking: Bool, dark: Bool?, centerX: Double?, bottomInset: Double?, defaultBottom: CGFloat) {
        guard let parent = superview else { return }
        generation += 1
        timeout?.cancel()
        parent.bringSubviewToFront(self)
        let center = centerX.map { CGFloat($0) } ?? parent.bounds.midX
        let halfWidth = min(parent.bounds.midX, dots.size(forNumberOfPages: pages).width / 2 + 5)
        centerConstraint?.constant = max(halfWidth, min(parent.bounds.width - halfWidth, center)) - parent.bounds.midX
        let inset = bottomInset.map { CGFloat($0) } ?? defaultBottom
        bottomConstraint?.constant = -min(max(parent.safeAreaInsets.bottom + 8, inset),
                                          max(parent.bounds.height - parent.safeAreaInsets.top - 24, 0))
        overrideUserInterfaceStyle = dark.map { $0 ? .dark : .light } ?? .unspecified
        dots.numberOfPages = pages
        dots.currentPage = page
        let lightText = traitCollection.userInterfaceStyle == .dark
        let foreground: UIColor = lightText ? .white : .black
        dots.currentPageIndicatorTintColor = foreground.withAlphaComponent(0.92)
        dots.pageIndicatorTintColor = foreground.withAlphaComponent(0.38)
        isHidden = false
        if #available(iOS 26.0, *) {
            if glass.effect == nil {
                let effect = UIGlassEffect(style: .regular)
                effect.isInteractive = false
                glass.effect = effect
            }
        }
        dots.layer.removeAllAnimations()
        UIView.performWithoutAnimation { dots.alpha = 1 }
        let ticket = generation
        let timer = DispatchWorkItem { [weak self] in
            guard let self, self.generation == ticket else { return }
            self.dismiss(animated: true)
        }
        timeout = timer
        // A dropped WebView cancellation (such as backgrounding) must never
        // leave a tracking overlay visible indefinitely.
        DispatchQueue.main.asyncAfter(deadline: .now() + (tracking ? 8 : 1.1), execute: timer)
    }

    func dismiss(animated: Bool = false) {
        generation += 1
        timeout?.cancel()
        timeout = nil
        let ticket = generation
        let clear = { self.dots.alpha = 0; self.glass.effect = nil }
        if animated && !UIAccessibility.isReduceMotionEnabled {
            UIView.animate(withDuration: 0.2, delay: 0, options: [.beginFromCurrentState, .allowUserInteraction],
                           animations: clear) { _ in
                guard self.generation == ticket else { return }
                self.isHidden = true
            }
        } else {
            UIView.performWithoutAnimation(clear)
            isHidden = true
        }
    }
}

@objc(NativeAppNavPlugin)
final class NativeAppNavPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "NativeAppNavPlugin"
    let jsName = "NativeAppNav"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "render", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "hide", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "showPageIndicator", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "hidePageIndicator", returnType: CAPPluginReturnPromise)
    ]

    weak var container: UIViewController?
    private var tabs: GameTabBarController?
    private var overlay: TabBarOverlay?
    private var pageIndicator: NativePageIndicator?
    private var lastReportedClearance: Int?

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
            self.overlay?.superview?.layoutIfNeeded()
            self.tabs?.view.layoutIfNeeded()
            if let bottomClearance = self.tabBarClearance() {
                call.resolve(["bottomClearance": bottomClearance])
            } else {
                call.resolve()
            }
        }
    }

    @objc func hide(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.overlay?.isHidden = true
            self.lastReportedClearance = nil
            self.pageIndicator?.dismiss()
            call.resolve()
        }
    }

    @objc func showPageIndicator(_ call: CAPPluginCall) {
        guard let pages = call.getInt("pageCount"), (2...8).contains(pages),
              let page = call.getInt("pageIndex"), (0..<pages).contains(page) else {
            call.reject("Invalid page indicator")
            return
        }
        let tracking = call.getBool("tracking") ?? false
        let center = call.getDouble("centerX").flatMap { $0.isFinite ? $0 : nil }
        let bottom = call.getDouble("bottomInset").flatMap { $0.isFinite ? $0 : nil }
        let dark = call.getBool("dark")
        DispatchQueue.main.async {
            guard let parent = self.container?.view else {
                call.reject("Navigation container unavailable")
                return
            }
            let indicator = self.pageIndicator ?? NativePageIndicator(in: parent)
            self.pageIndicator = indicator
            let navInset: CGFloat = self.overlay?.isHidden == false ? 74 : 0
            indicator.display(pages: pages, page: page, tracking: tracking, dark: dark,
                              centerX: center, bottomInset: bottom,
                              defaultBottom: parent.safeAreaInsets.bottom + navInset + 6)
            call.resolve()
        }
    }

    @objc func hidePageIndicator(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.pageIndicator?.dismiss()
            call.resolve()
        }
    }

    @MainActor
    private func tabBarClearance() -> Int? {
        guard let bar = tabs?.tabBar, let overlay, !overlay.isHidden, !bar.isHidden,
              let webView = bridge?.webView, let window = webView.window, bar.window === window,
              !bar.bounds.isEmpty else { return nil }
        // The 74-point host is not the tab bar. Convert UIKit's actual frame
        // into the WebView so its bottom safe area is counted just once.
        let frame = bar.convert(bar.bounds, to: webView)
        let clearance = webView.bounds.maxY - frame.minY
        guard clearance.isFinite, clearance > 0, clearance <= webView.bounds.height else { return nil }
        // Match TabBarOverlay's four-point touch inset.
        return Int(ceil(min(clearance + 4, webView.bounds.height)))
    }

    @MainActor
    private func reportTabBarLayout() {
        guard let clearance = tabBarClearance(), clearance != lastReportedClearance else { return }
        lastReportedClearance = clearance
        bridge?.triggerWindowJSEvent(eventName: "tensNativeNavLayout",
                                     data: "{\"bottomClearance\":\(clearance)}")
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
        tabs.onLayout = { [weak self] in self?.reportTabBarLayout() }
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
