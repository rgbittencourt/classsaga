# ClassSaga

Centraliza relatórios e trajetórias de aprendizagem do Ecossistema Class.

O ClassSaga está no início da implementação. Sua finalidade é produzir relatórios docentes a partir de dados autorizados das fontes acadêmicas oficiais: Moodle e SIGAA. O ClassElenchos apenas planeja e exporta atividades; não envia respostas, resultados ou notas ao ClassSaga. O ClassGradus atua somente com notas, podendo buscá-las, organizá-las, calculá-las ou lançá-las nas plataformas conforme as integrações disponíveis; ele não realiza correções. Comentários, textos de post-its e demais conteúdos privados não fazem parte dos relatórios.

O ClassElenchos pode antecipar a lógica pedagógica de leitura — objetivo, evidência esperada, concepções representadas pelos distratores e cautelas de interpretação. O ClassSaga concretiza a análise ao combinar essa descrição com os resultados efetivamente registrados no Moodle ou no SIGAA.

Desde a versão `0.7.0`, o backend possui uma fundação autenticada. A versão `0.8.0` acrescentou o contrato minimizado de indicadores, e a `0.8.1` registra os parâmetros aprovados para o piloto exclusivamente docente. A rota de relatório recalcula a licença no ClassClavis e valida, no servidor, assinatura, público, capacidade, recurso e validade da concessão curta. Ela ainda responde somente com uma estrutura vazia: a coleta real permanece desativada e o GitHub Pages continua usando apenas dados fictícios.

## Backend local de homologação

```bash
CLASSCLAVIS_API_BASE=https://classclavis.example/api/v1 npm start
```

- `GET /api/v1/health` informa o modo de dados e autorização;
- `GET /api/v1/reports/overview?resourceId=...` exige a sessão curta recebida do ClassAtrium em `Authorization: Bearer ...`;
- o token nunca é aceito na URL, gravado ou incluído em logs;
- nenhuma rota de ingestão existe nesta etapa; os contratos Moodle/SIGAA são testados apenas com dados sintéticos.

A minuta que limita eventos, separa ClassSaga de ClassGradus e registra as decisões ainda necessárias está no [Contrato de indicadores e retenção](docs/CONTRATO-INDICADORES-E-RETENCAO.md).

## Manuais

- [Manual de uso](docs/MANUAL-USO.md)
- [Manual de integração](docs/MANUAL-INTEGRACAO.md)

## Verificação

```bash
npm test
```
