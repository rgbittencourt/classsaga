# Arquitetura inicial

1. ClassNotlibro e ClassElenchos poderão emitir indicadores minimizados; a integração futura com ClassGradus terá contrato próprio.
2. A entrada autenticada valida, minimiza e armazena os eventos.
3. Agregadores produzem indicadores por sala, aula, atividade e aluno.
4. O painel ClassSaga exige identidade docente e respeita o contexto LTI.

Cada sessão pode transportar uma classificação minimizada de dispositivo. Impressão e exportação são eventos distintos: solicitação do fluxo, fechamento do fluxo e geração de arquivo. Nenhum deles deve ser apresentado como comprovação de impressão física quando o navegador não fornecer essa certeza.

O GitHub Pages hospeda somente a interface pública e demonstrativa. Eventos reais e vínculos nominais nunca serão gravados no GitHub.

## Fundação autenticada 0.7.0

O backend recebe pelo cabeçalho a sessão curta que o ClassAtrium obteve do ClassClavis. Para cada consulta de relatório, solicita ao ClassClavis uma decisão para `classsaga`, capacidade `notebook.analytics.read` e o recurso explícito. Uma resposta positiva ainda precisa passar pela validação local da assinatura Ed25519, `kid`, público `classsaga`, capacidade, recurso, `nbf` e `exp`.

Essa fundação é **fail closed**: indisponibilidade, decisão negativa ou token inválido bloqueiam a consulta. A versão 0.7.0 não possui rota de ingestão, retorna indicadores vazios e declara `collectionEnabled: false`.
