import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import { InputSize, InputState } from '../enums/InputEnum';
import { PanelPadding, PanelVariant } from '../enums/PanelEnum';

export const ButtonStyleMap: Record<ButtonVariant, string> = {
    [ButtonVariant.PRIMARY]: 'bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white dark:bg-white dark:hover:bg-zinc-100 dark:active:bg-zinc-200 dark:text-slate-950 border-transparent focus:ring-slate-900/30 dark:focus:ring-white/40 shadow-xs',
    [ButtonVariant.SECONDARY]: 'bg-[var(--bg-control)] hover:bg-[var(--bg-control-hover)] active:bg-[var(--bg-control-hover)] text-[var(--text-main)] border-[var(--border-control)] hover:border-[var(--border-control-hover)] focus:ring-slate-900/20 dark:focus:ring-white/25 shadow-2xs',
    [ButtonVariant.ACCENT]: 'bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white dark:bg-brand-500 dark:hover:bg-brand-400 dark:active:bg-brand-600 dark:text-white border-transparent focus:ring-brand-500/40 shadow-xs',
    [ButtonVariant.DANGER]: 'bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white dark:bg-rose-500 dark:hover:bg-rose-400 dark:active:bg-rose-600 dark:text-white border-transparent focus:ring-rose-500/40 shadow-xs',
    [ButtonVariant.AI]: 'bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white dark:bg-brand-500 dark:hover:bg-brand-400 border-transparent focus:ring-brand-500/40 shadow-xs',
    [ButtonVariant.GHOST]: 'bg-transparent hover:bg-slate-900/[0.06] dark:hover:bg-white/10 text-slate-700 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white border-transparent focus:ring-slate-400/30 dark:focus:ring-white/25',
    [ButtonVariant.OUTLINE]: 'bg-transparent hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.06] text-slate-800 dark:text-slate-200 border-slate-300 dark:border-white/20 hover:border-slate-400 dark:hover:border-white/35 focus:ring-slate-900/20 dark:focus:ring-white/30',
    [ButtonVariant.LINK]: 'bg-transparent hover:underline text-slate-900 dark:text-white hover:text-slate-800 dark:hover:text-zinc-200 border-transparent focus:ring-slate-900/20 dark:focus:ring-white/30 p-0 shadow-none',
    [ButtonVariant.CONTRAST]: 'bg-slate-950 hover:bg-slate-900 active:bg-slate-800 text-white border-slate-950 dark:bg-white dark:hover:bg-zinc-100 dark:text-slate-950 focus:ring-slate-950/30 dark:focus:ring-white/40 shadow-xs',
};

export const ButtonSubtleStyleMap: Partial<Record<ButtonVariant, string>> = {
    [ButtonVariant.ACCENT]: 'bg-brand-50/80 hover:bg-brand-100/90 text-brand-700 border-brand-200/80 dark:bg-brand-500/15 dark:hover:bg-brand-500/25 dark:text-brand-300 dark:border-brand-500/30 focus:ring-brand-500/30 shadow-none',
};

export const ButtonSizeMap: Record<ButtonSize, string> = {
    [ButtonSize.XS]: 'px-2.5 py-1 text-[11px] rounded-lg gap-1',
    [ButtonSize.SM]: 'px-3 py-1.5 text-xs rounded-xl gap-1.5',
    [ButtonSize.MD]: 'px-4 py-2 text-xs sm:text-sm rounded-xl gap-2',
    [ButtonSize.LG]: 'px-5 py-2.5 text-sm sm:text-base rounded-2xl gap-2.5',
};

export const BadgeStyleMap: Record<BadgeVariant, string> = {
    [BadgeVariant.PRIMARY]: 'bg-slate-900/90 text-white border-slate-900 dark:bg-white/15 dark:text-slate-200 dark:border-white/20',
    [BadgeVariant.SECONDARY]: 'bg-slate-100/90 text-slate-700 border-slate-200/90 dark:bg-white/[0.07] dark:text-zinc-300 dark:border-white/12',
    [BadgeVariant.SUCCESS]: 'bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    [BadgeVariant.WARNING]: 'bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    [BadgeVariant.DANGER]: 'bg-rose-50 text-rose-800 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    [BadgeVariant.INFO]: 'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
    [BadgeVariant.AI]: 'bg-brand-50 text-brand-700 border-brand-200/80 dark:bg-brand-500/15 dark:text-brand-300 dark:border-brand-500/30',
    [BadgeVariant.PURPLE]: 'bg-purple-50 text-purple-800 border-purple-200/80 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30',
    [BadgeVariant.NEUTRAL]: 'bg-slate-100 text-slate-700 border-slate-200/90 dark:bg-white/[0.07] dark:text-zinc-300 dark:border-white/12',
};

export const BadgeSizeMap: Record<BadgeSize, string> = {
    [BadgeSize.SM]: 'px-2 py-0.5 text-[11px]',
    [BadgeSize.MD]: 'px-2.5 py-0.5 text-xs',
    [BadgeSize.LG]: 'px-3 py-1 text-xs sm:text-sm',
};

