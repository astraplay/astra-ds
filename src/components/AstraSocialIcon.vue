<script setup lang="ts">
export type AstraSocialNetwork =
    | 'instagram'
    | 'youtube'
    | 'tiktok'
    | 'facebook'
    | 'x'
    | 'whatsapp_group';

interface Props {
    network: AstraSocialNetwork;
    sizeClass?: string;
}

withDefaults(defineProps<Props>(), {
    sizeClass: 'w-4 h-4',
});
</script>

<template>
    <svg
        v-if="network === 'instagram'"
        :data-social-icon="network"
        :class="['shrink-0', sizeClass]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.9"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>

    <svg
        v-else-if="network === 'youtube'"
        :data-social-icon="network"
        :class="['shrink-0', sizeClass]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.9"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
    </svg>

    <svg
        v-else-if="network === 'tiktok'"
        :data-social-icon="network"
        :class="['shrink-0', sizeClass]"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
    >
        <path
            d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.048.87.14V9.4a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3.14 15.7 6.34 6.34 0 0 0 9.48 22a6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.77 1.52V6.81a4.84 4.84 0 0 1-1-.12Z"
        />
    </svg>

    <svg
        v-else-if="network === 'facebook'"
        :data-social-icon="network"
        :class="['shrink-0', sizeClass]"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
    >
        <path
            d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z"
        />
    </svg>

    <svg
        v-else-if="network === 'x'"
        :data-social-icon="network"
        :class="['shrink-0', sizeClass]"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
    >
        <path
            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"
        />
    </svg>

    <svg
        v-else
        :data-social-icon="network"
        :class="['shrink-0', sizeClass]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.9"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <path d="M21 11.5a8.5 8.5 0 0 1-12.56 7.47L3 20.5l1.58-4.96A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M9.4 8.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1.1 2.6c.1.2 1.8 2.8 4.4 3.8 2.2.8 2.6.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3s-1.5-.7-1.7-.8-.4-.1-.6.1c-.2.3-.7.8-.8 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.6-1.5-.8-2Z" fill="currentColor" stroke="none" />
    </svg>
</template>
