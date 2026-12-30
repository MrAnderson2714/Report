## v1.8.56 - 30/12/2026
- Corrigido filtro de classificacao de Contratos para usar registro normalizado.
- Mantidas OS de base.json mesmo sem join de cidade; campos sem relacao exibidos com fallback.
- Preservados os demais iframes, Worker e dados.
- Validacao em GitHub Pages pendente.

# v1.8.55 | Contratos (30/12/2026)

Novo iframe `contratos.html` com acesso dependente de sessão GitHub validada no Worker, filtros operacionais, busca, expansão por OS e exportação CSV. Sem alterações nas métricas e bases. A proteção de interface não restringe a URL pública de `data/base.json`; proteção real requer endpoint autenticado no servidor. Homologação no Pages pendente.

## v1.8.54 - 30/12/2026
Exportacao Evolucao: SVG text-anchor respeitado, texto de tspan sem duplicacao e recorte por grafico. Corrige sobreposicao de rotulos no Pareto e localizacao. Sem alteracao de indicadores. Teste visual em GitHub Pages pendente.

## v1.8.53 - 30/12/2026
Correção complementar: SVGs dos gráficos são desenhados diretamente com primitivas Canvas; removidos todos os drawImage da exportação dos iframes. Sem fontes externas e sem contaminação de Canvas por imagens SVG. Validação no navegador pendente.

## v1.8.52 - 30/12/2026
Correção da exportação PNG de Visão técnica, Evolução e Consulta: removido SVG foreignObject que contaminava o Canvas. Captura por primitivas Canvas e SVG isolado. Painel de controle inalterado. Validação no GitHub Pages pendente.

## v1.8.51 | 30/12/2026
- Ajuste tipografico exclusivo da tabela % QUEBRA POR CANAL: fonte regular (sem negrito) na tela e no PNG; 7,5 px no exportador para reduzir cortes em colunas compactas. Sem alteracao de calculos ou bases.
- Validacao visual no GitHub Pages pendente.

## v1.8.50 | 30/12/2026
- Exportação PNG compacta do Painel de controle e captura dos iframes Evolução, Visão técnica e Consulta, com data de atualização no cabeçalho.
- Captura dos outros iframes via SVG foreignObject: depende de suporte do navegador e pode falhar com estilos/elementos não serializáveis. Não homologado no GitHub Pages.
- Backup integral anterior às alterações preservado fora do pacote.

## v1.8.49 | 18/12/2026
- Rodapé: contador aproximado de IPs distintos via Worker /visits e KV SESSIONS, hash com segredo; não grava IP bruto. Contagem não é exata em concorrência/KV eventual. Worker precisa ser publicado separadamente.
- Verificação de base a cada 300 segundos com HEAD, sem troca de aba; iframe atual só recarrega quando ETag/Last-Modified mudar, podendo haver breve atualização visual.
- Evolução: barras de volume de quebras por horário com eixo esquerdo e linha percentual no eixo direito; legendas dos gráficos 2/3 e fonte mínima 12px.
- Não validado no GitHub Pages/Worker.


## v1.8.48 | 17/12/2026 | Indicadores por contrato distinto
- `js/painel/metricas.js`: ROTA, FINALIZADA, LIBERADA, DESATRELADA, CANCELADA, EM CAMPO, PENDENTE e PREVISÃO contam contratos distintos no recorte filtrado.
- `js/painel/tabela-resumo.js`: LIBERADA + DESATRELADA usa a união distinta de contratos das duas situações.
- `% PRODUTIVIDADE`: PREVISÃO/ROTA em contratos distintos. `% QUEBRA`: OS com quebra/(OS com quebra + OS finalizadas), com chave Contrato + OS.
- Escopo: métricas do Painel de controle; os demais módulos preservam sua lógica de OS. Backup completo da v1.8.47 criado antes da edição.
- Pendente: homologação visual no GitHub Pages e validação operacional com contrato 6039369.


## v1.8.47 - 17/12/2026
- Visão técnica e Evolução: filtro Cidade usa NM_CIDADE do cadastro normalizado, não SIGLA.
- Alternância ND/PME/BL/MIGRAÇÃO preserva UF e Cidade selecionadas; opções incompatíveis com novo escopo podem ser limpas.
- Visão técnica: persistência local de grupo, indicador, UF, cidade, canal, UN, login, código e rolagem.
- Evolução: preservação dos filtros ao alternar indicadores e migração da preferência anterior.
- Bases e Worker não modificados. Teste no GitHub Pages pendente.

## v1.8.47 | 17/12/2026
- Navegação: Evolução antes de Visão técnica.
- Evolução: botões de Grupo Regional e ND/PME/BL/Migração no padrão da Visão Técnica, mantendo UF, cidade e canal.
- Persistência local por iframe: filtros e rolagem, e restauração da última aba; não sincroniza entre navegadores.
- Sem alterações nas regras de indicadores, JSON ou Worker.
- Homologação no GitHub Pages pendente.

