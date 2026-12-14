import test from 'node:test';
import assert from 'node:assert/strict';
import { createClassSagaApi } from '../src/api.mjs';

test('expõe saúde sem dados reais e autorização em modo enforce', async () => {
  const route = createClassSagaApi({ authorizer: async () => ({ ok: true }) });
  const response = await route(new Request('https://saga.example/api/v1/health'));
  assert.deepEqual(await response.json(), { status: 'ok', version: '0.9.0', dataMode: 'synthetic-only', authorizationMode: 'classclavis-enforce', academicReportSources: ['moodle', 'sigaa'], academicReportImportEnabled: false });
});

test('nega relatório quando o ClassClavis nega', async () => {
  const route = createClassSagaApi({ authorizer: async () => ({ ok: false, status: 403, reason: 'application_not_licensed' }) });
  const response = await route(new Request('https://saga.example/api/v1/reports/overview?resourceId=course:lab', { headers: { Authorization: 'Bearer portal' } }));
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { error: 'application_not_licensed' });
});

test('retorna somente estrutura vazia após autorização válida', async () => {
  let received;
  const route = createClassSagaApi({ authorizer: async (input) => (received = input, { ok: true, grant: { resource: 'course:lab' } }) });
  const response = await route(new Request('https://saga.example/api/v1/reports/overview?resourceId=course:lab', { headers: { Authorization: 'Bearer portal-session' } }));
  assert.deepEqual(received, { portalToken: 'portal-session', resourceId: 'course:lab' });
  assert.deepEqual(await response.json(), { resourceId: 'course:lab', mode: 'foundation', source: 'synthetic-only', collectionEnabled: false, privateContentAccepted: false, indicators: [] });
});
