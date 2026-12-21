import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraProgress from './AstraProgress.vue';
import { ProgressVariant } from '../enums/ProgressEnum';

describe('AstraProgress', () => {
    it('renders percentage and clamps out-of-bounds values', () => {
        const wrapper = mount(AstraProgress, {
            props: {
                label: 'Geração da série',
                subtitle: '3 de 4 lotes concluídos',
                value: 3,
                max: 4,
                variant: ProgressVariant.SUCCESS,
            },
        });

        expect(wrapper.text()).toContain('Geração da série');
        expect(wrapper.text()).toContain('3 de 4 lotes concluídos');
        expect(wrapper.attributes('data-astra-progress')).toBe('true');
        expect(wrapper.attributes('data-variant')).toBe(ProgressVariant.SUCCESS);
        expect(wrapper.get('[data-testid="astra-progress-percentage"]').text()).toBe('75%');
        expect(wrapper.get('[data-testid="astra-progress-fill"]').attributes('style')).toContain('width: 75%');

        const bar = wrapper.get('[role="progressbar"]');
        expect(bar.attributes('aria-valuenow')).toBe('3');
        expect(bar.attributes('aria-valuemax')).toBe('4');
    });

    it('supports clamping above max and below zero', async () => {
        const wrapper = mount(AstraProgress, {
            props: {
                value: 150,
                max: 100,
            },
        });

        expect(wrapper.get('[data-testid="astra-progress-percentage"]').text()).toBe('100%');

        await wrapper.setProps({ value: -10 });
        expect(wrapper.get('[data-testid="astra-progress-percentage"]').text()).toBe('0%');
    });

    it('renders primary color classes when variant is PRIMARY', () => {
        const wrapper = mount(AstraProgress, {
            props: {
                value: 40,
                max: 100,
                variant: ProgressVariant.PRIMARY,
            },
        });

        const fillClasses = wrapper.get('[data-testid="astra-progress-fill"]').classes();
        expect(fillClasses).toContain('bg-slate-900');
        expect(fillClasses).toContain('dark:bg-white');
    });
});
