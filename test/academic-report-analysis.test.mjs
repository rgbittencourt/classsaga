import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeAcademicReport } from '../src/academic-report-analysis.mjs';

test('transforma resultados agregados em leituras pedagógicas cautelosas', () => {
  const insights = analyzeAcademicReport({ sourceSystem: 'moodle', activities: [{ activityId: 'quiz-01', title: 'Conceitos', applications: [{ kind: 'initial', averagePercent: 50, completionPercent: 95 }, { kind: 'retake', averagePercent: 68, completionPercent: 90 }], itemAnalytics: [{ itemId: 'item-1', difficulty: .25, discrimination: .1, distractors: [{ optionId: 'B', selectionPercent: 35, misconception: 'Generaliza um caso isolado' }] }] }] });
  assert.ok(insights.some((insight) => /aumentou 18/.test(insight.message)));
  assert.ok(insights.some((insight) => /menos de 30%/.test(insight.message)));
  assert.ok(insights.some((insight) => /discriminação baixa/.test(insight.message)));
  assert.ok(insights.some((insight) => /Generaliza um caso isolado/.test(insight.message)));
});

test('explicita o limite do SIGAA quando não há dados por questão', () => {
  const insights = analyzeAcademicReport({ sourceSystem: 'sigaa', activities: [{ activityId: 'prova-1', title: 'Prova presencial', applications: [{ kind: 'initial', averagePercent: 72, completionPercent: 100 }] }] });
  assert.ok(insights.some((insight) => /não dados por questão/.test(insight.message)));
});
