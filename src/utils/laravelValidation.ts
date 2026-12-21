export type AstraValidationErrorInput = string | string[] | null | undefined;

export type LaravelValidationErrorsMap = Record<string, string | string[]>;

export interface LaravelValidationPayload {
    message?: string;
    errors?: LaravelValidationErrorsMap;
}

export interface NormalizedLaravelValidation {
    message: string;
    errors: Record<string, string[]>;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }

    const proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
}

function normalizeMessageList(raw: unknown): string[] {
    if (typeof raw === 'string') {
        const trimmed = raw.trim();
        return trimmed ? [trimmed] : [];
    }

    if (Array.isArray(raw)) {
        return raw
            .filter((item): item is string => typeof item === 'string')
            .map((item) => item.trim())
            .filter((item) => item.length > 0);
    }

    return [];
}

/**
 * Resolves field validation messages from either an explicit `error` prop (`string | string[]`)
 * or a Laravel 422 `errors` map (`Record<string, string | string[]>`) matched by `fieldName`.
 */
export function normalizeFieldErrors(
    error?: AstraValidationErrorInput,
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null,
    fieldName?: string,
): string[] {
    const direct = normalizeMessageList(error);
    if (direct.length > 0) {
        return direct;
    }

    if (typeof errors === 'string' || Array.isArray(errors)) {
        return normalizeMessageList(errors);
    }

    if (isPlainRecord(errors) && fieldName) {
        const trimmedName = fieldName.trim();
        if (trimmedName && Object.prototype.hasOwnProperty.call(errors, trimmedName)) {
            return normalizeMessageList(errors[trimmedName]);
        }
    }

    return [];
}

/**
 * Checks whether an unknown error (Axios error or raw response payload) represents a Laravel 422 validation error.
 */
export function isLaravelValidationResponse(err: unknown): boolean {
    if (!isPlainRecord(err)) {
        return false;
    }

    const response = isPlainRecord(err.response) ? err.response : null;
    if (response) {
        return response.status === 422 && isPlainRecord(response.data);
    }

    return err.status === 422 || isPlainRecord(err.errors);
}

/**
 * Extracts and normalizes Laravel 422 `{ message, errors }` payloads from Axios errors or plain objects.
 */
export function extractLaravelValidation(
    err: unknown,
    fallbackMessage = 'Verifique os campos destacados e tente novamente.',
): NormalizedLaravelValidation {
    if (!isLaravelValidationResponse(err) || !isPlainRecord(err)) {
        return { message: fallbackMessage, errors: {} };
    }

    const response = isPlainRecord(err.response) ? err.response : null;
    const payload = response && isPlainRecord(response.data) ? response.data : err;

    const rawMessage = typeof payload.message === 'string' ? payload.message.trim() : '';
    const message = rawMessage || fallbackMessage;

    const rawErrors = isPlainRecord(payload.errors) ? payload.errors : {};
    const errors: Record<string, string[]> = {};

    for (const [key, value] of Object.entries(rawErrors)) {
        const list = normalizeMessageList(value);
        if (list.length > 0) {
            errors[key] = list;
        }
    }

    return { message, errors };
}

export function getLaravelFieldErrors(
    errors: LaravelValidationErrorsMap | null | undefined,
    field: string,
): string[] {
    if (!isPlainRecord(errors) || !field.trim()) {
        return [];
    }

    return normalizeMessageList(errors[field.trim()]);
}

export function getLaravelFieldError(
    errors: LaravelValidationErrorsMap | null | undefined,
    field: string,
): string | undefined {
    return getLaravelFieldErrors(errors, field)[0];
}
