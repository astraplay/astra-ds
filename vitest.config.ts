import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
    cacheDir: path.resolve(__dirname, 'node_modules/.vite/ds-test'),
    plugins: [vue()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    test: {
        globals: true,
        environment: 'happy-dom',
        setupFiles: [path.resolve(__dirname, './src/testing/setup.ts')],
        include: ['src/**/*.{test,spec}.{js,ts}'],
        coverage: {
            provider: 'v8',
            reporter: ['text', 'html', 'lcov'],
            reportsDirectory: './coverage',
            include: ['src/components/**/*.{vue,ts}', 'src/composables/**/*.ts'],
            exclude: ['**/*.spec.ts', '**/*.test.ts', 'src/testing/**', 'src/volt/**'],
        },
    },
});
