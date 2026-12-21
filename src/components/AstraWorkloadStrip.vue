<script setup lang="ts">
import { computed } from 'vue';
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import AstraBadge from './AstraBadge.vue';
import AstraCard from './AstraCard.vue';

export interface AstraWorkloadItem {
    key: string;
    label: string;
    count: number | string;
    subtitle?: string;
    ringClass?: string;
    avatars?: string[];
    badgeLabel?: string;
    badgeVariant?: BadgeVariant | `${BadgeVariant}`;
}

interface Props {
    title?: string;
    metaText?: string;
    items: AstraWorkloadItem[];
}

const props = withDefaults(defineProps<Props>(), {
    title: undefined,
    metaText: undefined,
});

const emit = defineEmits<{
    (e: 'select', item: AstraWorkloadItem): void;
}>();

const gridClass = computed<string>(() => (
    props.items.length > 4
        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3'
        : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'
));
</script>

<template>
    <section class="flex flex-col gap-2.5">
        <div v-if="title || metaText" class="flex items-center justify-between gap-2 px-0.5">
            <h2 v-if="title" class="text-xs sm:text-sm font-semibold text-slate-900 dark:text-[#f4f5f7]">
                {{ title }}
            </h2>
            <span v-if="metaText" class="text-[11px] font-medium text-slate-600 dark:text-zinc-400">
                {{ metaText }}
            </span>
        </div>

        <div data-testid="workload-strip-grid" :class="gridClass">
            <a
                v-for="item in items"
                :key="item.key"
                href="#"
                class="block h-full"
                @click.prevent="emit('select', item)"
            >
                <AstraCard :variant="CardVariant.GLASS" :padding="CardPadding.SM" hoverable class="h-full">
                    <div class="flex items-center justify-between gap-2.5">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span
                                :class="[
                                    'w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold tabular-nums shrink-0',
                                    item.ringClass ?? 'border-slate-300 dark:border-white/25 text-slate-800 dark:text-[#f4f5f7]',
                                ]"
                            >
                                {{ item.count }}
                            </span>
                            <div class="min-w-0">
                                <p class="text-xs font-semibold text-slate-900 dark:text-[#f4f5f7] truncate">
                                    {{ item.label }}
                                </p>
                                <p v-if="item.subtitle" class="text-[11px] text-slate-600 dark:text-zinc-400 truncate">
                                    {{ item.subtitle }}
                                </p>
                            </div>
                        </div>

                        <div v-if="item.avatars && item.avatars.length > 0" class="flex items-center -space-x-1.5 shrink-0">
                            <span
                                v-for="(initial, idx) in item.avatars.slice(0, 2)"
                                :key="`${item.key}-${idx}`"
                                class="w-6 h-6 rounded-full border border-slate-200/90 dark:border-[#1c1c1e] bg-slate-100/90 dark:bg-white/15 backdrop-blur-md text-[10px] font-bold text-slate-700 dark:text-white flex items-center justify-center"
                            >
                                {{ initial }}
                            </span>
                        </div>
                        <AstraBadge
                            v-else-if="item.badgeLabel"
                            :variant="item.badgeVariant ?? BadgeVariant.NEUTRAL"
                            :size="BadgeSize.SM"
                        >
                            {{ item.badgeLabel }}
                        </AstraBadge>
                    </div>
                </AstraCard>
            </a>
        </div>
    </section>
</template>
