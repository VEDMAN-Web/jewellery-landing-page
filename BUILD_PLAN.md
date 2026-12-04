# Build plan: SparkBeta jewellery-website landing page

Owner: Vedant (SparkBeta Tech). Planner/reviewer: Opus. Builder: you (Sonnet).
Follow the Karpathy guidelines: think before coding, simplest thing that works, no extra features, verify every step.

## 0. Ground rules
- Repo: VEDMAN-Web/jewellery-landing-page. Create branch `build/landing-page` from `plan/landing-page` and build the Next.js app at the repo root. Push ONLY that branch. Never push to `main`, never deploy, never create cloud resources. Opus handles deploy.
- No "generated with Claude"-style comments or attribution anywhere in code or commits.
- Never print or hard-code secrets. All config via env vars; ship `.env.example` with placeholder values only.
- Must look and work perfectly on mobile (375–430px) AND desktop (1280–1440px).
- When unsure about a product decision, do NOT guess silently: list it under "Open questions" in your final report.

## 1. Source of truth for design + copy
`design/Main.dc.html` is the approved design (a design-canvas file, not a real web page).
- Its markup = the page structure, all copy, colours, spacing, fonts. Port it 1:1 into real React components.
- Its `<helmet><style>` block = the animation CSS. Port it into global CSS.
- Its `<script type="text/x-dc">` = data + behaviour (packages, FAQs, blog cards, carousel logic, form progress/success logic, WhatsApp links). Port the data into TS constants and the behaviour into small client components.
- Ignore DC-only syntax (`{{ }}`, `<sc-for>`, `<sc-if>`, `<x-dc>`, `class Component extends DCLogic`, `support.js`, `cqw` units → use `vw`/clamp or container queries as you prefer, result must match).
- Images: `design/assets/site-reyu.webp`, `site-amiee.webp`, `site-shringar.webp`, `site-lune.webp`, `site-eclat.webp` (1520×730). In the design they are referenced as `/_blob/<id>`; map: f908…→reyu, 2599…→amiee, ba51…→shringar, 1962…→lune, b625…→eclat. Copy to `public/portfolio/`.
- WhatsApp number everywhere: +91 7990244083 (`https://wa.me/917990244083?text=...`), phone link `tel:+917990244083`.

Section order (must match): Header → Hero (copy + lead form) → Portfolio carousel (3 cards desktop / 2 tablet / 1 phone, infinite loop arrows, autoplay 4.5s that stops on interaction, swipe on touch, dots) → Packages (+ "Free with every package") → "Buyers judge…" → How it works → Who builds your website → FAQ → Blog (3 cards) → Final CTA → Footer. Plus floating WhatsApp bubble (all screens) and sticky bottom quote bar (mobile only).

## 2. Stack (keep it minimal)
- Next.js (latest stable, App Router, TypeScript), `npm`. Node.js runtime = Next.js server itself (route handlers). No separate Express server.
- MongoDB via the official `mongodb` driver (no Mongoose). Reuse one cached client across requests.
- Styling: one `globals.css` + CSS Modules. No Tailwind, no UI library, no animation library (animations are pure CSS from the design).
- Fonts: `next/font/google` — Cormorant Garamond (600, 700, italic 600) for headings ≥24px only; Montserrat (400, 600, 700) for everything else. `display: swap`.
- Images: `next/image` with explicit width/height, `priority` only for nothing above the fold (hero is text), lazy for carousel.
- Mostly Server Components. Client components ONLY for: LeadForm, PortfolioCarousel, StickyBar/WhatsAppBubble if needed, MetaPixel event helpers.

## 3. Lead capture (the core feature)
Form fields: fullname, phone (WhatsApp), business, package (Starter / Business / Premium Store / Not sure; default Business). Plus a hidden honeypot field `company_website` (bots fill it → silently accept & drop).
Behaviour (port exactly from design): progress bar "x of 4 done", button spinner "Sending…", success state with drawn gold tick + sparkles, "Thank you, {firstName}!", big pulsing "Chat on WhatsApp now" button with prefilled message containing name, business and package, 3 "what happens next" steps. Package buttons in pricing cards pre-select the package and scroll to the form.

