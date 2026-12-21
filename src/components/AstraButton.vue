<script setup lang="ts">
import { computed, Fragment, useSlots, type VNode } from 'vue';
import { Loader2, Sparkles } from 'lucide-vue-next';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import { ButtonSizeMap, ButtonStyleMap, ButtonSubtleStyleMap } from '../tokens/styles';
import { sanitizeSafeUrl } from '../utils/urlSecurity';
import VoltButton from '../volt/button/Button.vue';

interface Props {
    type?: 'button' | 'submit' | 'reset';
    variant?: ButtonVariant | `${ButtonVariant}`;
    size?: ButtonSize | `${ButtonSize}`;
    disabled?: boolean;
    loading?: boolean;
    subtle?: boolean;
    href?: string;
    showAiIcon?: boolean;
    fullWidth?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    type: undefined,
    variant: ButtonVariant.PRIMARY,
    size: ButtonSize.MD,
    disabled: false,
    loading: false,
    subtle: false,
    href: undefined,
    showAiIcon: true,
    fullWidth: false,
});

const slots = useSlots();

const safeHref = computed(() => sanitizeSafeUrl(props.href));
const isLink = computed(() => Boolean(safeHref.value));

const computedType = computed<'button' | 'submit' | 'reset'>(() => {
    if (props.type) {
        return props.type;
    }

    if (
        props.variant === ButtonVariant.SECONDARY
        || props.variant === ButtonVariant.GHOST
        || props.variant === ButtonVariant.OUTLINE
    ) {
        return 'button';
    }

    return 'submit';
});

const computedVariantClasses = computed(() => {
    const key = props.variant as ButtonVariant;
    if (key !== ButtonVariant.DANGER && props.subtle && ButtonSubtleStyleMap[key]) {
        return ButtonSubtleStyleMap[key]!;
    }
    return ButtonStyleMap[key] ?? ButtonStyleMap[ButtonVariant.PRIMARY];
});

const computedSizeClasses = computed(() => {
    const key = props.size as ButtonSize;
    return ButtonSizeMap[key] ?? ButtonSizeMap[ButtonSize.MD];
});

function hasIconNode(nodes: VNode[]): boolean {
    for (const node of nodes) {
        if (!node) {
            continue;
        }
        const nodeType: unknown = node.type;
        if (
            nodeType === 'svg'
            || typeof nodeType === 'function'
            || (typeof nodeType === 'object' && nodeType !== null && nodeType !== Fragment)
        ) {
            return true;
        }
        if ((nodeType === Fragment || typeof nodeType === 'string') && Array.isArray(node.children)) {
            if (hasIconNode(node.children as VNode[])) {
                return true;
            }
        }
    }
    return false;
}

const hasCustomIcon = computed(() => {
    if (slots['icon-left']) {
        return true;
    }
    if (!slots.default) {
        return false;
    }
    return hasIconNode(slots.default());
});

const shouldRenderDefaultAiIcon = computed(() => {
    const isAi = props.variant === ButtonVariant.AI || String(props.variant).toLowerCase() === 'ai';
    return isAi && props.showAiIcon && !hasCustomIcon.value;
});

const aiIconSizeClasses = computed(() => {
    const s = String(props.size).toLowerCase();
    if (s === 'xs') return 'w-3 h-3';
    if (s === 'sm') return 'w-3.5 h-3.5';
    if (s === 'lg') return 'w-4 h-4 sm:w-5 sm:h-5';
    return 'w-4 h-4';
});
</script>

<template>
    <a
        v-if="isLink"
        :href="safeHref ?? undefined"
        data-astra-button="true"
        :data-variant="variant"
        :aria-disabled="disabled || loading ? 'true' : undefined"
        :class="[
            'inline-flex cursor-pointer select-none items-center justify-center font-bold border transition-all active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-[var(--color-base)]',
            computedSizeClasses,
            computedVariantClasses,
            fullWidth ? 'w-full' : '',
            disabled || loading ? 'opacity-50 pointer-events-none' : '',
        ]"
    >
        <Loader2 v-if="loading" class="w-4 h-4 animate-spin shrink-0" />
        <slot v-else name="icon-left" />
        <Sparkles
            v-if="shouldRenderDefaultAiIcon && !loading"
            :class="[aiIconSizeClasses, 'shrink-0 animate-pulse']"
        />
        <slot />
        <slot name="icon-right" />
    </a>

    <VoltButton
        v-else
        data-astra-button="true"
        :data-variant="variant"
        :type="computedType"
        :disabled="disabled || loading"
        :variant="variant"
        :size="size"
        :subtle="subtle"
        :full-width="fullWidth"
    >
        <Loader2 v-if="loading" class="w-4 h-4 animate-spin shrink-0" />
        <slot v-else name="icon-left" />
        <Sparkles
            v-if="shouldRenderDefaultAiIcon && !loading"
            :class="[aiIconSizeClasses, 'shrink-0 animate-pulse']"
        />
        <slot />
        <slot name="icon-right" />
    </VoltButton>
</template>
