<script setup lang="ts">
import { CheckCircle2, Circle, Clock, GitBranch, PauseCircle, XCircle } from 'lucide-vue-next';
import { CardPadding, CardVariant } from '../enums/CardEnum';
import { SemanticTextToneMap, type AstraSemanticTone } from '../tokens/styles';
import AstraCard from './AstraCard.vue';

export type AstraProcessNodeState = 'completed' | 'current' | 'upcoming';
export type AstraProcessNodeIcon = 'check' | 'clock' | 'circle' | 'pause' | 'cancel';

export interface AstraProcessStatusNode {
    key: string;
    label: string;
    shortDescription: string;
    state: AstraProcessNodeState;
    timestamp?: string | null;
    tone?: AstraSemanticTone;
    icon?: AstraProcessNodeIcon;
    activeBadgeLabel?: string;
    defaultTab?: string;
    defaultTabLabel?: string;
}

interface Props {
    title: string;
    subtitle?: string;
    activeStatusLabel?: string;
    activeStatusTone?: AstraSemanticTone;
    mainNodes: AstraProcessStatusNode[];
    branchTitle?: string;
    branchNodes?: AstraProcessStatusNode[];
}

withDefaults(defineProps<Props>(), {
    subtitle: undefined,
    activeStatusLabel: undefined,
    activeStatusTone: 'default',
    branchTitle: undefined,
    branchNodes: () => [],
});

const emit = defineEmits<{
    (e: 'select-node', node: AstraProcessStatusNode): void;
}>();

function handleNodeSelect(node: AstraProcessStatusNode): void {
    if (!node.defaultTab) {
        return;
    }

    emit('select-node', node);
}

function resolveToneClass(tone?: AstraSemanticTone): string {
    return SemanticTextToneMap[tone ?? 'default'];
}

function resolveBranchIcon(node: AstraProcessStatusNode) {
    if (node.icon === 'cancel') return XCircle;
    if (node.icon === 'check') return CheckCircle2;
    if (node.icon === 'clock') return Clock;
    if (node.icon === 'circle') return Circle;
    return PauseCircle;
}
</script>