`POST /api/leads`:
- Validate server-side: fullname 2–80 chars; phone = Indian mobile (strip spaces/+91/0, must be 10 digits starting 6–9); business 2–120 chars; package in allowed list. Return 400 with field errors otherwise.
- Store in collection `leads`: `{ fullname, phone (normalised, +91XXXXXXXXXX), business, package, source:"landing", utm: {source, medium, campaign, content, term}, fbclid, fbp, fbc, userAgent, ip, eventId, createdAt }`. Capture UTM/fbclid from the page URL on the client and send them with the form.
- Simple abuse limit: max 5 submissions per IP per 10 minutes (in-memory Map is fine for one instance).
- If `MONGODB_URI` is missing → return 503 and log a clear error (do not crash the build).
- Return `{ ok: true, eventId }`.

Admin view `GET /admin/leads`: server-rendered table of latest 200 leads (date, name, phone as tap-to-WhatsApp link, business, package, utm_campaign). Protect with HTTP Basic Auth in `middleware.ts` using `ADMIN_USER` / `ADMIN_PASSWORD` env vars. Add `noindex`. Also a "Download CSV" link (`/admin/leads.csv`, same auth).

## 4. Meta Pixel
- Load the base pixel in the root layout with `next/script` (`strategy="afterInteractive"`), ID from `NEXT_PUBLIC_META_PIXEL_ID`. If the env var is empty, render nothing.
- Events: `PageView` (base), `Lead` on successful form submit with `{ content_name: package, currency: "INR", value: <package price number, 0 for Not sure> }` and `eventID` = the eventId returned by the API (ready for Conversions API de-duplication later), `Contact` on any WhatsApp link/bubble click, `ViewContent` once when the Packages section enters the viewport.
- Include the `<noscript>` pixel image.
- Do NOT build Conversions API now (needs a secret token); leave a clearly named TODO function stub `sendCapiLead()` that is not called.

## 5. SEO (run this as a checklist; it comes from the claude-seo + marketing skills)
1. Metadata (Next `metadata` API): title ≤60 chars, e.g. "Jewellery Website Design from ₹4,999 | SparkBeta Tech, Surat"; description ≤155 chars mentioning jewellery websites & apps, ₹4,999, Surat, WhatsApp, 7 days. `metadataBase` from `NEXT_PUBLIC_SITE_URL`. Canonical on every page. `lang="en-IN"`.
2. Open Graph + Twitter card with a 1200×630 OG image: build it with `next/og` (ImageResponse) in the brand look (ivory + gold, Cormorant headline "Premium jewellery websites & Apps", "Starting at ₹4,999").
3. `robots.ts` (allow all, disallow /admin and /api) and `sitemap.ts` (home, /blog, 3 posts, /privacy).
4. JSON-LD (one `<script type="application/ld+json">` per type):
   - `ProfessionalService` (LocalBusiness subtype): name SparkBeta Tech, address CyberCity IT Park, near VIP Circle, Mota Varachha, Surat, Gujarat, IN; telephone +91 7990244083; openingHours Mo–Sa 09:00–18:00; areaServed India; url.
   - `Service` "Jewellery website design" with 3 `Offer`s (₹4,999 / ₹11,999 / ₹20,999, priceCurrency INR).
   - `FAQPage` from the 8 FAQs (no rich result from Google any more, but keep for AI answers/Bing).
   - `BlogPosting` on each post + `BreadcrumbList` on blog pages.
   Validate JSON-LD is valid JSON and matches visible content (no claims that are not on the page).
