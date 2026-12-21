<template>
    <FileUpload
        ref="fileUploadRef"
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </FileUpload>
</template>

<script setup lang="ts">
import FileUpload, { type FileUploadPassThroughOptions, type FileUploadProps } from 'primevue/fileupload';
import { ref } from 'vue';
import { ButtonSize, ButtonVariant } from '../../enums/ButtonEnum';
import { ButtonSizeMap, ButtonStyleMap } from '../../tokens/styles';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ FileUploadProps {}
defineProps<Props>();

const fileUploadRef = ref<{ clear?: () => void } | null>(null);

const theme = ref<FileUploadPassThroughOptions>({
    root: 'inline-flex items-center',
    basicContent: { root: 'inline-flex items-center' },
    input: 'hidden',
    pcChooseButton: {
        root: `inline-flex cursor-pointer select-none items-center justify-center font-bold border transition-all active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-[var(--color-base)] ${ButtonSizeMap[ButtonSize.SM]} ${ButtonStyleMap[ButtonVariant.SECONDARY]}`,
    },
});

defineExpose({
    clear(): void {
        fileUploadRef.value?.clear?.();
    },
});
</script>
