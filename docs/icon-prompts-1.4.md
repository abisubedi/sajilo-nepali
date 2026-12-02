# Interface icons for 1.4 (replace the emoji)

The app already uses these file names. Save each picture as `art/<file name>.png` (square, 1024 × 1024 is ideal),
then run `python3 scripts/build_images.py` (or send them to Claude). Each emoji switches to its picture
automatically, on the test site and in the 1.4 app build (feature `pic-icons`). An icon that isn't made yet keeps
showing its emoji, so they can be added a few at a time.

## Style line (start every prompt with this)

> Small app icon in the same style as the Sajilo Nepali pictures: soft watercolour children's-book illustration with a
> clean dark ink outline, warm Nepali colours (marigold orange, flag red and blue, leaf green, cream), one simple
> object, centred, filling most of the square, plain pure white background, no frame, no circle, no shadow, no text,
> no letters, readable at a tiny size.

Then add the line for the icon. Keep each icon to one object so it stays clear at 30 pixels.

## 1. Bottom tab bar and top bar (seen on every screen; make these first)

| File | Replaces | Add to the style line |
|---|---|---|
| `ic-learn` | 🗺️ Learn tab | A folded treasure map with a winding dotted path and a small red flag at the end. |
| `ic-play` | 🎪 Play tab | A small striped festival tent in red and cream with a tiny Nepali-flag pennant on top. |
| `ic-stickers` | 🏅 Stickers tab, Badges | A round gold medal with a red and blue ribbon and a small star in the middle. |
| `ic-grownups` | 👨‍👩‍👧 Grown-ups tab | A mother, a father and a small child standing close together, simple and friendly. |
| `ic-diyo` | 🪔 diyo days, relight | A small clay diyo oil lamp with a warm glowing flame. |
| `ic-star` | ⭐ stars | A plump golden star with a soft shine. |
| `ic-gear` | ⚙️ Settings, Device & app | A simple rounded settings cog in soft blue-grey. |
| `ic-garland` | 🌼 marigold garlands (streak savers) | A short loop of orange marigold flowers on a string. |

## 2. Today's tiles under Pandu's card

| File | Replaces | Add to the style line |
|---|---|---|
| `ic-mission` | 🗣️ Today's mission | A child's face in profile speaking, with a small round speech bubble. |
| `ic-feed` | 🍽️ Feed Pandu, dinner phrase | A small brass plate with a sel roti ring and two momos. |
| `ic-chiya` | ☕ Morning chiya | A small glass of milky Nepali chiya with a curl of steam. |
| `ic-hunt` | 🔎 Treasure hunt | A wooden-handled magnifying glass. |
| `ic-calendar` | 📅 Calendar | A tear-off wall calendar page with a small marigold in the corner, no numbers or letters. |
| `ic-lullaby` | 🎶 Tonight's lullaby | A sleepy crescent moon with two small music notes. |
| `ic-festival` | 🎉 A festival is here | A string of colourful festival bunting with a marigold. |
| `ic-postcard` | 📮 Today's postcard | A postcard with a heart-shaped stamp. |

## 3. Play drawer

| File | Replaces | Add to the style line |
|---|---|---|
| `ic-target` | 🎯 Game of the day | A red and white target with an arrow in the centre. |
| `ic-pandu-friends` | 🐼 With Pandu | The face of Pandu, the red panda with a small dhaka topi hat, smiling. |
| `ic-quick-games` | 🎮 Quick games | Two playing cards and a small wooden die. |
| `ic-together` | 👨‍👩‍👧 Play together | Two hands, one big and one small, holding each other. |
| `ic-explore` | 🔍 Explore & heritage | An old brass compass. |
| `ic-stories` | 📖 Stories, rhymes & sayings | An open storybook with a small moon and stars rising from the pages. |
| `ic-suitcase` | 🧳 Fast-tracks | A small travel suitcase with a mountain sticker on it. |

## 4. Stickers and Grown-ups