## v1.8.45 - 17/12/2026
- Consulta: status padronizados FINALIZADA, QUEBRA, CANCELADA, PENDENTE, EM ROTA.
- Atualizado URL versionado do iframe Consulta para evitar HTML antigo em cache.
- Mantida classificação ND/BL por OS e código de baixa vazio para PENDENTE/EM ROTA.
- Homologação GitHub Pages pendente.

## v1.8.44 - 17/12/2026
- consulta.html: classificacao BL por id_os 43/44 ou descricao INSTALAR PONTO VIRTUA; status operacional padronizado; codigo da baixa vazio para PENDENTE/EM ROTA.
- index.html: versionamento.

## v1.8.44 - 17/12/2026
Classificação da OS na Consulta por id_os, alinhada aos segmentos de js/painel/config.js: ND (1,51,516), BL (43,44), MIGRAÇÃO (24); PME somente ND. Outros tipos N/A. Sem alteração de indicadores.

## v1.8.42 | 17/12/2026
Consulta: Recurso Pai renomeado para UN; OS em três linhas, quatro colunas nas duas primeiras e três na última; Classificação ND, ND (PME), BL ou MIGRAÇÃO inferida dos campos operacionais. Layout responsivo. Sem alterações de cálculos. Validação visual pendente.

## v1.8.41 | 17/12/2026
Consulta: formulário compacto; Segmentação junto de Contrato; TIPO_OS relacionado a tipo_os.json; Código da Baixa relacionado a responsavel.json (409 exibido como EXECUTADA OK); campos de canal na mesma linha. Sem alteração de regras de indicadores. Homologação visual pendente.

## v1.8.40 - Consulta de contrato (17/12/2026)
- Nova aba Consulta com lupa e iframe `consulta.html`.
- Cascata Grupo Regional, UF, NM_CIDADE; busca exata de contrato ou numero_os somente ao clicar BUSCAR.
- Consulta publica `base.json`, `cidades.json.gz`, `agenda.json.gz`, `prd.json.gz`; associa cidade por CD_IBGE e canal por NR_CONTRATO + NR_ORDEM_SERVICO.
- Exibe todas as OS do contrato dentro da localidade selecionada, N/A para campos indisponiveis, NAO ENCONTRADO sem correspondencia.
- Campo Produto mantido bruto quando nao existe chave de produto homologada; `id_status` e `id_baixa` exibidos como dados da base, nao classificados artificialmente.
- Sem alteracoes no Worker ou no processamento dos Excel. Teste real no GitHub Pages pendente.

## v1.8.39 (17/12/2026) - refinamento visual e navegação
Origem: pacote completo v1.8.38. Arquivos modificados: index.html, comportamento.html, README.md, CHANGELOG.md, ATUALIZACAO_PROJETO.md.
- Tabela Quebra por hora: fonte de 12px para 10px, altura de linha 1.05, padding vertical 2px, espaçamento de tags mínimo.
- Abas: Painel de controle (ícone tabela); Visão técnica (ícone técnico com chave); Evolução (ícone linha).
- Preservados data/base.json, scripts de cálculos, autenticação, publicação e estrutura do repositório.
- Teste visual no GitHub Pages NÃO VALIDADO; publicação NÃO REALIZADA.

## v1.8.38 - melhorias visuais do iframe Comportamento (16/12/2026)
- Fonte: Report-main.txt exportado do GitHub, v1.8.37.
- Linha cumulativa compactada em 205px, usando largura total do frame, com percentual acima de cada marcador.
- Seletor de Quebra por localização inclui Grupo Canal, utilizando `channel` normalizado.
- Pareto de códigos convertido em barras horizontais, decrescentes pela participação percentual das quebras.
- Nova tabela Quebra por hora com hora arredondada a 30 minutos, volume de quebras do intervalo, % cumulativa e códigos[volume] decrescentes na mesma linha.
- Linha e tabela compartilham a função `hourly()` para evitar divergências; demais módulos e regras de negócio preservados.
- Teste visual em GitHub Pages: NÃO EXECUTADO.

## v1.8.37 - correção de filtros que zeravam Comportamento
- Origem: pacote completo v1.8.36.
- Causa comprovada: seletor usava `Bahia/Sergipe` e `Nordeste`, mas o modelo retorna `Grupo Bahia/Sergipe` e `Grupo Nordeste`. Igualdade eliminava 100% dos registros.
- Corrigidos valores do seletor e chave `MIGRACAO` para coincidir com `SEGMENTS` do painel técnico.
- Base real preservada. Teste Node sobre a base original: 3.064 registros deduplicados, ND Bahia/Sergipe 417 e ND Nordeste 870.
- Pendência: validação visual no GitHub Pages e homologação dos gráficos e demais filtros.

