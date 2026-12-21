import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraSecurityCodeInput from './AstraSecurityCodeInput.vue';

function createPasteEvent(text: string): ClipboardEvent {
    const event = new Event('paste', { bubbles: true, cancelable: true }) as ClipboardEvent;
    Object.defineProperty(event, 'clipboardData', {
        value: {
            getData: () => text,
        },
    });
    return event;
}

describe('AstraSecurityCodeInput', () => {
    it('renders 8 separated slots and supports full-code paste as well as individual slot paste', async () => {
        const wrapper = mount(AstraSecurityCodeInput, {
            props: {
                label: 'Passkey de verificação',
                modelValue: '',
            },
        });

        const slots = wrapper.findAll('[data-astra-security-slot="true"]');
        expect(slots).toHaveLength(8);

        // Full code paste into first slot distributes across all 8 fields and emits XXXX-XXXX
        await slots[0]!.element.dispatchEvent(createPasteEvent('a7k9-m2p4'));
        await wrapper.vm.$nextTick();

        expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['A7K9-M2P4']);
        expect(wrapper.emitted('complete')?.at(-1)).toEqual(['A7K9-M2P4']);

        // Individual single-char paste into slot 4 replaces only that slot
        await slots[4]!.element.dispatchEvent(createPasteEvent('x'));
        await wrapper.vm.$nextTick();

        expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['A7K9-X2P4']);

        // Partial multi-char paste starting from slot 5 overwrites remaining tail slots
        await slots[5]!.element.dispatchEvent(createPasteEvent('9z8'));
        await wrapper.vm.$nextTick();

        expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['A7K9-X9Z8']);
    });

    it('supports numericOnly 6-digit mode for TOTP authenticators without emitting hyphen', async () => {
        const wrapper = mount(AstraSecurityCodeInput, {
            props: {
                label: 'Código do autenticador',
                length: 6,
                groupSize: 3,
                numericOnly: true,
                modelValue: '',
            },
        });

        const slots = wrapper.findAll('[data-astra-security-slot="true"]');
        expect(slots).toHaveLength(6);
        expect(slots[0]!.attributes('inputmode')).toBe('numeric');

        await slots[0]!.element.dispatchEvent(createPasteEvent('12a3-45b6'));
        await wrapper.vm.$nextTick();

        expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['123456']);
        expect(wrapper.emitted('complete')?.at(-1)).toEqual(['123456']);
    });

    it('supports start alignment inside left-aligned form layouts', () => {
        const wrapper = mount(AstraSecurityCodeInput, {
            props: {
                label: 'Código MFA',
                align: 'start',
                modelValue: '',
            },
        });

        const row = wrapper.find('[data-astra-security-slots-row="true"]');
        expect(row.classes()).toContain('justify-start');
    });
});
