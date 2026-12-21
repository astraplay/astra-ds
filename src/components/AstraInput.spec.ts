import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraInput from './AstraInput.vue';

describe('AstraInput', () => {
    it('renders label, error and emits updates', async () => {
        const wrapper = mount(AstraInput, {
            props: {
                id: 'email',
                label: 'E-mail',
                modelValue: '',
                error: 'Campo obrigatório',
            },
        });

        expect(wrapper.text()).toContain('E-mail');
        expect(wrapper.text()).toContain('Campo obrigatório');

        const input = wrapper.find('input');
        await input.setValue('lucas@astraplay.com');
        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['lucas@astraplay.com']);
    });

    it('centers numeric inputs with tabular-nums and hides native spin buttons by default', () => {
        const wrapper = mount(AstraInput, {
            props: {
                id: 'qty',
                type: 'number',
                modelValue: '5',
            },
        });

        const input = wrapper.find('input');
        const classes = input.classes().join(' ');
        expect(classes).toContain('text-center');
        expect(classes).toContain('tabular-nums');
        expect(classes).toContain('[appearance:textfield]');
        expect(classes).toContain('[&::-webkit-inner-spin-button]:appearance-none');
        expect(classes).toContain('[&::-webkit-outer-spin-button]:appearance-none');

        const leftAligned = mount(AstraInput, {
            props: {
                id: 'qty-left',
                type: 'number',
                align: 'left',
                modelValue: '5',
            },
        });
        expect(leftAligned.find('input').classes()).toContain('text-left');
    });

    it('applies phone, date, datetime, and email masks cleanly', async () => {
        const phoneWrapper = mount(AstraInput, {
            props: { id: 'phone', mask: 'phone', modelValue: '' },
        });
        await phoneWrapper.find('input').setValue('5511999998888');
        expect(phoneWrapper.emitted('update:modelValue')?.[0]).toEqual(['+55 (11) 99999-8888']);
        expect(phoneWrapper.find('input').attributes('type')).toBe('tel');
        expect(phoneWrapper.find('input').attributes('placeholder')).toBe('+55 (11) 99999-8888');
        const phoneInput = phoneWrapper.find('input');
        await phoneInput.setValue('11999998888');
        expect(phoneWrapper.emitted('update:modelValue')?.at(-1)).toEqual(['+55 (11) 99999-8888']);
        await phoneInput.setValue('+55 (11) 99999-8888x');
        expect((phoneInput.element as HTMLInputElement).value).toBe('+55 (11) 99999-8888');

        const focusPhoneWrapper = mount(AstraInput, {
            props: { id: 'focus-phone', mask: 'phone', modelValue: '' },
        });
        const focusInput = focusPhoneWrapper.find('input');
        await focusInput.trigger('focus');
        expect(focusPhoneWrapper.emitted('update:modelValue')?.[0]).toEqual(['+55 ']);
        expect((focusInput.element as HTMLInputElement).value).toBe('+55 ');
        await focusInput.trigger('blur');
        expect(focusPhoneWrapper.emitted('update:modelValue')?.at(-1)).toEqual(['']);

        const dateWrapper = mount(AstraInput, {
            props: { id: 'birth', mask: 'date', modelValue: '' },
        });
        await dateWrapper.find('input').setValue('25051995');
        expect(dateWrapper.emitted('update:modelValue')?.[0]).toEqual(['25/05/1995']);
        expect(dateWrapper.find('input').attributes('maxlength')).toBe('10');

        const emailWrapper = mount(AstraInput, {
            props: { id: 'mail', mask: 'email', modelValue: '' },
        });
        await emailWrapper.find('input').setValue('  Lucas@AstraPlay.TEST ');
        expect(emailWrapper.emitted('update:modelValue')?.[0]).toEqual(['lucas@astraplay.test']);

        const cpfWrapper = mount(AstraInput, {
            props: { id: 'cpf', mask: 'cpf', modelValue: '' },
        });
        await cpfWrapper.find('input').setValue('52998224725');
        expect(cpfWrapper.emitted('update:modelValue')?.[0]).toEqual(['529.982.247-25']);
        expect(cpfWrapper.find('input').attributes('maxlength')).toBe('14');
        expect(cpfWrapper.find('input').attributes('inputmode')).toBe('numeric');
        expect(cpfWrapper.find('input').attributes('placeholder')).toBe('000.000.000-00');

        const currencyWrapper = mount(AstraInput, {
            props: { id: 'amount', mask: 'currency', modelValue: '' },
        });
        await currencyWrapper.find('input').setValue('150000');
        expect(currencyWrapper.emitted('update:modelValue')?.[0]).toEqual(['R$ 1.500,00']);
        expect((currencyWrapper.find('input').element as HTMLInputElement).value).toBe('R$ 1.500,00');
        expect(currencyWrapper.find('input').attributes('inputmode')).toBe('decimal');
        expect(currencyWrapper.find('input').attributes('placeholder')).toBe('R$ 0,00');

        const percentageWrapper = mount(AstraInput, {
            props: { id: 'share', mask: 'percentage', modelValue: '' },
        });
        await percentageWrapper.find('input').setValue('5000');
        expect(percentageWrapper.emitted('update:modelValue')?.[0]).toEqual(['50,00']);
        expect((percentageWrapper.find('input').element as HTMLInputElement).value).toBe('50,00');
        expect(percentageWrapper.find('input').attributes('inputmode')).toBe('decimal');
        expect(percentageWrapper.find('input').attributes('maxlength')).toBe('6');
        expect(percentageWrapper.find('input').attributes('placeholder')).toBe('0,00');
        expect(percentageWrapper.find('[data-testid="astra-input-percentage-suffix"]').text()).toBe('%');
    });

    it('toggles password visibility cleanly when passwordToggle is enabled', async () => {
        const wrapper = mount(AstraInput, {
            props: {
                id: 'secret',
                type: 'password',
                passwordToggle: true,
                modelValue: 'secret1234',
            },
        });

        const input = wrapper.find('input');
        const toggleBtn = wrapper.find('[data-testid="astra-input-password-toggle"]');
        expect(input.attributes('type')).toBe('password');
        expect(toggleBtn.attributes('aria-pressed')).toBe('false');

        await toggleBtn.trigger('click');
        expect(input.attributes('type')).toBe('text');
        expect(toggleBtn.attributes('aria-pressed')).toBe('true');

        await toggleBtn.trigger('click');
        expect(input.attributes('type')).toBe('password');
    });

    it('supports Laravel 422 error arrays, field map, and #error slot', () => {
        const arrayWrapper = mount(AstraInput, {
            props: {
                id: 'email-422',
                name: 'email',
                errors: {
                    email: ['E-mail inválido.', 'Domínio não permitido.'],
                },
            },
        });

        expect(arrayWrapper.text()).toContain('E-mail inválido.');
        expect(arrayWrapper.text()).toContain('Domínio não permitido.');

        const slotWrapper = mount(AstraInput, {
            props: {
                id: 'email-slot',
                name: 'email',
                errors: {
                    email: ['Erro vindo do backend'],
                },
            },
            slots: {
                error: `<template #error="{ error, errors }">
                    <span data-testid="custom-error">{{ error }} ({{ errors.length }})</span>
                </template>`,
            },
        });

        expect(slotWrapper.find('[data-testid="custom-error"]').text()).toBe('Erro vindo do backend (1)');
    });
});
