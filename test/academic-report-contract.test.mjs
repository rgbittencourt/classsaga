import test from 'node:test';
import assert from 'node:assert/strict';
import { toSafeAcademicReport, validateAcademicReport } from '../src/academic-report-contract.mjs';

const report = {
  schemaVersion: 1,
  sourceSystem: 'moodle',
  snapshotId: 'snapshot-2026-12-14',
  generatedAt: '2026-12-14T18:00:00-03:00',
  context: { platformId: 'moodle-ifsc', courseId: 'PCT0111', cohortId: '2026-2' },
  activities: [{
    activityId: 'quiz-01', title: 'Recuperação de conceitos', type: 'quiz', itemVersion: 'item-v2', objectiveIds: ['obj-01'],
    applications: [
      { kind: 'initial', date: '2026-12-01', participants: 30, averagePercent: 58, completionPercent: 93 },
      { kind: 'retake', date: '2026-12-08', participants: 27, averagePercent: 76, completionPercent: 90 },
    ],
    itemAnalytics: [{ itemId: 'item-01', itemVersion: 'v2', objectiveId: 'obj-01', bloom: 'Analisar', responseCount: 30, difficulty: 0.58, discrimination: 0.32, distractors: [{ optionId: 'B', selectionPercent: 27, misconception: 'Confunde correlação com causalidade' }] }],
  }],
};

test('aceita relatório agregado proveniente do Moodle', () => {
  assert.equal(validateAcademicReport(report).ok, true);
  const safe = toSafeAcademicReport({ ...report, ignored: 'não é preservado' });
  assert.equal(safe.ok, true);
  assert.equal(safe.report.sourceSystem, 'moodle');
  assert.equal(safe.report.activities[0].applications.length, 2);
  assert.equal('ignored' in safe.report, false);
});

test('aceita o SIGAA como fonte acadêmica oficial', () => {
  assert.equal(validateAcademicReport({ ...report, sourceSystem: 'sigaa' }).ok, true);
});

test('recusa ClassElenchos como fonte de resultados', () => {
  const result = validateAcademicReport({ ...report, sourceSystem: 'classelenchos' });
  assert.equal(result.ok, false);
  assert.match(result.errors.join(' '), /moodle ou sigaa/);
});

test('recusa respostas, notas individuais e identificação estudantil', () => {
  for (const forbidden of [{ students: [] }, { answerText: 'resposta' }, { grades: [8, 9] }, { email: 'estudante@example.org' }]) {
    const result = validateAcademicReport({ ...report, ...forbidden });
    assert.equal(result.ok, false);
    assert.match(result.errors.join(' '), /identificação estudantil/);
  }
});

test('preserva somente análises agregadas dos itens', () => {
  const safe = toSafeAcademicReport(report);
  assert.equal(safe.report.activities[0].itemAnalytics[0].difficulty, 0.58);
  assert.equal(safe.report.activities[0].itemAnalytics[0].distractors[0].selectionPercent, 27);
});

