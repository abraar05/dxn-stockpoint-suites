# Mohammadpur Stock Point v3.4.0 🛒

An offline-first point of sale for a DXN distributor stockpoint — **one API,
three dedicated Android apps and a web PWA that stay in sync**: an owner app for
the counter, a customer app for browsing and tracking, and the suite app for the
four-workspace control room. Sell with no internet, sync the moment you have it.

| | |
|---|---|
| 🌐 Web app | `docs/` — served by the same deployment, or GitHub Pages |
| 📱 Android | `dxn-owner-*.apk`, `dxn-client-*.apk`, `dxn-suite-*.apk` in GitHub Releases |
| 🖥️ Repository | https://github.com/abraar05/dxn-stockpoint-suites |
| 🔒 Privacy | `docs/privacy.html` on any deployment |
| 🛡️ Security | [SECURITY.md](SECURITY.md) — audit, secret policy and rotation |

```
        ┌────────────────────────────┐
        │  Node / Cloudflare API     │   single source of truth
        │  server/index.js           │   revision counter on every row
        │  worker/index.js (D1)       │
        │  api/ (PHP, legacy opt.)    │
        └─────────────┬──────────────┘
                      │  GET /api/v1/sync?since=<rev>
        ┌─────────────┴──────────────┬──────────────────┐
        │                            │                  │
┌───────▼─────────┐        ┌─────────▼────────┐  ┌──────▼──────────┐
│  Web (PWA)      │        │  Owner app       │  │  Customer app   │
│  docs/          │        │  com.dxn.stockpoint   │  │  .client        │
│  IndexedDB      │        │  POS + admin     │  │  shop + account │
└─────────────────┘        └──────────────────┘  └─────────────────┘
```

- **One write path.** A sale made on the phone appears on the shop laptop within
  seconds — both clients read the same revision feed.
- **Every row carries `rev`.** Clients store the highest revision they have seen
  and ask only for what changed — cheap on mobile data.
- **Orders are idempotent.** Each sale carries a `client_uuid`; replaying a
  queued order after a dropped connection can never double-book a sale.
- **Stock is enforced on the server.** Two cashiers selling the last unit
  produce one sale and one clear `409 insufficient_stock` — unless the request
  explicitly passes `allow_oversell: 1` (stock then goes negative, a backorder).
- **Nothing is lost offline.** Sales queue in an outbox that survives a refresh
  and retries automatically when the connection returns.

## Quick start (local development)

Requires Node 18+ — no npm packages and no build step.

```bash
npm start          # API + web app on http://127.0.0.1:4173, opens the browser
```

The web app auto-detects a same-origin API. The **development-only** bootstrap
PIN `2468` is accepted on localhost; production mode refuses to start with it.
Set `DXN_PIN` and `DXN_ADMIN_KEY` before exposing the server to a network.

| Command | What it does |
|---|---|
| `npm run serve` | Start the server without opening a browser |
| `npm run dev` | Start with auto-reload on server file changes |
| `npm run demo` | Seed demo sales on first boot |
| `npm run reset` | Wipe local data (`server/data/db.json`) and reseed |
| `npm test` | 45 API, client-logic and security regression tests |
| `npm run check` | Static checks: module graph, service worker, manifest, version agreement |
| `node scripts/rehearse-migration.mjs --data <copy-of-db.json>` | Rehearse the v1→v4 migration and rollback on a **copy** of shop data |

## Secrets and configuration

**No credential value is stored in this repository.** Every deployment reads
secrets from its environment. Templates with placeholders only:

| Deployment | Config template | How to supply real values |
|---|---|---|
| Local / Docker / Oracle VM | [`.env.example`](.env.example), [`deploy/.env.example`](deploy/.env.example) | Copy to `.env`, set `DXN_PIN` and `DXN_ADMIN_KEY`, keep the file mode `600` |
| Cloudflare Workers + D1 | [`worker/wrangler.toml`](worker/wrangler.toml) | `wrangler secret put DXN_PIN`, `wrangler secret put DXN_ADMIN_KEY` |
| PHP shared hosting (legacy) | [`api/config/config.sample.php`](api/config/config.sample.php) | Copy to `config/config.php` and fill in DB credentials, `admin_key`, `token_secret`, `install_key` |
| Android signing | Gradle env vars | `DXN_KEYSTORE*`, `DXN_CLIENT_KEYSTORE*`, or gitignored `.tooling/*.env` |
| GitHub Actions | [`.github/workflows/build.yml`](.github/workflows/build.yml) | Repository **Secrets and variables → Actions** (see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)) |

Minimum production values:

```bash
DXN_PIN=<unique shop PIN, not 2468>
DXN_ADMIN_KEY=$(openssl rand -hex 32)
DXN_CORS_ORIGINS=https://your-web-origin.example   # optional: same-origin is the default
```

The Worker refuses to serve requests with a missing/default PIN or a missing,
placeholder or short admin key (it returns `503`), so a secret left unset can
never silently become a publicly usable default. See [SECURITY.md](SECURITY.md).

## Repository layout

