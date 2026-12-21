export type AstraInputMask = 'email' | 'phone' | 'date' | 'datetime' | 'cpf' | 'currency' | 'percentage';

const RESERVED_FAKE_DOMAINS = new Set<string>([
    'example.com',
    'example.org',
    'example.net',
    'test.com',
    'fake.com',
    'mailinator.com',
    'tempmail.com',
    'yopmail.com',
    'guerrillamail.com',
    '10minutemail.com',
    'localhost',
]);

const RESERVED_FAKE_TLDS = [
    '.test',
    '.invalid',
    '.local',
    '.localhost',
    '.example',
];

const BASIC_EMAIL_REGEX = /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/;

export function normalizeEmailInput(value: string): string {
    return value.replace(/\s+/g, '').toLowerCase();
}

export function isValidEmailInput(
    value: string,
    options: { allowDevDomains?: boolean } = {},
): boolean {
    const normalized = normalizeEmailInput(value);
    if (! normalized || normalized.includes('..') || ! BASIC_EMAIL_REGEX.test(normalized)) {
        return false;
    }

    const parts = normalized.split('@');
    if (parts.length !== 2) {
        return false;
    }

    const domain = parts[1].replace(/\.+$/, '');
    if (! domain || domain.startsWith('-') || domain.endsWith('-')) {
        return false;
    }

    const allowDevDomains = options.allowDevDomains ?? false;
    if (allowDevDomains) {
        return true;
    }

    if (RESERVED_FAKE_DOMAINS.has(domain)) {
        return false;
    }

    return ! RESERVED_FAKE_TLDS.some((suffix) => domain.endsWith(suffix));
}

export function validateEmailInput(
    value: string,
    options: { required?: boolean; allowDevDomains?: boolean } = {},
): string | undefined {
    const trimmed = normalizeEmailInput(value);
    if (! trimmed) {
        return options.required ? 'Informe um endereço de e-mail.' : undefined;
    }

    if (! isValidEmailInput(trimmed, { allowDevDomains: true })) {
        return 'Informe um endereço de e-mail válido.';
    }

    if (! (options.allowDevDomains ?? false) && ! isValidEmailInput(trimmed, { allowDevDomains: false })) {
        return 'Em produção, informe um endereço de e-mail real.';
    }

    return undefined;
}

export const DEFAULT_BRAZIL_PHONE_PREFIX = '+55 ';

export function formatInternationalPhone(value: string): string {
    const trimmed = value.trim();
    if (! trimmed) {
        return '';
    }

    const hasPlusPrefix = trimmed.startsWith('+');
    const rawDigits = trimmed.replace(/\D/g, '').slice(0, 15);
    if (! rawDigits) {
        return hasPlusPrefix ? '+' : '';
    }

    const digits = hasPlusPrefix || (rawDigits.startsWith('55') && rawDigits.length >= 12)
        ? rawDigits
        : `55${rawDigits}`.slice(0, 15);

    if (digits.startsWith('55')) {
        const brDigits = digits.slice(0, 13);
        const country = brDigits.slice(0, 2);
        const ddd = brDigits.slice(2, 4);
        const subscriber = brDigits.slice(4);

        if (! ddd) {
            return `+${country}`;
        }

        if (! subscriber) {
            return `+${country} (${ddd}`;
        }

        if (subscriber.length <= 4) {
            return `+${country} (${ddd}) ${subscriber}`;
        }

        if (subscriber.length <= 8) {
            return `+${country} (${ddd}) ${subscriber.slice(0, 4)}-${subscriber.slice(4)}`;
        }

        return `+${country} (${ddd}) ${subscriber.slice(0, 5)}-${subscriber.slice(5, 9)}`;
    }

    if (digits.startsWith('1')) {
        const ddd = digits.slice(1, 4);
        const mid = digits.slice(4, 7);
        const rest = digits.slice(7);

        if (! ddd) {
            return '+1';
        }

        if (! mid) {
            return `+1 (${ddd}`;
        }

        if (! rest) {
            return `+1 (${ddd}) ${mid}`;
        }

        if (rest.length <= 4) {
            return `+1 (${ddd}) ${mid}-${rest}`;
        }

        return `+1 (${ddd}) ${mid}-${rest.slice(0, 4)} ${rest.slice(4)}`;
    }

    const groups = [
        digits.slice(0, 3),
        digits.slice(3, 6),
        digits.slice(6, 9),
        digits.slice(9, 15),
    ].filter(Boolean);

    return `+${groups.join(' ')}`;
}

