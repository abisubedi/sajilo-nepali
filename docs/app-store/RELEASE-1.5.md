# Sajilo Nepali 1.5: release guide (iPhone and iPad)

Version **1.5**, build **6** (already set in the Xcode project).
The app build shows every 1.5 feature automatically. The website (sajilonepali.app) catches up once 1.5 is live on the
App Store (Part E).

**Price change that goes with 1.5:** the Family Pass becomes **$1.99 a month** (was $2.99) and **$14.99 a year**
(was $24.99), on both iPhone/iPad and Android. The app shows whatever price Apple or Google sends, so the app itself
needs no change for this; you change it in App Store Connect (Part A) and in the Play Console. The support page and the
listing text already say the new prices.

## What's new since 1.4

**For little learners**
- Tap a picture to answer: no more hunting for the grey Check button (a card with its own sound plays first, a second tap picks it).
- After a right answer the lesson moves on by itself; the Continue button fills up like a timer. The first lesson went from 29 taps to 13.
- The three picture answers sit side by side, so every answer fits on the screen.
- Every line that was still in an older voice is now in the same warm Nepali voice (1,230 recordings).

**For new families**
- Pandu asks the child's name on the first visit (skippable); it shows in praise, certificates, the weekly card and reminders.
- A brand-new learner's home shows the big "Start your first 2-minute lesson" button first.
- Big learners who already know some Nepali can take a 1-minute check and skip what they know.

**For grown-ups**
- "This week" card: lessons and days, the new words to tap and hear, and one question to ask at dinner.
- Optional daily reminder at a time you choose (Settings → For grown-ups → ⏰ Daily reminder), skipped on days already played.
- Progress follows the family to their other iPhone or iPad through their own iCloud.
- A gentle "Enjoying Sajilo Nepali?" rating card after 5 lessons, in the grown-ups' area only.

**Everywhere**
- "✨ New this month" shelf in Play. Lesson finish screen: "अर्को खेलौँ!" right after the stars.
- Phone turned sideways: question on the left, answers on the right. Quieter floating "Play next" button.
- Fixes: evening colours on ~25 screens, typed answers with "/" accept either side, narrow-phone tab bar, folded-chapter labels.

## "What's New" text for the App Store (copy and paste)

```
EASIER FOR LITTLE LEARNERS
• Just tap a picture to answer, and the lesson moves on by itself
• All three answers fit on the screen
• Every word now in one warm Nepali voice

A WARMER START
• Pandu asks your child's name
• Already know some Nepali? Take a 1-minute check and skip ahead

FOR GROWN-UPS
• A "This week" card with the new words and a question for dinner
• An optional daily reminder at the time you choose
• Progress follows your family to your other iPhone or iPad through your own iCloud

ALSO NEW
• A "New this month" shelf in Play
• Lessons fit a phone turned sideways
• Many small fixes
```

## Promotional text (optional, max 170, can change any time)

```
नमस्ते! NEW in 1.5: tap-to-answer for little learners, a weekly progress card for grown-ups, and a daily reminder. Start free with Chapter 1.
```

## Step by step (on your Mac)

### Part A: change both prices (any time, no review needed)

1. appstoreconnect.apple.com → **Apps → Sajilo Nepali** → left column **Monetization → Subscriptions** → your group →
   **Family Pass Monthly** (`app.sajilonepali.pass.monthly`).
2. **Subscription Prices** → **+** (or **Edit Subscription Price**) → **United States: USD 1.99** → **Next** → let Apple
   set the other countries → start date **today** → **Confirm**.
3. Back to the group → **Family Pass Yearly** (`app.sajilonepali.pass.yearly`) → the same → **USD 14.99** → **Confirm**.
4. Existing subscribers get the lower price at their next renewal automatically; nothing for them to do.
5. If App Store Connect shows the subscriptions' **"Review screenshot"** or asks for one, use
   `docs/app-store/screenshots/review-family-pass.jpg` (shows $14.99 a year and $1.99 a month).

### Part B: make the build (about 30 minutes)

1. Close Xcode and Android Studio. In **Terminal**, one line at a time:
   ```
   cd ~/sajilo-nepali
   git checkout -- ios/App/App.xcodeproj/project.pbxproj package-lock.json
   git pull
   npm install
   npx cap sync ios
   npx cap open ios
   ```
