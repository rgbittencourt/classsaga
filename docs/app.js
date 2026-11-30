const lessonUrl = 'https://luislindner.github.io/moodle-ifsc/tedpro/TGE101/';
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
}));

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

function exportCsv() {
  const filters = ['course', 'lesson', 'period', 'student'].map((id) => document.getElementById(id).selectedOptions[0].textContent);
  const rows = [['Sala', filters[0]], ['Aula', filters[1]], ['Período', filters[2]], ['Estudante', filters[3]], [], ['Tipo', 'Seção ou recurso', 'Localização ou identificação', 'Quantidade']];
  Object.entries(details).forEach(([type, detail]) => detail.rows.forEach(([section, location, count]) => rows.push([type, section, location, count])));
  const csv = '\uFEFF' + rows.map((row) => row.map(csvCell).join(';')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  link.download = `classsaga-relatorio-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click(); URL.revokeObjectURL(link.href);
}

function csvCell(value = '') { return `"${String(value).replaceAll('"', '""')}"`; }

renderDetail('postits');
