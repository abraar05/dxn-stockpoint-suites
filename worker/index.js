/**
 * Cloudflare Worker entry point for the DXN StockPoint API.
 * Storage: Cloudflare D1 (SQLite) via the DB binding, holding the whole
 * shop document as one JSON row so the existing Database logic is reused.
 */
import { Database } from '../server/lib/db.js';
import { createApi } from '../server/lib/api.js';
import { RateLimiter } from '../server/lib/security.js';

let db = null;
let handleApi = null;
let initPromise = null;

async function init(env) {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const database = new Database({
      dataDir: null,
      catalogPath: null,
      pin: env.DXN_PIN || '2468',
      adminKey: env.DXN_ADMIN_KEY || '',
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
