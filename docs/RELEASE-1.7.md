# Releasing Sajilo Nepali 1.7: App Store and Google Play together

1.7 goes to **both stores on the same day**. Android users jump straight from 1.5 to 1.7, so for
them it also brings everything from 1.6.

- iPhone/iPad: **Version 1.7, Build 8** (already set in the Xcode project).
- Android: **versionName 1.7, versionCode 2** (already set in `android/app/build.gradle`; 2 is unused,
  Google Play has 1.5 as 1).

## What's new in 1.7

- **Pandu's word of the day widget** for the home screen (iPhone, iPad, Android): small and medium,
  a new word every day, even when the app isn't opened. Setup: `docs/WIDGET-1.7.md`.
- **Tablets:** on iPad and Android tablets (and opened foldables) the home screen has two columns,
  with Pandu's card and the chapter grid on the left and the walk through Nepal on the right.
  Lessons sit in the middle of the big screen with bigger cards and pairs.
- **Festival greetings:** in the festival corner, from 10 days before each big festival: what to say to family (🔊) and three words for it.
- **Dark colours:** ⚙️ Settings → 🌙 Dark colours: from 7:30 pm (as before), like the phone, always dark or always light.
- **Frosted-glass look:** a floating tab bar and soft glass bars.
- **Words learned, week by week:** a chart in the grown-ups' area.
- **What's new** sheet once after updating (Tiku, couch mode, the weekly challenge, the Nepal walk).
- **Small phones:** every lesson's answers fit above the Check button, even on 320-pixel phones;
  tidier labels on the home screen.
- **Android:** Back skips the opening scene instead of closing the app.

## "What's New" for the App Store (copy and paste)

```
NEW in 1.7

• Pandu's word of the day on your home screen: add the new widget for a fresh Nepali word every day, with how to say it
• More room on iPad: a two-column home with Pandu beside you as you walk through Nepal, and bigger lessons
• Calm dark colours for bedtime: in Settings, choose from 7:30 pm, like your iPhone or iPad, always dark or always light
• Festival greetings: before each big festival, Pandu teaches what to say to your family, like ल्होसारको शुभकामना! and विजया दशमीको शुभकामना!
• For grown-ups: a weekly chart of the words your child knows
• A fresh, softer look with a floating tab bar
• Lessons fit better on small iPhones
• Small fixes and polish

No ads, no tracking, and everything still works offline.
```

## Release notes for Google Play (max 500 characters; copy and paste)

```
NEW: Pandu's word of the day home-screen widget. Step into every chapter and tap its painted scene. Couch mode: two kids play together on one screen. Pandu's weekly challenge, 13 new phrase lessons and the new Tiku story. Festival greetings to say to family. A two-column home on tablets, dark colours for bedtime and a weekly progress chart. Back skips the opening scene. Lessons fit better on small phones. No ads, no tracking, works offline.
```

## Promotional text (App Store, max 170, can be changed any time)

```
NEW in 1.7: Pandu's word of the day on your home screen, more room on iPad, calm dark colours and a weekly progress chart. Chapter 1 is free.
```

The App Store description and the Google Play full description already have the new "NEW" lines
(`docs/app-store/LISTING.md`, `docs/google-play/LISTING-PLAY.md`); both are under 4,000 characters.

## Screenshots

Made by `docs/app-store/screenshots-1.7/make/` (`capture.js`, then `compose.js`), in this order:

| # | File | Caption |
|---|---|---|
| 1 | `01-opener` | Step into every chapter |
| 2 | `02-couch` | Two kids, one screen |
| 3 | `03-widget` | A Nepali word on your home screen (phones only) |
| 4 | `04-progress` | Watch their Nepali grow every week |
| 5 | `05-home` | From home to the Himalaya (tablets: "More room to explore", two columns) |
| 6 | `06-lesson` | Hear every word in Nepali |
| 7 | `07-voices` | Hear Hajuraama in every game |
| 8 | `08-play` | Pandu's challenge every Monday |
| 9 | `09-dark` | Calm colours for bedtime |
| 10 | `10-story` | Picture stories read in Nepali |

- **App Store** (`docs/app-store/screenshots-1.7/app-store/`; App Store Connect now asks for "iPhone with Dynamic Island (medium display)": use the `iphone-6.3-*` set, 1206 × 2622): `iphone-6.9-*` (1320 × 2868, 10 pictures) for the
  6.9" iPhone size (App Store Connect scales it to the smaller iPhones), and `ipad-13-*` (2064 × 2752, 9 pictures)
  for the 13" iPad size.
