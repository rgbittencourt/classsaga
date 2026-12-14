# Manual de integração do ClassSaga

## Arquitetura

O ClassSaga está no início da implementação. Moodle e SIGAA serão as fontes oficiais dos dados acadêmicos usados nos relatórios. O ClassElenchos somente planeja e exporta atividades, sem enviar resultados ao ClassSaga. O ClassGradus trabalha exclusivamente com notas e não realiza correções; o ClassPuente pode fornecer contexto Moodle/LTI. O ClassSaga valida, minimiza, agrega e apresenta somente os dados autorizados.

Dados reais e vínculos nominais não serão armazenados no GitHub Pages. A demonstração pública usa somente dados fictícios.

## Contexto mínimo

Cada evento deve identificar, de forma pseudônima e contextualizada:

- plataforma;
- sala ou curso;
- turma ou edição;
- aula ou atividade;
- estudante;
- sessão;
- data e hora.

## Eventos de impressão e exportação

- `print.requested`: o fluxo de impressão/PDF foi aberto;
- `print.flow_closed`: o fluxo foi encerrado, sem afirmar impressão física;
- `export.pdf.generated`: o sistema gerou um PDF;
- `export.csv.generated`: o sistema gerou um CSV.

## Classificação de dispositivo

O contexto pode incluir:

- `type`: `desktop`, `smartphone`, `tablet` ou `other`;
- `osFamily`;
- `browserFamily`;
- `viewportClass`.

O contrato remove campos não previstos, como user agent bruto ou identificadores físicos.

## Regras de privacidade

Eventos não podem transportar `noteText`, `postitText`, comentários privados, interpretação do manuscrito ou respostas discursivas privadas. O contrato 2 também descarta o texto original destacado, URLs completas e campos desconhecidos: contagem, tipo e posição pedagógica bastam para a finalidade inicial.

O inventário completo de eventos, campos, retenção e decisões pendentes está em [Contrato de indicadores e retenção](CONTRATO-INDICADORES-E-RETENCAO.md).

## Limites de interpretação

- tempo ativo é estimado;
- abrir um vídeo não significa assisti-lo integralmente;
- abrir um artigo não significa lê-lo;
- solicitar impressão não comprova impressão física;
- muitas marcações podem significar interesse, dificuldade ou ambos;
- recomendações automáticas devem ser tratadas como hipóteses para decisão docente.

## Próximas integrações

1. autenticar o painel docente pelo contexto LTI e trocar a sessão pelo fluxo ClassAtrium/ClassClavis;
2. definir e aprovar, antes de qualquer coleta, as regras específicas de indicadores e retenção do ClassSaga;
3. conectar somente os eventos reais aprovados do ClassNotlibro;
4. consultar atividades, resultados e notas autorizados no Moodle e no SIGAA;
5. agregar dados por sala, aula, período e estudante;
6. manter o ClassGradus restrito à busca, organização, cálculo e lançamento de notas, sem atribuir a ele correção ou análise pedagógica;
7. aplicar retenção, anonimização e manutenção conforme política institucional.

## Autorização do backend

A versão 0.7.0 implementa somente a fronteira de autorização. O cliente envia a sessão curta no cabeçalho `Authorization`; o backend nunca aceita token na URL. Antes de responder, ele consulta `POST /authorizations/check` no ClassClavis com a aplicação `classsaga`, a capacidade `notebook.analytics.read` e um `resourceId`. A concessão retornada é validada localmente contra o JWKS do ClassClavis.

Nenhum evento é recebido ou armazenado nesta etapa.

