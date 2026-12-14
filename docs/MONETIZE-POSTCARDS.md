# Making money from keepsake postcards

The free postcard is the growth engine: every card a child sends to Hajuraama carries "Sajilo Nepali · sajilonepali.app" into
a family group chat. So keep the basic card free and make money around it, in this order.

## 1. Premium frames in the Family Pass (built in 1.6, no setup)

- Marigold is free. Tihar lights, Dashain kites and Birthday frames need the Family Pass (the subscription you already sell,
  $1.99 a month / $14.99 a year). Tapping a locked frame in the app opens the Family Pass screen (behind the grown-ups' check).
- Why it works: grandparent cards peak around festivals, exactly when families are most willing to subscribe.
- **Keep it fresh: one new frame before each big date.** Each is a small code change I can make (a few drawn elements, or a
  painted border you generate):
  - Dashain (Sept/Oct) and Tihar (Oct/Nov)
  - Nepali New Year (mid-April)
  - Aama ko mukh herne din (Mother's Day, Apr/May) and Buwa ko mukh herne din (Father's Day, Aug/Sept)
  - Teej (Aug/Sept), Holi (Mar), Christmas and the new year (Dec/Jan)
  - Grandparents' Day
- Store rules: frames are digital content, so in the apps they must be sold through the App Store / Google Play subscription
  (which they are). Nothing extra to approve.
- What you do: nothing now. Before each festival, tell Claude "add a <festival> postcard frame" about 3 weeks ahead, and
  mention it in that month's social posts and in the App Store "What's New".

## 2. Printable postcard packs (quick win, about a weekend)

Sell ready-to-print PDF cards with the app's art, outside the app:

- **What's in a pack:** a "Dashain & Tihar greeting cards" pack, a "first words postcards" pack (10 words, Nepali / how to
  say it / English), and a "fill in your child's name" birthday card.
- **Where:** Etsy (where people search for "Nepali greeting card"), or Gumroad / Lemon Squeezy (a simple checkout you can
  link from sajilonepali.app).
- **Price:** a small one-off price per pack. Check what similar printable packs sell for on Etsy.
- **What you do:**
  1. Open an Etsy shop (or a Gumroad account).
  2. Ask Claude for the print-ready PDFs; it can lay them out from the app's pictures (A5 / 5×7 in, with bleed).
  3. Upload them with photos of a printed card.
  4. Add a "Printable cards" link on the website footer (website only, never in the kids' app).
- The app's art is your own, so you can sell it. Mention that the illustrations are AI-assisted if the marketplace asks.

## 3. Printed and mailed postcards (later, after Android is public)

"💌 Mail this card to Hajuraama": the family pays, a print company prints the exact keepsake card and posts it to Nepal, the
UK, the US or Australia. This is the most loved option for grandparents who don't use phones much. It needs more setup.

- **How it would work:**
  1. The grown-up taps "Mail it" (behind the grown-ups' check).
  2. A web checkout opens on sajilonepali.app, with the address form and the payment (Stripe).
  3. Our small server (a Cloudflare Worker, where the site already runs) sends the card picture to a print-on-demand
     company's API, which prints and mails it.
- **Print companies that offer postcard / greeting-card printing through an API:**
  - Prodigi: UK-based, prints and ships worldwide.
  - Gelato: a global network of local printers.
  - Lob: mostly for US addresses.
  - Compare current prices, postage to Nepal and delivery times before choosing.
- **Price:** comfortably above printing plus postage (for example a single card and a festival 3-pack). Run a small pilot,
  US/UK only at first.
- **Store rules:** printed cards are physical goods, so Apple (guideline 3.1.3(e)) and Google Play let you take payment
  outside their in-app purchases, for example with Stripe. Sajilo Nepali is in the Kids category, so the link out and the
  purchase must stay behind the grown-ups' check, which the app already has.
- **Privacy:**
  - The card picture holds the child's first name, so the printer receives it. Say so in the privacy policy.
  - Delete the card and address after printing (for example after 30 days).
  - Don't upload the voice recording. If you later want a "scan to hear my voice" QR on printed cards, that means storing
    the child's voice online. Only do that with clear grown-up consent and a deletion option.
- **What you do when you're ready:**
  1. Open a Stripe account.
  2. Open an account with one print company and order a sample of your own card.
  3. Tell Claude which company. It builds the checkout page, the Worker and the "Mail it" button, then tests with the
     print company's sandbox before anything goes live.

## 4. Other ways that fit the brand

- **Bundle with the books:** the "First Steps with Pandu" book's bonus page can include 3 printable keepsake postcards,
  bringing book readers into the app.
- **Community and schools:** Nepali Sunday schools, cultural associations and Dashain/Tihar events can buy festival card
  packs in bulk (printed or PDF with their name on the back). Email them before Dashain.
- **Gift the Family Pass:** "Give Hajuraama's grandchild a year of Nepali", a gift card printed as a keepsake postcard
  (needs App Store / Play gift codes or promo codes; ask Claude when you want it).

## What to avoid

- Ads of any kind, sponsored cards inside the kids' app, or selling data: they break "No ads. No tracking." and the Kids
  category rules.
- Paywalling the basic card: it's the free advert that brings new families.
- Storing children's voices or photos online without explicit grown-up consent and a way to delete them.

## Suggested order

1. Now: premium frames are in 1.6. Add a new frame before each festival.
2. This month: Etsy / Gumroad printable packs (Claude makes the PDFs).
3. After Android is public and 1.6 ships: pilot mailed postcards (US/UK first), then add Nepal and Australia.
