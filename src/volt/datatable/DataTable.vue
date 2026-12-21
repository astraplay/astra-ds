<template>
    <DataTable
        ref="el"
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template #paginatorcontainer="{ page, pageCount, pageLinks, changePageCallback, firstPageCallback, lastPageCallback, prevPageCallback, nextPageCallback }">
            <div class="flex flex-wrap gap-2 items-center justify-center">
                <SecondaryButton text rounded :disabled="page === 0" @click="firstPageCallback">
                    <template #icon>
                        <AngleDoubleLeftIcon />
                    </template>
                </SecondaryButton>
                <SecondaryButton text rounded :disabled="page === 0" @click="prevPageCallback">
                    <template #icon>
                        <AngleLeftIcon />
                    </template>
                </SecondaryButton>
                <div class="items-center justify-center gap-2 hidden sm:flex">
                    <SecondaryButton
                        v-for="pageLink of pageLinks"
                        :key="pageLink"
                        :text="page + 1 !== pageLink"
                        rounded
                        :class="['shrink-0 min-w-10 h-10', { 'bg-highlight!': page + 1 === pageLink }]"
                        @click="() => changePageCallback(pageLink - 1)"
                    >
                        {{ pageLink }}
                    </SecondaryButton>
                </div>
                <SecondaryButton text rounded :disabled="page === (pageCount ?? 1) - 1" @click="nextPageCallback">
                    <template #icon>
                        <AngleRightIcon />
                    </template>
                </SecondaryButton>
                <SecondaryButton text rounded :disabled="page === (pageCount ?? 1) - 1" @click="lastPageCallback">
                    <template #icon>
                        <AngleDoubleRightIcon />
                    </template>
                </SecondaryButton>
            </div>
        </template>
        <template #loadingicon>
            <SpinnerIcon class="animate-spin text-[2rem] w-8 h-8" />
        </template>
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </DataTable>
</template>

<script setup lang="ts">
import AngleDoubleLeftIcon from '@primevue/icons/angledoubleleft';
import AngleDoubleRightIcon from '@primevue/icons/angledoubleright';
import AngleLeftIcon from '@primevue/icons/angleleft';
import AngleRightIcon from '@primevue/icons/angleright';
import SpinnerIcon from '@primevue/icons/spinner';
import DataTable, { type DataTablePassThroughOptions, type DataTableProps } from 'primevue/datatable';
import { ref } from 'vue';
import SecondaryButton from '../button/SecondaryButton.vue';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ DataTableProps {}
defineProps<Props>();

const theme = ref<DataTablePassThroughOptions>({
    root: 'relative',
    header: 'py-3 px-4 border-b border-slate-200/80 dark:border-white/[0.08] bg-slate-50/80 dark:bg-white/[0.03] text-slate-800 dark:text-[var(--text-main)]',
    tableContainer: 'overflow-x-auto',
    table: 'border-spacing-0 w-full',
    footer: 'py-3 px-4 border-t border-slate-200/80 dark:border-white/[0.08] bg-slate-50/80 dark:bg-white/[0.03] text-slate-700 dark:text-[var(--text-main)]',
    mask: 'bg-[var(--bg-surface)]/85 text-[var(--text-main)] absolute inset-0 z-10 flex items-center justify-center w-full h-full backdrop-blur-sm',
    bodyRow: 'group transition-colors duration-150 hover:bg-slate-100/75 dark:hover:bg-white/[0.04]',
    column: {
        headerCell: `group py-3 px-4 font-normal text-start transition-colors duration-150
            border-b border-slate-200/90 dark:border-white/[0.09]
            bg-slate-50/95 dark:bg-[var(--bg-surface)]
            text-slate-700 dark:text-zinc-200
            p-sortable:cursor-pointer p-sortable:select-none`,
        columnHeaderContent: 'flex items-center gap-2',
        columnTitle: 'font-semibold text-[11px] uppercase tracking-wider text-slate-600 dark:text-zinc-300',
        bodyCell: 'text-start py-3.5 px-4 border-b border-slate-200/60 dark:border-white/[0.06] group-last:border-b-0 text-sm text-slate-800 dark:text-zinc-100',
        footerCell: 'text-start py-3 px-4 border-t border-slate-200/80 dark:border-white/[0.08] bg-slate-50/80 dark:bg-white/[0.03]',
        columnFooter: 'font-semibold',
        sortIcon: 'text-slate-500 dark:text-zinc-400 transition-colors duration-200',
    },
    pcPaginator: {
        paginatorContainer: 'p-bottom:border-t border-slate-200/80 dark:border-white/[0.08]',
        root: 'flex items-center justify-center flex-wrap py-2 px-4 rounded-md gap-1 bg-transparent text-slate-700 dark:text-[var(--text-main)]',
    },
});

const el = ref<{ exportCSV: () => void } | null>(null);
defineExpose({
    exportCSV: () => el.value?.exportCSV(),
});
</script>
