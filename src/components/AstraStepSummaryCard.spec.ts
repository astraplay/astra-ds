import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraStepSummaryCard from './AstraStepSummaryCard.vue';

describe('AstraStepSummaryCard', () => {
    it('renders completion status, summary and emits action on button click', async () => {
        const wrapper = mount(AstraStepSummaryCard, {
            props: {
                title: '1 · Dados Básicos',
                subtitle: 'Identificação e órgão regulador',
                summary: 'Edição Teste · SUSEP',
                completed: true,
                actionLabel: 'Abrir Etapa 1',
            },
        });

        expect(wrapper.text()).toContain('1 · Dados Básicos');
        expect(wrapper.text()).toContain('Preenchida');
        expect(wrapper.text()).toContain('Edição Teste · SUSEP');

        await wrapper.find('button').trigger('click');
        expect(wrapper.emitted('action')).toHaveLength(1);
    });

    it('renders pending label when not completed', () => {
        const wrapper = mount(AstraStepSummaryCard, {
            props: {
                title: '2 · Séries',
                summary: 'Pendente de definição',
                completed: false,
            },
        });

        expect(wrapper.text()).toContain('Pendente');
        expect(wrapper.find('button').exists()).toBe(false);
    });
});
