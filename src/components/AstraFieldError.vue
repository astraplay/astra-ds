<script setup lang="ts">
import { computed } from 'vue';
import {
    normalizeFieldErrors,
    type AstraValidationErrorInput,
    type LaravelValidationErrorsMap,
} from '../utils/laravelValidation';

interface Props {
    error?: AstraValidationErrorInput;
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null;
    fieldName?: string;
    align?: 'left' | 'center' | 'right';
}

const props = withDefaults(defineProps<Props>(), {
    error: undefined,
    errors: undefined,
    fieldName: undefined,
    align: 'left',
});

const messages = computed(() => normalizeFieldErrors(props.error, props.errors, props.fieldName));

const alignClass = computed(() => {
    if (props.align === 'center') {
        return 'text-center';
    }
    if (props.align === 'right') {
        return 'text-right';
    }
    return 'text-left';
});
</script>

<template>
    <div
        v-if="messages.length > 0"
        data-astra-field-error="true"
        role="alert"
        :class="['text-xs text-rose-600 dark:text-rose-400 space-y-0.5', alignClass]"
    >
        <p v-for="(message, index) in messages" :key="index">
            {{ message }}
        </p>
    </div>
</template>
