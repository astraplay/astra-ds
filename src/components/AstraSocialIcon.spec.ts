import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraSocialIcon, { type AstraSocialNetwork } from './AstraSocialIcon.vue';

describe('AstraSocialIcon', () => {
    const networks: AstraSocialNetwork[] = [
        'instagram',
        'youtube',
        'tiktok',
        'facebook',
        'x',
        'whatsapp_group',
    ];

    it.each(networks)('renders dedicated SVG icon for %s', (network) => {
        const wrapper = mount(AstraSocialIcon, {
            props: { network },
        });

        const svg = wrapper.find(`svg[data-social-icon="${network}"]`);
        expect(svg.exists()).toBe(true);
        expect(svg.attributes('aria-hidden')).toBe('true');
    });
});
