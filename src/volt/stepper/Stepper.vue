<template>
    <Stepper
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <slot />
    </Stepper>
</template>

<script setup lang="ts">
import Stepper, { type StepperPassThroughOptions, type StepperProps } from 'primevue/stepper';
import { ref } from 'vue';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ StepperProps {}
defineProps<Props>();

const theme = ref<StepperPassThroughOptions>({
    root: 'w-full',
    separator: 'hidden',
});
</script>