## v1.8.36 - comportamento com base publicada e icone (16/12/2026)
- Origem: Report-main.txt, v1.8.35, exportado do GitHub pelo usuario.
- Causa: filtros usavam r.type como segmento (tipo de OS), nao a regra SEGMENTS homologada; grupo podia nao corresponder ao valor de `NM_GRUPO`. Resultado: linhas zeradas mesmo com base publicada.
- `js/comportamento.js`: reutiliza `SEGMENTS` e chave `group` do modelo tecnico; transporta campos `fim` + `dia` para timestamp de baixa, `interval` para janela e `un` para localizacao. Mantem carregamento publico via loadAll.
- `comportamento.html`: referencia do modulo atualizada e texto de ajuda corrigido.
- `index.html`: icone de grafico no botao Comportamento e versao v1.8.36.
- Base JSON, Worker, OAuth e regras de outros iframes preservados.
- Teste real no GitHub Pages ainda nao executado.

## v1.8.35 - correção de integração do iframe Comportamento (16/12/2026)
- Diagnóstico: a v1.8.34 incluía filtros no HTML, mas o normalizador não transportava `Fim` e `Intervalo de Tempo` aos gráficos. O script também consultava `r.type` como segmento e `r.parent` como UN, campos incompatíveis com o modelo real.
- `js/painel/data-model.js`: acrescenta `fim`, `dia`, `interval` derivados dos campos originais da base, sem modificar cálculos anteriores.
- `js/comportamento.js`: usa `segmentation` e `un` normalizados, concatena Data e Fim quando ambos presentes e aplica filtros sobre campos reais.
- `comportamento.html`, `index.html`: atualização da versão e cache do iframe.
- A base existente não foi substituída. É necessário novo upload para popular Fim. Validação visual em produção ainda pendente.

## v1.8.34 - filtros e dados temporais de comportamento (16/12/2026)
- Origem: Report-main.txt v1.8.33, mais Excel Bahia/Sergipe e Nordeste anexados.
- `js/processor.js`: reconhece coluna `Fim` por cabecalho e a preserva como `Fim` no JSON para cada OS; hora nao e arredondada na persistencia.
- `js/comportamento.js`: arredondamento da hora para 30 minutos no grafico; barras por janela utilizam `Intervalo de Tempo`, sem inferir pela hora de baixa.
- `comportamento.html`: filtros Grupo Regional, ND/PME/BL/MIGRAÇÃO, UF, Cidade, Canais.
- Os dados de producao `data/base.json` foram preservados. E necessario publicar novamente os Excel para preencher `Fim` na base compartilhada.
- Limites: formato de `Fim` numerico de data completa e mapeamento de grupo/segmento dependem de homologacao no navegador. Nao publicar sem conferir os resultados.

## v1.8.33 - iframe Comportamento (16/12/2026)
- Fonte: exportação `Report-main.txt` fornecida pelo usuário, identificada como v1.8.32.
- Adicionada navegação `Comportamento` e página `comportamento.html`, com gráficos SVG responsivos em módulos independentes.
- `js/comportamento.js` reutiliza `loadAll`, `normalize`, `deduplicate` e `statusOf` do pipeline real. Não altera indicadores existentes.
- Gráfico de quebra por UF/Cidade/UN e Pareto de códigos usam dados oficiais; % quebra usa quebras/(quebras+finalizadas).
- LIMITAÇÃO DE DADOS: `data/base.json` atual contém `Data` sem hora de baixa. Gráfico cumulativo por hora e barras por janela mostram mensagem de indisponibilidade, não inventam horários. Quando houver campo real de timestamp, mapear o campo e validar regras temporais.
- Tooltip com fundo de 80% de opacidade, cores por modo; comportamento responsivo.
- `README.md`, `CHANGELOG.md`, `ATUALIZACAO_PROJETO.md` atualizados. Worker e bases preservados.
- Teste visual real e integração de hora de baixa: PENDENTES.

## v1.8.32 - canais no ranking tecnico (16/12/2026)
- Origem: pacote completo v1.8.31.
- `tecnico.html`: novo filtro `Todos os canais`, acima do ranking, ao lado dos filtros existentes.
- `js/tecnico/inicio.js`: lista canais distintos de `NM_CANAL_VENDA_GRUPO` relacionados as quebras na linha de cada codigo; filtro por igualdade exata de canal, combinado com filtros existentes.
- `js/tecnico/canais.js`: agrupa rotulos sem duplicar OS e preserva `Nao Informado` para registros sem canal.
- `css/tecnico/tecnico.css`: etiquetas discretas na primeira coluna sem mudar a grade de indicadores.
- `tests/tecnico-canais.test.mjs`: regressao de agrupamento e filtro.
- Nenhuma mudanca em dados, Worker, formulas ou painel geral. Homologacao visual em navegador pendente.

## v1.8.31 - leitura da agenda agrupada (16/12/2026)
- Fonte: `agenda.json` anexo comparado com `data/agenda.json.gz`: conteudo descompactado identico (SHA-256).
- Diagnostico: o arquivo agrupa `ORDENS[]` por `NR_CONTRATO`; o codigo anterior esperava `NR_ORDEM_SERVICO` na raiz, prejudicando o cruzamento de canal e o expurgo de migracao.
- `js/agenda-adapter.js`: converte estrutura agrupada em registros de contrato + OS, sem alterar valores originais; tambem aceita formato plano legado.
- `js/processor.js` e `js/painel/data-model.js`: utilizam o mesmo adaptador para correspondencia de chaves.
- `tests/agenda-adapter.test.mjs`: valida 5.553 contratos, 9.497 ordens, canal, formato legado e cruzamento de migracao.
- `data/agenda.json.gz` foi preservado sem recompactacao porque ja corresponde exatamente ao arquivo fornecido.
- `index.html`, `painel.html`, README, CHANGELOG e ATUALIZACAO_PROJETO atualizados.
- Teste visual e integracao real GitHub Pages/Worker: NAO TESTADOS.

