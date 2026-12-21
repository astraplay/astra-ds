<script setup lang="ts">
import { computed } from 'vue';
import { BadgeVariant } from '../enums/BadgeEnum';
import AstraBadge from './AstraBadge.vue';

interface Props {
    label?: string;
    title?: string;
    value?: string | number;
    description?: string;
    subtitle?: string;
    badge?: string;
    badgeVariant?: BadgeVariant | `${BadgeVariant}` | 'brand' | 'slate' | 'error';
    trend?: string;
    trendType?: 'up' | 'down' | 'neutral';
    iconBg?: string;
    valueClass?: string;
    href?: string;
}

const props = withDefaults(defineProps<Props>(), {
    label: undefined,
    title: undefined,
    value: '',
    description: undefined,
    subtitle: undefined,
    badge: undefined,
    badgeVariant: BadgeVariant.SECONDARY,
    trend: undefined,
    trendType: 'up',
    iconBg: 'bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-white',
    valueClass: 'text-2xl sm:text-3xl',
    href: undefined,
});

const emit = defineEmits<{
    (e: 'navigate', href: string): void;
}>();

const resolvedLabel = computed(() => props.title ?? props.label ?? '');
const resolvedSubtitle = computed(() => props.subtitle ?? props.description);
</script>

<template>
    <component
        :is="href ? 'a' : 'div'"
        :href="href"
        data-astra-card="true"
        data-astra-stat-card="true"
        class="glass-card astra-liquid-glass bg-white/95 dark:bg-[var(--bg-card)]/95 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-white/[0.11] shadow-glass-card hover:shadow-glass-elevated hover:-translate-y-0.5 transition-all block h-full"
        @click="href ? ($event.preventDefault(), emit('navigate', href)) : undefined"
    >
        <div class="flex items-start justify-between gap-2.5">
            <div class="flex items-center gap-2 min-w-0">
                <span
                    data-astra-stat-label="true"
                    class="text-xs font-semibold text-slate-600 dark:text-zinc-400 tracking-wide truncate"
                >
                    {{ resolvedLabel }}
                </span>
                <AstraBadge v-if="badge && $slots.icon" :variant="badgeVariant">
                    {{ badge }}
                </AstraBadge>
            </div>
            <div
                v-if="$slots.icon"
                :class="['w-8 h-8 rounded-xl flex items-center justify-center shadow-2xs shrink-0', iconBg]"
            >
                <slot name="icon" />
            </div>
            <AstraBadge v-else-if="badge" :variant="badgeVariant">
                {{ badge }}
            </AstraBadge>
        </div>

        <div class="mt-3 flex items-baseline gap-2.5 flex-wrap">
            <slot name="value">
                <span
                    data-astra-stat-value="true"
                    :class="['font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-[#f5f5f7]', valueClass]"
                >
                    {{ value }}
                </span>
            </slot>
            <slot name="trend">
                <span
                    v-if="trend"
                    :class="[
                        'text-[11px] font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-0.5',
                        trendType === 'up'
                            ? 'bg-brand-500/12 text-brand-700 dark:bg-brand-500/18 dark:text-brand-300'
                            : (trendType === 'down'
                                ? 'bg-rose-500/12 text-rose-700 dark:bg-rose-500/18 dark:text-rose-300'
                                : 'bg-slate-200/75 dark:bg-white/10 text-slate-600 dark:text-zinc-300'),
                    ]"
                >
                    {{ trend }}
                </span>
            </slot>
        </div>

        <p
            v-if="resolvedSubtitle"
            data-astra-stat-subtitle="true"
            class="mt-1.5 text-xs text-slate-600 dark:text-zinc-400 font-medium"
        >
            {{ resolvedSubtitle }}
        </p>

        <div
            v-if="$slots.footer"
            data-astra-card-divider="true"
            class="mt-3.5 pt-3 border-t border-slate-200/70 dark:border-white/10"
        >
            <slot name="footer" />
        </div>
    </component>
</template>