export const InputSizeMap: Record<InputSize, string> = {
    [InputSize.SM]: 'px-3 py-1.5 text-xs rounded-xl',
    [InputSize.MD]: 'px-3.5 py-2 text-xs sm:text-sm rounded-xl',
    [InputSize.LG]: 'px-4 py-2.5 text-sm sm:text-base rounded-2xl',
};

export const InputStateMap: Record<InputState, string> = {
    [InputState.DEFAULT]: 'border-slate-300/90 dark:border-white/15 focus:border-slate-900 dark:focus:border-white/80 focus:ring-slate-900/10 dark:focus:ring-white/15 text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-zinc-400 bg-[var(--bg-input)]',
    [InputState.ERROR]: 'border-rose-400 dark:border-rose-500/70 focus:border-rose-600 focus:ring-rose-500/20 text-rose-900 dark:text-rose-200 placeholder:text-rose-400 dark:placeholder:text-rose-400/70 bg-rose-50/40 dark:bg-rose-950/25',
    [InputState.SUCCESS]: 'border-emerald-400 dark:border-emerald-500/70 focus:border-emerald-600 focus:ring-emerald-500/20 text-emerald-900 dark:text-emerald-200 bg-emerald-50/20 dark:bg-emerald-950/25',
};

export const CardVariantMap: Record<CardVariant, string> = {
    [CardVariant.DEFAULT]: 'rounded-2xl glass-card astra-liquid-glass',
    [CardVariant.HERO]: 'rounded-3xl bg-white dark:bg-[var(--bg-card)] text-slate-900 dark:text-slate-200 border border-slate-200/90 dark:border-white/[0.11] shadow-glass-card backdrop-blur-xl',
    [CardVariant.ACCENT]: 'rounded-2xl bg-slate-50/90 dark:bg-white/[0.045] border border-slate-200/90 dark:border-white/[0.10] shadow-2xs',
    [CardVariant.MUTED]: 'rounded-2xl bg-[var(--bg-card-muted)] border border-[var(--border-subtle)]',
    [CardVariant.AI_DARK]: 'rounded-3xl bg-slate-950 border border-white/12 shadow-glass-card text-white backdrop-blur-xl',
    [CardVariant.AI_GLOW]: 'rounded-2xl bg-white/95 dark:bg-[var(--bg-card)]/95 backdrop-blur-xl border border-brand-200/90 dark:border-brand-500/30 shadow-glass-card',
    [CardVariant.GLASS]: 'rounded-2xl glass-card astra-liquid-glass',
    [CardVariant.GLASS_ELEVATED]: 'rounded-3xl glass-surface astra-liquid-glass-elevated',
    [CardVariant.GLASS_DOCK]: 'rounded-2xl glass-dock',
    [CardVariant.OUTLINE]: 'rounded-2xl bg-transparent border border-slate-300/80 dark:border-white/15',
};

export const CardPaddingMap: Record<CardPadding, string> = {
    [CardPadding.NONE]: '',
    [CardPadding.SM]: 'p-4',
    [CardPadding.MD]: 'p-5 sm:p-6',
    [CardPadding.LG]: 'p-6 sm:p-8',
    [CardPadding.XL]: 'p-8 sm:p-10',
};

export type AstraSemanticTone = 'default' | 'muted' | 'success' | 'warning' | 'danger' | 'accent' | 'info';

export const SemanticTextToneMap: Record<AstraSemanticTone, string> = {
    default: 'text-slate-900 dark:text-[var(--text-main)]',
    muted: 'text-slate-500 dark:text-[var(--text-muted)]',
    success: 'text-emerald-600 dark:text-emerald-400',
    warning: 'text-amber-600 dark:text-amber-400',
    danger: 'text-rose-600 dark:text-rose-400',
    accent: 'text-brand-600 dark:text-brand-400',
    info: 'text-sky-600 dark:text-sky-400',
};

export const PanelVariantMap: Record<PanelVariant, string> = {
    [PanelVariant.DEFAULT]: 'rounded-3xl bg-white/95 dark:bg-[var(--bg-card)]/95 backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.11] shadow-glass-card',
    [PanelVariant.BORDERED]: 'rounded-2xl bg-white/95 dark:bg-[var(--bg-card)]/90 backdrop-blur-md border border-slate-200/90 dark:border-white/[0.11] shadow-soft-card',
    [PanelVariant.MUTED]: 'rounded-2xl bg-slate-50/90 dark:bg-[var(--bg-surface)]/85 backdrop-blur-md border border-slate-200/80 dark:border-white/[0.10]',
    [PanelVariant.ACCENT]: 'rounded-3xl bg-slate-50/85 dark:bg-white/[0.045] backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.11] shadow-glass-card',
};

export const PanelPaddingMap: Record<PanelPadding, string> = {
    [PanelPadding.NONE]: '',
    [PanelPadding.SM]: 'p-4',
    [PanelPadding.MD]: 'p-5 sm:p-6',
    [PanelPadding.LG]: 'p-6 sm:p-8',
    [PanelPadding.XL]: 'p-8 sm:p-10',
};
