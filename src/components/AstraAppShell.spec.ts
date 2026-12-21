import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { Crown, LayoutDashboard, Users } from 'lucide-vue-next';
import AstraAppShell from './AstraAppShell.vue';

describe('AstraAppShell', () => {
    it('renders quiz-dev liquid glass mini-sidebar, sticky top utility header, and emits navigation/logout', async () => {
        const wrapper = mount(AstraAppShell, {
            props: {
                portalTitle: 'AstraPlay',
                portalSubtitle: 'Backoffice',
                activeKey: 'dashboard',
                userName: 'Lucas',
                userEmail: 'lucas@astraplay.test',
                userBadge: 'Owner',
                navItems: [
                    { key: 'dashboard', label: 'Dashboard', to: '/', icon: LayoutDashboard },
                    { key: 'collaborators', label: 'Colaboradores', to: '/colaboradores', icon: Users, badge: 3 },
                ],
                notifications: [
                    { id: 'n1', title: 'Alerta', read: false },
                ],
            },
            slots: {
                'top-banner': '<div>Banner Suporte</div>',
                'header-left': '<div>Seletor</div>',
                'header-center': '<div>Busca Global</div>',
                'header-actions': '<div>Ação Rápida</div>',
                inspector: '<div>Painel Direito</div>',
                default: '<div>Conteúdo Principal</div>',
            },
        });

        expect(wrapper.classes()).toContain('astra-liquid-canvas');
        const desktopSidebar = wrapper.find('[data-testid="desktop-sidebar"]');
        expect(desktopSidebar.classes()).toContain('glass-surface');
        expect(desktopSidebar.classes()).toContain('astra-liquid-glass-elevated');
        expect(desktopSidebar.classes()).toContain('w-[56px]');
        expect(desktopSidebar.classes()).toContain('inset-y-0');

        const topHeader = wrapper.find('[data-testid="top-utility-header"]');
        expect(topHeader.classes()).toContain('glass-surface');
        expect(topHeader.classes()).toContain('w-full');

        const routeContainer = wrapper.find('[data-testid="shell-route-container"]');
        expect(routeContainer.classes()).toContain('w-full');
        expect(routeContainer.classes()).toContain('px-[2%]');
        expect(routeContainer.classes()).not.toContain('max-w-[1480px]');

        expect(wrapper.text()).toContain('Banner Suporte');
        expect(wrapper.text()).toContain('Seletor');
        expect(wrapper.text()).toContain('Busca Global');
        expect(wrapper.text()).toContain('Ação Rápida');
        expect(wrapper.text()).toContain('Painel Direito');
        expect(wrapper.text()).toContain('Conteúdo Principal');
        expect(wrapper.text()).toContain('Lucas');
        expect(wrapper.text()).toContain('Owner');

        await wrapper.find('a[href="/colaboradores"]').trigger('click');
        expect(wrapper.emitted('navigate')?.[0]).toEqual(['/colaboradores']);

        const logoutBtn = wrapper.findAll('button').find((b) => b.text().includes('Sair'));
        expect(logoutBtn).toBeDefined();
        await logoutBtn!.trigger('click');
        expect(wrapper.emitted('logout')).toBeTruthy();
    });

    it('stretches route container to full viewport height when fullHeight is enabled', () => {
        const wrapper = mount(AstraAppShell, {
            props: {
                portalTitle: 'AstraPlay',
                fullHeight: true,
            },
            slots: {
                default: '<div>Workspace Full-Height</div>',
            },
        });

        expect(wrapper.classes()).toContain('lg:h-screen');
        const routeContainer = wrapper.find('[data-testid="shell-route-container"]');
        expect(routeContainer.classes()).toContain('flex-1');
        expect(routeContainer.classes()).toContain('min-h-0');
        expect(routeContainer.classes()).toContain('flex-col');
    });

    it('renders userBadgeIcon instead of text role label in header when userBadgeIcon is provided', () => {
        const wrapper = mount(AstraAppShell, {
            props: {
                portalTitle: 'AstraPlay',
                userName: 'Lucas',
                userBadge: 'Proprietário',
                userBadgeIcon: Crown,
                userBadgeIconClass: 'text-amber-600',
            },
            slots: {
                default: '<div>Conteúdo</div>',
            },
        });

        const topHeader = wrapper.find('[data-testid="top-utility-header"]');
        const roleIcon = topHeader.find('[data-testid="user-role-icon"]');
        expect(roleIcon.exists()).toBe(true);
        expect(roleIcon.attributes('title')).toBe('Proprietário');
        expect(roleIcon.attributes('aria-label')).toBe('Proprietário');
        expect(roleIcon.classes()).toContain('text-amber-600');
        expect(roleIcon.find('svg').exists()).toBe(true);
        expect(topHeader.text()).toContain('Lucas');
        expect(topHeader.text()).not.toContain('Proprietário');
    });

    it('emits navigate to userProfileTo from header profile trigger and omits sidebar footer controls', async () => {
        const wrapper = mount(AstraAppShell, {
            props: {
                portalTitle: 'AstraPlay',
                userName: 'Lucas',
                userEmail: 'lucas@astraplay.test',
                userProfileTo: '/perfil',
            },
            slots: {
                default: '<div>Conteúdo</div>',
            },
        });

        await wrapper.find('[data-testid="user-profile-trigger"]').trigger('click');

        expect(wrapper.find('[data-testid="sidebar-user-profile-button"]').exists()).toBe(false);
        expect(wrapper.find('[data-testid="desktop-sidebar"] [aria-label="Tema da interface"]').exists()).toBe(false);
        expect(wrapper.emitted('navigate')).toEqual([['/perfil']]);
    });
});
