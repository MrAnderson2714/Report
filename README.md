# Report Quebra de Agenda | Pacote de Upload

## Objetivo
Importar um ou varios `Atividades*.xlsx`, detectar colunas pelo **nome do cabecalho** (nao por posicao), excluir SUSPENSO, despivotar OS 1..10 e produzir `data/base.json` no esquema operacional existente.

## Arquivos
- `index.html`: upload, previa, login e botao de publicacao (aguarda Worker).
- `js/processor.js`: regras de importacao, unpivot, deduplicacao e metricas basicas.
- `js/upload.js`: leitura Excel via SheetJS, consolidacao e integracao com Worker.
- `data/base.json`: copia da base fornecida para leitura inicial, NAO foi regenerada.
- `data/*.json[.gz]`: referencias auxiliares fornecidas.
- `painel.html`, `tecnico.html`: visualizacoes preliminares, **nao** reproduzem ainda o STATUS_RNE.xlsm.
- `worker/CONTRATO_API.md`: endpoints e controles para configuracao OAuth/Worker.

## Execucao
Publique a estrutura no GitHub Pages ou sirva por HTTP local (`python -m http.server 8000` dentro da pasta). Modulos JS e fetch de JSON podem nao funcionar ao abrir diretamente via `file://`.
A biblioteca XLSX usa CDN SheetJS; o upload exige conexao com essa CDN. Para uso offline, hospede `xlsx.full.min.js` localmente e altere o script do index.

## Mapeamento
- Identifica linha de cabecalho entre as primeiras 30 linhas de cada aba.
- Aceita variacao de acentos, pontuacao, caixa e aliases conhecidos.
- Ignora colunas extras e ordem das colunas.
- Extrai somente campos comuns do esquema de saida e OS de 1 a 10.
- Descarta atividades SUSPENSO; descarta conjuntos OS vazios e conjuntos sem numero/tipo OS.
- Preserva os registros validos; deduplicacao por Contrato + OS somente no calculo de quebra, com prioridade para NAO IMEDIATA.
- IMEDIATA exclusiva nao entra em OS/QUEBRA, mas permanece no JSON para KPIs por contrato.
- Se varios arquivos forem enviados, substitui a base completa (nao acrescenta a base anterior).
- Data maxima vem da coluna Data; `lastModified` do arquivo e apenas metadado disponivel no navegador, nao a data de criacao garantida do sistema de arquivos.

## Regras ainda a homologar
- Interpretacao exata de `id_status` e classificacao da quebra devem ser comparadas ao CALC do STATUS_RNE antes de publicar indicadores definitivos.
- O arquivo `processo.json` descreve joins comerciais; o pacote de upload prepara o esquema base, nao incorpora os joins na conversao.
- Migracao ID 24 requer relacionamento com agenda e prd no painel; `migrationAllowed` disponibiliza a condicao preliminar.
- Arquivos Excel com cabecalhos completamente diferentes dos aliases configurados geram erro claro, em vez de assumir mapeamento errado.

## Proxima configuracao
1. Criar Cloudflare Worker com OAuth GitHub.
2. Configurar secrets e verificar permissao de colaborador no repositorio.
3. Implementar endpoints do contrato em `worker/CONTRATO_API.md`.
4. Copiar `config.example.json` para `config.json` e inserir URL real do Worker.
5. Verificar protecao CSRF, limites de upload e revisao de dados pessoais antes de habilitar a publicacao.
