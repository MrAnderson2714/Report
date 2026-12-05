# Acompanhamento do Dashboard Report

## 05/12/2026 - Ajuste visual v1.8.12
- Origem: Report-main (2).zip disponibilizado no projeto; **não foi possível confirmar equivalência com o clone SharePoint atual**.
- Backup: Report_Backup_origem_v1.8.11_20261205.zip (cópia integral do ZIP de origem).
- Alterados: css/painel/ajustes188.css, js/painel/ajustes188.js, painel.html, README.md, CHANGELOG.md.
- Correções: destaque de ROTA/FINALIZADA/LIBERADA em todas as colunas e temas; alternância das linhas normais incluindo UF.
- Dados e regras: preservados.
- Pendente: validar visualmente no navegador e aplicar ao clone SharePoint após confirmar backup da versão atual do clone.

## 05/12/2026 - v1.8.13
- Corrigida a versão visível em index.html e recursos.
- Persistência planejada em data/publication.json; leitura implementada no frontend e contrato de gravação documentado.
- Bloqueio de confirmação quando Worker não comprovar gravação de metadados.
- Pendente: implementar alteração no Worker externo e homologar publicação/F5 no GitHub Pages.
- Clone SharePoint não modificado; backup desta edição: Report_Backup_v1.8.12_20261205.zip.
