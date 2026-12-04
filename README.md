# Report Quebra de Agenda

Dashboard operacional hospedado no GitHub Pages para importação de bases Excel, validação das ordens de serviço e publicação do arquivo `data/base.json`.

## Principais recursos

- Painel geral e visão técnica carregados no mesmo shell.
- Upload por seleção ou arrastar e soltar arquivos `.xlsx` e `.xls`.
- Filtro dos tipos de OS `1`, `51`, `516`, `43`, `44` e `24`.
- Expurgo das OS 24 não elegíveis.
- Leitura de `agenda.json.gz`, `cidades.json.gz` e `prd.json.gz`.
- Autenticação GitHub e publicação por Cloudflare Worker.

## Estrutura principal

```text
index.html
painel.html
tecnico.html
css/style.css
js/upload.js
js/processor.js
data/base.json
data/agenda.json.gz
data/cidades.json.gz
data/prd.json.gz
```

## Histórico de versões

Consulte o [CHANGELOG.md](CHANGELOG.md) para ver todas as versões, correções e melhorias acumuladas do projeto.

## Atualização

1. Acesse o dashboard.
2. Clique em **Atualizar base**.
3. Arraste os arquivos Excel para a área de seleção ou clique em **Selecionar**.
4. Clique em **Processar e conferir**.
5. Revise os expurgos e os registros finais.
6. Publique a nova base após a autenticação no GitHub.
