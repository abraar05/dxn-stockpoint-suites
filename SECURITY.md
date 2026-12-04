# Security

This file records the security review of the Stockpoint codebase, what was
changed, and the policy for handling credentials. It is intentionally written
so it can be shared with a reviewer without revealing any secret value.

## Review scope

- `server/` — Node API, JSON persistence, auth/RBAC and rate limiting
- `worker/` — Cloudflare Worker + D1 deployment of the same API
- `api/` — PHP 8 + MySQL legacy API, installer and config loader
- `docs/` — web PWA, offline PIN hashing, encrypted backups, token storage
- `android/DXNStockpoint/` — Android Keystore token storage and build config
- `.github/workflows/`, `deploy/` — CI secrets and production deployment

Verification: `npm test` (45 passing) and `npm run check` (module/PWA checks).

## Findings and status

| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | Critical | Cloudflare Worker fell back to the documented PIN `2468` and an empty admin key whenever `DXN_PIN` / `DXN_ADMIN_KEY` were unset. A misconfiguration would publish a wide-open API. | **Fixed** — `validateWorkerEnv()` rejects missing, default, placeholder and short credentials; every API request returns `503` until they are set. An explicit `DXN_ALLOW_INSECURE_DEFAULTS=1` is required for local development. |
| 2 | High | PHP `Config` shipped known default `admin_key` (`change-me-please`) and `install_key` (`install-me`). A partial config file granted machine-admin access. | **Fixed** — defaults are empty; `Config::adminKey()` / `installKey()` reject placeholders; `tokenSecret()` fails closed instead of signing with an empty secret. |
| 3 | High | PHP installer accepted the install key in the URL (`?key=…`), accepted an empty key as valid, and could be re-run indefinitely to reset the shop PIN. | **Fixed** — key is entered in a POST form only, an unset key fails closed, re-installation is blocked after the first run, and the page tells the operator to delete the installer. |
| 4 | Medium | Node sessions stored bearer tokens in plaintext in `server/data/db.json`; a copied backup was replayable as a live login. | **Fixed** — new sessions store only a SHA-256 digest; verification uses constant-time comparison; legacy plaintext rows remain valid until expiry and are upgraded on logout. |
| 5 | Medium | Offline staff PIN hashes used one SHA-256 round with a fixed salt, which is cheap to brute-force from a stolen device backup. | **Fixed** — PBKDF2-SHA256 (150 000 iterations) with a fresh 16-byte random salt per hash; existing `sha256$` / `fnv1a$` hashes still verify, and every PIN change upgrades the stored hash. |
| 6 | Low | CI restored Android signing keystores onto the runner and left them there. | **Fixed** — a final `if: always()` step deletes the temporary keystores. |
| 7 | Low | Web bearer token is kept in `localStorage`, so any XSS on the web origin could read it. | **Accepted tradeoff** for an offline-first PWA. Mitigations: no third-party scripts, service worker limited to same-origin precache modules, CSP/frame protections on the API, short-lived tokens, and encrypted token storage in the native apps. A move to non-extractable WebCrypto keys would break silent offline sign-in. |
| 8 | Medium | Courier webhooks changed order status without authentication when no webhook token was configured (both Node and PHP). | **Fixed** — webhooks fail closed with `401` unless a token is configured and matches. |
| 9 | Info | The PHP config sample permits `allowed_origins = '*'`. | **Documented** — production deployments should list exact browser origins; deployment guide includes this in the checklist. |
| 10 | Low | The customer app's PV planner opened a hard-coded third-party GitHub Pages URL inside a JavaScript-enabled WebView, ignoring the shop server the user configured. | **Fixed** — the WebView now loads `/#/pv` from the configured shop origin, disables file access, and shows a settings prompt instead of loading when no server URL is set. |

No credential values from the deployment brief were found in the working tree
or in git history, and none were copied into source, docs or tests.

## Secret handling policy

1. **Environment only.** Application code reads `DXN_PIN`, `DXN_ADMIN_KEY`,
   `DXN_TOKEN_SECRET`, `DXN_INSTALL_KEY` and DB credentials from the environment
   (or, for Cloudflare, from `wrangler secret`). Repository files contain
   placeholders only.
2. **Never in URLs.** The PHP installer key is submitted in a POST body. Query
   strings are persisted in access logs, browser history and `Referer` headers.
3. **Never in git.** `.env`, `deploy/.env`, PHP `config.php`, keystores and
   `.tooling/*.env` are gitignored. Commit the `*.example` templates instead.
4. **Least privilege.** Shop staff use individual role-scoped PINs; the static
   admin key is only for machine-to-machine scripts and CI.
5. **Rotate on exposure.** Treat any secret pasted into a chat, ticket or
   screenshot as compromised and rotate it.

## Rotation steps

| Secret | Rotation |
|---|---|
| Cloudflare `DXN_PIN` / `DXN_ADMIN_KEY` | `wrangler secret put <NAME>`; new requests enforce the new value immediately. Invalidates existing sessions if you also rotate `DXN_TOKEN_SECRET`. |
| Node / Docker `DXN_PIN` / `DXN_ADMIN_KEY` | Update `.env` on the host, then restart the service. Existing sessions stay valid until expiry unless the PIN is changed through Settings. |
| PHP `token_secret` / `admin_key` | Edit `config/config.php`, then restart PHP if it runs under FPM. Rotating `token_secret` invalidates all currently issued bearer tokens. |
| PHP `install_key` | Edit `config/config.php`; no restart needed. |
| Android signing keys | Generate a new keystore with the scripts in `android/DXNStockpoint/scripts`, update the GitHub Secrets, rebuild and ship a new release. Existing installs keep their old signing identity until they update. |
| SteadFast API credentials | Change in the Settings screen; the values are stored server-side and are never returned by the public settings endpoint. |

If a secret was exposed publicly, rotate it **before** doing anything else —
including before applying code fixes.
