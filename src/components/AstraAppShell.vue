<script setup lang="ts">
import { computed, onBeforeUnmount, ref, type Component } from 'vue';
import {
    LogOut,
    Menu,
    Sparkles,
    UserCog,
    X,
} from 'lucide-vue-next';
import { BadgeSize, BadgeVariant } from '../enums/BadgeEnum';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import VoltDrawer from '../volt/drawer/Drawer.vue';
import AstraBadge from './AstraBadge.vue';
import AstraButton from './AstraButton.vue';
import AstraNotificationBell, { type AstraNotificationItem } from './AstraNotificationBell.vue';
import AstraThemeToggle from './AstraThemeToggle.vue';
import AstraToastContainer from './AstraToastContainer.vue';

export interface AstraNavSubItem {
    key: string;
    label: string;
    to: string;
    icon?: Component;
    badge?: string | number;
}

export interface AstraNavItem {
    key: string;
    label: string;
    to: string;
    icon?: Component;
    badge?: string | number;
    isAi?: boolean;
    children?: AstraNavSubItem[];
}

export interface AstraNavGroup {
    id: string;
    title: string;
    items: AstraNavItem[];
}

interface Props {
    portalTitle: string;
    portalSubtitle?: string;
    navItems?: AstraNavItem[];
    navGroups?: AstraNavGroup[];
    activeKey?: string;
    userName?: string;
    userEmail?: string;
    userBadge?: string;
    userBadgeIcon?: Component;
    userBadgeIconClass?: string;
    userProfileTo?: string;
    notifications?: AstraNotificationItem[];
    unreadNotificationsCount?: number;
    notificationsTo?: string;
    fullHeight?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    portalSubtitle: undefined,
    navItems: () => [],
    navGroups: undefined,
    activeKey: undefined,
    userName: undefined,
    userEmail: undefined,
    userBadge: undefined,
    userBadgeIcon: undefined,
    userBadgeIconClass: undefined,
    userProfileTo: undefined,
    notifications: () => [],
    unreadNotificationsCount: undefined,
    notificationsTo: undefined,
    fullHeight: false,
});

const emit = defineEmits<{
    (e: 'navigate', to: string): void;
    (e: 'logout'): void;
    (e: 'mark-all-notifications-read'): void;
    (e: 'notification-click', item: AstraNotificationItem): void;
}>();

const mobileDrawerOpen = ref(false);

const normalizedGroups = computed<AstraNavGroup[]>(() => {
    if (props.navGroups && props.navGroups.length > 0) {
        return props.navGroups;
    }
    return [
        {
            id: 'main',
            title: props.portalSubtitle || 'Navegação',
            items: props.navItems,
        },
    ];
});

const homeTo = computed(() => props.navItems[0]?.to ?? normalizedGroups.value[0]?.items[0]?.to ?? '/');
const portalInitial = computed(() => props.portalTitle.trim().charAt(0).toUpperCase() || 'A');

const hoveredItem = ref<{
    item: AstraNavItem;
    top: number;
} | null>(null);
const flyoutOpenTop = ref<number | null>(null);

let closeHoverTimer: ReturnType<typeof setTimeout> | null = null;

function clearHoverTimer(): void {
    if (closeHoverTimer) {
        clearTimeout(closeHoverTimer);
        closeHoverTimer = null;
    }
}

function openItemFlyout(item: AstraNavItem, event: MouseEvent): void {
    clearHoverTimer();
    const target = event.currentTarget as HTMLElement | null;
    if (!target || typeof target.getBoundingClientRect !== 'function') {
        return;
    }
    const rect = target.getBoundingClientRect();
    const clampedTop = Math.min(rect.top, (typeof window !== 'undefined' ? window.innerHeight : 768) - 200);
    hoveredItem.value = { item, top: clampedTop };
    flyoutOpenTop.value = clampedTop;
}

function scheduleCloseHover(): void {
    clearHoverTimer();
    closeHoverTimer = setTimeout(() => {
        hoveredItem.value = null;
        flyoutOpenTop.value = null;
    }, 120);
}

