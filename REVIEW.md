# Review notes from the planner (Opus)

## Review 1: build/landing-page @ ca49dc4

Overall: very good. The design port is faithful on desktop and mobile, and the tests and SEO checks pass. Fix the items below, then update REPORT.md and push.

Note: you branched before the plan was updated. Hosting changed to the owner's EXISTING DigitalOcean Droplet (no App Platform, no new DO products). Pull the latest `plan/landing-page` and re-read section 6 of BUILD_PLAN.md.

- [ ] 1. Droplet deploy files (BUILD_PLAN section 6): add `ecosystem.config.cjs` (PM2 name `jewellery-landing`, script `.next/standalone/server.js`, `PORT=3010`, `NODE_ENV=production`, `max_memory_restart: "300M"`), `deploy/deploy.sh` (git pull, `npm ci`, `NODE_OPTIONS=--max-old-space-size=768 npm run build`, copy `public/` and `.next/static/` into `.next/standalone/`, `pm2 reload jewellery-landing || pm2 start ecosystem.config.cjs`, `pm2 save`), and `deploy/nginx-jewellery.conf` (proxy to 127.0.0.1:3010, gzip, long cache for `/_next/static`, `server_name` placeholder). Make sure `server.js` reads the env (`.env` next to it or PM2 `env_file`). Document which file holds the secrets on the server. Never commit real values.
- [ ] 2. README: remove the App Platform section entirely. Rewrite the Droplet section to use the files above and port 3010 (not 3000).
- [ ] 3. `.env.example`: set `NEXT_PUBLIC_META_PIXEL_ID=1014845306738194` (public ID, not a secret), add `PORT=3010`, and set `MONGODB_URI=` empty (no localhost default).
- [ ] 4. Performance (accepted direction): remove the entrance animation (`a-up` / `d1` / `d2` / `d3`) from the hero `h1`, the price line, the sub-text, the gold badge and the bullet list, so the LCP text paints immediately. Keep the animation on the lead form card and everywhere else. Re-run Lighthouse mobile and report the score.
- [ ] 5. JS budget: accepted. 120 KB is not reachable on Next 16 / React 19. New budget: first-load JS on `/` ≤ 160 KB gzip. No action beyond not growing it.
- [ ] 6. Read-time labels: compute them from word count (~200 words/min, round up) for the 3 posts and use the same value on the blog cards and the post pages.
- [ ] 7. Blog post date 2026-12-04: keep.
- [ ] 8. BIS/HUID post: fine as written (hedged). Do not add mandatory dates.

When done: update REPORT.md with a "Review 1" section ticking each item and the new Lighthouse score, then push `build/landing-page`. Do not deploy; the planner does that.

## Review 2: lead form changes requested by the owner (after go-live)

Context: the site is LIVE at https://jewellery.sparkbetatech.com from `build/landing-page`. These owner requests override the design file for the lead form. Keep everything mobile + desktop perfect.

- [ ] 1. Remove the progress bar ("x of 4 done" label, percentage and bar) and the `onInput` counting logic that only fed it.
- [ ] 2. Remove the "Package" select from the form. Add an **Email** field in its place (`type="email"`, `autocomplete="email"`, `inputmode="email"`, label "Email", 48px height like the other inputs).
- [ ] 3. Required fields are now ONLY: Your name, WhatsApp number. **Email and Jewellery business name are optional**: no `required`, no asterisk in the label.
- [ ] 4. Remove the line under the button: "No payment now · Your number is never shared".
- [ ] 5. Package choice is still captured without the select: when a visitor clicks a package button in the pricing section ("Choose Starter/Business/Premium"), remember that package in client state and send it with the lead; if none was clicked, send `package: "Not selected"`. Do not show it in the form.
- [ ] 6. API `POST /api/leads`: `business` optional (0–120 chars), `email` optional (if present, must be a valid email, max 120 chars, stored lower-cased), `package` allowed values add `"Not selected"`. Store `email` in Mongo. Update the unit tests for the new rules.
- [ ] 7. Admin `/admin/leads` table and `/admin/leads.csv`: add an Email column.
- [ ] 8. Success state + WhatsApp prefilled message: don't mention a package when it is "Not selected" (e.g. "Thank you, {name}! Your request is in." and WhatsApp text "Hi SparkBeta, I am {name}{ from business}. I just requested a quote for a jewellery website."). When a package was chosen, keep mentioning it.
- [ ] 9. Meta Pixel Lead event: `value` = chosen package price, or 0 when "Not selected".
- [ ] 10. How-it-works step 1 title "Share 4 details" → "Share your details".
- [ ] 11. Run tests + build, add a "Review 2" section to REPORT.md ticking each item, push `build/landing-page`. Do not deploy; the planner deploys to the server.

