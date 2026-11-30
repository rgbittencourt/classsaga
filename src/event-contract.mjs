export const EVENT_SCHEMA_VERSION = 1;

export const EVENT_TYPES = Object.freeze([
  'lesson.opened', 'lesson.closed', 'session.heartbeat',
  'annotation.highlight.created', 'annotation.highlight.deleted',
  'annotation.note.created', 'annotation.postit.created', 'annotation.drawing.created',
  'media.started', 'media.progressed', 'media.completed',
  'link.opened', 'activity.started', 'activity.attempted', 'activity.completed', 'grade.recorded',
  'print.requested', 'print.flow_closed', 'export.pdf.generated', 'export.csv.generated',
  'device.session_classified',
]);

export function validateLearningEvent(event) {
  const errors = [];
  if (event?.schemaVersion !== EVENT_SCHEMA_VERSION) errors.push('schemaVersion deve ser 1.');
  if (!EVENT_TYPES.includes(event?.type)) errors.push('type não é reconhecido pelo ClassSaga.');
  for (const field of ['id', 'occurredAt']) if (!String(event?.[field] || '').trim()) errors.push(`${field} é obrigatório.`);
  for (const field of ['platformId', 'courseId', 'resourceId', 'actorId']) {
    if (!String(event?.context?.[field] || '').trim()) errors.push(`context.${field} é obrigatório.`);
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
      data: structuredClone(event.data || {}),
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
