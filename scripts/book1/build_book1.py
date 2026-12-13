"""Book 1, "First Steps with Pandu": builds the KDP / IngramSpark interior and cover PDFs from public/book1.json and art/.

    python3 scripts/book1/build_book1.py [output folder]      (needs Pillow and qrcode: pip install pillow qrcode; and Google Chrome)

Print spec: 8.5 x 8.5 in square, premium colour, with bleed. Interior pages are 8.625 x 8.75 in (0.125 in bleed on the top,
bottom and outside edge, none on the spine side), 26 pages. The cover is one wrap-around PDF: bleed + back + spine + front + bleed.
Pictures come from art/ (1024 px: enough for screen, soft in print; upscale to about 2,700 px before ordering proofs).
"""
import html, json, pathlib, subprocess, sys
from PIL import Image, ImageDraw
import qrcode, qrcode.image.svg

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "dist" / "book1"
PREP = OUT / "prep"; PREP.mkdir(parents=True, exist_ok=True)
B = json.loads((ROOT / "public/book1.json").read_text())
FONTS = (ROOT / "public/fonts").as_uri()
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
SAND, INK, ACC, SOFT = "#EDE4D6", "#2E2620", "#a4522c", "#6d6157"
SITE = "https://sajilonepali.app"
QR = {"book": SITE + "/book1", "lesson": SITE + "/?lesson=greet", "unlock": SITE + "/book1#unlock",
      "ios": "https://apps.apple.com/us/app/sajilo-nepali/id6834950092", "android": "https://play.google.com/store/apps/details?id=app.sajilonepali"}
e = html.escape

def disc(name):
    """Cut the round storybook picture out of its light frame, so it sits on the sand page with no white edge."""
    out = PREP / f"{name}.png"
    if out.exists(): return out.as_uri()
    im = Image.open(ROOT / "art" / f"{name}.jpg").convert("RGB"); w, h = im.size; cx, cy = w / 2, h / 2; px = im.load()
    import math
    radii = []
    for k in range(72):
        a = 2 * math.pi * k / 72
        for r in range(int(min(w, h) / 2) - 2, 0, -1):
            x, y = int(cx + r * math.cos(a)), int(cy + r * math.sin(a))
            if sum(px[x, y]) < 600: radii.append(r); break
    radii.sort(); r = radii[len(radii) // 4] - 1
    big = 4; m = Image.new("L", (w * big, h * big), 0)
    ImageDraw.Draw(m).ellipse(((cx - r) * big, (cy - r) * big, (cx + r) * big, (cy + r) * big), fill=255)
    im = im.convert("RGBA"); im.putalpha(m.resize((w, h), Image.LANCZOS))
    im.crop((int(cx - r), int(cy - r), int(cx + r), int(cy + r))).save(out); return out.as_uri()

def qr(key, size="1.15in"):
    out = PREP / f"qr-{key}.svg"
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=2, image_factory=qrcode.image.svg.SvgPathFillImage)
    q.add_data(QR[key]); q.make(fit=True); q.make_image().save(out)
    return f'<img class="qr" style="width:{size};height:{size}" src="{out.as_uri()}" alt="">'

def line(l, cls=""):
    dg = f'<span class="dg">{e(l["digit"])}</span>' if l.get("digit") else ""
    return f'<div class="ln {cls}"><p class="ne">{dg}{e(l["ne"])}</p><p class="rom">{e(l["rom"])}</p><p class="en">{e(l["en"])}</p></div>'

pages = []
def page(body, cls=""): pages.append((cls, body))

# 1 · title
page(f'''<div class="col center gap">
  <img class="disc" style="width:4.3in;height:4.3in" src="{disc("pandu-wave")}">
  <h1 class="ne t1">{e(B["title"]["ne"])}</h1><h1 class="t2">{e(B["title"]["en"])}</h1>
  <p class="sub">{e(B["subtitle"])} in Nepali and English</p><p class="by">Abi Subedi</p></div>''')
