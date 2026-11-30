# Sajilo Nepali 1.3: release guide

Version **1.3**, build **4** (already set in the Xcode project).
The app build shows every 1.3 feature automatically (the app always includes the features the website is still holding
back in `FEATURES_NOT_IN_APP_YET`). The website catches up once 1.3 is live on the App Store (Part D).

## What's new since 1.2

**Pandu friends**
- Feed Pandu: spend stars on apple, banana, chiya, dahi, sel roti or momo; three snacks a day fill his tummy.
- Talk with Pandu: two short chats where the child picks what to say and Pandu answers.
- Madal match: 60 seconds on the madal beat, tap the picture Pandu calls.
- Pandu waves from the "Next up!" stone, tilts his head after a wrong pick, and reacts when tapped.

**Family and routines**
- Send this to Hajuraama: a phrase postcard with the child's own voice (behind the grown-ups' check).
- "Today I learned" postcards, Family voices (grown-ups record words and cheers), home quests, survival fast-tracks.
- Morning chiya (2-minute review) and लोरी lullabies at bedtime.
- The diyo never goes out: a missed day only dims it, and a 30-second review lights it again.

**Festivals and games**
- Festival corner: Dashain tika, Tihar rangoli, Deusi-Bhailo, and a countdown to the next big festival.
- Riddle courtyard (28 riddles), room hunt ("find the…", with "त्यो त ___ हो!" on a wrong tap), guided first Bagh-chal.

**A calmer, clearer app**
- Stepping-stone path between lessons; finished chapters fold into gold medals; ⚙️ Settings sheet for sound and spelling.
- Bigger Nepali letters, stronger text contrast, twilight colours from 7:30 pm, dark tab bar with chapter Back/Top/Next.
- Bigger pictures and taps for Little learners.
- Words light up as they are spoken, a ring shows what is talking, 🐢 slow voice, syllable taps, tap-to-peek spelling.
- Gentle try-again for little learners, idle hints, drag-and-drop sentence tiles, chalk sparkle and duster on the slate.
- Pandu's room: sticker sounds and snap-in spots.
- New warm voice for the letters and the car-ride game.
- "Play next" button at the end of every lesson.

## "What's New" text for the App Store (copy and paste)

```
MEET PANDU, YOUR NEW BEST FRIEND
• Feed Pandu: spend your stars on sel roti, momo, chiya and more. आहा! मिठो छ!
• Talk with Pandu: little chats where you choose what to say
• Madal match: a 60-second word game on the madal beat

FOR THE WHOLE FAMILY
• Send to Hajuraama: turn a phrase into a postcard with your own voice
• Family voices: grown-ups record words and cheers
• Home quests, morning chiya reviews and लोरी lullabies at bedtime
• Your diyo never goes out: miss a day and a 30-second review lights it again

FESTIVALS AND GAMES
• Festival corner: Dashain tika, Tihar rangoli, Deusi-Bhailo and a countdown to the next big festival
• 28 riddles, a room treasure hunt and quick travel phrase tracks

EASIER TO USE
• A stepping-stone path, and Pandu shows where to tap next
• Bigger Nepali letters and clearer colours, with cosy twilight colours in the evening
• Words light up as they are spoken; tap 🐢 to hear them slowly
• A Play next button, gentle try-again and many small touches
```

## Step by step (on your Mac)

### Part A: make the build (about 20 minutes)

1. Open **Terminal** and go to the project folder:
   ```
   cd sajilo-nepali
   git pull
   npm install
   npx cap sync ios
   npx cap open ios
   ```
   `git pull` gets everything new, `npx cap sync ios` copies the website (with all the 1.3 features, voices and
   pictures) into the iPhone app, and the last line opens Xcode.
2. In Xcode, click **App** at the top of the left column, then the **General** tab. Check that it says
   **Version 1.3** and **Build 4**. (Already set; just look.)
3. At the top of the window, next to the play button, choose **Any iOS Device (arm64)**.
4. Menu **Product → Archive**. Wait until the Organizer window opens.
5. In Organizer, select the 1.3 (4) archive, click **Distribute App → App Store Connect → Upload**, and keep the default
   choices until it uploads.
6. Wait for the email "has completed processing" (usually 15–30 minutes).

