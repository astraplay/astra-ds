/**
 * Liquid Glass Design Tokens
 *
 * Surface translucency, specular highlight, and backdrop-blur presets.
 */
export const LiquidGlassTokens = {
    blur: {
        none: 'backdrop-blur-none',
        subtle: 'backdrop-blur-md',
        surface: 'backdrop-blur-xl',
        modal: 'backdrop-blur-2xl',
    },
    background: {
        base: 'bg-[var(--glass-bg-base)]',
        elevated: 'bg-[var(--glass-bg-elevated)]',
        modal: 'bg-[var(--glass-bg-modal)]',
        subtle: 'bg-[var(--glass-bg-subtle)]',
    },
    border: {
        default: 'border border-[var(--glass-border)]',
        specular: 'border-t border-t-[var(--glass-border-specular)]',
        subtle: 'border border-slate-200/70 dark:border-white/10',
    },
    shadow: {
        card: 'shadow-glass-card',
        dock: 'shadow-glass-dock',
        elevated: 'shadow-glass-elevated',
    },
    interaction: {
        press: 'active:scale-[0.98] transition-all duration-200',
        lift: 'hover:-translate-y-0.5 hover:shadow-glass-elevated transition-all duration-200',
        glow: 'hover:shadow-[0_0_24px_rgba(37,99,235,0.18)] dark:hover:shadow-[0_0_24px_rgba(255,255,255,0.12)] transition-shadow duration-300',
    },
} as const;

export const GlassSurfacePresets = {
    card: 'glass-card',
    surface: 'glass-surface',
    dock: 'glass-dock',
    modal: 'glass-modal',
} as const;