# 2 · grown-ups + copyright
page(f'''<div class="col gap small">
  <h2>For grown-ups</h2>
  <p>You don't need to speak Nepali to read this book. Every page has three lines:</p>
  <ol><li><b>Nepali</b> in big letters, to point at while you read.</li>
  <li><b>How to say it</b>, in English letters. <i>aa</i> is a long a, as in “father.”</li>
  <li><b>English</b>, so everyone knows what it means.</li></ol>
  <p><b>For ages 2 to 10.</b> Little ones point, listen and repeat. Older children can read the middle line on their own, trace the letters and count to दस.</p>
  <div class="row qrrow">{qr("book", "1.35in")}<p><b>Scan to hear every page</b> read aloud by a Nepali speaker, trace the letters and count with Pandu.<br><span class="url">sajilonepali.app/book1</span></p></div>
  <div class="legal"><p><b>{e(B["title"]["en"])}</b> · {e(B["title"]["ne"])}</p>
  <p>Text © 2026 Abi Subedi. Illustrations from the Sajilo Nepali app. All rights reserved. No part of this book may be copied without permission, except short quotes in reviews.</p>
  <p>ISBN: <span class="todo">[add ISBN]</span> · First edition</p></div></div>''')
# 3–23 · the word pages and the bedtime story (18–23), from book1.json
def content(p):
    kicker = "Story · कथा · " + e(p["ne"]) if p.get("story") else e(p["en"])
    if p.get("letters"):   # two letters on one page, each with its picture, word and tracing boxes
        def half(l):
            boxes = "".join(f'<span class="tb sm{" first" if i == 0 else ""}">{e(l["letter"])}</span>' for i in range(3))
            return f'''<div class="lhalf"><div class="row center" style="gap:0.2in"><div class="bigletter sm"><span class="ne">{e(l["letter"])}</span><small>{e(l["letterRom"])}</small></div>
              <img class="disc" style="width:1.75in;height:1.75in" src="{disc(l["art"])}"></div>{line(l, "card")}<div class="tbs">{boxes}</div></div>'''
        page(f'''<div class="col center gap"><p class="kicker">{kicker}</p><p class="hint">Trace each letter with your finger:</p>
          <div class="row center" style="gap:0.45in;align-items:flex-start">{"".join(half(l) for l in p["lines"])}</div>
          {f'<p class="note">{e(p["note"])}</p>' if p.get("note") else ""}</div>''')
    elif p.get("letter"):
        boxes = "".join(f'<span class="tb{" first" if i == 0 else ""}">{e(p["letter"])}</span>' for i in range(4))
        page(f'''<div class="col center gap"><p class="kicker">{kicker}</p>
          <div class="row center" style="gap:0.35in"><div class="bigletter"><span class="ne">{e(p["letter"])}</span><small>{e(p["letterRom"])}</small></div>
          <img class="disc" style="width:3.1in;height:3.1in" src="{disc(p["art"])}"></div>
          {line(p["lines"][0], "lg")}<p class="hint">Trace it with your finger:</p><div class="tbs">{boxes}</div>
          {f'<p class="note">{e(p["note"])}</p>' if p.get("note") else ""}</div>''')
    elif p.get("count"):
        rows = "".join(f'''<div class="crow">{line(l, "cnt")}<div class="flowers">{"".join(f'<img src="{disc("w-flower")}">' for _ in range(n))}</div></div>'''
                       for l, n in zip(p["lines"], p["count"]))
        page(f'''<div class="col gap counting"><p class="kicker">{kicker}</p>{rows}{f'<p class="note">{e(p["note"])}</p>' if p.get("note") else ""}</div>''')
    elif any(l.get("art") for l in p["lines"]):   # picture cards: each word with its own picture (2 side by side, or 4 in a 2 x 2 grid)
        withart = [l for l in p["lines"] if l.get("art")]; four = len(withart) > 2; size = ("1.75in" if len(withart) < len(p["lines"]) else "1.85in") if four else "2.9in"
        cells = "".join(f'<div class="person"><img class="disc" style="width:{size};height:{size}" src="{disc(l["art"])}">{line(l, "card")}</div>' for l in withart)
        head = "".join(line(l, "card head") for l in p["lines"] if not l.get("art"))
        page(f'''<div class="col center gap"><p class="kicker">{kicker}</p>{head}<div class="{"grid4" if four else "row center"}" style="gap:{"0.32in 0.7in" if four else "0.55in"};align-items:flex-start;margin-top:0.06in">{cells}</div>
          {f'<p class="note">{e(p["note"])}</p>' if p.get("note") else ""}</div>''')
    else:
        n = len(p["lines"]); size = "4.6in" if n == 1 else ("3.4in" if p.get("note") else "3.9in") if n == 2 else "3.4in"
        if n == 1 and p.get("say"): size = "4.0in" if p.get("find") else "4.2in"   # story pages: room for the story line and the Find hint
        say = f'<p class="say">{e(p["say"])}</p>' if p.get("say") else ""
        page(f'''<div class="col center gap"><p class="kicker">{kicker}</p>{say}
          <img class="disc" style="width:{size};height:{size}" src="{disc(p["art"])}">
          <div class="lines n{n}">{"".join(line(l, "lg" if n == 1 else "") for l in p["lines"])}</div>
          {f'<p class="find">👆 {e(p["find"])}</p>' if p.get("find") else ""}
          {f'<p class="note">{e(p["note"])}</p>' if p.get("note") else ""}</div>''')
