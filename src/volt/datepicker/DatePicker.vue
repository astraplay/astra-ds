<template>
    <DatePicker
        v-bind="forwardedAttrs"
        unstyled
        :pt="resolvedPt"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template #previcon>
            <ChevronLeftIcon class="w-4 h-4" />
        </template>
        <template #nexticon>
            <ChevronRightIcon class="w-4 h-4" />
        </template>
        <template #incrementicon>
            <ChevronUpIcon class="w-4 h-4" />
        </template>
        <template #decrementicon>
            <ChevronDownIcon class="w-4 h-4" />
        </template>
        <template #inputicon="{ clickCallback }">
            <CalendarIcon class="w-4 h-4 cursor-pointer" @click="clickCallback" />
        </template>
        <template #dropdownicon>
            <CalendarIcon class="w-4 h-4" />
        </template>
        <template #clearicon="{ clearCallback }">
            <TimesIcon
                class="w-3.5 h-3.5 cursor-pointer absolute top-1/2 -translate-y-1/2 end-9 text-slate-400 hover:text-slate-600 dark:text-zinc-400 dark:hover:text-slate-200"
                @click="clearCallback"
            />
        </template>
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </DatePicker>
</template>

<script setup lang="ts">
import CalendarIcon from '@primevue/icons/calendar';
import ChevronDownIcon from '@primevue/icons/chevrondown';
import ChevronLeftIcon from '@primevue/icons/chevronleft';
import ChevronRightIcon from '@primevue/icons/chevronright';
import ChevronUpIcon from '@primevue/icons/chevronup';
import TimesIcon from '@primevue/icons/times';
import DatePicker, { type DatePickerPassThroughOptions, type DatePickerProps } from 'primevue/datepicker';
import { computed, useAttrs } from 'vue';
import { ptViewMerge } from '../utils';

defineOptions({
    inheritAttrs: false,
});

interface Props extends /* @vue-ignore */ DatePickerProps {}
defineProps<Props>();

const attrs = useAttrs();

const forwardedAttrs = computed(() => {
    const { pt: _pt, ...rest } = attrs;
    return rest;
});

const navButtonTheme = {
    root: `inline-flex items-center justify-center w-8 h-8 rounded-full cursor-pointer select-none
        text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10
        disabled:opacity-40 disabled:pointer-events-none transition-colors`,
    icon: 'w-4 h-4',
};

const actionButtonTheme = {
    root: `inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer select-none
        text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/10
        transition-colors`,
    label: 'font-semibold',
};

const baseInputClasses = `appearance-none rounded-xl outline-hidden tabular-nums
    bg-[var(--bg-input)]
    text-slate-900 dark:text-slate-200
    placeholder:text-slate-400 dark:placeholder:text-zinc-400
    border border-slate-300/90 dark:border-white/15
    enabled:hover:border-slate-400 dark:enabled:hover:border-white/25
    enabled:focus:border-slate-900 dark:enabled:focus:border-white/80
    focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/15
    disabled:bg-slate-100 dark:disabled:bg-white/[0.04] disabled:text-slate-500 dark:disabled:text-zinc-500
    p-invalid:border-rose-500 dark:p-invalid:border-rose-400
    px-3 py-2 p-fluid:w-full
    p-small:text-sm p-small:px-[0.625rem] p-small:py-[0.375rem]
    p-large:text-lg p-large:px-[0.875rem] p-large:py-[0.625rem]
    p-has-e-icon:pe-9
    transition-colors duration-150 shadow-2xs`;

