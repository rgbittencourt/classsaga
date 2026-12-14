# Contrato de indicadores e retenção do ClassSaga

**Situação:** parâmetros aprovados para homologação em 3 de dezembro de 2026. Nenhuma coleta ou ingestão está ativada.

## 1. Finalidade

O ClassSaga transforma interações pedagógicas minimizadas em indicadores para o docente compreender participação, navegação e dificuldades prováveis da própria turma. Um indicador apoia a decisão pedagógica; ele não comprova atenção, aprendizagem, leitura integral ou impressão física.

O ClassSaga é exclusivamente docente. O estudante nunca recebe sessão, tela, rota ou capacidade de acesso ao ClassSaga.

## 2. Fronteira entre ferramentas

- **ClassNotlibro:** mantém o conteúdo privado do caderno e pode produzir somente eventos minimizados.
- **Moodle e SIGAA:** são as fontes oficiais de turmas, atividades, resultados e notas usados nos relatórios.
- **ClassElenchos:** planeja e exporta atividades; não envia respostas, resultados nem notas ao ClassSaga.
- **ClassSaga:** consulta dados acadêmicos autorizados nas fontes oficiais e pode receber indicadores minimizados de interação; não recebe textos privados.
- **ClassGradus:** trabalha somente com notas — busca, organização, cálculo e lançamento conforme a integração disponível. Não corrige respostas nem avalia evidências.
- **ClassClavis:** recalcula a autorização antes de cada consulta sensível.

Eventos brutos `activity.started`, `activity.attempted`, `activity.completed` e `grade.recorded` continuam fora do contrato de telemetria ClassSaga 2. Resultados acadêmicos serão lidos por um contrato separado de relatório Moodle/SIGAA, nunca disfarçados como eventos de navegação.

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

## 6. Parâmetros aprovados para o piloto

Os parâmetros abaixo foram aprovados para a homologação. A aprovação não ativa coleta, armazenamento ou exclusão.

### 6.1. Eventos iniciais

O piloto começaria apenas com os eventos já limitados pelo contrato 2: abertura e fechamento da aula; tempo ativo estimado; criação ou remoção de marcações sem conteúdo; início, progresso e conclusão de mídias; abertura de recurso por identificador opaco; solicitação de impressão; geração de exportação; e categoria minimizada de dispositivo.

Notas, tentativas, respostas, correções e evidências avaliativas permanecem fora do ClassSaga. Campos não reconhecidos são descartados antes de qualquer armazenamento.

### 6.2. Agregados e turmas pequenas

Durante o prazo operacional, o docente autenticado pode consultar sua própria turma, inclusive quando ela tiver menos de dez estudantes, porque esse relatório possui finalidade pedagógica, acesso restrito e não é um agregado anônimo permanente.

Depois do prazo de retenção, um agregado somente poderia permanecer quando reunir pelo menos **dez estudantes distintos**. Recortes internos — por grupo, dispositivo, atividade ou período — precisariam conter pelo menos **cinco estudantes** e não poderiam permitir deduzir o grupo suprimido por diferença. Se essas condições não forem satisfeitas, o agregado inteiro será excluído junto com os eventos detalhados.

### 6.3. Relatórios nominais

O vínculo nominal, quando fornecido pelo Moodle, ficaria restrito ao professor ou tutor com papel docente válido na própria turma e à capacidade `notebook.analytics.read` concedida para aquele recurso. Proprietário do sistema, administrador institucional e gestor de câmpus não receberiam acesso nominal automático. Suporte técnico veria somente estado operacional e identificadores pseudônimos.

### 6.4. Direitos e atendimento

O estudante não consulta nem exporta dados diretamente no ClassSaga. Pedidos de acesso, correção, contestação ou exclusão seriam apresentados pelo canal institucional ou pela ferramenta de origem, e atendidos pelo responsável autorizado sem criar acesso discente ao ClassSaga.

Quando aplicável, o responsável poderia preparar uma cópia limitada aos dados do próprio titular. Essa entrega não incluiria inferências, comparações, dados ou indicadores de outros estudantes. Nenhuma correção apagaria a trilha mínima de auditoria.

### 6.5. Validação e ativação gradual

Antes de dados reais, o piloto usaria somente registros sintéticos para comprovar isolamento entre estudantes, turmas e instituições; recusa de papel inadequado; supressão de grupos pequenos; preparação de cópia individual pelo responsável autorizado; cálculo de retenção; restauração de backup; e indisponibilidade segura do ClassClavis.

Mesmo depois da aprovação destes parâmetros, a primeira implantação de armazenamento e expurgo começaria em `dry-run`. Coleta real, exclusão real e ampliação além do curso-laboratório exigiriam autorizações posteriores e separadas.

## 7. Limite desta aprovação

Esta aprovação permite documentar, implementar e testar as proteções somente com dados sintéticos. `collectionEnabled` permanece `false` e não existe rota de ingestão. Armazenamento real, coleta real, exclusão real ou ampliação além do curso-laboratório exigem autorizações posteriores e separadas.