def play_and_bonus():   # one page: the free lesson, then the book friends' bonus
  page(f'''<div class="col center gap2">
  <div class="panel"><p class="kicker">Keep playing · खेलौँ!</p><h2 class="mid">Practise with Pandu in the app</h2>
  <div class="row qrrow">{qr("lesson", "1.2in")}<p class="body left">Chapter 1 of Sajilo Nepali is free: the greetings and family words from this book, with games and the same Nepali voice. <b>Scan to start the free Greetings lesson.</b><br><span class="url">sajilonepali.app</span></p></div></div>
  <div class="panel"><p class="kicker">Book friends' bonus · उपहार</p><h2 class="mid">Unlock your bonus pages</h2>
  <p class="body">Printable tracing sheets and a “Book Friend” certificate, free for readers of this book.</p>
  <div class="row qrrow">{qr("unlock", "1.2in")}<div class="col" style="gap:0.1in;height:auto"><div class="codebox"><small>Your book code</small><b>{e(B["code"])}</b></div>
  <p class="body left"><b>Pandu's question:</b> {e(B["check"]["q"])}<br>Scan, or go to <span class="url">sajilonepali.app/book1</span></p></div></div></div></div>''')
for p in B["pages"]: content(p)
# 24 · The End, a quiet page straight after the story
page(f'''<div class="col center gap"><p class="kicker">The End · समाप्त</p><img class="disc" style="width:4.4in;height:4.4in" src="{disc("w-good-night")}">
  {line({"ne": "शुभ रात्रि!", "rom": "shubha raatri!", "en": "Good night!"}, "lg")}<p class="find">👆 Can you find the moon and the stars?</p></div>''')
play_and_bonus()   # 25
# 26 · about Sajilo Nepali
page(f'''<div class="col center gap"><img class="disc" style="width:2.6in;height:2.6in" src="{disc("pandu-wave")}">
  <p class="kicker">About Sajilo Nepali</p><div class="about"><p>Abi Subedi made the Sajilo Nepali app so children far from Nepal can hear, say and love Nepali words, in a real Nepali voice.</p>
  <p class="pillars">No ads. No tracking. Made for families.</p></div>
  <div class="row center stores"><div class="store">{qr("ios", "1.05in")}<small>App Store</small></div><div class="store">{qr("android", "1.05in")}<small>Google Play</small></div></div>
  <p class="meta">sajilonepali.app</p></div>''')
assert len(pages) == 26, len(pages)
assert [str(i) for i in range(3, 24)] == [x["p"] for x in B["pages"]], "book1.json page numbers don't match the printed order"