function isItemActive(item: AstraNavItem): boolean {
    if (props.activeKey === item.key) {
        return true;
    }
    return Boolean(item.children?.some((child) => child.key === props.activeKey));
}

function handleNavigate(to: string): void {
    mobileDrawerOpen.value = false;
    hoveredItem.value = null;
    flyoutOpenTop.value = null;
    emit('navigate', to);
}

function handleOpenProfile(): void {
    if (!props.userProfileTo) {
        return;
    }
    handleNavigate(props.userProfileTo);
}

function handleLogout(): void {
    mobileDrawerOpen.value = false;
    emit('logout');
}

onBeforeUnmount(() => {
    clearHoverTimer();
});
</script>

<template>
    <div
        :class="[
            'min-h-screen astra-liquid-canvas text-slate-900 dark:text-slate-200 flex flex-col selection:bg-slate-900 selection:text-white dark:selection:bg-white dark:selection:text-slate-900',
            props.fullHeight ? 'lg:h-screen lg:overflow-hidden' : '',
        ]"
    >
        <!-- 1. Slim Full-Height Seam-Free Mini-Sidebar (56px rail, borderless optical glass) -->
        <aside
            data-testid="desktop-sidebar"
            class="hidden lg:flex fixed inset-y-0 left-0 z-30 w-[56px] glass-surface astra-liquid-glass-elevated !border-0 !shadow-none bg-[var(--bg-sidebar)]/90 backdrop-blur-2xl flex-col items-center py-2 select-none"
        >
            <!-- Top Brand Slot aligned with 48px Header -->
            <div class="h-10 w-full flex items-center justify-center shrink-0">
                <a
                    :href="homeTo"
                    :title="portalTitle"
                    class="w-8 h-8 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-bold text-xs flex items-center justify-center shadow-sm transition-transform hover:scale-105"
                    @click.prevent="handleNavigate(homeTo)"
                >
                    <slot name="sidebar-brand">
                        <span aria-hidden="true">{{ portalInitial }}</span>
                        <span class="sr-only">{{ portalTitle }}</span>
                    </slot>
                </a>
            </div>

            <div class="astra-hairline w-6 my-2 shrink-0" />

            <!-- Full-Space Scrollable Nav Pills -->
            <nav
                aria-label="Menu principal"
                class="flex-1 min-h-0 overflow-y-auto no-scrollbar w-full px-1.5 flex flex-col items-center gap-1"
            >
                <template v-for="(group, gIdx) in normalizedGroups" :key="group.id">
                    <div
                        v-if="gIdx > 0"
                        class="astra-hairline w-6 my-1 shrink-0"
                    />

                    <a
                        v-for="item in group.items"
                        :key="item.key"
                        :href="item.to"
                        :aria-label="item.label"
                        :class="[
                            'relative w-full h-9 rounded-2xl flex items-center justify-center transition-all shrink-0',
                            isItemActive(item)
                                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm'
                                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/[0.07] dark:hover:bg-white/10',
                        ]"
                        @mouseenter="openItemFlyout(item, $event)"
                        @mouseleave="scheduleCloseHover"
                        @click.prevent="handleNavigate(item.to)"
                    >
                        <component :is="item.icon" v-if="item.icon" class="w-3.5 h-3.5" />
                        <span v-else aria-hidden="true" class="text-[11px] font-bold">{{ item.label.charAt(0).toUpperCase() }}</span>
                        <span class="sr-only">{{ item.label }}</span>

                        <span
                            v-if="item.badge !== undefined && item.badge !== ''"
                            class="absolute top-0.5 right-0.5 min-w-3.5 h-3.5 px-1 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-[8px] font-bold leading-3.5 text-center"
                        >
                            {{ item.badge }}
                        </span>
                    </a>
                </template>
            </nav>
        </aside>

        <!-- Floating Tooltip / Submenu Flyout -->
        <Teleport to="body">
            <div
                v-if="hoveredItem && flyoutOpenTop !== null"
                class="hidden lg:block fixed left-[58px] z-50 pl-1.5"
                :style="{ top: `${flyoutOpenTop}px` }"
                @mouseenter="clearHoverTimer"
                @mouseleave="scheduleCloseHover"
            >
                <div
                    :class="[
                        hoveredItem.item.children && hoveredItem.item.children.length > 0
                            ? 'min-w-44 max-w-60 p-1.5 rounded-2xl glass-modal space-y-1'
                            : 'px-2.5 py-1.5 rounded-xl glass-modal',
                    ]"
                >
                    <div
                        :class="[
                            'flex items-center justify-between gap-2',
                            hoveredItem.item.children && hoveredItem.item.children.length > 0 ? 'px-2.5 py-1' : '',
                        ]"
                    >
                        <span class="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-[var(--text-main)] whitespace-nowrap">
                            <Sparkles v-if="hoveredItem.item.isAi" class="w-3 h-3 text-brand-600 dark:text-brand-400 shrink-0" />
                            <span class="truncate">{{ hoveredItem.item.label }}</span>
                        </span>
                        <AstraBadge v-if="hoveredItem.item.badge !== undefined && hoveredItem.item.badge !== ''" :size="BadgeSize.SM">
                            {{ hoveredItem.item.badge }}
                        </AstraBadge>
                    </div>

                    <template v-if="hoveredItem.item.children && hoveredItem.item.children.length > 0">
                        <div class="astra-hairline mx-1" />
                        <a
                            v-for="child in hoveredItem.item.children"
                            :key="child.key"
                            :href="child.to"
                            :class="[
                                'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors',
                                activeKey === child.key
                                    ? 'bg-slate-900 text-white dark:bg-white/15 dark:text-white'
                                    : 'text-slate-600 dark:text-[var(--text-muted)] hover:bg-slate-900/[0.06] dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white',
                            ]"
                            @click.prevent="handleNavigate(child.to)"
                        >
                            <span class="flex items-center gap-2 min-w-0">
                                <component :is="child.icon" v-if="child.icon" class="w-3.5 h-3.5 shrink-0" />
                                <span class="truncate">{{ child.label }}</span>
                            </span>
                            <AstraBadge v-if="child.badge !== undefined && child.badge !== ''" :size="BadgeSize.SM">
                                {{ child.badge }}
                            </AstraBadge>
                        </a>
                    </template>
                </div>
            </div>
        </Teleport>

        <!-- 2. Full-Screen Mobile Curved Liquid Glass Drawer -->
        <VoltDrawer
            v-model:visible="mobileDrawerOpen"
            position="left"
            class="!w-full sm:!max-w-sm lg:hidden !h-full !border-0 !bg-transparent !shadow-none"
            :modal="true"
        >
            <template #container="{ closeCallback }">
                <div
                    data-testid="mobile-sidebar"
                    class="flex flex-col h-full rounded-r-[28px] glass-dock text-slate-800 dark:text-[var(--text-main)] overflow-hidden"
                >
                    <div class="h-14 flex items-center justify-between px-4 shrink-0">
                        <div class="min-w-0">
                            <p class="font-bold text-sm tracking-tight truncate">
                                {{ portalTitle }}
                            </p>
                            <p v-if="portalSubtitle" class="text-[11px] text-slate-500 dark:text-[var(--text-muted)] truncate">
                                {{ portalSubtitle }}
                            </p>
                        </div>

                        <AstraButton
                            :variant="ButtonVariant.GHOST"
                            :size="ButtonSize.XS"
                            aria-label="Fechar menu"
                            @click="closeCallback"
                        >
                            <template #icon-left>
                                <X class="w-4 h-4" />
                            </template>
                            <span class="sr-only">Fechar</span>
                        </AstraButton>
                    </div>

                    <div class="astra-hairline mx-4" />

                    <div class="flex-1 min-h-0 overflow-y-auto py-3 px-3.5 space-y-2">
                        <template v-for="(group, gIdx) in normalizedGroups" :key="group.id">
                            <div v-if="gIdx > 0" class="astra-hairline my-2 mx-2" />

                            <div class="pt-1.5 pb-1 px-3">
                                <span class="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                                    {{ group.title }}
                                </span>
                            </div>

                            <nav aria-label="Menu mobile" class="space-y-0.5">
                                <a
                                    v-for="item in group.items"
                                    :key="item.key"
                                    :href="item.to"
                                    :class="[
                                        'flex items-center justify-between px-3 py-2 rounded-2xl text-sm font-medium transition-all cursor-pointer',
                                        isItemActive(item)
                                            ? 'bg-slate-900 text-white dark:bg-white/15 dark:text-white font-semibold shadow-2xs'
                                            : 'text-slate-700 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08]',
                                    ]"
                                    @click.prevent="handleNavigate(item.to)"
                                >
                                    <span class="flex items-center gap-2.5 min-w-0">
                                        <component :is="item.icon" v-if="item.icon" class="w-3.5 h-3.5 shrink-0" />
                                        <span class="truncate">{{ item.label }}</span>
                                    </span>
                                    <AstraBadge
                                        v-if="item.badge !== undefined && item.badge !== ''"
                                        :variant="isItemActive(item) ? BadgeVariant.INFO : BadgeVariant.SECONDARY"
                                        :size="BadgeSize.SM"
                                    >
                                        {{ item.badge }}
                                    </AstraBadge>
                                </a>
                            </nav>
                        </template>
                    </div>
                </div>
            </template>
        </VoltDrawer>

        <!-- 3. Right Content Column + Full-Width Seam-Free Top Header + Curved Content Surface -->
        <div
            :class="[
                'flex-1 min-w-0 flex flex-col min-h-screen lg:pl-[56px]',
                props.fullHeight ? 'lg:h-full lg:min-h-0' : '',
            ]"
        >
            <slot name="top-banner" />

            <header
                data-testid="top-utility-header"
                class="sticky top-0 z-20 w-full h-12 glass-surface astra-liquid-glass-elevated !border-0 !shadow-none bg-[var(--bg-header)] backdrop-blur-2xl px-[2%] sm:px-[1.5%] flex items-center justify-between gap-2 sm:gap-3 transition-all"
            >
                <div class="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 overflow-hidden">
                    <AstraButton
                        class="lg:hidden shrink-0 !w-8 !h-8 !p-0 !rounded-full"
                        :variant="ButtonVariant.GHOST"
                        :size="ButtonSize.XS"
                        aria-label="Abrir menu"
                        @click="mobileDrawerOpen = true"
                    >
                        <template #icon-left>
                            <Menu class="w-4 h-4" />
                        </template>
                        <span class="sr-only">Menu</span>
                    </AstraButton>

                    <slot name="header-left">
                        <div class="min-w-0 flex items-center gap-2">
                            <span class="text-sm font-semibold tracking-tight text-slate-900 dark:text-[var(--text-main)] truncate">
                                {{ portalTitle }}
                            </span>
                            <span
                                v-if="portalSubtitle"
                                class="hidden md:inline text-xs text-slate-500 dark:text-zinc-400 truncate"
                            >
                                {{ portalSubtitle }}
                            </span>
                        </div>
                    </slot>
                </div>

                <div
                    v-if="$slots['header-center']"
                    class="hidden md:flex items-center justify-center flex-1 max-w-md px-2"
                >
                    <slot name="header-center" />
                </div>

                <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <slot name="header-actions" />

                    <AstraNotificationBell
                        :notifications="notifications"
                        :unread-count="unreadNotificationsCount"
                        :notifications-to="notificationsTo"
                        @mark-all-read="emit('mark-all-notifications-read')"
                        @select="emit('notification-click', $event)"
                        @view-all="notificationsTo ? handleNavigate(notificationsTo) : undefined"
                    />

                    <AstraThemeToggle mode="menu" />

                    <div
                        v-if="userName || userBadge || userBadgeIcon || userProfileTo"
                        class="flex items-center gap-1.5 pl-1 sm:pl-2 ml-0.5 text-xs"
                    >
                        <span class="hidden sm:inline-block w-1 h-1 rounded-full bg-slate-300 dark:bg-white/25 mr-0.5" />
                        <AstraButton
                            v-if="userProfileTo"
                            type="button"
                            :variant="ButtonVariant.GHOST"
                            :size="ButtonSize.XS"
                            data-testid="user-profile-trigger"
                            aria-label="Minha Conta"
                            title="Minha Conta · Editar perfil, senha e MFA"
                            class="!rounded-full !px-2 !py-1 !gap-1.5 text-xs hover:!bg-slate-900/[0.06] dark:hover:!bg-white/10"
                            @click="handleOpenProfile"
                        >
                            <UserCog
                                v-if="!userBadgeIcon"
                                class="w-3.5 h-3.5 sm:hidden shrink-0 text-slate-600 dark:text-zinc-300"
                                aria-hidden="true"
                            />
                            <span v-if="userName" class="hidden sm:inline font-medium text-slate-800 dark:text-[var(--text-main)] max-w-32 truncate">
                                {{ userName }}
                            </span>
                            <span
                                v-if="userBadgeIcon"
                                data-testid="user-role-icon"
                                role="img"
                                :title="userBadge || undefined"
                                :aria-label="userBadge || undefined"
                                :class="[
                                    'inline-flex items-center justify-center shrink-0',
                                    userBadgeIconClass || 'text-slate-500 dark:text-zinc-400',
                                ]"
                            >
                                <component :is="userBadgeIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span v-else-if="userBadge" class="hidden md:inline text-[11px] text-slate-500 dark:text-zinc-400">
                                · {{ userBadge }}
                            </span>
                        </AstraButton>
                        <template v-else>
                            <span v-if="userName" class="font-medium text-slate-800 dark:text-[var(--text-main)] max-w-32 truncate">
                                {{ userName }}
                            </span>
                            <span
                                v-if="userBadgeIcon"
                                data-testid="user-role-icon"
                                role="img"
                                :title="userBadge || undefined"
                                :aria-label="userBadge || undefined"
                                :class="[
                                    'inline-flex items-center justify-center shrink-0',
                                    userBadgeIconClass || 'text-slate-500 dark:text-zinc-400',
                                ]"
                            >
                                <component :is="userBadgeIcon" class="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span v-else-if="userBadge" class="hidden md:inline text-[11px] text-slate-500 dark:text-zinc-400">
                                · {{ userBadge }}
                            </span>
                        </template>
                    </div>

                    <AstraButton
                        :variant="ButtonVariant.GHOST"
                        :size="ButtonSize.XS"
                        class="!rounded-full !text-slate-600 dark:!text-zinc-300 hover:!text-slate-950 dark:hover:!text-white"
                        @click="handleLogout"
                    >
                        <template #icon-left>
                            <LogOut class="w-3.5 h-3.5" />
                        </template>
                        <span class="hidden sm:inline">Sair</span>
                    </AstraButton>
                </div>
            </header>

            <main
                :class="[
                    'flex-1 w-full bg-[var(--bg-surface)]/90 lg:rounded-tl-[24px] shadow-[inset_1px_1px_0_rgba(255,255,255,0.65),inset_0_0_0_1px_rgba(148,163,184,0.22)] dark:shadow-[inset_1px_1px_0_rgba(255,255,255,0.06),inset_0_0_0_1px_rgba(255,255,255,0.06)] transition-all',
                    props.fullHeight ? 'min-h-0 flex flex-col' : '',
                ]"
            >
                <div
                    data-testid="shell-route-container"
                    :class="[
                        'w-full',
                        props.fullHeight
                            ? 'flex-1 min-h-0 flex flex-col p-2 sm:p-3'
                            : 'px-[2%] sm:px-[1.5%] py-5 sm:py-6',
                    ]"
                >
                    <div v-if="$slots.inspector" class="flex flex-col xl:flex-row items-start gap-5">
                        <div class="flex-1 min-w-0 w-full">
                            <slot />
                        </div>
                        <aside
                            data-testid="shell-inspector"
                            class="w-full xl:w-[304px] shrink-0"
                        >
                            <slot name="inspector" />
                        </aside>
                    </div>
                    <slot v-else />
                </div>
            </main>

            <AstraToastContainer @navigate="handleNavigate" />
        </div>
    </div>
</template>