2. In Xcode, click **App** (top of the left column) → **General**: check **Version 1.5**, **Build 6**.
3. **Signing & Capabilities**: tick **Automatically manage signing**, pick your **Team** (ABI SUBEDI).
4. **New for 1.5: add iCloud.** Still in **Signing & Capabilities**, click **+ Capability** (top left of that tab) →
   double-click **iCloud** → in the iCloud box tick **Key-value storage** (leave CloudKit and iCloud Documents unticked).
   Xcode adds the permission to your App ID by itself. Without this the app still works, but progress won't sync.
5. Nothing to add for the daily reminder (local notifications need no capability) or the rating card.
6. At the top, next to the ▶ button, choose **Any iOS Device (arm64)**.
7. Menu **Product → Archive**. When the Organizer opens: select **1.5 (6)** → **Distribute App → App Store Connect →
   Upload** → keep the defaults.
8. Wait for the email "has completed processing" (15–30 minutes).

### Part C: try it on your iPhone and iPad first (TestFlight)

9. App Store Connect → **TestFlight** → install **1.5 (6)** over 1.4 with the TestFlight app (don't delete the app, so
   you can check progress is kept).
10. Check, in this order:
    - **Progress kept** from 1.4 (stars, stickers, diyo).
    - **Little learners:** tap a picture → it answers at once; a right answer moves on after ~3 seconds.
    - **Name:** to see the name question, use a new player (top: Player 1 ▾ → add) or reinstall.
    - **Big learners, new player:** the 🧭 "1-minute check" button under the start button.
    - **Grown-ups (bottom tab):** the "This week" card; ⚙️ Settings → For grown-ups → ⏰ Daily reminder → set a time
      2 minutes ahead → allow notifications → close the app → the reminder arrives.
    - **iCloud:** with the same Apple Account on iPhone and iPad, finish a lesson on one; open the app on the other
      (give it a minute) and the stars appear.
    - **Family Pass:** locked items still ask for the pass; the prices show **$14.99 a year** and **$1.99 a month** once Part A is done; Restore works.
    - **Mute switch on:** words still play.

### Part D: send 1.5 to Apple

11. App Store Connect → the app → next to **iOS App** click **+** → **1.5**.
12. **What's New:** paste the text above.
13. **Description:** paste the updated one from `LISTING.md` (new "NEW" lines and **$1.99 a month or $14.99 a year**).
14. **Screenshots:** the 1.4 set can stay. (Optional: new pictures of tap-to-answer and the "This week" card later.)
15. **Build:** click **+** → **1.5 (6)**.
16. **App Review Information → Notes:** keep the 1.4 notes and add:
    "New in 1.5: an optional daily reminder (off until a grown-up turns it on in Settings → For grown-ups, behind the
    grown-ups' check); progress syncs through the user's own iCloud key-value storage; a rating card in the grown-ups'
    area uses Apple's standard review prompt. No data is collected."
17. **Subscriptions review screenshot** (only if App Store Connect asks for it on the yearly price change):
    `docs/app-store/screenshots/review-family-pass.jpg` (shows $14.99 a year and $1.99 a month).
18. **App Privacy** stays **Data Not Collected** (iCloud data lives in the family's own Apple account; we never see it).
19. **Save → Add for Review → Submit for Review.**

### Part E: when 1.5 is live on the App Store

20. Tell Claude **"1.5 is live"**. Claude removes the 1.5 names from `FEATURES_NOT_IN_APP_YET`, so sajilonepali.app gets
    the 1.5 features too.
21. Update the **Promotional text** (above) if you like.

## If something goes wrong

- **`git pull` says local changes would be overwritten:** `git checkout -- <the file it names>`, then `git pull` again.
- **"No such module" or plugin errors in Xcode:** close Xcode, `npm install`, `npx cap sync ios`, reopen.
- **Signing error after adding iCloud:** Signing & Capabilities → pick your Team again; if it still fails, untick and
  tick **Automatically manage signing**.
- **Upload says build 6 was already used:** General → Build **7**, archive again.
- **No + next to Build:** still processing (check TestFlight), or not uploaded yet.
