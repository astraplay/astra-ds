import { describe, it, expect, vi } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import AstraTabNav from './AstraTabNav.vue';

describe('AstraTabNav', () => {
    it('renders tabs with badges and emits update/change on click', async () => {
        const wrapper = mount(AstraTabNav, {
            props: {
                modelValue: 'geral',
                tabs: [
                    { key: 'geral', label: 'Geral', badge: 2 },
                    { key: 'susep', label: 'SUSEP' },
                    { key: 'danger', label: 'Excluir', variant: 'danger', disabled: true },
                ],
            },
        });

        const tabButtons = wrapper.findAll('[role="tab"]');
        expect(tabButtons).toHaveLength(3);
        expect(wrapper.text()).toContain('Geral');
        expect(wrapper.text()).toContain('2');
        expect(wrapper.find('[data-testid="tab-scroll-left"]').exists()).toBe(false);
        expect(wrapper.find('[data-testid="tab-scroll-right"]').exists()).toBe(false);

        await tabButtons[1].trigger('click');
        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['susep']);
        expect(wrapper.emitted('change')?.[0]).toEqual(['susep']);

        await tabButtons[2].trigger('click');
        expect(wrapper.emitted('change')).toHaveLength(1);
    });

    it('renders horizontal scroll buttons when tabs overflow and scrolls left/right on click', async () => {
        const wrapper = mount(AstraTabNav, {
            props: {
                modelValue: 't1',
                wrap: false,
                tabs: [
                    { key: 't1', label: 'Geral' },
                    { key: 't2', label: 'Cores' },
                    { key: 't3', label: 'Botões' },
                    { key: 't4', label: 'Cards' },
                    { key: 't5', label: 'Seções' },
                ],
            },
        });

        const tablist = wrapper.find('[role="tablist"]').element as HTMLElement;
        let currentScrollLeft = 0;

        Object.defineProperty(tablist, 'clientWidth', { configurable: true, value: 240 });
        Object.defineProperty(tablist, 'scrollWidth', { configurable: true, value: 600 });
        Object.defineProperty(tablist, 'scrollLeft', {
            configurable: true,
            get: () => currentScrollLeft,
            set: (val: number) => {
                currentScrollLeft = val;
            },
        });

        const scrollBySpy = vi.fn((options: ScrollToOptions) => {
            currentScrollLeft = Math.min(360, Math.max(0, currentScrollLeft + (options.left ?? 0)));
        });
        Object.defineProperty(tablist, 'scrollBy', { configurable: true, value: scrollBySpy });

        await wrapper.find('[role="tablist"]').trigger('scroll');
        await nextTick();

        const leftBtn = wrapper.find('[data-testid="tab-scroll-left"]');
        const rightBtn = wrapper.find('[data-testid="tab-scroll-right"]');
        expect(leftBtn.exists()).toBe(true);
        expect(rightBtn.exists()).toBe(true);
        expect(leftBtn.attributes('disabled')).toBeDefined();
        expect(rightBtn.attributes('disabled')).toBeUndefined();

        await rightBtn.trigger('click');
        expect(scrollBySpy).toHaveBeenCalledWith({ left: 160, behavior: 'smooth' });
        expect(currentScrollLeft).toBe(160);
        expect(wrapper.find('[data-testid="tab-scroll-left"]').attributes('disabled')).toBeUndefined();

        await leftBtn.trigger('click');
        expect(scrollBySpy).toHaveBeenLastCalledWith({ left: -160, behavior: 'smooth' });
        expect(currentScrollLeft).toBe(0);
    });

    it('never calls scrollIntoView vertically on outer window when tabs badges or active key update', async () => {
        const wrapper = mount(AstraTabNav, {
            props: {
                modelValue: 'all',
                tabs: [
                    { key: 'all', label: 'Todos', badge: 24 },
                    { key: 'winners', label: 'Premiados', badge: 1 },
                ],
            },
        });

        const firstTab = wrapper.find('[role="tab"]').element as HTMLElement;
        const scrollIntoViewSpy = vi.fn();
        Object.defineProperty(firstTab, 'scrollIntoView', { configurable: true, value: scrollIntoViewSpy });

        await wrapper.setProps({
            tabs: [
                { key: 'all', label: 'Todos', badge: 48 },
                { key: 'winners', label: 'Premiados', badge: 1 },
            ],
        });
        await nextTick();

        await wrapper.setProps({ modelValue: 'winners' });
        await nextTick();

        expect(scrollIntoViewSpy).not.toHaveBeenCalled();
    });

    it('renders compact tabs on a single non-wrapping row with reduced spacing when compact and wrap=false', () => {
        const wrapper = mount(AstraTabNav, {
            props: {
                modelValue: 'open',
                compact: true,
                wrap: false,
                tabs: [
                    { key: 'open', label: 'Pedidos abertos', badge: 1 },
                    { key: 'latest', label: 'Últimos Pedidos', badge: 89 },
                ],
            },
        });

        expect(wrapper.find('[data-astra-tabnav="true"]').attributes('data-compact')).toBe('true');
        const tablist = wrapper.find('[role="tablist"]');
        expect(tablist.classes()).toContain('flex-nowrap');
        expect(tablist.classes()).toContain('px-2');
        expect(tablist.classes()).not.toContain('sm:flex-wrap');

        const firstTab = wrapper.find('[role="tab"]');
        expect(firstTab.classes()).toContain('!px-1.5');
        expect(firstTab.classes()).toContain('!text-[11px]');
        expect(wrapper.find('[data-astra-tab-badge="true"]').classes()).toContain('text-[10px]');
    });
});
