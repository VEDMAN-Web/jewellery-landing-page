# SparkBeta Tech – Jewellery landing page

Next.js (App Router, TypeScript) landing page for SparkBeta Tech's jewellery website and app packages. Lead form saves to MongoDB; Meta Pixel events are wired in; SEO pages (blog, privacy, sitemap, robots, OG image) are included.

## Run locally

Requires Node 20+ and npm.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. Other scripts:

```powershell
npm run typecheck   # tsc --noEmit
npm test            # unit tests (validation, phone normalising, rate limiter)
npm run build       # production build (standalone output)
npm start           # serve the production build
```

Without `MONGODB_URI` the page still works, but `POST /api/leads` answers `503` and the form shows its WhatsApp fallback.

## Environment variables

Copy `.env.example` and fill in real values on the server. Never commit real values.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string. Leads are stored in the `leads` collection. |
| `MONGODB_DB` | Database name (default `sparkbeta_leads`). |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for canonical links, sitemap, robots and OG tags. Set it before deploying. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID (digits only). Leave empty to disable the Pixel. |
| `ADMIN_USER`, `ADMIN_PASSWORD` | Basic Auth for `/admin/leads` and `/admin/leads.csv`. If either is missing the admin routes answer `503` (closed). |
| `PORT` | Port the server listens on (3010). |

`NEXT_PUBLIC_*` values are baked in at build time, so set them before `npm run build`.

## Deploy: existing Droplet (PM2 + Nginx)

The app runs on port 3010 behind Nginx. Needs Node 20+, PM2 and Nginx on the server. Low-memory friendly: standalone output, PM2 restarts above 300 MB, build capped at 768 MB.

First time:

```bash
git clone <repo-url> /var/www/jewellery-landing && cd /var/www/jewellery-landing
git checkout <branch>
cp .env.example .env.production   # then edit: MONGODB_URI, ADMIN_USER, ADMIN_PASSWORD, NEXT_PUBLIC_SITE_URL
chmod 600 .env.production
bash deploy/deploy.sh
sudo cp deploy/nginx-jewellery.conf /etc/nginx/sites-available/jewellery
# edit server_name, symlink into sites-enabled, then:
sudo nginx -t && sudo systemctl reload nginx
```

Later releases: `bash deploy/deploy.sh` (git pull, `npm ci`, build, copy `public/` and `.next/static/` into `.next/standalone/`, `pm2 reload`, `pm2 save`).

**Where the secrets live:** only in `.env.production` in the repo folder on the server (git-ignored, mode 600). `ecosystem.config.cjs` reads that file and passes the values to the process, and `deploy.sh` loads it for the build so `NEXT_PUBLIC_*` values are baked in. Never commit real values.

## Notes

- `next.config.ts` sets `output: "standalone"`. `next start` prints a warning about this but works. To run the standalone server directly: `node .next/standalone/server.js` (copy `public/` and `.next/static/` next to it first).
- The rate limiter (5 requests per IP per 10 minutes) is in memory, so it is per instance and resets on restart.
- `src/lib/capi.ts` holds a Meta Conversions API stub (`sendCapiLead`). It is not called yet.
- `design/` and `BUILD_PLAN.md` are the approved design and spec; do not edit them.
