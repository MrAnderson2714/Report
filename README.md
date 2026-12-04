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
