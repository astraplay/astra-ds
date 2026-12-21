import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { Layers } from 'lucide-vue-next';
import AstraPageHeader from './AstraPageHeader.vue';

describe('AstraPageHeader', () => {
    it('renders dual responsive header, breadcrumbs, badges and actions slots', async () => {
        const wrapper = mount(AstraPageHeader, {
            props: {
                title: 'Tenants & Operações',
                subtitle: 'Gerencie clientes B2B e acessos.',
                backHref: '/dashboard',
                icon: Layers,
                breadcrumbs: [
                    { label: 'Início', href: '/' },
                    { label: 'Tenants' },
                ],
            },
            slots: {
                badges: '<span>Ativo</span>',
                actions: '<span>Novo Tenant</span>',
                'actions-mobile': '<span>Mais</span>',
            },
        });

        expect(wrapper.attributes('data-astra-card')).toBe('true');
        expect(wrapper.text()).toContain('Tenants & Operações');
        expect(wrapper.text()).toContain('Gerencie clientes B2B e acessos.');
        expect(wrapper.text()).toContain('Ativo');
        expect(wrapper.text()).toContain('Novo Tenant');
        expect(wrapper.text()).toContain('Mais');

        await wrapper.find('a[href="/"]').trigger('click');
        expect(wrapper.emitted('navigate')?.[0]).toEqual(['/']);
    });

    it('falls back to $router.push when no @navigate listener is provided', async () => {
        const pushMock = vi.fn();
        const wrapper = mount(AstraPageHeader, {
            props: {
                title: 'Integração Google OAuth2',
                breadcrumbs: [
                    { label: 'Integrações', to: '/integracoes' },
                    { label: 'Google OAuth2' },
                ],
            },
            global: {
                mocks: {
                    $router: { push: pushMock },
                },
            },
        });

        await wrapper.find('a[href="/integracoes"]').trigger('click');
        expect(wrapper.emitted('navigate')?.[0]).toEqual(['/integracoes']);
        expect(pushMock).toHaveBeenCalledWith('/integracoes');
    });

    it('does not double-navigate when @navigate listener is provided', async () => {
        const pushMock = vi.fn();
        const onNavigate = vi.fn();
        const wrapper = mount(AstraPageHeader, {
            props: {
                title: 'Integração Google OAuth2',
                breadcrumbs: [
                    { label: 'Integrações', to: '/integracoes' },
                    { label: 'Google OAuth2' },
                ],
                onNavigate,
            },
            global: {
                mocks: {
                    $router: { push: pushMock },
                },
            },
        });

        await wrapper.find('a[href="/integracoes"]').trigger('click');
        expect(onNavigate).toHaveBeenCalledWith('/integracoes');
        expect(pushMock).not.toHaveBeenCalled();
    });
});
