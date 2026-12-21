<script setup lang="ts">
import { CardPadding, CardVariant } from '../enums/CardEnum';
import { SemanticTextToneMap, type AstraSemanticTone } from '../tokens/styles';
import AstraCard from './AstraCard.vue';

export interface AstraKeyValueSubItem {
    key?: string;
    label: string;
    value: string;
}

export interface AstraKeyValueItem {
    key?: string;
    label: string;
    value: string;
    mono?: boolean;
    tabular?: boolean;
    emphasis?: boolean;
    truncateValue?: boolean;
    tone?: AstraSemanticTone;
    subItems?: AstraKeyValueSubItem[];
}

interface Props {
    items: AstraKeyValueItem[];
    surface?: 'muted' | 'plain';
    padding?: CardPadding;
}

withDefaults(defineProps<Props>(), {
    surface: 'muted',
    padding: CardPadding.SM,
});

function resolveValueTone(item: AstraKeyValueItem): string {
    return SemanticTextToneMap[item.tone ?? 'default'];
}
</script>

<template>
    <component
        :is="surface === 'muted' ? AstraCard : 'div'"
        v-bind="surface === 'muted' ? { variant: CardVariant.MUTED, padding } : {}"
    >
        <div
            :class="[
                'text-xs',
                surface === 'muted'
                    ? 'divide-y divide-slate-200/70 dark:divide-[var(--border-subtle)]'
                    : 'divide-y divide-slate-200/80 dark:divide-[var(--border-subtle)]',
            ]"
        >
            <div
                v-for="(item, idx) in items"
                :key="item.key ?? `${item.label}-${idx}`"
                :class="[
                    surface === 'muted' ? 'py-2' : 'py-2.5',
                    'first:pt-0 last:pb-0 space-y-1.5',
                ]"
            >
                <div
                    :class="[
                        'flex items-center justify-between gap-3',
                        item.emphasis ? 'font-semibold' : '',
                    ]"
                >
                    <span
                        :class="[
                            surface === 'muted' ? 'shrink-0' : '',
                            item.emphasis
                                ? 'text-slate-900 dark:text-[var(--text-main)]'
                                : surface === 'muted'
                                    ? 'text-slate-500 dark:text-[var(--text-muted)]'
                                    : 'text-slate-600 dark:text-slate-300',
                        ]"
                    >
                        {{ item.label }}
                    </span>
                    <span
                        :class="[
                            'text-right',
                            item.emphasis ? 'font-semibold' : 'font-medium',
                            item.mono ? 'font-mono' : '',
                            item.tabular ? 'tabular-nums' : '',
                            item.truncateValue ? 'truncate max-w-[200px]' : '',
                            resolveValueTone(item),
                        ]"
                    >
                        {{ item.value }}
                    </span>
                </div>

                <div
                    v-if="item.subItems && item.subItems.length > 0"
                    class="pl-3 border-l border-slate-200 dark:border-white/15 space-y-1 text-[11px] text-slate-500 dark:text-[var(--text-muted)]"
                >
                    <div
                        v-for="(sub, sIdx) in item.subItems"
                        :key="sub.key ?? `${sub.label}-${sIdx}`"
                        class="flex justify-between gap-2"
                    >
                        <span class="truncate">{{ sub.label }}</span>
                        <span class="tabular-nums shrink-0 font-medium text-slate-700 dark:text-slate-200">
                            {{ sub.value }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </component>
</template>
