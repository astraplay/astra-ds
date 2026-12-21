<template>
    <Button
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </Button>
</template>

<script setup lang="ts">
import Button, { type ButtonPassThroughOptions, type ButtonProps } from 'primevue/button';
import { computed } from 'vue';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ ButtonProps {
    size?: string;
    fullWidth?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    size: undefined,
    fullWidth: false,
});

const computedSizeClasses = computed(() => {
    const s = props.size ? String(props.size).toLowerCase() : 'md';
    switch (s) {
        case 'xs':
            return 'px-2.5 py-1 text-[11px] rounded-lg gap-1';
        case 'sm':
        case 'small':
            return 'px-3 py-1.5 text-xs rounded-xl gap-1.5';
        case 'lg':
        case 'large':
            return 'px-5 py-2.5 text-sm sm:text-base rounded-2xl gap-2.5';
        case 'md':
        case 'normal':
        default:
            return 'px-4 py-2 text-xs sm:text-sm rounded-xl gap-2';
    }
});

const theme = computed<ButtonPassThroughOptions>(() => ({
    root: `inline-flex cursor-pointer select-none items-center justify-center overflow-hidden relative font-bold
        transition-all active:scale-[0.99] border
        bg-[var(--bg-control)] hover:bg-[var(--bg-control-hover)] active:bg-[var(--bg-control-hover)] text-[var(--text-main)] border-[var(--border-control)] hover:border-[var(--border-control-hover)]
        focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-[var(--color-base)] focus:ring-slate-900 dark:focus:ring-white/20 shadow-2xs
        disabled:opacity-50 disabled:pointer-events-none
        ${computedSizeClasses.value}
        ${props.fullWidth ? 'w-full' : ''}`,
    loadingIcon: 'animate-spin',
    icon: 'p-right:order-1 p-bottom:order-2',
    label: 'font-medium p-icon-only:invisible p-icon-only:w-0',
}));
</script>
