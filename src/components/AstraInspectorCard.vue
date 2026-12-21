<script setup lang="ts">
import { BadgeCheck, CalendarClock, Sparkles } from 'lucide-vue-next';
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import AstraBadge from './AstraBadge.vue';
import AstraButton from './AstraButton.vue';
import AstraCard from './AstraCard.vue';

export interface AstraInspectorMetaItem {
    label: string;
    value: string;
}

export interface AstraInspectorUpcomingItem {
    key: string;
    title: string;
    timeLabel: string;
    badgeColorClass?: string;
}

interface Props {
    title: string;
    subtitle?: string;
    verified?: boolean;
    statusLabel?: string;
    statusVariant?: BadgeVariant | `${BadgeVariant}`;
    avatarText?: string;
    metadata?: AstraInspectorMetaItem[];
    progressLabel?: string;
    progressPercent?: number;
    upcomingTitle?: string;
    upcomingItems?: AstraInspectorUpcomingItem[];
    aiTitle?: string;
    aiDescription?: string;
    aiPrimaryLabel?: string;
    aiSecondaryLabel?: string;
}

withDefaults(defineProps<Props>(), {
    subtitle: undefined,
    verified: true,
    statusLabel: undefined,
    statusVariant: BadgeVariant.SUCCESS,
    avatarText: undefined,
    metadata: () => [],
    progressLabel: undefined,
    progressPercent: undefined,
    upcomingTitle: undefined,
    upcomingItems: () => [],
    aiTitle: undefined,
    aiDescription: undefined,
    aiPrimaryLabel: undefined,
    aiSecondaryLabel: undefined,
});

const emit = defineEmits<{
    (e: 'upcoming-click', item: AstraInspectorUpcomingItem): void;
    (e: 'ai-primary'): void;
    (e: 'ai-secondary'): void;
}>();
</script>

