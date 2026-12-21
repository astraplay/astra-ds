import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

export default defineConfig({
    cacheDir: path.resolve(import.meta.dirname, 'node_modules/.vite/ds'),
    plugins: [vue()],
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, './src'),
        },
    },
    build: {
        lib: {
            entry: {
                index: path.resolve(import.meta.dirname, 'src/index.ts'),
                'volt/index': path.resolve(import.meta.dirname, 'src/volt/index.ts'),
            },
            formats: ['es'],
        },
        rollupOptions: {
            external: [
                'vue',
                'primevue',
                /^primevue\/.*/,
                /^@primevue\/.*/,
                'lucide-vue-next',
                'tailwind-merge',
            ],
        },
    },
});
