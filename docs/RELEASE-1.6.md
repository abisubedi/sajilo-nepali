# Sajilo Nepali 1.6: release guide (iPhone and iPad only)

**Plan (changed 18 Dec 2026):** 1.6 goes to the **App Store now**. **Google Play waits**: the next Android update ships
together with the Apple **1.7** update. Nothing is uploaded to the Play Console for 1.6.

Version **1.6**, build **7** (already set in the Xcode project). The app build shows every 1.6 feature by itself.
The website (sajilonepali.app) catches up once 1.6 is live on the App Store (Part E).

## What's new since 1.5

**Big new things**
- **Chapter openers:** the first time a child starts a chapter, its painting opens with 3 glowing pictures to tap (each
  says its word in Nepali), Pandu's welcome and "By the end of this chapter you'll say…" with a 🎤 Try it.
- **Couch mode:** two children play at once on one screen, the big learner on top and the little learner below.
- **A walk through Nepal:** the chapter trail is now a painted journey, a scene for every chapter with words to tap.
- **Pandu's challenge of the week:** a new 8-word round every Monday, +20 ⭐ and a weekly trophy.
- **13 new phrase lessons** inside the chapters (family talk, weather, feelings, time, money, feeling unwell, trekking,
  tea-time talk and more), with a ✨ NEW tag until played.
- **A new story:** टिकु, छाता र टप-टप पाहुना (Tiku, the Umbrella and the Tap-Tap Guest), 12 painted pages.
- **Health & safety phrases** one tap away (hospital, getting help, "I'm lost").
- **Keepsake postcards:** painted cards for Hajuraama with the child's word, name and voice.
- **Chapter finish:** "Now Anu can say…", a family card for Hajuraama and "Say it at home today".

**Calmer and easier**
- A calmer home with one thing to do; a 2-second storybook opening when the app opens.
- Play, Stickers and Grown-ups open as their own pages; Back always returns to the same place on the trail.
- Every lesson answer fits above the Check button without scrolling (iPhone SE to iPad).
- Pictures gently come alive (can be turned off in ⚙️ Settings → ✨ Moving pictures; follows Reduce Motion).
- Pandu's lines speak politely (हेर्नुहोस्, छुनुहोस्, आउनुहोस्), and no two voices ever talk over each other.
- Clearer offline save ("✅ Ready offline"), a red count on Grown-ups when answers wait to be checked, tidier labels.
- Rating ask stays kid-safe: only in the grown-ups' area and a quiet note after a finished chapter, behind the grown-ups' check.

## "What's New" text for the App Store (copy and paste, 1,020 characters)

```
STEP INTO EVERY CHAPTER
• Each chapter opens with a painted scene: tap the glowing pictures and hear Pandu say each word
• "By the end of this chapter you'll say…", then say it at home with your family

PLAY TOGETHER
• Couch mode: two kids, one screen, a big and a little learner at the same time
• Pandu's challenge: a new 8-word round every Monday with a weekly trophy

MORE TO LEARN
• 13 new phrase lessons: family talk, weather, feelings, time, money, feeling unwell, trekking and tea-time talk
• A new story: Tiku, the Umbrella and the Tap-Tap Guest
• Health & safety phrases one tap away
• A walk through Nepal: every chapter is a painted scene on the trail

FOR GRANDPARENTS
• Painted postcards for Hajuraama with your child's words, name and voice

CALMER AND SMOOTHER
• A calmer home screen and Play, Stickers and Grown-ups as their own pages
• Every answer fits on the screen without scrolling
• Pictures that gently come alive (you can turn this off in Settings)
• Many small fixes
```

## Promotional text (max 170, can be changed any time)

```
NEW in 1.6: step into every chapter, couch mode for two kids, a weekly challenge, 13 new lessons and a new story. Chapter 1 is free.
```

## Screenshots (new set, 10 per size)

In `docs/app-store/screenshots-1.6/app-store/`. Upload in number order (01 to 10) for each size:

| App Store Connect size | Files | Pixels |
|---|---|---|
| iPhone 6.9" | `iphone-6.9-01` … `-10` | 1320 × 2868 |
| iPhone 6.3" | `iphone-6.3-…` | 1206 × 2622 |
| iPhone 6.1" | `iphone-6.1-…` | 1179 × 2556 |
| iPad 13" | `ipad-13-…` | 2064 × 2752 |

01 chapter opener · 02 couch mode · 03 Family voices · 04 Car ride · 05 postcard · 06 Nepal walk · 07 lesson ·
08 Pandu's challenge · 09 say it at home · 10 the new Tiku story.
(App Store Connect only requires 6.9" and 13"; the smaller sizes are optional, upload them if the boxes are shown.)
To remake them after a change: `docs/app-store/screenshots-1.6/make/` (`node capture.js`, then
`node compose.js ../app-store`, with `public/` served on port 8766).

## Step by step (on your Mac)

### Part A: make the build (about 30 minutes)

1. Close Xcode. In **Terminal**, one line at a time:
   ```
   cd ~/sajilo-nepali
   git checkout -- ios/App/App.xcodeproj/project.pbxproj package-lock.json
   git pull
   npm install
   npx cap sync ios
   npx cap open ios
   ```
   (Only `ios`: Android is not built for this release.)
