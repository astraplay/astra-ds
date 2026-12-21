import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraTextarea from './AstraTextarea.vue';

describe('AstraTextarea', () => {
    it('renders label and emits update', async () => {
        const wrapper = mount(AstraTextarea, {
            props: { id: 'desc', label: 'Descrição', modelValue: '' },
        });

        expect(wrapper.text()).toContain('Descrição');
        await wrapper.find('textarea').setValue('Texto de teste');
        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Texto de teste']);
    });

    it('supports Laravel 422 errors and #error slot', () => {
        const wrapper = mount(AstraTextarea, {
            props: {
                id: 'bio',
                name: 'bio',
                errors: { bio: ['Descrição muito curta.'] },
            },
            slots: {
                error: '<template #error="{ error }"><span data-testid="textarea-err">{{ error }}</span></template>',
            },
        });

        expect(wrapper.find('[data-testid="textarea-err"]').text()).toBe('Descrição muito curta.');
    });
});
