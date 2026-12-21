<template>
    <Button
        v-bind="forwardedAttrs"
        unstyled
        :pt="resolvedPt"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </Button>
</template>

<script setup lang="ts">
import { twMerge } from 'tailwind-merge';
import Button, { type ButtonPassThroughOptions, type ButtonProps } from 'primevue/button';
import { computed, useAttrs } from 'vue';
import { ButtonSize, ButtonVariant } from '../../enums/ButtonEnum';
import { ButtonSizeMap, ButtonStyleMap, ButtonSubtleStyleMap } from '../../tokens/styles';
import { ptViewMerge } from '../utils';

defineOptions({
    inheritAttrs: false,
});

interface Props extends /* @vue-ignore */ ButtonProps {
    variant?: string;
    severity?: string;
    size?: string;
    subtle?: boolean;
    fullWidth?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    variant: undefined,
    severity: undefined,
    size: undefined,
    subtle: false,
    fullWidth: false,
});

const attrs = useAttrs();

const forwardedAttrs = computed(() => {
    const { class: _class, pt: _pt, ...rest } = attrs;
    return rest;
});

const computedVariantClasses = computed(() => {
    const raw = props.variant || props.severity;
    let v = raw ? String(raw).toLowerCase() : 'primary';

    // Danger actions must always remain solid for clear visual affordance.
    if (v !== ButtonVariant.DANGER) {
        if (props.outlined || v === 'outlined') v = ButtonVariant.OUTLINE;
        if (props.text || v === 'text') v = ButtonVariant.GHOST;
        if (props.link || v === 'link') v = ButtonVariant.LINK;
    }

    const variantKey = v as ButtonVariant;
    if (variantKey !== ButtonVariant.DANGER && props.subtle && ButtonSubtleStyleMap[variantKey]) {
        return ButtonSubtleStyleMap[variantKey]!;
    }

    return ButtonStyleMap[variantKey] ?? ButtonStyleMap[ButtonVariant.PRIMARY];
});

const computedSizeClasses = computed(() => {
    const s = props.size ? String(props.size).toLowerCase() : 'md';
    if (s === 'small') return ButtonSizeMap[ButtonSize.SM];
    if (s === 'large') return ButtonSizeMap[ButtonSize.LG];
    return ButtonSizeMap[s as ButtonSize] ?? ButtonSizeMap[ButtonSize.MD];
});

const resolvedPt = computed<ButtonPassThroughOptions>(() => {
    const baseRoot = `inline-flex cursor-pointer select-none items-center justify-center overflow-hidden relative font-bold
        transition-all active:scale-[0.99] border
        focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-[var(--color-base)]
        disabled:opacity-50 disabled:pointer-events-none
        ${computedSizeClasses.value}
        ${computedVariantClasses.value}
        ${props.fullWidth ? 'w-full' : ''}`;

    const customPt = (attrs.pt as ButtonPassThroughOptions) || {};

    return {
        root: twMerge(baseRoot, attrs.class as string | undefined),
        loadingIcon: 'animate-spin',
        icon: 'p-right:order-1 p-bottom:order-2',
        label: 'font-medium p-icon-only:invisible p-icon-only:w-0',
        pcBadge: {
            root: 'min-w-4 h-4 leading-4 bg-primary-contrast rounded-full text-primary text-xs font-bold',
        },
        ...customPt,
    };
});
</script>
