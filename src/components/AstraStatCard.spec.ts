import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { BadgeVariant } from '../enums/BadgeEnum';
import AstraStatCard from './AstraStatCard.vue';

describe('AstraStatCard', () => {
    it('renders metric label, value, badge, trend and liquid glass classes', async () => {
        const wrapper = mount(AstraStatCard, {
            props: {
                label: 'Revisões Pendentes',
                value: 4,
                badge: 'SUSEP',
                badgeVariant: BadgeVariant.WARNING,
                description: 'Aguardando validação regulatória',
                trend: '+2 hoje',
                href: '/revisoes',
            },
        });

        expect(wrapper.classes()).toContain('glass-card');
        expect(wrapper.classes()).toContain('astra-liquid-glass');
        expect(wrapper.text()).toContain('Revisões Pendentes');
        expect(wrapper.text()).toContain('4');
        expect(wrapper.text()).toContain('SUSEP');
        expect(wrapper.text()).toContain('Aguardando validação regulatória');
        expect(wrapper.text()).toContain('+2 hoje');

        await wrapper.trigger('click');
        expect(wrapper.emitted('navigate')?.[0]).toEqual(['/revisoes']);
    });
});
