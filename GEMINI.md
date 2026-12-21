# `@astraplay/ds` — Diretrizes de Desenvolvimento e Arquitetura para Gemini / Antigravity

Este documento estabelece os princípios arquiteturais, padrões visuais, contratos de componentes e regras de qualidade do pacote público **`@astraplay/ds`** (`https://github.com/astraplay/astra-ds`).

---

## 1. Stack Tecnológica

- **Biblioteca UI (`@astraplay/ds`)**: Vue 3.5+ (Composition API com `<script setup lang="ts">`), TypeScript estrito, PrimeVue v4 (`unstyled: true`) + **Volt**, Tailwind CSS v4 (`@tailwindcss/vite` + `tailwindcss-primeui`), `tailwind-merge` e `lucide-vue-next`.
- **Empacotamento & Tipos**: Vite (`build.lib` multi-entry ESM em `dist/index.js` e `dist/volt/index.js`), geração de declarações TypeScript via `vue-tsc -p tsconfig.build.json` (`dist/**/*.d.ts`) e distribuição de CSS (`dist/styles/theme.css` e `dist/styles/portal-flexoki.css`).
- **Qualidade & Testes**: ESLint (`npm run lint`), `vue-tsc` (`npm run type-check`), Vitest + `@vue/test-utils` (`npm run test:unit`) e `npm pack --dry-run`.

---

## 2. Princípios Arquiteturais do Design System

1. **Biblioteca Agnóstica de Domínio**:
   - `@astraplay/ds` deve ser reutilizável em **qualquer sistema frontend Vue 3**.
   - É **proibido** incluir regras de negócio específicas de produto/cliente, clientes HTTP (`axios`), stores (`pinia`), rotas (`vue-router`), URLs de API ou constantes regulatórias de domínio dentro de `src/`.
   - Dependências compartilhadas com o app consumidor (`vue`, `primevue`, `@primevue/icons`, `lucide-vue-next`, `tailwindcss`) ficam em `peerDependencies` (e em `devDependencies` para testes/build locais), evitando duplicação de instâncias nos projetos consumidores.

2. **Organização Canônica (`src/`)**:
   - `src/components/`: Componentes de sistema e UI (`Astra*.vue`) com testes co-localizados (`Astra*.spec.ts`) e exportados via `src/components/index.ts`.
   - `src/volt/`: Wrappers estilizados do PrimeVue v4 (`VoltButton`, `VoltCard`, `VoltDataTable`, `VoltDatePicker`, `VoltDialog`, `VoltSelect`, etc.). **Novos primitivos Volt devem usar imports relativos (`../utils`), nunca aliases `@/`.**
   - `src/enums/`: Enums tipados de variantes, tamanhos e estados (`ButtonEnum`, `BadgeEnum`, `CardEnum`, `PanelEnum`, `InputEnum`, `ProgressEnum`).
   - `src/tokens/`: Tokens de cor (`colors.ts`, incluindo `FlexokiPalette`), Liquid Glass (`liquidGlass.ts`), tipografia (`typography.ts`) e mapas de estilo (`styles.ts`).
   - `src/composables/`: Hooks reutilizáveis (`useTheme.ts`, `useToast.ts`) com testes `*.spec.ts`.
   - `src/utils/`: Utilitários puros agnósticos (`inputMasks.ts`, `piiMask.ts`, `primevueLocale.ts`, `qrCodeMatrix.ts`, `segmentedBar.ts`, `urlSecurity.ts`, `notifications.ts`).
   - `src/styles/`:
     - `theme.css`: Base Tailwind CSS v4 + `tailwindcss-primeui`, `@source "../";`, tokens Liquid Glass, scrollbar customizada e `[data-bg-style]`.
     - `portal-flexoki.css`: Tema opcional **Flexoki** para portais administrativos (`@import "@astraplay/ds/portal-styles";`).
   - `src/architecture/consumerGuard.spec.ts` + `eslint.consumer.config.js`: Regras exportadas via `@astraplay/ds/eslint-consumer` para garantir que apps consumidores não usem tags HTML nativas (`<button>`, `<input>`, `<select>`, `<textarea>`, `<dialog>`), `alert()`/`confirm()`, imports diretos de `primevue/*` ou recriem primitivos base.

