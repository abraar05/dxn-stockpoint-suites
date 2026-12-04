/**
 * Security regressions: production deployments must fail closed when their
 * secrets are missing, and persisted session tokens must not be replayable
 * straight out of a copied database file.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { validateWorkerEnv } from '../worker/index.js';
import { Database } from '../server/lib/db.js';
import { hashToken } from '../server/lib/util.js';
import { validateProductionSecrets } from '../server/lib/security.js';

const goodEnv = () => ({ DXN_PIN: 'a-strong-shop-pin', DXN_ADMIN_KEY: 'a'.repeat(48) });

test('Node production pre-flight rejects dev secrets and explains why', () => {
  const dev = { pin: '2468', adminKey: 'local-dev-admin-key-change-me', production: true };
  const result = validateProductionSecrets(dev);
  assert.equal(result.ok, false);
  assert.equal(result.errors.length, 2);

  assert.equal(validateProductionSecrets({ ...dev, production: false }).ok, true);
  const good = validateProductionSecrets({
    pin: 'unique-pin', adminKey: 'a'.repeat(48), production: true,
    trustProxy: true, corsOrigins: ['https://shop.example.com'],
  });
  assert.equal(good.ok, true);
  assert.deepEqual(good.warnings, []);

  const relaxed = validateProductionSecrets({
    pin: 'unique-pin', adminKey: 'short', production: true,
    trustProxy: false, corsOrigins: ['*'],
  });
  assert.equal(relaxed.ok, true);
  assert.equal(relaxed.warnings.length, 3);
});

test('worker refuses missing, default, placeholder and weak credentials', () => {
  assert.equal(validateWorkerEnv({}).ok, false);
  assert.equal(validateWorkerEnv({ DXN_PIN: '2468', DXN_ADMIN_KEY: 'a'.repeat(48) }).ok, false);
  assert.equal(validateWorkerEnv({ DXN_PIN: 'strong-pin' }).ok, false);
  assert.equal(validateWorkerEnv({ DXN_PIN: 'strong-pin', DXN_ADMIN_KEY: 'change-me-please' }).ok, false);
  assert.equal(validateWorkerEnv({ DXN_PIN: 'strong-pin', DXN_ADMIN_KEY: 'short' }).ok, false);
  assert.equal(validateWorkerEnv(goodEnv()).ok, true);
});

test('developer opt-out is explicit and keeps local defaults usable', () => {
  const result = validateWorkerEnv({ DXN_ALLOW_INSECURE_DEFAULTS: '1' });
  assert.equal(result.ok, true);
  assert.equal(result.relaxed, true);
});

test('an unconfigured worker answers 503 instead of serving the API', async () => {
  const worker = (await import('../worker/index.js')).default;
  const request = new Request('https://example.com/api/v1/health');
  const response = await worker.fetch(request, {}, { waitUntil() {} });
  assert.equal(response.status, 503);
  const body = await response.json();
  assert.equal(body.success, false);
  assert.equal(body.error.code, 'missing_pin');
});

test('new sessions store a digest, not the bearer token', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dxn-security-'));
  try {
    const db = new Database({ dataDir: dir, pin: '2468', adminKey: 'test-admin-key' });
    const { token } = db.login('2468');
    const session = db.data.sessions.at(-1);
    assert.equal(session.token, undefined);
    assert.equal(session.token_hash, hashToken(token));
    assert.equal(JSON.stringify(db.data).includes(token), false);
    assert.ok(db.verifyToken(token));
    db.logout(token);
    assert.equal(db.verifyToken(token), null);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('legacy plaintext sessions still verify and are upgraded on logout', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dxn-security-legacy-'));
  try {
    const db = new Database({ dataDir: dir, pin: '2468', adminKey: 'test-admin-key' });
    const legacy = 'legacy-token-value';
    db.data.sessions.push({
      token: legacy,
      created_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + 60000).toISOString(),
      role: 'ADMIN',
    });
    assert.ok(db.verifyToken(legacy));
    db.logout(legacy);
    assert.equal(db.verifyToken(legacy), null);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
