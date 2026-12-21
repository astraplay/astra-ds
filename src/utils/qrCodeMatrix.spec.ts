import { describe, expect, it } from 'vitest';
import {
    computeFormatInfoBits,
    computeVersionInfoBits,
    generateQrCodeMatrix,
} from './qrCodeMatrix';

describe('qrCodeMatrix (ISO/IEC 18004 pure TS)', () => {
    it('computes exact BCH(15,5) format bits and BCH(18,6) version bits', () => {
        // ISO 18004 reference vector: ECC M (00), Mask 5 (101) -> 100000011001110 = 0x40ce
        expect(computeFormatInfoBits(0b101, 0b00)).toBe(0b100000011001110);

        // ISO 18004 Version 7 reference: 000111 110010010100 = 0x07c94
        expect(computeVersionInfoBits(7)).toBe(0x07c94);
    });

    it('generates version 1 matrix with intact finder, separator, timing and dark module patterns', () => {
        const qr = generateQrCodeMatrix('HELLO');
        expect(qr.version).toBe(1);
        expect(qr.size).toBe(21);
        expect(qr.modules).toHaveLength(21);

        // Top-left 7x7 finder outer border is dark, inner white ring, 3x3 center dark
        expect(qr.modules[0]!.slice(0, 7)).toEqual([true, true, true, true, true, true, true]);
        expect(qr.modules[1]!.slice(0, 7)).toEqual([true, false, false, false, false, false, true]);
        expect(qr.modules[3]!.slice(2, 5)).toEqual([true, true, true]);

        // Separator around top-left finder
        expect(qr.modules[7]!.slice(0, 8)).toEqual(Array(8).fill(false));

        // Timing pattern on row 6 (col 8..12)
        expect(qr.modules[6]![8]).toBe(true);
        expect(qr.modules[6]![9]).toBe(false);
        expect(qr.modules[6]![10]).toBe(true);

        // Dark module always at (size - 8, 8)
        expect(qr.modules[qr.size - 8]![8]).toBe(true);
    });

    it('encodes Microsoft Authenticator otpauth URI cleanly into high-version matrix with version blocks when >= 7', () => {
        const otpauthUri =
            'otpauth://totp/AstraPlay%20Backoffice:operador%40astraplay.test?secret=GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ&issuer=AstraPlay%20Backoffice&algorithm=SHA1&digits=6&period=30';

        const qr = generateQrCodeMatrix(otpauthUri);
        expect(qr.version).toBeGreaterThanOrEqual(7);
        expect(qr.version).toBeLessThanOrEqual(10);
        expect(qr.size).toBe(qr.version * 4 + 17);
        expect(qr.modules[qr.size - 8]![8]).toBe(true);

        // Alignment center at bottom-right corner
        const alignCenter = qr.size - 7;
        expect(qr.modules[alignCenter]![alignCenter]).toBe(true);
    });
});
