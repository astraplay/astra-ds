import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraAlert from './AstraAlert.vue';

describe('AstraAlert', () => {
    it('renders danger alert with title and message', () => {
        const wrapper = mount(AstraAlert, {
            props: {
                variant: 'danger',
                title: 'Erro de autenticação',
                message: 'Credenciais inválidas.',
            },
        });

        expect(wrapper.attributes('role')).toBe('alert');
        expect(wrapper.attributes('data-astra-alert')).toBe('true');
        expect(wrapper.attributes('data-variant')).toBe('danger');
        expect(wrapper.text()).toContain('Erro de autenticação');
        expect(wrapper.text()).toContain('Credenciais inválidas.');
    });

    it('exposes variant data attributes for scoped website theme overrides across success, info, and primary', () => {
        const successWrapper = mount(AstraAlert, {
            props: {
                variant: 'success',
                title: 'Pagamento PIX confirmado',
            },
        });
        expect(successWrapper.attributes('data-astra-alert')).toBe('true');
        expect(successWrapper.attributes('data-variant')).toBe('success');
        expect(successWrapper.classes()).toContain('bg-emerald-50');

        const primaryWrapper = mount(AstraAlert, {
            props: {
                variant: 'primary',
                message: 'Destaque do tema.',
            },
        });
        expect(primaryWrapper.attributes('data-astra-alert')).toBe('true');
        expect(primaryWrapper.attributes('data-variant')).toBe('primary');
    });
});
