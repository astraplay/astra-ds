<script setup lang="ts">
import { computed, getCurrentInstance, type Component } from 'vue';
import { ArrowLeft, ChevronRight } from 'lucide-vue-next';
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import AstraBadge from './AstraBadge.vue';
import AstraCard from './AstraCard.vue';

export interface AstraBreadcrumbItem {
    label: string;
    to?: string;
    href?: string;
}

interface Props {
    title?: string;
    subtitle?: string;
    description?: string;
    backTo?: string;
    backHref?: string;
    backTitle?: string;
    breadcrumbs?: AstraBreadcrumbItem[];
    badge?: string;
    badgeVariant?: BadgeVariant | `${BadgeVariant}` | 'brand' | 'slate' | 'error';
    icon?: Component;
    iconClass?: string;
    framed?: boolean;
    cardVariant?: CardVariant | `${CardVariant}`;
    cardPadding?: CardPadding | `${CardPadding}`;
}

const props = withDefaults(defineProps<Props>(), {
    title: '',
    subtitle: '',
    description: '',
    backTo: undefined,
    backHref: undefined,
    backTitle: 'Voltar',
    breadcrumbs: () => [],
    badge: undefined,
    badgeVariant: BadgeVariant.PRIMARY,
    icon: undefined,
    iconClass: 'w-5 h-5 text-slate-800 dark:text-[#f5f5f7]',
    framed: true,
    cardVariant: CardVariant.GLASS,
    cardPadding: CardPadding.MD,
});

const emit = defineEmits<{
    (e: 'navigate', to: string): void;
    (e: 'back'): void;
}>();

const instance = getCurrentInstance();

const resolvedBackUrl = computed(() => props.backHref ?? props.backTo);
const resolvedDescription = computed(() => props.description || props.subtitle);
const containerTag = computed(() => (props.framed ? AstraCard : 'div'));
const containerBindings = computed(() => (
    props.framed
        ? { variant: props.cardVariant, padding: props.cardPadding }
        : {}
));

function navigateTo(target: string): void {
    const vnodeProps = instance?.vnode.props as Record<string, unknown> | null | undefined;
    const hasNavigateListener = Boolean(vnodeProps?.onNavigate || vnodeProps?.onNavigateOnce);

    emit('navigate', target);

    if (!hasNavigateListener && target.startsWith('/')) {
        const proxyRouter = (
            instance?.proxy as { $router?: { push?: (to: string) => unknown } } | null | undefined
        )?.$router;
        const globalRouter = instance?.appContext.config.globalProperties.$router as
            | { push?: (to: string) => unknown }
            | undefined;
        const router = proxyRouter ?? globalRouter;
        if (router && typeof router.push === 'function') {
            void router.push(target);
        }
    }
}

function handleBackClick(): void {
    emit('back');
    if (resolvedBackUrl.value) {
        navigateTo(resolvedBackUrl.value);
    }
}

function handleBreadcrumbClick(item: AstraBreadcrumbItem): void {
    const target = item.href ?? item.to;
    if (target) {
        navigateTo(target);
    }
}
</script>

