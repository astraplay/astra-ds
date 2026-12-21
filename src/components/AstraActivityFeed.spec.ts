import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraActivityFeed from './AstraActivityFeed.vue';

describe('AstraActivityFeed', () => {
    it('renders feed items, filters and emits filter change', async () => {
        const wrapper = mount(AstraActivityFeed, {
            props: {
                title: 'Atividades recentes',
                activeFilter: 'all',
                filters: [
                    { key: 'all', label: 'Tudo' },
                    { key: 'reviews', label: 'Revisões' },
                ],
                items: [
                    { id: '1', title: 'Ação aprovada', subtitle: 'há 5 min', badgeLabel: 'Aprovada' },
                ],
            },
        });

        expect(wrapper.text()).toContain('Ação aprovada');
        const reviewsBtn = wrapper.findAll('button').find((b) => b.text() === 'Revisões');
        expect(reviewsBtn).toBeDefined();
        await reviewsBtn!.trigger('click');
        expect(wrapper.emitted('update:activeFilter')?.[0]).toEqual(['reviews']);
    });

    it('renders cursor pagination button and emits load-more when hasMore is true', async () => {
        const wrapper = mount(AstraActivityFeed, {
            props: {
                title: 'Notificações',
                hasMore: true,
                loadMoreLabel: 'Carregar mais notificações',
                items: [
                    { id: '1', title: 'Notificação 1' },
                ],
            },
        });

        const loadMoreBtn = wrapper.findAll('button').find((b) => b.text().includes('Carregar mais notificações'));
        expect(loadMoreBtn).toBeDefined();
        await loadMoreBtn!.trigger('click');
        expect(wrapper.emitted('load-more')).toHaveLength(1);
    });
});
