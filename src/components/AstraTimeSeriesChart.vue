<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import AstraSkeleton from './AstraSkeleton.vue';

export interface AstraTimeSeriesPoint {
    key: string;
    timestamp: string;
    xLabel: string;
    tooltipTitle?: string;
    value: number;
    secondaryLabel?: string;
}

interface Props {
    points: AstraTimeSeriesPoint[];
    xAxisLabel?: string;
    yAxisLabel?: string;
    unitLabel?: string;
    chartType?: 'bar' | 'line';
    loading?: boolean;
    emptyText?: string;
}

const props = withDefaults(defineProps<Props>(), {
    xAxisLabel: 'Tempo',
    yAxisLabel: 'Quantidade',
    unitLabel: 'itens/min',
    chartType: 'bar',
    loading: false,
    emptyText: 'Nenhum dado registrado no período selecionado.',
});

const DEFAULT_SVG_W = 840;
const DEFAULT_SVG_H = 304;
const PLOT_LEFT = 60;
const PLOT_TOP = 18;
const PLOT_RIGHT_PADDING = 16;
const PLOT_BOTTOM_PADDING = 58;

const chartHostRef = ref<HTMLElement | null>(null);
const measuredWidth = ref<number>(DEFAULT_SVG_W);
const measuredHeight = ref<number>(DEFAULT_SVG_H);
const activeIndex = ref<number | null>(null);

let resizeObserver: ResizeObserver | null = null;

function syncHostDimensions(): void {
    const el = chartHostRef.value;
    if (!el) {
        return;
    }

    const rect = el.getBoundingClientRect();
    const nextWidth = Math.round(rect.width || el.clientWidth);
    const nextHeight = Math.round(rect.height || el.clientHeight);

    if (nextWidth > 200) {
        measuredWidth.value = nextWidth;
    }
    if (nextHeight > 120) {
        measuredHeight.value = nextHeight;
    }
}

function attachObserver(): void {
    resizeObserver?.disconnect();
    resizeObserver = null;

    const el = chartHostRef.value;
    if (!el) {
        return;
    }

    syncHostDimensions();

    if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
            syncHostDimensions();
        });
        resizeObserver.observe(el);
    }
}

watch(chartHostRef, () => {
    attachObserver();
});

onMounted(() => {
    attachObserver();
    if (typeof window !== 'undefined') {
        window.addEventListener('resize', syncHostDimensions);
    }
});

onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    resizeObserver = null;
    if (typeof window !== 'undefined') {
        window.removeEventListener('resize', syncHostDimensions);
    }
});

const svgWidth = computed(() => measuredWidth.value);
const svgHeight = computed(() => measuredHeight.value);
const plotRight = computed(() => Math.max(PLOT_LEFT + 120, svgWidth.value - PLOT_RIGHT_PADDING));
const plotBottom = computed(() => Math.max(PLOT_TOP + 100, svgHeight.value - PLOT_BOTTOM_PADDING));
const plotW = computed(() => plotRight.value - PLOT_LEFT);
const plotH = computed(() => plotBottom.value - PLOT_TOP);

const maxRawValue = computed(() =>
    props.points.reduce((acc, item) => Math.max(acc, Math.max(0, Number(item.value) || 0)), 0),
);

const yScale = computed(() => {
    const rawMax = maxRawValue.value;
    if (rawMax <= 0) {
        return { yMax: 4, ticks: [0, 1, 2, 3, 4] };
    }
    if (rawMax <= 4) {
        return {
            yMax: rawMax,
            ticks: Array.from({ length: rawMax + 1 }, (_, i) => i),
        };
    }

    const step = Math.ceil(rawMax / 4);
    const yMax = step * 4;
    return {
        yMax,
        ticks: [0, step, step * 2, step * 3, yMax],
    };
});

function yForValue(val: number): number {
    const safeVal = Math.max(0, Number(val) || 0);
    const ratio = Math.min(1, safeVal / Math.max(1, yScale.value.yMax));
    return plotBottom.value - ratio * plotH.value;
}

