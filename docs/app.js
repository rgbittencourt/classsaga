const lessonUrl = 'https://luislindner.github.io/moodle-ifsc/tedpro/TGE101/';
const defaultOrigin = { course: 'Tecnologias na Gestão Educacional', lesson: 'Semana 1 — Fundamentos' };
const students = {
  '14617': { name: 'Aluno 14617', summary: 'Percurso completo, com retornos aos conceitos de DIKW e governança após a atividade.', sessions: '4 sessões · 58min ativos · 100% da aula', journey: ['29/11 19:43 — abriu no desktop e leu até a seção 4', '29/11 20:04 — iniciou o primeiro vídeo; concluiu 87%', '29/11 20:18 — abriu o artigo de governança de dados', '29/11 20:44 — gerou PDF no desktop'], attention: '12 destaques em 7 trechos · 5 post-its em 4 regiões · 2 desenhos', media: '2 vídeos iniciados · 1 concluído · 2 links externos abertos', device: 'Desktop Windows/Chrome + smartphone iOS/Safari', print: '2 solicitações de impressão · 1 PDF gerado', activity: '3 de 3 atividades · média demonstrativa 8,7', signal: 'Engajamento consistente. Os retornos a DIKW após a atividade sugerem consulta produtiva, não necessariamente dificuldade.' },
  '623': { name: 'Aluno 623', summary: 'Leitura interrompida antes das seções finais e uma atividade ainda não realizada.', sessions: '2 sessões · 31min ativos · 68% da aula', journey: ['26/11 18:02 — abriu no smartphone e leu até conceitos fundamentais', '26/11 18:21 — iniciou vídeo; assistiu 42%', '27/11 18:05 — retomou em DIKW e avançou até governança', '27/11 18:11 — abriu o fluxo de impressão no Android'], attention: '7 destaques em 5 trechos · 2 post-its em 2 regiões · nenhum desenho', media: '1 vídeo iniciado · nenhum concluído · 1 artigo aberto', device: 'Smartphone Android/Chrome', print: '1 solicitação; conclusão física não confirmável', activity: '2 de 3 atividades · média demonstrativa 7,4', signal: 'Pode precisar de retomada. O abandono ocorre após a seção de governança; verificar extensão ou clareza da transição.' },
  '981': { name: 'Aluno 981', summary: 'Percurso quase completo, com leitura contínua e poucas interrupções.', sessions: '3 sessões · 43min ativos · 91% da aula', journey: ['27/11 21:12 — leu no tablet abertura e capítulos 1 a 3', '28/11 21:38 — retomou no desktop em governança', '28/11 22:05 — chegou à síntese e concluiu as atividades', '28/11 22:07 — gerou PDF no tablet'], attention: '9 destaques em 6 trechos · 1 post-it · 1 desenho', media: '2 vídeos iniciados e concluídos · 1 artigo aberto', device: 'Tablet iPadOS/Safari + desktop macOS/Safari', print: '1 PDF gerado', activity: '3 de 3 atividades · média demonstrativa 9,1', signal: 'Boa fluidez. O tempo de leitura abaixo da média e o alto desempenho sugerem material adequado a este perfil.' },
};
const deviceDetails = {
  desktop: { title: 'Desktop e notebook', rows: [['Aluno 14617', '3 sessões', 'Windows · Chrome', '47min · 100%'], ['Aluno 981', '1 sessão', 'macOS · Safari', '18min · 38%'], ['Outros 9 estudantes', '15 sessões', 'Windows/macOS/Linux', '4h 11min']] },
  smartphone: { title: 'Smartphones', rows: [['Aluno 623', '2 sessões', 'Android · Chrome', '31min · 68%'], ['Aluno 14617', '1 sessão', 'iOS · Safari', '11min · 24%'], ['Outros 6 estudantes', '10 sessões', 'Android/iOS', '1h 43min']] },
  tablet: { title: 'Tablets', rows: [['Aluno 981', '2 sessões', 'iPadOS · Safari', '25min · 53%'], ['Outros 3 estudantes', '4 sessões', 'Android/iPadOS', '54min']] },
};
const pedagogicalInsights = [
  ['Conteúdo', 'Conceitos fundamentais', 'Tempo e marcações altos', 'Adicionar exemplo visual da hierarquia DIKW'],
  ['Fluxo', 'Antes de governança de dados', 'Queda de 22% no alcance', 'Reduzir a seção anterior ou criar uma transição'],
  ['Mídia', 'Primeiro vídeo', 'Abandono concentrado em 04:12', 'Revisar o trecho ou inserir pergunta de retomada'],
  ['Estrutura', 'Seções finais', '39% não chegam à seção 10', 'Encurtar a aula ou dividir em duas partes'],
];
const details = {
  highlights: { title: 'Destaques realizados', privacy: 'O trecho original da aula pode ser exibido; comentários privados permanecem ocultos.', rows: [
    ['Capítulo 1', '“gestão educacional se torna digital”', '17 destaques · 12 estudantes', 'gestão educacional se torna digital'],
    ['Objetivos de aprendizagem', '“dado, informação, conhecimento e sabedoria”', '13 destaques · 9 estudantes', 'dado, informação, conhecimento e sabedoria'],
    ['Capítulo 3', '“governança de dados”', '8 destaques · 7 estudantes', 'governança de dados'],
  ]},
  postits: { title: 'Post-its inseridos', privacy: 'Mostramos onde foram colocados, nunca o texto escrito pelo estudante.', rows: [
    ['Capítulo 1', 'Após o parágrafo “o que muda quando a gestão educacional se torna digital”', '9 post-its · 7 estudantes', 'gestão educacional se torna digital'],
    ['Objetivos de aprendizagem', 'Ao lado do item “hierarquia DIKW”', '7 post-its · 6 estudantes', 'dado, informação, conhecimento e sabedoria'],
    ['Capítulo 3', 'Próximo ao trecho sobre governança de dados', '5 post-its · 4 estudantes', 'governança de dados'],
    ['Vídeo 1', 'Sobre a região do vídeo “Gestão e transformação digital”', '3 post-its · 3 estudantes', 'transformação digital'],
  ]},
  drawings: { title: 'Desenhos e escrita manuscrita', privacy: 'Mostramos somente a região ocupada; o traço e seu conteúdo permanecem privados.', rows: [
    ['Capítulo 1', 'Margem direita dos parágrafos introdutórios', '6 desenhos · 5 estudantes', 'gestão educacional se torna digital'],
    ['Objetivos de aprendizagem', 'Sobre o quadro de objetivos', '4 desenhos · 4 estudantes', 'objetivos de aprendizagem'],
    ['Capítulo 3', 'Junto ao diagrama de governança', '3 desenhos · 3 estudantes', 'governança de dados'],
  ]},
  links: { title: 'Links e artigos externos', privacy: 'O recurso acessado, o momento e a frequência podem ser registrados.', rows: [
    ['Artigo em PDF', 'Governança de dados na educação', '18 aberturas · 13 estudantes · 29/11/2026', 'governança de dados'],
    ['Leitura complementar', 'Pirâmide DIKW', '12 aberturas · 9 estudantes · 28/11/2026', 'dado, informação, conhecimento e sabedoria'],
    ['Referência externa', 'Transformação digital e gestão', '11 aberturas · 8 estudantes · 27/11/2026', 'transformação digital'],
  ]},
  videos: { title: 'Vídeos identificados', privacy: 'Registramos início, progresso e conclusão quando o reprodutor permite.', rows: [
    ['YouTube', 'Gestão e transformação digital', '14 iniciaram · 10 concluíram · média 6min 18s', 'transformação digital'],
    ['YouTube', 'Dados para decisão educacional', '11 iniciaram · 8 concluíram · média 4min 42s', 'governança de dados'],
  ]},
};

