import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraButton from './AstraButton.vue';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';

describe('AstraButton', () => {
    it('renders default slot content', () => {
        const wrapper = mount(AstraButton, {
            slots: { default: 'Salvar' },
        });

        expect(wrapper.text()).toContain('Salvar');
    });

    it('disables button and shows spinner when loading', () => {
        const wrapper = mount(AstraButton, {
            props: { loading: true, variant: ButtonVariant.DANGER, size: ButtonSize.SM },
            slots: { default: 'Excluir' },
        });

        const btn = wrapper.find('button');
        expect(btn.attributes('disabled')).toBeDefined();
        expect(wrapper.find('svg').exists()).toBe(true);
    });

    it('renders Sparkles icon by default for AI variant when no custom icon is passed', () => {
        const wrapper = mount(AstraButton, {
            props: { variant: ButtonVariant.AI },
            slots: { default: 'Gerar com IA' },
        });

        expect(wrapper.find('svg').exists()).toBe(true);
        expect(wrapper.text()).toContain('Gerar com IA');
    });

    it('preserves caller responsive visibility classes over default inline-flex', () => {
        const wrapper = mount(AstraButton, {
            attrs: { class: 'hidden sm:inline-flex' },
            slots: { default: 'Desktop Only' },
        });

        const classes = wrapper.find('button').classes();
        expect(classes).toContain('hidden');
        expect(classes).toContain('sm:inline-flex');
        expect(classes).not.toContain('inline-flex');
    });

    it('renders ACCENT and always keeps DANGER solid even when subtle is passed', () => {
        const accent = mount(AstraButton, {
            props: { variant: ButtonVariant.ACCENT },
            slots: { default: 'Destaque' },
        });
        expect(accent.find('button').classes()).toContain('bg-brand-600');

        const subtleDanger = mount(AstraButton, {
            props: { variant: ButtonVariant.DANGER, subtle: true },
            slots: { default: 'Excluir' },
        });
        expect(subtleDanger.find('button').classes()).not.toContain('bg-transparent');
        expect(subtleDanger.find('button').classes()).toContain('bg-rose-600');
        expect(subtleDanger.find('button').classes()).toContain('text-white');
    });
});