function xCenterForIndex(index: number): number {
    const count = props.points.length;
    if (count <= 0) {
        return PLOT_LEFT + plotW.value / 2;
    }
    if (props.chartType === 'line') {
        if (count === 1) {
            return PLOT_LEFT + plotW.value / 2;
        }
        return PLOT_LEFT + (index / (count - 1)) * plotW.value;
    }
    const slotW = plotW.value / count;
    return PLOT_LEFT + slotW * index + slotW / 2;
}

const barWidth = computed(() => {
    const count = Math.max(1, props.points.length);
    const slotW = plotW.value / count;
    return Math.max(4, Math.min(44, slotW * 0.66));
});

const hitSlotWidth = computed(() => {
    const count = Math.max(1, props.points.length);
    return plotW.value / count;
});

const plottedPoints = computed(() =>
    props.points.map((point, index) => {
        const x = xCenterForIndex(index);
        const y = yForValue(point.value);
        return {
            ...point,
            index,
            x,
            y,
            barHeight: Math.max(0, plotBottom.value - y),
        };
    }),
);

const linePointsAttr = computed(() =>
    plottedPoints.value.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' '),
);

const areaPointsAttr = computed(() => {
    if (plottedPoints.value.length === 0) {
        return '';
    }
    const first = plottedPoints.value[0]!;
    const last = plottedPoints.value[plottedPoints.value.length - 1]!;
    return [
        `${first.x.toFixed(1)},${plotBottom.value}`,
        ...plottedPoints.value.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`),
        `${last.x.toFixed(1)},${plotBottom.value}`,
    ].join(' ');
});

const xTickIndices = computed<number[]>(() => {
    const count = props.points.length;
    if (count === 0) {
        return [];
    }

    const maxTicks = Math.max(4, Math.min(14, Math.floor(plotW.value / 88)));
    if (count <= maxTicks) {
        return Array.from({ length: count }, (_, idx) => idx);
    }

    const indices = new Set<number>();
    for (let i = 0; i < maxTicks; i++) {
        indices.add(Math.round((i / (maxTicks - 1)) * (count - 1)));
    }
    return Array.from(indices).sort((a, b) => a - b);
});

const activePoint = computed(() => {
    if (activeIndex.value === null) {
        return null;
    }
    return plottedPoints.value[activeIndex.value] ?? null;
});

const tooltipLeftPercent = computed(() => {
    if (!activePoint.value) {
        return 50;
    }
    const rawPct = (activePoint.value.x / Math.max(1, svgWidth.value)) * 100;
    return Math.min(86, Math.max(14, rawPct));
});
</script>

<template>
    <div class="w-full flex flex-col gap-3">
        <div
            v-if="loading"
            data-testid="time-series-chart-loading"
            class="w-full rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/75 dark:bg-white/[0.02] p-5 flex flex-col gap-3"
        >
            <AstraSkeleton width="35%" height="14px" />
            <AstraSkeleton width="100%" height="220px" />
        </div>

        <div
            v-else-if="points.length === 0"
            data-testid="time-series-chart-empty"
            class="w-full rounded-2xl border border-dashed border-slate-300/80 dark:border-white/15 bg-slate-50/70 dark:bg-white/[0.02] px-6 py-12 text-center"
        >
            <p class="text-xs sm:text-sm font-medium text-slate-600 dark:text-zinc-400">
                {{ emptyText }}
            </p>
        </div>

        <div
            v-else
            data-testid="time-series-chart-container"
            class="relative w-full rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] px-2 py-3 sm:px-3 sm:py-4"
        >
            <!-- Tooltip interativo -->
            <div
                v-if="activePoint"
                data-testid="time-series-chart-tooltip"
                class="pointer-events-none absolute top-3 z-10 -translate-x-1/2 rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[var(--bg-card)]/95 backdrop-blur-xl px-3 py-2 shadow-glass-elevated text-xs min-w-[160px]"
                :style="{ left: `${tooltipLeftPercent}%` }"
            >
                <p class="font-mono text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                    {{ activePoint.tooltipTitle ?? activePoint.xLabel }}
                </p>
                <p class="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-[var(--text-main)]">
                    {{ activePoint.value.toLocaleString('pt-BR') }} {{ unitLabel }}
                </p>
                <p
                    v-if="activePoint.secondaryLabel"
                    class="mt-0.5 text-[11px] tabular-nums text-slate-600 dark:text-zinc-300"
                >
                    {{ activePoint.secondaryLabel }}
                </p>
            </div>

            <div ref="chartHostRef" class="w-full h-[280px] sm:h-[320px]">
                <svg
                    :viewBox="`0 0 ${svgWidth} ${svgHeight}`"
                    preserveAspectRatio="none"
                    class="w-full h-full block overflow-visible select-none"
                    role="img"
                    :aria-label="`${yAxisLabel} por ${xAxisLabel}`"
                >
                    <defs>
                        <linearGradient id="astraTimeSeriesAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="currentColor" stop-opacity="0.24" />
                            <stop offset="100%" stop-color="currentColor" stop-opacity="0.02" />
                        </linearGradient>
                    </defs>

                    <!-- Linhas de grade horizontais + ticks do Eixo Y -->
                    <g v-for="tick in yScale.ticks" :key="`y-${tick}`">
                        <line
                            :x1="PLOT_LEFT"
                            :y1="yForValue(tick)"
                            :x2="plotRight"
                            :y2="yForValue(tick)"
                            class="stroke-slate-200/90 dark:stroke-white/10"
                            stroke-width="1"
                            :stroke-dasharray="tick === 0 ? undefined : '3 4'"
                        />
                        <text
                            :x="PLOT_LEFT - 10"
                            :y="yForValue(tick) + 4"
                            text-anchor="end"
                            class="fill-slate-500 dark:fill-zinc-400 text-[11px] font-medium tabular-nums"
                        >
                            {{ tick.toLocaleString('pt-BR') }}
                        </text>
                    </g>

                    <!-- Linha vertical do Eixo Y -->
                    <line
                        data-testid="chart-y-axis"
                        :x1="PLOT_LEFT"
                        :y1="PLOT_TOP"
                        :x2="PLOT_LEFT"
                        :y2="plotBottom"
                        class="stroke-slate-300 dark:stroke-white/20"
                        stroke-width="1.25"
                    />

                    <!-- Título do Eixo Y -->
                    <text
                        data-testid="chart-y-axis-label"
                        :x="16"
                        :y="(PLOT_TOP + plotBottom) / 2"
                        :transform="`rotate(-90 16 ${(PLOT_TOP + plotBottom) / 2})`"
                        text-anchor="middle"
                        class="fill-slate-600 dark:fill-zinc-300 text-[11px] font-semibold"
                    >
                        {{ yAxisLabel }}
                    </text>

                    <!-- Linha horizontal do Eixo X -->
                    <line
                        data-testid="chart-x-axis"
                        :x1="PLOT_LEFT"
                        :y1="plotBottom"
                        :x2="plotRight"
                        :y2="plotBottom"
                        class="stroke-slate-300 dark:stroke-white/20"
                        stroke-width="1.25"
                    />

                    <!-- Ticks e rótulos de Tempo no Eixo X -->
                    <g v-for="idx in xTickIndices" :key="`x-${idx}`">
                        <line
                            :x1="plottedPoints[idx]!.x"
                            :y1="plotBottom"
                            :x2="plottedPoints[idx]!.x"
                            :y2="plotBottom + 5"
                            class="stroke-slate-300 dark:stroke-white/25"
                            stroke-width="1"
                        />
                        <text
                            :x="plottedPoints[idx]!.x"
                            :y="plotBottom + 20"
                            text-anchor="middle"
                            class="fill-slate-500 dark:fill-zinc-400 text-[11px] font-mono tabular-nums"
                        >
                            {{ plottedPoints[idx]!.xLabel }}
                        </text>
                    </g>

                    <!-- Título do Eixo X -->
                    <text
                        data-testid="chart-x-axis-label"
                        :x="PLOT_LEFT + plotW / 2"
                        :y="svgHeight - 8"
                        text-anchor="middle"
                        class="fill-slate-600 dark:fill-zinc-300 text-[11px] font-semibold"
                    >
                        {{ xAxisLabel }}
                    </text>

                    <!-- Crosshair vertical do ponto ativo -->
                    <line
                        v-if="activePoint"
                        :x1="activePoint.x"
                        :y1="PLOT_TOP"
                        :x2="activePoint.x"
                        :y2="plotBottom"
                        class="stroke-brand-500/45 dark:stroke-brand-400/45"
                        stroke-width="1"
                        stroke-dasharray="3 3"
                    />

                    <!-- Série em Barras -->
                    <g v-if="chartType === 'bar'" data-testid="chart-bars-layer">
                        <rect
                            v-for="pt in plottedPoints"
                            :key="`bar-${pt.key}`"
                            :x="pt.x - barWidth / 2"
                            :y="pt.value > 0 ? pt.y : plotBottom - 2"
                            :width="barWidth"
                            :height="pt.value > 0 ? Math.max(4, pt.barHeight) : 2"
                            rx="4"
                            :class="[
                                'transition-all duration-200',
                                pt.value > 0
                                    ? (activeIndex === pt.index
                                        ? 'fill-brand-700 dark:fill-brand-400'
                                        : 'fill-brand-600/90 dark:fill-brand-500/90')
                                    : 'fill-slate-300/80 dark:fill-white/15',
                            ]"
                        />
                    </g>

                    <!-- Série em Linha + Área -->
                    <g v-else data-testid="chart-line-layer" class="text-brand-600 dark:text-brand-400">
                        <polygon
                            v-if="plottedPoints.length > 1"
                            :points="areaPointsAttr"
                            fill="url(#astraTimeSeriesAreaGrad)"
                        />
                        <polyline
                            v-if="plottedPoints.length > 1"
                            :points="linePointsAttr"
                            fill="none"
                            class="stroke-brand-600 dark:stroke-brand-400"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        <circle
                            v-for="pt in plottedPoints"
                            :key="`dot-${pt.key}`"
                            :cx="pt.x"
                            :cy="pt.y"
                            :r="activeIndex === pt.index ? 5.5 : 3.5"
                            :class="[
                                'transition-all duration-150 stroke-white dark:stroke-[var(--bg-card)]',
                                pt.value > 0
                                    ? 'fill-brand-600 dark:fill-brand-400'
                                    : 'fill-slate-400 dark:fill-zinc-500',
                            ]"
                            stroke-width="1.5"
                        />
                    </g>

                    <!-- Áreas interativas invisíveis para hover/foco por coluna -->
                    <rect
                        v-for="pt in plottedPoints"
                        :key="`hit-${pt.key}`"
                        :data-testid="`chart-point-hit-${pt.index}`"
                        :x="chartType === 'line' && points.length > 1
                            ? Math.max(PLOT_LEFT, pt.x - hitSlotWidth / 2)
                            : PLOT_LEFT + hitSlotWidth * pt.index"
                        :y="PLOT_TOP"
                        :width="hitSlotWidth"
                        :height="plotH"
                        fill="transparent"
                        class="cursor-pointer focus:outline-none"
                        tabindex="0"
                        :aria-label="`${pt.tooltipTitle ?? pt.xLabel}: ${pt.value} ${unitLabel}`"
                        @mouseenter="activeIndex = pt.index"
                        @focus="activeIndex = pt.index"
                        @mouseleave="activeIndex = null"
                        @blur="activeIndex = null"
                    />
                </svg>
            </div>
        </div>
    </div>
</template>