<template>
    <div class="flex flex-col gap-4">
        <!-- Card Identidade Liquid Glass com Banner Aura -->
        <AstraCard :variant="CardVariant.GLASS" :padding="CardPadding.NONE" class="overflow-hidden">
            <div class="h-20 w-full astra-aura-banner" />

            <div class="px-4 pb-4">
                <div class="-mt-7 flex items-end justify-between gap-2 mb-3">
                    <div class="w-14 h-14 rounded-2xl bg-[var(--bg-card-muted)] text-[var(--text-main)] backdrop-blur-xl font-extrabold text-lg flex items-center justify-center border border-slate-200/80 dark:border-white/20 shadow-glass-card">
                        {{ avatarText || title.charAt(0).toUpperCase() }}
                    </div>
                    <AstraBadge v-if="statusLabel" :variant="statusVariant" :size="BadgeSize.SM" dot>
                        {{ statusLabel }}
                    </AstraBadge>
                </div>

                <div class="flex flex-col gap-0.5">
                    <div class="flex items-center gap-1.5 min-w-0">
                        <h3 class="text-sm font-bold text-slate-900 dark:text-[var(--text-main)] truncate">
                            {{ title }}
                        </h3>
                        <BadgeCheck v-if="verified" class="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
                    </div>
                    <p v-if="subtitle" class="text-xs text-slate-600 dark:text-zinc-400 truncate">
                        {{ subtitle }}
                    </p>
                </div>

                <div v-if="$slots.actions" class="mt-3">
                    <slot name="actions" />
                </div>

                <div v-if="metadata.length > 0" class="grid grid-cols-2 gap-2 mt-4">
                    <div
                        v-for="meta in metadata"
                        :key="meta.label"
                        class="rounded-xl bg-slate-50/95 dark:bg-white/[0.04] backdrop-blur-md border border-slate-200/80 dark:border-white/[0.09] p-2.5 min-w-0"
                    >
                        <p class="text-[10px] font-medium text-slate-600 dark:text-zinc-400 truncate">
                            {{ meta.label }}
                        </p>
                        <p class="text-xs font-semibold text-slate-900 dark:text-[var(--text-main)] truncate mt-0.5">
                            {{ meta.value }}
                        </p>
                    </div>
                </div>

                <div v-if="progressPercent !== undefined" class="mt-4 flex flex-col gap-1.5">
                    <div class="flex items-center justify-between text-[11px]">
                        <span class="text-slate-600 dark:text-zinc-400">{{ progressLabel ?? 'Progresso' }}</span>
                        <span class="font-bold tabular-nums text-slate-900 dark:text-[var(--text-main)]">
                            {{ progressPercent }}%
                        </span>
                    </div>
                    <div class="w-full h-2 rounded-full astra-hatched-glass bg-slate-100 dark:bg-white/[0.08] border border-slate-200/80 dark:border-white/12 overflow-hidden">
                        <div
                            class="h-full rounded-full bg-brand-600 dark:bg-brand-500 transition-all duration-500"
                            :style="{ width: `${Math.max(0, Math.min(100, progressPercent))}%` }"
                        />
                    </div>
                </div>
            </div>
        </AstraCard>

        <!-- Bloco opcional de Agenda/Prazos em Liquid Glass -->
        <AstraCard
            v-if="upcomingItems.length > 0"
            :variant="CardVariant.GLASS"
            :padding="CardPadding.SM"
        >
            <div class="flex flex-col gap-3">
                <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[var(--text-muted)]">
                    {{ upcomingTitle ?? 'Agenda & Prazos' }}
                </h4>

                <a
                    v-for="item in upcomingItems"
                    :key="item.key"
                    href="#"
                    class="flex items-start gap-2.5 rounded-xl p-1.5 hover:bg-white/50 dark:hover:bg-white/[0.05] transition-colors"
                    @click.prevent="emit('upcoming-click', item)"
                >
                    <span :class="['w-7 h-7 rounded-lg flex items-center justify-center shrink-0', item.badgeColorClass ?? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400']">
                        <CalendarClock class="w-3.5 h-3.5" />
                    </span>
                    <div class="min-w-0">
                        <p class="text-xs font-semibold text-slate-900 dark:text-[var(--text-main)] truncate">
                            {{ item.title }}
                        </p>
                        <p class="text-[11px] text-slate-500 dark:text-[var(--text-muted)] truncate">
                            {{ item.timeLabel }}
                        </p>
                    </div>
                </a>
            </div>
        </AstraCard>

        <!-- Card Resumo Minimalista -->
        <AstraCard
            v-if="aiTitle"
            :variant="CardVariant.GLASS"
            :padding="CardPadding.SM"
        >
            <div class="flex flex-col gap-3">
                <div class="flex items-center gap-2">
                    <span class="w-7 h-7 rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400 flex items-center justify-center shrink-0">
                        <Sparkles class="w-3.5 h-3.5" />
                    </span>
                    <p class="text-xs font-bold tracking-tight text-slate-900 dark:text-white">
                        {{ aiTitle }}
                    </p>
                </div>

                <p v-if="aiDescription" class="text-[11px] text-slate-600 dark:text-zinc-300 leading-relaxed">
                    {{ aiDescription }}
                </p>

                <div class="flex flex-wrap items-center gap-2">
                    <AstraButton
                        v-if="aiPrimaryLabel"
                        :variant="ButtonVariant.SECONDARY"
                        :size="ButtonSize.XS"
                        @click="emit('ai-primary')"
                    >
                        <Sparkles class="w-3 h-3 text-brand-600 dark:text-brand-400" />
                        {{ aiPrimaryLabel }}
                    </AstraButton>

                    <AstraButton
                        v-if="aiSecondaryLabel"
                        :variant="ButtonVariant.GHOST"
                        :size="ButtonSize.XS"
                        @click="emit('ai-secondary')"
                    >
                        {{ aiSecondaryLabel }}
                    </AstraButton>
                </div>
            </div>
        </AstraCard>
    </div>
</template>