<template>
    <component
        :is="containerTag"
        data-astra-page-header="true"
        v-bind="containerBindings"
    >
        <div class="space-y-3">
            <!-- Desktop View (Dual Responsive) -->
            <div class="hidden sm:flex sm:items-center justify-between gap-4">
                <div class="flex items-center gap-3 min-w-0">
                    <a
                        v-if="resolvedBackUrl"
                        :href="resolvedBackUrl"
                        data-astra-page-back="true"
                        class="p-2 rounded-xl text-slate-500 dark:text-[#a1a1a6] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shrink-0"
                        :title="backTitle"
                        @click.prevent="handleBackClick"
                    >
                        <ArrowLeft class="w-5 h-5" />
                    </a>

                    <div class="min-w-0">
                        <div
                            v-if="breadcrumbs.length > 0 || $slots.breadcrumbs"
                            data-astra-page-breadcrumbs="true"
                            class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#a1a1a6] mb-1 flex-wrap font-medium"
                        >
                            <slot name="breadcrumbs">
                                <template v-for="(item, index) in breadcrumbs" :key="index">
                                    <a
                                        v-if="item.href || item.to"
                                        :href="item.href || item.to"
                                        class="hover:text-slate-900 dark:hover:text-white transition-colors truncate max-w-44"
                                        @click.prevent="handleBreadcrumbClick(item)"
                                    >
                                        {{ item.label }}
                                    </a>
                                    <span
                                        v-else
                                        data-astra-page-breadcrumb-active="true"
                                        class="text-slate-900 dark:text-[#f5f5f7] font-bold truncate max-w-44"
                                    >
                                        {{ item.label }}
                                    </span>
                                    <ChevronRight
                                        v-if="index < breadcrumbs.length - 1"
                                        class="w-3.5 h-3.5 text-slate-400 dark:text-[#6e6e73] shrink-0"
                                    />
                                </template>
                            </slot>
                        </div>

                        <div class="flex items-center gap-2.5 flex-wrap">
                            <slot name="icon">
                                <div
                                    v-if="icon"
                                    class="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center shrink-0 border border-slate-200/70 dark:border-white/10"
                                >
                                    <component :is="icon" :class="iconClass" />
                                </div>
                            </slot>
                            <h1
                                data-astra-page-title="true"
                                class="text-xl font-bold tracking-tight text-slate-900 dark:text-[#f5f5f7] truncate"
                            >
                                <slot name="title">
                                    {{ title }}
                                </slot>
                            </h1>
                            <slot name="badges">
                                <slot name="badge">
                                    <AstraBadge v-if="badge" :variant="badgeVariant" :size="BadgeSize.SM">
                                        {{ badge }}
                                    </AstraBadge>
                                </slot>
                            </slot>
                        </div>

                        <p
                            v-if="resolvedDescription || $slots.description"
                            data-astra-page-subtitle="true"
                            class="text-xs sm:text-[13px] text-slate-600 dark:text-zinc-400 font-medium mt-0.5 line-clamp-1"
                        >
                            <slot name="description">
                                {{ resolvedDescription }}
                            </slot>
                        </p>
                    </div>
                </div>

                <div
                    v-if="$slots.stats || $slots.actions"
                    class="flex items-center gap-2.5 shrink-0 flex-wrap"
                >
                    <slot name="stats" />
                    <slot name="actions" />
                </div>
            </div>

            <!-- Mobile Compact View (never squeezes title) -->
            <div class="flex sm:hidden flex-col gap-2.5 py-0.5">
                <div
                    v-if="breadcrumbs.length > 0 || $slots.breadcrumbs"
                    class="flex items-center gap-1 text-[11px] text-slate-500 dark:text-[#a1a1a6] flex-wrap font-medium"
                >
                    <slot name="breadcrumbs">
                        <template v-for="(item, index) in breadcrumbs" :key="`mob-${index}`">
                            <a
                                v-if="item.href || item.to"
                                :href="item.href || item.to"
                                class="hover:text-slate-900 dark:hover:text-white transition-colors truncate max-w-36"
                                @click.prevent="handleBreadcrumbClick(item)"
                            >
                                {{ item.label }}
                            </a>
                            <span
                                v-else
                                class="text-slate-900 dark:text-[#f5f5f7] font-bold truncate max-w-36"
                            >
                                {{ item.label }}
                            </span>
                            <ChevronRight
                                v-if="index < breadcrumbs.length - 1"
                                class="w-3 h-3 text-slate-400 dark:text-[#6e6e73] shrink-0"
                            />
                        </template>
                    </slot>
                </div>

                <div class="flex items-start justify-between gap-2 min-w-0">
                    <div class="flex items-center gap-2 min-w-0 flex-1">
                        <a
                            v-if="resolvedBackUrl"
                            :href="resolvedBackUrl"
                            class="p-1.5 rounded-lg text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors shrink-0"
                            :title="backTitle"
                            @click.prevent="handleBackClick"
                        >
                            <ArrowLeft class="w-4 h-4" />
                        </a>

                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <slot name="mobile-icon">
                                    <component
                                        :is="icon"
                                        v-if="icon"
                                        class="w-4 h-4 text-slate-700 dark:text-[#f4f5f7] shrink-0"
                                    />
                                </slot>
                                <h1
                                    data-astra-page-title="true"
                                    class="text-base font-bold tracking-tight text-slate-900 dark:text-[#f4f5f7] truncate"
                                >
                                    <slot name="title">
                                        {{ title }}
                                    </slot>
                                </h1>
                                <slot name="badges">
                                    <slot name="badge">
                                        <AstraBadge
                                            v-if="badge"
                                            :variant="badgeVariant"
                                            :size="BadgeSize.SM"
                                            class="text-[10px] px-1.5 py-0 shrink-0"
                                        >
                                            {{ badge }}
                                        </AstraBadge>
                                    </slot>
                                </slot>
                            </div>
                            <p
                                v-if="resolvedDescription || $slots.description"
                                data-astra-page-subtitle="true"
                                class="text-xs text-slate-600 dark:text-zinc-400 font-medium mt-0.5 line-clamp-2"
                            >
                                <slot name="description">
                                    {{ resolvedDescription }}
                                </slot>
                            </p>
                        </div>
                    </div>
                </div>

                <div
                    v-if="$slots['actions-mobile'] || $slots.actions"
                    class="flex flex-wrap items-center gap-2"
                >
                    <slot name="actions-mobile">
                        <slot name="actions" />
                    </slot>
                </div>

                <div
                    v-if="$slots.stats || $slots['stats-mobile']"
                    class="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar"
                >
                    <slot name="stats-mobile">
                        <slot name="stats" />
                    </slot>
                </div>
            </div>
        </div>
    </component>
</template>
