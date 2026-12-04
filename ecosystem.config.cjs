// PM2 process file. Secrets are NOT stored here: they live in /var/www/jewellery-landing/.env.production
// on the server (see deploy/deploy.sh), which is loaded into the process before it starts.
const fs = require("fs");
const path = require("path");

const APP_DIR = __dirname;
const ENV_FILE = path.join(APP_DIR, ".env.production");

/** Parse KEY=VALUE lines (no export, no multiline values). */
function readEnvFile(file) {
  if (!fs.existsSync(file)) return {};
  return Object.fromEntries(
    fs
      .readFileSync(file, "utf8")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#") && l.includes("="))
      .map((l) => {
        const i = l.indexOf("=");
        return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^(['"])(.*)\1$/, "$2")];
      }),
  );
}

module.exports = {
  apps: [
    {
      name: "jewellery-landing",
      cwd: path.join(APP_DIR, ".next", "standalone"),
      script: "server.js",
      max_memory_restart: "300M",
      env: {
        ...readEnvFile(ENV_FILE),
        PORT: "3010",
        NODE_ENV: "production",
        HOSTNAME: "127.0.0.1",
      },
    },
  ],
};
