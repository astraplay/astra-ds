<script setup lang="ts">
import { computed, ref } from 'vue';
import {
    AlignCenter,
    Crosshair,
    RotateCcw,
    ZoomIn,
    ZoomOut,
} from 'lucide-vue-next';
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import { sanitizeSafeUrl } from '../utils/urlSecurity';
import AstraBadge from './AstraBadge.vue';
import AstraButton from './AstraButton.vue';

interface FocalPreset {
    id: string;
    label: string;
    x: number;
    y: number;
    glyph: string;
}

interface Props {
    imageUrl: string;
    focusX?: number;
    focusY?: number;
    zoom?: number;
    minZoom?: number;
    maxZoom?: number;
    zoomStep?: number;
    disabled?: boolean;
    badgeText?: string | null;
    titleText?: string | null;
    subtitleText?: string | null;
}

const props = withDefaults(defineProps<Props>(), {
    focusX: 50,
    focusY: 50,
    zoom: 100,
    minZoom: 50,
    maxZoom: 250,
    zoomStep: 10,
    disabled: false,
    badgeText: null,
    titleText: null,
    subtitleText: null,
});

const emit = defineEmits<{
    (e: 'update:focusX', value: number): void;
    (e: 'update:focusY', value: number): void;
    (e: 'update:zoom', value: number): void;
    (e: 'reset'): void;
}>();

function normalizeOptionalText(value: string | null | undefined): string | null {
    if (typeof value !== 'string') {
        return null;
    }

    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
}

function clampNumericRange(value: number | null | undefined, fallback: number, min: number, max: number): number {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
        return fallback;
    }

    return Math.min(max, Math.max(min, Math.round(value)));
}

const canvasRef = ref<HTMLElement | null>(null);
const dragging = ref(false);

const FOCAL_PRESETS: readonly FocalPreset[] = [
    { id: 'top-left', label: 'Topo esquerda', x: 15, y: 15, glyph: '↖' },
    { id: 'top-center', label: 'Topo centro', x: 50, y: 15, glyph: '↑' },
    { id: 'top-right', label: 'Topo direita', x: 85, y: 15, glyph: '↗' },
    { id: 'middle-left', label: 'Centro esquerda', x: 15, y: 50, glyph: '←' },
    { id: 'center', label: 'Centralizar', x: 50, y: 50, glyph: '•' },
    { id: 'middle-right', label: 'Centro direita', x: 85, y: 50, glyph: '→' },
    { id: 'bottom-left', label: 'Base esquerda', x: 15, y: 85, glyph: '↙' },
    { id: 'bottom-center', label: 'Base centro', x: 50, y: 85, glyph: '↓' },
    { id: 'bottom-right', label: 'Base direita', x: 85, y: 85, glyph: '↘' },
];

const KEYBOARD_DELTA_MAP: Record<string, { dx: number; dy: number }> = {
    ArrowLeft: { dx: -1, dy: 0 },
    ArrowRight: { dx: 1, dy: 0 },
    ArrowUp: { dx: 0, dy: -1 },
    ArrowDown: { dx: 0, dy: 1 },
};

const safeUrl = computed(() => sanitizeSafeUrl(props.imageUrl));

const bannerContent = computed(() => {
    const badgeText = normalizeOptionalText(props.badgeText);
    const titleText = normalizeOptionalText(props.titleText);
    const subtitleText = normalizeOptionalText(props.subtitleText);

    return {
        badgeText,
        titleText,
        subtitleText,
        hasTextContent: Boolean(badgeText || titleText || subtitleText),
    };
});

const presentation = computed(() => {
    const focusX = clampNumericRange(props.focusX, 50, 0, 100);
    const focusY = clampNumericRange(props.focusY, 50, 0, 100);
    const zoom = clampNumericRange(props.zoom, 100, props.minZoom, props.maxZoom);
    const scale = Number((zoom / 100).toFixed(2));
    const focalPoint = `${focusX}% ${focusY}%`;

    return {
        focusX,
        focusY,
        zoom,
        scale,
        objectPosition: focalPoint,
        transformOrigin: focalPoint,
        transform: `scale(${scale})`,
        isZoomedOut: zoom < 100,
    };
});

function clampPercent(value: number): number {
    return Math.min(100, Math.max(0, Math.round(value)));
}

function clampZoom(value: number): number {
    return Math.min(props.maxZoom, Math.max(props.minZoom, Math.round(value)));
}

