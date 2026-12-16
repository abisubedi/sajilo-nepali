# Release plan: app 1.6 (App Store and Google Play together)

The owner's order of events:

1. **Android 1.5 goes public first.** The 1.5 build (versionCode 1) finishes closed testing (14 days, 12+ testers), then
   Play Console → Dashboard → Apply for production. Once approved, promote that same build to Production (no new upload).
   - Then tell Claude **"Android is public"**: it sets `googlePublic: true` in `public/stores.js` and pushes, so Google Play
     badges appear on sajilonepali.app and the book page. Check the Play link opens for someone who is not a tester first.
   - The printed book ("First Steps with Pandu") can go out from here (its Google Play QR code now works).
2. **Then 1.6 goes to both stores at the same time.** It needs a new build for each app, because the website files are
   bundled inside each build (the 1.5 build cannot pick up 1.6).
   - Version numbers are already set in the repo: **iOS 1.6 (build 7)**, **Android 1.6 (versionCode 2)**.
   - On the Mac: `git pull`, then `npx cap sync` (both apps).
   - iOS: Xcode → Product → Archive → upload; in App Store Connect make version 1.6 and submit. Screenshots: under **App
     Previews and Screenshots** remove the old pictures and upload the 1.6 set from `docs/app-store/screenshots-1.6/app-store/`
     in number order (01 to 10), for each size: iPhone 6.9" (`iphone-6.9-*`, 1320 × 2868), 6.3" (`iphone-6.3-*`),
     6.1" (`iphone-6.1-*`) and iPad 13" (`ipad-13-*`, 2064 × 2752). They lead with the family features: 01 chapter opener,
     02 couch mode, 03 Family voices, 04 Car ride, 05 keepsake postcard, then the Nepal walk, a lesson, Pandu's weekly
     challenge, the say-it-at-home card and stickers. To remake them after a change: `docs/app-store/screenshots-1.6/make/`
     (`node capture.js`, then `node compose.js <output folder>`, with the site served on port 8766).
   - Android: Android Studio → Build → Generate Signed App Bundle (the same upload key) → `app-release.aab`; Play Console →
     Production → Create new release → upload → send for review.
   - What 1.6 contains: everything listed for 1.6 in `FEATURES_NOT_IN_APP_YET` (see CLAUDE.md): the 13 new lessons, First
     Steps tab, calm home, opening scenes, Play Room page, Nepal walk with paintings, couch mode, moving pictures, kid-safe
     rating ask, Grown-ups badge, level sync, health & safety shortcut.
3. **When 1.6 is live in both stores,** tell Claude **"1.6 is live"**: it removes the 1.6 names from `FEATURES_NOT_IN_APP_YET`
   so sajilonepali.app shows the same features, and pushes.

Every later Android upload needs a higher versionCode (3, 4, …); every iOS upload a higher build number.
