import test from 'node:test';
import assert from 'node:assert/strict';
import { toSafeLearningEvent, validateLearningEvent } from '../src/event-contract.mjs';

const event = {
  schemaVersion: 2, id: 'evt-1', type: 'annotation.highlight.created', occurredAt: '2026-11-30T12:00:00-03:00',
  context: { platformId: 'moodle-ifsc', courseId: '2615', resourceId: 'tge101', actorId: 'opaque-14617', sessionId: 's1' },
  data: { selectedText: 'gestão educacional se torna digital', color: 'yellow', position: { paragraph: 3 } },
};

test('aceita indicador de destaque sem comentário privado', () => assert.equal(validateLearningEvent(event).ok, true));
test('recusa texto privado de nota', () => assert.equal(validateLearningEvent({ ...event, data: { noteText: 'minha reflexão' } }).ok, false));
test('normaliza evento seguro preservando identidade pseudônima', () => {
  const result = toSafeLearningEvent(event);
  assert.equal(result.ok, true);
  assert.equal(result.event.context.actorId, 'opaque-14617');
  assert.deepEqual(result.event.data, { color: 'yellow', position: { paragraph: 3 } });
});

test('recusa eventos brutos de notas no contrato de telemetria', () => {
  assert.equal(validateLearningEvent({ ...event, type: 'grade.recorded' }).ok, false);
  assert.equal(validateLearningEvent({ ...event, type: 'activity.attempted' }).ok, false);
});

test('descarta texto da aula, URL completa e campos desconhecidos', () => {
  const highlight = toSafeLearningEvent({ ...event, data: { ...event.data, url: 'https://example.test/?student=1', unknown: 'valor' } });
  assert.deepEqual(highlight.event.data, { color: 'yellow', position: { paragraph: 3 } });
  const link = toSafeLearningEvent({ ...event, type: 'link.opened', data: { linkId: 'article:12', url: 'https://example.test/private' } });
  assert.deepEqual(link.event.data, { linkId: 'article:12' });
});

test('recusa e-mail como identidade e data inválida', () => {
  assert.equal(validateLearningEvent({ ...event, context: { ...event.context, actorId: 'aluno@ifsc.edu.br' } }).ok, false);
  assert.equal(validateLearningEvent({ ...event, occurredAt: 'data-inválida' }).ok, false);
});
test('registra solicitação de impressão e dispositivo sem guardar user agent bruto', () => {
  const result = toSafeLearningEvent({ ...event, type: 'print.requested', context: { ...event.context, device: { type: 'smartphone', osFamily: 'Android', browserFamily: 'Chrome', userAgent: 'não deve ser copiado' } }, data: { source: 'lesson-print-button' } });
  assert.equal(result.ok, true);
  assert.equal(result.event.context.device.type, 'smartphone');
  assert.equal(result.event.context.device.osFamily, 'Android');
  assert.equal('userAgent' in result.event.context.device, false);
});
