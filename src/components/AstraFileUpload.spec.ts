import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraFileUpload from './AstraFileUpload.vue';

describe('AstraFileUpload', () => {
    it('renders label and link when currentUrl is provided', () => {
        const wrapper = mount(AstraFileUpload, {
            props: {
                id: 'regulation_pdf',
                label: 'Condições Gerais SUSEP (PDF)',
                currentUrl: 'https://storage.astraplay.test/regulamento.pdf',
            },
        });

        expect(wrapper.text()).toContain('Condições Gerais SUSEP (PDF)');
        expect(wrapper.find('a').attributes('href')).toBe('https://storage.astraplay.test/regulamento.pdf');
    });

    it('clears selected file name and hint when clear() is called', async () => {
        const wrapper = mount(AstraFileUpload, {
            props: {
                id: 'media_upload',
                label: 'Anexo',
                maxSizeMb: 10,
            },
        });

        const file = new File(['hello'], 'comprovante.png', { type: 'image/png' });
        const voltUpload = wrapper.findComponent({ name: 'FileUpload' });
        voltUpload.vm.$emit('select', { files: [file] });
        await wrapper.vm.$nextTick();

        expect(wrapper.text()).toContain('comprovante.png');
        expect(wrapper.emitted('upload')?.[0]?.[0]).toBe(file);

        (wrapper.vm as unknown as { clear: () => void }).clear();
        await wrapper.vm.$nextTick();

        expect(wrapper.text()).not.toContain('comprovante.png');
        expect(wrapper.text()).toContain('Tamanho máximo: 10 MB');
    });
});
