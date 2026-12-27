# Prime Fleet Care — Brand & Project Reference
> Claude Code reads this file at the start of every session. Update it when brand decisions change.

---

## Project
- **Site:** https://primefleetcare.com.au
- **Repo:** GitHub → GitHub Pages (auto-deploys on push, ~60s build time)
- **Stack:** Static HTML / CSS — multi-page site (index, faqs, privacy, reviews)
- **Deploy:** `git add -A && git commit -m "msg" && git push`

---

## Brand Colours

| Role           | Hex       | RGB           | Use                                                              |
|----------------|-----------|---------------|-----------------------------------------------------------------|
| Safety Orange  | `#D94B00` | 217, 75, 0    | Action + brand: CTAs, buttons, logo, nav rule, heading highlights (`.accent`) |
| Orange (hover) | `#B83E00` | 184, 62, 0    | Hover/pressed state of orange buttons                           |
| Amber (accent) | `#F5871F` | 245, 135, 31  | Supporting accents: section tags/eyebrows, line icons, tick marks, review stars, compliance & insurance cues |
| Amber (hover)  | `#D5720F` | 213, 114, 15  | Hover state if amber is ever used on a control                  |
| Matte Black    | `#18181A` | 24, 24, 26    | Dark backgrounds, primary sections                              |
| Cream          | `#F5F0EB` | 245, 240, 235 | Off-white sections, light content areas                         |
| White          | `#FFFFFF` | 255, 255, 255 | Clean white where needed                                        |

**Critical rules:**
- Two warm accents ONLY — Safety Orange `#D94B00` and Amber `#F5871F`. NEVER introduce blue, green, or any other hue.
- Keep their roles distinct: **orange = action/brand** (CTAs, buttons, logo, nav underline, `.accent` heading highlights, mobile call bar); **amber = supporting detail** (eyebrows/section tags, all line icons, tick marks, review stars, compliance + insurance). Do NOT use amber on buttons/CTAs.
- **WEBSITE EXCEPTION (2026-10-17): on the website the roles are swapped.** On index, faqs, privacy and reviews, **amber = action** (CTAs, buttons, text logo, nav underline, `.accent` highlights, mobile call bar, carousel dots) and **orange = supporting detail** (eyebrows, line icons, ticks, stars, compliance cues). Text on amber buttons is `var(--black)` (7.1:1), never white (2.5:1 fails AA). The token values stay the same; only which token each rule uses changed. Everything else (wordmark/badge PNGs, favicons, app icons, social, print, email signature) keeps the standard roles above. Do not "fix" the website back.
- NEVER use pure `#000000` — always `#18181A`.
- Current production orange is `#D94B00` (a mellow safety orange). The earlier brighter `#F04E00` / `#FF6A00` are superseded — do not reintroduce them, and keep `--orange` consistent across index, faqs, privacy, and reviews.

```css
:root {
  --orange: #D94B00;      /* action + brand */
  --orange-dark: #B83E00; /* orange hover */
  --amber: #F5871F;       /* supporting accent */
  --amber-dark: #D5720F;  /* amber hover */
  --black:  #18181A;
  --cream:  #F5F0EB;
  --white:  #FFFFFF;
}
```

---

## Typeface

| Font                  | Weight | Use                                   | Google Fonts                                |
|-----------------------|--------|---------------------------------------|---------------------------------------------|
| Big Shoulders Display | 700    | Logo, display headings, stats         | Big+Shoulders+Display:wght@700              |
| Work Sans             | 400,600| Body, taglines, contact, UI labels    | Work+Sans:wght@400;600                      |