document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => showView(button.dataset.view)));
document.querySelectorAll('[data-detail]').forEach((button) => button.addEventListener('click', () => renderDetail(button.dataset.detail, true)));
document.getElementById('exportCsv').addEventListener('click', exportCsv);
document.getElementById('exportPdf').addEventListener('click', generatePedagogicalReport);
document.getElementById('showPrintLog').addEventListener('click', () => togglePanel('printLog'));
document.querySelectorAll('[data-device]').forEach((button) => button.addEventListener('click', () => renderDevice(button.dataset.device)));

document.querySelectorAll('.student-link').forEach((button) => button.addEventListener('click', () => {
  const student = document.getElementById('student');
  const match = [...student.options].find((option) => option.textContent === button.textContent);
  if (match) student.value = match.value;
  button.closest('tr').style.background = '#fff8ed';
  renderStudent(button.dataset.student, true);
}));
document.getElementById('student').addEventListener('change', (event) => {
  if (event.target.value !== 'all') { showView('students'); renderStudent(event.target.value, true); }
});
['course', 'lesson'].forEach((id) => document.getElementById(id).addEventListener('change', updateContextVisibility));

document.querySelectorAll('[data-demo-link]').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault(); renderDetail('links', true);
}));

function showView(id) {
  document.querySelectorAll('[data-view]').forEach((item) => item.classList.toggle('active', item.dataset.view === id));
  document.querySelectorAll('.view').forEach((view) => view.classList.toggle('active', view.id === id));
}

