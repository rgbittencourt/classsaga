# Manual de integração do ClassSaga

## Arquitetura

O ClassNotlibro, o ClassElenchos e o ClassGradus produzem eventos. O ClassPuente fornece o contexto Moodle/LTI. O ClassSaga valida, minimiza, agrega e apresenta os indicadores autorizados.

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

Eventos não podem transportar `noteText`, `postitText`, comentários privados, interpretação do manuscrito ou respostas discursivas privadas. Destaques podem transportar o texto original da aula porque ele pertence ao material docente, não ao comentário do estudante.

## Limites de interpretação

- tempo ativo é estimado;
- abrir um vídeo não significa assisti-lo integralmente;
- abrir um artigo não significa lê-lo;
- solicitar impressão não comprova impressão física;
- muitas marcações podem significar interesse, dificuldade ou ambos;
- recomendações automáticas devem ser tratadas como hipóteses para decisão docente.

## Próximas integrações

1. conectar os eventos reais do ClassNotlibro;
2. autenticar o painel docente pelo contexto LTI;
3. receber atividades e resultados do ClassGradus;
4. agregar dados por sala, aula, período e estudante;
5. aplicar retenção, anonimização e manutenção conforme política institucional.

