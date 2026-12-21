import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraFieldError from './AstraFieldError.vue';

describe('AstraFieldError', () => {
    it('renders single string and Laravel 422 array errors', () => {
        const single = mount(AstraFieldError, {
            props: { error: 'Campo obrigatório.' },
        });
        expect(single.text()).toContain('Campo obrigatório.');

        const multi = mount(AstraFieldError, {
            props: {
                fieldName: 'email',
                errors: {
                    email: ['E-mail inválido.', 'Domínio não permitido.'],
                },
            },
        });
        expect(multi.text()).toContain('E-mail inválido.');
        expect(multi.text()).toContain('Domínio não permitido.');
    });
});
