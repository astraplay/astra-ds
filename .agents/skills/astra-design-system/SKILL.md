---
name: astra-design-system
description: Guia completo do Design System @astraplay/ds alinhado ao padrão Liquid Glass com PrimeVue v4 + Volt + Tailwind CSS v4 e tema opcional Flexoki para portais.
metadata:
  version: "2.1.0"
---

# Design System `@astraplay/ds`

O pacote `@astraplay/ds` centraliza tokens Liquid Glass, tema opcional Flexoki para portais (`./portal-styles`), mapas de estilo, enums TypeScript, primitivos PrimeVue v4 + Volt (`./volt`) e componentes canônicos reutilizáveis em qualquer aplicação Vue 3.

## 1. Filosofia Visual (Liquid Glass & Flexoki)
- **Liquid Glass (Base via `@astraplay/ds/styles`)**:
  - **Light Mode**: superfícies translúcidas brancas/neutras (`--bg-card`, `--glass-bg-elevated`), texto de alto contraste (`#0f172a`) e bordas finas (`--glass-border`).
  - **Dark Mode**: grafite/carvão neutro (`--color-base: #0c0d10`, `--bg-card: #1a1c22`) com specular highlight discreto (`--glass-specular-highlight`).
- **Tema Opcional Flexoki para Portais Administrativos (`@astraplay/ds/portal-styles`)**:
  - **Light Mode (Flexoki Paper)**: fundo papel quente (`#FFFCF0` / `#F2F0E5`), bordas `#E6E4D9` / `#DAD8CE` / `#CECDC3` e texto `#100F0F` / `#6F6E69`.
  - **Dark Mode (Flexoki Black)**: fundo `#100F0F` base, `#1C1B1A` cards, `#282726` / `#343331` / `#403E3C` UI e texto `#CECDC3` / `#878580`.
  - **Papéis Semânticos (`FlexokiPalette`)**: Accent/Botão Primário Laranja (`#BC5215` light / `#DA702C` dark), Danger Vermelho (`#AF3029` light / `#D14D41` dark), Success Verde (`#66800B` light / `#879A39` dark) e Link/Info Azul (`#205EA6` light / `#4385BE` dark).
- **Menus do Shell (`AstraAppShell`) vs Demais Componentes**:
  - `AstraAppShell` utiliza mini-sidebar ocupando toda a altura (`fixed inset-y-0 left-0 w-[56px]`), header superior ocupando toda a largura (`w-full h-12`), sem bordas retas simples (`!border-0`), com separadores em gradiente `.astra-hairline`, itens `rounded-2xl`, ícones `w-3.5 h-3.5` (`14px`) e encontro curvo (`lg:rounded-tl-[26px]`) com a área principal.
  - Os demais componentes (`AstraCard`, `AstraPanel`, `AstraStatCard`, `AstraPageHeader`, `AstraButton`, `AstraBadge`, `AstraTabNav`, `AstraAlert`, `AstraModal`, `AstraDataTable`, `AstraInput`, `AstraSelect`, `AstraToastContainer`) seguem os tokens canônicos em [src/tokens/styles.ts](../../../src/tokens/styles.ts).
- **Utilitários CSS (`src/styles/theme.css`)**:
  - `@source "../";` obrigatório para varredura Tailwind CSS v4 nos apps consumidores.
  - `.glass-card` / `.astra-liquid-glass`, `.glass-surface` / `.astra-liquid-glass-elevated`, `.glass-dock`, `.glass-modal`, `.glass-specular-t`, `.astra-hairline`, `.astra-liquid-canvas`, `.spotlight-card`, `.astra-hatched-glass`, `.astra-aura-banner`, `.no-scrollbar`.
  - `[data-bg-style="gradient|grid|neutral"]` controlado via `useTheme()`.

