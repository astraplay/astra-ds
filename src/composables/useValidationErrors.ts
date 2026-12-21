import { computed, ref } from 'vue';
import {
    extractLaravelValidation,
    getLaravelFieldError,
    getLaravelFieldErrors,
    isLaravelValidationResponse,
    type LaravelValidationErrorsMap,
} from '../utils/laravelValidation';

export function useValidationErrors() {
    const message = ref('');
    const errors = ref<Record<string, string[]>>({});

    const hasErrors = computed(() => Object.keys(errors.value).length > 0);

    function hasError(field: string): boolean {
        return getLaravelFieldErrors(errors.value, field).length > 0;
    }

    function getErrors(field: string): string[] {
        return getLaravelFieldErrors(errors.value, field);
    }

    function getError(field: string): string | undefined {
        return getLaravelFieldError(errors.value, field);
    }

    function setErrors(nextErrors: LaravelValidationErrorsMap, nextMessage = ''): void {
        const normalized: Record<string, string[]> = {};
        for (const [key, value] of Object.entries(nextErrors)) {
            const list = Array.isArray(value)
                ? value.map((item) => item.trim()).filter((item) => item.length > 0)
                : (typeof value === 'string' && value.trim() ? [value.trim()] : []);
            if (list.length > 0) {
                normalized[key] = list;
            }
        }
        errors.value = normalized;
        message.value = nextMessage;
    }

    function setFromResponse(err: unknown, fallbackMessage?: string): boolean {
        if (!isLaravelValidationResponse(err)) {
            return false;
        }

        const extracted = extractLaravelValidation(err, fallbackMessage);
        errors.value = extracted.errors;
        message.value = extracted.message;
        return true;
    }

    function clearField(field: string): void {
        if (!Object.prototype.hasOwnProperty.call(errors.value, field)) {
            return;
        }
        const next = { ...errors.value };
        delete next[field];
        errors.value = next;
    }

    function clearAll(): void {
        message.value = '';
        errors.value = {};
    }

    return {
        message,
        errors,
        hasErrors,
        hasError,
        getError,
        getErrors,
        setErrors,
        setFromResponse,
        clearField,
        clearAll,
    };
}
