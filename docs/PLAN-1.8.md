# App 1.8: plan (draft, 28 Dec 2026)

1.8 comes after 1.7 is live on both stores, and goes to the App Store and Google Play together, on the same day. Every 1.8 feature is gated with `featureOn("<name>-18")` and listed
under "New app features for 1.8" in `FEATURES_NOT_IN_APP_YET` (`public/index.html`), so sajilonepali.app only gets it
once 1.8 is live.

## Moved into 1.7

- **`fest-greet-17`: Festival greetings** (first built for 1.8; the owner moved it into 1.7 on 28 Dec 2026). In the festival corner, from 10 days before a festival until it ends: the
  greeting to say to family (🔊, with how to say it and the English) and three words that go with the festival.
  All 12 big festivals: Tamu and Sonam Lhosar (ल्होसारको शुभकामना!), Maghe Sankranti, Maha Shivaratri, Holi, Nepali
  New Year, Buddha Jayanti, Janai Purnima, Teej, Dashain (विजया दशमीको शुभकामना!), Tihar (शुभ दीपावली!) and Chhath.
  Content: `FEST_GREET` in `public/index.html`; 20 new recordings in `public/audio-18.js` (Abi's warm voice),
  the other words reuse the app's existing clips. **Native-speaker check wanted** for the greetings and the words
  तिलको लड्डु, चाकु, क्वाँटी, मेहन्दी.

## Ideas, ready to build (owner to choose)

1. **🎧 Audio stories in the app.** The Spotify episodes (Story 03 Tiku, Story 04 The Clever Rabbit and the Lion,
   and Stories 01–02) as "Listen like a radio story" on each story's first page and in the Play Room's Stories shelf:
   a car- and bedtime-friendly way to hear a whole story with voices and sounds. No new pictures needed; about
   3 MB per episode in the app.
2. **More festival activities**, like the Dashain tika and Tihar rangoli ones: a Lhosar dance-and-drum game, Maghe
   Sankranti "feed the family" (tilko laddu, ghee, chaku), Holi colour mixing. Needs 3–6 new pictures each (prompts
   can be written in the app's style).
3. **A new chapter**, e.g. "At Hajurba and Hajuraama's" (visiting grandparents: greetings, respect words, food,
   stories, saying goodbye) or "Out and about" (shop, bus, park, doctor). About 6 lessons, 40 words, pictures and
   recordings.
4. **Story 05+** as both an app story and a Spotify episode (the kite, the jackal, the monkey and the crocodile, the
   mouse and the lion, the crow, the two cats are already in the app as picture stories).
5. **Widget, part 2:** a lock-screen / small round widget with just the Nepali word, and tapping the word opens it in
   the app with its sound.
