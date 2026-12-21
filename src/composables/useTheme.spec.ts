import { describe, it, expect, beforeEach } from 'vitest';
import { useTheme } from './useTheme';

describe('useTheme', () => {
    beforeEach(() => {
        window.localStorage.clear();
        document.documentElement.classList.remove('dark');
        document.documentElement.removeAttribute('data-theme');
    });

    it('applies dark theme and persists preference', () => {
        const { currentTheme, setTheme } = useTheme();
        setTheme('dark');

        expect(currentTheme.value).toBe('dark');
        expect(document.documentElement.classList.contains('dark')).toBe(true);
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
        expect(window.localStorage.getItem('astra-theme')).toBe('dark');
    });

    it('restores saved light theme on init', () => {
        window.localStorage.setItem('astra-theme', 'light');
        const { currentTheme, initTheme } = useTheme();
        initTheme();

        expect(currentTheme.value).toBe('light');
        expect(document.documentElement.classList.contains('dark')).toBe(false);
        expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });
});
