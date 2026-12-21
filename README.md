# @astraplay/ds

Design System oficial da AstraPlay baseado em **Vue 3**, **PrimeVue v4 (Unstyled + Volt)** e **Tailwind CSS v4**, com estética **Liquid Glass** e tema opcional **Flexoki** para portais administrativos.

Repositório: `https://github.com/astraplay/astra-ds`

---

## Instalação

```bash
npm install @astraplay/ds vue primevue @primevue/icons lucide-vue-next tailwindcss
```

## Configuração no Projeto Consumidor

### 1. CSS (Tailwind CSS v4)

No arquivo CSS principal (ex.: `src/style.css`):

```css
@import "@astraplay/ds/styles";
```

Para portais administrativos com a paleta Flexoki:

```css
@import "@astraplay/ds/styles";
@import "@astraplay/ds/portal-styles";
```

### 2. PrimeVue (`src/main.ts`)

```ts
import { createApp } from 'vue';
import PrimeVue from 'primevue/config';
import { ASTRA_PRIMEVUE_LOCALE_PT_BR } from '@astraplay/ds';
import App from './App.vue';
import './style.css';

const app = createApp(App);

app.use(PrimeVue, {
    unstyled: true,
    locale: ASTRA_PRIMEVUE_LOCALE_PT_BR,
});

app.mount('#app');
```

### 3. ESLint Guardrails (opcional)

No `eslint.config.js` do projeto consumidor:

```js
import consumerConfig from '@astraplay/ds/eslint-consumer';

export default consumerConfig;
```

## Uso Básico

```vue
<script setup lang="ts">
import { AstraButton, AstraCard, ButtonVariant, CardVariant } from '@astraplay/ds';
</script>

<template>
    <AstraCard :variant="CardVariant.GLASS">
        <AstraButton :variant="ButtonVariant.PRIMARY">Salvar</AstraButton>
    </AstraCard>
</template>
```

## Scripts do Pacote

- `npm run type-check` — checagem de tipos (`vue-tsc --noEmit`)
- `npm run lint` — ESLint
- `npm run test:unit` — testes unitários com Vitest
- `npm run build` — gera `dist/` com ESM + declarações `.d.ts` + estilos CSS