| Path | What it is |
|---|---|
| `server/` | Zero-dependency Node HTTP server: full API + PWA host + atomic JSON persistence (`server/lib/db.js`) |
| `worker/` | Cloudflare Worker + D1 deployment of the same API |
| `api/` | PHP 8 + MySQL flavour of the API — optional legacy deployment |
| `docs/` | The web app (ES modules, no build step), PWA manifest, service worker and deployment guide |
| `android/DXNStockpoint/core` | Shared Android library: API client, models, repository, encrypted token store, reusable UI |
| `android/DXNStockpoint/owner-app` | Owner app (`com.dxn.stockpoint`) — POS, stock, orders, admin |
| `android/DXNStockpoint/client-app` | Customer app (`com.dxn.stockpoint.client`) — shop, cart, account, tracking |
| `android/DXNStockpoint/suite-app` | Suite app (`com.dxn.stockpoint.suite`) — hosted suite WebView shell |
| `deploy/` | Oracle Cloud + Docker + Caddy production stack |
| `tests/` | API, client-logic and security-regression tests |
| `scripts/` | Static checks, Android contract verifiers, migration helpers |
| `.github/workflows/` | Server tests + Android builds, artefacts and releases |

> `backend/` is the retired v1 Node/SQLite server, kept for reference only.

## The web app (`docs/`)

An installable PWA built from plain ES modules and one stylesheet — no framework,
no build step, fully functional offline from the service-worker cache.

| Screen | What you can do |
|---|---|
| **Shop / storefront** | Customer-facing catalogue, cart, checkout — as viewer or signed-in customer |
| **My account** | Customer sign-in/sign-up, profile, order history, live order tracking |
| **Track order** | Public tracking by order number + phone |
| **Dashboard** | Today's sales, month-to-date, 7-day revenue chart, low-stock watch |
| **Point of sale** | Product grid, SKU/Enter fast-add, retail ↔ member pricing, sticky cart, held sales |
| **Orders** | History, receipts, status changes, SteadFast shipping, CSV export, queued-sale recovery |
| **Inventory** | Stock levels, movements ledger, product create/edit/archive, CSV export |
| **Customers** | Directory with order counts, spend and PV, WhatsApp deep links |
| **Reports** | Revenue by range, bestsellers, payment mix, CSV export |
| **Settings** | Server + SteadFast credentials, shop profile, PIN management, encrypted backup |

Extras: global search palette (`Ctrl+K`), `F2` jumps to the POS,
`Ctrl+Shift+D` toggles dark mode, light/dark theme follows the system, and a
cart drawer that works from any screen. The service worker precaches every
module, so the POS opens on a plane and sales sync later.

## Master suite

`docs/suite.html` (or the deployed `…/suite.html`) is the unified **DXN Suite**
shell — one rail combining Stockpoint, Flow (orders), Intelligence (dashboard
and reports) and PV Planner. Flow and Intelligence embed the real app screens,
so every workspace reads the same revision feed. The planner is also a
first-class Stockpoint route (`./index.html#/pv`, `Ctrl+4`).

## Android apps

All apps live in one Gradle project and share `:core`.

| App | Package | Use it for |
|---|---|---|
| Owner | `com.dxn.stockpoint` | Counter sales, stock takes, order status, customer desk, admin panel |
| Customer | `com.dxn.stockpoint.client` | Catalogue, cart, DXN member pricing, account, history, tracking |
| Suite | `com.dxn.stockpoint.suite` | Stockpoint POS, Flow orders, Intelligence dashboard, PV Planner |

```bash
cd android/DXNStockpoint
./scripts/new-client-keystore.sh           # once: customer signing key
./scripts/new-suite-keystore.sh            # once: suite signing key
./scripts/build-apps.sh --release --api-url https://shop.example.com/
./scripts/build-apps.sh --release --api-url https://shop.example.com/ --aab
./scripts/build-apps.sh --debug --client-only
./scripts/bump-version.sh 3.4.0
```

Release builds refuse the `shop.example.com` placeholder unless
`--allow-placeholder` is passed. Signing credentials come from `DXN_*`
environment variables or gitignored `.tooling/*.env` files. Release builds are
minified with R8, HTTPS-only, backups disabled and no cleartext traffic. The
bearer token is encrypted with a device-generated Android Keystore key.

PowerShell equivalents (`build-apps.ps1`, `new-client-keystore.ps1`,
`bump-version.ps1`) are included for Windows.

## Deploy for real

Full walkthroughs: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) and
[deploy/README.md](deploy/README.md).

1. **Cloudflare Workers + D1** — global edge API, no server to maintain. Set the
   secrets with `wrangler secret put`, then `wrangler deploy`.
2. **Oracle Cloud Always Free VM** — Docker + Caddy with automatic HTTPS;
   `sudo bash deploy/oracle-bootstrap.sh`, then `./deploy/deploy.sh`.
3. **Shop PC / LAN** — `npm start` or `start-lan.cmd`; no internet required.
4. **PHP shared hosting** — legacy only; see the installer notes in
   [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
5. **GitHub Pages** — web app only; set the API base in Settings or in the
   `dxn-api-base` meta tag in `docs/index.html`.

> The PHP API implements the original contract only. Split payments, returns,
> staff RBAC, audit, expenses, snapshots/rollback and v4 sync are Node-only.
> See [ARCHITECTURE.md](ARCHITECTURE.md).

## Troubleshooting

| Symptom | Fix |
|---|---|
| Sync pill says *Offline* | Settings → *Test connection*; check the API origin and that the server is running |
| Worker returns `503` | A required secret is missing — see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) |
| Orders missing after a sale | Check the queued-sale card on Orders; retry after a stock fix |
| Wrong prices at the till | Toggle *Member pricing* on the POS screen |
| PIN not accepted | Confirm the PIN configured at install time; change it from Settings → Access |

## Licence

Private project for DXN stockpoint operations.
