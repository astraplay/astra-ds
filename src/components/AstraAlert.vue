<script setup lang="ts">
import { computed } from 'vue';
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-vue-next';
import VoltMessage from '../volt/message/Message.vue';

export type AlertVariant = 'primary' | 'info' | 'success' | 'warning' | 'danger';

interface Props {
    variant?: AlertVariant;
    title?: string;
    message?: string;
}

const props = withDefaults(defineProps<Props>(), {
    variant: 'info',
    title: undefined,
    message: undefined,
});

const severity = computed<'info' | 'success' | 'warn' | 'error'>(() => {
    switch (props.variant) {
        case 'success':
            return 'success';
        case 'warning':
            return 'warn';
        case 'danger':
            return 'error';
        case 'primary':
        case 'info':
        default:
            return 'info';
    }
});

const styleClasses = computed(() => {
    switch (props.variant) {
        case 'primary':
            return 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-white/[0.06] dark:text-slate-200 dark:border-white/12';
        case 'success':
            return 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25';
        case 'warning':
            return 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/25';
        case 'danger':
            return 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/25';
        case 'info':
        default:
            return 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/10 dark:text-sky-300 dark:border-sky-500/25';
    }
});

const iconComponent = computed(() => {
    switch (props.variant) {
        case 'success':
            return CheckCircle2;
        case 'warning':
            return AlertTriangle;
        case 'danger':
            return AlertCircle;
        case 'primary':
        case 'info':
        default:
            return Info;
    }
});
</script>

<template>
    <VoltMessage
        role="alert"
        :severity="severity"
        data-astra-alert="true"
        :data-variant="props.variant"
        :class="styleClasses"
    >
        <div class="flex items-start gap-2.5 w-full">
            <component :is="iconComponent" class="w-4 h-4 shrink-0 mt-0.5" />
            <div class="min-w-0">
                <p v-if="title" class="font-semibold mb-0.5">{{ title }}</p>
                <p><slot>{{ message }}</slot></p>
            </div>
        </div>
    </VoltMessage>
</template>
