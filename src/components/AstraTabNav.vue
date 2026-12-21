<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, type Component } from 'vue';
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import AstraButton from './AstraButton.vue';

export interface AstraTabItem {
    key: string;
    label: string;
    icon?: Component;
    badge?: string | number | null;
    variant?: 'brand' | 'danger';
    disabled?: boolean;
}

interface Props {
    modelValue: string;
    tabs: AstraTabItem[];
    wrap?: boolean;
    compact?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    wrap: true,
    compact: false,
});

const emit = defineEmits<{
    (e: 'update:modelValue', key: string): void;
    (e: 'change', key: string): void;
}>();

const scrollContainerRef = ref<HTMLElement | null>(null);
const canScrollLeft = ref(false);
const canScrollRight = ref(false);
let resizeObserver: ResizeObserver | null = null;

const hasHorizontalOverflow = computed(() => canScrollLeft.value || canScrollRight.value);

function updateScrollState(): void {
    const el = scrollContainerRef.value;
    if (!el) {
        canScrollLeft.value = false;
        canScrollRight.value = false;
        return;
    }

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    canScrollLeft.value = el.scrollLeft > 1;
    canScrollRight.value = maxScrollLeft > 1 && el.scrollLeft < maxScrollLeft - 1;
}

function scrollTabs(direction: 'left' | 'right'): void {
    const el = scrollContainerRef.value;
    if (!el) {
        return;
    }

    const step = Math.max(160, Math.round(el.clientWidth * 0.65));
    const delta = direction === 'left' ? -step : step;

    if (typeof el.scrollBy === 'function') {
        el.scrollBy({ left: delta, behavior: 'smooth' });
    } else {
        const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
        el.scrollLeft = Math.min(maxScrollLeft, Math.max(0, el.scrollLeft + delta));
    }

    updateScrollState();
}

function handleWheel(event: WheelEvent): void {
    const el = scrollContainerRef.value;
    if (!el || !hasHorizontalOverflow.value || event.ctrlKey || event.metaKey) {
        return;
    }

    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
        return;
    }

    const scrollingRight = event.deltaY > 0 && canScrollRight.value;
    const scrollingLeft = event.deltaY < 0 && canScrollLeft.value;

    if (!scrollingRight && !scrollingLeft) {
        return;
    }

    event.preventDefault();
    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollLeft = Math.min(maxScrollLeft, Math.max(0, el.scrollLeft + event.deltaY));
    updateScrollState();
}

async function scrollActiveTabIntoView(): Promise<void> {
    await nextTick();
    const el = scrollContainerRef.value;
    if (!el || props.wrap) {
        updateScrollState();
        return;
    }

    const activeTab = el.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    if (activeTab && el.scrollWidth > el.clientWidth) {
        const containerRect = el.getBoundingClientRect();
        const tabRect = activeTab.getBoundingClientRect();
        const tabLeft = el.scrollLeft + (tabRect.left - containerRect.left);
        const tabRight = tabLeft + tabRect.width;
        const visibleLeft = el.scrollLeft;
        const visibleRight = el.scrollLeft + el.clientWidth;

        if (tabLeft < visibleLeft || tabRight > visibleRight) {
            const targetLeft = Math.max(0, tabLeft - (el.clientWidth - tabRect.width) / 2);
            if (typeof el.scrollTo === 'function') {
                el.scrollTo({ left: targetLeft, behavior: 'smooth' });
            } else {
                el.scrollLeft = targetLeft;
            }
        }
    }

    updateScrollState();
}

function selectTab(tab: AstraTabItem): void {
    if (tab.disabled) {
        return;
    }
    emit('update:modelValue', tab.key);
    emit('change', tab.key);
}

watch(
    () => props.modelValue,
    async () => {
        await scrollActiveTabIntoView();
    },
);

watch(
    () => [props.tabs, props.wrap],
    async () => {
        await nextTick();
        updateScrollState();
    },
    { deep: true },
);

onMounted(async () => {
    await nextTick();
    updateScrollState();

    if (typeof ResizeObserver !== 'undefined' && scrollContainerRef.value) {
        resizeObserver = new ResizeObserver(() => {
            updateScrollState();
        });
        resizeObserver.observe(scrollContainerRef.value);
    }

    if (typeof window !== 'undefined') {
        window.addEventListener('resize', updateScrollState);
    }
});

onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    resizeObserver = null;

    if (typeof window !== 'undefined') {
        window.removeEventListener('resize', updateScrollState);
    }
});
</script>

