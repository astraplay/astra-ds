import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import AstraDatePicker from './AstraDatePicker.vue';

describe('AstraDatePicker', () => {
    it('renders label, Volt DatePicker input with Brazilian mask, and preserves invalid input for validation', async () => {
        const wrapper = mount(AstraDatePicker, {
            props: {
                id: 'paid_at',
                label: 'Data do Pagamento',
                modelValue: '',
                error: '',
            },
            global: {
                stubs: {
                    Teleport: true,
                },
            },
        });

        expect(wrapper.text()).toContain('Data do Pagamento');
        const input = wrapper.find('#paid_at');
        expect(input.exists()).toBe(true);
        expect(input.attributes('placeholder')).toBe('DD/MM/AAAA');
        expect(input.attributes('maxlength')).toBe('10');
        expect(input.attributes('inputmode')).toBe('numeric');

        await input.setValue('15122026');
        expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['15/12/2026']);
        expect((input.element as HTMLInputElement).value).toBe('15/12/2026');

        // Preserva data inválida no campo para que a tela exiba validação explícita
        await input.setValue('31/02/2026');
        await wrapper.setProps({ modelValue: '31/02/2026', error: 'Data inválida' });
        await input.trigger('blur');
        await nextTick();
        expect((input.element as HTMLInputElement).value).toBe('31/02/2026');
        expect(wrapper.text()).toContain('Data inválida');
    });

    it('supports calendar selection via Volt DatePicker popup in PT-BR', async () => {
        const wrapper = mount(AstraDatePicker, {
            props: {
                id: 'filter_date',
                label: 'Data Inicial',
                modelValue: '10/12/2026',
            },
            global: {
                stubs: {
                    Teleport: true,
                },
            },
        });

        const input = wrapper.find('#filter_date');
        await input.trigger('click');
        await nextTick();

        expect(wrapper.text()).toContain('Dezembro');
        expect(wrapper.text()).toContain('Hoje');

        const dayCell = wrapper
            .findAll('[data-pc-section="day"]')
            .find((el) => el.text().trim() === '20' && !el.attributes('data-p-other-month'));
        expect(dayCell).toBeDefined();
        await dayCell!.trigger('click');
        await nextTick();

        expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['20/12/2026']);
    });

    it('supports datetime mode with DD/MM/AAAA HH:MM mask', async () => {
        const wrapper = mount(AstraDatePicker, {
            props: {
                id: 'scheduled_draw_at',
                label: 'Data Prevista do Sorteio',
                withTime: true,
                modelValue: '',
            },
            global: {
                stubs: {
                    Teleport: true,
                },
            },
        });

        const input = wrapper.find('#scheduled_draw_at');
        expect(input.attributes('placeholder')).toBe('DD/MM/AAAA HH:MM');
        expect(input.attributes('maxlength')).toBe('16');

        await input.setValue('201220261930');
        expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['20/12/2026 19:30']);
        expect((input.element as HTMLInputElement).value).toBe('20/12/2026 19:30');
    });
});
