import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraBarChartCard from './AstraBarChartCard.vue';

describe('AstraBarChartCard', () => {
    it('renders hatched chart area, target line and bar labels', () => {
        const wrapper = mount(AstraBarChartCard, {
            props: {
                title: 'Performance por Canal',
                subtitle: 'Comparativo de adesão',
                targetPercent: 70,
                targetLabel: 'Meta 70%',
                items: [
                    { key: 'a', label: 'Combo 10', percent: 87, valueLabel: '87%', highlightBadge: '+12%' },
                    { key: 'b', label: 'Unitário', percent: 45, valueLabel: '45%' },
                ],
            },
        });

        expect(wrapper.text()).toContain('Performance por Canal');
        expect(wrapper.text()).toContain('Meta 70%');
        expect(wrapper.text()).toContain('+12%');
        expect(wrapper.text()).toContain('Combo 10');
        expect(wrapper.find('.astra-hatched-glass').exists()).toBe(true);
    });

    it('renders zero-percent items as baseline track with high-contrast zero label', () => {
        const wrapper = mount(AstraBarChartCard, {
            props: {
                title: 'Distribuição',
                items: [
                    { key: 'empty', label: 'Pendentes', percent: 0, valueLabel: '0', colorClass: 'bg-amber-500/80' },
                ],
            },
        });

        expect(wrapper.text()).toContain('0');
        expect(wrapper.html()).not.toContain('bg-amber-500/80');
    });
});
