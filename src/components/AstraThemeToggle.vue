<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { Check, Monitor, Moon, Sun } from 'lucide-vue-next';
import { type ThemeMode, useTheme } from '../composables/useTheme';
import { ButtonSize, ButtonVariant } from '../enums/ButtonEnum';
import AstraButton from './AstraButton.vue';

interface Props {
    mode?: 'toggle' | 'menu';
}

const props = withDefaults(defineProps<Props>(), {
    mode: 'toggle',
});

const { currentTheme, setTheme } = useTheme();
const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

const options: { mode: ThemeMode; label: string; icon: typeof Sun }[] = [
    { mode: 'light', label: 'Modo Claro', icon: Sun },
    { mode: 'dark', label: 'Modo Escuro', icon: Moon },
    { mode: 'system', label: 'Tema do Sistema', icon: Monitor },
];

const isDark = computed(() => {
    if (currentTheme.value === 'dark') {
        return true;
    }
    if (currentTheme.value === 'light') {
        return false;
    }
    return typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-color-scheme: dark)').matches;
});

function handleTriggerClick(): void {
    if (props.mode === 'menu') {
        isOpen.value = !isOpen.value;
        return;
    }
    setTheme(isDark.value ? 'light' : 'dark');
}

function selectTheme(nextMode: ThemeMode): void {
    setTheme(nextMode);
    isOpen.value = false;
}

function handleClickOutside(e: MouseEvent): void {
    if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) {
        isOpen.value = false;
    }
}

function handleKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && isOpen.value) {
        isOpen.value = false;
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
    document.removeEventListener('keydown', handleKeyDown);
});
</script>

<template>
    <div ref="dropdownRef" class="relative inline-block text-left">
        <AstraButton
            :variant="ButtonVariant.GHOST"
            :size="ButtonSize.XS"
            class="!p-1.5 rounded-lg text-slate-700 dark:text-zinc-300 hover:!text-slate-950 dark:hover:!text-white hover:!bg-slate-900/5 dark:hover:!bg-white/10"
            :title="mode === 'menu' ? `Tema: ${currentTheme}` : (isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro')"
            :aria-expanded="mode === 'menu' ? isOpen : undefined"
            aria-label="Alternar tema de cores"
            @click="handleTriggerClick"
        >
            <Sun v-if="currentTheme === 'light'" class="w-3.5 h-3.5 text-amber-500" />
            <Moon v-else-if="currentTheme === 'dark'" class="w-3.5 h-3.5 text-slate-600 dark:text-white" />
            <Monitor v-else class="w-3.5 h-3.5 text-slate-600 dark:text-zinc-300" />
        </AstraButton>

        <Transition
            enter-active-class="transition ease-out duration-120"
            enter-from-class="opacity-0 scale-95 -translate-y-1"
            enter-to-class="opacity-100 scale-100 translate-y-0"
            leave-active-class="transition ease-in duration-75"
            leave-from-class="opacity-100 scale-100 translate-y-0"
            leave-to-class="opacity-0 scale-95 -translate-y-1"
        >
            <div
                v-if="mode === 'menu' && isOpen"
                data-testid="theme-menu"
                class="absolute right-0 z-50 mt-2 w-44 rounded-2xl glass-modal p-1.5 space-y-0.5"
            >
                <AstraButton
                    v-for="opt in options"
                    :key="opt.mode"
                    type="button"
                    :variant="ButtonVariant.GHOST"
                    :size="ButtonSize.XS"
                    full-width
                    :class="[
                        '!justify-between !px-2.5 !py-1.5 rounded-xl text-xs font-medium',
                        currentTheme === opt.mode
                            ? '!bg-slate-900 !text-white dark:!bg-white/15 dark:!text-white font-semibold'
                            : '!text-slate-700 dark:!text-zinc-300 hover:!bg-slate-100 dark:hover:!bg-white/10',
                    ]"
                    @click="selectTheme(opt.mode)"
                >
                    <span class="flex items-center gap-2">
                        <component
                            :is="opt.icon"
                            :class="[
                                'w-3.5 h-3.5 shrink-0',
                                opt.mode === 'light'
                                    ? 'text-amber-500'
                                    : (opt.mode === 'dark' ? 'text-slate-500 dark:text-white' : 'text-slate-500 dark:text-zinc-400'),
                            ]"
                        />
                        <span>{{ opt.label }}</span>
                    </span>
                    <Check v-if="currentTheme === opt.mode" class="w-3 h-3 shrink-0" />
                </AstraButton>
            </div>
        </Transition>
    </div>
</template>
