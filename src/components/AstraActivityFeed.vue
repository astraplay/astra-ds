<script setup lang="ts">
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import AstraBadge from './AstraBadge.vue';
import AstraButton from './AstraButton.vue';
import AstraCard from './AstraCard.vue';
import AstraCursorPagination from './AstraCursorPagination.vue';

export interface AstraActivityItem {
    id: string;
    title: string;
    subtitle?: string;
    avatarText?: string;
    badgeLabel?: string;
    badgeVariant?: BadgeVariant | `${BadgeVariant}`;
}

export interface AstraActivityFilter {
    key: string;
    label: string;
}

interface Props {
    title?: string;
    items: AstraActivityItem[];
    filters?: AstraActivityFilter[];
    activeFilter?: string;
    viewAllLabel?: string;
    emptyText?: string;
    hasMore?: boolean;
    loadingMore?: boolean;
    loadMoreLabel?: string;
}

withDefaults(defineProps<Props>(), {
    title: 'Atividades recentes',
    filters: () => [],
    activeFilter: 'all',
    viewAllLabel: undefined,
    emptyText: 'Nenhuma atividade registrada até o momento.',
    hasMore: false,
    loadingMore: false,
    loadMoreLabel: 'Carregar mais',
});

const emit = defineEmits<{
    (e: 'update:activeFilter', key: string): void;
    (e: 'view-all'): void;
    (e: 'select', item: AstraActivityItem): void;
    (e: 'load-more'): void;
}>();
</script>

<template>
    <section class="flex flex-col gap-3">
        <div class="flex flex-wrap items-center justify-between gap-2 px-0.5">
            <h2 class="text-sm font-semibold text-slate-900 dark:text-[#f5f5f7]">
                {{ title }}
            </h2>

            <div class="flex flex-wrap items-center gap-1.5">
                <AstraButton
                    v-for="filter in filters"
                    :key="filter.key"
                    :variant="activeFilter === filter.key ? ButtonVariant.PRIMARY : ButtonVariant.GHOST"
                    :size="ButtonSize.XS"
                    @click="emit('update:activeFilter', filter.key)"
                >
                    {{ filter.label }}
                </AstraButton>

                <AstraButton
                    v-if="viewAllLabel"
                    :variant="ButtonVariant.GHOST"
                    :size="ButtonSize.XS"
                    @click="emit('view-all')"
                >
                    {{ viewAllLabel }}
                </AstraButton>
            </div>
        </div>

        <AstraCard :variant="CardVariant.GLASS" :padding="CardPadding.NONE" class="overflow-hidden">
            <div class="divide-y divide-slate-200/70 dark:divide-white/[0.07]">
                <p v-if="items.length === 0" class="p-4 text-xs text-slate-500 dark:text-[#a1a1a6]">
                    {{ emptyText }}
                </p>

                <a
                    v-for="item in items"
                    :key="item.id"
                    href="#"
                    class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-4 py-3 hover:bg-white/40 dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                    @click.prevent="emit('select', item)"
                >
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                        <span class="w-8 h-8 rounded-full bg-slate-900/90 text-white dark:bg-white/15 dark:text-white text-xs font-bold flex items-center justify-center shrink-0">
                            {{ item.avatarText || item.title.charAt(0).toUpperCase() }}
                        </span>

                        <div class="min-w-0">
                            <p class="text-xs sm:text-sm font-medium text-slate-900 dark:text-[#f5f5f7] truncate">
                                {{ item.title }}
                            </p>
                            <p v-if="item.subtitle" class="text-[11px] text-slate-500 dark:text-[#a1a1a6] truncate">
                                {{ item.subtitle }}
                            </p>
                        </div>
                    </div>

                    <AstraBadge
                        v-if="item.badgeLabel"
                        :variant="item.badgeVariant ?? BadgeVariant.NEUTRAL"
                        :size="BadgeSize.SM"
                        dot
                        class="shrink-0"
                    >
                        {{ item.badgeLabel }}
                    </AstraBadge>
                </a>
            </div>
        </AstraCard>

        <AstraCursorPagination
            v-if="hasMore"
            :has-more="hasMore"
            :loading="loadingMore"
            :load-more-label="loadMoreLabel"
            @load-more="emit('load-more')"
        />
    </section>
</template>
