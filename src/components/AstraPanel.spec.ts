import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { Layers } from 'lucide-vue-next';
import AstraPanel from './AstraPanel.vue';
import { PanelPadding, PanelVariant } from '../enums/PanelEnum';

describe('AstraPanel', () => {
    it('renders title, description, icon, tabs, actions and footer slots', () => {
        const wrapper = mount(AstraPanel, {
            props: {
                title: 'Operações SUSEP',
                description: 'Gerenciamento regulatório',
                icon: Layers,
                variant: PanelVariant.DEFAULT,
                padding: PanelPadding.MD,
            },
            slots: {
                tabs: '<div>Abas</div>',
                actions: '<span>Ação</span>',
                default: '<p>Corpo do painel</p>',
                footer: '<span>Rodapé</span>',
            },
        });

        expect(wrapper.text()).toContain('Operações SUSEP');
        expect(wrapper.text()).toContain('Gerenciamento regulatório');
        expect(wrapper.text()).toContain('Abas');
        expect(wrapper.text()).toContain('Ação');
        expect(wrapper.text()).toContain('Corpo do painel');
        expect(wrapper.text()).toContain('Rodapé');
        expect(wrapper.find('svg').exists()).toBe(true);
        expect(wrapper.find('[data-astra-panel-toggle]').exists()).toBe(false);
    });

    it('supports toggleable collapse with defaultCollapsed and v-model:collapsed', async () => {
        const uncontrolled = mount(AstraPanel, {
            props: {
                title: 'OSC Teste',
                toggleable: true,
                defaultCollapsed: true,
            },
            slots: {
                default: '<p>Conteúdo interno</p>',
                footer: '<span>Rodapé</span>',
            },
        });

        const toggleBtn = uncontrolled.find('[data-astra-panel-toggle="true"]');
        expect(toggleBtn.exists()).toBe(true);
        expect(toggleBtn.attributes('aria-expanded')).toBe('false');
        expect(uncontrolled.find('[data-astra-panel-body="true"]').exists()).toBe(false);

        await toggleBtn.trigger('click');
        expect(toggleBtn.attributes('aria-expanded')).toBe('true');
        expect(uncontrolled.find('[data-astra-panel-body="true"]').exists()).toBe(true);
        expect(uncontrolled.text()).toContain('Conteúdo interno');

        const controlled = mount(AstraPanel, {
            props: {
                title: 'Controlado',
                toggleable: true,
                collapsed: false,
            },
            slots: {
                default: '<p>Visível</p>',
            },
        });

        const controlledToggle = controlled.find('[data-astra-panel-toggle="true"]');
        expect(controlledToggle.attributes('aria-expanded')).toBe('true');
        await controlledToggle.trigger('click');
        expect(controlled.emitted('update:collapsed')?.[0]).toEqual([true]);
    });
});
