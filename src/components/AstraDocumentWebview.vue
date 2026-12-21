<script setup lang="ts">
import { computed } from 'vue';
import { Download, ExternalLink, X } from 'lucide-vue-next';
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import AstraAlert from './AstraAlert.vue';
import AstraBadge from './AstraBadge.vue';
import AstraButton from './AstraButton.vue';
import AstraModal from './AstraModal.vue';
import AstraSkeleton from './AstraSkeleton.vue';

interface Props {
    visible: boolean;
    fileId: string;
    fileName: string;
    mimeType: string;
    loading?: boolean;
    blobUrl?: string | null;
    textContent?: string | null;
    errorMessage?: string | null;
    width?: string;
}

const props = withDefaults(defineProps<Props>(), {
    loading: false,
    blobUrl: null,
    textContent: null,
    errorMessage: null,
    width: 'min(94vw, 74rem)',
});

const emit = defineEmits<{
    (e: 'update:visible', value: boolean): void;
    (e: 'close'): void;
    (e: 'download'): void;
}>();

const isPdf = computed(
    () => props.mimeType === 'application/pdf' || props.fileName.toLowerCase().endsWith('.pdf'),
);

const isImage = computed(() => props.mimeType.startsWith('image/'));

const isText = computed(
    () =>
        props.mimeType.startsWith('text/')
        || props.mimeType === 'application/csv'
        || props.fileName.toLowerCase().endsWith('.csv'),
);

function openInNewTab(): void {
    if (props.blobUrl && typeof window !== 'undefined') {
        window.open(props.blobUrl, '_blank', 'noopener,noreferrer');
    }
}

function handleClose(): void {
    emit('update:visible', false);
    emit('close');
}

function handleVisibilityUpdate(nextVisible: boolean): void {
    emit('update:visible', nextVisible);
    if (!nextVisible) {
        emit('close');
    }
}
</script>

<template>
    <AstraModal
        :visible="visible"
        :width="width"
        :data-testid="`audit-doc-webview-modal-${fileId}`"
        @update:visible="handleVisibilityUpdate"
    >
        <template #header>
            <div class="flex flex-wrap items-center gap-2 min-w-0 pr-4">
                <AstraBadge :variant="BadgeVariant.INFO" :size="BadgeSize.SM">
                    Webview
                </AstraBadge>
                <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                    {{ fileName }}
                </h3>
                <span class="text-xs font-mono text-slate-500 dark:text-zinc-400">
                    {{ mimeType }}
                </span>
            </div>
        </template>

        <div :data-testid="`audit-doc-webview-${fileId}`" class="flex flex-col gap-3">
            <div v-if="loading" class="flex flex-col gap-3 py-8">
                <AstraSkeleton height="1.25rem" width="35%" />
                <AstraSkeleton height="60vh" width="100%" />
            </div>

            <AstraAlert
                v-else-if="errorMessage"
                variant="danger"
                :message="errorMessage"
            />

            <iframe
                v-else-if="blobUrl && isPdf"
                :src="blobUrl"
                :title="`Visualização de ${fileName}`"
                :data-testid="`audit-doc-iframe-${fileId}`"
                class="w-full h-[72vh] min-h-[460px] rounded-xl border border-slate-200 dark:border-white/10 bg-white"
            />

            <div
                v-else-if="blobUrl && isImage"
                class="flex items-center justify-center rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/70 dark:bg-black/30 p-4 min-h-[360px]"
            >
                <img
                    :src="blobUrl"
                    :alt="fileName"
                    :data-testid="`audit-doc-image-${fileId}`"
                    class="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
                />
            </div>

            <pre
                v-else-if="isText && textContent !== null"
                :data-testid="`audit-doc-text-${fileId}`"
                class="h-[68vh] overflow-auto rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black/40 p-4 text-xs font-mono text-slate-800 dark:text-zinc-200 whitespace-pre-wrap"
            >{{ textContent }}</pre>

            <div
                v-else
                class="flex flex-col items-center justify-center gap-3 py-12 text-center"
            >
                <p class="text-sm text-slate-600 dark:text-zinc-300">
                    Visualização embutida indisponível para o formato <strong>{{ mimeType }}</strong>. Use o botão abaixo para abrir o arquivo localmente.
                </p>
                <AstraButton
                    type="button"
                    :variant="ButtonVariant.PRIMARY"
                    :size="ButtonSize.SM"
                    @click="emit('download')"
                >
                    <template #icon-left><Download class="w-4 h-4" /></template>
                    Baixar {{ fileName }}
                </AstraButton>
            </div>
        </div>

        <template #footer>
            <div class="flex flex-wrap items-center justify-end gap-2 w-full">
                <AstraButton
                    v-if="blobUrl"
                    type="button"
                    :variant="ButtonVariant.SECONDARY"
                    :size="ButtonSize.SM"
                    :data-testid="`open-new-tab-audit-doc-${fileId}`"
                    @click="openInNewTab"
                >
                    <template #icon-left><ExternalLink class="w-3.5 h-3.5" /></template>
                    Nova Aba
                </AstraButton>
                <AstraButton
                    type="button"
                    :variant="ButtonVariant.SECONDARY"
                    :size="ButtonSize.SM"
                    :data-testid="`modal-download-audit-doc-${fileId}`"
                    @click="emit('download')"
                >
                    <template #icon-left><Download class="w-3.5 h-3.5" /></template>
                    Baixar
                </AstraButton>
                <AstraButton
                    type="button"
                    :variant="ButtonVariant.PRIMARY"
                    :size="ButtonSize.SM"
                    :data-testid="`close-webview-audit-doc-${fileId}`"
                    @click="handleClose"
                >
                    <template #icon-left><X class="w-3.5 h-3.5" /></template>
                    Fechar
                </AstraButton>
            </div>
        </template>
    </AstraModal>
</template>
