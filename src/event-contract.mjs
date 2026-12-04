export const EVENT_SCHEMA_VERSION = 2;

export const EVENT_TYPES = Object.freeze([
  'lesson.opened', 'lesson.closed', 'session.heartbeat',
  'annotation.highlight.created', 'annotation.highlight.deleted',
  'annotation.note.created', 'annotation.postit.created', 'annotation.drawing.created',
  'media.started', 'media.progressed', 'media.completed',
  'link.opened',
  'print.requested', 'print.flow_closed', 'export.pdf.generated', 'export.csv.generated',
  'device.session_classified',
]);

export function validateLearningEvent(event) {
  const errors = [];
  if (event?.schemaVersion !== EVENT_SCHEMA_VERSION) errors.push('schemaVersion deve ser 2.');
  if (!EVENT_TYPES.includes(event?.type)) errors.push('type não é reconhecido pelo ClassSaga.');
  if (!isOpaqueId(event?.id)) errors.push('id deve ser um identificador opaco válido.');
  if (!isValidInstant(event?.occurredAt)) errors.push('occurredAt deve ser uma data válida.');
  for (const field of ['platformId', 'courseId', 'resourceId', 'actorId']) {
    if (!isOpaqueId(event?.context?.[field])) errors.push(`context.${field} deve ser um identificador opaco válido.`);
  }
  for (const field of ['sessionId', 'cohortId']) {
    if (event?.context?.[field] && !isOpaqueId(event.context[field])) errors.push(`context.${field} deve ser um identificador opaco válido.`);
  }
  if (event?.privateContent !== undefined) errors.push('privateContent não pode ser enviado ao ClassSaga.');
  if (containsForbiddenPrivateText(event?.data)) errors.push('O evento contém texto privado de anotação ou post-it.');
  return { ok: errors.length === 0, errors };
}

export function toSafeLearningEvent(event) {
  const validation = validateLearningEvent(event);
  if (!validation.ok) return { ok: false, errors: validation.errors };
  return {
    ok: true,
    event: {
      schemaVersion: EVENT_SCHEMA_VERSION,
      id: String(event.id), type: event.type, occurredAt: new Date(event.occurredAt).toISOString(),
      context: {
        platformId: String(event.context.platformId), courseId: String(event.context.courseId),
        resourceId: String(event.context.resourceId), actorId: String(event.context.actorId),
        sessionId: String(event.context.sessionId || ''), cohortId: String(event.context.cohortId || ''),
        device: normalizeDevice(event.context.device),
      },
      data: normalizeEventData(event.type, event.data),
    },
  };
}

function normalizeDevice(device = {}) {
  const allowedTypes = new Set(['desktop', 'smartphone', 'tablet', 'other']);
  const type = allowedTypes.has(device.type) ? device.type : 'other';
  return {
    type,
    osFamily: String(device.osFamily || 'não identificado'),
    browserFamily: String(device.browserFamily || 'não identificado'),
    viewportClass: String(device.viewportClass || ''),
  };
}

function containsForbiddenPrivateText(data) {
  if (!data || typeof data !== 'object') return false;
  const forbidden = new Set(['noteText', 'postitText', 'comment', 'handwritingText', 'answerText']);
  return Object.entries(data).some(([key, value]) => forbidden.has(key) || (value && typeof value === 'object' && containsForbiddenPrivateText(value)));
}

function isOpaqueId(value) {
  return /^[A-Za-z0-9._:-]{1,160}$/.test(String(value || ''));
}

function isValidInstant(value) {
  const date = new Date(value);
  return String(value || '').trim() !== '' && !Number.isNaN(date.getTime());
}

function normalizeEventData(type, data = {}) {
  const source = data && typeof data === 'object' ? data : {};
  const normalized = {};
  if (type.startsWith('annotation.')) {
    copyString(normalized, source, 'color', 32);
    if (source.position && typeof source.position === 'object') {
      normalized.position = {};
      copyInteger(normalized.position, source.position, 'paragraph', 0, 100000);
      copyInteger(normalized.position, source.position, 'page', 0, 100000);
      if (Object.keys(normalized.position).length === 0) delete normalized.position;
    }
  }
  if (type === 'session.heartbeat') copyInteger(normalized, source, 'activeSeconds', 0, 300);
  if (type.startsWith('media.')) {
    copyOpaqueId(normalized, source, 'mediaId');
    copyInteger(normalized, source, 'progressPercent', 0, 100);
    copyInteger(normalized, source, 'positionSeconds', 0, 86400);
  }
  if (type === 'link.opened') copyOpaqueId(normalized, source, 'linkId');
  if (type.startsWith('print.') || type.startsWith('export.')) copyString(normalized, source, 'source', 80);
  return normalized;
}

function copyOpaqueId(target, source, field) {
  const value = String(source[field] || '');
  if (/^[A-Za-z0-9._:-]{1,160}$/.test(value)) target[field] = value;
}

function copyString(target, source, field, maximumLength) {
  const value = String(source[field] || '').trim();
  if (value) target[field] = value.slice(0, maximumLength);
}

function copyInteger(target, source, field, minimum, maximum) {
  const value = Number(source[field]);
  if (Number.isInteger(value) && value >= minimum && value <= maximum) target[field] = value;
}