5. Exactly one `<h1>` per page; logical h2/h3 order; descriptive alt text on every image; links have real text; buttons are `<button>`.
6. Blog: `/blog` index + 3 posts at the slugs in the design (`/blog/jewellery-website-must-haves`, `/blog/bis-hallmark-huid-on-website`, `/blog/jewellery-photos-on-phone`). Content as MDX or TS objects (pick the simpler). Each post 700–1,000 words, plain helpful English for Indian jewellers, H2 structure, one CTA box to the landing form/WhatsApp at the end. No invented statistics, no fake quotes. BIS/HUID facts: hallmark has BIS logo + purity/fineness + 6-digit alphanumeric HUID; buyers can verify HUID in the BIS Care app. Mark each post's facts you are unsure of in your report.
7. `/privacy` page: plain-English privacy notice for the lead form (what we collect, why, how long, how to ask for deletion via WhatsApp/phone; mentions Meta Pixel cookies). Mark it "Draft – to be reviewed" in the report (not on the page).
8. Performance budget (this IS SEO): Lighthouse mobile Performance ≥ 90, CLS < 0.1, LCP < 2.5s, first-load JS for `/` ≤ 120 KB. No client JS for static sections. Respect `prefers-reduced-motion`.
9. Add `site.webmanifest` + favicon (simple gold diamond SVG icon from the header).

## 6. Deploy readiness (do not deploy)
Hosting = the owner's EXISTING DigitalOcean Droplet (Ubuntu 24.04, 1 vCPU, 1 GB RAM, ~73% RAM and ~85% disk already used, other apps already running). No new DigitalOcean products. Database = MongoDB Atlas (already created; URI comes from env var only).
- `npm run build` must pass with zero errors and zero TypeScript errors.
- `next.config`: `output: "standalone"` (small memory footprint on the server).
- App listens on `process.env.PORT`, default 3010 (avoid clashing with existing apps).
- `ecosystem.config.cjs` for PM2: name `jewellery-landing`, script `.next/standalone/server.js`, env `PORT=3010`, `NODE_ENV=production`, `max_memory_restart: "300M"`.
- `deploy/deploy.sh`: git pull, `npm ci`, `NODE_OPTIONS=--max-old-space-size=768 npm run build`, copy `public/` and `.next/static/` into `.next/standalone/`, then `pm2 reload jewellery-landing || pm2 start ecosystem.config.cjs`.
- `deploy/nginx-jewellery.conf`: example server block proxying to 127.0.0.1:3010 (server_name placeholder), gzip on, long cache headers for `/_next/static`. Do not assume anything about the existing nginx setup.
- `.env.example`: `MONGODB_URI=`, `MONGODB_DB=sparkbeta_leads`, `NEXT_PUBLIC_SITE_URL=https://example.com`, `NEXT_PUBLIC_META_PIXEL_ID=1014845306738194`, `ADMIN_USER=`, `ADMIN_PASSWORD=`, `PORT=3010`.
- `README.md`: local run, env vars, and the Droplet deploy steps above.
- Commit per plan section on `build/landing-page` and push that branch after each section. Keep `design/` and `BUILD_PLAN.md` untouched.

## 7. Verify before reporting (goal-driven)
1. `npm run build` passes → paste the route size table.
2. Start `npm start`, then with Playwright (install chromium for it if needed) take full-page screenshots at 1440×900 and 390×844 → save to `qa/` in the repo. Compare against the design section order; fix differences.
3. `curl` tests on `/api/leads`: valid lead (expect 503 without DB, that is fine), invalid phone (400), honeypot filled (200, not stored), rate limit (6th call 429).
4. Check `/robots.txt`, `/sitemap.xml`, view-source JSON-LD, one h1, all images have alt.
5. Write `REPORT.md` at the repo root and push it: what you built, the file tree (top 2 levels), build table, test results, screenshots paths, open questions. Keep the report short.

## 8. Working with the planner
- After pushing `REPORT.md`, fetch `plan/landing-page` and read `REVIEW.md`. Apply every item marked `[ ]`, tick it `[x]` in your REPORT.md, push again. Repeat when REVIEW.md changes.
