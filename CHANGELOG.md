## Histórico de versões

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
