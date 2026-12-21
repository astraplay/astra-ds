<script setup lang="ts">
import {
    computed,
    nextTick,
    onUnmounted,
    ref,
    watch,
    type CSSProperties,
    type Component,
} from 'vue';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import { type AstraActionMenuItem, type AstraActionMenuVariant } from './AstraActionMenu.vue';
import AstraButton from './AstraButton.vue';

export type AstraSecondaryMouseClickActionMenuVariant = AstraActionMenuVariant;

export interface AstraSecondaryMouseClickActionMenuItem extends AstraActionMenuItem {
    shortcut?: string;
}

interface Props {
    items: AstraSecondaryMouseClickActionMenuItem[];
    header?: string;
    ariaLabel?: string;
    width?: string | number;
    disabled?: boolean;
    teleported?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    header: undefined,
    ariaLabel: 'Menu de ações rápidas',
    width: '64',
    disabled: false,
    teleported: true,
});

const emit = defineEmits<{
    (e: 'select', item: AstraSecondaryMouseClickActionMenuItem): void;
    (e: 'open'): void;
    (e: 'close'): void;
}>();

const CONTEXT_MENU_OPEN_EVENT = 'astra-secondary-menu:open';

const instanceId = `astra-ctx-${Math.random().toString(36).slice(2, 10)}`;
const containerRef = ref<HTMLElement | null>(null);
const menuRef = ref<HTMLElement | null>(null);
const open = ref(false);
const pointerCoords = ref<{ x: number; y: number }>({ x: 0, y: 0 });
const menuStyle = ref<CSSProperties>({});

const visibleItems = computed(() => props.items);

const menuWidthPx = computed(() => {
    const widthPxMap: Record<string, number> = {
        48: 192,
        56: 224,
        64: 256,
        72: 288,
        80: 320,
        96: 384,
    };

    return widthPxMap[props.width.toString()] ?? 256;
});

function itemToneClasses(variant?: AstraSecondaryMouseClickActionMenuVariant): string {
    switch (variant) {
        case 'primary':
            return 'text-brand-700 hover:bg-brand-50/90 dark:text-brand-300 dark:hover:bg-brand-500/15';
        case 'success':
            return 'text-emerald-700 hover:bg-emerald-50/90 dark:text-emerald-300 dark:hover:bg-emerald-500/15';
        case 'warning':
            return 'text-amber-700 hover:bg-amber-50/90 dark:text-amber-300 dark:hover:bg-amber-500/15';
        case 'danger':
            return 'text-rose-700 hover:bg-rose-50/90 dark:text-rose-300 dark:hover:bg-rose-500/15';
        case 'default':
        default:
            return 'text-slate-700 hover:bg-slate-900/[0.06] dark:text-zinc-200 dark:hover:bg-white/10';
    }
}

function resolveMenuPosition(rawX: number, rawY: number, measuredWidth: number, measuredHeight: number): CSSProperties {
    if (typeof window === 'undefined') {
        return {
            position: 'fixed',
            left: `${rawX}px`,
            top: `${rawY}px`,
            width: `${menuWidthPx.value}px`,
            zIndex: 80,
        };
    }

    const margin = 8;
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const width = Math.max(measuredWidth, menuWidthPx.value);
    const height = Math.max(measuredHeight, 48);

    let left = rawX;
    if (left + width + margin > viewportW) {
        left = rawX - width;
    }
    left = Math.max(margin, Math.min(left, Math.max(margin, viewportW - width - margin)));

    let top = rawY;
    if (top + height + margin > viewportH) {
        top = rawY - height;
    }
    top = Math.max(margin, Math.min(top, Math.max(margin, viewportH - height - margin)));

    return {
        position: 'fixed',
        left: `${left}px`,
        top: `${top}px`,
        width: `${menuWidthPx.value}px`,
        zIndex: 80,
    };
}

async function openAt(x: number, y: number): Promise<void> {
    if (props.disabled || visibleItems.value.length === 0) {
        return;
    }

    pointerCoords.value = { x, y };
    menuStyle.value = resolveMenuPosition(x, y, menuWidthPx.value, 220);

    if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent(CONTEXT_MENU_OPEN_EVENT, { detail: { instanceId } }));
    }

    open.value = true;
    await nextTick();

    if (open.value && menuRef.value) {
        const rect = menuRef.value.getBoundingClientRect();
        menuStyle.value = resolveMenuPosition(x, y, rect.width, rect.height);
    }
}

function closeMenu(): void {
    open.value = false;
}

function handleContextMenu(event: MouseEvent): void {
    if (props.disabled || visibleItems.value.length === 0) {
        return;
    }

    event.preventDefault();
    event.stopPropagation();
    void openAt(event.clientX, event.clientY);
}

function handleTriggerKeydown(event: KeyboardEvent): void {
    if (props.disabled || visibleItems.value.length === 0) {
        return;
    }

    const isContextShortcut = event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10');
    if (!isContextShortcut) {
        return;
    }

    event.preventDefault();
    const targetEl = (event.target as HTMLElement | null) ?? containerRef.value;
    const rect = targetEl?.getBoundingClientRect();
    const x = rect ? rect.left + Math.min(24, rect.width / 2) : 16;
    const y = rect ? rect.top + Math.min(24, rect.height / 2) : 16;
    void openAt(x, y);
}

