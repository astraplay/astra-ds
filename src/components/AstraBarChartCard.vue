<script setup lang="ts">
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import AstraBadge from './AstraBadge.vue';
import AstraCard from './AstraCard.vue';

export interface AstraBarChartItem {
    key: string;
    label: string;
    badgeInitial?: string;
    percent: number;
    valueLabel?: string;
    colorClass?: string;
    highlightBadge?: string;
}

interface Props {
    title: string;
    subtitle?: string;
    filterLabel?: string;
    targetPercent?: number;
    targetLabel?: string;
    items: AstraBarChartItem[];
}

withDefaults(defineProps<Props>(), {
    subtitle: undefined,
    filterLabel: undefined,
    targetPercent: undefined,
    targetLabel: undefined,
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

            <div class="relative rounded-xl astra-hatched-glass bg-slate-50/85 dark:bg-white/[0.03] backdrop-blur-md border border-slate-200/80 dark:border-white/10 p-3 pt-6 pb-2.5">
                <div
                    v-if="targetPercent !== undefined"
                    class="absolute inset-x-3 border-t border-dashed border-slate-400/80 dark:border-white/25 pointer-events-none flex justify-end"
                    :style="{ bottom: `${Math.max(10, Math.min(92, targetPercent * 0.72 + 12))}%` }"
                >
                    <span
                        v-if="targetLabel"
                        class="-mt-4 px-2 py-0.5 rounded-full bg-white/95 dark:bg-[var(--bg-card)]/95 border border-slate-200/80 dark:border-white/15 shadow-2xs text-[10px] font-semibold text-slate-700 dark:text-zinc-200"
                    >
                        {{ targetLabel }}
                    </span>
                </div>

                <div class="grid gap-2.5 items-end h-32" :style="{ gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))` }">
                    <div
                        v-for="item in items"
                        :key="item.key"
                        class="relative h-full flex flex-col justify-end items-center"
                    >
                        <AstraBadge
                            v-if="item.highlightBadge"
                            :variant="BadgeVariant.PRIMARY"
                            :size="BadgeSize.SM"
                            class="mb-1.5 whitespace-nowrap"
                        >
                            {{ item.highlightBadge }}
                        </AstraBadge>

                        <template v-if="item.percent <= 0">
                            <span class="mb-1.5 text-[11px] font-bold tabular-nums text-slate-600 dark:text-zinc-300">
                                {{ item.valueLabel ?? '0' }}
                            </span>
                            <div class="w-full h-1.5 rounded-full bg-slate-200/90 dark:bg-white/12" />
                        </template>

                        <template v-else-if="item.percent < 24">
                            <span class="mb-1 text-[11px] font-bold tabular-nums text-slate-800 dark:text-zinc-100">
                                {{ item.valueLabel ?? `${item.percent}%` }}
                            </span>
                            <div
                                :class="[
                                    'w-full rounded-t-xl transition-all duration-500 min-h-[10px] border border-white/20',
                                    item.colorClass ?? 'bg-brand-600/90 dark:bg-brand-400/90',
                                ]"
                                :style="{ height: `${Math.max(8, item.percent)}%` }"
                            />
                        </template>

                        <div
                            v-else
                            :class="[
                                'w-full rounded-t-xl px-2 py-1.5 flex items-end justify-start transition-all duration-500 min-h-[28px] backdrop-blur-sm border border-white/20 shadow-2xs',
                                item.colorClass ?? 'bg-brand-600/90 dark:bg-brand-400/90 text-white',
                            ]"
                            :style="{ height: `${Math.min(100, item.percent)}%` }"
                        >
                            <span class="text-[11px] font-bold tabular-nums text-white drop-shadow-xs">
                                {{ item.valueLabel ?? `${item.percent}%` }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid gap-2" :style="{ gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))` }">
                <div v-for="item in items" :key="`leg-${item.key}`" class="flex items-center justify-center gap-1.5 min-w-0">
                    <span
                        v-if="item.badgeInitial"
                        class="w-4 h-4 rounded-full bg-slate-100 dark:bg-white/15 border border-slate-300/70 dark:border-white/15 text-[9px] font-bold text-slate-700 dark:text-white flex items-center justify-center shrink-0"
                    >
                        {{ item.badgeInitial }}
                    </span>
                    <span class="text-[11px] font-medium text-slate-600 dark:text-zinc-300 truncate">
                        {{ item.label }}
                    </span>
                </div>
            </div>
        </div>
    </AstraCard>
</template>
