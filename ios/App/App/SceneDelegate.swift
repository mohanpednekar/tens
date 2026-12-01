import UIKit
import Capacitor

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = TensRootViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}

private final class TensRootViewController: UIViewController {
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
