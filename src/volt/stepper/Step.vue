<template>
    <Step
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </Step>
</template>

<script setup lang="ts">
import Step, { type StepPassThroughOptions, type StepProps } from 'primevue/step';
import { ref } from 'vue';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ StepProps {}
defineProps<Props>();

const theme = ref<StepPassThroughOptions>({
    root: 'flex-1 min-w-[140px]',
    header: `w-full text-left rounded-xl border px-3 py-2.5 transition-all flex items-start gap-2.5
        border-slate-200/90 bg-white/95 dark:border-white/11 dark:bg-[var(--bg-card)]
        hover:bg-[var(--bg-control-hover)]
        p-active:border-brand-600 p-active:bg-brand-50/75 dark:p-active:bg-brand-500/15 dark:p-active:border-brand-400
        p-completed:border-slate-300 p-completed:bg-slate-50/90 dark:p-completed:border-white/20 dark:p-completed:bg-white/[0.06]
        p-disabled:opacity-60 p-disabled:cursor-not-allowed cursor-pointer shadow-2xs`,
    number: `inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold shrink-0 mt-0.5
        bg-slate-200/80 text-slate-700 dark:bg-white/12 dark:text-zinc-300
        p-active:bg-brand-600 p-active:text-white dark:p-active:bg-brand-500
        p-completed:bg-slate-900 p-completed:text-white dark:p-completed:bg-white dark:p-completed:text-slate-950`,
    title: 'min-w-0 text-left',
});
</script>
