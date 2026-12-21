import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraDataTable from './AstraDataTable.vue';

describe('AstraDataTable', () => {
    it('renders columns and rows', () => {
        const wrapper = mount(AstraDataTable, {
            props: {
                columns: [
                    { field: 'name', header: 'Nome' },
                    { field: 'status', header: 'Status' },
                ],
                value: [
                    { name: 'Ação #1', status: 'Ativo' },
                ],
            },
        });

        expect(wrapper.text()).toContain('Nome');
        expect(wrapper.text()).toContain('Ação #1');
        expect(wrapper.text()).toContain('Ativo');
        expect(wrapper.classes()).toContain('astra-liquid-glass');
    });

    it('omits outer liquid-glass shell in embedded mode, hides empty text while loading, and uses semantic loading mask background', () => {
        const wrapper = mount(AstraDataTable, {
            props: {
                columns: [{ field: 'name', header: 'Nome' }],
                value: [],
                loading: true,
                embedded: true,
            },
        });

        expect(wrapper.classes()).not.toContain('astra-liquid-glass');
        expect(wrapper.text()).not.toContain('Nenhum registro encontrado.');

        const html = wrapper.html();
        expect(html).toContain('bg-[var(--bg-surface)]/85');
        expect(html).not.toContain('bg-white/80');
    });

    it('supports rows, key/label columns, row slot prop and custom emptyText', () => {
        const wrapper = mount(AstraDataTable, {
            props: {
                columns: [{ key: 'title', label: 'Título' }],
                rows: [{ title: 'Campanha X' }],
            },
            slots: {
                'cell-title': '<template #cell-title="{ row }">Row: {{ row.title }}</template>',
            },
        });
        expect(wrapper.text()).toContain('Título');
        expect(wrapper.text()).toContain('Row: Campanha X');

        const emptyWrapper = mount(AstraDataTable, {
            props: {
                columns: [{ key: 'title', label: 'Título' }],
                rows: [],
                emptyText: 'Lista vazia customizada.',
            },
        });
        expect(emptyWrapper.text()).toContain('Lista vazia customizada.');
    });
});
