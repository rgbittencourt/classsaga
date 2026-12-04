import test from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import { createClassClavisAuthorizer, verifyClassClavisGrant } from '../src/classclavis-authorization.mjs';

const { privateKey, publicKey } = generateKeyPairSync('ed25519');
const publicJwk = { ...publicKey.export({ format: 'jwk' }), kid: 'test-key', alg: 'EdDSA', use: 'sig' };
const now = new Date('2026-12-03T12:00:00Z');

function grant(overrides = {}) {
  const header = Buffer.from(JSON.stringify({ alg: 'EdDSA', typ: 'JWT', kid: 'test-key' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({
    sub: 'teacher-1', aud: 'classsaga', scope: ['notebook.analytics.read'], resource: 'course:lab',
    nbf: '2026-12-03T11:55:00Z', exp: '2026-12-03T12:05:00Z', ...overrides,
  })).toString('base64url');
  const signature = sign(null, Buffer.from(`${header}.${payload}`), privateKey).toString('base64url');
  return `${header}.${payload}.${signature}`;
}

function fakeFetch(decision = { allowed: true, grantToken: grant() }) {
  return async (url, options) => {
    if (String(url).endsWith('/jwks')) return Response.json({ keys: [publicJwk] });
    assert.equal(String(url), 'https://clavis.example/api/v1/authorizations/check');
    assert.equal(options.headers.Authorization, 'Bearer portal-session');
    assert.deepEqual(JSON.parse(options.body), { app: 'classsaga', capability: 'notebook.analytics.read', resourceId: 'course:lab' });
    return Response.json(decision);
  };
}

test('recalcula licença no ClassClavis e valida a concessão assinada', async () => {
  const authorize = createClassClavisAuthorizer({ apiBase: 'https://clavis.example/api/v1', fetchImpl: fakeFetch(), now: () => now });
  const result = await authorize({ portalToken: 'portal-session', resourceId: 'course:lab' });
  assert.equal(result.ok, true);
  assert.equal(result.grant.aud, 'classsaga');
});

test('nega decisão negativa sem aceitar token', async () => {
  const authorize = createClassClavisAuthorizer({ apiBase: 'https://clavis.example/api/v1', fetchImpl: fakeFetch({ allowed: false, reason: 'application_not_licensed' }), now: () => now });
  assert.deepEqual(await authorize({ portalToken: 'portal-session', resourceId: 'course:lab' }), { ok: false, status: 403, reason: 'application_not_licensed' });
});

test('recusa público, capacidade, recurso, validade ou assinatura incorretos', async () => {
  const base = { apiBase: 'https://clavis.example/api/v1', fetchImpl: fakeFetch(), now, resourceId: 'course:lab' };
  assert.equal((await verifyClassClavisGrant(grant({ aud: 'outro' }), base)).reason, 'invalid_grant_audience');
  assert.equal((await verifyClassClavisGrant(grant({ scope: ['app.launch'] }), base)).reason, 'invalid_grant_scope');
  assert.equal((await verifyClassClavisGrant(grant({ resource: 'course:other' }), base)).reason, 'invalid_grant_resource');
  assert.equal((await verifyClassClavisGrant(grant({ exp: '2026-12-03T11:59:59Z' }), base)).reason, 'inactive_grant');
  assert.equal((await verifyClassClavisGrant(`${grant().slice(0, -1)}x`, base)).reason, 'invalid_grant_signature');
});
