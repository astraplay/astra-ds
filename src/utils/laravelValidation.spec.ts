import { describe, expect, it } from 'vitest';
import {
    extractLaravelValidation,
    getLaravelFieldError,
    getLaravelFieldErrors,
    isLaravelValidationResponse,
    normalizeFieldErrors,
} from './laravelValidation';

describe('laravelValidation', () => {
    it('normalizes direct string and array errors', () => {
        expect(normalizeFieldErrors('  Campo obrigatório  ')).toEqual(['Campo obrigatório']);
        expect(normalizeFieldErrors(['Erro 1', '  ', 'Erro 2'])).toEqual(['Erro 1', 'Erro 2']);
        expect(normalizeFieldErrors(null, ['Erro via prop errors'])).toEqual(['Erro via prop errors']);
    });

    it('resolves Laravel 422 error map by field name', () => {
        const errorsMap = {
            email: ['O e-mail informado é inválido.', 'Use um domínio válido.'],
            password: 'Senha muito curta.',
        };

        expect(normalizeFieldErrors(undefined, errorsMap, 'email')).toEqual([
            'O e-mail informado é inválido.',
            'Use um domínio válido.',
        ]);
        expect(normalizeFieldErrors(undefined, errorsMap, 'password')).toEqual(['Senha muito curta.']);
        expect(normalizeFieldErrors(undefined, errorsMap, 'missing')).toEqual([]);
    });

    it('detects and extracts Axios 422 payloads cleanly', () => {
        const axios422 = {
            response: {
                status: 422,
                data: {
                    message: 'Os dados informados são inválidos.',
                    errors: {
                        email: ['E-mail já cadastrado.'],
                        phone: 'Telefone inválido.',
                    },
                },
            },
        };

        expect(isLaravelValidationResponse(axios422)).toBe(true);
        expect(extractLaravelValidation(axios422)).toEqual({
            message: 'Os dados informados são inválidos.',
            errors: {
                email: ['E-mail já cadastrado.'],
                phone: ['Telefone inválido.'],
            },
        });
        expect(getLaravelFieldError(axios422.response.data.errors, 'email')).toBe('E-mail já cadastrado.');
        expect(getLaravelFieldErrors(axios422.response.data.errors, 'phone')).toEqual(['Telefone inválido.']);
    });

    it('ignores non-422 errors safely', () => {
        expect(isLaravelValidationResponse({ response: { status: 500, data: {} } })).toBe(false);
        expect(extractLaravelValidation(new Error('Network error'), 'Falha de rede')).toEqual({
            message: 'Falha de rede',
            errors: {},
        });
    });
});
