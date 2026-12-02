# Sajilo Nepali 1.4: release guide

Version **1.4**, build **5** (already set in the Xcode project).
The app build shows every 1.4 feature automatically (the app always includes the features the website is still holding
back in `FEATURES_NOT_IN_APP_YET`). The website catches up once 1.4 is live on the App Store (Part D).

## What's new since 1.3

**A warmer first minute**
- Welcome page: Pandu asks "ढोका कहाँ छ?". Finding the door wins the first 5 stars and a "Start Chapter 1 free" button.
- One big green "Start your first 2-minute lesson" button for new learners.
- "This week, <name> will say…": three dinner-table phrases to hear and practise.
- The Grandparent Bridge: a sample family cheer on the welcome page.

**Home and path**
- Today's small jobs in a tidy grid of tiles under Pandu (mission, Feed Pandu, morning chiya, treasure hunt, calendar…).
- Big learners' chapters fold like Little learners': one open chapter, later chapters greyed with "tap to peek".
- Rest stops between chapters: the family tree, rhymes and a sayings comic.
- A Nepali calendar: the month, the six seasons, your Nepali birthday and the next big festivals.
- 0/7 beside ०/७ for Little learners, and a floating "▶ Play next" button.

**Play**
- 🎯 Game of the day (+5 ⭐ once a day) and a Play drawer in clear shelves: With Pandu, Quick games, Play together,
  Explore & heritage, Stories, rhymes & sayings.
- Pandu cheers out loud: स्याबास! कस्तो राम्रो! कति छिटो! आहा, मलाई गर्व लाग्यो!
- "अर्को खेलौँ!" at the end of a lesson goes straight to the next one.
- Car ride: Relaxed or Quick pace.

