import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraDropdown from './AstraDropdown.vue';

describe('AstraDropdown', () => {
    it('toggles menu content when trigger is clicked', async () => {
        const wrapper = mount(AstraDropdown, {
            props: { align: 'right', width: '56' },
            slots: {
                trigger: '<span data-testid="trigger">Opções</span>',
                content: '<div data-testid="menu-item">Editar item</div>',
            },
        });

        expect(wrapper.find('[data-testid="dropdown-menu"]').exists()).toBe(false);

        await wrapper.find('[data-testid="trigger"]').trigger('click');
        expect(wrapper.find('[data-testid="dropdown-menu"]').exists()).toBe(true);
        expect(wrapper.find('[data-testid="dropdown-menu"] > div').classes()).toContain('glass-modal');
        expect(wrapper.find('[data-testid="menu-item"]').text()).toContain('Editar item');
    });

    it('supports teleported rendering mode cleanly', async () => {
        const wrapper = mount(AstraDropdown, {
            props: { align: 'right', width: '56', teleported: true },
            global: { stubs: { Teleport: true } },
            slots: {
                trigger: '<span data-testid="teleport-trigger">Abrir</span>',
                content: '<div data-testid="teleported-item">Item Flutuante</div>',
            },
        });

        await wrapper.find('[data-testid="teleport-trigger"]').trigger('click');
        expect(wrapper.find('[data-testid="dropdown-menu"]').exists()).toBe(true);
        expect(wrapper.find('[data-testid="teleported-item"]').text()).toContain('Item Flutuante');
    });
});
