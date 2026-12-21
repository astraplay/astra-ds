<script setup lang="ts">
import { computed } from 'vue';

export interface AstraSegmentedBarSegment {
    key: string;
    label: string;
    valueLabel: string;
    percentage: number;
    percentageLabel?: string;
    value?: number;
    colorClass?: string;
    dotClass?: string;
    hatched?: boolean;
}

interface Props {
    segments: AstraSegmentedBarSegment[];
    size?: 'sm' | 'md';
    showTopMeta?: boolean;
    legendLayout?: 'inline' | 'list';
    ariaLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
    size: 'md',
    showTopMeta: true,
    legendLayout: 'inline',
    ariaLabel: 'Distribuição proporcional',
});

const visibleMetaSegments = computed<AstraSegmentedBarSegment[]>(() =>
    props.segments.filter((seg) => (seg.value !== undefined ? seg.value > 0 : seg.percentage > 0)),
);

const visibleBarSegments = computed<AstraSegmentedBarSegment[]>(() =>
    props.segments.filter((seg) => seg.percentage > 0 || (seg.value !== undefined && seg.value > 0)),
);

const trackSizeClass = computed(() => (props.size === 'sm' ? 'h-2.5' : 'h-3.5'));
</script>

<template>
    <div class="w-full flex flex-col gap-2">
        <div
            v-if="showTopMeta && visibleMetaSegments.length > 0"
            data-testid="segmented-bar-meta"
            class="grid gap-2 text-[11px] tabular-nums"
            :style="{ gridTemplateColumns: `repeat(${visibleMetaSegments.length}, minmax(0, 1fr))` }"
        >
            <div v-for="seg in visibleMetaSegments" :key="`meta-${seg.key}`" class="min-w-0 flex items-baseline gap-1">
                <span class="font-bold text-slate-900 dark:text-[var(--text-main)]">
                    {{ seg.percentageLabel ?? `${seg.percentage}%` }}
                </span>
                <span class="text-slate-600 dark:text-zinc-400 truncate">{{ seg.valueLabel }}</span>
            </div>
        </div>

        <div
            role="group"
            :aria-label="ariaLabel"
            data-testid="segmented-bar-track"
            :class="[
                'w-full rounded-full overflow-hidden flex gap-0.5 bg-slate-100 dark:bg-white/[0.07] border border-slate-200/90 dark:border-white/12 p-0.5',
                trackSizeClass,
            ]"
        >
            <div
                v-for="seg in visibleBarSegments"
                :key="seg.key"
                :class="[
                    'h-full rounded-full transition-all duration-500',
                    seg.percentage <= 0 && (seg.value ?? 0) > 0 ? 'min-w-[3px]' : '',
                    seg.hatched
                        ? 'astra-hatched-glass bg-slate-200/70 dark:bg-white/[0.10]'
                        : (seg.colorClass ?? 'bg-brand-600/90 dark:bg-brand-400/90'),
                ]"
                :style="{ width: `${Math.max(0, Math.min(100, seg.percentage))}%` }"
                :title="`${seg.label}: ${seg.valueLabel} (${seg.percentageLabel ?? `${seg.percentage}%`})`"
            />
        </div>

        <div
            v-if="legendLayout === 'list'"
            data-testid="segmented-bar-legend"
            class="flex flex-col gap-1 pt-0.5 text-[11px]"
        >
            <div
                v-for="seg in segments"
                :key="`legend-${seg.key}`"
                class="flex items-center justify-between gap-2 min-w-0"
            >
                <span class="inline-flex items-center gap-1.5 min-w-0 text-slate-600 dark:text-zinc-300">
                    <span
                        :class="[
                            'w-2 h-2 rounded-full shrink-0',
                            seg.dotClass ?? seg.colorClass ?? 'bg-brand-600 dark:bg-brand-400',
                        ]"
                    />
                    <span class="truncate">{{ seg.label }}</span>
                </span>
                <span class="font-semibold tabular-nums text-slate-900 dark:text-[var(--text-main)] shrink-0">
                    {{ seg.valueLabel }}
                    <span class="font-normal text-slate-500 dark:text-zinc-400">
                        ({{ seg.percentageLabel ?? `${seg.percentage}%` }})
                    </span>
                </span>
            </div>
        </div>

        <div
            v-else
            data-testid="segmented-bar-legend"
            class="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-slate-600 dark:text-zinc-300"
        >
            <span v-for="seg in segments" :key="`legend-${seg.key}`" class="inline-flex items-center gap-1.5">
                <span :class="['w-2 h-2 rounded-full', seg.dotClass ?? seg.colorClass ?? 'bg-brand-600 dark:bg-brand-400']" />
                <span>{{ seg.label }}</span>
            </span>
        </div>
    </div>
</template>