3. **Exports Públicos & Tailwind CSS v4**:
   - Exports definidos em `package.json`:
     - `.` → `./dist/index.js` (`./dist/index.d.ts`)
     - `./volt` → `./dist/volt/index.js` (`./dist/volt/index.d.ts`)
     - `./styles` → `./dist/styles/theme.css`
     - `./portal-styles` → `./dist/styles/portal-flexoki.css`
     - `./eslint-config` → `./eslint.config.js`
     - `./eslint-consumer` → `./eslint.consumer.config.js`
   - **Regra crítica de CSS**: `src/styles/theme.css` deve manter `@source "../";` no topo (após `@import "tailwindcss-primeui";`) para que todo consumidor que importe `@astraplay/ds/styles` tenha as classes utilitárias de `dist/` compiladas automaticamente pelo Tailwind v4.

---

## 3. Padrões de Código Vue 3, TypeScript & Dark Mode

1. **Composition API & Tipagem Estrita**:
   - Utilizar sempre `<script setup lang="ts">`. Proibido Options API, mixins ou `any` sem justificativa.
   - Ordem obrigatória no `<script setup>` (validada pelo ESLint): imports → tipos/interfaces → `defineProps` / `withDefaults` → `defineEmits` → `defineModel` → `defineSlots` → helpers/estado.
   - Em componentes genéricos (`<script setup lang="ts" generic="T extends Record<string, unknown>">`), declarar `export interface Props<T ...>` para que `vue-tsc -p tsconfig.build.json` emita `.d.ts` válidos sem erro `TS4025`.
   - Fluxo unidirecional via `props` e `emits` (ou `defineModel` quando apropriado).

2. **Filosofia Visual (Liquid Glass & Flexoki) & 100% Dark Mode**:
   - **Liquid Glass (Base)**: superfícies translúcidas com specular highlight (`glass-card`, `astra-liquid-glass`, `glass-surface`, `glass-dock`, `glass-modal`, `astra-hairline`, `astra-liquid-canvas`, `spotlight-card`).
   - **Minimalismo Cromático**: evitar fundos roxos saturados ou efeito arco-íris em badges/chips neutros; reservar cores semânticas para ações e estados críticos (`PRIMARY`, `DANGER`, `SUCCESS`, `WARNING`, `INFO`, `AI`).
   - **Flexoki Portal Theme (`portal-flexoki.css`)**: paleta quente Light (`#FFFCF0` Paper / `#F2F0E5` base / `#100F0F` texto) e Dark (`#100F0F` Black / `#1C1B1A` cards / `#CECDC3` texto), com Laranja (`#BC5215` / `#DA702C`), Vermelho (`#AF3029` / `#D14D41`), Verde (`#66800B` / `#879A39`) e Azul (`#205EA6` / `#4385BE`).
   - **100% Dark Mode Obrigatório**: toda classe clara (`bg-white`, `text-slate-900`, `border-slate-200`) deve possuir par escuro (`dark:...`) ou usar tokens semânticos (`var(--bg-card)`, `var(--text-main)`, `var(--border-subtle)`), mantendo suporte tanto para `.dark` quanto `[data-theme="dark"]`.

