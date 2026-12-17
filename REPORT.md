# Build report: jewellery landing page

Branch: `build/landing-page` (built from `plan/landing-page`; `design/` and `BUILD_PLAN.md` untouched).

## What was built

- Approved design ported section by section: header, hero, portfolio carousel (5 sites, swipe, autoplay), packages, problem, how it works, why us, FAQ, blog teaser, final CTA, floating WhatsApp/call bar, footer.
- Lead form (`LeadForm`): client-side checks, honeypot `company_website`, UTM/fbclid/_fbp/_fbc capture, WhatsApp fallback on error, Lead pixel event with `eventID`.
- `POST /api/leads`: validation, honeypot, in-memory rate limit (5 per IP per 10 min), `503` without `MONGODB_URI`, returns `{ok, eventId}`.
- Admin: `/admin/leads` and `/admin/leads.csv` behind Basic Auth in `src/proxy.ts` (constant-time compare, fails closed with `503` when env vars are missing, `noindex`, `no-store`). CSV guards against formula injection.
- Meta Pixel: PageView, Lead (with eventID), Contact (WhatsApp/call links), ViewContent (packages section), noscript tag; `sendCapiLead()` stub in `src/lib/capi.ts`, not called.
- SEO: metadata per page, canonical, OG/Twitter images (`next/og`), `robots.txt`, `sitemap.xml`, JSON-LD (ProfessionalService, Service/Offer, FAQPage, BreadcrumbList, BlogPosting), one `h1` per page, `/blog` plus 3 posts (813, 739, 899 words), `/privacy`, manifest and icon.
- Deploy readiness: `output: "standalone"`, `.env.example`, README (local, env, DigitalOcean App Platform, Droplet + PM2 + Nginx).

## File tree (top 2 levels)

```
.
├── BUILD_PLAN.md
├── README.md
├── REPORT.md
├── REVIEW.md
├── design/            (untouched)
├── public/            portfolio/, site.webmanifest
├── qa/                desktop-1440x900.jpg, mobile-390x844.jpg
├── src/
│   ├── app/           pages, api, admin, blog, robots, sitemap, OG images
│   ├── assets/        font used by OG image
│   ├── components/    sections and client islands
│   ├── content/       blog posts
│   ├── lib/           validation, rate limit, mongo, pixel, seo, jsonld, tests
│   └── proxy.ts       admin Basic Auth
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Build output

`npm run build` (Next.js 16.5.0, Turbopack) succeeds; `tsc --noEmit` clean. Next 16 no longer prints per-route sizes, so sizes below were measured from the built chunks.

| Route | Type |
| --- | --- |
| `/` | static |
| `/blog` | static |
| `/blog/[slug]` (3 posts) | SSG |
| `/privacy` | static |
| `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/twitter-image`, `/icon.svg` | static |
| `/api/leads`, `/admin/leads`, `/admin/leads.csv` | dynamic |
| Proxy (admin auth) | middleware |

First-load JS (gzip): home 151.6 KB. An empty Next 16 page is 136.6 KB on its own, so the framework baseline alone exceeds the 120 KB budget (see open questions).

## Test results

- Unit tests (`npm test`): 10/10 pass (validation, phone normalising, rate limiter).
- curl against `npm start`: valid lead returns 503 without MongoDB (as specified); invalid input returns 400; honeypot is accepted silently without storing; 6th request from one IP returns 429; `/admin/leads` and `/admin/leads.csv` return 401 without credentials, 200 with them (admin creds were throwaway, in process env only), with `X-Robots-Tag: noindex`.
- Playwright (local Chrome): form submit states, WhatsApp fallback on error, carousel, floating CTA, no console errors on desktop and mobile.
- SEO checks: robots and sitemap correct, JSON-LD parses on every page, exactly one `h1` per page, every `img` has alt text, og:image and twitter:image on all pages.
- Lighthouse mobile (home): Accessibility 100, Best Practices 100, SEO 100, CLS 0. Performance was 86-87 at first build; see Review 1 for the current score.
- Not tested: a real MongoDB insert (no database available here).

## Screenshots

- `qa/desktop-1440x900.jpg`
- `qa/mobile-390x844.jpg`

Taken with reduced motion on, because the scroll-driven reveal animations leave off-screen sections blank in full-page captures.

## Deviations and open questions

1. ~~Performance below target~~ resolved in Review 1 (93-99).
2. First-load JS is 151.6 KB gzip; the planner accepted a 160 KB budget in Review 1.
3. **Styling:** the design is ported 1:1 as inline style objects plus `globals.css` (container queries and scroll-driven animations kept from the design), not CSS Modules. No Tailwind or UI libraries.
4. **`proxy.ts` instead of `middleware.ts`:** Next 16 renamed it; the old name is deprecated.
5. **Fonts:** loaded as variable fonts through `next/font`. Cormorant italic 600 is not loaded because the design never uses it.
6. **`next start` warning:** with `output: "standalone"` it prints a warning but works (documented in README).
7. **Blog facts to verify:** the BIS hallmark / HUID post says a hallmark shows the BIS logo, purity and a 6-character alphanumeric HUID, and that buyers can check via the BIS Care app. I hedged with "rules can change" and made no claims about mandatory dates. Please have someone who knows the rules check it.
8. **Post date:** blog posts are dated 2026-12-04 (build date) for BlogPosting and the sitemap. Change if you want a different date.
9. **Read-time labels** (4/3/5 min) come from the design and do not exactly match the word counts.
10. **Privacy page** is a plain-language draft and should be reviewed by the business owner (retention period is deliberately vague).
11. **Rate limiter** is in memory (per instance, resets on restart) and trusts `X-Forwarded-For`; fine for one Droplet or one App Platform instance, not for several.
12. **Site URL:** until `NEXT_PUBLIC_SITE_URL` is set, canonical links, sitemap and OG use the `https://example.com` placeholder.
13. **No security headers or CSP** were added; recommended before launch.
14. Unit tests were added although not requested.

