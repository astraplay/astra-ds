<script setup lang="ts">
import { computed, ref } from 'vue';
import { Eye, EyeOff } from 'lucide-vue-next';
import VoltInputText from '../volt/inputtext/InputText.vue';
import { InputSize } from '../enums/InputEnum';
import {
    applyAstraInputMask,
    DEFAULT_BRAZIL_PHONE_PREFIX,
    type AstraInputMask,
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
    type?: string;
    mask?: AstraInputMask;
    maxlength?: number | string;
    inputmode?: 'text' | 'email' | 'tel' | 'numeric' | 'decimal' | 'search' | 'url';
    autocomplete?: string;
    disableHistory?: boolean;
    passwordToggle?: boolean;
    error?: AstraValidationErrorInput;
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null;
    invalid?: boolean;
    disabled?: boolean;
    size?: InputSize | `${InputSize}`;
    align?: 'left' | 'center' | 'right';
}

const props = withDefaults(defineProps<Props>(), {
    id: undefined,
    name: undefined,
    label: undefined,
    modelValue: '',
    placeholder: undefined,
    type: 'text',
    mask: undefined,
    maxlength: undefined,
    inputmode: undefined,
    autocomplete: undefined,
    disableHistory: false,
    passwordToggle: false,
    error: undefined,
    errors: undefined,
    invalid: false,
    disabled: false,
    size: InputSize.MD,
    align: undefined,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
    (e: 'blur', event: FocusEvent): void;
}>();

const resolvedErrors = computed(() => normalizeFieldErrors(props.error, props.errors, props.name));
const firstError = computed(() => resolvedErrors.value[0]);
const hasError = computed(() => resolvedErrors.value.length > 0);
const isInvalid = computed(() => Boolean(props.invalid || hasError.value));

const passwordVisible = ref(false);
const canTogglePassword = computed(() => props.passwordToggle && props.type === 'password');

const resolvedType = computed(() => {
    if (canTogglePassword.value) {
        return passwordVisible.value ? 'text' : 'password';
    }

    if (props.mask === 'email') {
        return 'email';
    }

    if (props.mask === 'phone') {
        return 'tel';
    }

    if (
        props.mask === 'date'
        || props.mask === 'datetime'
        || props.mask === 'cpf'
        || props.mask === 'currency'
        || props.mask === 'percentage'
    ) {
        return 'text';
    }

    return props.type;
});

const resolvedInputMode = computed(() => {
    if (props.inputmode) {
        return props.inputmode;
    }

    if (props.mask === 'email') {
        return 'email';
    }

    if (props.mask === 'phone') {
        return 'tel';
    }

    if (props.mask === 'date' || props.mask === 'datetime' || props.mask === 'cpf') {
        return 'numeric';
    }

    if (props.mask === 'currency' || props.mask === 'percentage') {
        return 'decimal';
    }

    return undefined;
});

const resolvedMaxLength = computed(() => {
    if (props.maxlength !== undefined) {
        return Number(props.maxlength);
    }

    switch (props.mask) {
        case 'date':
            return 10;
        case 'datetime':
            return 16;
        case 'phone':
            return 22;
        case 'cpf':
            return 14;
        case 'currency':
            return 22;
        case 'percentage':
            return 6;
        default:
            return undefined;
    }
});

const resolvedPlaceholder = computed(() => {
    if (props.placeholder !== undefined) {
        return props.placeholder;
    }

    switch (props.mask) {
        case 'phone':
            return '+55 (11) 99999-8888';
        case 'date':
            return 'DD/MM/AAAA';
        case 'datetime':
            return 'DD/MM/AAAA HH:MM';
        case 'cpf':
            return '000.000.000-00';
        case 'currency':
            return 'R$ 0,00';
        case 'percentage':
            return '0,00';
        default:
            return undefined;
    }
});

const handleUpdate = (rawValue: string | undefined): void => {
    const nextValue = applyAstraInputMask(rawValue ?? '', props.mask);
    emit('update:modelValue', nextValue);
};

const syncMaskedDomInput = (event: Event): void => {
    if (!props.mask) {
        return;
    }

    const target = event.target as HTMLInputElement | null;
    if (!target) {
        return;
    }

    const masked = applyAstraInputMask(target.value, props.mask);
    if (target.value !== masked) {
        target.value = masked;
    }
};

const handlePhoneFocus = (event: Event): void => {
    if (props.mask !== 'phone' || props.disabled) {
        return;
    }

    const target = event.target as HTMLInputElement | null;
    if (!target || target.value.trim() !== '') {
        return;
    }

    target.value = DEFAULT_BRAZIL_PHONE_PREFIX;
    emit('update:modelValue', DEFAULT_BRAZIL_PHONE_PREFIX);
};

const handleInputBlur = (event: FocusEvent): void => {
    if (props.mask === 'phone') {
        const target = event.target as HTMLInputElement | null;
        if (target) {
            const trimmed = target.value.trim();
            if (trimmed === '+' || trimmed === '+55') {
                target.value = '';
                emit('update:modelValue', '');
            }
        }
    }

    emit('blur', event);
};

const trailingPaddingClass = computed(() => {
    if (canTogglePassword.value) {
        return ' pe-10';
    }
    if (props.mask === 'percentage') {
        return ' pe-9';
    }
    return '';
});

const inputClasses = computed(() => {
    const resolvedAlign = props.align ?? (props.type === 'number' ? 'center' : 'left');
    const alignClass = resolvedAlign === 'center'
        ? 'text-center font-semibold'
        : resolvedAlign === 'right'
            ? 'text-right'
            : 'text-left';
    const trailingPadding = trailingPaddingClass.value;

    if (
        props.mask === 'date'
        || props.mask === 'datetime'
        || props.mask === 'phone'
        || props.mask === 'cpf'
        || props.mask === 'currency'
        || props.mask === 'percentage'
    ) {
        return `${alignClass}${trailingPadding} tabular-nums`;
    }

    if (props.type !== 'number') {
        return `${alignClass}${trailingPadding}`;
    }

    return `${alignClass}${trailingPadding} tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`;
});
</script>

<template>
    <div
        class="flex flex-col gap-1.5 w-full"
        @input.capture="syncMaskedDomInput"
        @focus.capture="handlePhoneFocus"
        @blur.capture="handleInputBlur"
    >
        <label v-if="label || $slots.label" :for="id" class="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
            <slot name="label">{{ label }}</slot>
        </label>
        <div class="relative w-full">
            <VoltInputText
                :id="id"
                :name="name"
                data-astra-input="true"
                :model-value="modelValue"
                :type="resolvedType"
                :inputmode="resolvedInputMode"
                :maxlength="resolvedMaxLength"
                :placeholder="resolvedPlaceholder"
                :autocomplete="disableHistory ? 'off' : autocomplete"
                :autocorrect="disableHistory ? 'off' : undefined"
                :autocapitalize="disableHistory ? 'off' : undefined"
                :spellcheck="disableHistory ? false : undefined"
                :aria-autocomplete="disableHistory ? 'none' : undefined"
                :data-lpignore="disableHistory ? 'true' : undefined"
                :data-1p-ignore="disableHistory ? 'true' : undefined"
                :data-form-type="disableHistory ? 'other' : undefined"
                :disabled="disabled"
                :invalid="isInvalid"
                :size="size === InputSize.MD ? undefined : size"
                :class="inputClasses"
                fluid
                @update:model-value="handleUpdate"
            />
            <button
                v-if="canTogglePassword"
                type="button"
                data-testid="astra-input-password-toggle"
                :disabled="disabled"
                :aria-label="passwordVisible ? 'Ocultar senha' : 'Mostrar senha'"
                :aria-pressed="passwordVisible"
                class="absolute inset-y-0 end-0 flex items-center justify-center w-10 text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-100 disabled:opacity-40 cursor-pointer rounded-e-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 dark:focus-visible:ring-white/30"
                @click="passwordVisible = !passwordVisible"
            >
                <EyeOff v-if="passwordVisible" class="w-4 h-4" />
                <Eye v-else class="w-4 h-4" />
            </button>
            <span
                v-if="!canTogglePassword && mask === 'percentage'"
                data-testid="astra-input-percentage-suffix"
                aria-hidden="true"
                class="pointer-events-none absolute inset-y-0 end-3 flex items-center text-xs font-semibold text-slate-500 dark:text-zinc-400"
            >
                %
            </span>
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
