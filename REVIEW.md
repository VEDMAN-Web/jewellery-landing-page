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

- [ ] 1. Make all numbers in the display font use lining (same-height) figures: add `font-variant-numeric: lining-nums proportional-nums;` (and `font-feature-settings: "lnum" 1;` as a fallback) wherever `var(--font-display)` is used. Simplest: one global rule for the display-font class/selector, not per element.
- [ ] 2. Covers at least: hero "₹4,999", the 3 package prices, "Why us" stats (54, 7 days, 6 months, 100%), the 01–04 step numbers and the 01–03 problem numbers, blog/OG image numbers if any.
- [ ] 3. Verify in a real browser at 1440 and 390 that the digits of ₹4,999 / ₹11,999 / ₹20,999 now sit on one baseline at equal height. If the loaded Cormorant subset does NOT honour `lnum` (digits still uneven), switch ONLY the price numbers to Montserrat 700 (keep the size and gold colour) and say so in the report.
- [ ] 4. Tests + build, "Review 4" section in REPORT.md with before/after screenshot paths, push `build/landing-page`. Do not deploy.
