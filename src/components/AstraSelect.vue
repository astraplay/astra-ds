<script setup lang="ts" generic="T extends Record<string, unknown>">
import VoltSelect from '../volt/select/Select.vue';

export interface Props<T extends Record<string, unknown> = Record<string, unknown>> {
    id?: string;
    label?: string;
    modelValue?: unknown;
    options: T[];
    optionLabel?: string;
    optionValue?: string;
    placeholder?: string;
    filter?: boolean;
    showClear?: boolean;
    disabled?: boolean;
    error?: string;
    size?: 'sm' | 'md' | 'lg';
}

withDefaults(defineProps<Props<T>>(), {
    id: undefined,
    label: undefined,
    modelValue: undefined,
    optionLabel: 'label',
    optionValue: 'value',
    placeholder: 'Selecione...',
    filter: true,
    showClear: false,
    disabled: false,
    error: undefined,
    size: 'md',
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: unknown): void;
}>();
</script>

<template>
    <div class="flex flex-col gap-1.5 w-full">
        <label v-if="label" :for="id" class="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
            {{ label }}
        </label>
        <VoltSelect
            :id="id"
            :model-value="modelValue"
            :options="options"
            :option-label="optionLabel"
            :option-value="optionValue"
            :placeholder="placeholder"
            :filter="filter"
            :show-clear="showClear"
            :disabled="disabled"
            :invalid="Boolean(error)"
            :size="size"
            @update:model-value="emit('update:modelValue', $event)"
        />
        <p v-if="error" class="text-xs text-rose-600 dark:text-rose-400">
            {{ error }}
        </p>
    </div>
</template>
