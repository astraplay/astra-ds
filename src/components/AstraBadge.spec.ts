import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraBadge from './AstraBadge.vue';
import { BadgeVariant } from '../enums/BadgeEnum';

describe('AstraBadge', () => {
    it('renders badge label, success styling and AI variant', () => {
        const wrapper = mount(AstraBadge, {
            props: { variant: BadgeVariant.SUCCESS, dot: true },
            slots: { default: 'Ativo' },
        });

        expect(wrapper.text()).toContain('Ativo');
        expect(wrapper.classes()).toContain('bg-emerald-50');

        const aiWrapper = mount(AstraBadge, {
            props: { variant: BadgeVariant.AI },
            slots: { default: 'IA' },
        });
        expect(aiWrapper.classes()).toContain('bg-brand-50');
    });
});