3. **Contratos Funcionais Canônicos**:
   - **Máscaras & Validação (`AstraInput` + `inputMasks.ts`)**:
     - `mask="email"`: normalização lowercase/trim (`normalizeEmailInput`) e suporte a `allowDevDomains` em `validateEmailInput`.
     - `mask="phone"`: prefixo padrão brasileiro `+55 ` (`DEFAULT_BRAZIL_PHONE_PREFIX`), máscara automática e normalização E.164 (`normalizeInternationalPhoneToE164`), preservando suporte a outros DDIs ao iniciar com `+`.
     - `mask="date"` / `mask="datetime"`: padrão brasileiro `DD/MM/AAAA` e `DD/MM/AAAA HH:MM` com validação real de calendário; proibido depender de `type="date"` ou `type="datetime-local"` nativos.
     - `mask="currency"` / `mask="percentage"`: formatos brasileiros com conversão segura para centavos e basis points.
   - **Confirmação Destrutiva (`AstraConfirmDialog`)**:
     - Exigir palavra-chave digitada pelo usuário com histórico do navegador desabilitado (`disableHistory`, `autocomplete="off"` e `name` único por abertura).
   - **Abas em Painel Único (`AstraTabNav`)**:
     - Projetado para compor com `AstraCard` (`:padding="CardPadding.NONE"`, `overflow-hidden`) diretamente acima de um container `role="tabpanel"`.
   - **Paginação por Cursor (`AstraCursorPagination`, `AstraActivityFeed`)**:
     - Contratos orientados a cursor (`hasMore`, `loading`, `@load-more`), sem paginação por offset.
   - **Shell & Diagramação (`AstraAppShell`, `AstraAuthShell`, `AstraPageHeader`)**:
     - `AstraAppShell` fornece área principal fluida (`w-full`, `px-[2%] sm:px-[1.5%]`) com mini-sidebar (`56px–72px`), header (`48px–64px`) e separadores `.astra-hairline`.
     - `AstraPageHeader` suporta layout Dual Responsive (desktop amplo + mobile compacto `< 60px`), breadcrumbs, `backHref`/`backTo`, `#badges`, `#stats`, `#actions` e `#actions-mobile`.
   - **Segurança & Privacidade**:
     - Links externos em `AstraButton`, `AstraFileUpload`, `AstraToastContainer`, `AstraNotificationBell` e `AstraImageFocusControl` devem passar por `sanitizeSafeUrl` (`src/utils/urlSecurity.ts`).
     - Proibido `v-html` não sanitizado.
     - Helpers de mascaramento LGPD (`piiMask.ts`) e QR Code pure TS (`qrCodeMatrix.ts`) sem dependências externas inseguras.

4. **UX Writing, Redação & Acessibilidade**:
   - **Sentence case** em labels, títulos, placeholders e mensagens padrão em português (`pt-BR`).
   - Verbos no infinitivo para ações (`"Salvar alterações"`, `"Excluir"` em vez de `"Remover"`).
   - Pontuação limpa (sem ponto final em botões/labels/placeholders, sem `!` ou `...` excessivos).
   - Formatos brasileiros: moeda `R$ 1.234,56`, horários `24h` (`09:05`, `14:30`), datas `DD/MM/AAAA`, números com `tabular-nums` e códigos técnicos com `font-mono`.
   - Aplicar as leis de usabilidade (`.agents/skills/leis-de-usabilidade/SKILL.md`), princípios de diagramação `12/8/4` + escala `4pt/8pt` (`.agents/skills/diagramacao-sistemas-web/SKILL.md`) e boas práticas de performance Vue 3 (`.agents/skills/vue3-best-practices/SKILL.md`).

---

## 4. Testes, Qualidade, Documentação & Publicação

- **Testes Co-localizados Obrigatórios**: todo componente (`src/components/*.vue`), composable (`src/composables/*.ts`) ou utilitário (`src/utils/*.ts`) novo ou modificado deve possuir teste `*.spec.ts` no mesmo diretório cobrindo props, variantes, eventos, acessibilidade e casos de borda.
- **Checklist de Verificação Antes de Entregar**:
  ```bash
  npm run type-check
  npm run lint
  npm run test:unit
  npm run build
  ```
  E sempre que alterar `package.json`, `vite.config.ts`, `tsconfig.build.json`, estilos ou exports:
  ```bash
  npm pack --dry-run
  ```
- **Documentação**: manter [docs/component-map.md](docs/component-map.md) e [README.md](README.md) atualizados usando apenas links Markdown relativos.
- **Versionamento & Publicação**:
  - Seguir SemVer (`npm version patch|minor|major` ou bump explícito + tag `vX.Y.Z`).
  - Workflow automatizado em `.github/workflows/publish.yml` dispara em tags `v*`.
- **Controle de Git**:
  - **Proibido executar `git commit`** sem aprovação explícita do desenvolvedor humano.
  - **Sugestão Obrigatória de Commit**: sempre sugerir uma mensagem pronta em **Conventional Commits** ao concluir qualquer entrega (ver [.agents/rules/git-commit-governance.md](.agents/rules/git-commit-governance.md)).
