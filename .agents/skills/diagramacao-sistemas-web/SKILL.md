---
name: diagramacao-sistemas-web
description: Aplica princípios de diagramação, grid, ritmo espacial, hierarquia tipográfica e densidade de informação adaptados ao @astraplay/ds para projetar, auditar ou evoluir componentes e layouts web.
metadata:
  version: "1.1.0"
---

# Diagramação de Sistemas Web (`@astraplay/ds` + Liquid Glass)

## Objetivo
Garantir que os componentes de layout e padrões de tela suportados pelo [`@astraplay/ds`](../../../src/components/index.ts) mantenham estrutura previsível, leitura rápida, equilíbrio entre espaço em branco e densidade de dados, alinhamento em grid `12 / 8 / 4` e responsividade consistente.

Use em conjunto com [`astra-design-system`](../astra-design-system/SKILL.md) e [`leis-de-usabilidade`](../leis-de-usabilidade/SKILL.md).

---

## 1. Arquitetura de Tela (App Shell & Containers)
- **Navegação**:
  - Portais administrativos: [`AstraAppShell`](../../../src/components/AstraAppShell.vue) com mini-sidebar fixa/colapsável (`56px–72px`) e topbar (`48px–64px`).
  - Autenticação: [`AstraAuthShell`](../../../src/components/AstraAuthShell.vue) centralizado em `.astra-liquid-canvas`.
- **Área de Conteúdo Horizontal**:
  - Em sistemas administrativos com `AstraAppShell`, a área de conteúdo ocupa quase todo o espaço horizontal disponível (`w-full`, herdando `px-[2%] sm:px-[1.5%] py-5 sm:py-6`), evitando restrições estreitas como `max-w-[1200px]` / `max-w-7xl` na view raiz.
- **Cabeçalho de Página (`AstraPageHeader` em Card Padronizado)**:
  - Renderiza sempre dentro de [`AstraCard`](../../../src/components/AstraCard.vue) (`CardVariant.GLASS`, `CardPadding.MD` por padrão via `framed = true`), unificando voltar (`backHref` / `backTo`), breadcrumbs, título/badges à esquerda e ações (`#actions` / `#actions-mobile`) à direita.
- **Navegação por Abas (`AstraTabNav` + Painel Unificado)**:
  - Todo conteúdo controlado por [`AstraTabNav`](../../../src/components/AstraTabNav.vue) deve residir dentro do mesmo `AstraCard` (`:padding="CardPadding.NONE"` + `class="overflow-hidden"`) imediatamente conectado abaixo da barra de abas em um container `role="tabpanel"`.

---

## 2. Grid e Sistema Espacial (Escala 4pt / 8pt)
- **Grid base responsivo**:
  - Desktop: **12 colunas** (`lg:grid-cols-12`).
  - Tablet: **8 colunas** (`md:grid-cols-8`).
  - Mobile: **4 colunas** (`grid-cols-4`).
- **Escala de espaçamento múltipla de `4px` / `8px`**:
  - Micro / interno ao campo (`4px–8px`): `gap-1` (`4px`), `gap-1.5` (`6px`), `gap-2` (`8px`).
  - Entre irmãos de um mesmo grupo (`12px–16px`): `gap-3` (`12px`), `gap-4` (`16px`).
  - Entre blocos / seções / colunas de cards (`24px–32px`): `gap-6` (`24px`), `gap-8` (`32px`).
  - Respiro macro (`32px–48px`): `py-6 sm:py-8` ou `gap-12` (`48px`).
- **Regra da Proximidade Espacial**:
  - Espaçamento interno ao componente (`gap-1.5`) < espaçamento entre irmãos (`gap-4`) < espaçamento entre seções (`gap-6` / `gap-8`).

---

## 3. Arranjos Estruturais Canônicos
1. **Faixa de KPIs (3 a 4 cards)**:
   - Grid `grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4` com [`AstraStatCard`](../../../src/components/AstraStatCard.vue) em `col-span-4 md:col-span-4 lg:col-span-3` e números com `tabular-nums`.
2. **Formulários & Detalhe (Split Editorial `8 / 4`)**:
   - Área principal à esquerda (`lg:col-span-8`) dentro de `AstraCard`, subgrid de 2 colunas para campos curtos; painel contextual/resumo à direita (`lg:col-span-4`).
3. **Listagens, Feeds & Paginação por Cursor**:
   - Barras de filtro em grid (`12 / 8 / 4`), tabelas via [`AstraDataTable`](../../../src/components/AstraDataTable.vue) (`embedded`) e paginação exclusivamente por cursor com [`AstraCursorPagination`](../../../src/components/AstraCursorPagination.vue) ou [`AstraActivityFeed`](../../../src/components/AstraActivityFeed.vue).

---

## 4. Hierarquia Tipográfica & Densidade Liquid Glass
- **Nível 1 (Título da Tela — `AstraPageHeader`)**: `text-xl sm:text-2xl font-bold tracking-tight`.
- **Nível 2 (Seções / `AstraCard`)**: `text-base sm:text-lg font-bold tracking-tight`.
- **Nível 3 (Rótulos / Metadados / Valores)**:
  - Labels e legendas: `text-xs font-medium text-slate-500 dark:text-slate-400`.
  - Valores financeiros e quantidades: `tabular-nums font-semibold`.
  - Identificadores técnicos e códigos: `font-mono`.
- **Ação Primária Única (Von Restorff)**:
  - Máximo **1 ação primária (`ButtonVariant.PRIMARY`)** por zona visual; ações secundárias usam `SECONDARY`, `OUTLINE` ou `GHOST`, e ações destrutivas exigem [`AstraConfirmDialog`](../../../src/components/AstraConfirmDialog.vue).
