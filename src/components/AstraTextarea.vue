<script setup lang="ts">
import { computed } from 'vue';
import {
    normalizeFieldErrors,
    type AstraValidationErrorInput,
    type LaravelValidationErrorsMap,
} from '../utils/laravelValidation';
import VoltTextarea from '../volt/textarea/Textarea.vue';
import AstraFieldError from './AstraFieldError.vue';

interface Props {
    id?: string;
    name?: string;
    label?: string;
    modelValue?: string;
    placeholder?: string;
    rows?: number;
    error?: AstraValidationErrorInput;
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null;
    invalid?: boolean;
    disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    id: undefined,
    name: undefined,
    label: undefined,
    modelValue: '',
    placeholder: undefined,
    rows: 3,
    error: undefined,
    errors: undefined,
    invalid: false,
    disabled: false,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
}>();

const resolvedErrors = computed(() => normalizeFieldErrors(props.error, props.errors, props.name));
const firstError = computed(() => resolvedErrors.value[0]);
const hasError = computed(() => resolvedErrors.value.length > 0);
const isInvalid = computed(() => Boolean(props.invalid || hasError.value));
</script>

<template>
    <div class="flex flex-col gap-1.5 w-full">
        <label v-if="label || $slots.label" :for="id" class="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
            <slot name="label">{{ label }}</slot>
        </label>
        <VoltTextarea
            :id="id"
            :name="name"
            :model-value="modelValue"
            :placeholder="placeholder"
            :rows="rows"
            :disabled="disabled"
            :invalid="isInvalid"
            fluid
            @update:model-value="emit('update:modelValue', $event ?? '')"
        />
        <slot
            v-if="hasError || $slots.error"
            name="error"
            :error="firstError"
            :errors="resolvedErrors"
            :has-error="hasError"
        >
            <AstraFieldError v-if="hasError" :errors="resolvedErrors" />
        </slot>
    </div>
</template>
