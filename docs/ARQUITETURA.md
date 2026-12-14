# Arquitetura inicial

1. Moodle e SIGAA são as fontes oficiais de turmas, atividades, resultados e notas autorizados para relatório.
2. O ClassElenchos planeja e exporta atividades para aplicação; não fornece resultados ao ClassSaga.
3. O ClassGradus atua somente com notas: pode buscá-las, organizá-las, calculá-las ou lançá-las no Moodle e no SIGAA. Ele não corrige respostas e não substitui essas plataformas como fonte oficial.
4. Interações do ClassNotlibro somente podem complementar relatórios quando ocorrerem no contexto autenticado do Moodle e respeitarem o contrato minimizado.
5. A entrada autenticada valida, minimiza e armazena os dados autorizados.
6. Agregadores produzem indicadores por sala, aula, atividade e estudante conforme o papel docente.
7. O painel ClassSaga exige identidade docente e contexto institucional válido.

Cada sessão pode transportar uma classificação minimizada de dispositivo. Impressão e exportação são eventos distintos: solicitação do fluxo, fechamento do fluxo e geração de arquivo. Nenhum deles deve ser apresentado como comprovação de impressão física quando o navegador não fornecer essa certeza.

O GitHub Pages hospeda somente a interface pública e demonstrativa. Eventos reais e vínculos nominais nunca serão gravados no GitHub.

## Fundação autenticada 0.7.0

O backend recebe pelo cabeçalho a sessão curta que o ClassAtrium obteve do ClassClavis. Para cada consulta de relatório, solicita ao ClassClavis uma decisão para `classsaga`, capacidade `notebook.analytics.read` e o recurso explícito. Uma resposta positiva ainda precisa passar pela validação local da assinatura Ed25519, `kid`, público `classsaga`, capacidade, recurso, `nbf` e `exp`.

Essa fundação é **fail closed**: indisponibilidade, decisão negativa ou token inválido bloqueiam a consulta. A versão 0.7.0 não possui rota de ingestão, retorna indicadores vazios e declara `collectionEnabled: false`.