## v1.8.30 - KPI independente e campo unico de data (07/12/2026)
- `js/publication-kpi.js`: modulo independente de login/OAuth; busca `data/publication.json` diretamente, sem localStorage e sem fallback remoto. Exibe erro observavel se a leitura falhar.
- `worker/worker.js`: novas publicacoes gravam `dataAtualizacao` no formato `DD/MM/YYYY HH:MM:SS`, calculado da maior data ISO no fuso America/Sao_Paulo. Preserva campos de auditoria.
- `data/publication.json`: campo `dataAtualizacao` acrescentado com base no ISO existente; demais valores preservados.
- `js/upload.js`: nao disputa mais a renderizacao do KPI; apos publicacao emite evento de atualizacao.
- `index.html`: importa o modulo publico e exibe v1.8.30 no cabecalho/rodape.
- Worker precisa ser publicado no Cloudflare para gravar o novo campo em publicacoes futuras; o JSON atual ja possui o campo para leitura.
- Teste real no GitHub Pages e Cloudflare: nao validado.

## v1.8.29 - timeout na leitura publica de DATA ATUALIZACAO (07/12/2026)
- Corrigido bloqueio do KPI em "Consultando atualização..." quando `fetch` permanecia pendente sem timeout.
- `renderHistory()` agora inicia independentemente de `session()` e `published()`; o painel publico nao depende do OAuth.
- Cada origem publica (`data/publication.json` e GitHub Raw) possui timeout de 3,5 s com AbortController; erros finalizam em "Não informada", com diagnostico no console e tooltip.
- Sem `localStorage` como fonte de dados oficial; data real vem exclusivamente de `publication.json` publico.
- Cabecalho, rodape e cache do `upload.js` atualizados para v1.8.29.
- Worker, calculos, JSON, tabelas e PNG preservados. Teste de rede real em GitHub Pages: NAO VALIDADO.

## v1.8.28 - sincronizacao da identificacao da versao (07/12/2026)
- `index.html`: cabecalho e rodape identificados como `v1.8.28`; corrigida a referencia residual `v1.8.14` no rodape.
- `README.md` e `CHANGELOG.md`: registrada a identificacao consistente da versao e preservada a correcao anterior de leitura publica de `publication.json`.
- Sem alteracoes nas regras operacionais, autenticacao, dados, scripts, CSS ou Worker.
- Homologacao no GitHub Pages: pendente.

## v1.8.24 - hotfix de cache e print (05/12/2026)
- Causa comprovada: `index.html` da v1.8.23 ainda importava `js/dashboard-tools.js?v=1.8.14`, podendo manter o exportador antigo em cache.
- `index.html`: referencia do modulo de ferramentas atualizada para v1.8.24.
- `js/dashboard-tools.js`: dependencia `dashboard-export.js` versionada em v1.8.24.
- `js/dashboard-export.js`: corrigido posicionamento de texto alinhado a direita, utilizado na data de atualizacao no cabecalho do PNG.
- Mantidas as melhorias v1.8.23 de descricoes individuais e coluna dimensionada.
- Base operacional, Worker, filtros e calculos inalterados.
- Teste real no navegador de producao: NAO VALIDADO.

## v1.8.23 - exportacao PNG (05/12/2026)
- Origem: ZIP integral v1.8.22 recebido do usuario.
- `js/dashboard-export.js`: cabecalho RESUMO OPERACIONAL inclui `ATUALIZAÇÃO: DD/MM/YYYY HH:MM:SS`, lendo `dataFreshnessValue` do dashboard.
- Exportacao de TOTAL DE QUEBRAS desenha individualmente cada `.break-description`, alinhada verticalmente aos codigos, em vez de concatenar a descricao inteira em uma celula.
- Largura da coluna de descricoes no PNG calculada conforme o maior texto, evitando truncamento pelo limite anterior de 160 px. Tabelas interativas permanecem inalteradas.
- `js/dashboard-tools.js` e `index.html`: referencias versionadas para evitar cache antigo.
- Nenhuma alteracao nos JSON, regras operacionais ou Worker.
- Validacao visual real do PNG no navegador: PENDENTE.

