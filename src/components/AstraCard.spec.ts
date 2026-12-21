import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { CardVariant } from '../enums/CardEnum';
import AstraCard from './AstraCard.vue';

describe('AstraCard', () => {
    it('renders header, body, and footer slots with liquid glass default classes', () => {
        const wrapper = mount(AstraCard, {
            slots: {
                header: 'Título',
                default: 'Conteúdo',
                footer: 'Rodapé',
            },
        });

        expect(wrapper.text()).toContain('Título');
        expect(wrapper.text()).toContain('Conteúdo');
        expect(wrapper.text()).toContain('Rodapé');
        expect(wrapper.classes()).toContain('glass-card');
        expect(wrapper.classes()).toContain('astra-liquid-glass');

        const hero = mount(AstraCard, {
            props: { variant: CardVariant.HERO, hoverable: true },
            slots: { default: 'Hero' },
        });
        expect(hero.classes()).toContain('rounded-3xl');
        expect(hero.classes()).toContain('cursor-pointer');

        const muted = mount(AstraCard, {
            props: { variant: CardVariant.MUTED },
            slots: { default: 'Neutro' },
        });
        expect(muted.classes()).toContain('border');
    });
});
