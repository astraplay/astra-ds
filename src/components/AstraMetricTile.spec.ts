import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraMetricTile from './AstraMetricTile.vue';

describe('AstraMetricTile', () => {
    it('renders label, value, subtitle and accent tone', () => {
        const wrapper = mount(AstraMetricTile, {
            props: {
                label: 'Parte OSC',
                value: '50.00%',
                subtitle: 'Regra vigente',
                tone: 'accent',
            },
        });

        expect(wrapper.text()).toContain('Parte OSC');
        expect(wrapper.text()).toContain('50.00%');
        expect(wrapper.text()).toContain('Regra vigente');
        expect(wrapper.html()).toContain('text-brand-600');
    });
});
