# `@astraplay/ds` — Mapa Canônico de Componentes, Tokens e Utilitários

> Consulte este catálogo antes de criar novos componentes. Todos os componentes base reutilizáveis do Design System pertencem ao pacote **`@astraplay/ds`**, seguindo **PrimeVue v4 (unstyled) + Volt + Tailwind CSS v4**, estética **Liquid Glass** e tema opcional **Flexoki** (`@astraplay/ds/portal-styles`).

---

## 1. Exports do Pacote

| Subpath | Destino | Finalidade |
| :--- | :--- | :--- |
| `@astraplay/ds` | `dist/index.js` / `dist/index.d.ts` | Componentes `Astra*`, composables, enums, tokens, utils e re-export do Volt |
| `@astraplay/ds/volt` | `dist/volt/index.js` / `dist/volt/index.d.ts` | Wrappers PrimeVue Volt (`VoltButton`, `VoltCard`, `VoltDataTable`, etc.) |
| `@astraplay/ds/styles` | `dist/styles/theme.css` | Base Tailwind v4 + `tailwindcss-primeui`, `@source "../";`, Liquid Glass e `[data-bg-style]` |
| `@astraplay/ds/portal-styles` | `dist/styles/portal-flexoki.css` | Tema opcional **Flexoki** (Light Paper `#FFFCF0` / Dark `#100F0F`) para portais |
| `@astraplay/ds/eslint-config` | `eslint.config.js` | Configuração base ESLint (Vue 3 + TypeScript + Stylistic) |
| `@astraplay/ds/eslint-consumer` | `eslint.consumer.config.js` | Guardrails ESLint para apps consumidores (bloqueia tags nativas e imports diretos de `primevue/*`) |

---

## 2. Componentes `Astra*` (`src/components/`)

