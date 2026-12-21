import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraWorkloadStrip from './AstraWorkloadStrip.vue';

describe('AstraWorkloadStrip', () => {
    it('renders pipeline cards with counts and emits select', async () => {
        const wrapper = mount(AstraWorkloadStrip, {
            props: {
                title: 'Esteira SUSEP',
                metaText: '12 abertas',
                items: [
                    { key: 'draft', label: 'Rascunho', count: 2, subtitle: 'Em edição', avatars: ['L'] },
                    { key: 'review', label: 'Em Revisão', count: 4, subtitle: 'Fila Manager', badgeLabel: 'SUSEP' },
                ],
            },
        });

        expect(wrapper.text()).toContain('Esteira SUSEP');
        expect(wrapper.text()).toContain('12 abertas');
        expect(wrapper.text()).toContain('Rascunho');
        expect(wrapper.text()).toContain('Em Revisão');

        await wrapper.findAll('a')[1]!.trigger('click');
        expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ key: 'review', count: 4 });
    });

    it('adapts grid columns to 6 columns on xl when rendering more than 4 items', () => {
        const wrapper = mount(AstraWorkloadStrip, {
            props: {
                title: 'Funil Completo',
                items: [
                    { key: '1', label: 'A', count: 1 },
                    { key: '2', label: 'B', count: 2 },
                    { key: '3', label: 'C', count: 3 },
                    { key: '4', label: 'D', count: 4 },
                    { key: '5', label: 'E', count: 5 },
                    { key: '6', label: 'F', count: 6 },
                ],
            },
        });

        const grid = wrapper.find('[data-testid="workload-strip-grid"]');
        expect(grid.classes()).toContain('xl:grid-cols-6');
    });
});