<template>
    <AstraCard>
        <div class="flex flex-col gap-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 class="text-base font-bold text-slate-900 dark:text-[var(--text-main)] tracking-tight">
                        {{ title }}
                    </h2>
                    <p v-if="subtitle" class="text-xs text-slate-500 dark:text-[var(--text-muted)]">
                        {{ subtitle }}
                    </p>
                </div>
                <span v-if="activeStatusLabel" class="text-xs text-slate-500 dark:text-[var(--text-muted)]">
                    Status ativo:
                    <strong :class="resolveToneClass(activeStatusTone)">{{ activeStatusLabel }}</strong>
                </span>
            </div>

            <div class="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-3">
                <div
                    v-for="node in mainNodes"
                    :key="node.key"
                    :class="mainNodes.length > 6 ? 'col-span-4 md:col-span-4 lg:col-span-3' : 'col-span-4 md:col-span-4 lg:col-span-2'"
                >
                    <AstraCard
                        :variant="node.state === 'current' ? CardVariant.HERO : node.state === 'completed' ? CardVariant.GLASS : CardVariant.MUTED"
                        :padding="CardPadding.SM"
                        :role="node.defaultTab ? 'button' : undefined"
                        :tabindex="node.defaultTab ? 0 : undefined"
                        :data-testid="`process-status-node-${node.key}`"
                        :class="[
                            'h-full rounded-2xl transition-all',
                            node.state === 'current' ? 'border-slate-900 dark:border-white/35' : node.state === 'upcoming' ? 'opacity-70' : '',
                            node.defaultTab ? 'cursor-pointer hover:border-slate-400/80 dark:hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60' : '',
                        ]"
                        @click="handleNodeSelect(node)"
                        @keydown.enter="handleNodeSelect(node)"
                        @keydown.space.prevent="handleNodeSelect(node)"
                    >
                        <div class="flex flex-col justify-between gap-2 h-full">
                            <div class="flex items-start justify-between gap-2">
                                <span
                                    class="text-xs font-bold leading-snug"
                                    :class="node.state === 'current'
                                        ? resolveToneClass(node.tone ?? activeStatusTone)
                                        : node.state === 'completed'
                                            ? 'text-slate-900 dark:text-[var(--text-main)]'
                                            : 'text-slate-500 dark:text-[var(--text-muted)]'"
                                >
                                    {{ node.label }}
                                </span>
                                <CheckCircle2
                                    v-if="node.state === 'completed' || node.icon === 'check'"
                                    class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                                />
                                <Clock
                                    v-else-if="node.state === 'current' || node.icon === 'clock'"
                                    :class="['w-4 h-4 shrink-0', resolveToneClass(node.tone ?? activeStatusTone)]"
                                />
                                <Circle
                                    v-else
                                    class="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0"
                                />
                            </div>

                            <p class="text-xs text-slate-500 dark:text-[var(--text-muted)] leading-relaxed">
                                {{ node.shortDescription }}
                            </p>

                            <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] font-mono tabular-nums text-slate-500 dark:text-[var(--text-muted)]">
                                <span v-if="node.timestamp">{{ node.timestamp }}</span>
                                <span v-else-if="node.state === 'current'" :class="resolveToneClass(node.tone ?? activeStatusTone)">
                                    Em andamento
                                </span>
                                <span v-else>Aguardando</span>

                                <span v-if="node.defaultTabLabel" class="font-sans text-[10px] font-medium text-slate-500 dark:text-slate-400">
                                    {{ node.defaultTabLabel }}
                                </span>
                            </div>
                        </div>
                    </AstraCard>
                </div>
            </div>

            <div
                v-if="branchNodes.length > 0"
                class="pt-3 border-t border-slate-200/80 dark:border-[var(--border-subtle)]"
            >
                <div
                    v-if="branchTitle"
                    class="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[var(--text-muted)]"
                >
                    <GitBranch class="w-3.5 h-3.5" />
                    <span>{{ branchTitle }}</span>
                </div>

                <div class="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-3">
                    <div
                        v-for="branch in branchNodes"
                        :key="branch.key"
                        class="col-span-4 md:col-span-8 lg:col-span-4"
                    >
                        <AstraCard
                            :variant="branch.state === 'current' ? CardVariant.HERO : CardVariant.MUTED"
                            :padding="CardPadding.SM"
                            :role="branch.defaultTab ? 'button' : undefined"
                            :tabindex="branch.defaultTab ? 0 : undefined"
                            :data-testid="`process-status-node-${branch.key}`"
                            :class="[
                                'h-full rounded-2xl transition-all',
                                branch.state === 'current' ? 'border-slate-900 dark:border-white/35' : 'opacity-80',
                                branch.defaultTab ? 'cursor-pointer hover:border-slate-400/80 dark:hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60' : '',
                            ]"
                            @click="handleNodeSelect(branch)"
                            @keydown.enter="handleNodeSelect(branch)"
                            @keydown.space.prevent="handleNodeSelect(branch)"
                        >
                            <div class="flex items-start justify-between gap-3">
                                <div class="flex flex-col gap-1">
                                    <div class="flex items-center gap-2">
                                        <span
                                            class="text-xs font-bold"
                                            :class="branch.state === 'current'
                                                ? resolveToneClass(branch.tone)
                                                : 'text-slate-800 dark:text-[var(--text-main)]'"
                                        >
                                            {{ branch.label }}
                                        </span>
                                        <span
                                            v-if="branch.state === 'current'"
                                            :class="['text-[11px] font-semibold uppercase', resolveToneClass(branch.tone)]"
                                        >
                                            {{ branch.activeBadgeLabel ?? 'Ativo agora' }}
                                        </span>
                                    </div>
                                    <p class="text-xs text-slate-500 dark:text-[var(--text-muted)]">
                                        {{ branch.shortDescription }}
                                    </p>
                                    <p v-if="branch.timestamp" class="text-[11px] font-mono tabular-nums text-slate-500 dark:text-[var(--text-muted)]">
                                        Registrado em {{ branch.timestamp }}
                                    </p>
                                </div>
                                <component
                                    :is="resolveBranchIcon(branch)"
                                    :class="[
                                        'w-4 h-4 shrink-0',
                                        branch.state === 'current'
                                            ? resolveToneClass(branch.tone)
                                            : 'text-slate-400 dark:text-[var(--text-muted)]',
                                    ]"
                                />
                            </div>
                        </AstraCard>
                    </div>
                </div>
            </div>
        </div>
    </AstraCard>
</template>
