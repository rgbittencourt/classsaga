# ClassSaga

Centraliza relatórios e trajetórias de aprendizagem do Ecossistema Class.

O ClassSaga está no início da implementação. Sua finalidade é futuramente reunir indicadores autorizados do ClassNotlibro e do ClassElenchos; a integração posterior com o ClassGradus dependerá de contrato próprio. Comentários, textos de post-its e demais conteúdos privados não fazem parte dos relatórios.

Desde a versão `0.7.0`, o backend possui uma fundação autenticada. A versão `0.8.0` acrescentou o contrato minimizado de indicadores, e a `0.8.1` registra os parâmetros aprovados para o piloto exclusivamente docente. A rota de relatório recalcula a licença no ClassClavis e valida, no servidor, assinatura, público, capacidade, recurso e validade da concessão curta. Ela ainda responde somente com uma estrutura vazia: a coleta real permanece desativada e o GitHub Pages continua usando apenas dados fictícios.

## Backend local de homologação

```bash
CLASSCLAVIS_API_BASE=https://classclavis.example/api/v1 npm start
```

- `GET /api/v1/health` informa o modo de dados e autorização;
- `GET /api/v1/reports/overview?resourceId=...` exige a sessão curta recebida do ClassAtrium em `Authorization: Bearer ...`;
- o token nunca é aceito na URL, gravado ou incluído em logs;
- nenhuma rota de ingestão existe nesta etapa.

A minuta que limita eventos, separa ClassSaga de ClassGradus e registra as decisões ainda necessárias está no [Contrato de indicadores e retenção](docs/CONTRATO-INDICADORES-E-RETENCAO.md).

## Manuais

- [Manual de uso](docs/MANUAL-USO.md)
- [Manual de integração](docs/MANUAL-INTEGRACAO.md)

## Verificação

```bash
npm test
```
