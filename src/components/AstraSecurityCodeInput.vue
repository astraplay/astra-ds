<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import {
    normalizeFieldErrors,
    type AstraValidationErrorInput,
    type LaravelValidationErrorsMap,
} from '../utils/laravelValidation';
import AstraFieldError from './AstraFieldError.vue';

interface Props {
    id?: string;
    name?: string;
    label?: string;
    modelValue?: string;
    length?: number;
    groupSize?: number;
    numericOnly?: boolean;
    align?: 'center' | 'start';
    error?: AstraValidationErrorInput;
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null;
    invalid?: boolean;
    disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    id: 'security-code',
    name: undefined,
    label: undefined,
    modelValue: '',
    length: 8,
    groupSize: 4,
    numericOnly: false,
    align: 'center',
    error: undefined,
    errors: undefined,
    invalid: false,
    disabled: false,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
    (e: 'complete', value: string): void;
}>();

const slots = ref<string[]>(Array.from({ length: props.length }, () => ''));
const inputRefs = ref<Array<HTMLInputElement | null>>([]);

const resolvedErrors = computed(() => normalizeFieldErrors(props.error, props.errors, props.name));
const firstError = computed(() => resolvedErrors.value[0]);
const hasError = computed(() => resolvedErrors.value.length > 0);
const isInvalid = computed(() => Boolean(props.invalid || hasError.value));

function sanitizeAlphanumeric(raw: string): string {
    if (props.numericOnly) {
        return raw.replace(/[^0-9]/g, '');
    }
    return raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function syncSlotsFromModel(raw: string): void {
    const clean = sanitizeAlphanumeric(raw).slice(0, props.length);
    slots.value = Array.from({ length: props.length }, (_, index) => clean[index] ?? '');
}

watch(
    () => [props.modelValue, props.length] as const,
    ([newValue]) => {
        const currentClean = slots.value.join('');
        const nextClean = sanitizeAlphanumeric(newValue).slice(0, props.length);
        if (currentClean !== nextClean) {
            syncSlotsFromModel(newValue);
        }
    },
    { immediate: true },
);

const firstGroupIndices = computed(() =>
    Array.from({ length: Math.min(props.groupSize, props.length) }, (_, idx) => idx),
);

const secondGroupIndices = computed(() =>
    Array.from(
        { length: Math.max(0, props.length - props.groupSize) },
        (_, idx) => idx + props.groupSize,
    ),
);

function setInputRef(index: number, el: unknown): void {
    inputRefs.value[index] = el instanceof HTMLInputElement ? el : null;
}

function formatEmitValue(values: string[]): string {
    const clean = values.join('');
    if (!props.numericOnly && clean.length === props.length && props.groupSize > 0 && props.groupSize < props.length) {
        return `${clean.slice(0, props.groupSize)}-${clean.slice(props.groupSize)}`;
    }
    return clean;
}

function commitSlots(updated: string[]): void {
    slots.value = updated;
    const formatted = formatEmitValue(updated);
    emit('update:modelValue', formatted);
    if (updated.every((char) => char.length === 1)) {
        emit('complete', formatted);
    }
}

async function focusIndex(index: number): Promise<void> {
    await nextTick();
    const clamped = Math.max(0, Math.min(props.length - 1, index));
    const target = inputRefs.value[clamped];
    target?.focus();
    target?.select();
}

function handleInput(index: number, event: Event): void {
    const target = event.target as HTMLInputElement;
    const clean = sanitizeAlphanumeric(target.value);

    if (clean.length === 0) {
        const next = [...slots.value];
        next[index] = '';
        target.value = '';
        commitSlots(next);
        return;
    }

    if (clean.length === 1) {
        const next = [...slots.value];
        next[index] = clean;
        target.value = clean;
        commitSlots(next);
        if (index < props.length - 1) {
            void focusIndex(index + 1);
        }
        return;
    }

    applyPastedChars(index, clean);
}

function applyPastedChars(startIndex: number, cleanChars: string): void {
    if (cleanChars.length === 0) {
        return;
    }

    const next = [...slots.value];
    let lastWritten = startIndex;

    for (let offset = 0; offset < cleanChars.length; offset++) {
        const targetIndex = startIndex + offset;
        if (targetIndex >= props.length) {
            break;
        }
        next[targetIndex] = cleanChars[offset] ?? '';
        lastWritten = targetIndex;
    }

    commitSlots(next);

    const nextFocus = Math.min(props.length - 1, lastWritten + 1);
    void focusIndex(nextFocus);
}

function handlePaste(index: number, event: ClipboardEvent): void {
    event.preventDefault();
    if (props.disabled) {
        return;
    }

    const rawText = event.clipboardData?.getData('text') ?? '';
    const clean = sanitizeAlphanumeric(rawText);
    applyPastedChars(index, clean);
}

function handleKeydown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace') {
        event.preventDefault();
        const next = [...slots.value];
        if (next[index]) {
            next[index] = '';
            commitSlots(next);
            return;
        }
        if (index > 0) {
            next[index - 1] = '';
            commitSlots(next);
            void focusIndex(index - 1);
        }
        return;
    }

    if (event.key === 'ArrowLeft' && index > 0) {
        event.preventDefault();
        void focusIndex(index - 1);
        return;
    }

    if (event.key === 'ArrowRight' && index < props.length - 1) {
        event.preventDefault();
        void focusIndex(index + 1);
    }
}

