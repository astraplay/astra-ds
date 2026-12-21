// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { ESLint } from 'eslint';

const CONSUMER_CONFIG_PATH = decodeURIComponent(
    new URL('../../eslint.consumer.config.js', import.meta.url).pathname,
);
const CONSUMER_CWD = decodeURIComponent(
    new URL('../../', import.meta.url).pathname,
).replace(/\/$/, '');

async function lintSnippet(code: string, relativeFilePath: string) {
    const eslint = new ESLint({
        cwd: CONSUMER_CWD,
        overrideConfigFile: CONSUMER_CONFIG_PATH,
    });

    const results = await eslint.lintText(code, {
        filePath: `${CONSUMER_CWD}/${relativeFilePath}`,
    });

    return results[0]!;
}

describe('ESLint Consumer DS Guard', () => {
    it('blocks native <button> in consumer apps', async () => {
        const result = await lintSnippet(
            '<template>\n    <button type="button">Enviar</button>\n</template>\n',
            'src/views/SampleView.vue',
        );

        expect(result.errorCount).toBeGreaterThan(0);
        expect(result.messages.some((m) => m.ruleId === 'vue/no-restricted-html-elements')).toBe(true);
    });

    it('blocks native alert/confirm in consumer apps', async () => {
        const result = await lintSnippet(
            "<script setup lang=\"ts\">\nconfirm('Tem certeza?');\n</script>\n<template>\n    <div />\n</template>\n",
            'src/views/SampleView.vue',
        );

        expect(result.errorCount).toBeGreaterThan(0);
        expect(result.messages.some((m) => m.ruleId === 'no-alert')).toBe(true);
    });

    it('blocks direct primevue component imports in consumer apps', async () => {
        const result = await lintSnippet(
            "<script setup lang=\"ts\">\nimport Button from 'primevue/button';\nvoid Button;\n</script>\n<template>\n    <div />\n</template>\n",
            'src/views/SampleView.vue',
        );

        expect(result.errorCount).toBeGreaterThan(0);
        expect(result.messages.some((m) => m.ruleId === 'no-restricted-imports')).toBe(true);
    });

    it('blocks creating base UI primitives like Button.vue or CustomInput.vue in consumer apps', async () => {
        const result = await lintSnippet(
            '<template>\n    <div />\n</template>\n',
            'src/components/Button.vue',
        );

        expect(result.errorCount).toBeGreaterThan(0);
        expect(result.messages.some((m) => m.ruleId === 'astra-ds/no-consumer-base-primitive')).toBe(true);
    });

    it('allows consumer components and views using @astraplay/ds', async () => {
        const result = await lintSnippet(
            "<script setup lang=\"ts\">\nimport { AstraButton } from '@astraplay/ds';\n</script>\n<template>\n    <AstraButton>OK</AstraButton>\n</template>\n",
            'src/components/DomainHeader.vue',
        );

        expect(result.errorCount).toBe(0);
    });
});
