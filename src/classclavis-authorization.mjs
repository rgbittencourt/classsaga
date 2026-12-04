import { createPublicKey, verify as verifySignature } from 'node:crypto';

export const CLASSSAGA_CAPABILITY = 'notebook.analytics.read';

export function createClassClavisAuthorizer({
  apiBase,
  fetchImpl = fetch,
  now = () => new Date(),
} = {}) {
  const base = String(apiBase || '').replace(/\/$/, '');
  if (!base) throw new Error('CLASSCLAVIS_API_BASE é obrigatório.');

  return async function authorize({ portalToken, resourceId }) {
    if (!portalToken) return denied('missing_portal_token');
    if (!resourceId) return denied('missing_resource_id');

    let response;
    try {
      response = await fetchImpl(`${base}/authorizations/check`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${portalToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          app: 'classsaga',
          capability: CLASSSAGA_CAPABILITY,
          resourceId,
        }),
      });
    } catch {
      return denied('classclavis_unavailable', 503);
    }

    if (!response.ok) return denied('classclavis_rejected_session', response.status === 401 ? 401 : 503);
    const decision = await response.json();
    if (!decision.allowed || !decision.grantToken) return denied(decision.reason || 'authorization_denied', 403);

    const verification = await verifyClassClavisGrant(decision.grantToken, {
      apiBase: base,
      fetchImpl,
      now: now(),
      resourceId,
    });
    if (!verification.ok) return denied(verification.reason, 403);
    return { ok: true, status: 200, grant: verification.payload };
  };
}

export async function verifyClassClavisGrant(token, { apiBase, fetchImpl = fetch, now = new Date(), resourceId } = {}) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return invalid('invalid_grant_format');

  let header;
  let payload;
  try {
    header = JSON.parse(Buffer.from(parts[0], 'base64url'));
    payload = JSON.parse(Buffer.from(parts[1], 'base64url'));
  } catch {
    return invalid('invalid_grant_payload');
  }

  if (header.alg !== 'EdDSA' || !header.kid) return invalid('invalid_grant_header');
  let jwksResponse;
  try {
    jwksResponse = await fetchImpl(`${String(apiBase).replace(/\/$/, '')}/jwks`);
  } catch {
    return invalid('classclavis_jwks_unavailable');
  }
  if (!jwksResponse.ok) return invalid('classclavis_jwks_unavailable');
  const jwks = await jwksResponse.json();
  const jwk = jwks.keys?.find((candidate) => candidate.kid === header.kid && candidate.kty === 'OKP' && candidate.crv === 'Ed25519');
  if (!jwk) return invalid('unknown_signing_key');

  let signatureValid = false;
  try {
    signatureValid = verifySignature(
      null,
      Buffer.from(`${parts[0]}.${parts[1]}`),
      createPublicKey({ key: jwk, format: 'jwk' }),
      Buffer.from(parts[2], 'base64url'),
    );
  } catch {
    return invalid('invalid_grant_signature');
  }
  if (!signatureValid) return invalid('invalid_grant_signature');

  const instant = now instanceof Date ? now : new Date(now);
  if (payload.aud !== 'classsaga') return invalid('invalid_grant_audience');
  if (!Array.isArray(payload.scope) || !payload.scope.includes(CLASSSAGA_CAPABILITY)) return invalid('invalid_grant_scope');
  if (payload.resource !== resourceId) return invalid('invalid_grant_resource');
  if (!validAt(payload.nbf, payload.exp, instant)) return invalid('inactive_grant');
  return { ok: true, payload };
}

function validAt(notBefore, expiresAt, instant) {
  const nbf = new Date(notBefore);
  const exp = new Date(expiresAt);
  return !Number.isNaN(nbf.getTime()) && !Number.isNaN(exp.getTime()) && nbf <= instant && instant < exp;
}

function invalid(reason) {
  return { ok: false, reason };
}

function denied(reason, status = reason.startsWith('missing_') ? 401 : 403) {
  return { ok: false, status, reason };
}