| Componente | Arquivo | Finalidade |
| :--- | :--- | :--- |
| `AstraActionMenu` | [`AstraActionMenu.vue`](../src/components/AstraActionMenu.vue) | Menu dropdown de ações por item/linha |
| `AstraActivityFeed` | [`AstraActivityFeed.vue`](../src/components/AstraActivityFeed.vue) | Feed de atividades com filtros e paginação por cursor |
| `AstraAlert` | [`AstraAlert.vue`](../src/components/AstraAlert.vue) | Alertas contextuais (`info`, `success`, `warning`, `danger`) |
| `AstraAppShell` | [`AstraAppShell.vue`](../src/components/AstraAppShell.vue) | Shell administrativo com mini-sidebar Liquid Glass, drawer mobile e topbar |
| `AstraAuthShell` | [`AstraAuthShell.vue`](../src/components/AstraAuthShell.vue) | Layout centralizado para telas de autenticação |
| `AstraBadge` | [`AstraBadge.vue`](../src/components/AstraBadge.vue) | Selos de status tipados (`BadgeVariant`, `BadgeSize`) |
| `AstraBarChartCard` | [`AstraBarChartCard.vue`](../src/components/AstraBarChartCard.vue) | Card analítico com gráfico de barras |
| `AstraButton` | [`AstraButton.vue`](../src/components/AstraButton.vue) | Botão canônico com loading, variantes (`ButtonVariant`) e links seguros |
| `AstraCard` | [`AstraCard.vue`](../src/components/AstraCard.vue) | Superfície de conteúdo Liquid Glass (`CardVariant`, `CardPadding`) |
| `AstraCheckbox` | [`AstraCheckbox.vue`](../src/components/AstraCheckbox.vue) | Checkbox acessível sobre `VoltCheckbox` |
| `AstraColorPicker` | [`AstraColorPicker.vue`](../src/components/AstraColorPicker.vue) | Seletor de cor hexadecimal com preview |
| `AstraConfirmDialog` | [`AstraConfirmDialog.vue`](../src/components/AstraConfirmDialog.vue) | Diálogo de confirmação destrutiva com digitação e histórico desabilitado |
| `AstraCursorPagination` | [`AstraCursorPagination.vue`](../src/components/AstraCursorPagination.vue) | Controle de paginação exclusivamente por cursor (`hasMore`, `@load-more`) |
| `AstraDataTable` | [`AstraDataTable.vue`](../src/components/AstraDataTable.vue) | Tabela de dados genérica (`T`) sobre `VoltDataTable` |
| `AstraDatePicker` | [`AstraDatePicker.vue`](../src/components/AstraDatePicker.vue) | Calendário PrimeVue Volt com suporte Dark Mode |
| `AstraDocumentWebview` | [`AstraDocumentWebview.vue`](../src/components/AstraDocumentWebview.vue) | Visualizador embutido de documentos com ações seguras |
| `AstraDropdown` | [`AstraDropdown.vue`](../src/components/AstraDropdown.vue) | Menu flutuante reutilizável |
| `AstraFieldError` | [`AstraFieldError.vue`](../src/components/AstraFieldError.vue) | Renderização acessível de mensagens de validação (string, lista ou mapa Laravel 422) |
| `AstraFileUpload` | [`AstraFileUpload.vue`](../src/components/AstraFileUpload.vue) | Upload de arquivos com preview e sanitização de URL |
| `AstraImageFocusControl` | [`AstraImageFocusControl.vue`](../src/components/AstraImageFocusControl.vue) | Controle interativo de ponto focal (`X`/`Y`) e zoom de imagem |
| `AstraInput` | [`AstraInput.vue`](../src/components/AstraInput.vue) | Input de texto com máscaras (`email`, `phone`, `date`, `datetime`, `currency`, `percentage`) |
| `AstraInspectorCard` | [`AstraInspectorCard.vue`](../src/components/AstraInspectorCard.vue) | Card inspetor lateral com metadados e próximos passos |
| `AstraKeyValueList` | [`AstraKeyValueList.vue`](../src/components/AstraKeyValueList.vue) | Lista estruturada chave-valor com sub-itens |
| `AstraMetricTile` | [`AstraMetricTile.vue`](../src/components/AstraMetricTile.vue) | Bloco compacto de métrica |
| `AstraModal` | [`AstraModal.vue`](../src/components/AstraModal.vue) | Modal Liquid Glass sobre `VoltDialog` |
| `AstraNotificationBell` | [`AstraNotificationBell.vue`](../src/components/AstraNotificationBell.vue) | Sino de notificações com contador e lista interativa |
| `AstraPageHeader` | [`AstraPageHeader.vue`](../src/components/AstraPageHeader.vue) | Cabeçalho Dual Responsive com breadcrumbs, voltar, stats e ações |
| `AstraPanel` | [`AstraPanel.vue`](../src/components/AstraPanel.vue) | Painel estrutural (`PanelVariant`, `PanelPadding`) |
| `AstraProcessStatusMap` | [`AstraProcessStatusMap.vue`](../src/components/AstraProcessStatusMap.vue) | Mapa visual de estágios e status de processo |
| `AstraProgress` | [`AstraProgress.vue`](../src/components/AstraProgress.vue) | Barra de progresso contínua (`ProgressVariant`) |
| `AstraQrCode` | [`AstraQrCode.vue`](../src/components/AstraQrCode.vue) | Renderizador SVG de QR Code 100% client-side |
| `AstraSecondaryMouseClickActionMenu` | [`AstraSecondaryMouseClickActionMenu.vue`](../src/components/AstraSecondaryMouseClickActionMenu.vue) | Menu de contexto acionado por clique direito |
| `AstraSegmentedBar` | [`AstraSegmentedBar.vue`](../src/components/AstraSegmentedBar.vue) | Barra proporcional segmentada |
| `AstraSegmentedBarCard` | [`AstraSegmentedBarCard.vue`](../src/components/AstraSegmentedBarCard.vue) | Card com barra segmentada e legenda |
| `AstraSecurityCodeInput` | [`AstraSecurityCodeInput.vue`](../src/components/AstraSecurityCodeInput.vue) | Input OTP/código de segurança em slots |
| `AstraSelect` | [`AstraSelect.vue`](../src/components/AstraSelect.vue) | Select com busca e tipagem genérica (`T`) sobre `VoltSelect` |
| `AstraSkeleton` | [`AstraSkeleton.vue`](../src/components/AstraSkeleton.vue) | Skeleton screen com shimmer Liquid Glass |
| `AstraSocialIcon` | [`AstraSocialIcon.vue`](../src/components/AstraSocialIcon.vue) | Ícones SVG dedicados de redes sociais (`AstraSocialNetwork`) |
| `AstraStatCard` | [`AstraStatCard.vue`](../src/components/AstraStatCard.vue) | Card de KPI com `tabular-nums` |
| `AstraStepper` | [`AstraStepper.vue`](../src/components/AstraStepper.vue) | Stepper progressivo sobre `VoltStepper` |
| `AstraStepSummaryCard` | [`AstraStepSummaryCard.vue`](../src/components/AstraStepSummaryCard.vue) | Card resumo de etapas/checklist |
| `AstraTabNav` | [`AstraTabNav.vue`](../src/components/AstraTabNav.vue) | Barra de abas com scroll horizontal e badges |
| `AstraTextarea` | [`AstraTextarea.vue`](../src/components/AstraTextarea.vue) | Campo multiline sobre `VoltTextarea` |
| `AstraThemeToggle` | [`AstraThemeToggle.vue`](../src/components/AstraThemeToggle.vue) | Alternador de tema Light/Dark e estilo de fundo |
| `AstraTimeSeriesChart` | [`AstraTimeSeriesChart.vue`](../src/components/AstraTimeSeriesChart.vue) | Gráfico SVG de série temporal |
| `AstraToastContainer` | [`AstraToastContainer.vue`](../src/components/AstraToastContainer.vue) | Container global de toasts com `useToast()` |
| `AstraWorkloadStrip` | [`AstraWorkloadStrip.vue`](../src/components/AstraWorkloadStrip.vue) | Faixa compacta de distribuição de carga |