## Review 3: portfolio carousel changes requested by the owner

Can be done together with Review 2. Keep mobile + desktop perfect.

- [ ] 1. Remove the fake browser URL bar (the three dots + address pill) from the top of every card. The card starts directly with the website screenshot.
- [ ] 2. Make the WHOLE card a single link (`<a>` wrapping the card, `target="_blank" rel="noopener"`, descriptive `aria-label` like "Open Reyu Jewels website"). Keep the hover lift. No nested links or buttons inside the card.
- [ ] 3. Remove the "Visit live site ↗" and "I want this style →" buttons.
- [ ] 4. Link targets: Reyu Jewels → https://reyujewels.com, Amiee Jewels → https://amieejewels.com, Éclat → https://reyujewels.com, Shringar → https://amieejewels.com, Lune → https://amieejewels.com.
- [ ] 5. Smaller text area, bigger preview: keep the two tags (e.g. "LIVE WEBSITE" / "DESIGN STYLE" and "FITS …") and the name; shorten the description to ONE short line (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis`); reduce the text padding to about 14px 18px 16px and the name to about 24px. The screenshot keeps its full width and natural aspect ratio (1520:730), so it gets visually bigger once the URL bar and buttons are gone.
- [ ] 6. Autoplay: move one card to the right every **3 seconds**, smooth slide, infinite loop (keep the existing seamless clone logic). Pause while the pointer hovers the carousel or during a touch, then **resume automatically 5 seconds after the last interaction** (do not stop permanently). Pause when the tab is hidden (`document.visibilityState`). Respect `prefers-reduced-motion` (no autoplay then). Arrows, dots and swipe stay as they are.
- [ ] 7. Run tests + build, add a "Review 3" section to REPORT.md, push `build/landing-page`. Do not deploy.

## Review 4: inconsistent price numbers (owner report)

Problem: Cormorant Garamond uses old-style figures by default, so digits sit at different heights ("4,999" dips below the line, "11,999" looks like "II,999", "20,999" is uneven). It shows on every number set in the display font.

- [x] 1. Make all numbers in the display font use lining (same-height) figures: add `font-variant-numeric: lining-nums proportional-nums;` (and `font-feature-settings: "lnum" 1;` as a fallback) wherever `var(--font-display)` is used. Simplest: one global rule for the display-font class/selector, not per element.
- [x] 2. Covers at least: hero "₹4,999", the 3 package prices, "Why us" stats (54, 7 days, 6 months, 100%), the 01–04 step numbers and the 01–03 problem numbers, blog/OG image numbers if any.
- [x] 3. Verify in a real browser at 1440 and 390 that the digits of ₹4,999 / ₹11,999 / ₹20,999 now sit on one baseline at equal height. If the loaded Cormorant subset does NOT honour `lnum` (digits still uneven), switch ONLY the price numbers to Montserrat 700 (keep the size and gold colour) and say so in the report.
- [x] 4. Tests + build, "Review 4" section in REPORT.md with before/after screenshot paths, push `build/landing-page`. Do not deploy.

**Review 4: checked and approved by the planner (commit 1114028). Not deployed yet.**

## Review 5: pre-ads audit changes (owner-approved plan)

Rules for this review:
- Plan first (Karpathy guidelines): before coding, add a short plan under "Review 5" in REPORT.md listing the files you will touch, then build.
- Every change must look right at **390px and 1440px**. Check both in a real browser.
- **Do NOT change any Meta Pixel / tracking code**: `MetaPixel.tsx`, `PixelEvents.tsx`, `lib/pixel.ts`, `lib/tracking.ts`, `lib/capi.ts`, the `track(...)` calls in `LeadForm.tsx` (Lead with value + eventId). If a change needs to touch any of these, stop and write the reason here instead.
- Don't touch the hidden `company_website` honeypot field or `/api/leads` / `lib/leads*.ts` logic.
- No "generated with Claude"-style comments. Push only `build/landing-page`. Do not deploy.

- [ ] 1. **Reply-time promise.** Put the hours in one constant in `src/lib/site.ts` (e.g. `REPLY_HOURS = "Mon–Sat, 9 AM–6 PM"`). Every "within 15 minutes / 15 min" promise becomes "We reply on WhatsApp within 15 minutes (Mon–Sat, 9 AM–6 PM)" or the same meaning in that spot's wording: `LeadForm.tsx` line ~134 (form badge), ~520, and `site-data.ts` How-it-works step 01 ("...We WhatsApp you within 15 minutes (Mon–Sat, 9 AM–6 PM) with your quote."). On small screens, if the badge wraps badly, show the short version "Reply in 15 min · Mon–Sat 9–6" (CSS show/hide, not JS).
- [ ] 2. **Amiee switch.** Add `export const SHOW_AMIEE = true;` at the top of `src/lib/site-data.ts` with a one-line comment saying what it does. When `false`: the Amiee Jewels card is removed from the carousel (and from any image/alt/schema/sitemap reference, grep to confirm), and the Shringar and Lune cards, which currently link to amieejewels.com, link to https://reyujewels.com instead. Keep it `true`. Test both values (carousel still loops correctly with 4 cards), then leave it `true`.
- [ ] 3. **Headline stays as is.** The owner keeps "Premium jewellery websites & Apps" in the H1, title, meta and OG. Do NOT change those. Only add one small line under the packages section (near the "Free with every package" box): "Need a mobile app? Ask us for a custom quote" where "Ask us for a custom quote" is a WhatsApp link (`waLink(...)` with a prefilled message like "Hi SparkBeta, I need a quote for a jewellery mobile app."). It must be a normal `https://wa.me/` link so the existing Contact event fires.
- [ ] 4. **Domain & hosting cost.** Add `DOMAIN_HOSTING_RANGE = "₹3,000–5,000"` in `src/lib/site.ts`. Packages footer line (`Packages.tsx` ~329): "Domain & hosting: approx ₹3,000–5,000 per year, billed at actual cost". FAQ "Are there any hidden costs?" answer (`site-data.ts` ~133): "No. The package price is one-time. Only your domain and hosting are paid separately: approx ₹3,000–5,000 per year, billed at actual cost, and we set them up for you." Both read from the constant (the FAQ JSON-LD uses the same data, so it updates too).
- [ ] 5. **Mobile floating buttons (mobile only, below your existing mobile breakpoint).** In `FloatingCta.tsx` / `Shell.tsx` / `globals.css`:
  - remove the floating green WhatsApp bubble (and its tooltip) on mobile;
  - the bottom bar holds two equal buttons side by side: **WhatsApp** (green #25D366 style, WhatsApp icon, same `https://wa.me/` link as today so the global Contact listener fires) and **Get free quote** (existing gold style, `#quote`). Min 48px tall, safe-area padding (`env(safe-area-inset-bottom)`);
  - hide the bar (fade/slide out) while the quote form `#quote` is on screen (IntersectionObserver), show it again when the form leaves the screen;
  - add bottom padding to the page on mobile equal to the bar height so the footer and headings (e.g. "Questions jewellers ask us") are never covered;
  - desktop stays exactly as it is now (bubble shown, no bar).
- [ ] 6. **Package chip in the form.** At the top of the form in `LeadForm.tsx`, when `pkg !== "Not selected"`, show a small chip: "Package: Business ✓ (change)", where "change" is a link to `#packages`. Use the existing `pkg` state (the same value the Lead event already sends). Do not add new state for the package, and do not touch the `track(...)` call. Nothing shows when no package was chosen.
- [ ] 7. **Layout shift (CLS).** An outside audit measured CLS 0.21 on mobile; target < 0.1. Measure first with Lighthouse mobile (`npx lighthouse` on a local production build, or Chrome DevTools Performance), find the elements that shift (likely: carousel before its JS runs, fonts swapping, images without width/height or aspect-ratio, the hero tooltip/bar appearing), fix the cause, and measure again. Put the before/after CLS numbers and what was shifting in REPORT.md.
- [ ] 8. **Reviews section (no fake content).** Create `src/content/reviews.ts` exporting a typed, EMPTY array (fields: name, business, city, text, optional site URL). Create `src/components/Reviews.tsx` titled "What jewellers say", matching the site's style, that returns `null` when the array is empty. Place it in `page.tsx` right after `<WhyUs />` ("A real team in Surat"). No sample, placeholder or test reviews anywhere (code, comments, tests or screenshots). No Review/AggregateRating schema. To check the layout, temporarily fill it locally, screenshot, then empty it again before committing (say so in the report).
- [ ] 9. **Favicon.** `/favicon.ico` returns 404. Generate `src/app/favicon.ico` (16, 32, 48 px) from the existing diamond icon `src/app/icon.svg`, with a one-off command (don't add a dependency to package.json). Confirm `/favicon.ico` returns 200 on the production build.
- [ ] 10. **Checks, then report.** No console errors at 390 and 1440. Screenshots (in `qa/`, prefix `review5-`) of the hero, packages and the mobile bottom bar (bar visible, and hidden while the form is on screen), plus the form chip. The form still submits: test validation only (empty and invalid fields show errors), do NOT send a real lead. Tests + `tsc` + `npm run build` pass. Add a "Review 5" section to REPORT.md, AND create `REVIEW-NOTES.md` at the repo root with one line per item: done / skipped / needs owner's decision. Push `build/landing-page`. Do not deploy.

**Review 5: checked by the planner and deployed (50cb941).**

## Review 6: free support is 1 month on every package (owner request)

Same rules as Review 5 (no tracking / honeypot / api changes, check 390 and 1440, no attribution comments, push only `build/landing-page`, do not deploy).

- [ ] 1. `src/lib/site-data.ts` plans: Business `support` "3 months" → "1 month", Premium Store `support` "6 months" → "1 month" (Starter stays "1 month").
- [ ] 2. `src/components/Hero.tsx` ~190: "Free support up to 6 months" → "1 month free support on every package".
- [ ] 3. `site-data.ts` stats: replace `{ v: "6 months", l: "longest free support" }` with `{ v: "1 month", l: "free support on every package" }`.
- [ ] 4. `site-data.ts` FAQ "What does free support cover?": "Text and photo changes, fixing any issues, and help on WhatsApp for 1 month after launch, on every package. After that, low-cost monthly plans are available." (FAQ JSON-LD uses the same data.)
- [ ] 5. Grep the whole repo (src, blog posts, JSON-LD, OG image, REPORT copy not needed) for "3 months", "6 months", "up to 6" in a support sense and fix any left. Nothing else changes.
- [ ] 6. Tests + `tsc` + build, screenshots `qa/review6-{desktop,mobile}-packages.png` and `qa/review6-mobile-hero.png`, a short "Review 6" section in REPORT.md and a line in REVIEW-NOTES.md, push `build/landing-page`. Do not deploy.

**Review 6: checked by the planner and deployed (f32bd6f).**

## Review 7: Starter plan product limit (owner request)

Same rules as Review 5 (no tracking / honeypot / api changes, push only `build/landing-page`, do not deploy).

- [ ] 1. `src/lib/site-data.ts` ~257, Starter plan feature: "Up to 25 products with photos" → "Up to 10 products with photos". Grep confirms this is the only mention; change nothing else.
- [ ] 2. Tests + `tsc` + build, screenshot `qa/review7-mobile-packages.png` (390) and `qa/review7-desktop-packages.png` (1440), one line in REVIEW-NOTES.md and REPORT.md, push `build/landing-page`. Do not deploy.

## Review 8: Dhiva live store in the portfolio + Package 4 (custom software) (owner request)

**CODING CHAT: SKIP REVIEW 8. The owner asked the planner to build this one directly on `build/landing-page`. Do not start it, and pull before any new work.**

Same rules as Review 5 (plan first in REPORT.md, check **390 and 1440** in a real browser, no tracking / honeypot / `/api/leads` changes, no attribution comments, push only `build/landing-page`, do not deploy). Review 7 is still waiting to go live, so keep it in this build.

**A. Dhiva in the "Our work" carousel**
- [ ] 1. Copy `design/assets/site-dhiva.webp` (on this plan branch, 1520x730, same size as the other portfolio images) to `public/portfolio/site-dhiva.webp`.
- [ ] 2. `src/lib/site-data.ts`: add `const DHIVA_URL = "https://dhiva.143-244-141-17.sslip.io";` next to `REYU_URL`, with a one-line comment: temporary address, swap when Dhiva's own domain is live. Add a new **first** entry to `rawSlides`:
  `name: "Dhiva"`, `live: true`, `href: DHIVA_URL`, `url: "dhiva.143-244-141-17.sslip.io"`, `img: "/portfolio/site-dhiva.webp"`, `alt: "Dhiva imitation jewellery online store"`, `fits: "Premium Store"`, `desc: "Imitation jewellery store, live now."`
  Do not change or reorder the other slides. Check the carousel still loops correctly with 6 cards (and with `SHOW_AMIEE = false`, 5 cards), and that the Dhiva card opens the site in a new tab like the other live cards. If `url` is shown anywhere on the page or in JSON-LD/sitemap, say where in the report.

**B. Package 4: Custom Jewellery Software (contact-only, no price)**
- [ ] 3. In `Packages.tsx`, directly **below the 3 plan cards** (above the "Free with every package" box), add one full-width card in the same style family (white/cream, gold border `#B88A3A`, no new colours, no gradients). Data goes in `site-data.ts` as `customPackage`, not hard-coded in JSX. Content, word for word:
  - Small label: `Package 4 · Custom`
  - Title (display font): `Custom Jewellery Software`
  - Line: `From your factory to online sales, all in one system.`
  - `Best for` manufacturers, wholesalers and showrooms with many branches.
  - Right side box: `Custom quote` (display font, gold), under it `Price after a free call with our team`, and a button `Talk to our team` = a normal `https://wa.me/` link via `waLink(...)` with the message `Hi SparkBeta, I want to know about Package 4: Custom Jewellery Software.` (so the existing global Contact listener fires; do not add any new tracking).
  - 6 module boxes (icon + title + 3 bullets), 3 columns on desktop, 2 on tablet, 1 on mobile:
    - Factory: Order and job card for every piece / Gold given to and taken back from karigars / Loss at every stage, tracked
    - Stock: Tag, barcode or RFID on each piece / Weight, purity and HUID records / Stock of all branches in one place
    - Shop billing: Bill with today's gold rate and GST / Old gold exchange and repairs / Gold saving schemes with reminders
    - Online sales: Website and app linked to your stock / Dealer app for B2B orders / WhatsApp and online orders
    - Owner app: Sales, stock and profit on your phone / Staff logins with limited access / Daily report on WhatsApp
    - How we work (light gold background): Free call to understand your business / Built in phases: start small, add more / Your software, 100% yours
  - Use the existing icon set/style already in the project; if none fits, simple inline SVG line icons (Lucide style).
  - At 390px: the price box goes **above** the modules, the button is full width and at least 48px tall, nothing overflows sideways.
- [ ] 4. `site-data.ts` FAQ: add one new item at the end: Q `Can you also build software for my factory and billing?` A `Yes. Package 4 is custom jewellery software, from manufacturing and karigar work to stock, billing and online sales. We build it in phases after a free call. Message us on WhatsApp for a quote.` (FAQ JSON-LD uses the same data.)
- [ ] 5. Nothing else changes: the 3 plans, prices, hero, form and the package dropdown in the form stay as they are.

**C. Checks**
- [ ] 6. Tests + `tsc` + `npm run build` pass, no console errors at 390 and 1440. Screenshots in `qa/`: `review8-desktop-work.png`, `review8-mobile-work.png` (Dhiva card visible), `review8-desktop-package4.png`, `review8-mobile-package4.png`, `review8-mobile-faq.png`. "Review 8" section in REPORT.md, one line per item in REVIEW-NOTES.md, push `build/landing-page`. Do not deploy.

**Review 8: built by the planner (6fb4036) on build/landing-page. Not deployed yet.**
