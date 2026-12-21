import { describe, it, expect, beforeEach } from 'vitest';
import { useToast } from './useToast';

describe('useToast', () => {
    beforeEach(() => {
        useToast().clear();
    });

    it('adds, removes and clears toasts across variants', () => {
        const { toasts, success, error, warning, info, remove, clear } = useToast();

        const sId = success('Operação salva', 'Sucesso', 0);
        error('Falha de validação', undefined, 0);
        warning('Atenção regulatória', 'SUSEP', 0);
        info('Informação', 'Nota', 0);

        expect(toasts.value).toHaveLength(4);
        expect(toasts.value[0]).toMatchObject({ id: sId, type: 'success', title: 'Sucesso', message: 'Operação salva' });

        remove(sId);
        expect(toasts.value).toHaveLength(3);

        clear();
        expect(toasts.value).toHaveLength(0);
    });

    it('supports object payload with title and description', () => {
        const { toasts, success } = useToast();
        success({ title: 'Atualizado', description: 'Status alterado.' });
        expect(toasts.value).toHaveLength(1);
        expect(toasts.value[0]).toMatchObject({ type: 'success', title: 'Atualizado', message: 'Status alterado.' });
    });
});
