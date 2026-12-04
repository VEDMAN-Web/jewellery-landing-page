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
