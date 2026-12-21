<script setup lang="ts">
import { computed } from 'vue';
import { ProgressVariant } from '../enums/ProgressEnum';

interface Props {
    value?: number;
    max?: number;
    label?: string;
    subtitle?: string;
    variant?: ProgressVariant;
    size?: 'sm' | 'md' | 'lg';
    showPercentage?: boolean;
    indeterminate?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    value: 0,
    max: 100,
    label: undefined,
    subtitle: undefined,
    variant: ProgressVariant.INFO,
    size: 'md',
    showPercentage: true,
    indeterminate: false,
});

const safeMax = computed(() => (Number.isFinite(props.max) && props.max > 0 ? props.max : 100));
const clampedValue = computed(() => {
    if (!Number.isFinite(props.value)) {
        return 0;
    }
    return Math.min(safeMax.value, Math.max(0, props.value));
});

const percentage = computed(() => Math.round((clampedValue.value / safeMax.value) * 100));

const trackHeightClass = computed(() => {
    switch (props.size) {
        case 'sm':
            return 'h-1.5';
        case 'lg':
            return 'h-3.5';
        case 'md':
        default:
            return 'h-2.5';
    }
});

const fillVariantClass = computed(() => {
    switch (props.variant) {
        case ProgressVariant.PRIMARY:
            return 'bg-slate-900 dark:bg-white';
        case ProgressVariant.ACCENT:
            return 'bg-brand-600 dark:bg-brand-500';
        case ProgressVariant.SUCCESS:
            return 'bg-emerald-500 dark:bg-emerald-400';
        case ProgressVariant.WARNING:
            return 'bg-amber-500 dark:bg-amber-400';
        case ProgressVariant.DANGER:
            return 'bg-rose-500 dark:bg-rose-400';
        case ProgressVariant.INFO:
            return 'bg-sky-500 dark:bg-sky-400';
        case ProgressVariant.DEFAULT:
        default:
            return 'bg-slate-700 dark:bg-slate-200';
    }
});
</script>

<template>
    <div data-astra-progress="true" :data-variant="props.variant" class="w-full flex flex-col gap-1.5">
        <div v-if="label || showPercentage || $slots.meta" class="flex items-center justify-between gap-3">
            <div class="min-w-0 flex flex-col">
                <span v-if="label" class="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {{ label }}
                </span>
                <span v-if="subtitle" class="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {{ subtitle }}
                </span>
            </div>

            <div class="flex items-center gap-2 shrink-0">
                <slot name="meta" />
                <span
                    v-if="showPercentage && !indeterminate"
                    data-testid="astra-progress-percentage"
                    class="font-mono text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200"
                >
                    {{ percentage }}%
                </span>
            </div>
        </div>

        <div
            role="progressbar"
            :aria-valuenow="indeterminate ? undefined : clampedValue"
            aria-valuemin="0"
            :aria-valuemax="safeMax"
            :aria-label="label || 'Progresso'"
            class="w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10 border border-slate-200/70 dark:border-white/10"
            :class="trackHeightClass"
        >
            <div
                v-if="indeterminate"
                data-testid="astra-progress-fill"
                class="h-full w-1/3 rounded-full animate-pulse transition-all duration-300"
                :class="fillVariantClass"
            />
            <div
                v-else
                data-testid="astra-progress-fill"
                class="h-full rounded-full transition-all duration-300 ease-out"
                :class="fillVariantClass"
                :style="{ width: `${percentage}%` }"
            />
        </div>
    </div>
</template>
