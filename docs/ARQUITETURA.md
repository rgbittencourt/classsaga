# Arquitetura inicial

1. ClassNotlibro, ClassElenchos e ClassGradus emitem eventos no contrato comum.
2. A entrada autenticada valida, minimiza e armazena os eventos.
3. Agregadores produzem indicadores por sala, aula, atividade e aluno.
4. O painel ClassSaga exige identidade docente e respeita o contexto LTI.

Cada sessão pode transportar uma classificação minimizada de dispositivo. Impressão e exportação são eventos distintos: solicitação do fluxo, fechamento do fluxo e geração de arquivo. Nenhum deles deve ser apresentado como comprovação de impressão física quando o navegador não fornecer essa certeza.

O GitHub Pages hospeda somente a interface pública e demonstrativa. Eventos reais e vínculos nominais nunca serão gravados no GitHub.
