import { describe, expect, it } from 'vitest';
import { sanitizeSafeUrl } from './urlSecurity';

describe('sanitizeSafeUrl', () => {
    it('allows safe https, http, mailto, tel, and single-slash relative URLs', () => {
        expect(sanitizeSafeUrl('https://astraplay.test/regulamento.pdf')).toBe('https://astraplay.test/regulamento.pdf');
        expect(sanitizeSafeUrl('http://localhost:8080/doc')).toBe('http://localhost:8080/doc');
        expect(sanitizeSafeUrl('mailto:suporte@astraplay.test')).toBe('mailto:suporte@astraplay.test');
        expect(sanitizeSafeUrl('tel:+5511999990000')).toBe('tel:+5511999990000');
        expect(sanitizeSafeUrl('/acoes/campanha-1')).toBe('/acoes/campanha-1');
    });

    it('blocks javascript:, data:, vbscript:, control-char obfuscation, and protocol-relative URLs', () => {
        expect(sanitizeSafeUrl('javascript:alert(1)')).toBeNull();
        expect(sanitizeSafeUrl('  JaVaScRiPt:alert(1)')).toBeNull();
        expect(sanitizeSafeUrl('java\tscript:alert(1)')).toBeNull();
        expect(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>')).toBeNull();
        expect(sanitizeSafeUrl('vbscript:msgbox(1)')).toBeNull();
        expect(sanitizeSafeUrl('//evil.example.com/phish')).toBeNull();
        expect(sanitizeSafeUrl('   ')).toBeNull();
        expect(sanitizeSafeUrl(null)).toBeNull();
    });

    it('respects allowRelative and allowMailtoTel options', () => {
        expect(sanitizeSafeUrl('/acoes/1', { allowRelative: false })).toBeNull();
        expect(sanitizeSafeUrl('mailto:a@b.com', { allowMailtoTel: false })).toBeNull();
    });
});
