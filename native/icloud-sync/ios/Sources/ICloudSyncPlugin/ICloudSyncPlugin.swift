import Foundation
import Capacitor

/// Keeps a small piece of text (the app's save code) in the family's own iCloud key-value storage,
/// so stars, stickers and streaks follow them to their other iPhone or iPad signed in to the same Apple Account.
/// Needs the iCloud capability with "Key-value storage" ticked in Xcode (Signing & Capabilities).
/// Without it, everything still works on this device and nothing is synced.
@objc(ICloudSyncPlugin)
public class ICloudSyncPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "ICloudSyncPlugin"
    public let jsName = "ICloudSync"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "isAvailable", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "get", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "set", returnType: CAPPluginReturnPromise)
    ]

    private let store = NSUbiquitousKeyValueStore.default

    public override func load() {
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(storeChanged(_:)),
            name: NSUbiquitousKeyValueStore.didChangeExternallyNotification,
            object: store)
        store.synchronize()
    }

    @objc private func storeChanged(_ note: Notification) {
        notifyListeners("changed", data: [:])
    }

    /// true when the device is signed in to iCloud
    @objc func isAvailable(_ call: CAPPluginCall) {
        call.resolve(["available": FileManager.default.ubiquityIdentityToken != nil])
    }

    @objc func get(_ call: CAPPluginCall) {
        guard let key = call.getString("key") else { call.reject("key is required"); return }
        store.synchronize()
        if let value = store.string(forKey: key) {
            call.resolve(["value": value])
        } else {
            call.resolve([:])
        }
    }

    @objc func set(_ call: CAPPluginCall) {
        guard let key = call.getString("key"), let value = call.getString("value") else { call.reject("key and value are required"); return }
        store.set(value, forKey: key)
        store.synchronize()
        call.resolve()
    }
}