## Review 1 (planner review of ca49dc4)

Merged the latest `plan/landing-page` (Droplet hosting plan) into this branch first.

- [x] 1. Droplet deploy files: added `ecosystem.config.cjs` (PM2 `jewellery-landing`, `.next/standalone/server.js`, `PORT=3010`, `NODE_ENV=production`, `max_memory_restart: "300M"`), `deploy/deploy.sh` and `deploy/nginx-jewellery.conf` (proxy to 127.0.0.1:3010, gzip, 1-year cache on `/_next/static`, placeholder `server_name`). Secrets live only in `.env.production` in the repo folder on the server; `ecosystem.config.cjs` reads it into the process and `deploy.sh` loads it for the build. I added `.env.production` to `.gitignore`. Checked: `bash -n` passes on the script and the PM2 file loads. Not run on a server (nothing deployed).
- [x] 2. README: App Platform section removed; Droplet section rewritten around those files and port 3010.
- [x] 3. `.env.example`: Pixel ID `1014845306738194`, `PORT=3010`, `MONGODB_URI=` empty.
- [x] 4. Performance: entrance animation removed from the hero h1, price line, sub-text, gold badge and bullet list; kept on the lead form card and elsewhere. **Lighthouse mobile performance: 98, 97, 99, 93 over four runs** (was 86-87). Last run: LCP 0.9 s, TBT 310 ms, CLS 0; Accessibility, Best Practices and SEO were 100 on the earlier run.
- [x] 5. JS budget: first-load JS on `/` is 151.6 KB gzip (modern browsers; the 38.7 KB noModule polyfill file is not loaded by them), unchanged and within the new 160 KB budget.
- [x] 6. Read times computed from word count (200 words/min, rounded up) in one function, `readTimeLabel`, and used on the blog index cards, the post pages and the home blog teaser.
- [x] 7. Blog post date 2026-12-04: kept.
- [x] 8. BIS/HUID post: left as written; no mandatory dates added.

Checks after the changes: 10/10 unit tests, `tsc` clean, `npm run build` succeeds.

## Review 2 (lead form changes)

Merged the latest `plan/landing-page` first.

- [x] 1. Progress bar removed (label, percentage, bar) together with the `onInput` counting logic.
- [x] 2. "Package" select removed; Email field added in its place (`type="email"`, `autoComplete="email"`, `inputMode="email"`, label "Email", 48px height).
- [x] 3. Required fields are only Your name and WhatsApp number. Email and Jewellery business name have no `required` and no asterisk (checked in the browser: required = fullname, phone).
- [x] 4. "No payment now · Your number is never shared" line removed.
- [x] 5. Package choice kept without the select: clicking a pricing button stores it in the form's client state (not shown); the lead is sent with `package: "Not selected"` when none was clicked.
- [x] 6. `POST /api/leads`: `business` optional (max 120), `email` optional (valid format, max 120, stored lower-cased), `"Not selected"` added to the allowed packages, `email` stored in Mongo. The old `"Not sure"` value is still accepted so nothing that sends it breaks. Unit tests updated: 15 pass (was 10).
- [x] 7. Admin table and `/admin/leads.csv` have an Email column (older leads without one show blank).
- [x] 8. Success text and WhatsApp message leave out the package when "Not selected" ("Your request is in." / "...I just requested a quote for a jewellery website."); with a package they still name it.
- [x] 9. Lead pixel `value` is the chosen package price, or 0 for "Not selected".
- [x] 10. How-it-works step 1 title is now "Share your details".
- [x] 11. Tests: 15/15. `tsc` clean. `npm run build` succeeds. Browser check on desktop (1440) and mobile (390): no select, email field present, no progress bar or payment line, no horizontal overflow, no console errors, payloads correct with and without a package click. Screenshots: `qa/review2-form-desktop.png`, `qa/review2-form-mobile.png`.

