export function analyzeAcademicReport(report) {
  const insights = [];
  for (const activity of report?.activities || []) {
    analyzeApplications(activity, insights);
    analyzeItems(activity, insights);
  }
  if (report?.sourceSystem === 'sigaa' && !(report.activities || []).some((activity) => activity.itemAnalytics?.length)) {
    insights.push({ level: 'information', dimension: 'limite da fonte', message: 'O SIGAA forneceu resultados gerais, mas não dados por questão. Analise evolução e participação sem atribuir dificuldade a itens específicos.' });
  }
  return insights;
}

function analyzeApplications(activity, insights) {
  const initial = activity.applications?.find((application) => application.kind === 'initial');
  const later = [...(activity.applications || [])].reverse().find((application) => application.kind !== 'initial');
  if (initial?.completionPercent < 70) insights.push({ level: 'attention', dimension: 'participação', activityId: activity.activityId, message: `A conclusão inicial de “${activity.title}” ficou abaixo de 70%. Verifique acesso, prazo, clareza das instruções e carga antes de interpretar o desempenho.` });
  if (initial && later) {
    const change = later.averagePercent - initial.averagePercent;
    insights.push({ level: change >= 10 ? 'positive' : change <= 0 ? 'attention' : 'information', dimension: 'retomada', activityId: activity.activityId, message: change >= 10 ? `A média aumentou ${round(change)} pontos percentuais após a retomada. Combine esse sinal com os objetivos e os itens para identificar o que se consolidou.` : change <= 0 ? `A média não avançou após a retomada. Reexamine a estratégia de ensino e se a nova aplicação avaliou o mesmo objetivo em condições comparáveis.` : `A média avançou ${round(change)} pontos percentuais. O ganho é discreto; observe quais objetivos e itens ainda concentram dificuldade.` });
  }
}

function analyzeItems(activity, insights) {
  for (const item of activity.itemAnalytics || []) {
    if (item.difficulty < .3) insights.push({ level: 'attention', dimension: 'dificuldade do item', activityId: activity.activityId, itemId: item.itemId, message: `O item ${item.itemId} teve menos de 30% de acerto. Verifique alinhamento ao objetivo, ensino anterior, enunciado e gabarito antes de concluir que houve baixa aprendizagem.` });
    if (item.discrimination < .2) insights.push({ level: 'attention', dimension: 'qualidade do item', activityId: activity.activityId, itemId: item.itemId, message: `O item ${item.itemId} apresentou discriminação baixa. Revise pistas, ambiguidade e funcionamento das alternativas antes de reutilizá-lo.` });
    const frequent = [...(item.distractors || [])].sort((a, b) => b.selectionPercent - a.selectionPercent)[0];
    if (frequent?.selectionPercent >= 20) insights.push({ level: 'information', dimension: 'concepção recorrente', activityId: activity.activityId, itemId: item.itemId, message: `O distrator ${frequent.optionId} foi escolhido por ${round(frequent.selectionPercent)}% das respostas${frequent.misconception ? ` e representa a ideia “${frequent.misconception}”` : ''}. Use esse padrão para planejar uma explicação ou exemplo contrastante.` });
  }
}

const round = (value) => Math.round(value * 10) / 10;

