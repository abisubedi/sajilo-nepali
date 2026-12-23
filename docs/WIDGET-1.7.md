# Pandu's word of the day: the home-screen widget (app 1.7, `widget-17`)

A small widget for the home screen of iPhone, iPad and Android phones and tablets:
Pandu, today's Nepali word, how to say it (romanization) and the English. It shows the
same word as the app's own word of the day and moves on to the next word at midnight by
itself, even if the app isn't opened, for up to 7 days. Tapping it opens the app. Until the
app has been opened once after updating, it shows नमस्ते (namaste, Hello).

How it works:

- The app (`widgetPush()` in `public/index.html`) works out the word for today and the next
  6 days (`wordOfDay(day)`) and sends them to the widget whenever the app opens or the
  player or level changes. It only runs in the apps, never on the websites.
- iPhone/iPad: the tiny plugin in `native/pandu-widget` (listed in `package.json` as
  `sajilo-pandu-widget`) saves them in the App Group `group.app.sajilonepali` and asks
  iOS to refresh the widget. The widget's code is in `ios/widget/PanduWidget.swift`.
- Android: `PanduWidgetPlugin.java` saves them, and `PanduWidgetProvider.java` draws the
  widget (`res/layout/pandu_widget.xml`). It's already part of the Android project: nothing
  to add by hand.

## iPhone/iPad: add the widget in Xcode (once)

Do this on the Mac after `git pull`, `npm install` and `npx cap sync ios`.

1. Open `ios/App/App.xcodeproj` in Xcode.
2. **File → New → Target… → Widget Extension** → Next.
   - Product Name: `PanduWidget`
   - Team: the same team as the app
   - Untick **Include Live Activity**, **Include Control** and **Include Configuration App Intent**.
   - Finish. If Xcode asks "Activate the PanduWidget scheme?", click **Activate**,
     then switch the scheme back to **App** at the top of the window.
3. Xcode makes a `PanduWidget` folder with its own sample files. In the left sidebar, open
   the `PanduWidget` group and **delete** `PanduWidget.swift` and `PanduWidgetBundle.swift`
   (choose **Move to Trash**). Keep `Assets.xcassets` and `Info.plist`.
4. Drag `ios/widget/PanduWidget.swift` (from Finder) into the `PanduWidget` group. In the
   dialog, tick **Copy items if needed** and, under **Targets**, tick only **PanduWidget**.
5. Drag the folder `ios/widget/PanduWave.imageset` into the widget's `Assets.xcassets`
   (the one inside the `PanduWidget` group, not the app's).
6. **App Groups**, for both targets:
   - Click the blue project icon → target **App** → **Signing & Capabilities** →
     **+ Capability** → **App Groups** → **+** → `group.app.sajilonepali`.
   - Then target **PanduWidget** → the same: **+ Capability** → **App Groups** → tick
     `group.app.sajilonepali`.
7. Target **PanduWidget** → **General**: set **Minimum Deployments** to iOS 15.0, and make
   its **Version** 1.7 and **Build** the same number as the app's.
8. Build and run on an iPhone. Open the app once, go to the home screen, press and hold an
   empty spot → **+** (top corner) → search **Sajilo Nepali** → choose the small or medium
   size → **Add Widget**.

When you upload with **Product → Archive**, the widget goes inside the same app: there's
nothing separate to submit. With automatic signing, Xcode creates its id
(`app.sajilonepali.PanduWidget`) and the App Group for you.

## Android

Nothing extra: `npx cap sync android`, then build in Android Studio as usual. To add it
on a phone: press and hold the home screen → **Widgets** → **Sajilo Nepali** →
**Pandu's word of the day** → drag it to the home screen.

## Checking it

- Open the app, then add the widget: it shows the same word as the app's word of the day.
- Change the date on the phone to tomorrow: the widget moves on to the next word without
  opening the app.
- Tap the widget: the app opens.
- Switch the player or level in the app, go back to the home screen: the widget follows.