## v1.8.22 - sincronizacao de publicacao e carregamento (05/12/2026)
- Apos confirmar o commit, o upload aguarda `data/base.json` refletir exatamente os registros publicados e `data/publication.json` refletir a data maxima.
- Busca sem cache com parametro exclusivo por requisicao; verifica disponibilidade por ate 90 segundos sem mostrar tabelas antigas como novas.
- Recarrega iframe com token exclusivo e aguarda sinal `report-data-ready` apos `loadAll`, normalizacao, deduplicacao e renderizacao. Em erro, mantem modal aberto e informa a pendencia.
- Botao Fechar e voltar ao painel executa sincronizacao pendente; nao libera painel desatualizado.
- Nenhuma alteracao nas regras de negocio, nos JSON operacionais ou no Worker.
- Pendente homologacao real de propagacao GitHub Pages e navegadores.

## v1.8.21 - KPI DATA ATUALIZACAO apos F5 (05/12/2026)
- Corrigido `js/upload.js`: `renderHistory()` agora e executado na inicializacao, depois de `session()` e `published()`. Antes era chamado somente apos publicar.
- `data/publication.json` passa a ter prioridade sobre `localStorage`, evitando dados locais desatualizados sobreporem a publicacao oficial.
- Mantido fallback local somente quando o JSON nao contem data valida ou nao pode ser lido.
- Preservados Worker, regras de negocio, tabelas e os arquivos da pasta `data/`.
- Nao testado em GitHub Pages; conferir URL, cache e fuso horario no navegador de producao.

## v1.8.20 - Worker integrado para persistencia atomica (05/12/2026)
- Origem: pacote v1.8.19 recebido, mais codigo real do Cloudflare Worker fornecido na conversa.
- `worker/worker.js`: preservados endpoints OAuth, sessao Bearer, KV e verificacao de escrita. `POST /publish` agora valida `publicationMetadata` e cria commit atomico para `data/base.json` e `data/publication.json` usando Git Trees API.
- `metadataPublished:true` so e retornado depois de atualizar a referencia da branch com sucesso.
- Nao alterar `data/publication.json` manualmente no pacote, pois a data deve ser gerada pelo upload real.
- O Worker deve ser publicado separadamente no Cloudflare; publicar apenas o ZIP no GitHub nao atualiza o Worker.
- Teste real de OAuth e publicacao no GitHub: NAO EXECUTADO.

## v1.8.19 - persistencia de DATA ATUALIZACAO (05/12/2026)
- Diagnostico: `data/publication.json` ja existe, mas Worker de producao nao incluido no pacote; `localStorage` nao e fonte compartilhada.
- `js/upload.js` exige `metadataPublished:true` para declarar publicacao completa; se base foi gravada isoladamente, orienta verificar commit antes de tentar novamente.
- Adicionado `worker/publication-persistence.js`: funcao de validacao de metadados e commit atomico de `data/base.json` e `data/publication.json` pela Git Trees API, para integrar ao Worker OAuth existente.
- **PENDENTE:** integrar a funcao no Worker de producao apos validacao de sessao, sem substituir o codigo de OAuth, e testar commit e leitura apos F5. Sem essa integracao a persistencia nao esta implementada em producao.
- Dados operacionais originais preservados.

## v1.8.18 - 05/12/2026 (origem: v1.8.17 real)
- Removido o corte de 12 codigos (`slice(0,12)`) no ranking de TOTAL DE QUEBRAS, para todas as colunas.
- Altura da tabela/listas de ofensores passa a acompanhar o conteudo, sem limite vertical artificial.
- Mantidos filtros, ordenacao, cores, regras de negocio, dados e fluxo de upload/publicacao da v1.8.17.
- Arquivos alterados: js/painel/tabela-quebras.js, css/painel/tabelas.css, index.html, painel.html, README.md, CHANGELOG.md, ATUALIZACAO_PROJETO.md.
- Testes de navegador/GitHub Pages: nao homologados.

## v1.8.17 - correção de timestamp (05/12/2026)
- Causa comprovada: `formatSourceDate` usava `Date.parse` sobre `File.lastModified` numérico (milissegundos), produzindo `NaN` e exibindo `Não informada`.
- Criada `sourceTimestamp` para aceitar timestamps numéricos, ISO e epoch em string, rejeitando valores ausentes e inválidos.
- Corrigida a apresentação na coluna `Modificação do arquivo` e a formatação do KPI quando há metadados disponíveis.
- O KPI compartilhado **continua dependendo** de publicação efetiva de `data/publication.json` pelo Worker externo. Nenhum valor é inventado a partir de datas de OS.
- Validação de publicação real, após F5 e em navegadores diferentes: NÃO TESTADA.


## v1.8.16 - metadados de origem do upload (05/12/2026)
- Corrigida a associação da linha da prévia (`nome do Excel / aba`) com o arquivo selecionado (`nome do Excel`), que anteriormente exibia `Não informado`.
- A coluna **Modificação do arquivo** agora usa `File.lastModified` e o formato `DD/MM/YYYY HH:MM:SS`, com segundos.
- O maior timestamp de origem continua sendo enviado como `publicationMetadata.maxSourceModifiedAt` ao Worker.
- **Pendente de homologação externa:** o Worker deve confirmar e persistir `data/publication.json` junto com `data/base.json` no GitHub para que o KPI seja compartilhado após F5 e em outros navegadores. O código do Worker de produção não está neste pacote.
- Os indicadores, regras operacionais e a base de produção foram preservados.