| File | Replaces | Add to the style line |
|---|---|---|
| `ic-room` | 🏡 Pandu's room | A cosy small Nepali house with a red roof and a lit window. |
| `ic-pictures` | 🖼️ My picture stickers | A small wooden picture frame showing a mountain. |
| `ic-voice` | 🎙️ Family & voice, warm voice | A vintage round microphone. |
| `ic-progress` | 📊 Progress | Three bars going up, with a small star above the tallest. |

## 5. Home: this week's phrases and rest stops

| File | Replaces | Add to the style line |
|---|---|---|
| `ic-namaste` | 🙏 नमस्ते, हजुरबुबा! | Two hands pressed together in namaste. |
| `ic-gift` | 🎁 धन्यवाद! | A small wrapped gift with a red ribbon. |
| `ic-family-tree` | 🌳 Family tree rest stop | A round green tree with little round family faces among the leaves. |
| `ic-rhymes` | 🎶 Rhymes rest stop | Three bouncing music notes with a tiny star. |
| `ic-sayings` | 🐸 Sayings comic break | A cheerful frog sitting on a speech bubble. |

## 6. Car ride

| File | Replaces | Add to the style line |
|---|---|---|
| `ic-listen` | 👂 Listen | An ear with three small sound waves. |
| `ic-shout` | 📣 Shout it in Nepali | A small red megaphone. |
| `ic-check` | ✅ Check | A green tick inside a round badge. |

## 7. Welcome page trust list

| File | Replaces | Add to the style line |
|---|---|---|
| `ic-adfree` | 🛡️ 100% ad-free | A friendly blue shield with a small star. |
| `ic-private` | 🔒 No tracking | A small golden padlock. |
| `ic-heart` | ❤️ The Grandparent Bridge | A red heart with a tiny grandmother and grandfather inside it. |
| `ic-offline` | 📶 Works offline | A small paper aeroplane flying over a soft cloud. |

(The 🎙️ "Warm Nepali voice" item uses `ic-voice` from section 4.)

## 8. Festivals (countdown chip, Coming up list, calendar)

| File | Replaces | Add to the style line |
|---|---|---|
| `ic-fest-dashain` | 🔴 Dashain | A red tika mark on a small brass plate with a sprig of green jamara. |
| `ic-fest-tihar` | 🪔 Tihar | A marigold garland around a glowing diyo. |
| `ic-fest-holi` | 🎨 Holi | Three little bowls of bright colour powder with a puff of colour. |
| `ic-fest-teej` | 💃 Teej | Red glass bangles with a small hand painted with mehendi. |
| `ic-fest-chhath` | 🌅 Chhath | The sun rising over water with a small bamboo basket of offerings. |
| `ic-fest-nepali-new-year` | 🎉 Nepali New Year | A red rhododendron (लालीगुराँस) flower with a little sparkle. |
| `ic-fest-tamu-lhosar` | 🥁 Tamu Lhosar | A small festive drum with colourful Gurung-style cloth. |
| `ic-fest-sonam-lhosar` | 🐉 Sonam Lhosar | A damphu frame drum with peacock-feather decoration. |
| `ic-fest-maghe-sankranti` | 🍠 Maghe Sankranti | A sweet potato beside sesame laddus and a piece of chaku. |
| `ic-fest-maha-shivaratri` | 🔱 Maha Shivaratri | A trishul with a small damaru drum tied to it. |
| `ic-fest-buddha-jayanti` | 🪷 Buddha Jayanti | A pink lotus with a small butter lamp. |
| `ic-fest-janai-purnima` | 🧵 Janai Purnima | A loop of yellow sacred thread (janai) with a small knot. |

## Emoji that stay as they are

- Word and lesson cards: every one already has its own picture (the emoji in the lesson data is only a fallback).
- Numbers and days of the week show the digit or day label on purpose.
- Small marks inside sentences and buttons (✓, ★, ▶, →, ✕) and emoji inside text, like "🎉 स्याबास!".