<template>
    <div
        data-astra-tabnav="true"
        :data-compact="compact ? 'true' : 'false'"
        class="border-b border-slate-200/90 dark:border-white/10 bg-slate-50/70 dark:bg-[var(--bg-surface)]/85 backdrop-blur-md flex items-center gap-1"
    >
        <AstraButton
            v-if="hasHorizontalOverflow"
            type="button"
            data-testid="tab-scroll-left"
            data-astra-tab-arrow="true"
            aria-label="Mover abas para a esquerda"
            :variant="ButtonVariant.GHOST"
            :size="ButtonSize.XS"
            :disabled="!canScrollLeft"
            :class="[
                'shrink-0 !p-0 !rounded-full border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-zinc-200',
                compact ? 'ml-1 my-1 !h-6 !w-6' : 'ml-2 my-1.5 !h-7 !w-7',
            ]"
            @click="scrollTabs('left')"
        >
            <ChevronLeft :class="compact ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'" />
        </AstraButton>

        <div
            ref="scrollContainerRef"
            :class="[
                'flex-1 min-w-0 flex items-center overflow-x-auto no-scrollbar scroll-smooth',
                compact ? 'pt-2 gap-1' : 'pt-3 gap-2 sm:gap-3',
                hasHorizontalOverflow ? 'px-1' : (compact ? 'px-2' : 'px-4 sm:px-6'),
                wrap ? 'flex-nowrap sm:flex-wrap' : 'flex-nowrap',
            ]"
            role="tablist"
            @scroll="updateScrollState"
            @wheel="handleWheel"
        >
            <AstraButton
                v-for="tab in tabs"
                :key="tab.key"
                type="button"
                role="tab"
                data-astra-tab="true"
                :data-active="modelValue === tab.key ? 'true' : 'false'"
                :data-tab-variant="tab.variant ?? 'brand'"
                :variant="ButtonVariant.GHOST"
                :size="compact ? ButtonSize.XS : ButtonSize.SM"
                :aria-selected="modelValue === tab.key"
                :disabled="tab.disabled"
                :class="[
                    '!rounded-none !border-x-0 !border-t-0 !font-bold border-b-2 whitespace-nowrap select-none shrink-0 !shadow-none hover:!bg-transparent dark:hover:!bg-transparent',
                    compact ? '!pt-1 !pb-2 !px-1.5 !gap-1 !text-[11px] !leading-tight' : '!pb-3.5 !px-3 sm:!px-3.5 !text-xs sm:!text-sm',
                    tab.disabled
                        ? 'opacity-40 cursor-not-allowed border-transparent text-slate-400 dark:text-zinc-500'
                        : modelValue === tab.key
                            ? tab.variant === 'danger'
                                ? '!border-rose-600 !text-rose-800 dark:!text-rose-400 !font-extrabold'
                                : '!border-slate-900 !text-slate-950 dark:!border-white dark:!text-white !font-extrabold'
                            : tab.variant === 'danger'
                                ? '!border-transparent !text-slate-600 dark:!text-zinc-400 hover:!text-rose-700 dark:hover:!text-rose-400 hover:!border-rose-300 dark:hover:!border-rose-700'
                                : '!border-transparent !text-slate-600 dark:!text-zinc-400 hover:!text-slate-950 dark:hover:!text-white hover:!border-slate-300 dark:hover:!border-white/25',
                ]"
                @click="selectTab(tab)"
            >
                <template v-if="tab.icon" #icon-left>
                    <component
                        :is="tab.icon"
                        :class="[
                            'transition-transform duration-200',
                            compact ? 'w-3.5 h-3.5' : 'w-4 h-4',
                            modelValue === tab.key ? 'scale-105' : 'opacity-75',
                        ]"
                    />
                </template>

                <span>{{ tab.label }}</span>

                <span
                    v-if="tab.badge !== undefined && tab.badge !== null"
                    data-astra-tab-badge="true"
                    :data-active="modelValue === tab.key ? 'true' : 'false'"
                    :data-tab-variant="tab.variant ?? 'brand'"
                    :class="[
                        'rounded-full font-mono font-bold transition-colors',
                        compact ? 'px-1.5 py-0.5 text-[10px] leading-none' : 'px-2 py-0.5 text-[11px]',
                        modelValue === tab.key
                            ? tab.variant === 'danger'
                                ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300'
                                : 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                            : 'bg-slate-200/90 dark:bg-white/10 text-slate-700 dark:text-zinc-300',
                    ]"
                >
                    {{ tab.badge }}
                </span>
            </AstraButton>

            <slot name="extra" />
        </div>

        <AstraButton
            v-if="hasHorizontalOverflow"
            type="button"
            data-testid="tab-scroll-right"
            data-astra-tab-arrow="true"
            aria-label="Mover abas para a direita"
            :variant="ButtonVariant.GHOST"
            :size="ButtonSize.XS"
            :disabled="!canScrollRight"
            :class="[
                'shrink-0 !p-0 !rounded-full border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-zinc-200',
                compact ? 'mr-1 my-1 !h-6 !w-6' : 'mr-2 my-1.5 !h-7 !w-7',
            ]"
            @click="scrollTabs('right')"
        >
            <ChevronRight :class="compact ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'" />
        </AstraButton>
    </div>
</template>
