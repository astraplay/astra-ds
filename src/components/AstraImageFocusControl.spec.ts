import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraImageFocusControl from './AstraImageFocusControl.vue';

describe('AstraImageFocusControl', () => {
    it('renders focal canvas, zoom controls and emits alignment, zoom in/out and reset events', async () => {
        const wrapper = mount(AstraImageFocusControl, {
            props: {
                imageUrl: 'https://cdn.example.com/hero.jpg',
                focusX: 50,
                focusY: 50,
                zoom: 100,
                badgeText: 'Destaque',
                titleText: 'Campanha Especial',
            },
        });

        const previewImage = wrapper.get('[data-testid="focus-preview-image"]');
        expect(previewImage.attributes('style')).toContain('object-position: 50% 50%');
        expect(previewImage.attributes('style')).toContain('transform: scale(1)');

        // Top-left preset
        await wrapper.get('[data-testid="focus-preset-top-left"]').trigger('click');
        expect(wrapper.emitted('update:focusX')?.[0]).toEqual([15]);
        expect(wrapper.emitted('update:focusY')?.[0]).toEqual([15]);

        // Zoom In (+10)
        await wrapper.get('[data-testid="focus-zoom-in"]').trigger('click');
        expect(wrapper.emitted('update:zoom')?.[0]).toEqual([110]);

        // Zoom Out (-10)
        await wrapper.get('[data-testid="focus-zoom-out"]').trigger('click');
        expect(wrapper.emitted('update:zoom')?.[1]).toEqual([90]);

        // Center focus button
        await wrapper.get('[data-testid="focus-center-button"]').trigger('click');
        expect(wrapper.emitted('update:focusX')?.[1]).toEqual([50]);
        expect(wrapper.emitted('update:focusY')?.[1]).toEqual([50]);

        // Reset button when customized
        await wrapper.setProps({ focusX: 25, focusY: 75, zoom: 160 });
        const customizedImg = wrapper.get('[data-testid="focus-preview-image"]');
        expect(customizedImg.attributes('style')).toContain('object-position: 25% 75%');
        expect(customizedImg.attributes('style')).toContain('transform: scale(1.6)');

        await wrapper.get('[data-testid="focus-reset-all-button"]').trigger('click');
        expect(wrapper.emitted('reset')).toHaveLength(1);
        expect(wrapper.emitted('update:zoom')?.[2]).toEqual([100]);
    });

    it('updates focus coordinates interactively on pointer click over canvas', async () => {
        const wrapper = mount(AstraImageFocusControl, {
            props: {
                imageUrl: 'https://cdn.example.com/hero.jpg',
                focusX: 50,
                focusY: 50,
                zoom: 100,
            },
        });

        const canvas = wrapper.get('[data-testid="focus-canvas"]');
        canvas.element.getBoundingClientRect = () => ({
            left: 0,
            top: 0,
            width: 400,
            height: 200,
            right: 400,
            bottom: 200,
            x: 0,
            y: 0,
            toJSON: () => ({}),
        });

        await canvas.trigger('pointerdown', {
            clientX: 100,
            clientY: 150,
            pointerId: 1,
        });

        expect(wrapper.emitted('update:focusX')?.[0]).toEqual([25]);
        expect(wrapper.emitted('update:focusY')?.[0]).toEqual([75]);
        expect(wrapper.get('[data-testid="focus-canvas"]').text().trim()).toBe('');
    });
});
