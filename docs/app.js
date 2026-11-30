const lessonUrl = 'https://luislindner.github.io/moodle-ifsc/tedpro/TGE101/';
const students = {
  '14617': { name: 'Aluno 14617', summary: 'Percurso completo, com retornos aos conceitos de DIKW e governança após a atividade.', sessions: '4 sessões · 58min ativos · 100% da aula', journey: ['29/11 19:43 — abriu a aula e leu até a seção 4', '29/11 20:04 — iniciou o primeiro vídeo; concluiu 87%', '29/11 20:18 — abriu o artigo de governança de dados', '29/11 20:41 — concluiu a síntese e a atividade'], attention: '12 destaques em 7 trechos · 5 post-its em 4 regiões · 2 desenhos', media: '2 vídeos iniciados · 1 concluído · 2 links externos abertos', activity: '3 de 3 atividades · média demonstrativa 8,7', signal: 'Engajamento consistente. Os retornos a DIKW após a atividade sugerem consulta produtiva, não necessariamente dificuldade.' },
  '623': { name: 'Aluno 623', summary: 'Leitura interrompida antes das seções finais e uma atividade ainda não realizada.', sessions: '2 sessões · 31min ativos · 68% da aula', journey: ['26/11 18:02 — abriu a aula e leu até conceitos fundamentais', '26/11 18:21 — iniciou vídeo; assistiu 42%', '27/11 18:05 — retomou em DIKW e avançou até governança', '27/11 18:12 — saiu antes da seção 7'], attention: '7 destaques em 5 trechos · 2 post-its em 2 regiões · nenhum desenho', media: '1 vídeo iniciado · nenhum concluído · 1 artigo aberto', activity: '2 de 3 atividades · média demonstrativa 7,4', signal: 'Pode precisar de retomada. O abandono ocorre após a seção de governança; verificar extensão ou clareza da transição.' },
  '981': { name: 'Aluno 981', summary: 'Percurso quase completo, com leitura contínua e poucas interrupções.', sessions: '3 sessões · 43min ativos · 91% da aula', journey: ['27/11 21:12 — leu abertura e capítulos 1 a 3', '28/11 21:38 — retomou em governança e abriu leitura externa', '28/11 22:05 — chegou à síntese e concluiu as atividades'], attention: '9 destaques em 6 trechos · 1 post-it · 1 desenho', media: '2 vídeos iniciados e concluídos · 1 artigo aberto', activity: '3 de 3 atividades · média demonstrativa 9,1', signal: 'Boa fluidez. O tempo de leitura abaixo da média e o alto desempenho sugerem material adequado a este perfil.' },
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
document.getElementById('exportPdf').addEventListener('click', () => window.print());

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
  document.getElementById('detailBody').innerHTML = `<div class="detail-table">${detail.rows.map(([section, location, count, text]) => `<a target="_blank" rel="noreferrer" href="${textFragment(text)}"><span class="type">${section}</span><b>${location}</b><small>${count}</small><em>Abrir no ponto da aula</em></a>`).join('')}</div>`;
  if (scroll) document.getElementById('interactionDetail').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function textFragment(text) { return `${lessonUrl}#:~:text=${encodeURIComponent(text)}`; }

function renderStudent(id = '14617', scroll = false) {
  const item = students[id] || students['14617'];
  document.getElementById('studentDetail').innerHTML = `<div class="student-head"><div><p class="eyebrow">Percurso selecionado</p><h2>${item.name}</h2><p>${item.summary}</p></div><span class="privacy">Sem textos privados</span></div><div class="student-cards"><article><small>Presença</small><b>${item.sessions}</b></article><article><small>Atenção</small><b>${item.attention}</b></article><article><small>Mídia e links</small><b>${item.media}</b></article><article><small>Atividades</small><b>${item.activity}</b></article></div><div class="grid"><article class="panel"><p class="eyebrow">Linha do tempo</p><h2>Sessões e percurso</h2><ol class="timeline">${item.journey.map((step) => `<li>${step}</li>`).join('')}</ol></article><article class="panel insight"><p class="eyebrow">Leitura pedagógica</p><h2>Sinal para acompanhamento</h2><p>${item.signal}</p><a target="_blank" rel="noreferrer" href="${lessonUrl}">Abrir a aula completa</a></article></div>`;
  if (scroll) document.getElementById('studentDetail').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function exportCsv() {
  const filters = ['course', 'lesson', 'period', 'student'].map((id) => document.getElementById(id).selectedOptions[0].textContent);
  const rows = [['Sala', filters[0]], ['Aula', filters[1]], ['Período', filters[2]], ['Estudante', filters[3]], [], ['Tipo', 'Seção ou recurso', 'Localização ou identificação', 'Quantidade']];
  Object.entries(details).forEach(([type, detail]) => detail.rows.forEach(([section, location, count]) => rows.push([type, section, location, count])));
  rows.push([], ['Recomendações pedagógicas'], ['Dimensão', 'Local', 'Evidência', 'Ação sugerida'], ...pedagogicalInsights);
  const csv = '\uFEFF' + rows.map((row) => row.map(csvCell).join(';')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  link.download = `classsaga-relatorio-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click(); URL.revokeObjectURL(link.href);
}

function csvCell(value = '') { return `"${String(value).replaceAll('"', '""')}"`; }

renderDetail('postits');
renderStudent();
