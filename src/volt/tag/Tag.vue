<template>
    <Tag
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </Tag>
</template>

<script setup lang="ts">
import Tag, { type TagPassThroughOptions, type TagProps } from 'primevue/tag';
import { ref } from 'vue';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ TagProps {}
defineProps<Props>();

const theme = ref<TagPassThroughOptions>({
    root: 'inline-flex items-center gap-1.5 font-bold border transition-colors whitespace-nowrap',
    label: 'inline-flex items-center gap-1.5',
});
</script>
