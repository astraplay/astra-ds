import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraTimeSeriesChart from './AstraTimeSeriesChart.vue';

describe('AstraTimeSeriesChart', () => {
    const samplePoints = [
        {
            key: '2026-12-13T14:55:00Z',
            timestamp: '2026-12-13T14:55:00Z',
            xLabel: '14:55',
            tooltipTitle: '13/12/2026 14:55',
            value: 3,
            secondaryLabel: '10 títulos · R$ 150,00',
        },
        {
            key: '2026-12-13T14:56:00Z',
            timestamp: '2026-12-13T14:56:00Z',
            xLabel: '14:56',
            tooltipTitle: '13/12/2026 14:56',
            value: 0,
            secondaryLabel: '0 títulos · R$ 0,00',
        },
        {
            key: '2026-12-13T14:57:00Z',
            timestamp: '2026-12-13T14:57:00Z',
            xLabel: '14:57',
            tooltipTitle: '13/12/2026 14:57',
            value: 8,
            secondaryLabel: '24 títulos · R$ 360,00',
        },
    ];

    it('renders X and Y axes, ticks, labels and bar layer', () => {
        const wrapper = mount(AstraTimeSeriesChart, {
            props: {
                points: samplePoints,
                xAxisLabel: 'Tempo',
                yAxisLabel: 'Pedidos / min',
                unitLabel: 'pedido(s)/min',
                chartType: 'bar',
            },
        });

        expect(wrapper.find('[data-testid="chart-x-axis"]').exists()).toBe(true);
        expect(wrapper.find('[data-testid="chart-y-axis"]').exists()).toBe(true);
        expect(wrapper.find('svg').classes()).toContain('w-full');
        expect(wrapper.find('[data-testid="chart-x-axis-label"]').text()).toBe('Tempo');
        expect(wrapper.find('[data-testid="chart-y-axis-label"]').text()).toBe('Pedidos / min');
        expect(wrapper.find('[data-testid="chart-bars-layer"]').findAll('rect')).toHaveLength(3);
        expect(wrapper.text()).toContain('14:55');
        expect(wrapper.text()).toContain('14:57');
    });

    it('supports line chart mode and shows interactive tooltip on hover', async () => {
        const wrapper = mount(AstraTimeSeriesChart, {
            props: {
                points: samplePoints,
                chartType: 'line',
                unitLabel: 'pedido(s)/min',
            },
        });

        expect(wrapper.find('[data-testid="chart-line-layer"]').exists()).toBe(true);
        expect(wrapper.find('[data-testid="chart-line-layer"] polyline').exists()).toBe(true);
        expect(wrapper.find('[data-testid="chart-line-layer"]').findAll('circle')).toHaveLength(3);

        await wrapper.find('[data-testid="chart-point-hit-2"]').trigger('mouseenter');
        const tooltip = wrapper.find('[data-testid="time-series-chart-tooltip"]');
        expect(tooltip.exists()).toBe(true);
        expect(tooltip.text()).toContain('13/12/2026 14:57');
        expect(tooltip.text()).toContain('8 pedido(s)/min');
        expect(tooltip.text()).toContain('24 títulos');

        await wrapper.find('[data-testid="chart-point-hit-2"]').trigger('mouseleave');
        expect(wrapper.find('[data-testid="time-series-chart-tooltip"]').exists()).toBe(false);
    });

    it('renders loading and empty states cleanly', () => {
        const loadingWrapper = mount(AstraTimeSeriesChart, {
            props: { points: [], loading: true },
        });
        expect(loadingWrapper.find('[data-testid="time-series-chart-loading"]').exists()).toBe(true);

        const emptyWrapper = mount(AstraTimeSeriesChart, {
            props: { points: [], loading: false, emptyText: 'Sem confirmações no período.' },
        });
        expect(emptyWrapper.find('[data-testid="time-series-chart-empty"]').text()).toContain('Sem confirmações no período.');
    });
});
