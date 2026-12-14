import { createClassClavisAuthorizer } from './classclavis-authorization.mjs';

export function createClassSagaApi({ authorizer } = {}) {
  if (typeof authorizer !== 'function') throw new Error('authorizer é obrigatório.');

  return async function route(request) {
    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/api/v1/health') {
      return json({ status: 'ok', version: '0.9.0', dataMode: 'synthetic-only', authorizationMode: 'classclavis-enforce', academicReportSources: ['moodle', 'sigaa'], academicReportImportEnabled: false });
    }
    if (request.method === 'GET' && url.pathname === '/api/v1/reports/overview') {
      const authorization = await authorizer({
        portalToken: bearerToken(request.headers.get('authorization')),
        resourceId: url.searchParams.get('resourceId')?.trim(),
      });
      if (!authorization.ok) return json({ error: authorization.reason }, authorization.status);
      return json({
        resourceId: authorization.grant.resource,
        mode: 'foundation',
        source: 'synthetic-only',
        collectionEnabled: false,
        privateContentAccepted: false,
        indicators: [],
      });
    }
    return json({ error: 'not_found' }, 404);
  };
}

export function createConfiguredApi({ apiBase = process.env.CLASSCLAVIS_API_BASE, fetchImpl = fetch } = {}) {
  return createClassSagaApi({ authorizer: createClassClavisAuthorizer({ apiBase, fetchImpl }) });
}

function bearerToken(header) {
  const match = /^Bearer\s+(.+)$/i.exec(String(header || ''));
  return match?.[1] || '';
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
