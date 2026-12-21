<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import VoltDatePicker from '../volt/datepicker/DatePicker.vue';
import { InputSize } from '../enums/InputEnum';
import {
    formatBrazilianDate,
    formatBrazilianDateTime,
    isValidBrazilianDate,
    isValidBrazilianDateTime,
} from '../utils/inputMasks';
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
    placeholder?: string;
    withTime?: boolean;
    error?: AstraValidationErrorInput;
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null;
    invalid?: boolean;
    disabled?: boolean;
    size?: InputSize | `${InputSize}`;
    minDate?: Date;
    maxDate?: Date;
    showClear?: boolean;
    showButtonBar?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    id: undefined,
    name: undefined,
    label: undefined,
    modelValue: '',
    placeholder: undefined,
    withTime: false,
    error: undefined,
    errors: undefined,
    invalid: false,
    disabled: false,
    size: InputSize.MD,
    minDate: undefined,
    maxDate: undefined,
    showClear: false,
    showButtonBar: true,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
    (e: 'blur', event: FocusEvent): void;
}>();

const containerRef = ref<HTMLElement | null>(null);

const resolvedErrors = computed(() => normalizeFieldErrors(props.error, props.errors, props.name));
const firstError = computed(() => resolvedErrors.value[0]);
const hasError = computed(() => resolvedErrors.value.length > 0);
const isInvalid = computed(() => Boolean(props.invalid || hasError.value));

function parseBrazilianToDate(value: string, withTime: boolean): Date | null {
    const trimmed = value.trim();
    if (! trimmed) {
        return null;
    }

    if (withTime) {
        if (! isValidBrazilianDateTime(trimmed)) {
            return null;
        }
        const [datePart, timePart] = trimmed.split(/\s+/);
        const [day, month, year] = datePart.split('/').map(Number);
        const [hours, minutes] = timePart.split(':').map(Number);
        return new Date(year, month - 1, day, hours, minutes, 0, 0);
    }

    if (! isValidBrazilianDate(trimmed)) {
        return null;
    }

    const [day, month, year] = trimmed.split('/').map(Number);
    return new Date(year, month - 1, day, 0, 0, 0, 0);
}

function formatDateToBrazilian(date: Date, withTime: boolean): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear());

    if (! withTime) {
        return `${day}/${month}/${year}`;
    }

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
}

const selectedDate = ref<Date | null>(parseBrazilianToDate(props.modelValue ?? '', props.withTime));

const resolvedPlaceholder = computed(() => {
    if (props.placeholder !== undefined) {
        return props.placeholder;
    }
    return props.withTime ? 'DD/MM/AAAA HH:MM' : 'DD/MM/AAAA';
});

const resolvedMaxLength = computed(() => (props.withTime ? 16 : 10));

const resolvedPrimeSize = computed<'small' | 'large' | undefined>(() => {
    if (props.size === InputSize.SM) {
        return 'small';
    }
    if (props.size === InputSize.LG) {
        return 'large';
    }
    return undefined;
});

const pickerPt = computed(() => ({
    pcInputText: {
        root: {
            maxlength: resolvedMaxLength.value,
            inputmode: 'numeric',
            'data-astra-input': 'true',
        },
    },
}));

function getInputElement(): HTMLInputElement | null {
    return containerRef.value?.querySelector('input') ?? null;
}

function syncInputValueToModel(): void {
    const inputEl = getInputElement();
    const expected = props.modelValue ?? '';
    if (inputEl && inputEl.value !== expected) {
        inputEl.value = expected;
    }
}

watch(
    () => [props.modelValue, props.withTime] as const,
    ([nextValue, nextWithTime]) => {
        const normalized = nextValue ?? '';
        if (! normalized.trim()) {
            selectedDate.value = null;
            void nextTick(() => syncInputValueToModel());
            return;
        }

        const parsed = parseBrazilianToDate(normalized, nextWithTime);
        if (parsed) {
            selectedDate.value = parsed;
        }
        void nextTick(() => syncInputValueToModel());
    },
);

const handleDomInput = (event: Event): void => {
    const target = event.target as HTMLInputElement | null;
    if (! target) {
        return;
    }

    const masked = props.withTime
        ? formatBrazilianDateTime(target.value)
        : formatBrazilianDate(target.value);

    if (target.value !== masked) {
        target.value = masked;
    }

    if (masked !== (props.modelValue ?? '')) {
        emit('update:modelValue', masked);
    }
};

const handlePickerModelUpdate = (value: unknown): void => {
    if (value instanceof Date && ! Number.isNaN(value.getTime())) {
        selectedDate.value = value;
        const formatted = formatDateToBrazilian(value, props.withTime);
        if (formatted !== (props.modelValue ?? '')) {
            emit('update:modelValue', formatted);
        }
        void nextTick(() => {
            const inputEl = getInputElement();
            if (inputEl && inputEl.value !== formatted) {
                inputEl.value = formatted;
            }
        });
        return;
    }

    if (value === null || value === undefined) {
        selectedDate.value = null;
        if ((props.modelValue ?? '') !== '') {
            emit('update:modelValue', '');
        }
    }
};

const handleBlurCapture = (event: FocusEvent): void => {
    void nextTick(() => {
        syncInputValueToModel();
    });
    emit('blur', event);
};
</script>

<template>
    <div
        ref="containerRef"
        class="flex flex-col gap-1.5 w-full"
        @input.capture="handleDomInput"
        @blur.capture="handleBlurCapture"
    >
        <label v-if="label || $slots.label" :for="id" class="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
            <slot name="label">{{ label }}</slot>
        </label>
        <VoltDatePicker
            :model-value="selectedDate"
            :input-id="id"
            :name="name"
            date-format="dd/mm/yy"
            :placeholder="resolvedPlaceholder"
            :show-time="withTime"
            hour-format="24"
            show-icon
            icon-display="input"
            :show-clear="showClear && Boolean(modelValue)"
            :show-button-bar="showButtonBar"
            manual-input
            fluid
            :disabled="disabled"
            :invalid="isInvalid"
            :size="resolvedPrimeSize"
            :min-date="minDate"
            :max-date="maxDate"
            :pt="pickerPt"
            @update:model-value="handlePickerModelUpdate"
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
