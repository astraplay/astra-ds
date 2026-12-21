import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { Globe, XCircle } from 'lucide-vue-next';
import AstraActionMenu, { type AstraActionMenuItem } from './AstraActionMenu.vue';

describe('AstraActionMenu', () => {
    it('opens menu options and emits selected item', async () => {
        const items: AstraActionMenuItem[] = [
            { key: 'preview', label: 'Pré-visualizar no Site', icon: Globe, variant: 'primary' },
            { key: 'close', label: 'Encerrar', icon: XCircle, variant: 'danger', dividerBefore: true },
        ];

        const wrapper = mount(AstraActionMenu, {
            props: {
                items,
                triggerLabel: 'Ações',
                teleported: false,
            },
        });

        expect(wrapper.find('[role="menu"]').exists()).toBe(false);

        await wrapper.find('[data-testid="action-menu-trigger"]').trigger('click');

        const menu = wrapper.find('[role="menu"]');
        expect(menu.exists()).toBe(true);
        expect(menu.text()).toContain('Pré-visualizar no Site');
        expect(menu.text()).toContain('Encerrar');
        expect(menu.find('[role="separator"]').exists()).toBe(true);

        await menu.find('[data-menu-key="preview"]').trigger('click');

        expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ key: 'preview' });
        expect(wrapper.find('[role="menu"]').exists()).toBe(false);
    });
});
