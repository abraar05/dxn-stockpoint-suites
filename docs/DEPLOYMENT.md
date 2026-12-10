# Deployment

This page covers every supported deployment path and the secrets each one
needs. **No credential values live in the repository** — see
[../SECURITY.md](../SECURITY.md) for the secret policy and rotation steps.

Total recurring cost on the recommended paths: **$0**.

| Piece | Service | Free-tier limit that matters |
|---|---|---|
| API + database | Cloudflare Workers + D1 **or** Oracle Always Free VM + Docker | 100k Worker requests/day; 1–4 ARM OCPUs / 6–24 GB |
| HTTPS | Cloudflare **or** Caddy + Let's Encrypt | automatic renewals |
| Web app | `docs/` on GitHub Pages or served by the VM | static files only |
| Backups | D1 point-in-time recovery **or** VM disk + optional R2 | R2 includes 10 GB free |
| Android build + download | GitHub Actions + Releases | 2 000 CI minutes/month |

## Option A — Cloudflare Workers + D1 (recommended)

The API is a Worker in `worker/`. It shares the Node API implementation in
`server/lib/` and stores the shop document in a D1 database binding.

```bash
cd worker
wrangler login
wrangler d1 create dxn-stockpoint        # only if you have no D1 database yet; put its id in wrangler.toml
wrangler secret put DXN_PIN              # unique shop PIN — never 2468
wrangler secret put DXN_ADMIN_KEY        # openssl rand -hex 32
wrangler tail                            # live logs; the D1 table is created on first request
wrangler deploy
```

Set `DXN_CORS_ORIGINS` in `worker/wrangler.toml` to the exact web origin (for
example `https://abraar05.github.io/dxn-stockpoint-suites`). Leave it unset when the web app is
served from the same origin.

The Worker **fails closed**: if `DXN_PIN` is missing/default or `DXN_ADMIN_KEY`
is missing, a placeholder or shorter than 24 characters, every API request
returns `503` with an explicit error code. For local development only, set
`DXN_ALLOW_INSECURE_DEFAULTS=1` to opt back into the bootstrap values.

Secrets are encrypted by Cloudflare and are never readable from `wrangler.toml`,
git or the client apps. Rotating a secret:

```bash
wrangler secret put DXN_ADMIN_KEY
wrangler deploy         # not needed for secret changes, but safe
```

## Option B — Oracle Cloud Always Free (recommended VM path)

1. Create an Ubuntu VM (`VM.Standard.A1.Flex` preferred, `E2.1.Micro` works).
2. Open TCP 80/443 in the Oracle security list.
3. Point a domain's A record at the VM (DNS-only while issuing certificates).
4. On the VM: `sudo bash deploy/oracle-bootstrap.sh`.
5. On your computer: copy `deploy/.env.example` to `deploy/.env`, fill in the
   values, then run:
   ```bash
   DXN_HOST=ubuntu@<ip> DXN_DOMAIN=<domain> ./deploy/deploy.sh
   ```

Keep `deploy/.env` on the server only, mode `600`. Caddy terminates TLS; the
Node API runs unprivileged with a read-only root filesystem and the JSON
database lives on a Docker volume. Backups, restore and updates are in
[../deploy/README.md](../deploy/README.md).

## Option C — shop PC / LAN

```bash
npm start           # http://127.0.0.1:4173
start-lan.cmd       # same, bound to the LAN with a firewall hint
```

Every phone on the same Wi-Fi can use `http://<shop-pc-ip>:4173`. The Android
apps accept that URL in Settings. Production mode refuses to start with the
default PIN or admin key, so set the two environment variables from
[`../.env.example`](../.env.example) even on a LAN deployment you intend to keep.

## Option D — any Docker host

```bash
cp .env.example .env       # then edit: DXN_PIN, DXN_ADMIN_KEY
docker build -t dxn-stockpoint .
docker run -d --restart unless-stopped -p 4173:4173 \
  --env-file .env -v dxn-data:/app/server/data dxn-stockpoint
```

Put a TLS reverse proxy in front of it. Set `DXN_TRUST_PROXY=1` so rate limits
and logs see real client IPs. `NODE_ENV=production` refuses to start with the
bootstrap PIN or a placeholder admin key.

## Option E — PHP 8 shared hosting (legacy)

`api/` contains the PHP + MySQL implementation for hosts that cannot run Node.
It is not the recommended source of truth any more.

