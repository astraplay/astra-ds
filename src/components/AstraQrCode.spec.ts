import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraQrCode from './AstraQrCode.vue';

describe('AstraQrCode', () => {
    it('renders crisp SVG QR code with white quiet zone background and accessible role', () => {
        const uri =
            'otpauth://totp/AstraPlay%20Manager:admin%40astraplay.test?secret=GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ&issuer=AstraPlay%20Manager&algorithm=SHA1&digits=6&period=30';

        const wrapper = mount(AstraQrCode, {
            props: {
                value: uri,
                size: 220,
            },
        });

        const svg = wrapper.find('[data-astra-qrcode="true"]');
        expect(svg.exists()).toBe(true);
        expect(svg.attributes('role')).toBe('img');
        expect(svg.attributes('width')).toBe('220');
        expect(svg.attributes('height')).toBe('220');

        const path = svg.find('path');
        expect(path.exists()).toBe(true);
        expect(path.attributes('d')).toContain('M4 4h1v1h-1z');
    });
});
