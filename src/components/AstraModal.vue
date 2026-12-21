<script setup lang="ts">
import VoltDialog from '../volt/dialog/Dialog.vue';

interface Props {
    visible: boolean;
    header?: string;
    closable?: boolean;
    width?: string;
}

withDefaults(defineProps<Props>(), {
    header: undefined,
    closable: true,
    width: '32rem',
});

const emit = defineEmits<{
    (e: 'update:visible', value: boolean): void;
}>();
</script>

<template>
    <VoltDialog
        :visible="visible"
        :header="header"
        :closable="closable"
        modal
        :style="{ width }"
        @update:visible="emit('update:visible', $event)"
    >
        <template v-if="$slots.header" #header>
            <slot name="header" />
        </template>
        <slot />
        <template v-if="$slots.footer" #footer>
            <slot name="footer" />
        </template>
    </VoltDialog>
</template>
