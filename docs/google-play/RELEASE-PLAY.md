# Releasing Sajilo Nepali on Google Play

The Android app is the same app as the iPhone one (Capacitor), in the `android/` folder. Listing text, graphics and the
Play Console answers are in `LISTING-PLAY.md` next to this file.

## 1. One-time setup on the Mac

1. Install **Android Studio** (free, developer.android.com/studio). On first launch let it install the Android SDK.
2. In Terminal, in the `sajilo-nepali` folder:
   ```
   git pull
   npm install
   npx cap sync android
   ```
3. Open the Android project: `npx cap open android` (or in Android Studio: Open → the `android` folder). Wait for
   "Gradle sync" to finish (bottom bar). The first time this downloads a few hundred MB.

## 2. Make your upload key (once, and keep it safe forever)

Google signs the app for the Play Store; you sign each upload with your own **upload key**.

1. Android Studio → **Build → Generate Signed App Bundle or APK → Android App Bundle → Next**.
2. Under "Key store path" choose **Create new…**
   - Save it somewhere safe **outside** the project, e.g. `~/Documents/Keys/sajilo-nepali-upload.jks`.
   - Choose a strong password, alias `upload`, validity 25 years, and fill in your name and country.
3. **Back it up** (e.g. a password manager plus a USB stick). If you lose it, Google can reset it, but it takes days.
4. Optional, so builds from Terminal sign automatically: create `android/keystore.properties` (it is ignored by git):
   ```
   storeFile=/Users/<you>/Documents/Keys/sajilo-nepali-upload.jks
   storePassword=<password>
   keyAlias=upload
   keyPassword=<password>
   ```

## 3. Build the release bundle

- Android Studio: **Build → Generate Signed App Bundle → Android App Bundle**, pick the key, build variant **release** → Create.
- The file is `android/app/release/app-release.aab` (or `android/app/build/outputs/bundle/release/app-release.aab`).
- Or from Terminal with `keystore.properties` in place: `cd android && ./gradlew bundleRelease`.
- Before every new upload, raise `versionCode` by 1 in `android/app/build.gradle` (and `versionName` to match the app version,
  e.g. "1.5"). Google rejects a bundle whose versionCode was used before.
- After any website/app code change: `npx cap sync android` before building.

## 4. Try it before uploading (optional but good)

- Android Studio: pick an emulator (Device Manager → Pixel 8, Android 16) or a real phone with USB debugging, then ▶ Run.
- Check: a lesson, the Back button (it should step back, not close the app mid-lesson), a story, the microphone in 🎤 Try it,
  Settings → Daily reminder.
- Purchases only work once the app is in a Play test track and the subscriptions exist (see `LISTING-PLAY.md`).

## 5. Play Console, in order

1. **Create app** (name Sajilo Nepali, App, Free, declarations).
2. Dashboard → **Set up your app**: every task, with the answers in `LISTING-PLAY.md`.
3. **Store listing** from `LISTING-PLAY.md` (text, icon, feature graphic, screenshots).
4. **Monetize → Subscriptions**: the two subscriptions in `LISTING-PLAY.md` (needs a payments profile).
5. **Test and release → Testing → Closed testing → Create track** → upload the `.aab` → countries → add testers (an email
   list or a Google Group) → **Review and roll out**.
6. Share the **opt-in link** (Closed testing → Testers → "Copy link") with every tester. They must open it on their Android phone,
   tap **Become a tester**, then install from the Play Store link on that page.
7. Wait for **14 days in a row with at least 12 testers opted in** (new personal accounts only). Keep them opted in.
8. Dashboard → **Apply for production** (answers about the test). Google replies in about a week.
9. **Production → Create new release** → upload the same or a newer `.aab` → countries → **Send for review**.
10. **Once the app is live for everyone on Google Play:** tell Claude "Android is public". It sets `googlePublic: true` in `public/stores.js` and pushes, so Google Play badges appear on sajilonepali.app and the book page. Before that, check the Play link opens for someone who is not a tester.

Also in the Console: **Setup → App integrity → Play App Signing** stays on (default). Under **Testing → License testing** add
your own Google account so you can test purchases without being charged.

## 6. Finding 12+ testers (aim for 15–20)

Testers need an Android phone and a Google account, and must stay opted in for the whole 14 days.

1. **Family and friends first:** a WhatsApp/Viber message with the opt-in link and three steps
   ("open link → Become a tester → install"). Cousins, aunties, colleagues with Android phones all count.
2. **Nepali parents' Facebook groups** in your city or country: "Looking for 15 Nepali parents with Android phones to try a free
   Nepali learning app for kids for 2 weeks before it launches. As a thank-you you get a free year of the Family Pass (we send a Google Play promo code)." Post with one screenshot.
3. **Weekend Nepali schools / language classes** and **Nepali community associations** (NRNA chapters, temple or gumba
   committees, student unions at universities): ask the organiser to share the message.
4. **Existing iPhone users who also have an Android tablet** or partner's Android phone.
5. Use a **Google Group** (groups.google.com) as the tester list: people join the group themselves, and you add the group's
   email once in the Console. Much easier than typing emails.
6. Keep a simple sheet: name, joined date, still opted in. On day 7 send a thank-you and ask for one line of feedback.
7. Paid "12 testers" services exist but are not needed and some break Google's rules; family and community are safer.

Ready-to-send message:

> नमस्ते! I'm launching Sajilo Nepali, a Nepali learning app for kids, on Google Play. Google needs 12 people to try it for
> 14 days before it can go public. Could you help? On your Android phone: 1) open this link: <opt-in link> 2) tap
> "Become a tester" 3) install it from the Play Store link. Please keep it installed for 2 weeks and open it a few times.
> Thank you! 🐼