## v1.8.15: correção da DATA ATUALIZAÇÃO

- A data/hora de referência é o maior `File.lastModified` dos Excel efetivamente processados e publicados, com segundos (`DD/MM/YYYY HH:MM:SS`).
- Metadados capturados junto ao processamento, evitando divergência se a seleção mudar posteriormente.
- `POST /publish` recebe `publicationMetadata.maxSourceModifiedAt` e a lista de arquivos com datas ISO.
- O cartão consulta `data/publication.json` compartilhado e usa armazenamento local somente como fallback no navegador publicador.
- **Requisito de backend**: o Worker externo deve salvar `data/publication.json` junto de `data/base.json` no GitHub. Sem isso, outros navegadores continuarão sem a data. Não se deve inferir a data a partir de `Data` das OS ou da data do commit.
- Publicação em produção e atualização do Worker não foram executadas neste pacote.

## v1.8.14 (05/12/2026) - Compatibilidade de publicação

- `js/upload.js`: aceita resposta de publicação legada **somente** quando o Worker retorna HTTP de sucesso e `commit` não vazio. Não exige `metadataPublished: true` para confirmar `base.json`.
- Mensagem de sucesso distingue commit da base e sincronização dos metadados; ausência de confirmação de commit gera erro, não sucesso presumido.
- DATA ATUALIZAÇÃO: data do arquivo de origem persistida localmente após publicação confirmada; prioriza `data/publication.json` quando disponível e atual, com indicação da origem no tooltip. Seleção de Excel não altera a data publicada.
- `index.html` e versão do painel atualizados para v1.8.14.
- `data/` preservada byte a byte. Nenhuma regra de cálculo ou deduplicação alterada.
- **Limitação**: para data compartilhada entre navegadores, adaptar o Cloudflare Worker para publicar `data/publication.json` no mesmo commit de `base.json`. A implementação do Worker não integra este pacote.
- **Validação necessária**: teste de publicação real com Worker, inspeção do commit no GitHub e homologação visual no navegador.

# Histórico de alterações

### v1.8.13 | 05/12/2026
- Corrigido versionamento visível no index.html, footer e recursos para v1.8.13.
- KPI DATA ATUALIZAÇÃO lê data/publication.json persistido no repositório, sem depender de localStorage.
- POST /publish envia metadados de arquivos; sucesso exige confirmação metadataPublished do Worker.
- Incluído contrato de atualização atômica do Worker, que precisa de implementação externa.
- Datas históricas não foram inferidas: publicação.json inicia sem data até primeira publicação compatível.

### v1.8.12 | 05/12/2026
- Corrigida a cor integral das linhas ROTA, FINALIZADA e LIBERADA + DESATRELADA, incluindo título, TOTAL, UF e SIGLA, nos temas claro e escuro.
- Corrigida a alternância branco/cinza das linhas comuns, incluindo UF em CANCELADA, PENDENTE e % PRODUTIVIDADE.
- Ajustada a precedência CSS e a versão do recurso para evitar CSS antigo em cache.
- Sem alterações nos indicadores, regras de negócio ou arquivos de data/.

### v1.8.11 | 05/12/2026
- Ajustada a precedência dos estilos do modo escuro: texto branco sobre fundo escuro e preto nas células de cores condicionais.
- Aplicados os destaques de **ROTA** (`#BFBFBF`, preto), **FINALIZADA** (`#FFC000`, preto) e **LIBERADA + DESATRELADA** (`#DA291C`, branco) à linha inteira, inclusive Total, UF e SIGLA, nos dois temas.
- Mantida a alternância das linhas operacionais comuns e a formatação condicional de % QUEBRA.
- Reforçado o contraste dos percentuais de responsabilidade e dos códigos de quebra.
- Compactado o cartão **DATA ATUALIZAÇÃO**; horário máximo de modificação dos Excel exibido em `DD/MM/AAAA HH:mm:ss`.
- Preservados a pasta `data/`, os filtros e a fórmula homologada `% QUEBRA = QUEBRA / (FINALIZADA + QUEBRA)`.
- Atualizados `README.md` e adicionada documentação do processo em `PROCESSO_COMPLETO.md` (revisão documental, sem alteração de código).

### v1.8.10
- Destaques de toda a linha ROTA/FINALIZADA/LIBERADA em modo claro e escuro.
- Contraste da responsabilidade (branco), codigos de quebra e tecnico % quebra (preto).
- Data/hora de modificacao do Excel na Etapa 2 e maximo dos arquivos no cabecalho.
- Remocao de lista de arquivos e identidade duplicada do cabecalho.
- Dados e formulas preservados.

### v1.8.9
- Corrige precedencia CSS das cores ROTA, FINALIZADA e LIBERADA + DESATRELADA.
- Restaura alternancia branco/cinza nas demais linhas, inclusive UFs em EM CAMPO e PREVISAO.
- Compacta botoes de PNG e tema, mostra nome do GitHub autenticado e renomeia DATA ATUALIZACAO.
- Dados e regras de calculo preservados.

