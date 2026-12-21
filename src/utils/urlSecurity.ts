export interface SanitizeUrlOptions {
    allowRelative?: boolean;
    allowMailtoTel?: boolean;
}

function stripControlChars(value: string): string {
    let result = '';
    for (let i = 0; i < value.length; i += 1) {
        const code = value.charCodeAt(i);
        if (code > 0x1f && code !== 0x7f) {
            result += value[i];
        }
    }
    return result;
}

/**
 * Sanitizes URLs bound to anchor href or window.open to prevent javascript:, data:, vbscript:,
 * and protocol-relative open redirects.
 */
export function sanitizeSafeUrl(
    rawUrl: string | null | undefined,
    options: SanitizeUrlOptions = {},
): string | null {
    if (typeof rawUrl !== 'string') {
        return null;
    }

    const { allowRelative = true, allowMailtoTel = true } = options;
    const cleaned = stripControlChars(rawUrl).trim();
    if (!cleaned) {
        return null;
    }

    if (cleaned.startsWith('/') && !cleaned.startsWith('//')) {
        return allowRelative ? cleaned : null;
    }

    if (cleaned.startsWith('#')) {
        return allowRelative ? cleaned : null;
    }

    if (cleaned.startsWith('//')) {
        return null;
    }

    try {
        const parsed = new URL(cleaned);
        const protocol = parsed.protocol.toLowerCase();
        if (protocol === 'https:' || protocol === 'http:') {
            return parsed.toString();
        }
        if (allowMailtoTel && (protocol === 'mailto:' || protocol === 'tel:')) {
            return cleaned;
        }
        return null;
    } catch {
        return null;
    }
}