---

## 3. Tokens, Composables, Enums & Utilitários

- **Tokens (`src/tokens/`)**: [`colors.ts`](../src/tokens/colors.ts), [`liquidGlass.ts`](../src/tokens/liquidGlass.ts), [`typography.ts`](../src/tokens/typography.ts), [`styles.ts`](../src/tokens/styles.ts)
- **Composables (`src/composables/`)**: [`useTheme.ts`](../src/composables/useTheme.ts), [`useToast.ts`](../src/composables/useToast.ts), [`useValidationErrors.ts`](../src/composables/useValidationErrors.ts)
- **Enums (`src/enums/`)**: `BadgeEnum`, `ButtonEnum`, `CardEnum`, `InputEnum`, `PanelEnum`, `ProgressEnum`
- **Utilitários (`src/utils/`)**:
  - [`inputMasks.ts`](../src/utils/inputMasks.ts): máscaras e validadores de e-mail, telefone internacional E.164 (`+55`), data/hora brasileira (`DD/MM/AAAA`), moeda e percentual.
  - [`laravelValidation.ts`](../src/utils/laravelValidation.ts): normalização e extração de erros Laravel 422 (`extractLaravelValidation`, `normalizeFieldErrors`, `isLaravelValidationResponse`).
  - [`piiMask.ts`](../src/utils/piiMask.ts): mascaramento visual LGPD (`maskPersonName`, `maskEmailAddress`, `maskCpfDisplay`, `maskPhoneDisplay`).
  - [`urlSecurity.ts`](../src/utils/urlSecurity.ts): `sanitizeSafeUrl` contra `javascript:`, `data:`, `vbscript:` e `//`.
  - [`qrCodeMatrix.ts`](../src/utils/qrCodeMatrix.ts): geração pure-TS de matriz QR Code.
  - [`segmentedBar.ts`](../src/utils/segmentedBar.ts): `allocateSegmentedPercentages`.
  - [`notifications.ts`](../src/utils/notifications.ts): `mapPortalNotification`, `formatNotificationTime`, `formatNotificationDateTime`.
  - [`primevueLocale.ts`](../src/utils/primevueLocale.ts): `ASTRA_PRIMEVUE_LOCALE_PT_BR`.
