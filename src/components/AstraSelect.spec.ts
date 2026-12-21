import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraSelect from './AstraSelect.vue';

describe('AstraSelect', () => {
    it('renders label, placeholder and semantic surface tokens on root and dropdown overlay', async () => {
        const wrapper = mount(AstraSelect, {
            props: {
                id: 'status',
                label: 'Status',
                options: [
                    { label: 'Ativo', value: 'active' },
                    { label: 'Pausado', value: 'paused' },
                ],
                placeholder: 'Escolha um status',
            },
            global: {
                stubs: {
                    Teleport: true,
                },
            },
        });

        expect(wrapper.text()).toContain('Status');
        expect(wrapper.text()).toContain('Escolha um status');
        expect(wrapper.html()).toContain('bg-[var(--bg-input)]');

        await wrapper.find('[role="combobox"]').trigger('click');

        const openHtml = wrapper.html();
        expect(openHtml).toContain('bg-[var(--bg-card)]/98');
        expect(openHtml).not.toContain('bg-white/98');
        expect(openHtml).toContain('bg-[var(--bg-card-muted)]/95');
    });

    it('vertically centers selected label inside root in closed state across sizes including sm', () => {
        const wrapper = mount(AstraSelect, {
            props: {
                id: 'order-status',
                modelValue: 'all',
                size: 'sm',
                options: [
                    { label: 'Todos os status', value: 'all' },
                    { label: 'Pago', value: 'paid' },
                ],
            },
            global: {
                stubs: {
                    Teleport: true,
                },
            },
        });

        const combobox = wrapper.find('[role="combobox"]');
        const root = combobox.element.parentElement;

        expect(combobox.text()).toBe('Todos os status');
        expect(root?.className).toContain('items-center');
        expect(combobox.classes()).toContain('block');
        expect(combobox.classes()).toContain('leading-snug');
        expect(combobox.classes()).toContain('py-1');
    });

    it('supports Laravel 422 errors and #error slot', () => {
        const wrapper = mount(AstraSelect, {
            props: {
                id: 'role',
                name: 'role',
                options: [{ label: 'Admin', value: 'admin' }],
                errors: { role: ['Selecione um papel válido.'] },
            },
            global: {
                stubs: { Teleport: true },
            },
            slots: {
                error: '<template #error="{ error }"><span data-testid="select-err">{{ error }}</span></template>',
            },
        });

        expect(wrapper.find('[data-testid="select-err"]').text()).toBe('Selecione um papel válido.');
    });
});
