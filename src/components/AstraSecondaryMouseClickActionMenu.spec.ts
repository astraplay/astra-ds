import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { CheckCircle2, Copy, MessageCircle, UserCheck } from 'lucide-vue-next';
import AstraSecondaryMouseClickActionMenu, {
    type AstraSecondaryMouseClickActionMenuItem,
} from './AstraSecondaryMouseClickActionMenu.vue';

describe('AstraSecondaryMouseClickActionMenu', () => {
    it('opens on secondary mouse click (contextmenu), displays header/shortcuts, and emits selected item', async () => {
        const items: AstraSecondaryMouseClickActionMenuItem[] = [
            { key: 'open', label: 'Abrir conversa', icon: MessageCircle, variant: 'primary' },
            { key: 'copy', label: 'Copiar protocolo', icon: Copy, shortcut: '#2026-0001' },
            { key: 'disabled_item', label: 'Ação bloqueada', icon: UserCheck, disabled: true },
            { key: 'resolve', label: 'Resolver atendimento', icon: CheckCircle2, variant: 'success', dividerBefore: true },
        ];

        const wrapper = mount(AstraSecondaryMouseClickActionMenu, {
            props: {
                items,
                header: 'Marina Silva',
                teleported: false,
            },
            slots: {
                default: '<div data-testid="conversation-row">Conversa Teste</div>',
            },
        });

        expect(wrapper.find('[data-testid="secondary-mouse-click-action-menu"]').exists()).toBe(false);

        await wrapper.find('[data-testid="conversation-row"]').trigger('contextmenu', {
            clientX: 120,
            clientY: 160,
        });

        const menu = wrapper.find('[data-testid="secondary-mouse-click-action-menu"]');
        expect(menu.exists()).toBe(true);
        expect(wrapper.find('[data-testid="secondary-mouse-click-action-menu-header"]').text()).toBe('Marina Silva');
        expect(menu.find('[role="separator"]').exists()).toBe(true);
        expect(menu.text()).toContain('Abrir conversa');
        expect(menu.text()).toContain('#2026-0001');

        await menu.find('[data-menu-key="disabled_item"]').trigger('click');
        expect(wrapper.emitted('select')).toBeUndefined();
        expect(wrapper.find('[data-testid="secondary-mouse-click-action-menu"]').exists()).toBe(true);

        await menu.find('[data-menu-key="copy"]').trigger('click');
        expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ key: 'copy' });
        expect(wrapper.find('[data-testid="secondary-mouse-click-action-menu"]').exists()).toBe(false);
    });

    it('closes on Escape key and outside pointerdown', async () => {
        const wrapper = mount(AstraSecondaryMouseClickActionMenu, {
            props: {
                items: [{ key: 'open', label: 'Abrir conversa' }],
                teleported: false,
            },
            slots: {
                default: '<div data-testid="target-box">Item</div>',
            },
        });

        await wrapper.find('[data-testid="target-box"]').trigger('contextmenu', {
            clientX: 40,
            clientY: 60,
        });
        expect(wrapper.find('[data-testid="secondary-mouse-click-action-menu"]').exists()).toBe(true);

        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        await wrapper.vm.$nextTick();
        expect(wrapper.find('[data-testid="secondary-mouse-click-action-menu"]').exists()).toBe(false);

        await wrapper.find('[data-testid="target-box"]').trigger('contextmenu', {
            clientX: 40,
            clientY: 60,
        });
        expect(wrapper.find('[data-testid="secondary-mouse-click-action-menu"]').exists()).toBe(true);

        window.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        await wrapper.vm.$nextTick();
        expect(wrapper.find('[data-testid="secondary-mouse-click-action-menu"]').exists()).toBe(false);
    });
});
