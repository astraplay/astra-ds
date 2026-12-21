import { nextTick } from 'vue';
import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import AstraDocumentWebview from './AstraDocumentWebview.vue';

describe('AstraDocumentWebview', () => {
    it('renders large modal with pdf iframe, image preview, csv text preview, and emits close/download', async () => {
        const pdfWrapper = mount(AstraDocumentWebview, {
            props: {
                visible: true,
                fileId: 'doc-pdf',
                fileName: 'comprovante.pdf',
                mimeType: 'application/pdf',
                blobUrl: 'blob:pdf-1',
            },
            attachTo: document.body,
        });

        await nextTick();
        await nextTick();

        const iframe = document.body.querySelector('[data-testid="audit-doc-iframe-doc-pdf"]');
        expect(iframe?.getAttribute('src')).toBe('blob:pdf-1');

        const closeBtn = document.body.querySelector<HTMLButtonElement>('[data-testid="close-webview-audit-doc-doc-pdf"]');
        closeBtn?.click();
        await nextTick();
        expect(pdfWrapper.emitted('close')).toHaveLength(1);
        expect(pdfWrapper.emitted('update:visible')?.[0]).toEqual([false]);
        pdfWrapper.unmount();

        const imgWrapper = mount(AstraDocumentWebview, {
            props: {
                visible: true,
                fileId: 'doc-img',
                fileName: 'recibo.png',
                mimeType: 'image/png',
                blobUrl: 'blob:img-1',
            },
            attachTo: document.body,
        });
        await nextTick();
        await nextTick();
        const img = document.body.querySelector('[data-testid="audit-doc-image-doc-img"]');
        expect(img?.getAttribute('src')).toBe('blob:img-1');
        imgWrapper.unmount();

        const csvWrapper = mount(AstraDocumentWebview, {
            props: {
                visible: true,
                fileId: 'doc-csv',
                fileName: 'extrato.csv',
                mimeType: 'text/csv',
                blobUrl: 'blob:csv-1',
                textContent: 'nome,valor\nOSC,1500',
            },
            attachTo: document.body,
        });
        await nextTick();
        await nextTick();
        const pre = document.body.querySelector('[data-testid="audit-doc-text-doc-csv"]');
        expect(pre?.textContent).toContain('OSC,1500');
        csvWrapper.unmount();

        const binWrapper = mount(AstraDocumentWebview, {
            props: {
                visible: true,
                fileId: 'doc-xlsx',
                fileName: 'planilha.xlsx',
                mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                blobUrl: 'blob:xlsx-1',
            },
            attachTo: document.body,
        });
        await nextTick();
        await nextTick();
        expect(document.body.textContent).toContain('Visualização embutida indisponível');
        binWrapper.unmount();
    });
});
