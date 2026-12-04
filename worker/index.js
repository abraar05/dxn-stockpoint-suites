/**
 * Cloudflare Worker entry point for the DXN StockPoint API.
 * Storage: Cloudflare D1 (SQLite) via the DB binding, holding the whole
 * shop document as one JSON row so the existing Database logic is reused.
 */
import { Database } from '../server/lib/db.js';
import { createApi } from '../server/lib/api.js';
import { RateLimiter } from '../server/lib/security.js';

const DEFAULT_PIN = '2468';
const PLACEHOLDER_ADMIN_KEYS = new Set([
  '', 'local-dev-admin-key-change-me', 'change-me-please', 'change-me-long-random-string',
]);

/**
 * A Worker is a public endpoint: missing secrets must never silently fall back
 * to the documented bootstrap PIN or to an empty admin key. Local development
 * can opt out explicitly with DXN_ALLOW_INSECURE_DEFAULTS=1.
 */
export function validateWorkerEnv(env = {}) {
  if (env.DXN_ALLOW_INSECURE_DEFAULTS === '1' || env.DXN_ALLOW_INSECURE_DEFAULTS === true) {
    return { ok: true, relaxed: true };
  }
  if (!env.DXN_PIN || String(env.DXN_PIN) === DEFAULT_PIN) {
    return {
      ok: false,
      code: 'missing_pin',
      message: 'DXN_PIN is missing or still the default. Set it with: wrangler secret put DXN_PIN',
    };
  }
  const key = String(env.DXN_ADMIN_KEY || '');
  if (PLACEHOLDER_ADMIN_KEYS.has(key)) {
    return {
      ok: false,
      code: 'missing_admin_key',
      message: 'DXN_ADMIN_KEY is missing or a placeholder. Set it with: wrangler secret put DXN_ADMIN_KEY (use: openssl rand -hex 32)',
    };
  }
  if (key.length < 24) {
    return {
      ok: false,
      code: 'weak_admin_key',
      message: 'DXN_ADMIN_KEY must be at least 24 characters.',
    };
  }
  return { ok: true, relaxed: false };
}

let db = null;
let handleApi = null;
let initPromise = null;

async function init(env) {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const database = new Database({
      dataDir: null,
      catalogPath: null,
      pin: String(env.DXN_PIN || DEFAULT_PIN),
      adminKey: String(env.DXN_ADMIN_KEY || 'local-dev-admin-key-change-me'),
      d1: env.DB,
      deferLoad: true,
    });
    await database.initD1();
    const allowedOrigins = String(env.DXN_CORS_ORIGINS || '')
      .split(',').map((s) => s.trim()).filter(Boolean);
    const rateLimiter = new RateLimiter({ limit: 300, windowMs: 60 * 1000 });
    const handler = createApi({ db: database, options: { allowedOrigins, rateLimiter } });
    db = database;
    handleApi = handler;
    return { db: database, handleApi: handler };
  })();
  return initPromise;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) {
      return new Response('DXN StockPoint API. See /api/v1/health', { status: 404 });
    }
    const config = validateWorkerEnv(env);
    if (!config.ok) {
      return new Response(JSON.stringify({
        success: false,
        error: { code: config.code, message: config.message },
      }), { status: 503, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
    }
    const { db: database, handleApi: handler } = await init(env);

    const bodyText = request.method === 'GET' || request.method === 'HEAD'
      ? '' : await request.text().catch(() => '');
    const { req, res, getResponse } = createShim(request, url, bodyText);

    try {
      await handler(req, res, url);
    } catch (error) {
      if (!res._ended) {
        res.statusCode = 500;
        res._body = JSON.stringify({ success: false, message: error?.message || 'Server error' });
        res._ended = true;
      }
    }
    ctx.waitUntil(database.flushPersist());
    return getResponse();
  },
};

function createShim(request, url, bodyText) {
  const headersObj = {};
  for (const [k, v] of request.headers.entries()) headersObj[k.toLowerCase()] = v;
  if (!headersObj.host) headersObj.host = url.host;

  const listeners = { data: [], end: [] };
  const req = {
    method: request.method,
    url: request.url,
    headers: headersObj,
    socket: {
      remoteAddress: request.headers.get('cf-connecting-ip') || 'unknown',
      encrypted: true,
    },
    on(event, cb) {
      if (event === 'data' || event === 'end') {
        listeners[event].push(cb);
        // If body already available, emit on next microtask for 'end'.
        if (event === 'end') {
          queueMicrotask(() => {
            if (bodyText) {
              const chunk = new TextEncoder().encode(bodyText);
              for (const c of listeners.data) c(chunk);
            }
            for (const c of listeners.end) c();
          });
        }
      }
      return this;
    },
  };

  let statusCode = 200;
  const resHeaders = new Headers();
  let responseBody = '';
  let ended = false;

  const res = {
    _ended: false,
    _body: '',
    setHeader(name, value) { resHeaders.set(name, value); },
    writeHead(status, hdrs = {}) {
      statusCode = status;
      for (const [k, v] of Object.entries(hdrs)) resHeaders.set(k, v);
    },
    end(chunk) {
      if (ended) return;
      ended = true;
      this._ended = true;
      if (chunk) {
        responseBody += (typeof chunk === 'string' ? chunk : new TextDecoder().decode(chunk));
      }
      if (this._body) responseBody = this._body;
    },
    get headersSent() { return ended; },
  };

  // sync statusCode/body back
  Object.defineProperty(res, 'statusCode', {
    get() { return statusCode; },
    set(v) { statusCode = v; },
  });

  const getResponse = () => {
    if (!ended) {
      // Force end if handler didn't call end (shouldn't happen)
      res.end();
    }
    return new Response(responseBody || res._body, { status: statusCode, headers: resHeaders });
  };

  return { req, res, getResponse };
}
