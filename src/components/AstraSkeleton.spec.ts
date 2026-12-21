import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraSkeleton from './AstraSkeleton.vue';

describe('AstraSkeleton', () => {
    it('renders animated rect skeleton by default', () => {
        const wrapper = mount(AstraSkeleton, {
            props: { width: '120px', height: '24px' },
        });

        const el = wrapper.get('[data-astra-skeleton="true"]');
        expect(el.attributes('aria-hidden')).toBe('true');
        expect(el.attributes('data-shape')).toBe('rect');
        expect(el.classes()).toContain('astra-skeleton-surface');
        expect(el.classes()).toContain('astra-skeleton-animated');
        expect(el.classes()).toContain('rounded-xl');
        expect(el.attributes('style')).toContain('width: 120px');
        expect(el.attributes('style')).toContain('height: 24px');
    });

    it('supports pill, circle and static modes', () => {
        const wrapper = mount(AstraSkeleton, {
            props: {
                shape: 'pill',
                animated: false,
            },
        });

        const el = wrapper.get('[data-astra-skeleton="true"]');
        expect(el.attributes('data-shape')).toBe('pill');
        expect(el.classes()).toContain('rounded-full');
        expect(el.classes()).not.toContain('astra-skeleton-animated');
    });
});