function renderDetail(type, scroll = false) {
  const detail = details[type];
  document.getElementById('detailTitle').textContent = detail.title;
  document.querySelector('#interactionDetail .privacy').textContent = detail.privacy;
  document.getElementById('detailBody').innerHTML = `<div class="detail-table">${detail.rows.map(([section, location, count, text]) => `<a target="_blank" rel="noreferrer" href="${textFragment(text)}">${originBadges()}<span class="type">${section}</span><b>${location}</b><small>${count}</small><em>Abrir no ponto da aula</em></a>`).join('')}</div>`;
  if (scroll) document.getElementById('interactionDetail').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function textFragment(text) { return `${lessonUrl}#:~:text=${encodeURIComponent(text)}`; }

function renderStudent(id = '14617', scroll = false) {
  const item = students[id] || students['14617'];
  document.getElementById('studentDetail').innerHTML = `<div class="student-head"><div><p class="eyebrow">Percurso selecionado</p><h2>${item.name}</h2><p>${item.summary}</p></div><span class="privacy">Sem textos privados</span></div><div class="student-cards"><article><small>Presença</small><b>${item.sessions}</b></article><article><small>Atenção</small><b>${item.attention}</b></article><article><small>Dispositivos</small><b>${item.device}</b></article><article><small>Impressão/PDF</small><b>${item.print}</b></article><article><small>Mídia e links</small><b>${item.media}</b></article><article><small>Atividades</small><b>${item.activity}</b></article></div><div class="grid"><article class="panel"><p class="eyebrow">Linha do tempo</p><h2>Sessões e percurso</h2><ol class="timeline">${item.journey.map((step) => `<li>${step}</li>`).join('')}</ol></article><article class="panel insight"><p class="eyebrow">Leitura pedagógica</p><h2>Sinal para acompanhamento</h2><p>${item.signal}</p><a target="_blank" rel="noreferrer" href="${lessonUrl}">Abrir a aula completa</a></article></div>`;
  if (scroll) document.getElementById('studentDetail').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderDevice(type) {
  const item = deviceDetails[type];
  document.getElementById('deviceLogTitle').textContent = `Acessos por ${item.title.toLowerCase()}`;
  document.getElementById('deviceLogBody').innerHTML = `<div class="table-wrap"><table><thead><tr><th>Estudante</th><th>Sessões</th><th>Sistema e navegador</th><th>Tempo e progresso</th></tr></thead><tbody>${item.rows.map((row) => `<tr>${row.map((cell, index) => `<td>${index === 0 ? originBadges() : ''}${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const panel = document.getElementById('deviceLog'); panel.hidden = false; panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function togglePanel(id) {
  const panel = document.getElementById(id); panel.hidden = !panel.hidden;
  if (!panel.hidden) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function exportCsv() {
  const filters = ['course', 'lesson', 'period', 'student'].map((id) => document.getElementById(id).selectedOptions[0].textContent);
  const rows = [['Sala', filters[0]], ['Aula', filters[1]], ['Período', filters[2]], ['Estudante', filters[3]], [], ['Tipo', 'Seção ou recurso', 'Localização ou identificação', 'Quantidade']];
  Object.entries(details).forEach(([type, detail]) => detail.rows.forEach(([section, location, count]) => rows.push([type, section, location, count])));
  rows.push([], ['Recomendações pedagógicas'], ['Dimensão', 'Local', 'Evidência', 'Ação sugerida'], ...pedagogicalInsights);
  rows.push([], ['Dispositivos'], ['Tipo', 'Estudantes', 'Sessões'], ['Desktop/notebook', '11', '19'], ['Smartphone', '8', '13'], ['Tablet', '4', '6'], [], ['Impressão e PDF'], ['Indicador', 'Quantidade'], ['Estudantes que solicitaram impressão/PDF', '9'], ['Solicitações totais', '14'], ['PDFs gerados', '6']);
  const csv = '\uFEFF' + rows.map((row) => row.map(csvCell).join(';')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  link.download = `classsaga-relatorio-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click(); URL.revokeObjectURL(link.href);
}

function generatePedagogicalReport() {
  const selected = Object.fromEntries(['course', 'lesson', 'period', 'student'].map((id) => [id, document.getElementById(id).selectedOptions[0].textContent]));
  const selectedStudentId = document.getElementById('student').value;
  const selectedStudent = students[selectedStudentId] || null;
  const now = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeStyle: 'short' }).format(new Date());
  const studentSection = selectedStudent ? `<section><h2>Trajetória do estudante selecionado</h2><p class="report-lead"><b>${selectedStudent.name}:</b> ${selectedStudent.summary}</p><div class="report-facts"><p><b>Presença e percurso</b>${selectedStudent.sessions}</p><p><b>Marcas de atenção</b>${selectedStudent.attention}</p><p><b>Dispositivos</b>${selectedStudent.device}</p><p><b>Impressão e PDF</b>${selectedStudent.print}</p><p><b>Mídia e materiais</b>${selectedStudent.media}</p><p><b>Atividades</b>${selectedStudent.activity}</p></div><h3>Linha do tempo observada</h3><ol>${selectedStudent.journey.map((item) => `<li>${item}</li>`).join('')}</ol><div class="report-callout"><b>Interpretação pedagógica</b><p>${selectedStudent.signal}</p></div></section>` : `<section><h2>Leitura da turma</h2><p>O relatório agrega 18 estudantes ativos. A turma apresenta bom envolvimento no início da aula, com redução progressiva de alcance nas seções finais. Os indicadores coletivos devem orientar a revisão do material, mas não devem ser usados isoladamente para classificar ou avaliar estudantes.</p></section>`;
  document.getElementById('printReport').innerHTML = `
    <section class="report-cover"><img src="assets/classsaga-logo.svg" alt="ClassSaga"><p class="report-kicker">Relatório pedagógico analítico</p><h1>${selected.lesson}</h1><p class="report-subtitle">${selected.course}</p><dl><div><dt>Período analisado</dt><dd>${selected.period}</dd></div><div><dt>Recorte</dt><dd>${selected.student}</dd></div><div><dt>Gerado em</dt><dd>${now}</dd></div><div><dt>Versão</dt><dd>ClassSaga v0.6.2</dd></div></dl><p class="report-notice">Demonstração com dados fictícios. Textos privados de anotações, post-its e desenhos não integram este relatório.</p></section>
    <section><p class="report-kicker">Síntese</p><h2>Resumo executivo</h2><p class="report-lead">A aula apresenta <b>forte atenção nos conceitos introdutórios</b>, especialmente em transformação digital e hierarquia DIKW. O envolvimento permanece qualitativamente relevante em governança de dados, porém há uma <b>queda de alcance antes dessa seção</b>. As seções finais concentram menos permanência e menos interações, sugerindo que extensão, densidade ou posicionamento podem estar dificultando a continuidade.</p><div class="report-metrics"><div><strong>18</strong><span>estudantes ativos</span></div><div><strong>6h 42min</strong><span>tempo ativo</span></div><div><strong>73</strong><span>destaques</span></div><div><strong>24</strong><span>post-its</span></div><div><strong>81%</strong><span>conclusão</span></div></div><div class="report-callout"><b>Conclusão principal</b><p>O material desperta interesse e provoca leitura ativa, mas pode ser reorganizado para distribuir melhor a carga cognitiva e aumentar a chegada às seções finais.</p></div></section>
    ${studentSection}
    <section><h2>Achados por conteúdo</h2><table><thead><tr><th>Seção</th><th>Evidência observada</th><th>Interpretação</th></tr></thead><tbody><tr><td>Abertura e capítulo 1</td><td>18 estudantes; 8min40s; 31 destaques; 9 post-its</td><td>Entrada forte e conteúdo reconhecido como relevante. Preservar a estrutura.</td></tr><tr><td>Conceitos fundamentais — DIKW</td><td>Maior tempo médio e 39 interações</td><td>Pode indicar interesse e também complexidade. Um exemplo gráfico ajudaria a consolidar o conceito.</td></tr><tr><td>Governança de dados</td><td>14 estudantes chegaram; interação boa entre os presentes</td><td>O conteúdo funciona, mas perde leitores antes de começar. Melhorar a transição ou reduzir o bloco anterior.</td></tr><tr><td>Evidências e cautelas</td><td>11 chegaram; 5 saídas; permanência de 3min17s</td><td>Trecho importante com baixo alcance. Reposicionar, dividir ou converter em recurso visual.</td></tr><tr><td>Síntese</td><td>9 chegaram; 2min08s; poucas marcações</td><td>Apenas metade alcança o encerramento. A extensão total da aula merece revisão.</td></tr></tbody></table></section>
    <section><h2>Mídia e materiais complementares</h2><h3>Vídeos</h3><p>O vídeo <b>“Gestão e transformação digital”</b> foi iniciado por 14 estudantes e concluído por 10. O abandono se concentra aproximadamente em 04:12; recomenda-se verificar a mudança de assunto nesse ponto ou inserir uma pergunta curta que sustente a atenção. O vídeo <b>“Dados para decisão educacional”</b> apresenta conclusão estável entre quem o inicia, mas alcance menor, sugerindo reposicionamento.</p><h3>Links e artigos</h3><p>O artigo sobre governança de dados teve o maior alcance externo, com 18 aberturas por 13 estudantes e quatro retornos. Isso sugere utilidade real como material de consulta. A leitura sobre DIKW teve nove estudantes e dois retornos. O episódio de podcast teve alcance baixo; deve-se avaliar se seu propósito está claro e se a chamada aparece no momento adequado.</p><div class="report-callout"><b>Uso pedagógico sugerido</b><p>Manter o artigo de governança como referência central; incorporar uma pergunta-guia antes dos vídeos; e revisar a apresentação do podcast para explicitar o ganho esperado.</p></div></section>
    <section><h2>Dispositivos, impressão e PDF</h2><p class="report-lead">A turma acessou a aula por diferentes formatos: 11 estudantes utilizaram desktop ou notebook, oito utilizaram smartphone e quatro utilizaram tablet. Como uma mesma pessoa pode alternar de aparelho, esses grupos não devem ser somados como estudantes distintos.</p><table><thead><tr><th>Dispositivo</th><th>Estudantes</th><th>Sessões</th><th>Leitura pedagógica</th></tr></thead><tbody><tr><td>Desktop/notebook</td><td>11</td><td>19</td><td>Maior permanência e maior taxa de conclusão.</td></tr><tr><td>Smartphone</td><td>8</td><td>13</td><td>Mais sessões curtas e maior interrupção; revisar legibilidade e navegação móvel.</td></tr><tr><td>Tablet</td><td>4</td><td>6</td><td>Uso relevante de desenho e escrita manuscrita.</td></tr></tbody></table><h3>Impressão e arquivos</h3><p>Nove estudantes abriram o fluxo de impressão/PDF, em 14 solicitações. Seis gerações de PDF foram registradas. Esse comportamento pode indicar intenção de leitura offline, arquivamento ou preferência por estudo em papel.</p><div class="report-callout"><b>Limite técnico importante</b><p>O navegador permite registrar a solicitação e, em fluxos próprios, a geração do PDF. Ele não informa com confiabilidade se a impressão física foi concluída ou cancelada. O ClassSaga apresenta exatamente o evento observável, sem inferir confirmação.</p></div></section>
    <section><h2>Recomendações priorizadas</h2><ol class="report-actions">${pedagogicalInsights.map(([dimension, location, evidence, action], index) => `<li><span>${index + 1}</span><div><b>${action}</b><p><strong>${dimension} — ${location}:</strong> ${evidence}.</p></div></li>`).join('')}</ol><h3>Ideias adicionais para a próxima versão da aula</h3><ul><li>Criar um pequeno diagrama visual comparando dado, informação, conhecimento e sabedoria.</li><li>Inserir uma pausa de reflexão antes de governança de dados para recuperar o fio conceitual.</li><li>Transformar parte das seções finais em cartões ou sínteses progressivas.</li><li>Usar uma questão diagnóstica após o primeiro vídeo para verificar compreensão, não apenas visualização.</li><li>Comparar os indicadores depois da revisão para verificar se o alcance final aumentou.</li></ul></section>
    <section><h2>Conclusão</h2><p class="report-lead">A aula demonstra capacidade de gerar leitura ativa, retorno ao conteúdo e uso de materiais complementares. O principal desafio não parece ser falta de interesse, mas a <b>distribuição da densidade ao longo do percurso</b>. Uma revisão que preserve a abertura, reforce visualmente DIKW e reduza a sobrecarga antes das seções finais tende a melhorar continuidade e conclusão.</p><p>Este diagnóstico deve ser combinado com observação docente, devolutivas dos estudantes e resultados das atividades. Tempo, cliques e marcações são indícios de comportamento, não medidas diretas de aprendizagem.</p><h2>Notas metodológicas e de privacidade</h2><ul><li>Tempo ativo é estimado por sessões e sinais de presença; abas abertas sem interação não devem ser contadas integralmente.</li><li>A abertura de um vídeo ou artigo não comprova compreensão.</li><li>Solicitação de impressão não comprova impressão física concluída.</li><li>O dispositivo é classificado em categorias; user agent completo e identificador físico não são armazenados.</li><li>Destaques podem revelar o trecho original da aula, mas nunca o comentário privado associado.</li><li>Post-its e desenhos são relatados apenas por localização ou região; seu conteúdo permanece privado.</li><li>Comparações individuais devem apoiar acompanhamento pedagógico, não vigilância ou punição.</li></ul><div class="report-signature"><img src="assets/classsaga-mark.svg" alt=""><p><b>ClassSaga — Relatórios e trajetórias</b><br>Ecossistema Class · INOVALAB — IFSC<br>Desenvolvido pelo Prof. Rogério Bittencourt</p></div></section>`;
  requestAnimationFrame(() => window.print());
}

function csvCell(value = '') { return `"${String(value).replaceAll('"', '""')}"`; }

function originBadges(origin = defaultOrigin) {
  return `<span class="origin-context"><span class="origin-course">Sala: ${origin.course}</span><span class="origin-lesson">Aula: ${origin.lesson}</span></span>`;
}

function annotateStaticOrigins() {
  const blocks = document.querySelectorAll('.rank li a, .media-row>div, .lesson-map a');
  blocks.forEach((element) => {
    if (!element.querySelector(':scope > .origin-context')) element.insertAdjacentHTML('afterbegin', originBadges());
  });
  document.querySelectorAll('#students tbody tr, #printLog tbody tr, .content-table tbody tr').forEach((row) => {
    const cell = row.querySelector('td');
    if (cell && !cell.querySelector('.origin-context')) cell.insertAdjacentHTML('afterbegin', originBadges());
  });
}

function updateContextVisibility() {
  const allCourses = document.getElementById('course').value === 'all';
  const allLessons = document.getElementById('lesson').value === 'all';
  document.body.classList.toggle('show-course-origins', allCourses);
  document.body.classList.toggle('show-lesson-origins', allLessons);
  const scope = document.getElementById('contextScope');
  scope.hidden = !allCourses && !allLessons;
  if (scope.hidden) return;
  const dimensions = [allCourses ? 'a sala' : '', allLessons ? 'a aula' : ''].filter(Boolean).join(' e ');
  document.getElementById('contextScopeTitle').textContent = allCourses && allLessons ? 'Todas as salas e todas as aulas' : allCourses ? 'Todas as salas' : 'Todas as aulas';
  document.getElementById('contextScopeText').textContent = `Os indicadores estão agregados. Cada resultado detalhado identifica ${dimensions} de origem.`;
}

renderDetail('postits');
renderStudent();
annotateStaticOrigins();
updateContextVisibility();
