# ClassSaga

Centraliza relatórios e trajetórias de aprendizagem do Ecossistema Class.

O ClassSaga reúne indicadores produzidos pelo ClassNotlibro, ClassElenchos e ClassGradus e os organiza por sala, aula, atividade e estudante. Comentários, textos de post-its e demais conteúdos privados não fazem parte dos relatórios.

Esta versão `0.7.0` acrescenta a fundação autenticada do backend. A rota de relatório recalcula a licença no ClassClavis e valida, no servidor, assinatura, público, capacidade, recurso e validade da concessão curta. Ela ainda responde somente com uma estrutura vazia: a coleta real permanece desativada e o GitHub Pages continua usando apenas dados fictícios.

## Backend local de homologação

```bash
CLASSCLAVIS_API_BASE=https://classclavis.example/api/v1 npm start
```

- `GET /api/v1/health` informa o modo de dados e autorização;
- `GET /api/v1/reports/overview?resourceId=...` exige a sessão curta recebida do ClassAtrium em `Authorization: Bearer ...`;
- o token nunca é aceito na URL, gravado ou incluído em logs;
- nenhuma rota de ingestão existe nesta etapa.

## Manuais

- [Manual de uso](docs/MANUAL-USO.md)
- [Manual de integração](docs/MANUAL-INTEGRACAO.md)

## Verificação

```bash
npm test
```
