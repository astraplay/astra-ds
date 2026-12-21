<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch, type CSSProperties } from 'vue';

interface Props {
    align?: 'left' | 'right' | 'top' | string;
    width?: string | number;
    contentClasses?: string;
    autoClose?: boolean;
    modelValue?: boolean;
    teleported?: boolean;
    offsetPx?: number;
}

const props = withDefaults(defineProps<Props>(), {
    align: 'right',
    width: '48',
    contentClasses: 'py-1.5 glass-modal rounded-2xl',
    autoClose: true,
    modelValue: undefined,
    teleported: false,
    offsetPx: 8,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: boolean): void;
    (e: 'open'): void;
    (e: 'close'): void;
}>();

const open = ref(props.modelValue ?? false);
const triggerRef = ref<HTMLElement | null>(null);
const menuStyle = ref<CSSProperties>({});

watch(() => props.modelValue, (newVal) => {
    if (newVal !== undefined && newVal !== open.value) {
        open.value = newVal;
    }
});

function updateTeleportPosition(): void {
    if (!props.teleported || !triggerRef.value || typeof window === 'undefined') {
        return;
    }

    const rect = triggerRef.value.getBoundingClientRect();
    const widthPxMap: Record<string, number> = {
        48: 192,
        56: 224,
        64: 256,
        72: 288,
        80: 320,
        96: 384,
    };
    const menuWidth = widthPxMap[props.width.toString()] ?? 224;
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const margin = 8;

    let left = props.align === 'left'
        ? rect.left
        : rect.right - menuWidth;

    left = Math.max(margin, Math.min(left, Math.max(margin, viewportW - menuWidth - margin)));

    const spaceBelow = viewportH - rect.bottom;
    const openUpward = spaceBelow < 240 && rect.top > spaceBelow;

    if (openUpward) {
        menuStyle.value = {
            position: 'fixed',
            left: `${left}px`,
            bottom: `${Math.max(margin, viewportH - rect.top + props.offsetPx)}px`,
            zIndex: 70,
        };
        return;
    }

    menuStyle.value = {
        position: 'fixed',
        left: `${left}px`,
        top: `${rect.bottom + props.offsetPx}px`,
        zIndex: 70,
    };
}

watch(open, async (newVal) => {
    emit('update:modelValue', newVal);
    if (newVal) {
        if (props.teleported) {
            await nextTick();
            updateTeleportPosition();
        }
        emit('open');
    } else {
        emit('close');
    }
});

function closeOnEscape(e: KeyboardEvent): void {
    if (open.value && e.key === 'Escape') {
        open.value = false;
    }
}

function handleViewportChange(): void {
    if (open.value && props.teleported) {
        updateTeleportPosition();
    }
}

onMounted(() => {
    document.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('scroll', handleViewportChange, true);
});

onUnmounted(() => {
    document.removeEventListener('keydown', closeOnEscape);
    window.removeEventListener('resize', handleViewportChange);
    window.removeEventListener('scroll', handleViewportChange, true);
});

const widthClass = computed(() => {
    const map: Record<string, string> = {
        48: 'w-48',
        56: 'w-56',
        64: 'w-64',
        72: 'w-72',
        80: 'w-80',
        96: 'w-96',
    };
    const key = props.width.toString();
    return map[key] ?? (key.startsWith('w-') ? key : 'w-48');
});

const alignmentClasses = computed(() => {
    if (props.align === 'left') {
        return 'ltr:origin-top-left rtl:origin-top-right start-0';
    }
    if (props.align === 'right') {
        return 'ltr:origin-top-right rtl:origin-top-left end-0';
    }
    return 'origin-top';
});

function close(): void {
    open.value = false;
}

defineExpose({
    open,
    close,
});
</script>

<template>
    <div class="relative inline-block">
        <div ref="triggerRef" @click="open = !open">
            <slot name="trigger" />
        </div>

        <Teleport to="body" :disabled="!teleported">
            <div
                v-show="open"
                :class="teleported ? 'fixed inset-0 z-[65]' : 'fixed inset-0 z-40'"
                @click="open = false"
            />

            <Transition
                enter-active-class="transition ease-out duration-200"
                enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100"
                leave-active-class="transition ease-in duration-75"
                leave-from-class="opacity-100 scale-100"
                leave-to-class="opacity-0 scale-95"
            >
                <div
                    v-if="open"
                    data-testid="dropdown-menu"
                    :style="teleported ? menuStyle : undefined"
                    :class="[
                        teleported ? 'z-[70]' : 'absolute z-50 mt-2',
                        widthClass,
                        teleported ? '' : alignmentClasses,
                    ]"
                    @click="autoClose ? (open = false) : undefined"
                >
                    <div :class="['overflow-hidden', contentClasses]">
                        <slot name="content" />
                    </div>
                </div>
            </Transition>
        </Teleport>
    </div>
</template>
