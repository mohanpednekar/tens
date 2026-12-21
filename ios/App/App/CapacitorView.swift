import SwiftUI
import Capacitor

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> UIViewController {
        TensRootViewController()
    }

    public func updateUIViewController(_ vc: UIViewController, context: Context) {}
}

// Hosts the Capacitor bridge as a child so NativeAppNavPlugin can add native views beside the web
// content, and forwards status-bar and home-indicator preferences to the bridge.
final class TensRootViewController: UIViewController {
    private let bridgeController = TensBridgeViewController()

    override func viewDidLoad() {
        super.viewDidLoad()
        bridgeController.navigationContainer = self
        addChild(bridgeController)
        guard let webContent = bridgeController.view else { return }
        webContent.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(webContent)
        NSLayoutConstraint.activate([
            webContent.topAnchor.constraint(equalTo: view.topAnchor),
            webContent.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webContent.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            webContent.bottomAnchor.constraint(equalTo: view.bottomAnchor)
        ])
        bridgeController.didMove(toParent: self)
    }

    override var childForStatusBarStyle: UIViewController? { bridgeController }
    override var childForStatusBarHidden: UIViewController? { bridgeController }
    override var childForHomeIndicatorAutoHidden: UIViewController? { bridgeController }
}
