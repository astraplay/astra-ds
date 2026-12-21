import { describe, expect, it } from 'vitest';
import {
    maskCpfDisplay,
    maskEmailAddress,
    maskPersonName,
    maskPhoneDisplay,
} from './piiMask';

describe('piiMask helpers', () => {
    it('masks personal names preserving initials without leaking full name', () => {
        expect(maskPersonName('Ana Paula Ferreira')).toBe('An* Pa*** Fe******');
        expect(maskPersonName('Carlos Eduardo')).toBe('Ca**** Ed*****');
        expect(maskPersonName('Lu A')).toBe('L* *');
        expect(maskPersonName(null)).toBe('—');
    });

    it('masks email local part and domain host while keeping structural shape', () => {
        expect(maskEmailAddress('ana@exemplo.com')).toBe('an***@ex*****.com');
        expect(maskEmailAddress('carlos.eduardo@empresa.com.br')).toBe('ca******@em*****.co***.br');
        expect(maskEmailAddress('a@b.io')).toBe('a***@*.io');
        expect(maskEmailAddress('')).toBeNull();
    });

    it('masks CPF keeping only middle 3 digits in standard LGPD pattern', () => {
        expect(maskCpfDisplay('12345678901')).toBe('***.456.***-**');
        expect(maskCpfDisplay('111.222.333-44')).toBe('***.222.***-**');
        expect(maskCpfDisplay('1234')).toBe('***.***.***-**');
        expect(maskCpfDisplay(null)).toBeNull();
    });

    it('masks Brazilian and international phones keeping only country code and last 4 digits', () => {
        expect(maskPhoneDisplay('+5511999990001')).toBe('+55 (**) *****-0001');
        expect(maskPhoneDisplay('+551133330001')).toBe('+55 (**) ****-0001');
        expect(maskPhoneDisplay('+14155552671')).toBe('+14 ****-2671');
        expect(maskPhoneDisplay(undefined)).toBeNull();
    });
});
