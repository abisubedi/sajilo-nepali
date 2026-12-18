# Reel templates (Sajilo Nepali shorts)

Source files for the animated 1080×1920 reels. No frames, videos or voice clips are kept here.
Each folder is one format:

| Folder | Format | Example reel |
|---|---|---|
| `sage/` | Sage background, speech bubble + green "You say 🌿" card, top meter | Reel 38 हुँदैन (also 39–41, 43, 44) |
| `notebook/` | Blue border, spiral notepad, polaroid picture, quiz card at the end. Driven by a JSON file | Reel 44 छ (NOTEBOOK version) |
| `night/` | Navy night sky, prayer flags, glowing yellow Devanagari, word-chip row | Reel 50 Momo |
| `goli/` | "Nepali is easy, right?" Q&A: Pandu asks, Hajurbaa answers with a madal hit, tongue-twister ending | Reel 45 गोली |
| `quiz/` | English → Nepali quiz: think bar 3-2-1, unlock slots, boss level | Reel 09 Birds and Bugs |

## How a reel is made
(The scripts are `.cjs` because `video/` uses ES modules. If `playwright` is not found, put `NODE_PATH=$(npm root -g)` in front of `node`.)

Each page has a `window.render(t)` function that draws the frame at time `t` (seconds) and sets `window.TIMING`.

1. **Link the app's assets** next to the page:
   ```bash
   ln -s ../../../public/img img; ln -s ../../../public/fonts fonts; ln -s ../../../art art
   ```
2. **Add the voice clips** the page expects, in the folder and with the names used in its mix script (for example `v4/` or `vc/`).
   They are ElevenLabs voice VfsxF66VGZk4V1ei06Bi on model eleven_v4, one take each, with no inline tags.
   Also add the sound effects (pop/ding/whoosh…; see "Sound effects" below).
3. **Check a few frames:**
   ```bash
   NODE_PATH=$(npm root -g) node render.cjs preview "[1.0,5.0,12.0]"
   ```
   This writes `prev-<t>.jpg` files and `timing.json`.
4. **Render every frame at 30 fps:**
   ```bash
   node render.cjs full
   ```
   This writes `frames/f0000.jpg` onwards. It needs Playwright with Chromium.
   The notebook version is `node render_np.cjs chha.json full`, which writes to `frames-<id>/`.
5. **Mix the audio:**
   ```bash
   python3 mix.py
   ```
   The notebook uses `mix_np.py chha.json` and the night look uses `mix2.py`.
   This writes `audio.wav` (or `<id>.wav`): each clip placed with `adelay`, the music ducked under the voice with `sidechaincompress`, loudness normalised to -14 LUFS.
6. **Encode:**
   ```bash
   ffmpeg -framerate 30 -i frames/f%04d.jpg -i audio.wav -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "Sajilo Nepali - Reel NN - <title> - FINAL.mp4"
   ```
7. **Make the cover:** copy a clear frame to `cover.jpg`.
8. **Write `captions.md`:** see `docs/SOCIAL.md`.

## Sound effects
They are synthesized with ffmpeg, for example:
```bash
ffmpeg -f lavfi -i "sine=f=660:d=0.12" -af "afade=t=out:st=0.01:d=0.11,volume=0.35" pop.wav
```
`goli/` includes the madal hits (`dhin.wav`, `ta.wav`) and a 112 BPM `groove.wav`.
`notebook/music.mp3` is the instrumental acoustic-guitar bed (ElevenLabs music, no lyrics).

## Notes
- **Fonts:** Baloo 2 and Nunito from `public/fonts/fonts.css`.
- **Pictures:** `public/img/*.webp` and `art/cast-*.jpg`.
- **Rejected:** rap sections, fast story slides of about 0.9 s, spoken voice on end cards, AI-generated video.
- **Where finished videos go:** only to `~/Downloads/Sajilo Nepali` on the owner's Mac (CLAUDE.md), never into this repo.
