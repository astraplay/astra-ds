import tseslint from 'typescript-eslint';
import dsConfig from './eslint.config.js';

const FORBIDDEN_BASE_PRIMITIVE_PATTERN =
    /(?:^|\/)(?:Base|Custom|App|Ui|Astra|Default|Primary|Secondary)?(?:Button|Input|InputText|Select|SearchableSelect|Checkbox|Textarea|Modal|Dialog|Table|DataTable|Card|Badge|Alert|Panel|Stepper|Tab|Tabs|TabNav|Toast|ToastContainer|Dropdown|FileUpload|StatCard|PageHeader|AppShell|AuthShell|NotificationBell|ThemeToggle)\.vue$/i;

const astraDsPlugin = {
    rules: {
        'no-consumer-base-primitive': {
            meta: {
                type: 'problem',
                docs: {
                    description: 'Forbid creating base UI primitives in consumer workspaces outside @astraplay/ds.',
                },
                schema: [],
                messages: {
                    forbiddenPrimitive:
                        'Proibido criar componente base de UI ("{{filename}}") em apps consumidores. Crie ou reutilize componentes primitivos exclusivamente em frontend-ds/ (@astraplay/ds).',
                },
            },
            create(context) {
                const filename = context.filename.replace(/\\/g, '/');

                if (!FORBIDDEN_BASE_PRIMITIVE_PATTERN.test(filename)) {
                    return {};
                }

                return {
                    Program(node) {
                        context.report({
                            node,
                            messageId: 'forbiddenPrimitive',
                            data: { filename: filename.split('/').pop() ?? filename },
                        });
                    },
                };
            },
        },
    },
};

export default tseslint.config(
    ...dsConfig,
    {
        files: ['src/**/*.{js,ts,vue}'],
        plugins: {
            'astra-ds': astraDsPlugin,
        },
        rules: {
            'astra-ds/no-consumer-base-primitive': 'error',
            'no-alert': 'error',
            'vue/no-restricted-html-elements': [
                'error',
                {
                    element: 'button',
                    message: 'Proibido usar <button> nativo. Utilize <AstraButton> do @astraplay/ds.',
                },
                {
                    element: 'input',
                    message:
                        'Proibido usar <input> nativo. Utilize <AstraInput>, <AstraCheckbox> ou <AstraFileUpload> do @astraplay/ds.',
                },
                {
                    element: 'select',
                    message: 'Proibido usar <select> nativo. Utilize <AstraSelect> do @astraplay/ds.',
                },
                {
                    element: 'textarea',
                    message: 'Proibido usar <textarea> nativo. Utilize <AstraTextarea> do @astraplay/ds.',
                },
                {
                    element: 'dialog',
                    message: 'Proibido usar <dialog> nativo. Utilize <AstraModal> do @astraplay/ds.',
                },
            ],
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['primevue', 'primevue/*'],
                            message:
                                'Proibido importar PrimeVue diretamente nos apps consumidores. Utilize os componentes do @astraplay/ds.',
                        },
                        {
                            group: ['**/frontend-ds/*', '**/frontend-ds/**'],
                            message: 'Importe componentes e utilitários exclusivamente via pacote @astraplay/ds.',
                        },
                    ],
                },
            ],
        },
    },
    {
        files: ['src/main.ts', 'src/testing/**/*.ts'],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    paths: [],
                    patterns: [
                        {
                            group: ['primevue/*', '!primevue/config'],
                            message:
                                'Apenas primevue/config é permitido no bootstrap da aplicação; utilize @astraplay/ds para componentes.',
                        },
                        {
                            group: ['**/frontend-ds/*', '**/frontend-ds/**'],
                            message: 'Importe componentes e utilitários exclusivamente via pacote @astraplay/ds.',
                        },
                    ],
                },
            ],
        },
    },
);