1. Upload `api/` so that `api/public` is the web root.
2. Copy `api/config/config.sample.php` to `api/config/config.php` and fill in:
   - DB host, name, user and password from the control panel
   - `admin_key` — a long random string (`openssl rand -hex 32`)
   - `token_secret` — a separate long random string; tokens are signed with it
   - `install_key` — a long random string required to run the installer
   - `allowed_origins` — your exact web origin instead of `*` when possible
3. Open `…/install.php` and **enter** the install key in the form. Never put it
   in the URL — query strings are stored in access logs, browser history and
   `Referer` headers.
4. **Delete `install.php` from the server immediately afterwards.** The
   installer is disabled automatically once installed; removal is the only
   guaranteed protection. Reinstalling requires the `DXN_ALLOW_REINSTALL=1`
   environment flag.
5. Point the apps at that origin. `/api/v1/health` should report `"status":"ok"`.

PHP config values may also be supplied as environment variables
(`DXN_DB_*`, `DXN_ADMIN_KEY`, `DXN_TOKEN_SECRET`, `DXN_INSTALL_KEY`,
`DXN_ALLOWED_ORIGINS`). A deployment with no `admin_key` or `token_secret`
cannot authenticate machine clients or mint tokens.

## GitHub Pages (web only)

`docs/` can be published as a static site, but GitHub Pages cannot run the API.
Set `<meta name="dxn-api-base" content="https://your-api-origin">` in
`docs/index.html`, or configure the API URL in the app's Settings. The PWA still
works offline from its cache.

## CI secrets

Add these in **Settings → Secrets and variables → Actions**:

| Secret | Purpose |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | owner keystore, `base64 -w0 owner-release.p12` |
| `ANDROID_KEYSTORE_PASSWORD` | owner keystore password |
| `ANDROID_KEY_ALIAS` | owner key alias (`dxn`) |
| `ANDROID_KEY_PASSWORD` | owner key password |
| `ANDROID_CLIENT_KEYSTORE_BASE64` | customer keystore, `base64 -w0 client-release.p12` |
| `ANDROID_CLIENT_KEYSTORE_PASSWORD` | customer keystore password |
| `ANDROID_CLIENT_KEY_ALIAS` | customer key alias (`dxn-client`) |
| `ANDROID_CLIENT_KEY_PASSWORD` | customer key password |
| `ANDROID_SUITE_KEYSTORE_BASE64` | suite keystore, `base64 -w0 suite-release.p12` |
| `ANDROID_SUITE_KEYSTORE_PASSWORD` | suite keystore password |
| `ANDROID_SUITE_KEY_ALIAS` | suite key alias (`dxn-suite`) |
| `ANDROID_SUITE_KEY_PASSWORD` | suite key password |

Repository variable `DXN_API_URL` sets the API origin baked into release APKs;
`workflow_dispatch` can override it for one run. Without signing secrets CI
still builds and tests debug APKs and the server; it does not publish a signed
release. Restored keystores are deleted from the runner at the end of every
job.

### Local signed builds

On Windows, create all three keys and env files in one step:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/setup-android-signing.ps1
```

This writes `android/DXNStockpoint/.tooling/*-release.p12` plus the matching
`*.env` files (all gitignored). Build with:

```powershell
powershell -ExecutionPolicy Bypass -File android/DXNStockpoint/scripts/build-apps.ps1 -Variant release -Aab
```

On macOS/Linux use `new-client-keystore.sh`, `new-suite-keystore.sh`, then
`android/DXNStockpoint/scripts/build-apps.sh --release --aab`. **Back up
`.tooling/`**: losing it forces a new signing identity and a fresh install.

## Security checklist

- [ ] `DXN_PIN` changed from `2468`; `DXN_ADMIN_KEY` is 32+ random bytes
- [ ] Cloudflare secrets set with `wrangler secret put`, not committed in `wrangler.toml`
- [ ] `deploy/.env` / PHP `config.php` exist only on the server (mode `600`)
- [ ] CORS limited to explicit browser origins; no wildcard in production
- [ ] PHP `install.php` deleted after install; `token_secret` configured
- [ ] Courier webhook token configured — webhooks now fail closed with `401` without it
- [ ] Ports 80/443 open; SSH limited to your IP where possible
- [ ] Daily backups enabled and a restore tested once
- [ ] Release APKs signed with the expected certificates (`apksigner verify --print-certs`)
- [ ] `GET /api/v1/health` reports `"status":"ok"` from the production origin
