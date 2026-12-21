<script setup lang="ts">
import VoltTextarea from '../volt/textarea/Textarea.vue';

interface Props {
    id?: string;
    label?: string;
    modelValue?: string;
    placeholder?: string;
    rows?: number;
    error?: string;
    disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
    id: undefined,
    label: undefined,
    modelValue: '',
    placeholder: undefined,
    rows: 3,
    error: undefined,
    disabled: false,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
}>();
</script>

<template>
    <div class="flex flex-col gap-1.5 w-full">
        <label v-if="label" :for="id" class="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
            {{ label }}
        </label>
        <VoltTextarea
            :id="id"
            :model-value="modelValue"
            :placeholder="placeholder"
            :rows="rows"
            :disabled="disabled"
            :invalid="Boolean(error)"
            fluid
            @update:model-value="emit('update:modelValue', $event ?? '')"
        />
        <p v-if="error" class="text-xs text-rose-600 dark:text-rose-400">
            {{ error }}
        </p>
    </div>
</template>