- **Google Play** (`docs/google-play/screenshots-1.7/`): `phone-*` (1080 × 1920, 10), `tablet-7in-*` (1200 × 1920, 9)
  and `tablet-10in-*` (2560 × 1600 landscape, 9).

## Step by step

### Part A: the Mac (about 45 minutes the first time, because of the widget)

1. Close Xcode and Android Studio. In **Terminal**:
   ```
   cd ~/sajilo-nepali
   git checkout -- ios/App/App.xcodeproj/project.pbxproj package-lock.json
   git pull
   npm install
   npx cap sync
   ```
2. **iPhone/iPad:** `npx cap open ios`, then add the widget **once**, following `docs/WIDGET-1.7.md` (new Widget Extension
   target, our `PanduWidget.swift` and Pandu's picture, **App Groups** `group.app.sajilonepali` on both targets).
3. Target **App** → **General**: **Version 1.7**, **Build 8**. Target **PanduWidget**: the same version and build.
4. **Signing & Capabilities**: automatic signing, Team **ABI SUBEDI**, iCloud → Key-value storage (from 1.5) and the new
   **App Groups**.
5. **Any iOS Device (arm64)** → **Product → Archive** → **Distribute App → App Store Connect → Upload**.
6. **Android:** `npx cap open android` → let Gradle finish → **Build → Generate Signed App Bundle** → the same upload key
   → `release`. (Steps and key: `docs/google-play/RELEASE-PLAY.md`.)

### Part B: try it on real devices before sending

7. **TestFlight** (iPhone and iPad) and an internal or closed test on Google Play (Android phone and tablet). Install over
   the old version; don't delete the app first.
8. Check:
   - **Progress kept** (stars, stickers, players).
   - **What's new** sheet appears once after updating, and each row opens its feature.
   - **Widget:** add it (small and medium), it shows the same word as the app; tap it → the app opens.
   - **iPad / Android tablet held sideways:** two-column home; a lesson fills the screen; Play, Stickers, Grown-ups work;
     turning the tablet switches the layout.
   - **⚙️ Settings → 🌙 Dark colours:** all four choices; "Like the phone" follows the phone's dark mode.
   - **Grown-ups → Progress:** the words-learned chart.
   - **The smallest phone you have:** a lesson's answers sit above the Check button.
   - **Android:** the new back swipe (Android 16) and the 3-button Back: sheets close, then pages, then lessons; Back during
     the opening scene skips it. The keyboard doesn't cover typed answers.
   - **Family Pass:** locked things still ask for it; Restore works.

### Part C: send to Apple

9. App Store Connect → **+** → **1.7**. Paste **What's New**, the **promotional text** and the description from
   `docs/app-store/LISTING.md`.
10. **Screenshots:** delete the old ones in each size and upload the 1.7 set in order (table above).
11. **Build:** **1.7 (8)**.
12. **App Review notes:** keep the earlier notes (with the reviewer code) and add: "New in 1.7: a home-screen widget
    showing a Nepali word of the day (it only reads words the app stores in its App Group; no data leaves the device),
    a two-column iPad layout, dark colours and a weekly progress chart for grown-ups."
13. Age rating, App Privacy (Data Not Collected), price and subscriptions: no changes. **Submit for Review**.

### Part D: send to Google Play

14. Play Console → the app → **Test and release**. While the app is still in **closed testing**, upload the `.aab` to the
    closed testing track; once production access is granted, use **Production**.
15. **Release notes:** paste the Google Play text above.
16. **Store listing:** paste the new full description from `docs/google-play/LISTING-PLAY.md`, and upload the 1.7
    screenshots: phone, 7-inch tablet and 10-inch tablet.
17. **App content:** no changes (the widget doesn't collect anything). **Save → Review release → Start rollout**.

### Part E: when 1.7 is live

18. Tell Claude **"1.7 is live"**. Claude empties the 1.7 list in `FEATURES_NOT_IN_APP_YET`, so sajilonepali.app gets the
    1.7 look (glass bars, tablet layout, dark colours setting, chart), and pushes. The widget and What's new stay in the
    apps only.
19. When Android leaves closed testing, say **"Android is public"** for the Google Play badges on the website.

## If something goes wrong

- The widget shows नमस्ते and never changes: open the app once; check **App Groups** is ticked with the same name on
  **both** targets (iPhone).
- Xcode can't find `PanduWidgetPlugin`: run `npm install` and `npx cap sync ios` again, then **File → Packages →
  Reset Package Caches**.
- Android build complains about the widget: send Claude the first red error line from Android Studio's **Build** tab.
