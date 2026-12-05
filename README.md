# Report Quebra de Agenda

Dashboard modular para leitura da base operacional publicada pelo fluxo de atualização do `index.html`.

## Visões exclusivas

- **ND:** tipos 1, 51 e 516, exceto registros cuja Segmentação contenha PME.
- **PME:** tipos 1, 51 e 516 com `Segmentação` correspondente a `/PME/i`.
- **BL:** tipos 43 e 44.
- **Migração:** tipo 24 após a regra especial do processador.

## Painel

O `painel.html` apresenta quatro matrizes com a mesma hierarquia de colunas: **Total → UF → Sigla**.

1. Resumo operacional.
2. Quebra por canal.
3. Responsabilidade da quebra.
4. Quebras em ordem decrescente de volume.

A fórmula de quebra é:

```text
(LIBERADA + DESATRELADA) / ROTA
```

As cores condicionais são: verde abaixo de 20%, amarelo de 20% a menos de 25%, vermelho a partir de 25% e cinza sem rota.

## Estrutura

```text
painel.html
css/painel/
js/painel/
worker/painel/
tests/painel/
data/
```

## Publicação

Extraia o ZIP na raiz do repositório, mantendo todas as pastas. O `index.html` continua responsável pela importação, processamento e publicação da base.

## Testes

```bash
npm test
```

Consulte o [CHANGELOG.md](CHANGELOG.md) para o histórico de versões.

## Correção 1.6.0
- `data/cidades.json.gz` foi recriado a partir do cadastro atualizado com `SIGLA` (não usar `COD_BASE`).
- `status-knime.js` reconstrói STATUS, id_quebra e código DES a partir dos campos publicados.
- Quebra = OS classificadas com `id_quebra = 1` / rota elegível.
- Canais divididos em Locais e Remotos, com separador visual.
- A comparação exata com o Excel depende da mesma população e filtros de base/segmento.

## Versão 1.7.0
- Previsão = finalizada + em campo + pendente. Produtividade = previsão / rota. Quebra = quebra / (rota + quebra).
- Visão técnica expansível UN > login > código, com filtros de grupo, segmento, UF, cidade, UN, login e código.
- Histórico de publicação apresentado quando disponível no armazenamento do navegador; não é histórico global do servidor.
- `cidades.json.gz` conserva SIGLA.

### Nota de publicação v1.8.1
A base incluída foi reprocessada exclusivamente do Excel Nordeste disponível. Para publicar também Bahia/Sergipe, processe e consolide a respectiva origem antes de substituir o conjunto regional. O fluxo de novos uploads ainda deve ser homologado contra as regras de atribuição e quebra anterior.


## Versão 1.8.8: apresentação das matrizes

Esta versão consolida a atualização incremental sobre o projeto completo, incluindo os arquivos de `data/` já existentes no repositório original, **sem reprocessá-los**.

- **Tabela 1, Resumo Operacional:** ROTA em `#BFBFBF` com texto preto; FINALIZADA em `#FFC000` com texto preto; LIBERADA + DESATRELADA em `#DA291C` com texto branco. As demais linhas conservam a apresentação anterior.
- **Tabela 2, % Quebra por Canal:** divisores LOCAIS e REMOTOS em `#4B4F55`, com texto branco em negrito. Bordas externas das colunas TOTAL e UF continuam visíveis.
- **Tabela 4, Total de Quebras:** cabeçalho da primeira coluna identifica `INDICADOR` e `QUEBRA [VOLUME]`. A primeira coluna mostra as descrições dos códigos na ordem do ranking TOTAL; textos normalizados em maiúsculas sem diacríticos, com largura fixa de 160 px, sem quebra de linha e com tooltip completo.
- **Fórmula oficial de % QUEBRA:** `QUEBRA / (FINALIZADA + QUEBRA) × 100`. ND inclui todos os tipos `1`, `51` e `516`; PME é o subconjunto ND com segmentação PME.

### Arquivos de apresentação da v1.8.8

`js/painel/ajustes188.js` injeta `css/painel/ajustes188.css` durante a renderização. As tabelas atualizadas são `tabela-resumo.js`, `tabela-canais.js` e `tabela-quebras.js`. Não é necessário alterar os arquivos da pasta `data/` para aplicar esta atualização visual.

### Publicação

Publique **todo o conteúdo** da pasta `Report-main/` na raiz do repositório, mantendo os caminhos relativos. Em seguida, recarregue a página sem cache (`Ctrl + F5`). Para mudanças apenas de apresentação, não é necessário reenviar as planilhas Excel.


## v1.8.9
Correcoes visuais no Resumo Operacional e compactacao dos botoes de exportacao e tema. O botao GitHub apresenta `Logado: nome` quando a sessao esta autenticada; sair continua disponivel. A pasta `data/` nao foi reprocessada.


## v1.8.10
A data/hora de atualizacao no cabecalho corresponde ao maior `File.lastModified` dos Excel selecionados/publicados, registrada em metadados locais do navegador. A Etapa 2 mostra a modificacao de cada arquivo. Publicacoes anteriores sem esse metadado exibem "Nao informada" ate nova selecao/publicacao. As cores da Tabela 1 sao identicas nos dois temas.


## v1.8.11
O tema escuro utiliza texto branco em fundos escuros e texto preto nas cores condicionais. Os destaques ROTA, FINALIZADA e LIBERADA permanecem nos dois temas. O cartao DATA ATUALIZACAO mostra o maior horario de modificacao dos Excel com segundos.
