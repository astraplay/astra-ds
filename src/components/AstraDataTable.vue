<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed } from 'vue';
import Column from 'primevue/column';
import VoltDataTable from '../volt/datatable/DataTable.vue';

export interface AstraTableColumn {
    field?: string;
    header?: string;
    key?: string;
    label?: string;
    align?: 'left' | 'center' | 'right';
    sortable?: boolean;
}

export interface Props<T extends Record<string, unknown> = Record<string, unknown>> {
    value?: T[];
    rows?: T[];
    columns: AstraTableColumn[];
    loading?: boolean;
    paginator?: boolean;
    pageSize?: number;
    embedded?: boolean;
    emptyText?: string;
}

const props = withDefaults(defineProps<Props<T>>(), {
    value: undefined,
    rows: undefined,
    loading: false,
    paginator: false,
    pageSize: 15,
    embedded: false,
    emptyText: 'Nenhum registro encontrado.',
});

const normalizedRows = computed<T[]>(() => props.value ?? props.rows ?? []);

const normalizedColumns = computed(() =>
    props.columns.map((col) => ({
        field: col.field ?? col.key ?? '',
        header: col.header ?? col.label ?? '',
        align: col.align ?? 'left',
        sortable: col.sortable ?? false,
    })),
);
</script>

<template>
    <div :class="embedded ? 'overflow-hidden' : 'rounded-2xl overflow-hidden astra-liquid-glass'">
        <VoltDataTable
            :value="normalizedRows"
            :loading="loading"
            :paginator="paginator"
            :rows="pageSize"
        >
            <template v-if="$slots.header" #header>
                <slot name="header" />
            </template>

            <Column
                v-for="col in normalizedColumns"
                :key="col.field"
                :field="col.field"
                :header="col.header"
                :sortable="col.sortable"
                :pt="{
                    columnHeaderContent: col.align === 'right' ? 'flex items-center justify-end gap-2' : (col.align === 'center' ? 'flex items-center justify-center gap-2' : undefined),
                    bodyCell: col.align === 'right' ? 'text-end py-3.5 px-4 border-b border-slate-200/60 dark:border-white/[0.06] group-last:border-b-0 text-sm text-slate-800 dark:text-zinc-100' : (col.align === 'center' ? 'text-center py-3.5 px-4 border-b border-slate-200/60 dark:border-white/[0.06] group-last:border-b-0 text-sm text-slate-800 dark:text-zinc-100' : undefined),
                }"
            >
                <template v-if="$slots[`cell-${col.field}`]" #body="slotProps">
                    <slot :name="`cell-${col.field}`" v-bind="{ ...slotProps, row: slotProps.data }" />
                </template>
            </Column>

            <template #empty>
                <slot v-if="!loading" name="empty">
                    <div class="py-10 text-center text-sm text-slate-600 dark:text-zinc-400">
                        {{ emptyText }}
                    </div>
                </slot>
                <div v-else class="py-10" aria-hidden="true" />
            </template>
        </VoltDataTable>
    </div>
</template>
