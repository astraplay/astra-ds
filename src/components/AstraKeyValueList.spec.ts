import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraKeyValueList from './AstraKeyValueList.vue';

describe('AstraKeyValueList', () => {
    it('renders muted card surface with rows and semantic tones', () => {
        const wrapper = mount(AstraKeyValueList, {
            props: {
                items: [
                    { label: 'Gateway', value: 'Efí Pay', tone: 'default' },
                    { label: 'Ambiente', value: 'Produção', tone: 'success' },
                ],
            },
        });

        expect(wrapper.find('[data-astra-card="true"]').attributes('data-variant')).toBe('muted');
        expect(wrapper.text()).toContain('Gateway');
        expect(wrapper.text()).toContain('Efí Pay');
        expect(wrapper.text()).toContain('Produção');
        expect(wrapper.html()).toContain('text-emerald-600');
    });

    it('renders plain surface with subItems for detailed statements', () => {
        const wrapper = mount(AstraKeyValueList, {
            props: {
                surface: 'plain',
                items: [
                    {
                        label: 'Custos Gateway PIX Apurados',
                        value: 'R$ 150,00',
                        tabular: true,
                        subItems: [
                            { label: 'Asaas Sandbox (10 ped.)', value: 'R$ 150,00' },
                        ],
                    },
                ],
            },
        });

        expect(wrapper.find('[data-astra-card="true"]').exists()).toBe(false);
        expect(wrapper.text()).toContain('Custos Gateway PIX Apurados');
        expect(wrapper.text()).toContain('Asaas Sandbox (10 ped.)');
    });
});
