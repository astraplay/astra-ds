import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraSegmentedBar from './AstraSegmentedBar.vue';

describe('AstraSegmentedBar', () => {
    it('renders compact list legend with zero and non-zero counts and percentages', () => {
        const wrapper = mount(AstraSegmentedBar, {
            props: {
                size: 'sm',
                showTopMeta: false,
                legendLayout: 'list',
                ariaLabel: 'Distribuição de itens da série',
                segments: [
                    {
                        key: 'purchased',
                        label: 'Comprados',
                        value: 1500,
                        valueLabel: '1.500',
                        percentage: 2,
                        colorClass: 'bg-emerald-500 dark:bg-emerald-400',
                        dotClass: 'bg-emerald-500 dark:bg-emerald-400',
                    },
                    {
                        key: 'reserved',
                        label: 'Reservados',
                        value: 0,
                        valueLabel: '0',
                        percentage: 0,
                        colorClass: 'bg-amber-500 dark:bg-amber-400',
                        dotClass: 'bg-amber-500 dark:bg-amber-400',
                    },
                    {
                        key: 'available',
                        label: 'Disponíveis',
                        value: 98500,
                        valueLabel: '98.500',
                        percentage: 98,
                        hatched: true,
                        dotClass: 'bg-slate-400 dark:bg-zinc-500',
                    },
                ],
            },
        });

        expect(wrapper.find('[data-testid="segmented-bar-meta"]').exists()).toBe(false);
        const track = wrapper.find('[data-testid="segmented-bar-track"]');
        expect(track.classes()).toContain('h-2.5');
        expect(track.findAll(':scope > div')).toHaveLength(2);

        const legend = wrapper.find('[data-testid="segmented-bar-legend"]');
        expect(legend.text()).toContain('Comprados');
        expect(legend.text()).toContain('1.500');
        expect(legend.text()).toContain('(2%)');
        expect(legend.text()).toContain('Reservados');
        expect(legend.text()).toContain('0');
        expect(legend.text()).toContain('(0%)');
        expect(legend.text()).toContain('Disponíveis');
        expect(legend.text()).toContain('98.500');
        expect(legend.text()).toContain('(98%)');
    });
});
