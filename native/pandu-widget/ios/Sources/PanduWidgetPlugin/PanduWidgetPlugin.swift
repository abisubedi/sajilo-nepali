import Foundation
import Capacitor
import WidgetKit

/// Hands the next few days' "word of the day" to the home-screen widget ("Pandu's word of the day").
/// The app and the widget share a little storage through the App Group below: tick App Groups with
/// this same name for BOTH the App target and the PanduWidget target (Signing & Capabilities).
/// Without it nothing breaks: the widget simply shows नमस्ते.
@objc(PanduWidgetPlugin)
public class PanduWidgetPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "PanduWidgetPlugin"
    public let jsName = "PanduWidget"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise)
    ]

    static let group = "group.app.sajilonepali"

    @objc func update(_ call: CAPPluginCall) {
        guard let json = call.getString("json") else { call.reject("json is required"); return }
        guard let shared = UserDefaults(suiteName: PanduWidgetPlugin.group) else { call.resolve(["saved": false]); return }
        shared.set(json, forKey: "wotd")
        if #available(iOS 14.0, *) { WidgetCenter.shared.reloadAllTimelines() }
        call.resolve(["saved": true])
    }
}
