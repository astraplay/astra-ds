import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraAuthShell from './AstraAuthShell.vue';

describe('AstraAuthShell', () => {
    it('renders centered liquid glass card, title, subtitle and theme toggle', () => {
        const wrapper = mount(AstraAuthShell, {
            props: {
                title: 'Entrar no Backoffice',
                subtitle: 'Acesso operacional AstraPlay',
            },
            slots: {
                default: '<form>Formulário</form>',
                footer: '<span>Rodapé auth</span>',
            },
        });

        expect(wrapper.classes()).toContain('astra-liquid-canvas');
        expect(wrapper.text()).toContain('Entrar no Backoffice');
        expect(wrapper.text()).toContain('Acesso operacional AstraPlay');
        expect(wrapper.text()).toContain('Formulário');
        expect(wrapper.text()).toContain('Rodapé auth');
        expect(wrapper.find('button[aria-label="Alternar tema de cores"]').exists()).toBe(true);
        expect(wrapper.find('[data-testid="auth-shell-aside"]').exists()).toBe(false);
    });

    it('renders split architectural layout when aside slot is provided', () => {
        const wrapper = mount(AstraAuthShell, {
            props: {
                title: 'AstraPlay Backoffice',
                subtitle: 'Operação B2B',
            },
            slots: {
                aside: '<div>Painel editorial</div>',
                logo: '<span>AB</span>',
                default: '<form>Entrar</form>',
            },
        });

        const aside = wrapper.find('[data-testid="auth-shell-aside"]');
        expect(aside.exists()).toBe(true);
        expect(aside.text()).toContain('Painel editorial');
        expect(wrapper.html()).toContain('max-w-5xl');
    });
});
