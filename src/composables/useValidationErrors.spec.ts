import { describe, expect, it } from 'vitest';
import { useValidationErrors } from './useValidationErrors';

describe('useValidationErrors', () => {
    it('captures Laravel 422 validation errors and clears fields cleanly', () => {
        const validation = useValidationErrors();
        expect(validation.hasErrors.value).toBe(false);

        const handled = validation.setFromResponse({
            response: {
                status: 422,
                data: {
                    message: 'Dados inválidos.',
                    errors: {
                        email: ['Informe um e-mail válido.'],
                        password: ['Senha obrigatória.'],
                    },
                },
            },
        });

        expect(handled).toBe(true);
        expect(validation.hasErrors.value).toBe(true);
        expect(validation.message.value).toBe('Dados inválidos.');
        expect(validation.getError('email')).toBe('Informe um e-mail válido.');
        expect(validation.getErrors('password')).toEqual(['Senha obrigatória.']);

        validation.clearField('email');
        expect(validation.hasError('email')).toBe(false);
        expect(validation.hasError('password')).toBe(true);

        validation.clearAll();
        expect(validation.hasErrors.value).toBe(false);
        expect(validation.message.value).toBe('');
    });
});