export function normalizeInternationalPhoneToE164(value: string): string {
    const trimmed = value.trim();
    if (! trimmed || trimmed === '+' || trimmed === '+55') {
        return '';
    }

    if (! trimmed.startsWith('+')) {
        return trimmed;
    }

    const digits = trimmed.slice(1).replace(/\D/g, '');
    if (! digits) {
        return '';
    }

    return `+${digits}`;
}

export function isValidInternationalPhone(value: string): boolean {
    const trimmed = value.trim();
    if (! trimmed || ! trimmed.startsWith('+') || trimmed.includes('*')) {
        return false;
    }

    const e164 = normalizeInternationalPhoneToE164(trimmed);
    if (! /^\+[1-9]\d{7,14}$/.test(e164)) {
        return false;
    }

    const digits = e164.slice(1);
    if (new Set(digits.split('')).size <= 1) {
        return false;
    }

    if (digits.length >= 8 && new Set(digits.slice(2).split('')).size <= 1) {
        return false;
    }

    return true;
}

export function validateInternationalPhoneInput(
    value: string,
    options: { required?: boolean } = {},
): string | undefined {
    const trimmed = value.trim();
    const effective = trimmed === '+' || trimmed === '+55' ? '' : trimmed;
    if (! effective) {
        return options.required ? 'Informe um telefone no padrão internacional (+DDI).' : undefined;
    }

    if (effective.includes('*')) {
        return 'Informe um número de telefone internacional completo sem máscara.';
    }

    if (! isValidInternationalPhone(effective)) {
        return 'Informe um telefone válido no padrão internacional (+DDI e número, ex.: +55 (11) 99999-8888).';
    }

    return undefined;
}

export function formatBrazilianDate(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    if (! digits) {
        return '';
    }

    if (digits.length <= 2) {
        return digits;
    }

    if (digits.length <= 4) {
        return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }

    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
}

export function isValidBrazilianDate(value: string): boolean {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
    if (! match) {
        return false;
    }

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);

    if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900 || year > 2100) {
        return false;
    }

    const date = new Date(Date.UTC(year, month - 1, day));

    return (
        date.getUTCFullYear() === year
        && date.getUTCMonth() === month - 1
        && date.getUTCDate() === day
    );
}

export function parseBrazilianDateToIso(value: string): string | null {
    const trimmed = value.trim();
    if (! trimmed) {
        return null;
    }

    const brMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
    if (brMatch) {
        if (! isValidBrazilianDate(trimmed)) {
            return null;
        }

        return `${brMatch[3]}-${brMatch[2]}-${brMatch[1]}`;
    }

    const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
    if (isoMatch) {
        const year = Number(isoMatch[1]);
        const month = Number(isoMatch[2]);
        const day = Number(isoMatch[3]);
        const date = new Date(Date.UTC(year, month - 1, day));
        if (
            date.getUTCFullYear() === year
            && date.getUTCMonth() === month - 1
            && date.getUTCDate() === day
        ) {
            return trimmed;
        }
    }

    return null;
}

export function formatIsoToBrazilianDate(value: string | null | undefined): string {
    if (! value) {
        return '';
    }

    const trimmed = value.trim();
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(trimmed)) {
        return trimmed;
    }

    const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
    if (! isoMatch) {
        return '';
    }

    return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
}

export function validateBrazilianDateInput(
    value: string,
    options: { required?: boolean } = {},
): string | undefined {
    const trimmed = value.trim();
    if (! trimmed) {
        return options.required ? 'Informe a data no formato DD/MM/AAAA.' : undefined;
    }

    if (! isValidBrazilianDate(trimmed)) {
        return 'Informe uma data válida no formato DD/MM/AAAA.';
    }

    return undefined;
}

export function formatBrazilianDateTime(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 12);
    if (! digits) {
        return '';
    }

    if (digits.length <= 2) {
        return digits;
    }

    if (digits.length <= 4) {
        return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }

    if (digits.length <= 8) {
        return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
    }

    const datePart = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
    if (digits.length <= 10) {
        return `${datePart} ${digits.slice(8, 10)}`;
    }

    return `${datePart} ${digits.slice(8, 10)}:${digits.slice(10, 12)}`;
}

export function isValidBrazilianDateTime(value: string): boolean {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})$/.exec(value.trim());
    if (! match) {
        return false;
    }

    const datePart = `${match[1]}/${match[2]}/${match[3]}`;
    if (! isValidBrazilianDate(datePart)) {
        return false;
    }

    const hours = Number(match[4]);
    const minutes = Number(match[5]);

    return hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59;
}