function updateFocusPoint(x: number, y: number): void {
    if (props.disabled) {
        return;
    }

    emit('update:focusX', clampPercent(x));
    emit('update:focusY', clampPercent(y));
}

function updateFocusFromPointer(event: PointerEvent): void {
    const el = canvasRef.value;
    if (!el || props.disabled) {
        return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
        return;
    }

    const xPercent = ((event.clientX - rect.left) / rect.width) * 100;
    const yPercent = ((event.clientY - rect.top) / rect.height) * 100;
    updateFocusPoint(xPercent, yPercent);
}

function handlePointerDown(event: PointerEvent): void {
    if (props.disabled) {
        return;
    }

    dragging.value = true;
    const target = event.currentTarget as HTMLElement | null;
    target?.setPointerCapture?.(event.pointerId);
    updateFocusFromPointer(event);
}

function handlePointerMove(event: PointerEvent): void {
    if (!dragging.value || props.disabled) {
        return;
    }

    updateFocusFromPointer(event);
}

function handlePointerUp(event: PointerEvent): void {
    if (!dragging.value) {
        return;
    }

    dragging.value = false;
    const target = event.currentTarget as HTMLElement | null;
    if (target?.hasPointerCapture?.(event.pointerId)) {
        target.releasePointerCapture(event.pointerId);
    }
}

function handleCanvasKeyDown(event: KeyboardEvent): void {
    if (props.disabled) {
        return;
    }

    const delta = KEYBOARD_DELTA_MAP[event.key];
    if (!delta) {
        return;
    }

    event.preventDefault();
    const multiplier = event.shiftKey ? 10 : 2;
    updateFocusPoint(
        presentation.value.focusX + delta.dx * multiplier,
        presentation.value.focusY + delta.dy * multiplier,
    );
}

function handleZoomStep(delta: number): void {
    if (props.disabled) {
        return;
    }

    emit('update:zoom', clampZoom(presentation.value.zoom + delta));
}

function handleZoomInput(event: Event): void {
    if (props.disabled) {
        return;
    }

    const input = event.target as HTMLInputElement;
    emit('update:zoom', clampZoom(Number(input.value)));
}

function handleFocusXInput(event: Event): void {
    if (props.disabled) {
        return;
    }

    const input = event.target as HTMLInputElement;
    emit('update:focusX', clampPercent(Number(input.value)));
}

function handleFocusYInput(event: Event): void {
    if (props.disabled) {
        return;
    }

    const input = event.target as HTMLInputElement;
    emit('update:focusY', clampPercent(Number(input.value)));
}

function handleCenterFocus(): void {
    updateFocusPoint(50, 50);
}

function handleResetAll(): void {
    if (props.disabled) {
        return;
    }

    emit('update:focusX', 50);
    emit('update:focusY', 50);
    emit('update:zoom', 100);
    emit('reset');
}

function isPresetActive(preset: FocalPreset): boolean {
    return (
        Math.abs(presentation.value.focusX - preset.x) <= 5
        && Math.abs(presentation.value.focusY - preset.y) <= 5
    );
}
</script>

