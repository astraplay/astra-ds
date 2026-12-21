<script setup lang="ts">
import { computed } from 'vue';
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { BadgeSizeMap, BadgeStyleMap } from '../tokens/styles';
import VoltTag from '../volt/tag/Tag.vue';

interface Props {
    variant?: BadgeVariant | `${BadgeVariant}` | 'brand' | 'slate' | 'error';
    size?: BadgeSize | `${BadgeSize}`;
    rounded?: boolean;
    dot?: boolean;
    dotColor?: string;
}

const props = withDefaults(defineProps<Props>(), {
    variant: BadgeVariant.PRIMARY,
    size: BadgeSize.MD,
    rounded: true,
    dot: false,
    dotColor: undefined,
});

const normalizedVariant = computed<BadgeVariant>(() => {
    switch (props.variant) {
        case 'brand':
            return BadgeVariant.PRIMARY;
        case 'slate':
            return BadgeVariant.SECONDARY;
        case 'error':
            return BadgeVariant.DANGER;
        default:
            return (props.variant as BadgeVariant) || BadgeVariant.PRIMARY;
    }
});

const variantClasses = computed(() => {
    return BadgeStyleMap[normalizedVariant.value] ?? BadgeStyleMap[BadgeVariant.PRIMARY];
});

const sizeClasses = computed(() => {
    return BadgeSizeMap[props.size as BadgeSize] ?? BadgeSizeMap[BadgeSize.MD];
});

const computedDotColor = computed(() => {
    if (props.dotColor) {
        return props.dotColor;
    }
    switch (normalizedVariant.value) {
        case BadgeVariant.SUCCESS:
            return 'bg-emerald-500';
        case 'warning':
            return 'bg-amber-500';
        case BadgeVariant.DANGER:
            return 'bg-rose-500';
        case BadgeVariant.INFO:
            return 'bg-sky-500';
        case BadgeVariant.AI:
            return 'bg-brand-500';
        case BadgeVariant.PURPLE:
            return 'bg-purple-500';
        default:
            return 'bg-slate-900 dark:bg-white';
    }
});
</script>

<template>
    <VoltTag
        data-astra-badge="true"
        :data-variant="normalizedVariant"
        :class="[
            variantClasses,
            sizeClasses,
            rounded ? 'rounded-full' : 'rounded-lg',
        ]"
    >
        <span v-if="dot" :class="['w-1.5 h-1.5 rounded-full shrink-0 animate-pulse', computedDotColor]" />
        <slot name="icon" />
        <slot />
    </VoltTag>
</template>
