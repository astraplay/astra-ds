<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue';
import { AlertTriangle } from 'lucide-vue-next';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import AstraAlert from './AstraAlert.vue';
import AstraButton from './AstraButton.vue';
import AstraInput from './AstraInput.vue';
import AstraModal from './AstraModal.vue';

interface Props {
    visible: boolean;
    title?: string;
    message?: string;
    confirmationKeyword?: string;
    confirmationLabel?: string;
    confirmationPlaceholder?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    loading?: boolean;
    caseSensitive?: boolean;
    width?: string;
}

const props = withDefaults(defineProps<Props>(), {
    title: 'Confirmar ação destrutiva',
    message: 'Esta ação é crítica e pode ser irreversível.',
    confirmationKeyword: 'CONFIRMAR',
    confirmationLabel: undefined,
    confirmationPlaceholder: undefined,
    confirmLabel: 'Confirmar',
    cancelLabel: 'Cancelar',
    loading: false,
    caseSensitive: true,
    width: '32rem',
});

const emit = defineEmits<{
    (e: 'update:visible', value: boolean): void;
    (e: 'confirm'): void;
    (e: 'cancel'): void;
}>();

const instanceId = useId();
const openSequence = ref(0);
const typedConfirmation = ref('');

const normalizedKeyword = computed(() => {
    const trimmed = props.confirmationKeyword.trim();
    return trimmed.length > 0 ? trimmed : 'CONFIRMAR';
});

const resolvedLabel = computed(
    () => props.confirmationLabel ?? `Digite "${normalizedKeyword.value}" para confirmar`,
);

const resolvedPlaceholder = computed(
    () => props.confirmationPlaceholder ?? normalizedKeyword.value,
);

const inputId = computed(() => `astra-confirm-input-${instanceId}`);

// Nome rotacionado a cada abertura para evitar histórico/autofill do navegador.
const inputName = computed(() => `astra-confirm-${instanceId}-${openSequence.value}`);

const isConfirmed = computed(() => {
    const typed = typedConfirmation.value.trim();
    const expected = normalizedKeyword.value;
    if (props.caseSensitive) {
        return typed === expected;
    }

    return typed.toLowerCase() === expected.toLowerCase();
});

watch(
    () => props.visible,
    (isOpen) => {
        typedConfirmation.value = '';
        if (isOpen) {
            openSequence.value += 1;
        }
    },
    { immediate: true },
);

function handleVisibilityUpdate(nextVisible: boolean): void {
    if (!nextVisible) {
        typedConfirmation.value = '';
    }

    emit('update:visible', nextVisible);
}

function handleCancel(): void {
    if (props.loading) {
        return;
    }

    typedConfirmation.value = '';
    emit('cancel');
    emit('update:visible', false);
}

function handleConfirm(): void {
    if (props.loading || !isConfirmed.value) {
        return;
    }

    emit('confirm');
}
</script>

<template>
    <AstraModal
        :visible="visible"
        :header="title"
        :closable="!loading"
        :width="width"
        data-astra-confirm-dialog="true"
        @update:visible="handleVisibilityUpdate"
    >
        <form
            autocomplete="off"
            class="flex flex-col gap-4"
            @submit.prevent="handleConfirm"
        >
            <AstraAlert
                variant="danger"
                :message="message"
            />

            <div class="flex items-start gap-2.5 rounded-xl border border-rose-200/80 dark:border-rose-500/25 bg-rose-50/70 dark:bg-rose-500/10 px-3.5 py-2.5">
                <AlertTriangle class="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div class="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    <slot>
                        Para liberar esta operação, digite exatamente
                        <span class="font-mono font-bold text-rose-700 dark:text-rose-300 select-all">
                            {{ normalizedKeyword }}
                        </span>
                        no campo abaixo.
                    </slot>
                </div>
            </div>

            <AstraInput
                :id="inputId"
                v-model="typedConfirmation"
                :name="inputName"
                :label="resolvedLabel"
                :placeholder="resolvedPlaceholder"
                :disabled="loading"
                disable-history
                data-testid="confirm-dialog-input"
            />
        </form>

        <template #footer>
            <div class="flex flex-wrap items-center justify-end gap-2">
                <AstraButton
                    type="button"
                    :variant="ButtonVariant.SECONDARY"
                    :size="ButtonSize.SM"
                    :disabled="loading"
                    data-testid="confirm-dialog-cancel-button"
                    @click="handleCancel"
                >
                    {{ cancelLabel }}
                </AstraButton>
                <AstraButton
                    type="button"
                    :variant="ButtonVariant.DANGER"
                    :size="ButtonSize.SM"
                    :loading="loading"
                    :disabled="!isConfirmed || loading"
                    data-testid="confirm-dialog-confirm-button"
                    @click="handleConfirm"
                >
                    {{ confirmLabel }}
                </AstraButton>
            </div>
        </template>
    </AstraModal>
</template>
