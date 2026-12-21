<script setup lang="ts">
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import AstraButton from './AstraButton.vue';
import AstraCard from './AstraCard.vue';

interface Props {
    title: string;
    subtitle?: string;
    summary: string;
    completed: boolean;
    completedLabel?: string;
    pendingLabel?: string;
    actionLabel?: string;
}

withDefaults(defineProps<Props>(), {
    subtitle: undefined,
    completedLabel: 'Preenchida',
    pendingLabel: 'Pendente',
    actionLabel: undefined,
});

const emit = defineEmits<{
    (e: 'action'): void;
}>();
</script>

<template>
    <AstraCard :variant="CardVariant.GLASS" :padding="CardPadding.SM" class="h-full">
        <div class="flex flex-col justify-between gap-3 h-full">
            <div class="flex items-start justify-between gap-3">
                <div>
                    <h3 class="text-sm font-bold text-slate-900 dark:text-[var(--text-main)]">
                        {{ title }}
                    </h3>
                    <p v-if="subtitle" class="text-xs text-slate-500 dark:text-[var(--text-muted)]">
                        {{ subtitle }}
                    </p>
                </div>
                <span
                    class="text-[11px] font-semibold shrink-0"
                    :class="completed ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-[var(--text-muted)]'"
                >
                    {{ completed ? completedLabel : pendingLabel }}
                </span>
            </div>

            <p class="text-xs text-slate-700 dark:text-slate-300">
                {{ summary }}
            </p>

            <div v-if="actionLabel" class="flex items-center justify-end">
                <AstraButton
                    type="button"
                    :variant="ButtonVariant.SECONDARY"
                    :size="ButtonSize.XS"
                    @click="emit('action')"
                >
                    {{ actionLabel }}
                </AstraButton>
            </div>
        </div>
    </AstraCard>
</template>
