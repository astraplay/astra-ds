import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraCursorPagination from './AstraCursorPagination.vue';

describe('AstraCursorPagination', () => {
    it('renders load more button when hasMore is true and emits load-more', async () => {
        const wrapper = mount(AstraCursorPagination, {
            props: {
                hasMore: true,
                loading: false,
                loadedCount: 15,
                loadMoreLabel: 'Carregar mais itens',
            },
        });

        expect(wrapper.text()).toContain('15 exibido(s)');
        const button = wrapper.find('button');
        expect(button.exists()).toBe(true);
        expect(button.text()).toContain('Carregar mais itens');

        await button.trigger('click');
        expect(wrapper.emitted('load-more')).toHaveLength(1);
    });

    it('renders endLabel when hasMore is false', () => {
        const wrapper = mount(AstraCursorPagination, {
            props: {
                hasMore: false,
                endLabel: 'Todos os registros carregados',
            },
        });

        expect(wrapper.find('button').exists()).toBe(false);
        expect(wrapper.text()).toContain('Todos os registros carregados');
    });
});