export function formatIsoToBrazilianDateTime(value: string | null | undefined): string {
    if (! value) {
        return '';
    }

    const trimmed = value.trim();
    if (/^\d{2}\/\d{2}\/\d{4}\s+\d{2}:\d{2}$/.test(trimmed)) {
        return trimmed;
    }

    const wallMatch = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::\d{2})?$/.exec(trimmed);
    if (wallMatch) {
        return `${wallMatch[3]}/${wallMatch[2]}/${wallMatch[1]} ${wallMatch[4]}:${wallMatch[5]}`;
    }

    const parsed = new Date(trimmed);
    if (Number.isNaN(parsed.getTime())) {
        return '';
    }

    const day = String(parsed.getDate()).padStart(2, '0');
    const month = String(parsed.getMonth() + 1).padStart(2, '0');
    const year = String(parsed.getFullYear());
    const hours = String(parsed.getHours()).padStart(2, '0');
    const minutes = String(parsed.getMinutes()).padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}`;
}

export function validateBrazilianDateTimeInput(
    value: string,
    options: { required?: boolean } = {},
): string | undefined {
    const trimmed = value.trim();
    if (! trimmed) {
        return options.required ? 'Informe a data e hora no formato DD/MM/AAAA HH:MM.' : undefined;
    }

    if (! isValidBrazilianDateTime(trimmed)) {
        return 'Informe uma data e hora válidas no formato DD/MM/AAAA HH:MM.';
    }

    return undefined;
}

export function normalizeCpfDigits(value: string): string {
    return value.replace(/\D/g, '').slice(0, 11);
}

export function formatCpfInput(value: string): string {
    const digits = normalizeCpfDigits(value);
    if (! digits) {
        return '';
    }

    if (digits.length <= 3) {
        return digits;
    }

    if (digits.length <= 6) {
        return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    }

    if (digits.length <= 9) {
        return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    }

    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
}

export function isValidCpfInput(value: string): boolean {
    const rawDigits = value.replace(/\D/g, '');
    if (rawDigits.length !== 11 || new Set(rawDigits.split('')).size <= 1) {
        return false;
    }

    const computeCheckDigit = (sliceLength: number): number => {
        let sum = 0;
        for (let i = 0; i < sliceLength; i += 1) {
            sum += Number(rawDigits[i]) * (sliceLength + 1 - i);
        }
        const remainder = (sum * 10) % 11;
        return remainder === 10 ? 0 : remainder;
    };

    return (
        computeCheckDigit(9) === Number(rawDigits[9])
        && computeCheckDigit(10) === Number(rawDigits[10])
    );
}

export function validateCpfInput(
    value: string,
    options: { required?: boolean } = {},
): string | undefined {
    const rawDigits = value.replace(/\D/g, '');
    if (! rawDigits) {
        return options.required ? 'Informe um CPF válido no formato 000.000.000-00.' : undefined;
    }

    if (! isValidCpfInput(rawDigits)) {
        return 'Informe um CPF válido (11 dígitos no formato 000.000.000-00).';
    }

    return undefined;
}

export function formatCentsToCurrencyInput(cents: number | null | undefined): string {
    if (cents === null || cents === undefined || ! Number.isFinite(cents) || cents < 0) {
        return '';
    }

    const rounded = Math.round(cents);
    const integerPart = String(Math.floor(rounded / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const decimalPart = String(rounded % 100).padStart(2, '0');

    return `R$ ${integerPart},${decimalPart}`;
}

export function formatBrazilianCurrencyInput(value: string): string {
    const trimmed = value.trim();
    if (! trimmed) {
        return '';
    }

    const rawDigits = trimmed.replace(/\D/g, '');
    if (! rawDigits) {
        return '';
    }

    if (Number(rawDigits) === 0) {
        return trimmed === '0' || rawDigits.length >= 3 ? 'R$ 0,00' : '';
    }

    const cents = Number(rawDigits.slice(0, 13));

    return formatCentsToCurrencyInput(cents);
}

export function parseCurrencyInputToCents(value: string): number | null {
    const trimmed = value.trim();
    if (! trimmed) {
        return null;
    }

    const withoutSymbol = trimmed.replace(/^R\$\s*/i, '').trim();
    if (! withoutSymbol) {
        return null;
    }

    const normalized = withoutSymbol.includes(',')
        ? withoutSymbol.replace(/\./g, '').replace(',', '.').replace(/[^\d.-]/g, '')
        : withoutSymbol.replace(/[^\d.-]/g, '');

    if (! normalized || normalized === '-' || normalized === '.') {
        return null;
    }

    const numeric = Number(normalized);
    if (! Number.isFinite(numeric) || numeric < 0) {
        return null;
    }

    return Math.round(numeric * 100);
}

export function validateCurrencyInput(
    value: string,
    options: { required?: boolean; minCents?: number; maxCents?: number } = {},
): string | undefined {
    const cents = parseCurrencyInputToCents(value);
    if (cents === null) {
        return options.required ? 'Informe um valor monetário válido em R$.' : undefined;
    }

    if (options.minCents !== undefined && cents < options.minCents) {
        return `O valor mínimo permitido é ${formatCentsToCurrencyInput(options.minCents)}.`;
    }

    if (options.maxCents !== undefined && cents > options.maxCents) {
        return `O valor máximo permitido é ${formatCentsToCurrencyInput(options.maxCents)}.`;
    }

    return undefined;
}

export function formatBasisPointsToPercentageInput(basisPoints: number | null | undefined): string {
    if (basisPoints === null || basisPoints === undefined || ! Number.isFinite(basisPoints) || basisPoints < 0) {
        return '';
    }

    const clamped = Math.min(10000, Math.round(basisPoints));
    const integerPart = Math.floor(clamped / 100);
    const decimalPart = String(clamped % 100).padStart(2, '0');

    return `${integerPart},${decimalPart}`;
}

export function formatBrazilianPercentageInput(value: string): string {
    const trimmed = value.trim();
    if (! trimmed) {
        return '';
    }

    const rawDigits = trimmed.replace(/\D/g, '');
    if (! rawDigits) {
        return '';
    }

    if (Number(rawDigits) === 0) {
        return trimmed === '0' || rawDigits.length >= 3 ? '0,00' : '';
    }

    const basisPoints = Math.min(10000, Number(rawDigits.slice(0, 5)));

    return formatBasisPointsToPercentageInput(basisPoints);
}

export function parsePercentageInputToBasisPoints(value: string): number | null {
    const trimmed = value.trim();
    if (! trimmed) {
        return null;
    }

    const withoutSymbol = trimmed.replace(/%/g, '').trim();
    if (! withoutSymbol) {
        return null;
    }

    const normalized = withoutSymbol.includes(',')
        ? withoutSymbol.replace(/\./g, '').replace(',', '.').replace(/[^\d.-]/g, '')
        : withoutSymbol.replace(/[^\d.-]/g, '');

    if (! normalized || normalized === '-' || normalized === '.' || !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(normalized)) {
        return null;
    }

    const [rawInt = '0', rawDec = ''] = normalized.split('.');
    const intPart = rawInt === '' ? 0 : Number.parseInt(rawInt, 10);
    const paddedDec = `${rawDec}000`.slice(0, 3);
    const hundredths = Number.parseInt(paddedDec.slice(0, 2), 10);
    const roundingDigit = Number.parseInt(paddedDec.slice(2, 3), 10);
    const basisPoints = intPart * 100 + hundredths + (roundingDigit >= 5 ? 1 : 0);

    if (! Number.isSafeInteger(basisPoints) || basisPoints < 0) {
        return null;
    }

    return basisPoints;
}

export function validatePercentageInput(
    value: string,
    options: { required?: boolean; minBasisPoints?: number; maxBasisPoints?: number } = {},
): string | undefined {
    const basisPoints = parsePercentageInputToBasisPoints(value);
    if (basisPoints === null) {
        return options.required ? 'Informe um percentual válido (ex: 50,00%).' : undefined;
    }

    if (options.minBasisPoints !== undefined && basisPoints < options.minBasisPoints) {
        return `O percentual mínimo permitido é ${formatBasisPointsToPercentageInput(options.minBasisPoints)}%.`;
    }

    if (options.maxBasisPoints !== undefined && basisPoints > options.maxBasisPoints) {
        return `O percentual máximo permitido é ${formatBasisPointsToPercentageInput(options.maxBasisPoints)}%.`;
    }

    return undefined;
}

export function applyAstraInputMask(value: string, mask?: AstraInputMask): string {
    if (! mask) {
        return value;
    }

    switch (mask) {
        case 'email':
            return normalizeEmailInput(value);
        case 'phone':
            return formatInternationalPhone(value);
        case 'date':
            return formatBrazilianDate(value);
        case 'datetime':
            return formatBrazilianDateTime(value);
        case 'cpf':
            return formatCpfInput(value);
        case 'currency':
            return formatBrazilianCurrencyInput(value);
        case 'percentage':
            return formatBrazilianPercentageInput(value);
    }
}
