import { describe, it, expect } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import AstraConfirmDialog from './AstraConfirmDialog.vue';

describe('AstraConfirmDialog', () => {
    it('requires matching typed keyword, disables browser history and emits confirm/cancel cleanly', async () => {
        const wrapper = mount(AstraConfirmDialog, {
            props: {
                visible: true,
                title: 'Excluir Entidade',
                message: 'Esta ação removerá a entidade permanentemente.',
                confirmationKeyword: 'EXCLUIR',
                confirmLabel: 'Confirmar Exclusão',
            },
            global: {
                stubs: { Teleport: true },
            },
        });

        await nextTick();

        const form = wrapper.find('form');
        expect(form.attributes('autocomplete')).toBe('off');

        const input = wrapper.find('[data-testid="confirm-dialog-input"] input');
        expect(input.exists()).toBe(true);
        expect(input.attributes('autocomplete')).toBe('off');
        expect(input.attributes('autocorrect')).toBe('off');
        expect(input.attributes('autocapitalize')).toBe('off');
        expect(input.attributes('spellcheck')).toBe('false');
        expect(input.attributes('aria-autocomplete')).toBe('none');
        expect(input.attributes('data-lpignore')).toBe('true');

        const initialName = input.attributes('name');
        expect(initialName).toBeTruthy();

        const confirmBtn = wrapper.find('[data-testid="confirm-dialog-confirm-button"]');
        expect((confirmBtn.element as HTMLButtonElement).disabled).toBe(true);

        await input.setValue('ERRADO');
        await form.trigger('submit.prevent');
        expect(wrapper.emitted('confirm')).toBeUndefined();
        expect((confirmBtn.element as HTMLButtonElement).disabled).toBe(true);

        await input.setValue('EXCLUIR');
        expect((confirmBtn.element as HTMLButtonElement).disabled).toBe(false);

        await confirmBtn.trigger('click');
        expect(wrapper.emitted('confirm')).toHaveLength(1);

        // Reopening clears typed confirmation and rotates input name to prevent history
        await wrapper.setProps({ visible: false });
        await nextTick();
        await wrapper.setProps({ visible: true });
        await nextTick();

        const reopenedInput = wrapper.find('[data-testid="confirm-dialog-input"] input');
        expect((reopenedInput.element as HTMLInputElement).value).toBe('');
        expect(reopenedInput.attributes('name')).not.toBe(initialName);

        await wrapper.find('[data-testid="confirm-dialog-cancel-button"]').trigger('click');
        expect(wrapper.emitted('cancel')).toHaveLength(1);
        expect(wrapper.emitted('update:visible')?.at(-1)).toEqual([false]);
    });
});