2. In Xcode, click **App** (top of the left column) → **General**: check **Version 1.6**, **Build 7**.
3. **Signing & Capabilities**: **Automatically manage signing** ticked, Team **ABI SUBEDI**, and **iCloud → Key-value
   storage** still ticked (from 1.5). No new capabilities in 1.6.
4. Next to the ▶ button choose **Any iOS Device (arm64)**.
5. Menu **Product → Archive** → in the Organizer select **1.6 (7)** → **Distribute App → App Store Connect → Upload** →
   keep the defaults.
6. Wait for the email "has completed processing" (15–30 minutes).

### Part B: try it on your iPhone and iPad (TestFlight)

7. App Store Connect → **TestFlight** → install **1.6 (7)** over 1.5 with the TestFlight app (don't delete the app first).
8. Check, in this order:
   - **Progress kept** from 1.5 (stars, stickers, players).
   - **Opening scene** plays for 2 seconds when the app opens; a tap skips it.
   - **Chapter opener:** start a chapter you haven't played → painting, 3 glowing pictures say their words, Pandu's welcome.
   - **Couch mode:** a lesson card → 🛋️ Couch mode → both halves work; 🔄 Table turns the top half.
   - **Play tab** opens the Play Room page; the iPhone back swipe returns to the trail at the same place.
   - **Tiku story:** Play Room → Stories → Tiku → pages, tap spots, the quiz at the end.
   - **Pandu's challenge** card in the Play Room → a round → +20 ⭐.
   - **Health & safety** card (Big learners' First Steps tab and the Play Room) → phrases play.
   - **A lesson on your smallest iPhone:** every answer above the Check button.
   - **Family Pass:** locked items still ask for it; Restore works. **Mute switch on:** words still play.
   - **iPad:** the chapter trail, couch mode on the table (🔄 Table).

### Part C: send 1.6 to Apple

9. App Store Connect → the app → next to **iOS App** click **+** → **1.6**.
10. **What's New:** paste the text above.
11. **Promotional text:** paste the text above.
12. **Description:** paste the 1.6 description from `docs/app-store/LISTING.md` (new "NEW" lines).
13. **Screenshots:** in each size, delete the old pictures (hover → ✕) and upload the 1.6 set in order (table above).
14. **Build:** click **+** → **1.6 (7)**.
15. **App Review Information → Notes:** keep the earlier notes (with the reviewer code you used before) and add:
    "New in 1.6: chapter openers, a two-player couch mode, a weekly challenge, 13 new lessons and a new story. The rating
    request only appears in the grown-ups' area or after a grown-ups' check, using Apple's standard review prompt.
    No data is collected; the app works offline."
16. **Age rating, App Privacy (Data Not Collected), price and subscriptions:** no changes.
17. **Save → Add for Review → Submit for Review.** Choose **Automatically release this version** (or manual, if you want
    to pick the day).

### Part D: while Apple reviews (usually 1–2 days)

18. Nothing changes on sajilonepali.app yet: 1.6 features stay hidden there until Part E.
19. Social posts: keep showing only 1.5 features until 1.6 is live.

### Part E: when 1.6 is live on the App Store

20. Tell Claude **"1.6 is live"**. Claude removes the 1.6 names from `FEATURES_NOT_IN_APP_YET`, so sajilonepali.app gets
    the 1.6 features (new lessons, the Tiku story, the new home and Play Room…), and pushes.
21. From then on, posts can show 1.6 features (couch mode, chapter openers, the weekly challenge, the Tiku story).

## Google Play: held until 1.7

**Android checks done for 1.7 (23 Dec 2026, in a browser, simulating the Back button):** Back closes, in order, the grown-ups'
check, the opening scene (it used to leave the app), any sheet including What's new, then lessons, stories and couch mode
(back to the chapters), the Play / Stickers / Grown-ups pages, scrolls a long home screen to the top, and only then puts the
app in the background. The tab bar sits above the gesture bar (safe-area padding) and the status bar has its solid strip.
**Still to try on a real phone before uploading:** an Android 16 phone with gesture navigation (the new "predictive" back
swipe), a 3-button phone, an Android tablet held sideways (the 1.7 two-column home), and the keyboard in typed answers.

- Nothing is uploaded to the Play Console now. The Android app in closed testing stays on 1.5 (versionCode 1).
- When Apple 1.7 is ready, the Android update ships with it: `npx cap sync android`, then in `android/app/build.gradle`
  check `versionName "1.7"` and `versionCode 2` (already set on 23 Dec 2026; 2 is still unused, so it's fine).
  Build → Generate Signed App Bundle (the same upload key) → Play Console → upload. Steps: `docs/google-play/RELEASE-PLAY.md`.
- Google Play badges stay off the website (`googlePublic: false`) until you say "Android is public". The printed book
  waits for that too, because of its Google Play QR code.

## If something goes wrong

- **`git pull` says local changes would be overwritten:** `git checkout -- <the file it names>`, then `git pull` again.
- **"No such module" or plugin errors in Xcode:** close Xcode, `npm install`, `npx cap sync ios`, reopen.
- **Upload says build 7 was already used:** General → Build **8**, archive again.
- **No + next to Build:** still processing (check TestFlight), or not uploaded yet.
- **Screenshot upload refused ("wrong size"):** make sure each file goes in its own size box (6.9" files in 6.9").
