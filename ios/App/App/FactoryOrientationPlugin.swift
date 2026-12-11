import Capacitor
import UIKit

@objc(FactoryOrientationPlugin)
final class FactoryOrientationPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "FactoryOrientationPlugin"
    let jsName = "FactoryOrientation"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "read", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise)
    ]
    private var observing = false

    @objc func read(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let scene = self.bridge?.viewController?.viewIfLoaded?.window?.windowScene,
                  scene.activationState == .foregroundActive else {
                call.reject("The Factory is not in a foreground window.")
                return
            }
            let device = UIDevice.current
            let strict = device.userInterfaceIdiom == .pad
            #if targetEnvironment(simulator)
            let motionAvailable = false
            #else
            let motionAvailable = true
            #endif
            if !strict && motionAvailable && !self.observing {
                device.beginGeneratingDeviceOrientationNotifications()
                self.observing = true
            }
            call.resolve([
                "strictDisplay": strict,
                "displayUpsideDown": scene.interfaceOrientation == .portraitUpsideDown,
                "motionAvailable": motionAvailable,
                "deviceUpsideDown": self.observing && device.orientation == .portraitUpsideDown
            ])
        }
    }

    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if self.observing {
                UIDevice.current.endGeneratingDeviceOrientationNotifications()
                self.observing = false
            }
            call.resolve()
        }
    }
}
