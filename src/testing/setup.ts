import { config } from '@vue/test-utils';
import PrimeVue from 'primevue/config';
import { ASTRA_PRIMEVUE_LOCALE_PT_BR } from '../utils/primevueLocale';

config.global.plugins = [
    [PrimeVue, { unstyled: true, locale: ASTRA_PRIMEVUE_LOCALE_PT_BR }],
];
