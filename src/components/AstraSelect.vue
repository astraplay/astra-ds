<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed } from 'vue';
import {
    normalizeFieldErrors,
    type AstraValidationErrorInput,
    type LaravelValidationErrorsMap,
} from '../utils/laravelValidation';
import VoltSelect from '../volt/select/Select.vue';
import AstraFieldError from './AstraFieldError.vue';

export interface Props<T extends Record<string, unknown> = Record<string, unknown>> {
    id?: string;
    name?: string;
    label?: string;
    modelValue?: unknown;
    options: T[];
    optionLabel?: string;
    optionValue?: string;
    placeholder?: string;
    filter?: boolean;
    showClear?: boolean;
    disabled?: boolean;
    error?: AstraValidationErrorInput;
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null;
    invalid?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

const props = withDefaults(defineProps<Props<T>>(), {
    id: undefined,
    name: undefined,
    label: undefined,
    modelValue: undefined,
    optionLabel: 'label',
    optionValue: 'value',
    placeholder: 'Selecione...',
    filter: true,
    showClear: false,
    disabled: false,
    error: undefined,
    errors: undefined,
    invalid: false,
    size: 'md',
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: unknown): void;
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
        <VoltSelect
            :id="id"
            :name="name"
            :model-value="modelValue"
            :options="options"
            :option-label="optionLabel"
            :option-value="optionValue"
            :placeholder="placeholder"
            :filter="filter"
            :show-clear="showClear"
            :disabled="disabled"
            :invalid="isInvalid"
            :size="size"
            @update:model-value="emit('update:modelValue', $event)"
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
