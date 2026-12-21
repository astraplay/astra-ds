<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { Bell, CheckCheck } from 'lucide-vue-next';
import { BadgeVariant } from '../enums/BadgeEnum';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import { sanitizeSafeUrl } from '../utils/urlSecurity';
import AstraBadge from './AstraBadge.vue';
import AstraButton from './AstraButton.vue';

export interface AstraNotificationItem {
    id: string;
    title: string;
    description?: string;
    time?: string;
    read?: boolean;
    to?: string;
    variant?: 'info' | 'warning' | 'success' | 'danger';
}

interface Props {
    notifications?: AstraNotificationItem[];
    unreadCount?: number;
    loading?: boolean;
    notificationsTo?: string;
}

const props = withDefaults(defineProps<Props>(), {
    notifications: () => [],
    unreadCount: undefined,
    loading: false,
    notificationsTo: undefined,
});

const emit = defineEmits<{
    (e: 'open'): void;
    (e: 'mark-all-read'): void;
    (e: 'select', item: AstraNotificationItem): void;
    (e: 'view-all'): void;
}>();

const open = ref(false);
const containerRef = ref<HTMLElement | null>(null);

const resolvedUnreadCount = computed(
    () => props.unreadCount ?? props.notifications.filter((item) => !item.read).length,
);

function toggleOpen(): void {
    open.value = !open.value;
    if (open.value) {
        emit('open');
    }
}

function handleSelect(item: AstraNotificationItem): void {
    open.value = false;
    emit('select', item);
}

function handleViewAll(): void {
    open.value = false;
    emit('view-all');
}

function handleDocumentClick(event: MouseEvent): void {
    if (!open.value || !containerRef.value) {
        return;
    }

    const target = event.target as Node | null;
    if (target && !containerRef.value.contains(target)) {
        open.value = false;
    }
}

function handleEscape(event: KeyboardEvent): void {
    if (event.key === 'Escape' && open.value) {
        open.value = false;
    }
}

function dotColorClass(variant?: AstraNotificationItem['variant']): string {
    switch (variant) {
        case 'danger':
            return 'bg-rose-500';
        case 'warning':
            return 'bg-amber-500';
        case 'success':
            return 'bg-emerald-500';
        case 'info':
        default:
            return 'bg-sky-600 dark:bg-sky-400';
    }
}

onMounted(() => {
    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleEscape);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleDocumentClick);
    document.removeEventListener('keydown', handleEscape);
});
</script>

<template>
    <div ref="containerRef" class="relative shrink-0">
        <AstraButton
            :variant="ButtonVariant.GHOST"
            :size="ButtonSize.XS"
            class="p-2 overflow-visible gap-0 rounded-lg"
            aria-label="Notificações"
            :aria-expanded="open"
            @click="toggleOpen"
        >
            <template #icon-left>
                <span class="relative inline-flex items-center justify-center">
                    <Bell class="w-4 h-4 shrink-0" />
                    <span
                        v-if="resolvedUnreadCount > 0"
                        data-testid="notification-badge"
                        class="pointer-events-none absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold leading-none tabular-nums shadow-xs"
                    >
                        {{ resolvedUnreadCount > 9 ? '9+' : resolvedUnreadCount }}
                    </span>
                </span>
            </template>
            <span class="sr-only">Notificações</span>
        </AstraButton>

        <div
            v-if="open"
            data-testid="notification-popover"
            class="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl glass-modal p-3 z-50"
        >
            <div class="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-200/70 dark:border-white/10">
                <div class="flex items-center gap-2">
                    <span class="text-sm font-semibold text-slate-900 dark:text-[var(--text-main)]">
                        Notificações
                    </span>
                    <AstraBadge v-if="resolvedUnreadCount > 0" :variant="BadgeVariant.INFO">
                        {{ resolvedUnreadCount }} nova(s)
                    </AstraBadge>
                </div>

                <AstraButton
                    v-if="resolvedUnreadCount > 0"
                    :variant="ButtonVariant.GHOST"
                    :size="ButtonSize.XS"
                    @click="emit('mark-all-read')"
                >
                    <template #icon-left>
                        <CheckCheck class="w-3 h-3" />
                    </template>
                    Marcar lidas
                </AstraButton>
            </div>

            <div v-if="loading && notifications.length === 0" class="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Carregando notificações...
            </div>

            <div v-else-if="notifications.length === 0" class="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Nenhuma notificação pendente.
            </div>

            <div v-else class="flex flex-col gap-1.5 max-h-72 overflow-y-auto">
                <a
                    v-for="item in notifications"
                    :key="item.id"
                    :href="sanitizeSafeUrl(item.to) ?? '#'"
                    :class="[
                        'flex items-start gap-2.5 p-2.5 rounded-xl transition-colors text-left',
                        item.read
                            ? 'opacity-75 hover:bg-slate-900/5 dark:hover:bg-white/5'
                            : 'bg-slate-100/80 dark:bg-white/10 hover:bg-slate-100 dark:hover:bg-white/15',
                    ]"
                    @click.prevent="handleSelect(item)"
                >
                    <span :class="['mt-1.5 w-2 h-2 rounded-full shrink-0', dotColorClass(item.variant)]" />
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-2">
                            <p class="text-xs font-semibold text-slate-900 dark:text-[var(--text-main)] truncate">
                                {{ item.title }}
                            </p>
                            <span v-if="item.time" class="text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                                {{ item.time }}
                            </span>
                        </div>
                        <p v-if="item.description" class="mt-0.5 text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                            {{ item.description }}
                        </p>
                    </div>
                </a>
            </div>

            <div
                v-if="notificationsTo"
                class="pt-2 mt-2 border-t border-slate-200/70 dark:border-white/10"
            >
                <AstraButton
                    type="button"
                    :variant="ButtonVariant.GHOST"
                    :size="ButtonSize.XS"
                    full-width
                    data-testid="notification-view-all-button"
                    @click="handleViewAll"
                >
                    Ver todas as notificações
                </AstraButton>
            </div>
        </div>
    </div>
</template>
