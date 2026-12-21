import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraStepper from './AstraStepper.vue';

describe('AstraStepper', () => {
    it('renders steps and emits select for visited steps only', async () => {
        const wrapper = mount(AstraStepper, {
            props: {
                currentStep: 2,
                maxVisitedStep: 2,
                steps: [
                    { key: 1, label: 'Dados da Ação' },
                    { key: 2, label: 'SUSEP & Série' },
                    { key: 3, label: 'Entidades' },
                ],
            },
        });

        const buttons = wrapper.findAll('button');
        expect(buttons).toHaveLength(3);
        expect(buttons[2].attributes('disabled')).toBeDefined();

        await buttons[0].trigger('click');
        expect(wrapper.emitted('select')?.[0]).toEqual([1]);
    });
});
