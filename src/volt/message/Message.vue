<template>
    <Message
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </Message>
</template>

<script setup lang="ts">
import Message, { type MessagePassThroughOptions, type MessageProps } from 'primevue/message';
import { ref } from 'vue';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ MessageProps {}
defineProps<Props>();

const theme = ref<MessagePassThroughOptions>({
    root: 'flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition-colors',
    content: 'flex items-start gap-2.5 w-full',
    text: 'min-w-0 flex-1',
});
</script>
