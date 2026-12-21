<template>
    <Card
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </Card>
</template>

<script setup lang="ts">
import Card, { type CardPassThroughOptions, type CardProps } from 'primevue/card';
import { computed } from 'vue';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ CardProps {
    fullHeight?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
    fullHeight: false,
});

const theme = computed<CardPassThroughOptions>(() => ({
    root: props.fullHeight ? 'relative transition-all flex flex-col flex-1 min-h-0' : 'relative transition-all',
    body: props.fullHeight ? 'flex flex-col flex-1 min-h-0 h-full' : 'flex flex-col h-full',
    content: props.fullHeight ? 'flex-1 min-h-0 flex flex-col' : 'flex-1',
}));
</script>