Not tested: a real MongoDB insert of the new `email` field (the browser test mocked the API response). Not deployed.

## Review 3 (portfolio carousel)

Merged the latest `plan/landing-page` first.

- [x] 1. Fake browser URL bar (dots + address pill) removed; each card starts with the screenshot.
- [x] 2. The whole card is one `<a target="_blank" rel="noopener">` with `aria-label="Open {name} website"`; hover lift kept; no nested links or buttons (checked: 0). The two clone sets used for the infinite loop are `aria-hidden` and `tabIndex=-1`, so keyboard users tab through 5 links, not 15.
- [x] 3. "Visit live site ↗" and "I want this style →" removed (the unused `cta`/`target` fields are gone from the slide data).
- [x] 4. Links: Reyu Jewels and Éclat go to https://reyujewels.com; Amiee Jewels, Shringar and Lune go to https://amieejewels.com.
- [x] 5. Text area: tags and name kept; description is one line (`nowrap`, `overflow: hidden`, `text-overflow: ellipsis`) and shortened so it fits without cutting off at 1440 and 390; padding 14px 18px 16px; name 24px. Screenshot keeps full width at 1520:730 (card height about 299 px on desktop, 283 px on mobile).
- [x] 6. Autoplay: one card every 3 s, smooth slide, infinite loop on the existing clone logic. Pauses while a mouse hovers or a finger is down, and resumes 5 s after the last interaction (hover leave, touch end, arrow, dot, swipe), so the first move after an interaction comes about 8 s later. Pauses while the tab is hidden and does not autoplay with `prefers-reduced-motion`. Hover uses pointer events limited to a real mouse, so a tap on a phone cannot leave it paused. Arrows, dots and swipe unchanged.
- [x] 7. Tests 15/15, `tsc` clean, `npm run build` succeeds.

How it was checked (Chrome, 1440 and 390): a timeline showed moves at 3 s steps, none while hovered, and the next move 8 s after leaving or clicking an arrow; no movement with reduced motion; no horizontal overflow; no console errors. Screenshots: `qa/review3-carousel-desktop.png`, `qa/review3-carousel-mobile.png`. Not tested: the hidden-tab pause in a real browser tab (it uses the standard `visibilitychange` event). Not deployed.

## Review 4 (lining figures for prices and numbers)

