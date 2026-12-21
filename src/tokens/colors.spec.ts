import { describe, expect, it } from 'vitest';
import { ColorTokens, FlexokiPalette } from './colors';

describe('FlexokiPalette and ColorTokens', () => {
    it('defines official Flexoki Paper light base and Black dark base surfaces', () => {
        expect(FlexokiPalette.base.paper).toBe('#FFFCF0');
        expect(FlexokiPalette.base[50]).toBe('#F2F0E5');
        expect(FlexokiPalette.base[100]).toBe('#E6E4D9');
        expect(FlexokiPalette.base[150]).toBe('#DAD8CE');
        expect(FlexokiPalette.base[200]).toBe('#CECDC3');
        expect(FlexokiPalette.base[950]).toBe('#1C1B1A');
        expect(FlexokiPalette.base.black).toBe('#100F0F');

        expect(FlexokiPalette.modes.light.bg).toBe('#FFFCF0');
        expect(FlexokiPalette.modes.light.tx).toBe('#100F0F');
        expect(FlexokiPalette.modes.dark.bg).toBe('#100F0F');
        expect(FlexokiPalette.modes.dark.bg2).toBe('#1C1B1A');
        expect(FlexokiPalette.modes.dark.tx).toBe('#CECDC3');
    });

    it('defines Flexoki semantic light (600) and dark (400) hues for Red, Orange, Green, and Blue', () => {
        expect(FlexokiPalette.red[600]).toBe('#AF3029');
        expect(FlexokiPalette.red[400]).toBe('#D14D41');
        expect(FlexokiPalette.orange[600]).toBe('#BC5215');
        expect(FlexokiPalette.orange[400]).toBe('#DA702C');
        expect(FlexokiPalette.green[600]).toBe('#66800B');
        expect(FlexokiPalette.green[400]).toBe('#879A39');
        expect(FlexokiPalette.blue[600]).toBe('#205EA6');
        expect(FlexokiPalette.blue[400]).toBe('#4385BE');

        expect(ColorTokens.semanticRoles.accent).toEqual({ light: '#BC5215', dark: '#DA702C' });
        expect(ColorTokens.semanticRoles.danger).toEqual({ light: '#AF3029', dark: '#D14D41' });
        expect(ColorTokens.semanticRoles.success).toEqual({ light: '#66800B', dark: '#879A39' });
        expect(ColorTokens.semanticRoles.info).toEqual({ light: '#205EA6', dark: '#4385BE' });
    });
});