function handleSelect(item: AstraSecondaryMouseClickActionMenuItem): void {
    if (item.disabled) {
        return;
    }

    closeMenu();
    emit('select', item);
}

function handleDocumentPointerDown(event: PointerEvent | MouseEvent): void {
    if (!open.value) {
        return;
    }

    const target = event.target as Node | null;
    if (target && menuRef.value?.contains(target)) {
        return;
    }

    closeMenu();
}

function handleDocumentKeydown(event: KeyboardEvent): void {
    if (open.value && event.key === 'Escape') {
        closeMenu();
    }
}

function handleViewportChange(): void {
    if (open.value) {
        closeMenu();
    }
}

function handleSiblingContextMenuOpen(event: Event): void {
    const customEvent = event as CustomEvent<{ instanceId?: string }>;
    if (customEvent.detail?.instanceId !== instanceId && open.value) {
        closeMenu();
    }
}

function attachOpenListeners(): void {
    if (typeof window === 'undefined') {
        return;
    }
    window.addEventListener('pointerdown', handleDocumentPointerDown, true);
    window.addEventListener('mousedown', handleDocumentPointerDown, true);
    window.addEventListener('keydown', handleDocumentKeydown);
    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('scroll', handleViewportChange, true);
    window.addEventListener(CONTEXT_MENU_OPEN_EVENT, handleSiblingContextMenuOpen);
}

function detachOpenListeners(): void {
    if (typeof window === 'undefined') {
        return;
    }
    window.removeEventListener('pointerdown', handleDocumentPointerDown, true);
    window.removeEventListener('mousedown', handleDocumentPointerDown, true);
    window.removeEventListener('keydown', handleDocumentKeydown);
    window.removeEventListener('resize', handleViewportChange);
    window.removeEventListener('scroll', handleViewportChange, true);
    window.removeEventListener(CONTEXT_MENU_OPEN_EVENT, handleSiblingContextMenuOpen);
}

watch(open, (isOpen) => {
    if (isOpen) {
        attachOpenListeners();
        emit('open');
        return;
    }

    detachOpenListeners();
    emit('close');
});

onUnmounted(() => {
    detachOpenListeners();
});

defineExpose({
    openAt,
    close: closeMenu,
});

function resolveIconComponent(icon?: Component): Component | undefined {
    return icon;
}
</script>

<template>
    <div
        ref="containerRef"
        data-astra-secondary-mouse-click-trigger="true"
        class="contents"
        @contextmenu="handleContextMenu"
        @keydown="handleTriggerKeydown"
    >
        <slot />
    </div>

    <Teleport to="body" :disabled="!teleported">
        <Transition
            enter-active-class="transition ease-out duration-150"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
            leave-active-class="transition ease-in duration-100"
            leave-from-class="opacity-100 scale-100"
            leave-to-class="opacity-0 scale-95"
        >
            <div
                v-if="open"
                ref="menuRef"
                role="menu"
                :aria-label="ariaLabel"
                data-testid="secondary-mouse-click-action-menu"
                :style="menuStyle"
                class="p-1.5 glass-modal rounded-2xl shadow-dropdown border border-slate-200/80 dark:border-white/15"
                @contextmenu.prevent
            >
                <div
                    v-if="header"
                    data-testid="secondary-mouse-click-action-menu-header"
                    class="px-3 py-1.5 mb-1 border-b border-slate-200/80 dark:border-white/10 text-[11px] font-semibold text-slate-500 dark:text-zinc-400 truncate"
                >
                    {{ header }}
                </div>

                <div class="flex flex-col gap-0.5">
                    <template v-for="item in visibleItems" :key="item.key">
                        <div
                            v-if="item.dividerBefore"
                            class="my-1 border-t border-slate-200/80 dark:border-white/10"
                            role="separator"
                        />
                        <AstraButton
                            :data-menu-key="item.key"
                            role="menuitem"
                            :variant="ButtonVariant.GHOST"
                            :size="ButtonSize.SM"
                            :disabled="item.disabled"
                            full-width
                            :class="[
                                '!justify-between !px-3 !py-2 !rounded-xl font-medium text-xs transition-colors gap-2',
                                itemToneClasses(item.variant),
                            ]"
                            @click="handleSelect(item)"
                        >
                            <span class="inline-flex items-center gap-2 min-w-0">
                                <component
                                    :is="resolveIconComponent(item.icon)"
                                    v-if="item.icon"
                                    class="w-3.5 h-3.5 shrink-0"
                                />
                                <span class="truncate">{{ item.label }}</span>
                            </span>
                            <span
                                v-if="item.shortcut"
                                class="text-[10px] font-mono opacity-60 shrink-0"
                            >
                                {{ item.shortcut }}
                            </span>
                        </AstraButton>
                    </template>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>