### Part B: try it on your own iPhone and iPad first (important this time)

1.3 is the biggest update so far and uses the microphone and the share sheet more, so test these on a real device.

7. In App Store Connect, open **TestFlight**; build 1.3 (4) appears there. Install it with the TestFlight app.
   (Don't delete the app first: TestFlight keeps your 1.2 progress, and checking it survives is part of the test.)
8. Check these, in this order:
   - **Progress kept:** your stars and stickers from 1.2 are still there.
   - **Home:** the stepping-stone path, Pandu on the "Next up!" stone, ⚙️ Settings (sound, chimes, Aa spelling).
   - **A lesson:** tap a card and hear it; tap 🐢 for slow; on a sentence card the words light up as they are spoken;
     pick a wrong answer as a Little learner (gentle wobble, Pandu tilts his head); finish and tap **▶ Play next**.
   - **Microphone:** on a flashcard tap 🎤 **Try it**. The first time, iOS asks for the microphone: allow it. You should
     hear your own voice back.
   - **Postcard with voice:** on a Greetings card tap **💌 Send this to Hajuraama**, then **📤 Share postcard**
     and answer the grown-ups' question. The share sheet should offer WhatsApp / Messages with the picture (and the voice clip if you
     recorded one). If the share sheet doesn't open at all, tell Claude before submitting.
   - **Play drawer:** Feed Pandu (drag a snack to him), Talk with Pandu, Madal match, riddles, Pandu's room.
   - **Festival corner:** the rangoli picture, the countdown, Deusi-Bhailo.
   - **Evening:** after 7:30 pm the colours turn to twilight and stories stay easy to read.
   - **Family Pass:** with a sandbox account, locked items still ask for the pass, and Restore still works.
   - **Mute switch on:** the voice still plays.

### Part C: send 1.3 to Apple

9. In App Store Connect, open the app, and next to **iOS App** in the left column click **+** (or **Add Version**).
   Type **1.3**.
10. Paste the **What's New** text from above.
11. **Screenshots:** the 1.2 ones still work and are carried over. New 1.3 screenshots are optional but would show the
    new path, Feed Pandu and the festival corner: ask Claude to make a 1.3 set (same sizes as `screenshots-1.2/`).
12. **Description:** in `LISTING.md`, the NEW lines now mention 1.3 (Pandu friends, Send to Hajuraama, festival corner).
    Paste the updated description. Keywords and subtitle stay the same.
13. Scroll to **Build**, click **+**, and pick **1.3 (4)**.
14. In **App Review Information → Notes**, keep the same notes as 1.2, and add this line:
    `The microphone is only used for the child to hear themselves say a word, and for an optional voice clip on a postcard that a grown-up can share after the grown-ups' check. Nothing is uploaded by the app; recordings stay on the device unless a grown-up shares them.`
15. **App Privacy:** stays **Data Not Collected** (nothing new is sent to you or anyone else by the app).
16. Click **Save**, then **Add for Review**, then **Submit for Review**.

### Part D: when 1.3 is live on the App Store

17. Tell Claude "1.3 is live". Claude will then remove the 1.3 names from `FEATURES_NOT_IN_APP_YET` in one go, so
    sajilonepali.app shows the same 1.3 features as the app. The test site stays as it is (unlocked, its own progress,
    no App Store links), ready for the 1.4 features.
18. Optional: update the **Promotional text** (it can change any time without a review), for example:
    `नमस्ते! NEW: feed Pandu, chat with him, and send a voice postcard to Hajuraama. Picture lessons, folk tales and games in a warm Nepali voice. Start free with Chapter 1.`

## If something goes wrong

- **"No such module" or plugin errors in Xcode:** close Xcode, run `npm install` and `npx cap sync ios` again, reopen.
- **Upload says the build number was already used:** in Xcode, General tab, change **Build** to 5 and archive again.
- **Signing errors:** App → Signing & Capabilities → pick your Team again.
- **The microphone never asks or Try it says "Mic is off":** iPhone Settings → Sajilo Nepali → turn Microphone on.
- **A screenshot is rejected for its size:** medium display takes 1206 × 2622 or 1179 × 2556; 6.9" takes 1320 × 2868;
  iPad 13" takes 2064 × 2752.
