import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraCheckbox from './AstraCheckbox.vue';

describe('AstraCheckbox', () => {
    it('renders label and emits boolean value on change', async () => {
        const wrapper = mount(AstraCheckbox, {
            props: { id: 'terms', label: 'Aceito os termos', modelValue: false },
        });

        expect(wrapper.text()).toContain('Aceito os termos');
        await wrapper.find('input[type="checkbox"]').setValue(true);
        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
    });
});
