<template>
    <Select
        v-bind="forwardedAttrs"
        unstyled
        :pt="resolvedPt"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template #dropdownicon>
            <ChevronDownIcon class="w-4 h-4" />
        </template>
        <template #loadingicon>
            <SpinnerIcon class="w-4 h-4 animate-spin" />
        </template>
        <template #filtericon>
            <SearchIcon class="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
        </template>
        <template #clearicon="{ clearCallback }">
            <TimesIcon
                class="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer absolute top-1/2 -translate-y-1/2 end-9"
                @click="clearCallback"
            />
        </template>
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </Select>
</template>

<script setup lang="ts">
import ChevronDownIcon from '@primevue/icons/chevrondown';
import SearchIcon from '@primevue/icons/search';
import SpinnerIcon from '@primevue/icons/spinner';
import TimesIcon from '@primevue/icons/times';
import Select, { type SelectPassThroughOptions, type SelectProps } from 'primevue/select';
import { computed, useAttrs } from 'vue';
import { ptViewMerge } from '../utils';

defineOptions({
    inheritAttrs: false,
});

interface Props extends /* @vue-ignore */ SelectProps {
    size?: 'small' | 'large' | 'sm' | 'md' | 'lg' | string;
}
const props = defineProps<Props>();

const attrs = useAttrs();

const isSmall = computed(() => props.size === 'small' || props.size === 'sm');
const isLarge = computed(() => props.size === 'large' || props.size === 'lg');

const forwardedAttrs = computed(() => {
    const { pt: _pt, ...rest } = attrs;
    return rest;
});

const theme = computed<SelectPassThroughOptions>(() => ({
    root: `inline-flex items-center cursor-pointer relative select-none rounded-xl w-full min-w-0
        bg-[var(--bg-input)]
        border border-slate-300/90 dark:border-white/15 hover:border-slate-400 dark:hover:border-white/25
        p-focus:border-slate-900 dark:p-focus:border-white/80 p-focus:ring-2 p-focus:ring-slate-900/10 dark:p-focus:ring-white/15
        p-disabled:bg-slate-100 dark:p-disabled:bg-white/[0.04] p-disabled:text-slate-500 dark:p-disabled:text-zinc-500 p-disabled:pointer-events-none p-disabled:opacity-60
        shadow-2xs transition-all duration-150 ${
            isSmall.value
                ? 'min-h-[34px] h-[34px] text-xs'
                : (isLarge.value ? 'min-h-[48px] h-[48px] text-base' : 'min-h-[42px]')
        }`,
    label: `block whitespace-nowrap overflow-hidden flex-auto min-w-0 w-[1%]
        ${
            isSmall.value
                ? 'py-1 px-3 text-xs leading-snug'
                : (isLarge.value ? 'py-1.5 px-3 text-base leading-normal' : 'py-1.5 px-3 text-xs sm:text-sm leading-snug')
        } overflow-ellipsis font-medium
        p-clearable:pe-7 p-empty:overflow-hidden p-empty:opacity-0 p-editable:cursor-default
        text-slate-900 dark:text-slate-200 bg-transparent border-none outline-none
        p-placeholder:text-slate-400 dark:placeholder:text-zinc-400 p-placeholder:font-normal`,
    dropdown: `flex items-center justify-center self-stretch shrink-0 bg-transparent text-slate-500 dark:text-zinc-400 ${isSmall.value ? 'w-7' : 'w-9'} rounded-e-xl`,
    overlay: `rounded-2xl border border-slate-200/90 dark:border-white/15
        bg-[var(--bg-card)]/98 backdrop-blur-xl
        text-slate-900 dark:text-[var(--text-main)]
        shadow-glass-elevated ring-1 ring-slate-900/5 dark:ring-white/10
        overflow-hidden z-[70]
        w-auto min-w-full max-w-[calc(100vw-2rem)] sm:max-w-2xl`,
    header: 'p-2.5 bg-[var(--bg-card-muted)]/95 dark:bg-[var(--bg-surface)] border-b border-slate-200/80 dark:border-white/10 w-full',
    pcFilterContainer: {
        root: 'relative w-full flex items-center',
    },
    pcFilter: {
        root: `block w-full rounded-lg text-xs sm:text-sm
            bg-[var(--bg-input)]
            text-slate-900 dark:text-[var(--text-main)]
            placeholder:text-slate-400 dark:placeholder:text-zinc-400
            border border-slate-300/90 dark:border-white/15
            hover:border-slate-400 dark:hover:border-white/25
            focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/20 focus:border-slate-900 dark:focus:border-white/80
            ps-3 pe-8 py-1.5 transition-colors duration-150 shadow-2xs`,
    },
    pcFilterIconContainer: {
        root: 'absolute inset-y-0 end-2.5 flex items-center pointer-events-none text-slate-400 dark:text-zinc-400',
    },
    listContainer: 'overflow-auto max-h-72',
    list: 'm-0 p-1 list-none divide-y divide-slate-100 dark:divide-white/[0.06] flex flex-col',
    optionGroup: 'm-0 px-3 py-2 bg-transparent text-slate-600 dark:text-zinc-400 font-semibold text-xs',
    option: `cursor-pointer font-normal whitespace-nowrap relative overflow-hidden flex items-center
        px-3 py-2 border-none text-xs sm:text-sm text-slate-800 dark:text-[var(--text-main)] bg-transparent rounded-xl
        hover:bg-slate-100/90 dark:hover:bg-white/[0.08]
        p-focus:bg-slate-100/90 dark:p-focus:bg-white/[0.08] p-focus:text-slate-950 dark:p-focus:text-white
        transition-colors duration-150`,
    optionLabel: 'truncate flex-1 min-w-0',
    optionCheckIcon: 'relative -ms-[0.375rem] me-[0.375rem] text-slate-900 dark:text-white',
    emptyMessage: 'p-4 text-center text-xs text-slate-600 dark:text-zinc-400',
    transition: {
        enterFromClass: 'opacity-0 scale-y-95',
        enterActiveClass: 'transition duration-120 ease-out',
        leaveActiveClass: 'transition duration-100 ease-in',
        leaveToClass: 'opacity-0 scale-y-95',
    },
}));

const resolvedPt = computed<SelectPassThroughOptions>(() => {
    const customPt = (attrs.pt as SelectPassThroughOptions) || {};
    const t = theme.value;
    return {
        ...t,
        ...customPt,
        pcFilterContainer: {
            ...(typeof t.pcFilterContainer === 'object' ? t.pcFilterContainer : {}),
            ...(typeof customPt.pcFilterContainer === 'object' ? customPt.pcFilterContainer : {}),
        },
        pcFilter: {
            ...(typeof t.pcFilter === 'object' ? t.pcFilter : {}),
            ...(typeof customPt.pcFilter === 'object' ? customPt.pcFilter : {}),
        },
        pcFilterIconContainer: {
            ...(typeof t.pcFilterIconContainer === 'object' ? t.pcFilterIconContainer : {}),
            ...(typeof customPt.pcFilterIconContainer === 'object' ? customPt.pcFilterIconContainer : {}),
        },
    };
});
</script>
