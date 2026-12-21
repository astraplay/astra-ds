<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
    normalizeFieldErrors,
    type AstraValidationErrorInput,
    type LaravelValidationErrorsMap,
} from '../utils/laravelValidation';
import AstraFieldError from './AstraFieldError.vue';
import AstraInput from './AstraInput.vue';

interface Props {
    id: string;
    name?: string;
    label?: string;
    modelValue: string;
    error?: AstraValidationErrorInput;
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null;
    invalid?: boolean;
    disabled?: boolean;
    swatches?: string[];
}

const props = withDefaults(defineProps<Props>(), {
    name: undefined,
    label: undefined,
    error: undefined,
    errors: undefined,
    invalid: false,
    disabled: false,
    swatches: () => [],
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
}>();

const resolvedErrors = computed(() => normalizeFieldErrors(props.error, props.errors, props.name));
const firstError = computed(() => resolvedErrors.value[0]);
const hasError = computed(() => resolvedErrors.value.length > 0);
const isInvalid = computed(() => Boolean(props.invalid || hasError.value));

const hexInput = ref(props.modelValue);

watch(
    () => props.modelValue,
    (next) => {
        hexInput.value = next;
    },
);

function normalizeHex(raw: string): string | null {
    const trimmed = raw.trim();
    const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
    if (/^#[0-9a-fA-F]{6}$/.test(withHash)) {
        return withHash.toLowerCase();
    }
    return null;
}

function handleNativeColorInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    if (!target) {
        return;
    }
    const normalized = normalizeHex(target.value);
    if (normalized) {
        hexInput.value = normalized;
        emit('update:modelValue', normalized);
    }
}

function handleTextChange(raw: string): void {
    hexInput.value = raw;
    const normalized = normalizeHex(raw);
    if (normalized) {
        emit('update:modelValue', normalized);
    }
}
</script>

<template>
    <div class="flex flex-col gap-1.5 w-full">
        <label v-if="label || $slots.label" :for="id" class="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
            <slot name="label">{{ label }}</slot>
        </label>

        <div class="flex items-center gap-2">
            <label
                :for="`${id}_swatch`"
                class="relative w-10 h-9 rounded-xl border border-slate-300/90 dark:border-white/15 overflow-hidden shrink-0 cursor-pointer shadow-2xs"
                :style="{ backgroundColor: modelValue }"
            >
                <input
                    :id="`${id}_swatch`"
                    type="color"
                    :value="modelValue"
                    :disabled="disabled"
                    class="opacity-0 w-full h-full cursor-pointer"
                    :aria-label="label || 'Selecionar cor'"
                    @input="handleNativeColorInput"
                />
            </label>

            <div class="flex-1 min-w-0">
                <AstraInput
                    :id="id"
                    :name="name"
                    :model-value="hexInput"
                    placeholder="#2563eb"
                    :invalid="isInvalid"
                    :disabled="disabled"
                    @update:model-value="handleTextChange"
                />
            </div>
        </div>

        <div v-if="swatches.length > 0" class="flex flex-wrap items-center gap-1.5 pt-0.5">
            <button
                v-for="swatch in swatches"
                :key="swatch"
                type="button"
                :disabled="disabled"
                class="w-5 h-5 rounded-full border border-slate-300/80 dark:border-white/20 transition-transform hover:scale-110 cursor-pointer"
                :class="modelValue.toLowerCase() === swatch.toLowerCase() ? 'ring-2 ring-slate-900 dark:ring-white ring-offset-1' : ''"
                :style="{ backgroundColor: swatch }"
                :aria-label="`Aplicar cor ${swatch}`"
                @click="emit('update:modelValue', swatch)"
            />
        </div>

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
