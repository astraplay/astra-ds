<script setup lang="ts">
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import AstraBadge from './AstraBadge.vue';
import AstraCard from './AstraCard.vue';
import AstraSegmentedBar, { type AstraSegmentedBarSegment } from './AstraSegmentedBar.vue';

export type { AstraSegmentedBarSegment };

interface Props {
    title: string;
    subtitle?: string;
    filterLabel?: string;
    metric: string | number;
    metricLabel?: string;
    segments: AstraSegmentedBarSegment[];
}

withDefaults(defineProps<Props>(), {
    subtitle: undefined,
    filterLabel: undefined,
    metricLabel: undefined,
});
</script>

<template>
    <AstraCard :variant="CardVariant.GLASS" :padding="CardPadding.MD" class="h-full">
        <div class="flex flex-col justify-between gap-4 h-full">
            <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                    <h3 class="text-sm font-semibold text-slate-900 dark:text-[var(--text-main)] truncate">
                        {{ title }}
                    </h3>
                    <p v-if="subtitle" class="text-[11px] text-slate-500 dark:text-[var(--text-muted)] truncate">
                        {{ subtitle }}
                    </p>
                </div>
                <AstraBadge v-if="filterLabel" :variant="BadgeVariant.NEUTRAL" :size="BadgeSize.SM">
                    {{ filterLabel }}
                </AstraBadge>
            </div>

            <div class="flex items-baseline gap-2 flex-wrap">
                <span class="text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-[var(--text-main)]">
                    {{ metric }}
                </span>
                <span v-if="metricLabel" class="text-xs font-medium text-slate-500 dark:text-[var(--text-muted)]">
                    {{ metricLabel }}
                </span>
            </div>

            <AstraSegmentedBar :segments="segments" :aria-label="title" />
        </div>
    </AstraCard>
</template>
