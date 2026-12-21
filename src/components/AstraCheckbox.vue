<script setup lang="ts">
import VoltCheckbox from '../volt/checkbox/Checkbox.vue';

interface Props {
    id?: string;
    label?: string;
    modelValue?: boolean;
    disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
    id: undefined,
    label: undefined,
    modelValue: false,
    disabled: false,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: boolean): void;
}>();
</script>

<template>
    <label :for="id" class="inline-flex items-center gap-2.5 cursor-pointer select-none">
        <VoltCheckbox
            :input-id="id"
            :model-value="modelValue"
            :disabled="disabled"
            binary
            @update:model-value="emit('update:modelValue', Boolean($event))"
        />
        <span v-if="label || $slots.default" class="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <slot>{{ label }}</slot>
        </span>
    </label>
</template>
