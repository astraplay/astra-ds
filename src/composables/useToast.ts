import { ref } from 'vue';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
    id: string;
    type: ToastType;
    title?: string;
    message: string;
    duration?: number;
    url?: string;
    actionLabel?: string;
}

const toasts = ref<ToastItem[]>([]);

export type ToastMessageInput = string | {
    title?: string;
    description?: string;
    message?: string;
    duration?: number;
    url?: string;
    actionLabel?: string;
};

function normalizeToastArgs(
    input: ToastMessageInput,
    title?: string,
    duration?: number,
    options?: { url?: string; actionLabel?: string },
) {
    if (typeof input === 'string') {
        return {
            message: input,
            title,
            duration,
            url: options?.url,
            actionLabel: options?.actionLabel,
        };
    }

    return {
        message: input.description ?? input.message ?? '',
        title: input.title ?? title,
        duration: input.duration ?? duration,
        url: input.url ?? options?.url,
        actionLabel: input.actionLabel ?? options?.actionLabel,
    };
}

export function useToast() {
    const remove = (id: string): void => {
        const index = toasts.value.findIndex((t) => t.id === id);
        if (index !== -1) {
            toasts.value.splice(index, 1);
        }
    };

    const show = (toast: Omit<ToastItem, 'id'>): string => {
        const id = Math.random().toString(36).substring(2, 9);
        const duration = toast.duration ?? 4000;

        const newToast: ToastItem = {
            id,
            type: toast.type,
            title: toast.title,
            message: toast.message,
            duration,
            url: toast.url,
            actionLabel: toast.actionLabel,
        };

        toasts.value.push(newToast);

        if (duration > 0) {
            setTimeout(() => {
                remove(id);
            }, duration);
        }

        return id;
    };

    const success = (
        input: ToastMessageInput,
        title?: string,
        duration?: number,
        options?: { url?: string; actionLabel?: string },
    ): string => {
        return show({
            type: 'success',
            ...normalizeToastArgs(input, title, duration, options),
        });
    };

    const error = (input: ToastMessageInput, title?: string, duration?: number): string => {
        const normalized = normalizeToastArgs(input, title, duration);
        return show({
            type: 'error',
            ...normalized,
            title: normalized.title ?? 'Erro',
            duration: normalized.duration ?? 6000,
        });
    };

    const warning = (input: ToastMessageInput, title?: string, duration?: number): string => {
        return show({ type: 'warning', ...normalizeToastArgs(input, title, duration) });
    };

    const info = (input: ToastMessageInput, title?: string, duration?: number): string => {
        return show({ type: 'info', ...normalizeToastArgs(input, title, duration) });
    };

    const clear = (): void => {
        toasts.value = [];
    };

    return {
        toasts,
        show,
        success,
        error,
        warning,
        info,
        remove,
        clear,
    };
}