FONT_CSS = f"""
@font-face {{ font-family: 'Baloo 2'; font-weight: 500 800; src: url({FONTS}/baloo2-devanagari-e3e5fc.woff2) format('woff2'); unicode-range: U+0900-097F, U+1CD0-1CFF, U+200C-200D, U+25CC, U+A8E0-A8FF; }}
@font-face {{ font-family: 'Baloo 2'; font-weight: 500 800; src: url({FONTS}/baloo2-latin-983902.woff2) format('woff2'); }}
@font-face {{ font-family: 'Nunito'; font-weight: 400 900; src: url({FONTS}/nunito-latin-57f464.woff2) format('woff2'); }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ font-family: 'Nunito', sans-serif; color: {INK}; }}
.ne {{ font-family: 'Baloo 2', sans-serif; font-weight: 700; }}
.todo {{ background: #ffe08a; padding: 0 4px; }}
"""
css = FONT_CSS + f"""
@page {{ size: 8.625in 8.75in; margin: 0; }}
.page {{ width: 8.625in; height: 8.75in; position: relative; overflow: hidden; background: {SAND}; page-break-after: always; }}
/* the safe area: 0.5 in inside the trim, 0.75 in on the spine side */
.page.right .safe {{ position: absolute; top: 0.625in; bottom: 0.625in; left: 0.75in; right: 0.625in; }}
.page.left .safe {{ position: absolute; top: 0.625in; bottom: 0.625in; left: 0.625in; right: 0.75in; }}
.col {{ display: flex; flex-direction: column; height: 100%; }} .center {{ align-items: center; justify-content: center; text-align: center; }}
.row {{ display: flex; align-items: center; }} .row.center {{ justify-content: center; }} .gap {{ gap: 0.14in; }}
.disc {{ display: block; object-fit: contain; }}
.t1 {{ font-size: 46pt; line-height: 1.1; }} .t2 {{ font-size: 34pt; font-weight: 900; line-height: 1.1; }}
.sub {{ font-size: 15pt; font-weight: 700; color: {SOFT}; }} .by {{ font-size: 15pt; font-weight: 900; margin-top: 0.1in; }}
h2 {{ font-size: 24pt; font-weight: 900; }} h2.mid {{ font-size: 22pt; }}
.small p, .small li {{ font-size: 13pt; line-height: 1.5; }} .small ol {{ padding-left: 0.3in; display: flex; flex-direction: column; gap: 0.06in; }}
.qrrow {{ gap: 0.25in; margin-top: 0.1in; }} .qr {{ background: #fff; border-radius: 0.08in; flex: none; }}
.url {{ font-weight: 800; color: {ACC}; }}
.legal {{ margin-top: auto; }} .legal p {{ font-size: 10pt; line-height: 1.45; color: {SOFT}; margin-top: 0.05in; }}
.kicker {{ font-size: 13pt; font-weight: 900; letter-spacing: .08em; text-transform: uppercase; color: {ACC}; }}
.ln .ne {{ font-size: 34pt; line-height: 1.2; }} .ln .rom {{ font-size: 15pt; font-style: italic; color: {SOFT}; }} .ln .en {{ font-size: 18pt; font-weight: 800; }}
.ln.lg .ne {{ font-size: 46pt; }} .ln.lg .rom {{ font-size: 17pt; }} .ln.lg .en {{ font-size: 21pt; }}
.ln.sm .ne {{ font-size: 32pt; }} .ln.card .ne {{ font-size: 30pt; line-height: 1.15; }} .ln.card .rom {{ font-size: 14pt; }} .ln.card .en {{ font-size: 16pt; }} .person .ln {{ display: flex; flex-direction: column; gap: 0.02in; }}
.gn {{ font-size: 30pt; margin-top: 0.1in; }} .find {{ font-size: 14pt; font-weight: 800; color: {ACC}; margin-top: 0.04in; }} .gn-en {{ margin-top: -0.06in; }}
.grid4 {{ display: grid; grid-template-columns: 1fr 1fr; justify-items: center; }} .pillars {{ font-weight: 900; font-size: 14pt !important; margin-top: 0.08in; color: {ACC}; }} .ln.head {{ display: flex; align-items: baseline; gap: 0.18in; }} .ln.head .ne {{ font-size: 30pt; }}
.lines {{ display: flex; flex-direction: column; gap: 0.1in; }} .lines.n3 {{ flex-direction: row; gap: 0.22in; margin-top: 0.1in; }} .lines.n3 .ln {{ background: #f6efe2; border-radius: 0.2in; padding: 0.14in 0.22in; min-width: 1.6in; }} .lines.n3 .ne {{ font-size: 32pt; }} .lines.n3 .en {{ font-size: 14pt; max-width: 2.2in; }}
.note {{ font-size: 12.5pt; color: {SOFT}; font-weight: 700; max-width: 6in; }}
.say {{ font-size: 16pt; font-style: italic; color: {SOFT}; max-width: 6.2in; }}
.person {{ display: flex; flex-direction: column; align-items: center; gap: 0.16in; }}
.bigletter {{ display: flex; flex-direction: column; align-items: center; line-height: 1; }} .bigletter .ne {{ font-size: 170pt; line-height: 1.05; }} .bigletter small {{ font-size: 22pt; font-weight: 800; color: {SOFT}; }}
.gap2 {{ gap: 0.3in; }} .panel {{ background: #f6efe2; border-radius: 0.24in; padding: 0.25in 0.35in; width: 100%; display: flex; flex-direction: column; align-items: center; gap: 0.08in; }} .panel .qrrow {{ margin-top: 0.04in; }} .panel .body {{ font-size: 13.5pt; }} .panel .codebox b {{ font-size: 26pt; }}
.lhalf {{ display: flex; flex-direction: column; align-items: center; gap: 0.16in; }} .bigletter.sm .ne {{ font-size: 110pt; }} .bigletter.sm small {{ font-size: 18pt; }}
.tb.sm {{ width: 0.95in; height: 0.95in; font-size: 52pt; -webkit-text-stroke-width: 2.5px; }} .lhalf .tbs {{ gap: 0.12in; }}
.hint {{ font-size: 13pt; font-weight: 800; color: {SOFT}; margin-top: 0.05in; }}
.tbs {{ display: flex; gap: 0.18in; }} .tb {{ width: 1.25in; height: 1.25in; border: 2px dashed #b9a98f; border-radius: 0.14in; display: grid; place-items: center;
  font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 70pt; line-height: 1; color: #f6efe2; -webkit-text-stroke: 3px #9b8c76; paint-order: stroke fill; background: #f6efe2; }}
.tb.first {{ color: #d9ccb6; -webkit-text-stroke: 0; }}
.counting {{ justify-content: space-evenly; }} .crow {{ display: flex; align-items: center; gap: 0.35in; background: #f6efe2; border-radius: 0.24in; padding: 0.22in 0.35in; }}
.crow .ln {{ width: 2.6in; text-align: left; }} .ln.cnt .ne {{ font-size: 36pt; }} .ln .dg {{ color: {ACC}; margin-right: 0.15in; }}
.counting {{ justify-content: center; gap: 0.12in; }} .flowers {{ display: grid; grid-template-columns: repeat(5, 0.46in); gap: 0.05in 0.1in; flex: 1; justify-content: end; }} .crow {{ width: 100%; padding: 0.1in 0.35in; }} .crow .ln {{ flex: none; width: 3.4in; }} .flowers img {{ width: 0.46in; height: 0.46in; }}
.crow .ln {{ display: flex; align-items: baseline; gap: 0.16in; }} .crow .ln .ne {{ font-size: 30pt; }} .crow .ln .rom {{ font-size: 13pt; }} .crow .ln .en {{ font-size: 14pt; }}
.body {{ font-size: 15pt; line-height: 1.45; max-width: 6.2in; }} .body.left {{ text-align: left; }}
.codebox {{ border: 3px dashed {ACC}; border-radius: 0.2in; padding: 0.16in 0.5in; background: #fff8ef; display: flex; flex-direction: column; align-items: center; }}
.codebox small {{ font-size: 12pt; font-weight: 800; color: {SOFT}; }} .codebox b {{ font-size: 34pt; letter-spacing: .04em; font-weight: 900; }}
.end {{ font-size: 20pt; font-weight: 800; }} .about {{ max-width: 6in; }} .about h3 {{ font-size: 15pt; }} .about p {{ font-size: 12.5pt; line-height: 1.45; }}
.stores {{ gap: 0.5in; }} .store {{ display: flex; flex-direction: column; align-items: center; gap: 0.04in; }} .store small {{ font-size: 11pt; font-weight: 800; }}
.folio {{ position: absolute; bottom: 0.42in; font-size: 12pt; font-weight: 800; color: {SOFT}; }}
.page.right .folio {{ right: 0.6in; }} .page.left .folio {{ left: 0.6in; }}
.meta {{ font-size: 11.5pt; line-height: 1.5; font-weight: 800; color: {SOFT}; }}
"""
body = "".join(f'<section class="page {"right" if i % 2 else "left"} {cls}"><div class="safe">{b}</div>{f'<span class="folio">{i}</span>' if 3 <= i <= len(pages) - 1 else ""}</section>' for i, (cls, b) in enumerate(pages, 1))
(OUT / "interior.html").write_text(f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{body}</body></html>')

# cover: bleed 0.125 + back 8.5 + spine + front 8.5 + bleed 0.125, 8.75 tall; spine = pages x 0.002347 in (premium colour)
spine = round(len(pages) * 0.002347, 4); W = round(0.25 + 17 + spine, 4)
cover_css = FONT_CSS + f"""
@page {{ size: {W}in 8.75in; margin: 0; }}
.cover {{ width: {W}in; height: 8.75in; position: relative; overflow: hidden; background: {SAND}; }}
.back {{ position: absolute; left: 0.125in; top: 0.125in; width: 8.5in; height: 8.5in; padding: 0.75in 0.8in; display: flex; flex-direction: column; gap: 0.2in; }}
.back p {{ font-size: 15pt; line-height: 1.5; }} .back .big {{ font-size: 30pt; line-height: 1.2; }}
.back .meta {{ font-size: 12pt; color: {SOFT}; font-weight: 800; }} .qrrow {{ display: flex; align-items: center; gap: 0.25in; }} .qr {{ background: #fff; border-radius: 0.08in; }}
.spine {{ position: absolute; left: {0.125 + 8.5}in; top: 0; width: {spine}in; height: 8.75in; background: {SAND}; }}
.front {{ position: absolute; left: {0.125 + 8.5 + spine}in; top: 0.125in; width: 8.5in; height: 8.5in; display: flex; flex-direction: column; align-items: center; padding-top: 0.55in; text-align: center; }}
.front .ne {{ font-size: 50pt; line-height: 1.1; }} .front h1 {{ font-size: 36pt; font-weight: 900; }} .front .sub {{ font-size: 15pt; color: {SOFT}; font-weight: 800; margin-top: 0.04in; }}
.frontart {{ position: absolute; left: {0.125 + 8.5 + spine}in; top: 0; width: 8.625in; height: 8.75in; object-fit: cover; object-position: 50% 50%; }} .front .by {{ position: absolute; bottom: 0.45in; font-size: 15pt; font-weight: 900; }}
"""
cover = f"""<div class="cover"><div class="back">
  <p class="ne big">नमस्ते! I'm Pandu.</p>
  <p>Say hello, meet the family, name your eyes and nose, trace your first letters, count to ten and light the evening diyo with Pandu the red panda.</p>
  <p><b>Nepali, how to say it, and English</b> on every page. You don't need to speak Nepali to share it.</p>
  <div class="qrrow">{qr("book", "1.2in")}<p><b>Scan to hear every page read aloud.</b></p></div>
  <p class="meta">Ages 2–10 · Bilingual Nepali–English · sajilonepali.app</p></div>
  <div class="spine"></div>
  <img class="frontart" src="{(pathlib.Path(__file__).parent / "cover-front.jpg").as_uri()}" alt=""></div>"""
(OUT / "cover.html").write_text(f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{cover_css}</style></head><body>{cover}</body></html>')

for name, pdf in (("interior", "First Steps with Pandu - interior DRAFT.pdf"), ("cover", "First Steps with Pandu - cover DRAFT.pdf")):
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=10000",
                    f"--print-to-pdf={OUT / pdf}", (OUT / f"{name}.html").as_uri()], check=True, capture_output=True)
print("pages", len(pages), "| cover", W, "x 8.75 in, spine", spine, "in |", OUT)
