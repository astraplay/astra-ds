import { describe, it, expect } from 'vitest';
import {
    applyAstraInputMask,
    formatBasisPointsToPercentageInput,
    formatBrazilianCurrencyInput,
    formatBrazilianDate,
    formatBrazilianDateTime,
    formatBrazilianPercentageInput,
    formatCentsToCurrencyInput,
    formatCpfInput,
    formatInternationalPhone,
    formatIsoToBrazilianDate,
    formatIsoToBrazilianDateTime,
    isValidBrazilianDate,
    isValidBrazilianDateTime,
    isValidCpfInput,
    isValidEmailInput,
    isValidInternationalPhone,
    normalizeCpfDigits,
    normalizeEmailInput,
    normalizeInternationalPhoneToE164,
    parseBrazilianDateToIso,
    parseCurrencyInputToCents,
    parsePercentageInputToBasisPoints,
    validateBrazilianDateInput,
    validateBrazilianDateTimeInput,
    validateCpfInput,
    validateCurrencyInput,
    validateEmailInput,
    validateInternationalPhoneInput,
    validatePercentageInput,
} from './inputMasks';

describe('inputMasks', () => {
    it('normalizes and validates emails according to environment strictness', () => {
        expect(normalizeEmailInput('  Test.User@AstraPlay.TEST  ')).toBe('test.user@astraplay.test');
        expect(isValidEmailInput('qa@astraplay.test', { allowDevDomains: true })).toBe(true);
        expect(isValidEmailInput('qa@astraplay.test', { allowDevDomains: false })).toBe(false);
        expect(isValidEmailInput('user@example.com', { allowDevDomains: false })).toBe(false);
        expect(isValidEmailInput('lucas@empresa.com.br', { allowDevDomains: false })).toBe(true);
        expect(validateEmailInput('qa@astraplay.test', { allowDevDomains: false })).toContain('produção');
        expect(validateEmailInput('invalido@', { allowDevDomains: true })).toBeTruthy();
    });

    it('formats and validates international phones in E.164', () => {
        expect(formatInternationalPhone('5511999998888')).toBe('+55 (11) 99999-8888');
        expect(formatInternationalPhone('11999998888')).toBe('+55 (11) 99999-8888');
        expect(formatInternationalPhone('(11) 98888-7766')).toBe('+55 (11) 98888-7766');
        expect(formatInternationalPhone('+55 11 988887777')).toBe('+55 (11) 98888-7777');
        expect(formatInternationalPhone('+14155552671')).toBe('+1 (415) 555-2671');
        expect(formatInternationalPhone('+351912345678')).toBe('+351 912 345 678');

        expect(normalizeInternationalPhoneToE164('+55 (11) 99999-8888')).toBe('+5511999998888');
        expect(normalizeInternationalPhoneToE164('+55 ')).toBe('');
        expect(normalizeInternationalPhoneToE164('11999998888')).toBe('11999998888');

        expect(isValidInternationalPhone('+55 (11) 99999-8888')).toBe(true);
        expect(isValidInternationalPhone('+14155552671')).toBe(true);
        expect(isValidInternationalPhone('11999998888')).toBe(false);
        expect(isValidInternationalPhone('+55 (11) *****8888')).toBe(false);
        expect(isValidInternationalPhone('+550000000000')).toBe(false);
        expect(validateInternationalPhoneInput('+55 ')).toBeUndefined();
        expect(validateInternationalPhoneInput('+55 ', { required: true })).toContain('padrão internacional');
        expect(validateInternationalPhoneInput('11999998888')).toContain('padrão internacional');
    });

    it('formats, converts, and validates Brazilian dates and datetimes', () => {
        expect(formatBrazilianDate('25051995')).toBe('25/05/1995');
        expect(isValidBrazilianDate('29/02/2024')).toBe(true);
        expect(isValidBrazilianDate('31/02/2026')).toBe(false);
        expect(parseBrazilianDateToIso('25/05/1995')).toBe('1995-05-25');
        expect(parseBrazilianDateToIso('31/02/2026')).toBeNull();
        expect(formatIsoToBrazilianDate('1995-05-25')).toBe('25/05/1995');
        expect(validateBrazilianDateInput('31/02/2026')).toContain('DD/MM/AAAA');

        expect(formatBrazilianDateTime('201220261930')).toBe('20/12/2026 19:30');
        expect(isValidBrazilianDateTime('20/12/2026 19:30')).toBe(true);
        expect(isValidBrazilianDateTime('20/12/2026 25:30')).toBe(false);
        expect(formatIsoToBrazilianDateTime('2026-12-20T19:30')).toBe('20/12/2026 19:30');
        expect(validateBrazilianDateTimeInput('20/12/2026 25:30')).toContain('DD/MM/AAAA HH:MM');

        expect(applyAstraInputMask('5511999998888', 'phone')).toBe('+55 (11) 99999-8888');
        expect(applyAstraInputMask('10051995', 'date')).toBe('10/05/1995');
        expect(applyAstraInputMask('52998224725', 'cpf')).toBe('529.982.247-25');
    });

    it('formats, normalizes, and validates Brazilian CPF', () => {
        expect(formatCpfInput('529')).toBe('529');
        expect(formatCpfInput('529982')).toBe('529.982');
        expect(formatCpfInput('52998224725')).toBe('529.982.247-25');
        expect(normalizeCpfDigits('529.982.247-25')).toBe('52998224725');
        expect(isValidCpfInput('529.982.247-25')).toBe(true);
        expect(isValidCpfInput('111.111.111-11')).toBe(false);
        expect(isValidCpfInput('529.982.247-00')).toBe(false);
        expect(validateCpfInput('')).toBeUndefined();
        expect(validateCpfInput('', { required: true })).toContain('000.000.000-00');
        expect(validateCpfInput('529.982.247-00')).toContain('CPF válido');
    });

    it('formats, parses, and validates Brazilian BRL currency inputs', () => {
        expect(formatBrazilianCurrencyInput('')).toBe('');
        expect(formatBrazilianCurrencyInput('0')).toBe('R$ 0,00');
        expect(formatBrazilianCurrencyInput('R$ 0,0')).toBe('');
        expect(formatBrazilianCurrencyInput('5')).toBe('R$ 0,05');
        expect(formatBrazilianCurrencyInput('50')).toBe('R$ 0,50');
        expect(formatBrazilianCurrencyInput('150000')).toBe('R$ 1.500,00');
        expect(formatBrazilianCurrencyInput('R$ 1.500,005')).toBe('R$ 15.000,05');
        expect(applyAstraInputMask('123456', 'currency')).toBe('R$ 1.234,56');

        expect(formatCentsToCurrencyInput(0)).toBe('R$ 0,00');
        expect(formatCentsToCurrencyInput(50)).toBe('R$ 0,50');
        expect(formatCentsToCurrencyInput(150000)).toBe('R$ 1.500,00');
        expect(formatCentsToCurrencyInput(null)).toBe('');

        expect(parseCurrencyInputToCents('R$ 1.500,00')).toBe(150000);
        expect(parseCurrencyInputToCents('0,50')).toBe(50);
        expect(parseCurrencyInputToCents('R$ 0,00')).toBe(0);
        expect(parseCurrencyInputToCents('')).toBeNull();

        expect(validateCurrencyInput('')).toBeUndefined();
        expect(validateCurrencyInput('', { required: true })).toContain('valor monetário');
        expect(validateCurrencyInput('R$ 0,50', { minCents: 100 })).toContain('R$ 1,00');
        expect(validateCurrencyInput('R$ 1.500,00', { maxCents: 100000 })).toContain('R$ 1.000,00');
        expect(validateCurrencyInput('R$ 500,00', { minCents: 100, maxCents: 100000 })).toBeUndefined();
    });

    it('formats, parses, and validates Brazilian percentage inputs cleanly', () => {
        expect(formatBasisPointsToPercentageInput(5000)).toBe('50,00');
        expect(formatBasisPointsToPercentageInput(0)).toBe('0,00');
        expect(formatBasisPointsToPercentageInput(12500)).toBe('100,00');
        expect(formatBasisPointsToPercentageInput(null)).toBe('');

        expect(formatBrazilianPercentageInput('5000')).toBe('50,00');
        expect(formatBrazilianPercentageInput('60,00')).toBe('60,00');
        expect(formatBrazilianPercentageInput('5')).toBe('0,05');
        expect(formatBrazilianPercentageInput('0')).toBe('0,00');
        expect(formatBrazilianPercentageInput('15000')).toBe('100,00');
        expect(formatBrazilianPercentageInput('')).toBe('');

        expect(parsePercentageInputToBasisPoints('50,00')).toBe(5000);
        expect(parsePercentageInputToBasisPoints('19,99 %')).toBe(1999);
        expect(parsePercentageInputToBasisPoints('100.00')).toBe(10000);
        expect(parsePercentageInputToBasisPoints('0,00')).toBe(0);
        expect(parsePercentageInputToBasisPoints('')).toBeNull();

        expect(validatePercentageInput('')).toBeUndefined();
        expect(validatePercentageInput('', { required: true })).toContain('percentual válido');
        expect(validatePercentageInput('4,00', { minBasisPoints: 500 })).toContain('5,00%');
        expect(validatePercentageInput('95,00', { maxBasisPoints: 9300 })).toContain('93,00%');
        expect(validatePercentageInput('50,00', { minBasisPoints: 0, maxBasisPoints: 9300 })).toBeUndefined();
    });
});
