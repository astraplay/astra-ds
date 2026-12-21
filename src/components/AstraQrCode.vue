<script setup lang="ts">
import { computed } from 'vue';
import { generateQrCodeMatrix } from '../utils/qrCodeMatrix';

interface Props {
    value: string;
    size?: number;
    quietZone?: number;
    ariaLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
    size: 208,
    quietZone: 4,
    ariaLabel: 'QR Code para leitura no Microsoft Authenticator',
});

const matrix = computed(() => generateQrCodeMatrix(props.value));

const viewBoxSize = computed(() => matrix.value.size + props.quietZone * 2);

const pathData = computed(() => {
    const parts: string[] = [];
    const { modules, size } = matrix.value;
    const offset = props.quietZone;

    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (modules[r]![c]) {
                parts.push(`M${c + offset} ${r + offset}h1v1h-1z`);
            }
        }
    }

    return parts.join('');
});
</script>

<template>
    <div
        class="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/15"
    >
        <svg
            :width="size"
            :height="size"
            :viewBox="`0 0 ${viewBoxSize} ${viewBoxSize}`"
            shape-rendering="crispEdges"
            role="img"
            :aria-label="ariaLabel"
            class="block h-auto max-w-full bg-white text-slate-950"
            data-astra-qrcode="true"
        >
            <rect :width="viewBoxSize" :height="viewBoxSize" fill="#ffffff" />
            <path :d="pathData" fill="#0f172a" />
        </svg>
    </div>
</template>
