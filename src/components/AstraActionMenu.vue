<script setup lang="ts">
import { computed, type Component } from 'vue';
import { ChevronDown, MoreVertical } from 'lucide-vue-next';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import AstraButton from './AstraButton.vue';
import AstraDropdown from './AstraDropdown.vue';

export type AstraActionMenuVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';

export interface AstraActionMenuItem {
    key: string;
    label: string;
    icon?: Component;
    variant?: AstraActionMenuVariant;
    disabled?: boolean;
    dividerBefore?: boolean;
}

interface Props {
    items: AstraActionMenuItem[];
    triggerLabel?: string;
    triggerAriaLabel?: string;
    align?: 'left' | 'right';
    width?: string | number;
    loading?: boolean;
    disabled?: boolean;
    teleported?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    triggerLabel: undefined,
    triggerAriaLabel: 'Mais ações',
    align: 'right',
    width: '64',
    loading: false,
    disabled: false,
    teleported: true,
});

const emit = defineEmits<{
    (e: 'select', item: AstraActionMenuItem): void;
}>();

const visibleItems = computed(() => props.items);

function itemToneClasses(variant?: AstraActionMenuVariant): string {
    switch (variant) {
        case 'primary':
            return 'text-brand-700 hover:bg-brand-50/90 dark:text-brand-300 dark:hover:bg-brand-500/15';
        case 'success':
            return 'text-emerald-700 hover:bg-emerald-50/90 dark:text-emerald-300 dark:hover:bg-emerald-500/15';
        case 'warning':
            return 'text-amber-700 hover:bg-amber-50/90 dark:text-amber-300 dark:hover:bg-amber-500/15';
        case 'danger':
            return 'text-rose-700 hover:bg-rose-50/90 dark:text-rose-300 dark:hover:bg-rose-500/15';
        case 'default':
        default:
            return 'text-slate-700 hover:bg-slate-900/[0.06] dark:text-zinc-200 dark:hover:bg-white/10';
    }
}

function handleSelect(item: AstraActionMenuItem): void {
    if (item.disabled) {
        return;
    }

    emit('select', item);
}
</script>

<template>
    <AstraDropdown
        :align="align"
        :width="width"
        :teleported="teleported"
        content-classes="p-1.5 glass-modal rounded-2xl shadow-dropdown"
    >
        <template #trigger>
            <AstraButton
                data-testid="action-menu-trigger"
                :variant="ButtonVariant.SECONDARY"
                :size="ButtonSize.SM"
                :loading="loading"
                :disabled="disabled || visibleItems.length === 0"
                :aria-label="triggerAriaLabel"
                class="whitespace-nowrap"
            >
                <template v-if="triggerLabel" #default>
                    <MoreVertical class="w-3.5 h-3.5 shrink-0" />
                    <span>{{ triggerLabel }}</span>
                    <ChevronDown class="w-3.5 h-3.5 opacity-70 shrink-0" />
                </template>
                <template v-else #icon-left>
                    <MoreVertical class="w-4 h-4 shrink-0" />
                </template>
            </AstraButton>
        </template>

        <template #content>
            <div role="menu" class="flex flex-col gap-0.5">
                <template v-for="item in visibleItems" :key="item.key">
                    <div
                        v-if="item.dividerBefore"
                        class="my-1 border-t border-slate-200/80 dark:border-white/10"
                        role="separator"
                    />
                    <AstraButton
                        :data-menu-key="item.key"
                        role="menuitem"
                        :variant="ButtonVariant.GHOST"
                        :size="ButtonSize.SM"
                        :disabled="item.disabled"
                        full-width
                        :class="[
                            '!justify-start !px-3 !py-2 !rounded-xl font-medium text-xs transition-colors',
                            itemToneClasses(item.variant),
                        ]"
                        @click="handleSelect(item)"
                    >
                        <component :is="item.icon" v-if="item.icon" class="w-3.5 h-3.5 shrink-0" />
                        <span class="truncate">{{ item.label }}</span>
                    </AstraButton>
                </template>
            </div>
        </template>
    </AstraDropdown>
</template>
