<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import AstraButton from './AstraButton.vue';

interface Props {
    hasMore: boolean;
    loading?: boolean;
    loadMoreLabel?: string;
    loadedCount?: number;
    endLabel?: string;
}

withDefaults(defineProps<Props>(), {
    loading: false,
    loadMoreLabel: 'Carregar mais',
    loadedCount: undefined,
    endLabel: undefined,
});

const emit = defineEmits<{
    (e: 'load-more'): void;
}>();
</script>

<template>
    <div
        v-if="hasMore || endLabel"
        data-astra-cursor-pagination="true"
        class="flex flex-wrap items-center justify-center gap-3 pt-2"
    >
        <span
            v-if="loadedCount !== undefined"
            class="text-xs text-slate-500 dark:text-[#a1a1a6] tabular-nums"
        >
            {{ loadedCount }} exibido(s)
        </span>

        <AstraButton
            v-if="hasMore"
            :variant="ButtonVariant.SECONDARY"
            :size="ButtonSize.SM"
            :loading="loading"
            @click="emit('load-more')"
        >
            <template #icon>
                <ChevronDown class="w-4 h-4" />
            </template>
            {{ loadMoreLabel }}
        </AstraButton>

        <span
            v-else-if="endLabel"
            class="text-xs text-slate-500 dark:text-[#a1a1a6]"
        >
            {{ endLabel }}
        </span>
    </div>
</template>
