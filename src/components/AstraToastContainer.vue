<script setup lang="ts">
import { AlertCircle, AlertTriangle, ArrowRight, CheckCircle2, Info, X } from 'lucide-vue-next';
import { type ToastType, useToast } from '../composables/useToast';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import { sanitizeSafeUrl } from '../utils/urlSecurity';
import AstraButton from './AstraButton.vue';

const emit = defineEmits<{
    (e: 'navigate', url: string): void;
}>();

const { toasts, remove } = useToast();

function getIcon(type: ToastType) {
    switch (type) {
        case 'success':
            return CheckCircle2;
        case 'error':
            return AlertCircle;
        case 'warning':
            return AlertTriangle;
        case 'info':
        default:
            return Info;
    }
}

function getToastClasses(type: ToastType): string {
    switch (type) {
        case 'success':
            return 'bg-emerald-50/[0.98] dark:bg-emerald-950/[0.98] border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200';
        case 'error':
            return 'bg-rose-50/[0.98] dark:bg-rose-950/[0.98] border-rose-200 dark:border-rose-800/80 text-rose-900 dark:text-rose-200';
        case 'warning':
            return 'bg-amber-50/[0.98] dark:bg-amber-950/[0.98] border-amber-200 dark:border-amber-800/80 text-amber-900 dark:text-amber-200';
        case 'info':
        default:
            return 'bg-white/[0.98] dark:bg-[var(--bg-card)]/[0.98] border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-[var(--text-main)]';
    }
}

function getIconClasses(type: ToastType): string {
    switch (type) {
        case 'success':
            return 'text-emerald-600 dark:text-emerald-400';
        case 'error':
            return 'text-rose-600 dark:text-rose-400';
        case 'warning':
            return 'text-amber-600 dark:text-amber-400';
        case 'info':
        default:
            return 'text-slate-900 dark:text-white';
    }
}

function handleActionClick(id: string, url: string | undefined): void {
    const safeUrl = sanitizeSafeUrl(url);
    remove(id);
    if (safeUrl) {
        emit('navigate', safeUrl);
    }
}
</script>

<template>
    <div
        class="fixed top-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] sm:w-96 pointer-events-none"
        aria-live="polite"
    >
        <TransitionGroup
            enter-active-class="transform ease-out duration-300 transition"
            enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
            enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
            leave-active-class="transition ease-in duration-200"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0 scale-95"
        >
            <div
                v-for="toast in toasts"
                :key="toast.id"
                data-astra-toast="true"
                :data-variant="toast.type"
                :class="[
                    'p-3.5 rounded-2xl border shadow-glass-elevated backdrop-blur-xl pointer-events-auto flex items-start gap-3 transition-all',
                    getToastClasses(toast.type),
                ]"
            >
                <component
                    :is="getIcon(toast.type)"
                    data-astra-toast-icon="true"
                    :class="['w-5 h-5 shrink-0 mt-0.5', getIconClasses(toast.type)]"
                />

                <div class="flex-1 min-w-0">
                    <h5
                        v-if="toast.title"
                        class="text-xs font-bold leading-snug tracking-tight mb-0.5"
                    >
                        {{ toast.title }}
                    </h5>
                    <p class="text-xs font-medium opacity-90 leading-relaxed whitespace-pre-line">
                        {{ toast.message }}
                    </p>
                    <a
                        v-if="sanitizeSafeUrl(toast.url)"
                        :href="sanitizeSafeUrl(toast.url) ?? '#'"
                        class="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-slate-900 dark:text-white underline hover:opacity-80 transition-opacity"
                        @click.prevent="handleActionClick(toast.id, toast.url)"
                    >
                        <span>{{ toast.actionLabel || 'Acessar' }}</span>
                        <ArrowRight class="w-3 h-3" />
                    </a>
                </div>

                <AstraButton
                    type="button"
                    :variant="ButtonVariant.GHOST"
                    :size="ButtonSize.XS"
                    aria-label="Fechar notificação"
                    class="!p-1 shrink-0"
                    @click="remove(toast.id)"
                >
                    <template #icon-left>
                        <X class="w-3.5 h-3.5" />
                    </template>
                    <span class="sr-only">Fechar</span>
                </AstraButton>
            </div>
        </TransitionGroup>
    </div>
</template>
