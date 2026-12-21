import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import AstraModal from './AstraModal.vue';

describe('AstraModal', () => {
    it('renders content with fully rounded clipped borders when visible', async () => {
        const wrapper = mount(AstraModal, {
            props: { visible: true, header: 'Confirmar Ação' },
            slots: {
                default: 'Tem certeza?',
                footer: 'Rodapé',
            },
            attachTo: document.body,
        });

        await nextTick();
        await nextTick();

        expect(document.body.textContent).toContain('Confirmar Ação');
        expect(document.body.textContent).toContain('Tem certeza?');
        const dialogEl = document.body.querySelector('[role="dialog"]');
        const headerEl = document.body.querySelector('.astra-modal-header');
        const footerEl = document.body.querySelector('.astra-modal-footer');
        expect(dialogEl?.classList.contains('glass-modal')).toBe(true);
        expect(dialogEl?.classList.contains('astra-modal-root')).toBe(true);
        expect(dialogEl?.classList.contains('rounded-3xl')).toBe(true);
        expect(dialogEl?.classList.contains('overflow-hidden')).toBe(true);
        expect(dialogEl?.classList.contains('astra-liquid-glass-elevated')).toBe(false);
        expect(headerEl?.classList.contains('rounded-t-3xl')).toBe(true);
        expect(footerEl?.classList.contains('rounded-b-3xl')).toBe(true);
        wrapper.unmount();
    });
});
