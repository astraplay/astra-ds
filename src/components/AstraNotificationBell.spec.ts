import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraNotificationBell from './AstraNotificationBell.vue';

describe('AstraNotificationBell', () => {
    it('displays unread badge, opens liquid glass popover, and emits select and mark-all-read', async () => {
        const wrapper = mount(AstraNotificationBell, {
            props: {
                notifications: [
                    {
                        id: 'n1',
                        title: 'Revisão SUSEP pendente',
                        description: '2 ações aguardando análise.',
                        time: 'Agora',
                        read: false,
                        to: '/revisoes',
                        variant: 'warning',
                    },
                    {
                        id: 'n2',
                        title: 'Sistema operacional',
                        read: true,
                    },
                ],
            },
        });

        const bellBtn = wrapper.find('button[aria-label="Notificações"]');
        expect(bellBtn.classes()).toContain('overflow-visible');
        expect(bellBtn.classes()).not.toContain('overflow-hidden');
        expect(wrapper.find('[data-testid="notification-badge"]').text()).toBe('1');
        expect(wrapper.find('[data-testid="notification-popover"]').exists()).toBe(false);

        await bellBtn.trigger('click');

        const popover = wrapper.find('[data-testid="notification-popover"]');
        expect(popover.exists()).toBe(true);
        expect(popover.classes()).toContain('glass-modal');
        expect(popover.classes()).not.toContain('astra-liquid-glass-elevated');
        expect(popover.text()).toContain('Revisão SUSEP pendente');

        const markReadBtn = wrapper.findAll('button').find((b) => b.text().includes('Marcar lidas'));
        expect(markReadBtn).toBeDefined();
        await markReadBtn!.trigger('click');
        expect(wrapper.emitted('mark-all-read')).toBeTruthy();

        await wrapper.find('a').trigger('click');
        expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ id: 'n1' });
    });

    it('supports external unreadCount prop, loading state, view-all CTA, and emits open when opened', async () => {
        const wrapper = mount(AstraNotificationBell, {
            props: {
                notifications: [],
                unreadCount: 3,
                loading: true,
                notificationsTo: '/notificacoes',
            },
        });

        expect(wrapper.find('[data-testid="notification-badge"]').text()).toBe('3');
        expect(wrapper.emitted('open')).toBeUndefined();

        await wrapper.find('button[aria-label="Notificações"]').trigger('click');

        expect(wrapper.emitted('open')).toHaveLength(1);
        expect(wrapper.find('[data-testid="notification-popover"]').text()).toContain('Carregando notificações...');

        const viewAllBtn = wrapper.find('[data-testid="notification-view-all-button"]');
        expect(viewAllBtn.exists()).toBe(true);
        await viewAllBtn.trigger('click');
        expect(wrapper.emitted('view-all')).toHaveLength(1);
    });
});
