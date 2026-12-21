<script setup lang="ts">
import { computed, useSlots } from 'vue';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import AstraCard from './AstraCard.vue';
import AstraThemeToggle from './AstraThemeToggle.vue';

interface Props {
    title: string;
    subtitle?: string;
    maxWidthClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
    subtitle: undefined,
    maxWidthClass: undefined,
});

const slots = useSlots();
const hasAside = computed(() => Boolean(slots.aside));
const resolvedMaxWidthClass = computed(() => {
    if (props.maxWidthClass) {
        return props.maxWidthClass;
    }

    return hasAside.value ? 'max-w-5xl' : 'max-w-md';
});
</script>

<template>
    <div class="min-h-screen astra-liquid-canvas flex flex-col justify-center items-center px-4 py-8 sm:py-10">
        <div :class="['w-full flex flex-col gap-5', resolvedMaxWidthClass]">
            <div class="flex items-center justify-between gap-3 px-1">
                <div class="flex items-center gap-3 min-w-0">
                    <div
                        v-if="$slots.logo"
                        class="shrink-0"
                    >
                        <slot name="logo" />
                    </div>
                    <div class="min-w-0">
                        <h1 class="text-xl font-bold tracking-tight text-slate-900 dark:text-[#f4f5f7] truncate">
                            {{ title }}
                        </h1>
                        <p v-if="subtitle" class="text-xs sm:text-[13px] text-slate-600 dark:text-zinc-400 mt-0.5 truncate">
                            {{ subtitle }}
                        </p>
                    </div>
                </div>
                <AstraThemeToggle mode="menu" />
            </div>

            <div
                v-if="hasAside"
                class="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
                <aside
                    data-testid="auth-shell-aside"
                    class="hidden lg:flex lg:col-span-6 flex-col"
                >
                    <slot name="aside" />
                </aside>

                <div class="lg:col-span-6 flex flex-col">
                    <AstraCard
                        :variant="CardVariant.GLASS_ELEVATED"
                        :padding="CardPadding.LG"
                        full-height
                        class="shadow-glass-elevated h-full"
                    >
                        <div class="flex-1 flex flex-col justify-center">
                            <slot />
                        </div>
                        <template v-if="$slots.footer" #footer>
                            <slot name="footer" />
                        </template>
                    </AstraCard>
                </div>
            </div>

            <AstraCard
                v-else
                :variant="CardVariant.GLASS_ELEVATED"
                :padding="CardPadding.LG"
                class="shadow-glass-elevated"
            >
                <slot />
                <template v-if="$slots.footer" #footer>
                    <slot name="footer" />
                </template>
            </AstraCard>
        </div>
    </div>
</template>
