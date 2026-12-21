import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraProcessStatusMap, { type AstraProcessStatusNode } from './AstraProcessStatusMap.vue';

describe('AstraProcessStatusMap', () => {
    it('renders main pipeline nodes and operational branch cards', () => {
        const mainNodes: AstraProcessStatusNode[] = [
            {
                key: 'draft',
                label: '1 · Rascunho',
                shortDescription: 'Edição inicial da ação.',
                state: 'completed',
                timestamp: '01/12/2026 10:00',
            },
            {
                key: 'published',
                label: '2 · Publicada',
                shortDescription: 'Disponível para vendas.',
                state: 'current',
                tone: 'success',
            },
        ];

        const branchNodes: AstraProcessStatusNode[] = [
            {
                key: 'paused',
                label: 'Pausada',
                shortDescription: 'Vendas suspensas temporariamente.',
                state: 'upcoming',
                icon: 'pause',
                tone: 'warning',
            },
            {
                key: 'canceled',
                label: 'Cancelada',
                shortDescription: 'Processo cancelado.',
                state: 'current',
                icon: 'cancel',
                tone: 'danger',
                timestamp: '02/12/2026 12:00',
            },
        ];

        const wrapper = mount(AstraProcessStatusMap, {
            props: {
                title: 'Mapa Completo de Status do Processo',
                subtitle: 'Fluxo principal e exceções.',
                activeStatusLabel: 'Publicada',
                activeStatusTone: 'success',
                mainNodes,
                branchTitle: 'Status Alternativos / Operacionais',
                branchNodes,
            },
        });

        expect(wrapper.text()).toContain('Mapa Completo de Status do Processo');
        expect(wrapper.text()).toContain('Publicada');
        expect(wrapper.text()).toContain('Em andamento');
        expect(wrapper.text()).toContain('Status Alternativos / Operacionais');
        expect(wrapper.text()).toContain('Ativo agora');
        expect(wrapper.text()).toContain('Registrado em 02/12/2026 12:00');
    });

    it('uses lg:col-span-3 when there are more than 6 main nodes and lg:col-span-2 otherwise', () => {
        const makeNodes = (count: number): AstraProcessStatusNode[] =>
            Array.from({ length: count }, (_, idx) => ({
                key: `step-${idx + 1}`,
                label: `Etapa ${idx + 1}`,
                shortDescription: `Descrição ${idx + 1}`,
                state: idx === 0 ? 'current' : 'upcoming',
            }));

        const sixWrapper = mount(AstraProcessStatusMap, {
            props: {
                title: 'Pipeline 6',
                mainNodes: makeNodes(6),
            },
        });
        expect(sixWrapper.html()).toContain('lg:col-span-2');
        expect(sixWrapper.html()).not.toContain('lg:col-span-3');

        const eightWrapper = mount(AstraProcessStatusMap, {
            props: {
                title: 'Pipeline 8',
                mainNodes: makeNodes(8),
            },
        });
        expect(eightWrapper.html()).toContain('lg:col-span-3');
        expect(eightWrapper.html()).not.toContain('lg:col-span-2');
    });

    it('emits select-node when clicking a node that defines defaultTab', async () => {
        const mainNodes: AstraProcessStatusNode[] = [
            {
                key: '4',
                label: 'Geração dos bilhetes/serie',
                shortDescription: 'Lotes Temporal',
                state: 'current',
                defaultTab: 'series-generation',
                defaultTabLabel: 'Geração da série',
            },
        ];

        const wrapper = mount(AstraProcessStatusMap, {
            props: {
                title: 'Mapa',
                mainNodes,
            },
        });

        expect(wrapper.text()).toContain('Geração da série');
        await wrapper.get('[data-testid="process-status-node-4"]').trigger('click');

        const emitted = wrapper.emitted('select-node');
        expect(emitted).toBeTruthy();
        expect(emitted?.[0]?.[0]).toMatchObject({
            key: '4',
            defaultTab: 'series-generation',
        });
    });
});
