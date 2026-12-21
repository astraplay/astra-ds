<script setup lang="ts">
import { CardPadding, CardVariant } from '../enums/CardEnum';
import { SemanticTextToneMap, type AstraSemanticTone } from '../tokens/styles';
import AstraCard from './AstraCard.vue';

interface Props {
    label: string;
    value: string;
    subtitle?: string;
    tone?: AstraSemanticTone;
    compactValue?: boolean;
}

withDefaults(defineProps<Props>(), {
    subtitle: undefined,
    tone: 'default',
    compactValue: false,
});
</script>

<template>
    <AstraCard :variant="CardVariant.MUTED" :padding="CardPadding.SM" class="h-full">
        <p class="text-[11px] text-slate-500 dark:text-[var(--text-muted)]">
            {{ label }}
        </p>
        <p
            :class="[
                'mt-0.5 tabular-nums',
                compactValue ? 'font-semibold leading-snug text-xs sm:text-sm' : 'text-base font-extrabold',
                SemanticTextToneMap[tone],
            ]"
        >
            {{ value }}
        </p>
        <p v-if="subtitle" class="text-[11px] text-slate-500 dark:text-[var(--text-muted)] tabular-nums mt-0.5">
            {{ subtitle }}
        </p>
    </AstraCard>
</template>
