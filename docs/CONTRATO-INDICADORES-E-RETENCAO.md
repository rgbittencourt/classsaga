# Contrato de indicadores e retenção do ClassSaga

**Situação:** minuta técnica para homologação. Nenhuma coleta ou ingestão está ativada.

## 1. Finalidade

O ClassSaga transforma interações pedagógicas minimizadas em indicadores para o docente compreender participação, navegação e dificuldades prováveis da própria turma. Um indicador apoia a decisão pedagógica; ele não comprova atenção, aprendizagem, leitura integral ou impressão física.

## 2. Fronteira entre ferramentas

- **ClassNotlibro:** mantém o conteúdo privado do caderno e pode produzir somente eventos minimizados.
- **ClassSaga:** recebe indicadores de interação autorizados e produz relatórios; não recebe textos privados nem evidências avaliativas.
- **ClassGradus:** futuramente administrará tentativas, evidências, correção e notas sob contrato próprio.
- **ClassClavis:** recalcula a autorização antes de cada consulta sensível.

Eventos `activity.started`, `activity.attempted`, `activity.completed` e `grade.recorded` não pertencem ao contrato ClassSaga 2 e são recusados.

## 3. Indicadores permitidos

| Grupo | Eventos | Dados adicionais permitidos |
| --- | --- | --- |
| acesso à aula | `lesson.opened`, `lesson.closed` | nenhum |
| tempo ativo estimado | `session.heartbeat` | `activeSeconds`, inteiro entre 0 e 300 |
| marcações | criação/remoção de destaque, nota, post-it ou desenho | somente cor e posição pedagógica por página ou parágrafo |
| mídia | início, progresso e conclusão | identificador opaco, percentual e posição em segundos |
| recurso externo | `link.opened` | identificador opaco cadastrado; nunca a URL completa |
| impressão e exportação | solicitação/fechamento do fluxo, PDF e CSV gerados | origem técnica curta |
| dispositivo | `device.session_classified` | categoria e famílias de sistema/navegador, nunca user agent bruto |

Campos desconhecidos são descartados. Nenhum evento pode conter comentário, texto de post-it, interpretação de manuscrito, resposta discursiva, URL completa, token, e-mail ou identificador físico do aparelho. Mesmo o texto original destacado na aula é descartado porque contagens e posição são suficientes para a finalidade inicial.

## 4. Contexto e acesso

O contexto mínimo usa identificadores pseudônimos de plataforma, curso, recurso, estudante e sessão. O vínculo nominal somente poderá ser exibido ao docente da própria turma quando vier do contexto LTI autenticado e houver finalidade aprovada.

A consulta exige `classsaga` + `notebook.analytics.read` + recurso explícito. O backend recalcula a licença no ClassClavis e valida localmente a concessão curta. Tokens não entram em URL, banco, evento ou log.

## 5. Retenção já aprovada

Eventos detalhados seguem o prazo já aprovado para homologação: período letivo ativo mais 365 dias. A data inicial vem do `period_end` oficial e assinado da atividade; o ClassSaga não aceita uma data livre enviada pelo navegador. Encerrado o prazo, o detalhe deve ser excluído. Agregados só podem permanecer se forem efetivamente anonimizados e protegidos contra reidentificação.

Não há expurgo automático nem armazenamento implementado nesta etapa. Quando existirem, backup, RPO e RTO seguirão a política comum: backups em rotação por 90 dias, RPO de 24 horas e RTO de até dois dias úteis.

## 6. Decisões ainda necessárias

Antes de qualquer ingestão real, precisam de aprovação explícita:

1. conjunto inicial de eventos que realmente será enviado pelo ClassNotlibro;
2. limiar mínimo de pessoas para exibir ou preservar um agregado sem risco de reidentificação;
3. tratamento de turmas pequenas, preferencialmente com supressão do indicador;
4. responsáveis autorizados a consultar relatórios nominais;
5. procedimento de correção, exportação e atendimento ao titular;
6. teste sintético de isolamento entre turmas e estudantes;
7. ativação do armazenamento e do expurgo, inicialmente em `dry-run`.

Até essas decisões serem aprovadas, `collectionEnabled` permanece `false` e não existe rota de ingestão.
