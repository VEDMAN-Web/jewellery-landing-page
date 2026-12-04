#!/usr/bin/env bash
# Deploy on the existing Droplet. Run from anywhere:  bash deploy/deploy.sh
# Secrets live in <repo>/.env.production (not committed). Create it once from .env.example.
set -euo pipefail

cd "$(dirname "$0")/.."

if [ ! -f .env.production ]; then
  echo "Missing .env.production. Copy .env.example and fill in MONGODB_URI, ADMIN_USER, ADMIN_PASSWORD, NEXT_PUBLIC_SITE_URL." >&2
  exit 1
fi

git pull --ff-only
npm ci

# NEXT_PUBLIC_* values are baked in at build time, so load the env file for the build too.
set -a
. ./.env.production
set +a
NODE_OPTIONS=--max-old-space-size=768 npm run build

# Standalone output does not include static assets; copy them next to server.js.
mkdir -p .next/standalone/.next
rm -rf .next/standalone/public .next/standalone/.next/static
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static

pm2 reload jewellery-landing --update-env || pm2 start ecosystem.config.cjs
pm2 save