defineExpose({
    focusFirst: () => focusIndex(0),
});
</script>

<template>
    <div class="flex flex-col gap-1.5 w-full">
        <label
            v-if="label"
            :for="`${id}-slot-0`"
            class="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300"
        >
            {{ label }}
        </label>

        <div
            class="flex flex-wrap items-center gap-2 sm:gap-2.5"
            :class="align === 'start' ? 'justify-start' : 'justify-center'"
            data-astra-security-slots-row="true"
        >
            <div class="flex items-center gap-1.5">
                <input
                    v-for="index in firstGroupIndices"
                    :id="`${id}-slot-${index}`"
                    :key="index"
                    :ref="(el) => setInputRef(index, el)"
                    type="text"
                    :inputmode="numericOnly ? 'numeric' : 'text'"
                    autocomplete="one-time-code"
                    maxlength="8"
                    :value="slots[index]"
                    :disabled="disabled"
                    :aria-label="`Dígito ${index + 1} do código de segurança`"
                    data-astra-security-slot="true"
                    class="h-11 w-9 sm:h-12 sm:w-10 rounded-xl border text-center font-mono text-base sm:text-lg font-bold uppercase tracking-wider transition-all focus:outline-none focus:ring-2"
                    :class="[
                        isInvalid
                            ? 'border-rose-400 bg-rose-50/60 text-rose-900 focus:border-rose-500 focus:ring-rose-500/30 dark:border-rose-500/60 dark:bg-rose-500/10 dark:text-rose-200'
                            : 'border-slate-300/90 bg-white/80 text-slate-900 focus:border-primary-500 focus:ring-primary-500/30 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:focus:border-primary-400',
                        disabled ? 'cursor-not-allowed opacity-60' : '',
                    ]"
                    @input="handleInput(index, $event)"
                    @paste="handlePaste(index, $event)"
                    @keydown="handleKeydown(index, $event)"
                />
            </div>

            <span
                v-if="secondGroupIndices.length > 0"
                aria-hidden="true"
                class="font-mono text-lg font-bold text-slate-400 dark:text-slate-500 select-none"
            >
                -
            </span>

            <div v-if="secondGroupIndices.length > 0" class="flex items-center gap-1.5">
                <input
                    v-for="index in secondGroupIndices"
                    :id="`${id}-slot-${index}`"
                    :key="index"
                    :ref="(el) => setInputRef(index, el)"
                    type="text"
                    :inputmode="numericOnly ? 'numeric' : 'text'"
                    autocomplete="one-time-code"
                    maxlength="8"
                    :value="slots[index]"
                    :disabled="disabled"
                    :aria-label="`Dígito ${index + 1} do código de segurança`"
                    data-astra-security-slot="true"
                    class="h-11 w-9 sm:h-12 sm:w-10 rounded-xl border text-center font-mono text-base sm:text-lg font-bold uppercase tracking-wider transition-all focus:outline-none focus:ring-2"
                    :class="[
                        isInvalid
                            ? 'border-rose-400 bg-rose-50/60 text-rose-900 focus:border-rose-500 focus:ring-rose-500/30 dark:border-rose-500/60 dark:bg-rose-500/10 dark:text-rose-200'
                            : 'border-slate-300/90 bg-white/80 text-slate-900 focus:border-primary-500 focus:ring-primary-500/30 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:focus:border-primary-400',
                        disabled ? 'cursor-not-allowed opacity-60' : '',
                    ]"
                    @input="handleInput(index, $event)"
                    @paste="handlePaste(index, $event)"
                    @keydown="handleKeydown(index, $event)"
                />
            </div>
        </div>

        <slot
            v-if="hasError || $slots.error"
            name="error"
            :error="firstError"
            :errors="resolvedErrors"
            :has-error="hasError"
        >
            <AstraFieldError
                v-if="hasError"
                :errors="resolvedErrors"
                :align="align === 'start' ? 'left' : 'center'"
            />
        </slot>
    </div>
</template>