**Look and feel**
- 51 hand-painted icons in place of emoji, all through the app.
- Stickers drawer in three parts (Pandu's room, my pictures, badges & certificates).
- Grown-ups area in three groups (Family & voice, Progress, Device & app).
- A shorter, clearer "About this app".

## "What's New" text for the App Store (copy and paste)

```
A WARMER START
• Find the door with Pandu on the welcome page and win your first stars
• One big button to start your first 2-minute lesson
• "This week I will say…": three phrases to try at the dinner table

PLAY
• A new Game of the day, and a Play room in tidy shelves
• Pandu cheers out loud: स्याबास! कस्तो राम्रो! कति छिटो!
• "अर्को खेलौँ!" takes you straight to the next lesson
• Car ride now has a Relaxed or Quick pace

HOME
• A Nepali calendar with the six seasons, your Nepali birthday and the next festivals
• Rest stops along the path: family tree, rhymes and a sayings comic
• A tidier home, and chapters that open one at a time for big learners too

LOOK AND FEEL
• Hand-painted icons all through the app
• A neater Stickers drawer and grown-ups area
```

## Step by step (on your Mac)

### Part A: make the build (about 20 minutes)

1. Close Xcode. Open **Terminal** and run these one line at a time:
   ```
   cd ~/sajilo-nepali
   git checkout -- ios/App/App.xcodeproj/project.pbxproj
   git pull
   npm install
   npx cap sync ios
   npx cap open ios
   ```
   The second line clears your Mac's own small change to the project file (your signing Team), so `git pull` can't
   clash with it like last time. You'll pick the Team again in step 3.
2. In Xcode, click **App** at the top of the left column, then the **General** tab. Check that it says
   **Version 1.4** and **Build 5**.
3. **Signing & Capabilities** tab: tick **Automatically manage signing** and pick your **Team** (ABI SUBEDI).
4. At the top of the window, next to the play button, choose **Any iOS Device (arm64)**.
5. Menu **Product → Archive**. Wait until the Organizer window opens.
6. In Organizer, select the **1.4 (5)** archive, click **Distribute App → App Store Connect → Upload**, and keep the
   default choices until it uploads.
7. Wait for the email "has completed processing" (usually 15–30 minutes).

### Part B: try it on your own iPhone and iPad first

8. In App Store Connect, open **TestFlight**; build 1.4 (5) appears there. Install it with the TestFlight app
   (don't delete the app first, so you can check your 1.3 progress is kept).
9. Check these, in this order:
   - **Progress kept:** your stars, stickers and diyo days from 1.3 are still there.
   - **Icons:** the tab bar, top bar, tiles and Play drawer show the hand-painted icons (no emoji).
   - **Welcome page:** delete and reinstall only if you want to see it; or skip this. Pandu asks ढोका कहाँ छ? and
     tapping the door gives +5 ⭐ and "Start Chapter 1 free". There must be no App Store or download wording.
   - **Home:** the tile grid under Pandu, the calendar tile (opens seasons, birthday, festivals), rest stops between
     chapters, and Big learners seeing one open chapter with greyed "Later" banners.
   - **A lesson:** three right answers in a row → Pandu says a cheer; at the end, "अर्को खेलौँ!" opens the next lesson.
   - **Play drawer:** Game of the day gives +5 ⭐ once; shelves open their games. Car ride: try Quick.
   - **Mute switch on:** words and chimes still play.
   - **Family Pass:** locked items still ask for the pass, and Restore works.

### Part C: send 1.4 to Apple

10. In App Store Connect, open the app, and next to **iOS App** click **+** (or **Add Version**). Type **1.4**.
11. Paste the **What's New** text from above.
12. **Search (the change you saved for 1.4):** on the same page, under App Information / the version page:
    - **Subtitle:** `Learn Nepali for Kids & Family`
    - **Keywords:** `nepal,easy,game,beginner,alphabet,devanagari,language,speak,words,phrases,story,rhymes,नेपाली,abc`
    (Both are also in `LISTING.md`. The subtitle is under **App Information** in the left column; keywords are on the
    1.4 version page.)
13. **Description:** paste the updated one from `LISTING.md` (two new "NEW" lines for 1.4).
14. **Screenshots:** under **App Previews and Screenshots**, remove the old pictures and upload the new 1.4 set from
    `docs/app-store/screenshots-1.4/app-store/`, in number order (01 to 10):
    - **iPhone 6.9" display:** the 10 `iphone-6.9-*.jpg` (1320 × 2868)
    - **iPhone medium display (6.3"):** the 10 `iphone-6.3-*.jpg` (1206 × 2622); the `iphone-6.1-*.jpg` set
      (1179 × 2556) also fits that slot if it asks for it
    - **iPad 13" display:** the 10 `ipad-13-*.jpg` (2064 × 2752)
15. Scroll to **Build**, click **+**, pick **1.4 (5)**. (If there's no + yet, the build is still processing: wait for
    the email.)
16. **App Review Information → Notes:** keep the 1.3 notes, including the microphone line. Nothing new needs explaining.
    **App Privacy** stays **Data Not Collected**.
17. **Save**, then **Add for Review**, then **Submit for Review**.

### Part D: when 1.4 is live on the App Store

18. Tell Claude "1.4 is live". Claude will remove the 1.4 names from `FEATURES_NOT_IN_APP_YET`, so sajilonepali.app
    gets every 1.4 feature, and the test site is ready for 1.5.
19. Optional, no review needed: update the **Promotional text**, for example:
    `नमस्ते! NEW: a Game of the day, a Nepali calendar with your Nepali birthday, and hand-painted icons. Start free with Chapter 1.`
    Also worth trying now: ask happy families for ratings, an **In-App Event** before the next festival, and
    **Apple Ads** on "learn nepali".

## If something goes wrong

- **`git pull` says local changes would be overwritten:** run `git checkout -- ios/App/App.xcodeproj/project.pbxproj`,
  then `git pull` again.
- **Xcode says the project "is not a valid property list":** the same fix as above, then reopen with `npx cap open ios`.
- **"No such module" or plugin errors in Xcode:** close Xcode, run `npm install` and `npx cap sync ios` again, reopen.
- **Upload says the build number was already used:** General tab, change **Build** to 6 and archive again.
- **Signing errors:** Signing & Capabilities → pick your Team again.
- **No + next to Build:** the upload is still processing (check TestFlight), or it wasn't uploaded yet.
