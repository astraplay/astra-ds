import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraToastContainer from './AstraToastContainer.vue';
import { useToast } from '../composables/useToast';

describe('AstraToastContainer', () => {
    beforeEach(() => {
        useToast().clear();
    });

    it('renders active toasts and dismisses when closed', async () => {
        const { success } = useToast();
        success('Ação aprovada com sucesso', 'SUSEP', 0, { url: '/revisoes', actionLabel: 'Ver' });

        const wrapper = mount(AstraToastContainer);
        expect(wrapper.text()).toContain('Ação aprovada com sucesso');
        expect(wrapper.text()).toContain('SUSEP');
        const toastEl = wrapper.get('[data-astra-toast="true"]');
        expect(toastEl.attributes('data-variant')).toBe('success');
        expect(toastEl.find('[data-astra-toast-icon="true"]').exists()).toBe(true);

        await wrapper.find('a[href="/revisoes"]').trigger('click');
        expect(wrapper.emitted('navigate')?.[0]).toEqual(['/revisoes']);
        expect(useToast().toasts.value).toHaveLength(0);
    });
});
