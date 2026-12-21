<script setup lang="ts">
import { computed } from 'vue';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import { CardPaddingMap, CardVariantMap } from '../tokens/styles';
import VoltCard from '../volt/card/Card.vue';

interface Props {
    variant?: CardVariant | `${CardVariant}`;
    padding?: CardPadding | `${CardPadding}`;
    hoverable?: boolean;
    fullHeight?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    variant: CardVariant.DEFAULT,
    padding: CardPadding.MD,
    hoverable: false,
    fullHeight: false,
});

const variantClasses = computed(() => {
    return CardVariantMap[props.variant as CardVariant] ?? CardVariantMap[CardVariant.DEFAULT];
});

const paddingClasses = computed(() => {
    return CardPaddingMap[props.padding as CardPadding] ?? CardPaddingMap[CardPadding.MD];
});
</script>

<template>
    <VoltCard
        data-astra-card="true"
        :data-variant="variant"
        :full-height="props.fullHeight"
        :class="[
            variantClasses,
            paddingClasses,
            hoverable ? 'hover:shadow-glass-elevated hover:border-slate-300 dark:hover:border-white/20 cursor-pointer' : '',
        ]"
    >
        <template v-if="$slots.header || $slots.actions" #header>
            <div
                data-astra-card-divider="true"
                class="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/10 mb-4"
            >
                <div class="min-w-0">
                    <slot name="header" />
                </div>
                <div v-if="$slots.actions" class="flex items-center gap-2 shrink-0">
                    <slot name="actions" />
                </div>
            </div>
        </template>

        <template #content>
            <slot />
        </template>

        <template v-if="$slots.footer" #footer>
            <div
                data-astra-card-divider="true"
                class="pt-4 mt-4 border-t border-slate-200/80 dark:border-white/10"
            >
                <slot name="footer" />
            </div>
        </template>
    </VoltCard>
</template>
