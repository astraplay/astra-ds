---
name: code-quality
description: Procedimentos e comandos para validar tipagem TypeScript (vue-tsc + .d.ts), ESLint, testes unitários Vitest, build da biblioteca Vite e tarball npm no @astraplay/ds.
---

# Qualidade de Código (`@astraplay/ds`)

Execute sempre a sequência completa antes de concluir qualquer entrega:

```bash
npm run type-check
npm run lint
npm run test:unit
npm run build
```

Quando alterar `package.json`, `vite.config.ts`, `tsconfig.build.json`, `src/styles/` ou exports públicos, valide também o conteúdo do pacote gerado:

```bash
npm pack --dry-run
```

## O que o `npm run build` valida
1. `vue-tsc --noEmit`: checagem estrita de tipos incluindo testes.
2. `vite build`: gera bundles ESM em `dist/index.js` e `dist/volt/index.js`.
3. `vue-tsc -p tsconfig.build.json`: emite declarações `.d.ts` e `.d.ts.map` em `dist/`.
4. Cópia de `src/styles/` para `dist/styles/` (`theme.css` e `portal-flexoki.css`).

## Correções Rápidas
- Lint automático: `npm run lint:fix`
- Cobertura de testes: `npm run test:coverage`