**Google Fonts CDN (add to `<head>` once):**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700&family=Work+Sans:wght@400;600&display=swap" rel="stylesheet">
```

**CSS:**
```css
h1, h2, h3, .stat-number { font-family: 'Big Shoulders Display', sans-serif; font-weight: 700; }
body, p, a, button, input, label, li { font-family: 'Work Sans', sans-serif; }
```

---

## Website Direction — DARK PRIMARY
The site uses a **dark-primary** design: matte black hero, amber action colour, safety-orange supporting accents (roles swapped on the website — see the exception under Brand Colours), cream/white content sections.

```css
/* Hero / nav / dark sections */
.hero, nav, .dark-section  { background: #18181A; color: #FFFFFF; }
/* Amber rule under nav (use the token, not a hard-coded hex) */
nav                         { border-bottom: 2px solid var(--amber); }
/* CTA buttons (website: amber = action, black text for AA) */
.btn-primary                { background: var(--amber); color: var(--black); }
.btn-secondary              { border: 1px solid #FFFFFF; color: #FFFFFF; background: transparent; }
/* Amber accent on key words */
.accent                     { color: var(--amber); }
/* Orange accent — eyebrows, icons, ticks, stars, compliance */
.accent-orange              { color: var(--orange); }
/* Stats strip */
.stats-strip                { background: #3A3A3C; }
.stat-number                { color: var(--amber); }
/* Cream/light content sections */
.light-section              { background: #F5F0EB; color: #18181A; }
/* Body text in dark sections */
.dark-section p             { color: rgba(255,255,255,0.72); }
```

---

## Brand Assets (repo paths)

### Wordmark → `/assets/brand/wordmark/`
| File | Use |
|------|-----|
| `stacked_black.png`   | Light/cream backgrounds |
| `stacked_orange.png`  | Dark backgrounds ← USE IN DARK NAV |
| `stacked_white.png`   | White text on any dark bg |
| `stacked_twotone.png` | Black PRIME + orange FLEET CARE — print |
| `horiz_black.png` / `horiz_orange.png` / `horiz_white.png` | Horizontal lockups |

### Badge → `/assets/brand/badge/`
`badge_orange_on_black.png` (dark bg), `badge_black_on_orange.png` (light bg), `badge_orange_on_black.svg` (vector).

### Favicon & Icons → site root `/`
`favicon.ico`, `favicon_32.png`, `favicon_16.png`, `apple-touch-icon_180.png`.

### App Icons → `/assets/brand/app-icons/` · Social → `/assets/brand/social/`

---

## Rules for Claude Code

1. Read this file **before** any changes.
2. Two warm accents only: Safety Orange **`#D94B00`** (action/brand) and Amber **`#F5871F`** (supporting accents). No other hues; amber is never used on buttons/CTAs.
3. Primary dark is **`#18181A`** — never `#000` or `#000000`.
4. This site is **dark-primary** — hero and nav are dark, CTAs are orange, accents are amber.
5. Keep `--orange`/`--amber` identical across every page (index, faqs, privacy, reviews). Reference the CSS token — never hard-code the hex in a rule.
6. Logo height in nav: 40–50px tall. Never below 36px. All favicon files sit in site root `/`.
7. Verify **WCAG AA contrast** (4.5:1) before committing any CSS.
8. Always show a **diff and local preview (screenshots) and wait for the user's OK** before committing or pushing. Never commit/push first and show the preview after.
9. Commit message format: `"Brand: [short description]"`
10. After push: GitHub Pages builds in ~60s. Confirm build.

---

## UI / UX Rules — Keep it Clean

1. **Spacing over clutter** — generous padding (min 60px vertical) between sections.
2. **One primary CTA per section** — one clear orange button; don't add competing CTAs.
3. **Max 3 colours per section** — `#18181A`, an accent (`#D94B00` or `#F5871F`), and either `#F5F0EB` or `#FFFFFF`. Never mix cream and white in the same section.
4. **Type hierarchy** — H1 (Big Shoulders 700, 48–72px) → H2 (32–42px) → Body (Work Sans 400, 16px / 1.7). Never skip levels.
5. **No decorative fonts** — Big Shoulders Display and Work Sans only. No italics on headings.
6. **Button shape** — `border-radius: 100px` (pill) for all primary buttons.
7. **Icon style** — simple line icons only (Lucide/Feather). Line icons are amber.
8. **Image treatment** — hero images get a dark overlay (`rgba(24,24,26,0.55)`) so white text passes WCAG AA.
9. **Mobile-first** — all sections single-column below 640px. No horizontal scroll.
10. **No transitions > 300ms** — snappy, not sluggish.

---

## Change Log

| Date       | Change                                                                              |
|------------|--------------------------------------------------------------------------------------|
| 2026-12-27 | **White mix, stills, fleet wording:** shared `/assets/site-theme.css` sets black hero bands, white content and charcoal feature cards on every page. On white: orange for large headings, `#B83E00` for small text. On dark: amber. Buttons amber with black text. Photos are the live set minus the before shots, both tipper trailer shots and the indoor green Kenworth side view; no before/after sliders. Real photo set restored; fleet washing wording on suburb, FAQ and guide pages; amber key words in page headings; small headings raised to 1.4rem. Share image is now `og_fleet.jpg`. Homepage and detailing page use "fleet washing" and "fleet detailing". |
| 2026-12-19 | **Suburb titles/descriptions + Why us photo:** suburb page titles shortened to "Truck Wash [Suburb] \| Prime Fleet Care" and each page has its own meta description (og/twitter/schema match). Why us background photo swapped to the green side-tipper wash (`why-us-1134.webp`); old `fleet-crop-1600.webp` deleted. |
| 2026-12-19 | **Homepage scroll scene removed:** the pinned before/after section under the hero is gone (it glitched on iPhone); before/after photos remain in Services. Hero now flows straight into Services. |
| 2026-12-19 | **Consistency, declutter and iPhone pass:** one shared footer on every page (`/assets/site-common.css` holds footer + accordion styles; links, socials and hours line now match the homepage). Five new suburb pages (Malaga, Wangara, Forrestfield/Kenwick, Bibra Lake, Rockingham/Naval Base); all suburb pages fold their detail into accordion rows. Homepage: Add-ons folded into one row, two Why-us items that repeated How-it-works removed (4 left), duplicate booking bullets and repeated hours line removed, meta keywords tag removed, schema service name now "Ceramic sealant". Service area wording unified to "Perth metro, Yanchep to Mandurah" (no Peel claim). **iPhone scroll fix:** the pinned scroll scene no longer pins on touch devices or screens under 820px; the wipe plays once when the scene scrolls into view (CSS `@media (max-width: 820px), (pointer: coarse)` + `enhance.js`). llms.txt rewritten to the llmstxt.org layout with links to every page. Sitemap lastmod refreshed. |
| 2026-12-03 | **Site clean-up and mobile pass:** homepage order is now Hero → Services → Why us → Service area → Quote form. Removed the stats strip, the separate "What we do" and "Get in touch" sections (merged into one 6-item "Why us" grid with matching icons; contact details live in the quote section, top bar, footer and call bar). Nav everywhere: Services · Why us · Areas · Guides · FAQs + Book now. Sub-pages now have a mobile menu via `/assets/site-nav.css` + `site-nav.js` (it clones the page's nav links; edit the links in each page's `.nav-links`). Booking photo hidden on mobile, card padding and add-on spacing tightened (homepage about 35% shorter on phones). |
| 2026-12-03 | **Guides:** `/guides.html` index plus three articles (`guide-how-often-to-wash-a-truck-fleet`, `guide-mobile-truck-wash-vs-wash-bay`, `guide-truck-wash-wastewater-wa`), Article + BreadcrumbList schema, footer "Guides" link on every page, added to sitemap and llms.txt. Wastewater guide only states what the Water Corporation, DWER (WQPN 29) and City of Swan pages say, links the sources, and is marked general information not legal advice; re-check sources before editing it. Google review button stays on hold until the GBP is live. |
| 2026-12-03 | **Content + photo pass:** results line reworded; reviews stub removed (404); fortnightly SEO check scheduled. Homepage: big Results section removed, wash before/afters now small thumbnails inside the Fleet wash card; hero gets a translucent background photo (three-truck fleet shot: Mack, Kenworth, Mercedes; plates blurred, graded to the site tone; `/assets/results/fleet-*`); "500+ Trucks washed" stat replaced with "Fully insured / Public liability" (no unverified proof numbers or client names). New add-ons (interior trailer washouts incl. food-grade, mine-site and red dust removal), "Insured & compliant" why-item, one-line industries list under Service Area. 4 new FAQs (wash frequency, interior/food-grade, mine-site, insurance) in HTML and FAQPage schema. 5 suburb pages (Kewdale, Welshpool, Kwinana, Canning Vale, Midland/Hazelmere) added to sitemap and llms.txt; area copy is general, add real local detail when available. Polish photos moved off the homepage into a "Our polishing work" block on `/aluminium-polishing.html`. **Area pages now say "everywhere across Perth metro" with the five industrial hubs highlighted as tiles (schema areaServed covers the metro). Fixed homepage mobile nav overflow (logo, Book now and hamburger now fit down to 320px) and the off-screen sidebar no longer takes keyboard focus; hero subtitle raised to AA contrast over the photo. White Kenworth number plate re-blurred (old white scribble replaced). All site photos regraded to one neutral white point** (before/after pairs share one correction so the difference stays real); originals not in repo. |
| 2026-10-18 | **Testimonials and Reviews page removed.** The three website testimonials (Doaba/Sam, Mark T., Steve R.) were not verifiable paying customers, so they, the AggregateRating/Review schema and the llms.txt quotes are gone. `reviews.html` is now a noindex redirect to `/`; Reviews removed from all navs and the sitemap. Only ever publish reviews from real paying customers (ideally pulled from the Google Business Profile once reinstated) — never invent or reuse friend reviews. |
| 2026-10-17 | **Premium services + SEO:** Full detailing and Aluminium polishing are the high-ticket services — homepage leads with them as "Premium service" cards; Fleet wash sits below. New pages `/truck-detailing.html` and `/aluminium-polishing.html` (Service + BreadcrumbList + FAQPage schema, linked from cards, Results caption and every footer). Sitemap updated, `llms.txt` links both pages, share image is now a Western Star before/after (`/assets/brand/social/og_before_after.jpg`). Off-site to-dos for the owner: Google Business Profile, Bing Places, Search Console/Bing Webmaster sitemap submission, directory listings. |
| 2026-10-17 | **Polishing gallery + booking photo:** three polished-truck photos (white Kenworth tipper, green Kenworth front and side) added under the before/afters in Results; race-car transporter photo added under the booking bullets. Cropped (people in background removed), EXIF stripped, no colour edits. Rule 8 tightened: preview and wait for the user's OK before any commit/push. |
| 2026-10-17 | **Before/after Results section** added under the hero (side-loader waste truck, Western Star prime mover). Photos in `/assets/results/`: cropped to 4:5, number plate blurred, EXIF/GPS stripped, identical light contrast on before and after (never edit one more than the other), WebP 480/800 + JPEG fallback, lazy-loaded with explicit dimensions. |
| 2026-10-17 | **Free trial no longer advertised** (offered case-by-case to eligible customers only) — removed from FAQs page copy, meta and CTA; pricing answer now points to a quote. **Full detailing** positioned as the better-value option; interior-only / exterior-only still available. Don't re-add public free-trial offers. |
| 2026-10-17 | **Water & wastewater wording corrected:** we normally use the customer's yard water; bringing our own water and wastewater capture & disposal are both charged on the invoice when needed. Wastewater capture moved to Add-ons; hero cue now "Wastewater capture available"; new FAQ "Do you capture the wastewater?". Don't claim water is always supplied or capture is always included. |
| 2026-10-17 | **Services reorganised:** 3 core services (Fleet wash, Full detailing inside & out, Aluminium polishing — both new) as cards, plus a compact Add-ons list (engine & radiator degrease, underbody, interior wipe & vacuum, trailer inside, ceramic sealant). JSON-LD offer catalog, FAQs and llms.txt updated to match. Core cards are ready to take photos/video later. |
| 2026-10-17 | **Design review fixes (web-design-guidelines / frontend-design / design-critique):** homepage carousels → static grids (all 8 services + 3 reviews visible); forced scroll-snap removed; quote form cut to 4 required fields + optional email with visible labels, autocomplete and inline errors, button "Get My Fleet Quote"; hidden `display:none` keyword block removed (SEO spam risk) and replaced with a visible Service Area section; contact section gets a CTA. All pages: `--muted` `#888` → `#A3A3A3` (6.3:1 on surface), visible `:focus-visible` rings, skip link, `color-scheme: dark`, balanced headings, no `transition: all`. |
| 2026-10-17 | **Website colour roles swapped:** amber is now the action colour (CTAs, buttons, text logo, nav rule, `.accent`, mobile call bar) and orange the supporting accent (eyebrows, icons, ticks, stars) on index, faqs, privacy, reviews. Nav "Book Now" text changed white → black for AA on amber. Brand assets, print and email unchanged. |
| 2026-08-24 | **Amber accent `#F5871F` added** as a two-tone warm system (orange = action, amber = supporting accents/icons/stars/compliance), applied across index, faqs, privacy, reviews. Homepage: enhanced eco card to **bunding + wastewater capture & disposal**; subtle **"fully insured — public liability"** cues; **"biggest fleet-washing challenge"** dropdown on the booking form; top-right nav with **Reviews**. Recorded current production orange as **`#D94B00`** (mellow) and standardised the nav underline + faqs/privacy to it (they were still on the old `#F04E00`). |
| 2026-06-10 | v2 — app icons & social avatars regen from master badge; Operations Manager added to Harry's sig; business card & letterhead templates; UI rules added |
| 2026-06-09 | PREMIUM UPGRADE — original bright `#F04E00` orange (since softened to `#D94B00`), wordmark with rule, vector badge, dark website, business card, email sig, letterhead |
