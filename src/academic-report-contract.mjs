export const ACADEMIC_REPORT_SCHEMA_VERSION = 1;
export const ACADEMIC_REPORT_SOURCES = Object.freeze(['moodle', 'sigaa']);

const activityTypes = new Set(['exercise', 'quiz', 'assignment', 'exam', 'attendance', 'other']);
const applicationKinds = new Set(['initial', 'retake', 'recovery']);
const forbiddenKeys = new Set(['student', 'students', 'studentName', 'email', 'answer', 'answerText', 'response', 'responses', 'rawGrade', 'grades']);

export function validateAcademicReport(report) {
  const errors = [];
  if (report?.schemaVersion !== ACADEMIC_REPORT_SCHEMA_VERSION) errors.push('schemaVersion deve ser 1.');
  if (!ACADEMIC_REPORT_SOURCES.includes(report?.sourceSystem)) errors.push('sourceSystem deve ser moodle ou sigaa.');
  if (!isOpaqueId(report?.snapshotId)) errors.push('snapshotId deve ser um identificador opaco válido.');
  if (!isValidInstant(report?.generatedAt)) errors.push('generatedAt deve ser uma data válida.');
  for (const field of ['platformId', 'courseId', 'cohortId']) {
    if (!isOpaqueId(report?.context?.[field])) errors.push(`context.${field} deve ser um identificador opaco válido.`);
  }
  if (!Array.isArray(report?.activities) || report.activities.length === 0) errors.push('activities deve conter ao menos uma atividade agregada.');
  if (containsForbiddenData(report)) errors.push('O relatório contém respostas, notas individuais ou identificação estudantil.');
  for (const [index, activity] of (report?.activities || []).entries()) validateActivity(activity, index, errors);
  return { ok: errors.length === 0, errors };
}

export function toSafeAcademicReport(report) {
  const validation = validateAcademicReport(report);
  if (!validation.ok) return { ok: false, errors: validation.errors };
  return {
    ok: true,
    report: {
      schemaVersion: ACADEMIC_REPORT_SCHEMA_VERSION,
      sourceSystem: report.sourceSystem,
      snapshotId: String(report.snapshotId),
      generatedAt: new Date(report.generatedAt).toISOString(),
      context: {
        platformId: String(report.context.platformId),
        courseId: String(report.context.courseId),
        cohortId: String(report.context.cohortId),
      },
      activities: report.activities.map(normalizeActivity),
    },
  };
}

function validateActivity(activity, index, errors) {
  const prefix = `activities[${index}]`;
  if (!isOpaqueId(activity?.activityId)) errors.push(`${prefix}.activityId deve ser um identificador opaco válido.`);
  if (!activityTypes.has(activity?.type)) errors.push(`${prefix}.type não é reconhecido.`);
  if (!String(activity?.title || '').trim()) errors.push(`${prefix}.title é obrigatório.`);
  if (activity?.itemVersion && !isOpaqueId(activity.itemVersion)) errors.push(`${prefix}.itemVersion deve ser opaco.`);
  if (!Array.isArray(activity?.applications) || activity.applications.length === 0) errors.push(`${prefix}.applications deve conter ao menos uma aplicação.`);
  for (const [applicationIndex, application] of (activity?.applications || []).entries()) {
    const applicationPrefix = `${prefix}.applications[${applicationIndex}]`;
    if (!applicationKinds.has(application?.kind)) errors.push(`${applicationPrefix}.kind não é reconhecido.`);
    if (!isDate(application?.date)) errors.push(`${applicationPrefix}.date deve usar AAAA-MM-DD.`);
    integerInRange(application?.participants, 0, 100000, `${applicationPrefix}.participants`, errors);
    numberInRange(application?.averagePercent, 0, 100, `${applicationPrefix}.averagePercent`, errors);
    numberInRange(application?.completionPercent, 0, 100, `${applicationPrefix}.completionPercent`, errors);
  }
  for (const [itemIndex, item] of (activity?.itemAnalytics || []).entries()) {
    const itemPrefix = `${prefix}.itemAnalytics[${itemIndex}]`;
    if (!isOpaqueId(item?.itemId)) errors.push(`${itemPrefix}.itemId deve ser opaco.`);
    integerInRange(item?.responseCount, 0, 100000, `${itemPrefix}.responseCount`, errors);
    numberInRange(item?.difficulty, 0, 1, `${itemPrefix}.difficulty`, errors);
    numberInRange(item?.discrimination, -1, 1, `${itemPrefix}.discrimination`, errors);
    for (const [distractorIndex, distractor] of (item?.distractors || []).entries()) {
      const distractorPrefix = `${itemPrefix}.distractors[${distractorIndex}]`;
      if (!isOpaqueId(distractor?.optionId)) errors.push(`${distractorPrefix}.optionId deve ser opaco.`);
      numberInRange(distractor?.selectionPercent, 0, 100, `${distractorPrefix}.selectionPercent`, errors);
    }
  }
}

function normalizeActivity(activity) {
  return {
    activityId: String(activity.activityId),
    title: String(activity.title).trim().slice(0, 200),
    type: activity.type,
    itemVersion: String(activity.itemVersion || ''),
    objectiveIds: Array.isArray(activity.objectiveIds) ? activity.objectiveIds.filter(isOpaqueId).slice(0, 20).map(String) : [],
    applications: activity.applications.map((application) => ({
      kind: application.kind,
      date: application.date,
      participants: Number(application.participants),
      averagePercent: Number(application.averagePercent),
      completionPercent: Number(application.completionPercent),
    })),
    itemAnalytics: Array.isArray(activity.itemAnalytics) ? activity.itemAnalytics.map((item) => ({
      itemId: String(item.itemId),
      itemVersion: String(item.itemVersion || ''),
      objectiveId: String(item.objectiveId || ''),
      bloom: String(item.bloom || '').slice(0, 40),
      responseCount: Number(item.responseCount),
      difficulty: Number(item.difficulty),
      discrimination: Number(item.discrimination),
      distractors: Array.isArray(item.distractors) ? item.distractors.map((distractor) => ({
        optionId: String(distractor.optionId),
        selectionPercent: Number(distractor.selectionPercent),
        misconception: String(distractor.misconception || '').slice(0, 240),
      })) : [],
    })) : [],
  };
}

function containsForbiddenData(value) {
  if (!value || typeof value !== 'object') return false;
  return Object.entries(value).some(([key, nested]) => forbiddenKeys.has(key) || containsForbiddenData(nested));
}

function isOpaqueId(value) {
  return /^[A-Za-z0-9._:-]{1,160}$/.test(String(value || ''));
}

function isValidInstant(value) {
  const date = new Date(value);
  return String(value || '').trim() !== '' && !Number.isNaN(date.getTime());
}

function isDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value || '')) && !Number.isNaN(new Date(`${value}T12:00:00Z`).getTime());
}

function integerInRange(value, minimum, maximum, field, errors) {
  if (!Number.isInteger(Number(value)) || Number(value) < minimum || Number(value) > maximum) errors.push(`${field} deve ser inteiro entre ${minimum} e ${maximum}.`);
}

function numberInRange(value, minimum, maximum, field, errors) {
  if (!Number.isFinite(Number(value)) || Number(value) < minimum || Number(value) > maximum) errors.push(`${field} deve estar entre ${minimum} e ${maximum}.`);
}

