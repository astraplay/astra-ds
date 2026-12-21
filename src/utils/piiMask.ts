/**
 * Pure display-masking helpers for personal identifiable information (PII / LGPD)
 * to prevent accidental leaks during live streams or screen sharing.
 */

export function maskPersonName(value: string | null | undefined): string {
    const trimmed = String(value ?? '').trim();
    if (trimmed === '') {
        return '—';
    }

    return trimmed
        .split(/\s+/)
        .map((word) => {
            if (word.length <= 1) {
                return '*';
            }
            if (word.length === 2) {
                return `${word.charAt(0)}*`;
            }

            const visiblePrefix = word.slice(0, 2);
            const maskedLen = Math.min(8, word.length - 2);
            return `${visiblePrefix}${'*'.repeat(maskedLen)}`;
        })
        .join(' ');
}

function maskLabel(label: string): string {
    if (label.length <= 1) {
        return '*';
    }
    if (label.length === 2) {
        return `${label.charAt(0)}*`;
    }

    return `${label.slice(0, 2)}${'*'.repeat(Math.min(6, Math.max(3, label.length - 2)))}`;
}

export function maskEmailAddress(value: string | null | undefined): string | null {
    const trimmed = String(value ?? '').trim();
    if (trimmed === '') {
        return null;
    }

    const atIndex = trimmed.indexOf('@');
    if (atIndex <= 0 || atIndex === trimmed.length - 1) {
        return '***';
    }

    const local = trimmed.slice(0, atIndex);
    const domain = trimmed.slice(atIndex + 1);

    const maskedLocal = local.length <= 2
        ? `${local.charAt(0)}***`
        : `${local.slice(0, 2)}${'*'.repeat(Math.min(6, Math.max(3, local.length - 2)))}`;

    const domainParts = domain.split('.').filter((part) => part.length > 0);
    if (domainParts.length < 2) {
        return `${maskedLocal}@***`;
    }

    const tld = domainParts[domainParts.length - 1]!;
    const maskedHostParts = domainParts.slice(0, -1).map(maskLabel);

    return `${maskedLocal}@${maskedHostParts.join('.')}.${tld}`;
}

export function maskCpfDisplay(value: string | null | undefined): string | null {
    const trimmed = String(value ?? '').trim();
    if (trimmed === '') {
        return null;
    }

    const digits = trimmed.replace(/\D/g, '');
    if (digits.length === 11) {
        return `***.${digits.slice(3, 6)}.***-**`;
    }

    return '***.***.***-**';
}

export function maskPhoneDisplay(value: string | null | undefined): string | null {
    const trimmed = String(value ?? '').trim();
    if (trimmed === '') {
        return null;
    }

    const digits = trimmed.replace(/\D/g, '');
    if (digits.length >= 12 && digits.startsWith('55')) {
        const lastFour = digits.slice(-4);
        const starBlock = digits.length === 13 ? '*****' : '****';
        return `+55 (**) ${starBlock}-${lastFour}`;
    }

    if (digits.length >= 8) {
        const prefix = digits.slice(0, 2);
        const lastFour = digits.slice(-4);
        return `+${prefix} ****-${lastFour}`;
    }

    return '***';
}