## 2. Tokens & Enums
- **Tokens (`src/tokens/`)**: `ColorTokens`, `FlexokiPalette`, `LiquidGlassTokens`, `GlassSurfacePresets`, `TypographyTokens`, `ButtonStyleMap`, `ButtonSubtleStyleMap`, `ButtonSizeMap`, `BadgeStyleMap`, `BadgeSizeMap`, `InputSizeMap`, `InputStateMap`, `CardVariantMap`, `CardPaddingMap`, `PanelVariantMap`, `PanelPaddingMap`, `SemanticTextToneMap`.
- **Enums (`src/enums/`)**:
  - `ButtonVariant` (`PRIMARY`, `SECONDARY`, `ACCENT`, `DANGER`, `AI`, `GHOST`, `OUTLINE`, `LINK`, `CONTRAST`), `ButtonSize` (`XS`, `SM`, `MD`, `LG`)
  - `BadgeVariant` (`PRIMARY`, `SECONDARY`, `SUCCESS`, `WARNING`, `DANGER`, `INFO`, `AI`, `PURPLE`, `NEUTRAL`), `BadgeSize` (`SM`, `MD`, `LG`)
  - `CardVariant` (`DEFAULT`, `HERO`, `ACCENT`, `MUTED`, `AI_DARK`, `AI_GLOW`, `GLASS`, `GLASS_ELEVATED`, `GLASS_DOCK`, `OUTLINE`), `CardPadding` (`NONE`, `SM`, `MD`, `LG`, `XL`)
  - `PanelVariant` (`DEFAULT`, `BORDERED`, `MUTED`, `ACCENT`), `PanelPadding` (`NONE`, `SM`, `MD`, `LG`, `XL`)
  - `InputSize` (`SM`, `MD`, `LG`), `InputState` (`DEFAULT`, `ERROR`, `SUCCESS`)
  - `ProgressVariant`

## 3. Componentes Exportados (`src/components/`)
- **Layout & Navegação**: `AstraAppShell`, `AstraAuthShell`, `AstraPageHeader`, `AstraPanel`, `AstraTabNav`, `AstraDropdown`, `AstraActionMenu`, `AstraSecondaryMouseClickActionMenu`, `AstraToastContainer`.
- **Dados, Ações & Formulários**: `AstraButton`, `AstraBadge`, `AstraCard`, `AstraSkeleton`, `AstraStatCard`, `AstraMetricTile`, `AstraKeyValueList`, `AstraInspectorCard`, `AstraStepSummaryCard`, `AstraAlert`, `AstraInput`, `AstraTextarea`, `AstraSelect`, `AstraCheckbox`, `AstraDatePicker`, `AstraColorPicker`, `AstraFileUpload`, `AstraSecurityCodeInput`, `AstraImageFocusControl`, `AstraModal`, `AstraConfirmDialog`, `AstraDataTable`, `AstraActivityFeed`, `AstraCursorPagination`, `AstraWorkloadStrip`, `AstraSegmentedBar`, `AstraSegmentedBarCard`, `AstraBarChartCard`, `AstraTimeSeriesChart`, `AstraProcessStatusMap`, `AstraNotificationBell`, `AstraStepper`, `AstraQrCode`, `AstraSocialIcon`, `AstraDocumentWebview`, `AstraThemeToggle`.

## 4. Regras Obrigatórias no Repositório
1. Todos os primitivos reutilizáveis residem em `src/components/` e `src/volt/` sem acoplamento a regras de negócio, `axios`, `pinia` ou `vue-router`.
2. Novos primitivos Volt em `src/volt/` devem usar imports relativos (`../utils`), nunca aliases `@/`.
3. Componentes genéricos (`generic="T ..."`) devem exportar `export interface Props<T ...>` para geração de `.d.ts` limpa.
4. Todo componente, composable ou utilitário deve possuir teste co-localizado `*.spec.ts` e estar catalogado em [docs/component-map.md](../../../docs/component-map.md).
5. Seguir em conjunto [`diagramacao-sistemas-web`](../diagramacao-sistemas-web/SKILL.md) e [`leis-de-usabilidade`](../leis-de-usabilidade/SKILL.md).
