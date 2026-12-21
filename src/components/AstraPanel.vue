<script setup lang="ts">
import { computed, ref, useId, watch, type Component } from 'vue';
import { ChevronDown } from 'lucide-vue-next';
import { PanelPadding, PanelVariant } from '../enums/PanelEnum';
import { PanelPaddingMap, PanelVariantMap } from '../tokens/styles';

interface Props {
    variant?: PanelVariant | `${PanelVariant}`;
    padding?: PanelPadding | `${PanelPadding}`;
    title?: string;
    description?: string;
    icon?: Component;
    iconClass?: string;
    overflowHidden?: boolean;
    toggleable?: boolean;
    collapsed?: boolean;
    defaultCollapsed?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    variant: PanelVariant.DEFAULT,
    padding: PanelPadding.MD,
    title: undefined,
    description: undefined,
    icon: undefined,
    iconClass: undefined,
    overflowHidden: true,
    toggleable: false,
    collapsed: undefined,
    defaultCollapsed: false,
});

const emit = defineEmits<{
    (e: 'update:collapsed', value: boolean): void;
    (e: 'toggle', value: boolean): void;
}>();

const bodyId = `astra-panel-body-${useId()}`;
const internalCollapsed = ref(props.collapsed ?? props.defaultCollapsed);

watch(
    () => props.collapsed,
    (next) => {
        if (next !== undefined) {
            internalCollapsed.value = next;
        }
    },
);

const isCollapsed = computed(() => {
    if (!props.toggleable) {
        return false;
    }
    return props.collapsed !== undefined ? props.collapsed : internalCollapsed.value;
});

function toggleCollapse(): void {
    if (!props.toggleable) {
        return;
    }
    const next = !isCollapsed.value;
    internalCollapsed.value = next;
    emit('update:collapsed', next);
    emit('toggle', next);
}

const variantClasses = computed(() => {
    return PanelVariantMap[props.variant as PanelVariant] ?? PanelVariantMap[PanelVariant.DEFAULT];
});

const paddingClasses = computed(() => {
    return PanelPaddingMap[props.padding as PanelPadding] ?? PanelPaddingMap[PanelPadding.MD];
});

const hasHeader = computed(() => Boolean(props.title || props.description || props.icon || props.toggleable));
</script>

<template>
    <div
        data-astra-panel="true"
        data-astra-card="true"
        :data-collapsed="toggleable ? String(isCollapsed) : undefined"
        :class="[
            'relative transition-all',
            variantClasses,
            overflowHidden ? 'overflow-hidden' : '',
        ]"
    >
        <div
            v-if="$slots.tabs"
            data-astra-panel-section="true"
            class="border-b border-slate-200/90 dark:border-white/10 bg-slate-50/70 dark:bg-[var(--bg-surface)]/85"
        >
            <slot name="tabs" />
        </div>

        <div
            v-if="hasHeader || $slots.header || $slots.actions"
            data-astra-panel-section="true"
            :class="[
                'p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/85 dark:bg-[var(--bg-card)]/90',
                !isCollapsed ? 'border-b border-slate-200/80 dark:border-white/10' : '',
            ]"
        >
            <slot name="header">
                <div class="flex items-center gap-3 min-w-0">
                    <slot name="icon">
                        <div
                            v-if="icon"
                            :class="[
                                'w-9 h-9 rounded-xl flex items-center justify-center border shadow-2xs shrink-0',
                                iconClass || 'bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 border-slate-200/80 dark:border-white/12',
                            ]"
                        >
                            <component :is="icon" class="w-5 h-5" />
                        </div>
                    </slot>
                    <div class="min-w-0">
                        <slot name="title">
                            <h2
                                v-if="title"
                                class="text-base font-bold text-slate-900 dark:text-[var(--text-main)] tracking-tight"
                            >
                                {{ title }}
                            </h2>
                        </slot>
                        <slot name="description">
                            <p
                                v-if="description"
                                class="text-xs text-slate-600 dark:text-zinc-400 mt-0.5"
                            >
                                {{ description }}
                            </p>
                        </slot>
                    </div>
                </div>

                <div
                    v-if="$slots.actions || toggleable"
                    class="flex items-center gap-2 self-start sm:self-auto shrink-0"
                >
                    <slot name="actions" />
                    <button
                        v-if="toggleable"
                        type="button"
                        data-astra-panel-toggle="true"
                        :aria-expanded="!isCollapsed"
                        :aria-controls="bodyId"
                        :aria-label="isCollapsed ? 'Expandir painel' : 'Recolher painel'"
                        class="inline-flex items-center justify-center w-8 h-8 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 dark:focus-visible:ring-white/30"
                        @click="toggleCollapse"
                    >
                        <ChevronDown
                            :class="[
                                'w-4 h-4 transition-transform duration-200',
                                !isCollapsed ? 'rotate-180' : '',
                            ]"
                        />
                    </button>
                </div>
            </slot>
        </div>

        <div
            v-if="!toggleable || !isCollapsed"
            :id="bodyId"
            data-astra-panel-body="true"
            :class="paddingClasses"
        >
            <slot />
        </div>

        <div
            v-if="$slots.footer && (!toggleable || !isCollapsed)"
            class="px-5 py-4 sm:px-6 bg-slate-50/70 dark:bg-[var(--bg-card-muted)] border-t border-slate-200/80 dark:border-white/10 text-xs text-slate-600 dark:text-zinc-400 flex items-center justify-between gap-4"
        >
            <slot name="footer" />
        </div>
    </div>
</template>
