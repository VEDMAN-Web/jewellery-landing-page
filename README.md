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

`NEXT_PUBLIC_*` values are baked in at build time, so set them before `npm run build`.

## Deploy: DigitalOcean App Platform

1. Create an App from this GitHub repo and branch.
2. Build command: `npm run build`. Run command: `npm start`. HTTP port: `8080` (set env `PORT=8080`).
3. Add the environment variables above (mark `MONGODB_URI` and `ADMIN_PASSWORD` as encrypted). Add `NEXT_PUBLIC_*` as build-time variables.
4. Add the app's outbound IP / trusted source to your MongoDB Atlas network access list.

## Deploy: Droplet with PM2 and Nginx

```bash
# Ubuntu, Node 20+ installed
git clone <repo-url> app && cd app
cp .env.example .env.production   # fill in values
npm ci
npm run build
npm install -g pm2
PORT=3000 pm2 start npm --name jewellery -- start
pm2 save && pm2 startup
```

Nginx server block (then add HTTPS with certbot):

```nginx
server {
  server_name your-domain.com;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Keep the `X-Forwarded-For` header: the lead rate limiter reads the client IP from it.

## Notes

- `next.config.ts` sets `output: "standalone"`. `next start` prints a warning about this but works. To run the standalone server directly: `node .next/standalone/server.js` (copy `public/` and `.next/static/` next to it first).
- The rate limiter (5 requests per IP per 10 minutes) is in memory, so it is per instance and resets on restart.
- `src/lib/capi.ts` holds a Meta Conversions API stub (`sendCapiLead`). It is not called yet.
- `design/` and `BUILD_PLAN.md` are the approved design and spec; do not edit them.
