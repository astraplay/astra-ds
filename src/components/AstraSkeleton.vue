<script setup lang="ts">
import { computed } from 'vue';

export type SkeletonShape = 'rect' | 'circle' | 'pill' | 'text';

interface Props {
    shape?: SkeletonShape;
    width?: string;
    height?: string;
    animated?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    shape: 'rect',
    width: undefined,
    height: undefined,
    animated: true,
});

const shapeClass = computed(() => {
    switch (props.shape) {
        case 'circle':
        case 'pill':
            return 'rounded-full';
        case 'text':
            return 'rounded-md h-4';
        case 'rect':
        default:
            return 'rounded-xl';
    }
});

const inlineStyle = computed(() => ({
    width: props.width,
    height: props.height,
}));
</script>

<template>
    <div
        data-astra-skeleton="true"
        :data-shape="shape"
        aria-hidden="true"
        :class="[
            'astra-skeleton-surface shrink-0',
            animated ? 'astra-skeleton-animated' : '',
            shapeClass,
        ]"
        :style="inlineStyle"
    />
</template>
