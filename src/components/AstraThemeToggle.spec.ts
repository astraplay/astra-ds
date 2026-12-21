import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraThemeToggle from './AstraThemeToggle.vue';
import { useTheme } from '../composables/useTheme';

describe('AstraThemeToggle', () => {
    beforeEach(() => {
        window.localStorage.clear();
        useTheme().setTheme('light');
    });

    it('toggles between light and dark theme on click in default mode', async () => {
        const wrapper = mount(AstraThemeToggle);
        await wrapper.find('button').trigger('click');

        expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    it('opens theme selector menu in menu mode', async () => {
        const wrapper = mount(AstraThemeToggle, {
            props: { mode: 'menu' },
        });

        await wrapper.find('button').trigger('click');
        const menu = wrapper.find('[data-testid="theme-menu"]');
        expect(menu.exists()).toBe(true);
        expect(menu.classes()).toContain('glass-modal');
        expect(menu.text()).toContain('Modo Claro');
        expect(menu.text()).toContain('Modo Escuro');
        expect(menu.text()).toContain('Tema do Sistema');
    });
});
