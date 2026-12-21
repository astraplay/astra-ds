<script setup lang="ts">
import { computed, ref } from 'vue';
import type { FileUploadSelectEvent } from 'primevue/fileupload';
import {
    normalizeFieldErrors,
    type AstraValidationErrorInput,
    type LaravelValidationErrorsMap,
} from '../utils/laravelValidation';
import { sanitizeSafeUrl } from '../utils/urlSecurity';
import VoltFileUpload from '../volt/fileupload/FileUpload.vue';
import AstraFieldError from './AstraFieldError.vue';

interface Props {
    id: string;
    name?: string;
    label: string;
    accept?: string;
    hint?: string;
    currentUrl?: string | null;
    loading?: boolean;
    disabled?: boolean;
    maxSizeMb?: number;
    error?: AstraValidationErrorInput;
    errors?: AstraValidationErrorInput | LaravelValidationErrorsMap | null;
    invalid?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    name: undefined,
    accept: 'image/png,image/jpeg,image/webp',
    hint: undefined,
    currentUrl: null,
    loading: false,
    disabled: false,
    maxSizeMb: 5,
    error: undefined,
    errors: undefined,
    invalid: false,
});

const emit = defineEmits<{
    (e: 'upload', file: File): void;
}>();

const rootRef = ref<HTMLElement | null>(null);
const uploadRef = ref<{ clear?: () => void } | null>(null);
const localError = ref<string | null>(null);
const selectedFileName = ref<string | null>(null);

const resolvedErrors = computed(() => {
    const backendErrors = normalizeFieldErrors(props.error, props.errors, props.name);
    if (localError.value) {
        return [localError.value, ...backendErrors];
    }
    return backendErrors;
});
const firstError = computed(() => resolvedErrors.value[0]);
const hasError = computed(() => resolvedErrors.value.length > 0);
const isInvalid = computed(() => Boolean(props.invalid || hasError.value));

function clear(): void {
    localError.value = null;
    selectedFileName.value = null;
    uploadRef.value?.clear?.();
    const nativeInput = rootRef.value?.querySelector('input[type="file"]');
    if (nativeInput instanceof HTMLInputElement) {
        nativeInput.value = '';
    }
}

defineExpose({ clear });

function handleSelect(event: FileUploadSelectEvent): void {
    localError.value = null;
    const files = Array.isArray(event.files) ? event.files : [event.files];
    const file = files[0] as File | undefined;

    if (!file) {
        return;
    }

    if (file.size > props.maxSizeMb * 1024 * 1024) {
        localError.value = `O arquivo excede o limite de ${props.maxSizeMb} MB.`;
        uploadRef.value?.clear?.();
        return;
    }

    selectedFileName.value = file.name;
    emit('upload', file);
    uploadRef.value?.clear?.();
}
</script>

<template>
    <div ref="rootRef" class="flex flex-col gap-1.5 w-full">
        <label :for="id" class="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
            {{ label }}
        </label>

        <div
            class="flex flex-wrap items-center gap-3 rounded-xl border border-dashed p-3 transition-colors"
            :class="isInvalid
                ? 'border-rose-400 bg-rose-50/50 dark:border-rose-500/60 dark:bg-rose-500/10'
                : 'border-slate-300 dark:border-white/15 bg-slate-50/70 dark:bg-white/[0.02]'"
        >
            <VoltFileUpload
                :id="id"
                ref="uploadRef"
                mode="basic"
                custom-upload
                :auto="false"
                :accept="accept"
                :disabled="disabled || loading"
                :choose-label="loading ? 'Enviando...' : 'Selecionar arquivo'"
                @select="handleSelect"
            >
                <template #filelabel>
                    <span class="hidden" />
                </template>
            </VoltFileUpload>

            <div class="text-xs text-slate-600 dark:text-slate-400 flex-1 min-w-[160px]">
                <span v-if="selectedFileName" class="font-medium text-slate-900 dark:text-slate-200">
                    {{ selectedFileName }}
                </span>
                <span v-else-if="currentUrl" class="text-emerald-700 dark:text-emerald-400 font-medium">
                    Arquivo enviado e vinculado
                </span>
                <span v-else>
                    {{ hint || `Tamanho máximo: ${maxSizeMb} MB` }}
                </span>
            </div>

            <a
                v-if="sanitizeSafeUrl(currentUrl)"
                :href="sanitizeSafeUrl(currentUrl) ?? undefined"
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs font-medium text-sky-600 hover:underline dark:text-sky-400"
            >
                Visualizar
            </a>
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