### v1.8.8 (consolidação completa)
- Integração da atualização incremental 1.8.8 ao projeto completo do GitHub.
- Resumo Operacional: restauração das cores ROTA (#BFBFBF), FINALIZADA (#FFC000) e LIBERADA + DESATRELADA (#DA291C).
- Canais: divisores LOCAIS e REMOTOS em #4B4F55, branco e negrito; contornos TOTAL/UF preservados.
- Total de Quebras: QUEBRA [VOLUME] no cabeçalho, descrições normalizadas na primeira coluna fixa (160 px), sem quebra de linha, com tooltip.
- README atualizado com regras de uso e fórmula homologada de quebra; arquivos da pasta data preservados integralmente.

### v1.8.7
- Remove fundos especiais da tabela 1.
- Restaura LOCAIS/REMOTOS e mantem bordas continuas em TOTAL/UF.
- Remove fundos escuros vazios da tabela 4.
- Inclui correcoes do hotfix de escopo de colunas.

### v1.8.6
- Data maxima dos registros e data de modificacao dos arquivos exibidas separadamente.
- Destaque ROTA, FINALIZADA e LIBERADA; linha de imediatadas removida da exibicao.
- Alternancia de canais e bordas externas de TOTAL/UF reforcadas.

### v1.8.5
- Agregacao de canais em uma unica passagem, reduzindo o custo da troca de grupo.
- Recorte da exportacao PNG na ultima linha de codigos ofensores.
- Base e formulas mantidas.

### v1.8.4
- Larguras unificadas entre as quatro tabelas e titulos alinhados.
- Contraste melhorado no modo escuro.
- Exportacao PNG via desenho direto no Canvas, sem foreignObject ou recursos externos.

### v1.8.3
- Zeros discretos, canais compactos com percentuais inteiros, cidades por nome.
- Botões Exportar PNG e Modo escuro.
- Base e cálculos preservados.

### v1.8.2
- ND inclui PME; quebra = quebra/(finalizada+quebra).
- Grade de canais sem margens; resultados centralizados horizontalmente, ranking alinhado ao topo.
- Rodape institucional visivel com relogio de Brasilia.

### v1.8.1
- Base Nordeste reprocessada por atribuição, com ID de atividade real e tipo de OS vinculado.
- Quebra anterior de imediata preservada, contagem consolidada.
- Matriz de canais com bordas contínuas e valores centralizados.
- Rodapé institucional com data/hora de Brasília.

### 1.7.0
- Fórmulas revisadas, tabela de legenda, tooltips e colunas compactas.
- Cores de responsabilidade e ranking técnico hierárquico.
- Cabeçalho homogêneo e metadados de publicação locais.

### 1.6.0 - 2026-12-04
- Reconstrução do status conforme expressões KNIME.
- Recriação de cidades.json.gz com SIGLA.
- Canais Locais e Remotos.
- Correção da identificação de quebras e desatreladas.

## Histórico de versões

### 1.5.0-painel-matricial - 2026-12-04
- Painel reconstruído em quatro matrizes alinhadas por Total, UF e Sigla.
- Seleção exclusiva ND, PME, BL e Migração.
- PME filtra tipos 1, 51 e 516 com Segmentação contendo PME.
- Fórmula de quebra corrigida para (Liberada + Desatrelada) / Rota.
- Cores condicionais: verde abaixo de 20%, amarelo de 20% a 24,99% e vermelho a partir de 25%.
- Inclusão das tabelas de responsabilidade e ranking de códigos de quebra.
- Remoção da tabela de detalhamento.
- Arquitetura modular em css/painel, js/painel, worker/painel e tests/painel.

### 1.3.1-drag-drop - 2026-12-04
- Área de upload convertida em dropzone funcional.
- Suporte a dragenter, dragover, dragleave e drop.
- Seleção por clique, teclado Enter/Espaço e arrastar e soltar.
- Validação de extensões .xlsx e .xls.
- Exibição dos nomes, quantidade e tamanho total dos arquivos selecionados.
- README atualizado com link para o CHANGELOG.

### 1.3.0-premium-ui - 2026-12-04
- Redesign profissional do cabeçalho, navegação e janela de atualização.
- Ícones vetoriais incorporados, sem dependência adicional.
- Botões com hierarquia visual por ação: processar, publicar e baixar.
- Modal estruturado em etapas, com status e tabela de validação aprimorados.
- Melhorias de contraste, tipografia, espaçamento, responsividade e acessibilidade.
- Preservação do frame, OAuth GitHub, leitura GZIP e regras operacionais.

### 1.2.0-dashboard-shell - 2026-12-04
- painel.html carregado automaticamente no iframe principal do index.
- Navegacao no cabecalho entre Painel geral e Visao tecnica.
- Atualizacao da base movida para modal sobreposto com fundo desfocado.
- Botao Atualizar base posicionado proximo ao login GitHub.
- Modal com fechamento pelo X, botao inferior, tecla Esc e clique externo.
- Fechamento bloqueado durante processamento e publicacao.
- Cabecalho reduzido para ampliar a area util do dashboard.
- Versao de edicao exibida no cabecalho.
- Recarregamento do frame apos publicacao confirmada.

### 1.1.1-gzip - 2026-12-04
- Leitura de agenda.json.gz, cidades.json.gz e prd.json.gz.
- Descompactacao GZIP no navegador.
- Correcao dos caminhos dos cadastros auxiliares.

### 1.1.0-regras-os - 2026-12-04
- Filtro dos tipos de OS 1, 51, 516, 43, 44 e 24.
- Expurgo das OS 24 nao elegiveis usando agenda, cidades e produtos.
- Contadores de tipos e migracoes expurgados na previa.

### 1.0.0-upload - 2026-12-03
- Interface de upload multiplo e previa de contagens.
- Deteccao de colunas por nome, independente da posicao e de colunas adicionais.
- Filtro SUSPENSO e unpivot de ate 10 OS por atividade.
- Exportacao e publicacao de base.json.

## v1.8.24 - revisao de limpeza do repositorio (05/12/2026)
- Origem: exportacao atual `Report-main.txt` fornecida pelo usuario. Versionamento funcional mantido em v1.8.24.
- Removidos apenas dois modulos sem referencias de execucao: `worker/publication-persistence.js` (logica de publicacao incorporada no `worker/worker.js`) e `worker/painel/agregacoes.worker.js` (nenhuma pagina instancia esse Worker).
- Preservados os tres HTML, CSS, JS de producao, `worker/worker.js`, contrato API, dados JSON/GZ, testes, fixtures e configuracao.
- Nenhum calculo, fluxo de autenticacao, regra de negocio ou referencia de script foi alterado.
- Teste real no GitHub Pages e Cloudflare: NAO EXECUTADO.
- Antes de apagar o repositorio remoto, preservar backup dos JSON atuais e confirmar que a exportacao recebida corresponde ao ultimo commit.

## v1.8.25 - alinhamento de colunas na exportacao PNG (05/12/2026)
- Origem: pacote limpo v1.8.24, sem alterar dados ou regras operacionais.
- `js/dashboard-export.js`: primeira coluna passa a ter largura identica (160 unidades canvas) em todas as quatro tabelas; TOTAL ND e cidades ficam nas mesmas coordenadas horizontais.
- Descricoes de quebra longas sao truncadas somente no PNG com `...` dentro da largura fixa, preservando o texto integral no dashboard.
- Ajustada a rotina de truncamento por largura medida para nao acumular reticencias nem cortar texto que caiba.
- `index.html` e `js/dashboard-tools.js`: referencias atualizadas para v1.8.25, evitando cache do exportador anterior.
- Homologacao visual em navegador real: PENDENTE.

## v1.8.26 - legibilidade dos numeros no PNG (05/12/2026)
- Origem: v1.8.25 completa.
- `js/dashboard-export.js`: colunas numericas ampliadas de 43 para 76 unidades canvas em todas as quatro tabelas. Pares de metricas em `% QUEBRA POR CANAL` passam de 21,5 para 38 unidades cada.
- Primeira coluna preservada em 160 unidades, com descricoes de quebra truncadas com `...` apenas quando necessario.
- Alinhamento horizontal entre as quatro tabelas mantido.
- `index.html` e `js/dashboard-tools.js`: referencias de cache atualizadas para v1.8.26.
- Dados, calculos, filtros, Worker e autenticacao preservados. Teste visual de exportacao no navegador: NAO VALIDADO.

## v1.8.27 - upload somente apos login GitHub (07/12/2026)
- `js/upload.js`: janela de carregamento nao abre antes de sessao GitHub autorizada e verificada pelo Worker. Botao desabilitado sem login, reabilitado apos confirmacao, e novamente bloqueado apos logout/expiracao detectada.
- Processamento de Excel bloqueado adicionalmente sem sessao; dashboard publico, exportacao PNG e leitura das bases permanecem disponiveis.
- `index.html`: versao e cache do upload atualizados.
- Worker OAuth, bases, filtros, metricas e layout do painel nao alterados.
- Teste real com GitHub OAuth: nao validado.

## v1.8.28 - leitura pública do KPI DATA ATUALIZAÇÃO (07/12/2026)
- Origem: Report-main (2).txt, v1.8.27, contendo publication.json preenchido.
- `js/upload.js`: leitura pública de `data/publication.json` sem autenticação; três tentativas com cache desabilitado, seguidas de fallback ao arquivo público no GitHub Raw.
- Eliminado o uso de `localStorage` como fonte visual do KPI, para não mascarar erros em janelas autenticadas e anônimas.
- Mensagem de erro registrada no console e no título do KPI quando ambas as origens falham; não inventa data.
- `index.html`: v1.8.28 e cache do módulo atualizado.
- Worker, JSON operacionais, regras de negócio, filtros, exportação PNG e acesso ao upload preservados.
- Leitura remota em GitHub Pages e janela anônima: PENDENTE DE HOMOLOGAÇÃO.