<template>
    <div
        data-astra-image-focus-control="true"
        class="rounded-2xl border border-slate-200/90 dark:border-white/12 bg-slate-50/90 dark:bg-white/[0.03] p-4 flex flex-col gap-4"
    >
        <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
                <Crosshair class="w-4 h-4 text-slate-700 dark:text-slate-200 shrink-0" />
                <div class="min-w-0">
                    <h4 class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        Enquadramento, Foco & Zoom do Banner
                    </h4>
                    <p class="text-[11px] text-slate-500 dark:text-zinc-400">
                        Clique ou arraste sobre a imagem para definir o ponto focal e ajuste o zoom.
                    </p>
                </div>
            </div>

            <div class="flex items-center gap-1.5 shrink-0">
                <AstraBadge :variant="BadgeVariant.NEUTRAL" :size="BadgeSize.SM" class="font-mono tabular-nums">
                    X {{ presentation.focusX }}% · Y {{ presentation.focusY }}%
                </AstraBadge>
                <AstraBadge :variant="BadgeVariant.PRIMARY" :size="BadgeSize.SM" class="font-mono tabular-nums">
                    {{ presentation.zoom }}%
                </AstraBadge>
            </div>
        </div>

        <!-- Área Interativa de Ponto Focal (proporção de banner hero) -->
        <div
            ref="canvasRef"
            role="slider"
            tabindex="0"
            aria-label="Ponto focal do banner hero customizado"
            :aria-valuetext="`Foco horizontal ${presentation.focusX}% e vertical ${presentation.focusY}%`"
            data-testid="focus-canvas"
            class="relative h-44 sm:h-48 w-full overflow-hidden rounded-xl border border-slate-300/80 dark:border-white/15 bg-slate-950 select-none focus:outline-none focus:ring-2 focus:ring-slate-900/40 dark:focus:ring-white/40"
            :class="disabled ? 'opacity-70 cursor-not-allowed' : 'cursor-crosshair'"
            @pointerdown="handlePointerDown"
            @pointermove="handlePointerMove"
            @pointerup="handlePointerUp"
            @pointercancel="handlePointerUp"
            @keydown="handleCanvasKeyDown"
        >
            <img
                v-if="safeUrl && presentation.isZoomedOut"
                :src="safeUrl"
                alt=""
                aria-hidden="true"
                class="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-xl"
            />
            <img
                v-if="safeUrl"
                :src="safeUrl"
                alt="Prévia do ponto focal do banner hero"
                data-testid="focus-preview-image"
                class="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-100"
                :style="{
                    objectPosition: presentation.objectPosition,
                    transform: presentation.transform,
                    transformOrigin: presentation.transformOrigin,
                }"
            />
            <div
                v-if="bannerContent.hasTextContent"
                aria-hidden="true"
                class="pointer-events-none absolute inset-0"
                style="background-image: linear-gradient(to right, rgba(0,0,0,0.68), rgba(0,0,0,0.32));"
            />

            <!-- Grade sutil de terços para referência visual -->
            <div aria-hidden="true" class="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                <span class="border-r border-b border-white/15" />
                <span class="border-r border-b border-white/15" />
                <span class="border-b border-white/15" />
                <span class="border-r border-b border-white/15" />
                <span class="border-r border-b border-white/15" />
                <span class="border-b border-white/15" />
                <span class="border-r border-white/15" />
                <span class="border-r border-white/15" />
                <span />
            </div>

            <!-- Prévia contextual leve do texto sobre o banner (somente quando preenchido) -->
            <div
                v-if="bannerContent.hasTextContent"
                class="pointer-events-none relative z-10 flex h-full flex-col justify-end p-4 text-white/90"
            >
                <span
                    v-if="bannerContent.badgeText"
                    class="mb-1 inline-flex w-fit rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold backdrop-blur-xs"
                >
                    {{ bannerContent.badgeText }}
                </span>
                <p v-if="bannerContent.titleText" class="text-sm font-bold tracking-tight line-clamp-1">
                    {{ bannerContent.titleText }}
                </p>
                <p v-if="bannerContent.subtitleText" class="text-[11px] text-white/75 line-clamp-1">
                    {{ bannerContent.subtitleText }}
                </p>
            </div>

            <!-- Indicador visual do ponto focal -->
            <div
                aria-hidden="true"
                data-testid="focus-target-marker"
                class="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
                :style="{
                    left: `${presentation.focusX}%`,
                    top: `${presentation.focusY}%`,
                }"
            >
                <span class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-950/60 shadow-lg backdrop-blur-xs">
                    <span class="h-2 w-2 rounded-full bg-white" />
                </span>
            </div>
        </div>

        <!-- Controles 12 colunas: Posição Rápida (5 col) + Foco Fino & Zoom (7 col) -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div class="md:col-span-5 flex flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                        Alinhamento rápido
                    </span>
                    <AstraButton
                        type="button"
                        :variant="ButtonVariant.SECONDARY"
                        :size="ButtonSize.XS"
                        :disabled="disabled"
                        data-testid="focus-center-button"
                        @click="handleCenterFocus"
                    >
                        <AlignCenter class="w-3 h-3" />
                        Centralizar
                    </AstraButton>
                </div>

                <div class="grid grid-cols-3 gap-1.5 max-w-[168px]">
                    <AstraButton
                        v-for="preset in FOCAL_PRESETS"
                        :key="preset.id"
                        type="button"
                        :variant="isPresetActive(preset) ? ButtonVariant.PRIMARY : ButtonVariant.OUTLINE"
                        :size="ButtonSize.XS"
                        :disabled="disabled"
                        :title="preset.label"
                        :aria-label="preset.label"
                        :data-testid="`focus-preset-${preset.id}`"
                        class="!px-0 !py-1.5 font-mono text-xs"
                        @click="updateFocusPoint(preset.x, preset.y)"
                    >
                        {{ preset.glyph }}
                    </AstraButton>
                </div>
            </div>

            <div class="md:col-span-7 flex flex-col gap-3">
                <!-- Zoom In / Zoom Out -->
                <div class="flex flex-col gap-1.5">
                    <div class="flex items-center justify-between gap-2">
                        <label
                            for="astra_banner_zoom_slider"
                            class="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
                        >
                            Zoom da Imagem
                        </label>
                        <AstraButton
                            type="button"
                            :variant="ButtonVariant.GHOST"
                            :size="ButtonSize.XS"
                            :disabled="disabled || (presentation.focusX === 50 && presentation.focusY === 50 && presentation.zoom === 100)"
                            data-testid="focus-reset-all-button"
                            @click="handleResetAll"
                        >
                            <RotateCcw class="w-3 h-3" />
                            Resetar (50% · 50% · 100%)
                        </AstraButton>
                    </div>

                    <div class="flex items-center gap-2">
                        <AstraButton
                            type="button"
                            :variant="ButtonVariant.SECONDARY"
                            :size="ButtonSize.XS"
                            :disabled="disabled || presentation.zoom <= minZoom"
                            aria-label="Diminuir zoom (Zoom Out)"
                            title="Zoom Out"
                            data-testid="focus-zoom-out"
                            @click="handleZoomStep(-zoomStep)"
                        >
                            <ZoomOut class="w-3.5 h-3.5" />
                        </AstraButton>

                        <input
                            id="astra_banner_zoom_slider"
                            type="range"
                            :min="minZoom"
                            :max="maxZoom"
                            step="5"
                            :value="presentation.zoom"
                            :disabled="disabled"
                            aria-label="Nível de zoom do banner"
                            data-testid="focus-zoom-slider"
                            class="flex-1 accent-slate-900 dark:accent-white cursor-pointer"
                            @input="handleZoomInput"
                        />

                        <AstraButton
                            type="button"
                            :variant="ButtonVariant.SECONDARY"
                            :size="ButtonSize.XS"
                            :disabled="disabled || presentation.zoom >= maxZoom"
                            aria-label="Aumentar zoom (Zoom In)"
                            title="Zoom In"
                            data-testid="focus-zoom-in"
                            @click="handleZoomStep(zoomStep)"
                        >
                            <ZoomIn class="w-3.5 h-3.5" />
                        </AstraButton>
                    </div>

                    <div class="flex items-center justify-between text-[10px] font-mono tabular-nums text-slate-500 dark:text-zinc-400">
                        <span>Zoom out ({{ minZoom }}%)</span>
                        <AstraButton
                            type="button"
                            :variant="ButtonVariant.LINK"
                            :size="ButtonSize.XS"
                            :disabled="disabled"
                            data-testid="focus-zoom-100-button"
                            @click="emit('update:zoom', 100)"
                        >
                            Original (100%)
                        </AstraButton>
                        <span>Zoom in ({{ maxZoom }}%)</span>
                    </div>
                </div>

                <!-- Sliders Finos de Foco Horizontal & Vertical -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-200/80 dark:border-white/10">
                    <div class="flex flex-col gap-1">
                        <div class="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300">
                            <label for="astra_banner_focus_x_slider">Foco Horizontal (X)</label>
                            <span class="font-mono tabular-nums">{{ presentation.focusX }}%</span>
                        </div>
                        <input
                            id="astra_banner_focus_x_slider"
                            type="range"
                            min="0"
                            max="100"
                            step="1"
                            :value="presentation.focusX"
                            :disabled="disabled"
                            data-testid="focus-x-slider"
                            class="w-full accent-slate-900 dark:accent-white cursor-pointer"
                            @input="handleFocusXInput"
                        />
                    </div>

                    <div class="flex flex-col gap-1">
                        <div class="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300">
                            <label for="astra_banner_focus_y_slider">Foco Vertical (Y)</label>
                            <span class="font-mono tabular-nums">{{ presentation.focusY }}%</span>
                        </div>
                        <input
                            id="astra_banner_focus_y_slider"
                            type="range"
                            min="0"
                            max="100"
                            step="1"
                            :value="presentation.focusY"
                            :disabled="disabled"
                            data-testid="focus-y-slider"
                            class="w-full accent-slate-900 dark:accent-white cursor-pointer"
                            @input="handleFocusYInput"
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