const theme = computed<DatePickerPassThroughOptions>(() => ({
    root: 'inline-flex relative w-full max-w-full',
    pcInputText: {
        root: {
            class: baseInputClasses,
            'data-astra-input': 'true',
            inputmode: 'numeric',
        },
    },
    dropdown: `cursor-pointer inline-flex items-center justify-center select-none overflow-hidden relative w-10 shrink-0 rounded-e-xl
        border border-s-0 border-slate-300/90 dark:border-white/15
        bg-[var(--bg-control)] hover:bg-[var(--bg-control-hover)]
        text-slate-600 dark:text-zinc-300
        disabled:opacity-50 disabled:pointer-events-none transition-colors`,
    inputIconContainer: 'cursor-pointer absolute top-1/2 -translate-y-1/2 end-3 text-slate-400 dark:text-zinc-400 hover:text-slate-700 dark:hover:text-slate-200 leading-none',
    inputIcon: 'w-4 h-4',
    clearIcon: 'cursor-pointer absolute top-1/2 -translate-y-1/2 end-9 text-slate-400 hover:text-slate-600 dark:text-zinc-400 dark:hover:text-slate-200 w-3.5 h-3.5',
    panel: `astra-datepicker-panel p-portal:min-w-72 rounded-2xl border border-slate-200/90 dark:border-white/15
        bg-[var(--bg-card)]/98 backdrop-blur-xl
        text-slate-900 dark:text-[var(--text-main)]
        shadow-glass-elevated ring-1 ring-slate-900/5 dark:ring-white/10
        p-3 z-[80] w-auto`,
    calendarContainer: 'flex gap-3',
    calendar: 'flex-auto border-s border-slate-200/80 dark:border-white/10 first:border-s-0 first:ps-0 ps-3',
    header: 'flex items-center justify-between pb-2.5 border-b border-slate-200/80 dark:border-white/10 font-medium gap-2',
    pcPrevButton: navButtonTheme,
    title: 'flex items-center gap-1.5 font-semibold',
    selectMonth: 'px-2 py-1 rounded-lg cursor-pointer text-sm font-semibold text-slate-800 dark:text-[var(--text-main)] hover:bg-slate-100 dark:hover:bg-white/10 transition-colors',
    selectYear: 'px-2 py-1 rounded-lg cursor-pointer text-sm font-semibold text-slate-800 dark:text-[var(--text-main)] hover:bg-slate-100 dark:hover:bg-white/10 transition-colors',
    decade: 'text-sm font-semibold text-slate-800 dark:text-[var(--text-main)]',
    pcNextButton: navButtonTheme,
    dayView: 'w-full border-collapse text-xs sm:text-sm mt-2',
    weekHeader: 'p-1 text-center font-semibold text-[11px] text-slate-400 dark:text-zinc-500',
    weekDayCell: 'p-1 text-center',
    weekDay: 'font-semibold text-[11px] uppercase text-slate-500 dark:text-zinc-400',
    dayCell: 'p-0.5 text-center',
    day: `astra-datepicker-day flex items-center justify-center mx-auto w-8 h-8 rounded-full cursor-pointer transition-colors text-xs sm:text-sm tabular-nums
        text-slate-800 dark:text-[var(--text-main)]
        hover:bg-slate-100 dark:hover:bg-white/10
        p-today:bg-slate-200/70 dark:p-today:bg-white/10 p-today:font-semibold
        p-selected:bg-[var(--p-primary-color)] p-selected:text-[var(--p-primary-contrast-color)] p-selected:font-semibold
        p-other-month:text-slate-400 dark:p-other-month:text-zinc-500
        p-disabled:opacity-40 p-disabled:pointer-events-none`,
    monthView: 'grid grid-cols-3 gap-1.5 mt-2',
    month: `astra-datepicker-day flex items-center justify-center p-2 rounded-xl cursor-pointer text-xs sm:text-sm font-medium
        text-slate-800 dark:text-[var(--text-main)]
        hover:bg-slate-100 dark:hover:bg-white/10
        p-selected:bg-[var(--p-primary-color)] p-selected:text-[var(--p-primary-contrast-color)]
        p-disabled:opacity-40 p-disabled:pointer-events-none transition-colors`,
    yearView: 'grid grid-cols-3 gap-1.5 mt-2',
    year: `astra-datepicker-day flex items-center justify-center p-2 rounded-xl cursor-pointer text-xs sm:text-sm font-medium tabular-nums
        text-slate-800 dark:text-[var(--text-main)]
        hover:bg-slate-100 dark:hover:bg-white/10
        p-selected:bg-[var(--p-primary-color)] p-selected:text-[var(--p-primary-contrast-color)]
        p-disabled:opacity-40 p-disabled:pointer-events-none transition-colors`,
    timePicker: 'flex items-center justify-center gap-2 pt-2.5 mt-2 border-t border-slate-200/80 dark:border-white/10 tabular-nums',
    hourPicker: 'flex flex-col items-center gap-1',
    minutePicker: 'flex flex-col items-center gap-1',
    secondPicker: 'flex flex-col items-center gap-1',
    ampmPicker: 'flex flex-col items-center gap-1',
    separatorContainer: 'flex items-center justify-center font-bold text-slate-500 dark:text-zinc-400',
    pcIncrementButton: navButtonTheme,
    pcDecrementButton: navButtonTheme,
    buttonbar: 'flex items-center justify-between pt-2.5 mt-2 border-t border-slate-200/80 dark:border-white/10',
    pcTodayButton: actionButtonTheme,
    pcClearButton: actionButtonTheme,
    transition: {
        enterFromClass: 'opacity-0 scale-95',
        enterActiveClass: 'transition duration-150 ease-out',
        leaveActiveClass: 'transition duration-100 ease-in',
        leaveToClass: 'opacity-0 scale-95',
    },
}));

const resolvedPt = computed<DatePickerPassThroughOptions>(() => {
    const customPt = (attrs.pt as DatePickerPassThroughOptions) || {};
    const t = theme.value;
    const baseRoot = typeof t.pcInputText === 'object' && typeof t.pcInputText.root === 'object'
        ? (t.pcInputText.root as Record<string, unknown>)
        : {};
    const customRoot = typeof customPt.pcInputText === 'object' && typeof customPt.pcInputText.root === 'object'
        ? (customPt.pcInputText.root as Record<string, unknown>)
        : {};
    const customRootClass = typeof customPt.pcInputText === 'object' && typeof customPt.pcInputText.root === 'string'
        ? customPt.pcInputText.root
        : (customRoot.class as string | undefined);

    return {
        ...t,
        ...customPt,
        pcInputText: {
            ...(typeof t.pcInputText === 'object' ? t.pcInputText : {}),
            ...(typeof customPt.pcInputText === 'object' ? customPt.pcInputText : {}),
            root: {
                ...baseRoot,
                ...customRoot,
                class: [baseRoot.class as string | undefined, customRootClass].filter(Boolean).join(' '),
            },
        },
    };
});
</script>
