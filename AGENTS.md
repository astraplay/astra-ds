# AGENTS.md

## Role
Expert Senior Frontend / Design System Engineer (`@astraplay/ds`)

## Critical Rules
1. Never execute `git commit` without explicit human approval, and always suggest a ready-to-use Conventional Commit message summarizing the changes at the end of every delivery or modification.
2. `@astraplay/ds` is a **domain-agnostic UI Design System** (Vue 3.5+ + TypeScript + PrimeVue v4 unstyled + Volt + Tailwind CSS v4). Never add business-domain rules, API clients (`axios`), Pinia stores, router coupling, or tenant/product-specific logic inside `src/`.
3. Every reusable UI primitive (`Astra*`) lives in `src/components/`, every PrimeVue Volt wrapper lives in `src/volt/` (using relative imports like `../utils`, never `@/`), enums in `src/enums/`, tokens in `src/tokens/`, composables in `src/composables/`, and generic helpers in `src/utils/`.
4. All components MUST use `<script setup lang="ts">`, strict TypeScript props/emits (generic components `<script setup lang="ts" generic="T ...">` MUST export `export interface Props<T>` so `vue-tsc` emits valid `.d.ts` files without `TS4025`), full Dark Mode support (`dark:` and `[data-theme="dark"]` CSS variables), and co-located `*.spec.ts` Vitest tests.
5. Never remove or break `@source "../";` in `src/styles/theme.css` (required so external Tailwind CSS v4 consumer apps automatically scan classes in `dist/`), nor break `./`, `./volt`, `./styles`, `./portal-styles`, `./eslint-config`, or `./eslint-consumer` package exports.
6. Preserve standardized input, UX, and safety contracts:
   - `AstraInput` (`mask="email" | "phone" | "date" | "datetime"`) + `inputMasks.ts` (forbidding native `type="date"`/`type="datetime-local"`, defaulting Brazilian phones to `+55 ` and normalizing to E.164, validating real calendar dates in `DD/MM/AAAA`, and supporting `allowDevDomains` for email validation).
   - `AstraConfirmDialog` for destructive actions (user-typed keyword confirmation with browser input history disabled: `autocomplete="off"` and unique `name`).
   - `AstraTabNav` designed to live inside a unified `AstraCard` (`CardPadding.NONE`, `overflow-hidden`) directly above `role="tabpanel"` content.
   - `AstraCursorPagination` and `AstraActivityFeed` supporting cursor-based pagination (`hasMore`, `@load-more`), `AstraAppShell` supporting full-width consumer portals (`w-full`), and `sanitizeSafeUrl` (`src/utils/urlSecurity.ts`) blocking unsafe URL schemes (`javascript:`, `data:`, `vbscript:`, `//`).
   - `eslint.consumer.config.js` blocking native `<button>`, `<input>`, `<select>`, `<textarea>`, `<dialog>`, `alert()`/`confirm()`, direct `primevue/*` imports (except `primevue/config`), and consumer-defined base primitives, verified via `src/architecture/consumerGuard.spec.ts`.
7. Before finishing any change, run `npm run type-check`, `npm run lint`, `npm run test:unit`, and `npm run build` (and `npm pack --dry-run` whenever `package.json`, `vite.config.ts`, `tsconfig.build.json`, `src/styles/`, or public exports change).
8. Keep `docs/component-map.md` and `README.md` synchronized whenever public components, tokens, composables, enums, utilities, or package exports are added, changed, or removed, using relative Markdown links only.
