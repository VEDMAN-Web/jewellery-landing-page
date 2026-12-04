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
