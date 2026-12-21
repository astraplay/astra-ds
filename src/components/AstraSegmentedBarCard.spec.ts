import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraSegmentedBarCard from './AstraSegmentedBarCard.vue';

describe('AstraSegmentedBarCard', () => {
    it('renders metric and segmented liquid glass progress bar', () => {
        const wrapper = mount(AstraSegmentedBarCard, {
            props: {
                title: 'Capacidade da Série',
                subtitle: 'Série Fechada Ativa',
                filterLabel: 'Ciclo atual',
                metric: '100.000',
                metricLabel: 'Títulos totais',
                segments: [
                    { key: 'issued', label: 'Emitidos', valueLabel: '50.000', percentage: 50 },
                    { key: 'reserved', label: 'Reservados', valueLabel: '30.000', percentage: 30 },
                    { key: 'free', label: 'Disponíveis', valueLabel: '20.000', percentage: 20, hatched: true },
                ],
            },
        });

        expect(wrapper.text()).toContain('Capacidade da Série');
        expect(wrapper.text()).toContain('100.000');
        expect(wrapper.text()).toContain('50%');
        expect(wrapper.text()).toContain('Emitidos');
        expect(wrapper.find('.astra-hatched-glass').exists()).toBe(true);
    });

    it('omits zero-value segments from top labels and bar while keeping them in footer legend', () => {
        const wrapper = mount(AstraSegmentedBarCard, {
            props: {
                title: 'Distribuição do Pool de Títulos',
                metric: 14,
                metricLabel: 'Títulos confirmados no período',
                segments: [
                    { key: 'paid', label: 'Emitidos', valueLabel: '14', value: 14, percentage: 14 },
                    { key: 'reserved', label: 'Reservados PIX', valueLabel: '0', value: 0, percentage: 0 },
                    { key: 'available', label: 'Disponíveis', valueLabel: '86', value: 86, percentage: 86, hatched: true },
                ],
            },
        });

        const meta = wrapper.find('[data-testid="segmented-bar-meta"]');
        expect(meta.exists()).toBe(true);
        expect(meta.text()).toContain('14%');
        expect(meta.text()).toContain('86%');
        expect(meta.text()).not.toContain('0%');
        expect(meta.findAll(':scope > div')).toHaveLength(2);

        const track = wrapper.find('[data-testid="segmented-bar-track"]');
        expect(track.findAll(':scope > div')).toHaveLength(2);

        const legend = wrapper.find('[data-testid="segmented-bar-legend"]');
        expect(legend.text()).toContain('Emitidos');
        expect(legend.text()).toContain('Reservados PIX');
        expect(legend.text()).toContain('Disponíveis');
    });

    it('hides the top labels row when all segments are zero while preserving legend labels', () => {
        const wrapper = mount(AstraSegmentedBarCard, {
            props: {
                title: 'Distribuição do Pool de Títulos',
                metric: 0,
                segments: [
                    { key: 'paid', label: 'Emitidos', valueLabel: '0', value: 0, percentage: 0 },
                    { key: 'reserved', label: 'Reservados PIX', valueLabel: '0', value: 0, percentage: 0 },
                ],
            },
        });

        expect(wrapper.find('[data-testid="segmented-bar-meta"]').exists()).toBe(false);
        expect(wrapper.find('[data-testid="segmented-bar-track"]').findAll(':scope > div')).toHaveLength(0);
        const legend = wrapper.find('[data-testid="segmented-bar-legend"]');
        expect(legend.text()).toContain('Emitidos');
        expect(legend.text()).toContain('Reservados PIX');
    });

    it('renders custom percentageLabel and minimum bar sliver for tiny non-zero segments', () => {
        const wrapper = mount(AstraSegmentedBarCard, {
            props: {
                title: 'Distribuição do Pool de Títulos',
                metric: 25,
                segments: [
                    { key: 'paid', label: 'Emitidos', valueLabel: '25', value: 25, percentage: 0, percentageLabel: '<0,1%' },
                    { key: 'available', label: 'Disponíveis', valueLabel: '99.975', value: 99975, percentage: 100, hatched: true },
                ],
            },
        });

        const meta = wrapper.find('[data-testid="segmented-bar-meta"]');
        expect(meta.text()).toContain('<0,1%');
        expect(meta.text()).toContain('100%');
        const bars = wrapper.find('[data-testid="segmented-bar-track"]').findAll(':scope > div');
        expect(bars).toHaveLength(2);
        expect(bars[0]!.classes()).toContain('min-w-[3px]');
    });
});
