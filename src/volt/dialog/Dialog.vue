<template>
    <Dialog
        unstyled
        :pt="theme"
        :pt-options="{
            mergeProps: ptViewMerge,
        }"
    >
        <template #closebutton="{ closeCallback }">
            <SecondaryButton variant="text" rounded autofocus class="astra-modal-close" @click="closeCallback">
                <template #icon>
                    <TimesIcon />
                </template>
            </SecondaryButton>
        </template>
        <template #maximizebutton="{ maximized, maximizeCallback }">
            <SecondaryButton variant="text" rounded autofocus class="astra-modal-close" @click="maximizeCallback">
                <template #icon>
                    <WindowMinimizeIcon v-if="maximized" />
                    <WindowMaximizeIcon v-else />
                </template>
            </SecondaryButton>
        </template>
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
    </Dialog>
</template>

<script setup lang="ts">
import TimesIcon from '@primevue/icons/times';
import WindowMaximizeIcon from '@primevue/icons/windowmaximize';
import WindowMinimizeIcon from '@primevue/icons/windowminimize';
import Dialog, { type DialogPassThroughOptions, type DialogProps } from 'primevue/dialog';
import { ref } from 'vue';
import SecondaryButton from '../button/SecondaryButton.vue';
import { ptViewMerge } from '../utils';

interface Props extends /* @vue-ignore */ DialogProps {}
defineProps<Props>();

const theme = ref<DialogPassThroughOptions>({
    root: `max-h-[90%] max-w-screen rounded-3xl overflow-hidden
        glass-modal astra-modal-root
        text-slate-800 dark:text-slate-200
        p-maximized:w-screen p-maximized:h-screen p-maximized:top-0 p-maximized:start-0 p-maximized:max-h-full p-maximized:rounded-none`,
    header: 'astra-modal-header flex items-center justify-between shrink-0 p-5 sm:px-6 border-b border-slate-100 dark:border-white/10 rounded-t-3xl p-maximized:rounded-none',
    title: 'astra-modal-title font-bold text-lg sm:text-xl tracking-tight',
    headerActions: 'flex items-center gap-2',
    content: 'p-5 sm:p-6 p-maximized:grow overflow-y-auto',
    footer: 'astra-modal-footer shrink-0 px-5 py-4 sm:px-6 border-t border-slate-100 dark:border-white/10 bg-slate-50/95 dark:bg-[var(--bg-surface)]/95 rounded-b-3xl p-maximized:rounded-none flex justify-end gap-2',
    mask: 'p-modal:bg-black/60 p-modal:backdrop-blur-md p-modal:fixed p-modal:top-0 p-modal:start-0 p-modal:w-full p-modal:h-full',
    transition: {
        enterFromClass: 'opacity-0 scale-95',
        enterActiveClass: 'transition-all duration-150 ease-[cubic-bezier(0,0,0.2,1)]',
        leaveActiveClass: 'transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]',
        leaveToClass: 'opacity-0 scale-95',
    },
});
</script>
