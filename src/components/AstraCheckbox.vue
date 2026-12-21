<script setup lang="ts">
import { computed } from 'vue';
import {
    normalizeFieldErrors,
    type AstraValidationErrorInput,
    type LaravelValidationErrorsMap,
} from '../utils/laravelValidation';
import VoltCheckbox from '../volt/checkbox/Checkbox.vue';
import AstraFieldError from './AstraFieldError.vue';

interface Props {
    id?: string;
    name?: string;
    label?: string;
    modelValue?: boolean;
    error?: AstraValidationErrorInput;
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null;
    invalid?: boolean;
    disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    id: undefined,
    name: undefined,
    label: undefined,
    modelValue: false,
    error: undefined,
    errors: undefined,
    invalid: false,
    disabled: false,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: boolean): void;
}>();

const resolvedErrors = computed(() => normalizeFieldErrors(props.error, props.errors, props.name));
const firstError = computed(() => resolvedErrors.value[0]);
const hasError = computed(() => resolvedErrors.value.length > 0);
const isInvalid = computed(() => Boolean(props.invalid || hasError.value));
</script>

<template>
    <div class="inline-flex flex-col gap-1.5">
        <label :for="id" class="inline-flex items-center gap-2.5 cursor-pointer select-none">
            <VoltCheckbox
                :input-id="id"
                :name="name"
                :model-value="modelValue"
                :disabled="disabled"
                :invalid="isInvalid"
                binary
                @update:model-value="emit('update:modelValue', Boolean($event))"
            />
            <span v-if="label || $slots.default" class="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <slot>{{ label }}</slot>
            </span>
        </label>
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