- [x] 1. One global rule in `src/app/globals.css` applies `font-variant-numeric: lining-nums proportional-nums` and `font-feature-settings: "lnum" 1` to every element whose inline style uses `var(--font-cormorant)` (the project's display font; the review called it `--font-display`). No per-element edits.
- [x] 2. Covers every number set in the display font: hero "₹4,999", the three package prices, the "Why us" stats (54, 7 days, 6 months, 100%), step numbers 01-04, problem numbers 01-03, and prices in headings elsewhere. The OG image is separate (see below).
- [x] 3. Verified in Chrome at 1440 and 390: the computed style is applied and the loaded Cormorant subset honours `lnum`, so ₹4,999, ₹11,999 and ₹20,999 now have equal-height digits on one baseline ("11,999" no longer reads like "II,999"). So the Montserrat fallback was **not needed** and the price font is unchanged.
- [x] 4. Tests 15/15, `tsc` clean, `npm run build` succeeds.

**OG image (needed a different fix):** the OG generator ignores `font-feature-settings`, so the card's "₹4,999" stayed old-style. I set only that price in Geist Regular (a font that ships with Next, copied to `src/assets/Geist-Regular.ttf`, about 126 KB) at 56px. It is a sans face on a serif card; if you prefer, swap it for a Montserrat Bold TTF, which I did not add because it would need a download.

Screenshots (in `qa/`, 2x, reduced motion on):
- Before: `review4-before-{desktop,mobile}-{hero-price,packages,why-us,steps,problems}.png`, `review4-before-og.png`
- After: `review4-after-{desktop,mobile}-{hero-price,packages,why-us,steps,problems}.png`, `review4-after-og.png`

The fixed header overlaps the top of some section captures; that is the sticky header, not a bug. Not deployed.

## Review 5 (pre-ads audit)

### Plan (written before coding)

Assumptions: "mobile" means the site's existing breakpoint, a container width of 860px or less (the `.hide-sm` / `.only-sm` classes), as the review says "below your existing mobile breakpoint". The existing bottom bar (dark pill with price and one button) is replaced by the two-button bar. Tracking files, the honeypot field, `/api/leads` and `lib/leads*.ts` are not touched.

Files I expect to touch, per item:
1. Reply hours: `src/lib/site.ts` (constants), `src/components/LeadForm.tsx` (badge and success list copy only, not `track`), `src/lib/site-data.ts` (step 01), `src/app/globals.css` (short/long badge show-hide).
2. Amiee switch: `src/lib/site-data.ts`; grep other files for Amiee references (sitemap, schema, alt text).
3. App quote line: `src/components/Packages.tsx`.
4. Domain and hosting range: `src/lib/site.ts`, `src/components/Packages.tsx`, `src/lib/site-data.ts` (FAQ).
5. Mobile bar: `src/components/FloatingCta.tsx`, a new small client component for the form-visibility observer, `src/app/globals.css`, `src/app/layout.tsx` (viewport-fit so the safe-area padding works).
6. Package chip: `src/components/LeadForm.tsx` (existing `pkg` state only).
7. CLS: measure first with Lighthouse mobile on the production build; fix files depend on what shifts.
8. Reviews: new `src/content/reviews.ts`, new `src/components/Reviews.tsx`, `src/app/page.tsx`.
9. Favicon: new `src/app/favicon.ico`, built with a one-off script outside the repo.
10. Checks: browser runs at 390 and 1440, `qa/review5-*` screenshots, tests, `tsc`, build, this section, `REVIEW-NOTES.md`.

### Results

Merged the latest `plan/landing-page` first. Not touched (checked with `git diff`): `MetaPixel.tsx`, `PixelEvents.tsx`, `lib/pixel.ts`, `lib/tracking.ts`, `lib/capi.ts`, the `track(...)` call, the `company_website` honeypot, `/api/leads`, `lib/leads*.ts`.

- [x] 1. Reply time: `REPLY_HOURS` (and a short form `REPLY_HOURS_SHORT`) in `src/lib/site.ts`. Form badge, the success-list line and How-it-works step 01 now include the hours (also the "Opens a chat with..." line now reads the constant, same text). At 480px or less the badge switches to "Reply in 15 min · Mon–Sat 9–6" with CSS show/hide; checked at 390 (one line) and 1440 (full text, one line).
- [x] 2. `SHOW_AMIEE = true` at the top of `src/lib/site-data.ts`, with a comment. Tested with `false`: Amiee gone from the page (no link, label or image), Shringar and Lune link to https://reyujewels.com, and the carousel loops correctly with 4 cards (9 clicks on Next from Reyu lands on Shringar, as 9 mod 4 predicts; 4 dots). Left `true`. Grep found no Amiee reference outside `site-data.ts` (nothing in schema or sitemap).
- [x] 3. Headline, title, meta and OG untouched. Added the line "Need a mobile app? Ask us for a custom quote" under the "Free with every package" box; the link is a normal `https://wa.me/` link with the message "Hi SparkBeta, I need a quote for a jewellery mobile app."
- [x] 4. `DOMAIN_HOSTING_RANGE = "₹3,000–5,000"` in `src/lib/site.ts`; the packages footer line and the FAQ answer both read it, so the FAQ JSON-LD updates too.
- [x] 5. Mobile bar (container 860px or less): the floating bubble and tooltip are hidden there; the bottom bar has two equal 48px buttons (WhatsApp on #25D366, Get free quote in gold), safe-area padding, and slides away while `#quote` is on screen (IntersectionObserver in the new `MobileQuoteBar.tsx`). Page-end spacer added so nothing is covered: at the bottom of the page the footer ends exactly where the bar starts. Added `viewportFit: "cover"` so the safe-area padding takes effect on notched phones. Desktop is unchanged (bubble shown, no bar).
- [x] 6. Package chip "Package: Business ✓ (change)" under the form heading, only when `pkg !== "Not selected"`, using the existing `pkg` state; "(change)" links to `#packages`. No new state, `track` untouched.
- [x] 7. CLS. Lighthouse mobile on load already measured 0 (3 runs), so the audit's 0.21 comes from shifts after load. I measured a full scroll-through with 4x CPU throttling (mobile 390 and desktop 1440). **Before:** mobile 0.179 (7 shifts, every one on the floating WhatsApp bubble), desktop 0.023. **After:** mobile 0 (no shifts), desktop 0.021 (bubble, unchanged by design, under 0.1). The fix is item 5: the bubble is no longer rendered on mobile and the new bar did not shift. I identified the shifting element by measurement; the underlying reason (the sticky bubble moving while below-the-fold sections render during scroll) is my inference, not proven. Lighthouse performance score after: 95, 95, 95 (was 97-99 before this review; not investigated further, still above 90). First-load JS 152.6 KB gzip (within the 160 KB budget).
- [x] 8. `src/content/reviews.ts` (typed, empty) and `src/components/Reviews.tsx` ("What jewellers say", returns `null` when empty) placed right after `<WhyUs />`. No Review or AggregateRating schema. For the layout check I filled it locally, took screenshots into the scratchpad (not in `qa/`, not committed), then emptied it again; the final build has no "What jewellers say" on the page.
- [x] 9. `src/app/favicon.ico` (16, 32, 48 px, 2.2 KB) generated from `icon.svg` with a one-off script outside the repo (no dependency added). `/favicon.ico` returns 200 `image/x-icon` on the production build.
- [x] 10. Checks at 390 and 1440: no console errors apart from the mocked 400 response used in the validation test. Validation: an empty submit is blocked by the browser (name and phone flagged), and an invalid phone shows the server-side error; the lead API was mocked in the browser, so **no real lead was sent**. Tests 15/15, `tsc` clean, `npm run build` succeeds.

Screenshots (`qa/review5-*`): `desktop-hero`, `desktop-packages`, `desktop-form-chip`, `mobile-hero`, `mobile-packages`, `mobile-form-chip`, `mobile-bar-visible`, `mobile-bar-hidden-form`, `mobile-page-end`.

Needs the owner's attention:
- The WhatsApp button text and icon are dark green (#06361B) on #25D366, not white, because white on that green has poor contrast (about 2:1). Say if you want white.
- On first load at 390 the bar is hidden, because the quote form is already on screen at the top; it appears once you scroll past the form.
- The chip sits directly under the form heading rather than above the reply-time badge.
- Not verified: safe-area padding on a real notched phone, and Meta Pixel events (the code is untouched, but I did not re-test them). Not deployed.

## Review 6 (free support: 1 month on every package)

- [x] 1. Plans: Business and Premium Store support changed to "1 month" (Starter already was).
- [x] 2. Hero bullet: "1 month free support on every package".
- [x] 3. Stats: "1 month" / "free support on every package".
- [x] 4. FAQ "What does free support cover?" updated to the wording given; the FAQ JSON-LD uses the same data.
- [x] 5. Grep of `src`, `public` and `README.md` for "3 months", "6 months", "up to 6" and "1, 3 or 6": nothing left. The rendered page and its JSON-LD were checked too.
- [x] 6. Tests 15/15, `tsc` clean, `npm run build` succeeds. Checked at 390 and 1440: all three package cards show "1 month", no console errors, no horizontal overflow. Screenshots: `qa/review6-desktop-packages.png`, `qa/review6-mobile-packages.png`, `qa/review6-mobile-hero.png`. No tracking, honeypot or API changes. Not deployed.

## Review 7 (Starter product limit)

- [x] 1. Starter feature is now "Up to 10 products with photos". Grep of `src`, `public` and `README.md` showed this was the only mention; nothing else changed.
- [x] 2. Tests 15/15, `tsc` clean, `npm run build` succeeds. Checked at 390 and 1440: new text shown, no console errors. Screenshots: `qa/review7-mobile-packages.png`, `qa/review7-desktop-packages.png`. Not deployed.

## Review 8: Dhiva + Package 4 (built by the planner)

- Dhiva added as the first live card in "Our work" (`site-data.ts`, `public/portfolio/site-dhiva.webp`), temporary URL in `DHIVA_URL`. `url` is not shown on the page. Carousel loops with 6 cards.
- Package 4 "Custom Jewellery Software" card under the 3 plans (`CustomPackage.tsx`, data in `customPackage`). "Talk to our team" is a plain wa.me link, so the existing Contact listener fires. No tracking, form, honeypot or API changes.
- New FAQ: "Can you also build software for my factory and billing?" (JSON-LD uses the same data).
- Checks: tests 15/15, tsc and build pass, no console errors, no sideways scroll at 390 and 1440. Screenshots: `qa/review8-*.png`.
