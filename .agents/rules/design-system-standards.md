---
description: "Diretrizes de arquitetura, estilização, segurança, tipagem e testes para componentes e utilitários do @astraplay/ds"
alwaysApply: true
---

# Regra: Padrões de Desenvolvimento do `@astraplay/ds`

## 1. Estrutura & Independência de Domínio
- **`src/components/`**: componentes `Astra*.vue` e testes co-localizados `Astra*.spec.ts`, exportados via `src/components/index.ts`.
- **`src/volt/`**: wrappers PrimeVue v4 (`unstyled: true`) estilizados com Volt + `ptViewMerge` (`src/volt/utils.ts`). **Novos primitivos Volt devem usar imports relativos (`../utils`), nunca aliases `@/`.**
- **`src/enums/`**: enums tipados (`ButtonEnum`, `BadgeEnum`, `CardEnum`, `PanelEnum`, `InputEnum`, `ProgressEnum`).
- **`src/tokens/`**: `colors.ts` (inclui `FlexokiPalette`), `liquidGlass.ts`, `typography.ts`, `styles.ts`.
- **`src/composables/`**: hooks agnósticos (`useTheme.ts`, `useToast.ts`).
- **`src/utils/`**: utilitários puros (`inputMasks.ts`, `piiMask.ts`, `primevueLocale.ts`, `qrCodeMatrix.ts`, `segmentedBar.ts`, `urlSecurity.ts`, `notifications.ts`).
- **`src/styles/`**: `theme.css` (`@import "tailwindcss";`, `@import "tailwindcss-primeui";`, `@source "../";`, Liquid Glass, scrollbars) e `portal-flexoki.css`.
- **Zero acoplamento de negócio**: proibido importar `axios`, `pinia`, `vue-router` ou inserir regras específicas de um único produto/cliente.

## 2. Vue 3, TypeScript & `.d.ts`
- Utilizar sempre `<script setup lang="ts">`. Proibido Options API, mixins ou `any` sem justificativa.
- Seguir a ordem de macros exigida pelo ESLint: `defineProps` → `defineEmits` → `defineModel` → `defineSlots`.
- Componentes genéricos (`<script setup lang="ts" generic="T ...">`) **DEVEM** exportar a interface de props (`export interface Props<T ...>`) para que `vue-tsc -p tsconfig.build.json` gere declarações `.d.ts` sem erro `TS4025`.
- Fluxo de dados unidirecional via `props` e `emits` (ou `defineModel`).

## 3. Estilização Liquid Glass, Flexoki & 100% Dark Mode
- Todo componente deve funcionar em **Light Mode** e **Dark Mode** (`.dark` e `[data-theme="dark"]`) com tokens semânticos (`var(--bg-card)`, `var(--text-main)`, `var(--border-subtle)`) e classes `dark:`.
- Manter minimalismo monocromático Liquid Glass; evitar fundos roxos saturados ou efeito arco-íris em badges/chips neutros.
- Preservar `@source "../";` em `src/styles/theme.css` para que apps consumidores que importam `@astraplay/ds/styles` escaneiem as classes do `dist/` automaticamente no Tailwind CSS v4.
- Prevenir overflow com `flex-wrap` e `overflow-x-auto` onde aplicável.

## 4. Contratos Canônicos de UX, Redação & Segurança
- **Máscaras & Validação (`AstraInput` + `inputMasks.ts`)**:
  - `mask="email"`: lowercase/trim com suporte a `allowDevDomains`.
  - `mask="phone"`: prefixo padrão brasileiro `+55 ` e normalização E.164 (mantendo suporte a outros DDIs ao iniciar com `+`).
  - `mask="date"` / `mask="datetime"`: formato brasileiro `DD/MM/AAAA` e `DD/MM/AAAA HH:MM` com validação real de calendário; proibido depender de `type="date"`/`type="datetime-local"` nativos.
- **Danger Actions (`AstraConfirmDialog`)**: exigir palavra-chave digitada em campo com histórico do navegador desabilitado (`disableHistory`, `autocomplete="off"` e `name` único por abertura).
- **Abas (`AstraTabNav`)**: projetado para integrar dentro de `AstraCard` (`CardPadding.NONE`, `overflow-hidden`) imediatamente acima de `role="tabpanel"`.
- **Segurança**: sanitizar URLs externas via `sanitizeSafeUrl` (`src/utils/urlSecurity.ts`); proibido `v-html` não sanitizado.
- **UX Writing (`pt-BR`)**: *sentence case*, verbos no infinitivo em ações, `"Excluir"` em vez de `"Remover"`, sem ponto final em botões/labels/placeholders, moeda `R$ 1.234,56`, horários `24h` (`09:05`), datas `DD/MM/AAAA`, `tabular-nums` para números e `font-mono` para códigos técnicos.

## 5. ESLint Consumer Guard & Testes Co-localizados
- Manter [eslint.consumer.config.js](../../eslint.consumer.config.js) e [src/architecture/consumerGuard.spec.ts](../../src/architecture/consumerGuard.spec.ts) íntegros e sem referências a caminhos de repositórios externos.
- Todo componente, composable ou utilitário novo/alterado deve ter teste `*.spec.ts` co-localizado no mesmo diretório.
