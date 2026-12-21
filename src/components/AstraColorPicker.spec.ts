import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import AstraColorPicker from './AstraColorPicker.vue';

describe('AstraColorPicker', () => {
    it('renders label, emits normalized hex color on text input and swatch click', async () => {
        const wrapper = mount(AstraColorPicker, {
            props: {
                id: 'primary_color',
                label: 'Cor Primária',
                modelValue: '#2563eb',
                swatches: ['#10b981', '#e11d48'],
            },
        });

        expect(wrapper.text()).toContain('Cor Primária');

        const textInput = wrapper.find('input#primary_color');
        await textInput.setValue('ff3b30');
        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['#ff3b30']);

        const swatchButtons = wrapper.findAll('button');
        expect(swatchButtons).toHaveLength(2);
        await swatchButtons[0]!.trigger('click');
        expect(wrapper.emitted('update:modelValue')?.[1]).toEqual(['#10b981']);
    });

    it('supports Laravel 422 errors and #error slot', () => {
        const wrapper = mount(AstraColorPicker, {
            props: {
                id: 'accent',
                name: 'accent_color',
                modelValue: '#2563eb',
                errors: { accent_color: ['Cor inválida.'] },
            },
            slots: {
                error: '<template #error="{ error }"><span data-testid="color-err">{{ error }}</span></template>',
            },
        });

        expect(wrapper.find('[data-testid="color-err"]').text()).toBe('Cor inválida.');
    });
});
