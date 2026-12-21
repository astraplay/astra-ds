import { ref } from 'vue';

export type ThemeMode = 'light' | 'dark' | 'system';
export type BackgroundStyle = 'gradient' | 'grid' | 'neutral';

const STORAGE_KEY = 'astra-theme';
const BG_STORAGE_KEY = 'astra-bg-style';

const currentTheme = ref<ThemeMode>('system');
const backgroundStyle = ref<BackgroundStyle>('gradient');
const isDark = ref<boolean>(false);

let isInitialized = false;
let mediaQuery: MediaQueryList | null = null;

function isValidBackgroundStyle(val: unknown): val is BackgroundStyle {
    return val === 'gradient' || val === 'grid' || val === 'neutral';
}

function applyTheme(mode: ThemeMode): void {
    if (typeof document === 'undefined') {
        return;
    }

    const prefersDark = typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-color-scheme: dark)').matches;

    const resolvedDark = mode === 'dark' || (mode === 'system' && prefersDark);
    isDark.value = resolvedDark;

    const root = document.documentElement;
    root.classList.toggle('dark', resolvedDark);
    root.setAttribute('data-theme', resolvedDark ? 'dark' : 'light');
}

function applyBackgroundStyle(style: BackgroundStyle): void {
    if (typeof document === 'undefined') {
        return;
    }
    document.documentElement.setAttribute('data-bg-style', style);
}

function handleSystemChange(): void {
    if (currentTheme.value === 'system') {
        applyTheme('system');
    }
}

export function useTheme() {
    const initTheme = (): void => {
        if (typeof window === 'undefined') {
            return;
        }

        const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
        if (saved === 'light' || saved === 'dark' || saved === 'system') {
            currentTheme.value = saved;
        }

        const savedBg = window.localStorage.getItem(BG_STORAGE_KEY);
        if (isValidBackgroundStyle(savedBg)) {
            backgroundStyle.value = savedBg;
        }

        applyTheme(currentTheme.value);
        applyBackgroundStyle(backgroundStyle.value);

        if (!isInitialized && typeof window.matchMedia === 'function') {
            isInitialized = true;
            mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            mediaQuery.addEventListener?.('change', handleSystemChange);
        }
    };

    const setTheme = (mode: ThemeMode): void => {
        currentTheme.value = mode;
        if (typeof window !== 'undefined') {
            window.localStorage.setItem(STORAGE_KEY, mode);
        }
        applyTheme(mode);
    };

    const setBackgroundStyle = (style: BackgroundStyle): void => {
        backgroundStyle.value = style;
        if (typeof window !== 'undefined') {
            window.localStorage.setItem(BG_STORAGE_KEY, style);
        }
        applyBackgroundStyle(style);
    };

    const cycleBackgroundStyle = (): void => {
        const order: BackgroundStyle[] = ['gradient', 'grid', 'neutral'];
        const next = order[(order.indexOf(backgroundStyle.value) + 1) % order.length] ?? 'gradient';
        setBackgroundStyle(next);
    };

    return {
        theme: currentTheme,
        currentTheme,
        isDark,
        backgroundStyle,
        initTheme,
        setTheme,
        setBackgroundStyle,
        cycleBackgroundStyle,
    };
}
