<template>
    <Textarea
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    />
</template>

<script setup lang="ts">
import Textarea, { type TextareaPassThroughOptions, type TextareaProps } from 'primevue/textarea';
import { ref } from 'vue';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ TextareaProps {}
defineProps<Props>();

const theme = ref<TextareaPassThroughOptions>({
    root: `appearance-none rounded-xl outline-hidden
        bg-[var(--bg-input)]
        text-slate-900 dark:text-slate-200
        placeholder:text-slate-400 dark:placeholder:text-zinc-400
        border border-slate-300/90 dark:border-white/15
        enabled:hover:border-slate-400 dark:enabled:hover:border-white/25
        enabled:focus:border-slate-900 dark:enabled:focus:border-white/80
        focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/15
        disabled:bg-slate-100 dark:disabled:bg-white/[0.04] disabled:text-slate-500 dark:disabled:text-zinc-500
        p-invalid:border-rose-500 dark:p-invalid:border-rose-400
        px-3 py-2 p-fluid:w-full
        transition-colors duration-150 shadow-2xs`,
});
</script>
