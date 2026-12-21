import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraInspectorCard from './AstraInspectorCard.vue';

describe('AstraInspectorCard', () => {
    it('renders aura banner, identity, progress bar, upcoming items and AI card', async () => {
        const wrapper = mount(AstraInspectorCard, {
            props: {
                title: 'Operação Demo',
                subtitle: '@demo.astraplay.test',
                statusLabel: 'Online',
                metadata: [{ label: 'Papel', value: 'Owner' }],
                progressLabel: 'Progresso da série',
                progressPercent: 71,
                upcomingItems: [{ key: 'u1', title: 'Sorteio Federal', timeLabel: 'Amanhã, 19:00' }],
                aiTitle: 'Resumo semanal',
                aiDescription: '2 ações em curso.',
                aiPrimaryLabel: 'Gerar resumo',
            },
        });

        expect(wrapper.find('.astra-aura-banner').exists()).toBe(true);
        expect(wrapper.text()).toContain('Operação Demo');
        expect(wrapper.text()).toContain('71%');
        expect(wrapper.text()).toContain('Sorteio Federal');
        expect(wrapper.text()).toContain('Resumo semanal');

        const aiBtn = wrapper.findAll('button').find((b) => b.text().includes('Gerar resumo'));
        expect(aiBtn).toBeDefined();
        await aiBtn!.trigger('click');
        expect(wrapper.emitted('ai-primary')).toBeTruthy();
    });
});
